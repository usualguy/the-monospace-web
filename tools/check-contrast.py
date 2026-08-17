#!/usr/bin/env python3
"""
Verify every text/background and non-text pairing in tokens.css against WCAG AA.

Parses the real token file, resolves var() alias chains down to hex, and asserts:
  - text on its surface           >= 4.5:1
  - large/bold text on surface    >= 3.0:1
  - borders, focus rings, other
    non-text indicators           >= 3.0:1

Exits non-zero on any failure.

Usage:  python3 check-contrast.py [path/to/tokens.css]

With no argument it looks for tokens.css next to the script, one level up, and
in the current directory — so it works both inside this package and when
dropped into a project.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def find_tokens():
    if len(sys.argv) > 1:
        if not os.path.isfile(sys.argv[1]):
            raise SystemExit("no such file: " + sys.argv[1])
        return sys.argv[1]
    candidates = [
        os.path.join(HERE, "tokens.css"),
        os.path.join(HERE, os.pardir, "tokens.css"),
        os.path.join(HERE, os.pardir, "src", "tokens.css"),
        os.path.join(os.getcwd(), "tokens.css"),
    ]
    for path in candidates:
        if os.path.isfile(path):
            return path
    raise SystemExit(
        "could not find tokens.css; pass its path:\n"
        "  python3 check-contrast.py path/to/tokens.css"
    )


TOKENS = find_tokens()

AA_TEXT = 4.5
AA_LARGE = 3.0
AA_NONTEXT = 3.0


# ---------------------------------------------------------------- parsing
def strip_comments(css):
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def block(css, selector):
    """Return the declarations of the LAST block matching `selector`."""
    out, idx = None, 0
    pat = re.escape(selector)
    for m in re.finditer(pat + r"\s*\{", css):
        start = m.end()
        depth, i = 1, start
        while i < len(css) and depth:
            if css[i] == "{":
                depth += 1
            elif css[i] == "}":
                depth -= 1
            i += 1
        out = css[start:i - 1]
        idx = i
    if out is None:
        raise SystemExit("could not find block for selector: " + selector)
    return out


def decls(text):
    found = {}
    for name, value in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", text):
        found[name] = value.strip()
    return found


def resolve(name, *scopes):
    """Follow var() chains through the given scopes, innermost first."""
    seen = set()
    value = None
    for sc in scopes:
        if name in sc:
            value = sc[name]
            break
    if value is None:
        raise SystemExit("undefined token: " + name)
    while value.startswith("var("):
        ref = re.match(r"var\(\s*(--[\w-]+)", value).group(1)
        if ref in seen:
            raise SystemExit("circular token reference at " + ref)
        seen.add(ref)
        for sc in scopes:
            if ref in sc:
                value = sc[ref]
                break
        else:
            raise SystemExit("undefined token: " + ref)
    return value.strip()


# ---------------------------------------------------------------- color math
def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def luminance(hex_color):
    h = hex_color.lstrip("#")
    if len(h) == 3:
        h = "".join(ch * 2 for ch in h)
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return (0.2126 * srgb_to_linear(r)
            + 0.7152 * srgb_to_linear(g)
            + 0.0722 * srgb_to_linear(b))


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


# ---------------------------------------------------------------- the checks
# (foreground token, background token, minimum, description)
CHECKS = [
    # Body text on every surface it can legally land on.
    ("--color-text",         "--color-bg",         AA_TEXT,    "body text on page"),
    ("--color-text",         "--color-bg-subtle",  AA_TEXT,    "body text on subtle surface"),
    ("--color-text",         "--color-bg-muted",   AA_TEXT,    "body text on muted surface"),
    ("--color-text",         "--color-bg-inset",   AA_TEXT,    "body text on inset surface"),
    ("--color-text-muted",   "--color-bg",         AA_TEXT,    "muted text on page"),
    ("--color-text-muted",   "--color-bg-subtle",  AA_TEXT,    "muted text on subtle surface"),
    ("--color-text-muted",   "--color-bg-muted",   AA_TEXT,    "muted text on muted surface"),
    ("--color-text-subtle",  "--color-bg",         AA_TEXT,    "subtle text on page"),

    # Structure and focus are non-text indicators.
    ("--color-border",       "--color-bg",         AA_NONTEXT, "border on page"),
    ("--color-border",       "--color-bg-muted",   AA_NONTEXT, "border on muted surface"),
    ("--color-focus",        "--color-bg",         AA_NONTEXT, "focus ring on page"),
    ("--color-focus",        "--color-bg-subtle",  AA_NONTEXT, "focus ring on subtle surface"),
    ("--color-focus",        "--color-bg-muted",   AA_NONTEXT, "focus ring on muted surface"),

    # Primary button: label on its own fill, and the fill against the page.
    ("--color-action-text",  "--color-action",     AA_TEXT,    "primary button label"),
    ("--color-action",       "--color-bg",         AA_NONTEXT, "primary button edge on page"),

    # Hued ink on the page and on its own tint surface (badges, toasts).
    ("--color-accent",       "--color-bg",         AA_TEXT,    "accent ink on page"),
    ("--color-accent",       "--color-accent-bg",  AA_TEXT,    "accent ink on accent tint"),
    ("--color-success",      "--color-bg",         AA_TEXT,    "success ink on page"),
    ("--color-success",      "--color-success-bg", AA_TEXT,    "success ink on success tint"),
    ("--color-warning",      "--color-bg",         AA_TEXT,    "warning ink on page"),
    ("--color-warning",      "--color-warning-bg", AA_TEXT,    "warning ink on warning tint"),
    ("--color-danger",       "--color-bg",         AA_TEXT,    "danger ink on page"),
    ("--color-danger",       "--color-danger-bg",  AA_TEXT,    "danger ink on danger tint"),

    # Solid semantic fills (badge--solid, primary danger button).
    ("--color-accent-text",  "--color-accent",     AA_TEXT,    "text on accent fill"),
    ("--color-success-text", "--color-success",    AA_TEXT,    "text on success fill"),
    ("--color-warning-text", "--color-warning",    AA_TEXT,    "text on warning fill"),
    ("--color-danger-text",  "--color-danger",     AA_TEXT,    "text on danger fill"),

    # Semantic borders must be visible as non-text indicators.
    ("--color-accent-border",  "--color-bg",       AA_NONTEXT, "accent border on page"),
    ("--color-success-border", "--color-bg",       AA_NONTEXT, "success border on page"),
    ("--color-warning-border", "--color-bg",       AA_NONTEXT, "warning border on page"),
    ("--color-danger-border",  "--color-bg",       AA_NONTEXT, "danger border on page"),

    # Body text on each semantic tint (toast titles sit on the tint, not the page).
    ("--color-text", "--color-accent-bg",  AA_TEXT, "body text on accent tint"),
    ("--color-text", "--color-success-bg", AA_TEXT, "body text on success tint"),
    ("--color-text", "--color-warning-bg", AA_TEXT, "body text on warning tint"),
    ("--color-text", "--color-danger-bg",  AA_TEXT, "body text on danger tint"),

    # The bridge in tokens.css §0. index.css consumes these four names for
    # every element it styles, so they are the highest-traffic pairings here
    # and must be verified in their own right, not just via the aliases.
    ("--text-color",     "--background-color",     AA_TEXT, "index.css body text"),
    ("--text-color",     "--background-color-alt", AA_TEXT, "index.css text on alt surface"),
    ("--text-color-alt", "--background-color",     AA_TEXT, "index.css muted text"),
    ("--text-color-alt", "--background-color-alt", AA_TEXT, "index.css muted on alt surface"),

    # Muted text on tints — used by .toast__message.
    ("--color-text-muted", "--color-accent-bg",  AA_TEXT, "muted text on accent tint"),
    ("--color-text-muted", "--color-success-bg", AA_TEXT, "muted text on success tint"),
    ("--color-text-muted", "--color-warning-bg", AA_TEXT, "muted text on warning tint"),
    ("--color-text-muted", "--color-danger-bg",  AA_TEXT, "muted text on danger tint"),
]


def main():
    css = strip_comments(open(TOKENS).read())

    # §1 raw ramps + §10 light aliases both live on plain `:root` blocks.
    root_scope = {}
    for m in re.finditer(r"(?<![\w\-\]\)]):root\s*\{", css):
        start = m.end()
        depth, i = 1, start
        while i < len(css) and depth:
            if css[i] == "{":
                depth += 1
            elif css[i] == "}":
                depth -= 1
            i += 1
        root_scope.update(decls(css[start:i - 1]))

    dark_scope = decls(block(css, ':root[data-theme="dark"]'))
    media_scope = decls(block(css, ':root:not([data-theme="light"])'))

    # The two dark declarations must stay identical or the OS-preference path
    # and the explicit-toggle path will drift apart.
    drift = {k for k in set(dark_scope) | set(media_scope)
             if dark_scope.get(k) != media_scope.get(k)}
    if drift:
        print("FAIL  dark theme blocks have drifted apart: " + ", ".join(sorted(drift)))
        return 1

    failures = 0
    for theme, scopes in (("light", (root_scope,)),
                          ("dark", (dark_scope, root_scope))):
        print("\n=== %s theme ===" % theme)
        for fg_name, bg_name, minimum, label in CHECKS:
            fg = resolve(fg_name, *scopes)
            bg = resolve(bg_name, *scopes)
            ratio = contrast(fg, bg)
            ok = ratio >= minimum
            if not ok:
                failures += 1
            print("  %-4s %-34s %-8s on %-8s %6.2f:1  (min %.1f)"
                  % ("ok" if ok else "FAIL", label, fg, bg, ratio, minimum))

    print()
    if failures:
        print("FAILED: %d pairing(s) below the WCAG AA minimum." % failures)
        return 1
    print("PASS: all %d pairings meet WCAG AA in both themes." % (len(CHECKS) * 2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
