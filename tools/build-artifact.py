#!/usr/bin/env python3
"""
Inline components.html into a single self-contained page for publishing.

    python3 tools/build-artifact.py [out.html]

Hosts that render a page under a strict CSP block every external request, so
the five stylesheets and the script have to be inlined. The host also supplies
its own <!doctype>/<head>/<body>, so the output starts at <title> and carries
no document scaffold of its own — which in turn means our <meta charset> does
not survive, so every non-ASCII character is escaped.

The upstream MIT notice is emitted at the top of the inlined CSS: the license
requires the copyright and permission notice to travel with the code, and
inlining is redistribution.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, os.pardir)

CSS = ["reset.css", "index.css", "tokens.css", "components.css", "a11y.css"]

NOTICE = """/*
 * Base stylesheets (reset.css, index.css) from The Monospace Web
 * by Oskar Wickstrom - https://github.com/owickstrom/the-monospace-web
 *
 * Copyright 2024 Oskar Wickstrom
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * tokens.css, components.css and a11y.css are additions to that base, offered
 * under the same license. See NOTICE for the full breakdown.
 */
"""


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as fh:
        return fh.read()


def escape_non_ascii(html):
    """Numeric entities in markup, \\uXXXX inside <script> (entities are not
    decoded in script content)."""
    def esc_markup(s):
        return "".join(c if ord(c) < 128 else "&#%d;" % ord(c) for c in s)

    def esc_script(s):
        return "".join(c if ord(c) < 128 else "\\u%04x" % ord(c) for c in s)

    parts = re.split(r"(<script\b[^>]*>.*?</script>)", html, flags=re.S)
    return "".join(
        esc_script(p) if p.lstrip().startswith("<script") else esc_markup(p)
        for p in parts
    )


page = read("components.html")

body = re.search(r"<body>(.*)</body>", page, re.S).group(1)

# Swap the external script for its contents.
body = re.sub(
    r'<script src="src/index\.js"[^>]*>\s*</script>',
    "<script>\n" + read("src", "index.js") + "\n</script>",
    body,
)

def escape_css_content(css):
    """Rewrite literal glyphs in `content:` values as CSS unicode escapes.

    index.css sets the disclosure markers as `content: '<glyph>'`. With no
    <meta charset> of ours surviving, a literal multi-byte glyph there is at
    the mercy of the host's encoding; `\\25b6 ` always means the same thing.
    Only `content:` is touched — comments may keep their prose.
    """
    def esc(match):
        return "".join(
            c if ord(c) < 128 else "\\%04x " % ord(c) for c in match.group(0)
        )

    return re.sub(r"content\s*:\s*[^;}]+", esc, css)


style = NOTICE + "\n" + "\n".join(escape_css_content(read("src", name)) for name in CSS)

out = (
    "<title>Monospace Web Components</title>\n"
    "<style>\n" + style + "\n</style>\n" + escape_non_ascii(body)
)

dest = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "dist", "components.html")
os.makedirs(os.path.dirname(dest), exist_ok=True)
with open(dest, "w", encoding="utf-8") as fh:
    fh.write(out)

print("wrote %s (%.1f KB)" % (dest, len(out.encode("utf-8")) / 1024))

# Both checks below run against LIVE markup only. Stylesheets, HTML comments
# and code samples all legitimately *mention* these tags and paths in prose —
# tokens.css documents the required load order, components.css explains why the
# body needs its own background, the install snippet shows <link> tags as
# example text. Only a real tag, or a real fetch, is a problem.
live = re.sub(r"<style\b.*?</style>", "", out, flags=re.S | re.I)
live = re.sub(r"<!--.*?-->", "", live, flags=re.S)
live = re.sub(r"<(pre|code)\b.*?</\1>", "", live, flags=re.S | re.I)

# The host owns the document scaffold; leaking ours would nest documents.
# \b matters here: <header> and <footer> are legitimate content.
leak = re.search(r"<!doctype\b|</?(?:html|head|body)\b", live, re.I)
if leak:
    raise SystemExit("ERROR: output still contains a real %s tag" % leak.group(0))
# Subresources only. A CSP blocks things the page *fetches* — stylesheets,
# scripts, images, frames. It does not block an <a href> the reader may click,
# so ordinary hyperlinks are fine and must not trip this.
subresource = re.search(
    r'<link\b[^>]*\bhref="(?!#)[^"]+"|<(?:script|img|iframe|source|video|audio)\b[^>]*\bsrc="[^"]+"',
    live,
    re.I,
)
if subresource:
    raise SystemExit("ERROR: page still fetches %s" % subresource.group(0)[:80])

print("ok: self-contained, no document scaffold, upstream notice included")
