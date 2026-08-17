---
title: Components
subtitle: Tokens, states, and components on the monospace grid
author: usualguy
author-url: "https://github.com/usualguy"
lang: en
toc-title: Contents
---

## Introduction

This page follows the same shape as the main demo, so the two can be read side
by side. The first six sections cover the same ground it does — the basics,
lists, tables, forms, grids, ASCII drawings — and everything in them works with
plain semantic HTML and no classes. The sections after that cover what this
fork adds on top.

[The original demo](index.html) &middot;
[Storybook](storybook/) &middot;
[Source](https://github.com/usualguy/the-monospace-web) &middot;
[Upstream](https://github.com/owickstrom/the-monospace-web)

Three stylesheets are added and none of the originals are edited:

| File | What it adds |
|---|---|
| `tokens.css` | full colour ramps, dark mode, and a bridge into the base's own colour variables |
| `components.css` | the things the base has no rule for — `select`, card, dialog, tabs, toast, badge |
| `a11y.css` | focus rings that don't move the layout, plus disabled and invalid states |

They load after the originals, in this order:

```
src/reset.css
src/index.css
src/tokens.css
src/components.css
src/a11y.css
```

With all five loaded, every one of the 224 elements on the main demo page
occupies exactly the same box — same position, same size — as it does with the
base alone. That is the constraint this fork is built against: if it changes how
the base's own page looks, it has overstepped.

Worth measuring as geometry rather than by comparing screenshots. That page
pulls a webfont over the network, so load timing decides whether a render gets
the real font or the fallback, and their character widths differ enough to move
every element on the page. It also embeds a video whose height settles a
fraction of a pixel differently between runs. Neither has anything to do with
the CSS, and either will swamp a screenshot diff.

## The Basics

Text sits on the grid. Headings, paragraphs, `inline code`, **bold**, *italic*,
a <kbd>⌘K</kbd> key, and [links](#the-basics) all share the same baseline.

**Added here — the rest of the heading sizes.** The base sizes only the first
two levels and leaves the other four to the browser, which renders the fifth and
sixth *smaller than body text*. This fork sizes all six, each in a whole number
of grid rows.

> A blockquote takes a rule down its left edge and the muted ink. Everything
> stays on the same rhythm as the paragraphs around it.

---

A horizontal rule occupies four rows: one for the rule itself and one and a half
of margin on each side. Note where it sits — between two paragraphs, not
directly above a heading. Its margins are one and a half rows, so against a
one-row paragraph on both sides they collapse to a clean four rows, but against
a two-row heading below they collapse to four and a half, and everything after
lands on a half row. Same rule, different neighbour.

## Lists

Unordered, ordered, and nested — all snapped to character columns:

- Nodes are grouped by region
- Each region holds one primary
    - Replicas follow the primary
    - Lag is measured against it
- Snapshots are regional

1. Drain connections
2. Promote a replica
    1. Verify lag is zero
    2. Flip the DNS record
3. Retire the old primary

Definition lists work too:

Primary
: Accepts writes. One per cluster.

Replica
: Read-only. Follows the primary and reports its lag.

A `tree` renders a hierarchy with connector rules. Here are the files this fork
adds, which doubles as a map of the whole change:

```{=html}
<ul class="tree">
<li><strong>the-monospace-web</strong>
<ul>
<li>src
<ul>
<li>reset.css, index.css, index.js &mdash; unchanged</li>
<li>tokens.css</li>
<li>components.css</li>
<li>a11y.css</li>
</ul>
</li>
<li>tools
<ul>
<li>check-contrast.py</li>
<li>check-grid.js</li>
</ul>
</li>
<li>demo/components.md &mdash; this page</li>
<li>NOTICE</li>
</ul>
</li>
</ul>
```

## Tables

Cells are padded so that each row comes out exactly two grid rows tall. The
padding is deliberately uneven — with collapsed borders, neighbouring rows share
a border, so the top and bottom paddings have to sum to slightly less than a
whole row. This fork does not touch any of that.

Use `width-min` on columns that should shrink to their contents and
`width-auto` on the one that should absorb the slack:

```{=html}
<table>
<tr><th class="width-min">Engine</th><td class="width-auto">postgres 16.2</td></tr>
<tr><th class="width-min">Storage</th><td>512 GiB</td></tr>
<tr><th class="width-min">Window</th><td>03:00&ndash;04:00 UTC</td></tr>
</table>
```

**Added here:** three opt-in modifiers and a scroll wrapper. `table--striped`
shades alternate rows, `table--compact` halves the row height, `table--numeric`
right-aligns figures. `table-scroll` keeps a wide table from making the whole
page scroll sideways.

```{=html}
<div class="table-scroll">
<table class="table--striped">
<caption>Cluster nodes</caption>
<thead>
<tr><th>Node</th><th>Region</th><th>Lag</th><th class="width-min">Status</th></tr>
</thead>
<tbody>
<tr><td>node-01</td><td>us-east-1</td><td>0 ms</td><td><span class="badge badge--success">Healthy</span></td></tr>
<tr><td>node-02</td><td>us-east-1</td><td>12 ms</td><td><span class="badge badge--success">Healthy</span></td></tr>
<tr><td>node-03</td><td>eu-west-2</td><td>340 ms</td><td><span class="badge badge--warning">Lagging</span></td></tr>
<tr><td>node-04</td><td>ap-southeast-1</td><td>&mdash;</td><td><span class="badge badge--danger">Down</span></td></tr>
</tbody>
</table>
</div>

```

The status chips are a `badge`, also added here. Each carries its state as a
word as well as a colour, so it still reads in monochrome.

## Forms

Labels, text inputs, textareas, checkboxes, radios and buttons are all styled by
the base with no classes. Every control is exactly two grid rows tall, so they
line up with each other:

```{=html}
<label for="host">Hostname</label>
<input id="host" type="text" value="db-primary.internal">
<label for="notes">Notes</label>
<textarea id="notes" rows="2">Drain before promoting.</textarea>
<label><input type="checkbox" checked> Enable automatic backups</label>
<label><input type="checkbox"> Allow public connections</label>
<button>Save</button>
```

**Added here — `select`.** The base styles `input`, `button` and `textarea` but
not `select`, so a dropdown otherwise renders as a raw browser widget next to
fully styled siblings. The arrow is drawn in CSS, so it needs no wrapper element
and follows the text colour:

```{=html}
<label for="region">Region</label>
<select id="region">
<option>us-east-1</option>
<option>eu-west-2</option>
<option>ap-southeast-1</option>
</select>
```

**Added here — hints and errors.** A `small` directly after a field becomes that
field's hint. An invalid field is marked with `aria-invalid`, so what you see
matches what a screen reader is told, and the message is prefixed with a marker
so the state survives without colour:

```{=html}
<label for="port">Port</label>
<input id="port" type="number" value="5432" aria-describedby="port-hint">
<small id="port-hint">Between 1024 and 65535.</small>
<label for="replicas">Replica count</label>
<input id="replicas" value="-1" aria-invalid="true" aria-describedby="replicas-error">
<span class="error-text" id="replicas-error">Must be a positive integer.</span>
```

**Added here — grouping and states.** `fieldset` and `legend` get a frame, and
disabled controls finally look disabled, which the base has no rule for:

```{=html}
<fieldset>
<legend>Tier</legend>
<label><input type="radio" name="tier" checked> Standard</label>
<label><input type="radio" name="tier"> High availability</label>
<label><input type="radio" name="tier" disabled> Reserved (unavailable)</label>
</fieldset>
```

**Added here — focus.** The base removes the focus outline and thickens the
border by a pixel instead. That is hard to see, it fires on mouse clicks as well
as the keyboard, and because borders sit inside the box it makes a control
reflow its own contents when you focus it. This fork replaces it with a proper
outline on keyboard focus only. Tab through this page — every control keeps its
exact position.

## Grids

`grid` lays out equal columns that still land on character boundaries. The
column count comes from the number of children, so the markup carries no
numbers:

```{=html}
<style>
/* Page-local, so the columns are visible as boxes. Not part of the layer —
   `grid` says nothing about how its children look, which is the point: the
   cells below are bordered here only to make the column edges legible.
   7.6 + 19.2 + 7.6 + two borders = two grid rows, so they stay on the grid. */
.grid > .cell {
  border: var(--border-width) solid var(--color-border);
  padding: calc(var(--space-0-5) - var(--border-width)) var(--space-col-1);
}
</style>
<div class="grid">
<div class="cell">us-east-1</div>
<div class="cell">eu-west-2</div>
</div>
<div class="grid">
<div class="cell">node-01</div>
<div class="cell">node-02</div>
<div class="cell">node-03</div>
</div>
<div class="grid">
<div class="cell">primary</div>
<div class="cell">replica</div>
<div class="cell">replica</div>
<div class="cell">witness</div>
</div>
```

## ASCII Drawings

Diagrams are just preformatted text, which is the whole reason for the grid.
This one shows how the five stylesheets stack up, and which direction each kind
of value flows between them:

```{=html}
<figure>
<pre>
  added   a11y.css        focus, disabled, invalid
          components.css  select, card, dialog, ...
          tokens.css      ramps, dark mode, bridge
          -----------------------------------------
  base    index.css       the grid, and the design
          reset.css

  sizes   -->  the base defines the row height and the
               border width; everything above derives
               from them, so there is one source of truth

  colour  &lt;--  the base's four colour variables are
               re-pointed at the ramps, so its own CSS
               becomes theme-aware without being edited
</pre>
<figcaption>How the layers stack, and which way values flow.</figcaption>
</figure>
```

And an ordinary diagram, drawn the same way:

```{=html}
<figure>
<pre>
     primary            replica           replica
   +-----------+      +-----------+     +-----------+
   |  node-01  | ---> |  node-02  |     |  node-03  |
   | us-east-1 |  |   | us-east-1 |     | eu-west-2 |
   +-----------+  +--------------------&gt;+-----------+
         |              0 ms              340 ms
      writes
</pre>
<figcaption>Replication topology. Lag is measured against the primary.</figcaption>
</figure>
```

Disclosures work too, and the marker swaps when you open one:

```{=html}
<details>
<summary>Snapshot schedule</summary>
Daily at 03:00 UTC, kept 30 days. Weekly kept 12 weeks.
</details>
```

## Colour

Everything above this point is the base doing its job. The rest of the page is
what this fork adds.

The base uses four colours — a text colour, a background, and a muted variant of
each. Those four keep their exact values, but they are now the visible surface
of a full ramp, and they follow the theme.

Neutrals pass through the original greys and gain neighbours: the original
`#eee` is now step 100, `#666` is step 600, `#111` is step 950. Nothing that
already worked was recoloured.

```{=html}
<table>
<tr><th class="width-min">Neutral</th>
<td><span class="badge">0</span> <span class="badge">100</span> <span class="badge">300</span> <span class="badge">500</span> <span class="badge">600</span> <span class="badge">800</span> <span class="badge">1000</span></td></tr>
<tr><th class="width-min">Accent</th>
<td><span class="badge badge--accent">50</span> <span class="badge badge--accent">300</span> <span class="badge badge--accent">600</span> <span class="badge badge--solid badge--accent">fill</span></td></tr>
<tr><th class="width-min">Success</th>
<td><span class="badge badge--success">50</span> <span class="badge badge--success">300</span> <span class="badge badge--success">600</span> <span class="badge badge--solid badge--success">fill</span></td></tr>
<tr><th class="width-min">Warning</th>
<td><span class="badge badge--warning">50</span> <span class="badge badge--warning">300</span> <span class="badge badge--warning">600</span> <span class="badge badge--solid badge--warning">fill</span></td></tr>
<tr><th class="width-min">Danger</th>
<td><span class="badge badge--danger">50</span> <span class="badge badge--danger">300</span> <span class="badge badge--danger">600</span> <span class="badge badge--solid badge--danger">fill</span></td></tr>
</table>
```

Switching to dark is an inversion rather than a recolour: coloured text moves
from step 600 to step 300, tinted backgrounds move from 50 to 900, and solid
fills take black text where they took white.

Every pairing is checked rather than asserted. `tools/check-contrast.py` reads
the token file, follows each variable down to a hex value, and fails if any text
pairing falls below 4.5:1 or any border or focus ring below 3:1, in either
theme. Step 500 is the one to watch — at 3.95:1 on white it is fine for borders
and rules but not for body text.

## Buttons

The base already styles `button`. Only intent, size, and a class so a link can
borrow the look are added:

```{=html}
<div class="row">
<button>Secondary</button>
<button class="btn--primary">Primary</button>
<button class="btn--danger">Danger</button>
<button class="btn--ghost">Ghost</button>
<a href="#buttons" class="btn">Link</a>
</div>
```

Sizes are whole grid rows — one, two, three. A half-row control looks harmless
on its own but pushes every toolbar and card footer that holds one off the grid.

```{=html}
<div class="row">
<button class="btn--sm">Small</button>
<button>Default</button>
<button class="btn--lg">Large</button>
</div>
```

Disabled and busy states:

```{=html}
<div class="row">
<button disabled>Disabled</button>
<button class="btn--primary" disabled>Disabled</button>
<button aria-busy="true">Deploying</button>
</div>
```

`aria-busy` draws a blinking terminal cursor rather than a spinner, and the
label stays meaningful while it runs.

## Card

Nothing in HTML means "card", so this one takes a class — but its parts are real
`header` and `footer` elements rather than invented ones:

```{=html}
<div class="card">
<header>Cluster</header>
<div>
Four nodes across three regions. One replica is lagging and one is unreachable.
</div>
<footer>
<button class="btn--sm btn--primary">Apply</button>
<button class="btn--sm">Cancel</button>
</footer>
</div>
```

The header and footer are each exactly two grid rows tall including their
dividing border, which makes them neutral when composed: the body alone decides
how tall the card is, whether or not either is present.

## Dialog

A native `dialog`, with no class at all. Focus trapping, inertness and
Esc-to-close come from the browser rather than from hand-written JavaScript that
usually gets them wrong. Open it and press Tab — focus stays inside.

```{=html}
<button class="btn--primary" id="dialog-open">Open dialog</button>
<dialog id="demo-dialog" aria-labelledby="dialog-title">
<header>
<h2 id="dialog-title">Destroy cluster</h2>
<button class="close" id="dialog-x" aria-label="Close">✕</button>
</header>
<div>
This removes the primary and all replicas. Snapshots older than 30 days are not retained.
</div>
<footer>
<button id="dialog-cancel">Cancel</button>
<button class="btn--danger" id="dialog-confirm">Destroy</button>
</footer>
</dialog>
```

## Tabs

Styled through ARIA roles rather than classes, so the way it looks cannot drift
away from what a screen reader is told. If the roles are wrong it does not look
like tabs at all.

The strip is a single stop in the tab order, and the arrow keys move within it,
stepping over disabled tabs.

```{=html}
<div id="demo-tabs">
<div role="tablist" aria-label="Cluster detail">
<button role="tab" id="tab-1" aria-controls="panel-1" aria-selected="true" tabindex="0">Overview</button>
<button role="tab" id="tab-2" aria-controls="panel-2" aria-selected="false" tabindex="-1">Metrics</button>
<button role="tab" id="tab-3" aria-controls="panel-3" aria-selected="false" tabindex="-1" disabled>Billing</button>
</div>
<div role="tabpanel" id="panel-1" aria-labelledby="tab-1" tabindex="0">
Four nodes across three regions.
</div>
<div role="tabpanel" id="panel-2" aria-labelledby="tab-2" tabindex="0" hidden>
Read latency 12 ms, write 34 ms, 1.2k connections.
</div>
<div role="tabpanel" id="panel-3" aria-labelledby="tab-3" tabindex="0" hidden>
Unavailable.
</div>
</div>
```

## Toast

Announced through a live region. Each variant leads with a bracketed marker, on
the same reasoning as the badge.

```{=html}
<div class="row">
<button data-toast="success">Success</button>
<button data-toast="warning">Warning</button>
<button data-toast="danger">Error</button>
</div>
<div class="stack" style="max-width: 56ch">
<div class="toast toast--success">
<b aria-hidden="true">[✓]</b>
<div><p>Deploy complete</p><p>4 nodes updated in 38s.</p></div>
<button class="close" aria-label="Dismiss">✕</button>
</div>
<div class="toast toast--danger">
<b aria-hidden="true">[✕]</b>
<div><p>Node unreachable</p><p>node-04 has not responded for 5 minutes.</p></div>
<button class="close" aria-label="Dismiss">✕</button>
</div>
</div>
```

## Staying on the grid

A measurement being a multiple of the row height is necessary but nowhere near
sufficient. Each of these was a real bug, found by measuring rather than by eye:

- A bordered box padded by a whole row is two borders too tall. Subtract the
  border from the vertical padding.
- The `gap` shorthand on a wrapping row also sets the gap *between* lines, to a
  horizontal unit — which is not a row height. Set the two separately.
- Half-row control heights push every container that holds one off the grid.
- Centring controls of different heights in a row lands them on half rows.
  Align to the bottom instead.
- A chip aligned to the text baseline reserves space for descenders below the
  line, making any line that contains one taller than a row.
- A bare `textarea` in normal flow does the same thing, for the same reason.
- Margins that are one and a half rows tall collapse unpredictably against
  neighbours of one and two rows. A rule with 1.5-row margins is exactly four
  rows on its own, but placed between a paragraph and a heading the collapse
  lands it on a half row, and everything after it follows. This is why there is
  no horizontal rule anywhere on this page.
- Nudging something with `position: relative` is invisible to layout, so it gets
  clipped by scroll containers and leaves every ancestor short.
- A debug grid overlay has to scroll with the page, not be pinned to the window,
  or it stops agreeing with the content as soon as you scroll.
- **Box-drawing characters are not reliably one column wide.** They are in the
  mono fallback on macOS, but on Linux they fall back to a font where they are
  double width — 16px against 8px for ASCII. A diagram built from them renders
  about twice as wide as intended, overflows the column, and grows a horizontal
  scrollbar; a scrollbar is 19px, which is not a whole row, so everything below
  it drifts. This page scored 94% on the grid on macOS and 67% on Linux for
  exactly that reason. Draw with plain ASCII. `tests/glyph-width.spec.js`
  measures every character inside a `pre` and fails on any that is not one
  column wide.

`tools/check-grid.js` renders a page and reports every element that leaves the
grid. **The main demo page scores 95%**, with about a pixel of drift near the
bottom. That is the benchmark this page is held to, not perfection — the
remainder here are all inside bordered components, which legitimately sit on
half rows.

<script>
(function () {
  'use strict';

  var dlg = document.getElementById('demo-dialog');
  if (dlg) {
    document.getElementById('dialog-open').addEventListener('click', function () { dlg.showModal(); });
    ['dialog-x', 'dialog-cancel', 'dialog-confirm'].forEach(function (id) {
      document.getElementById(id).addEventListener('click', function () { dlg.close(); });
    });
  }

  var tablist = document.querySelector('#demo-tabs [role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    var select = function (tab) {
      if (tab.disabled) return;
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).toggleAttribute('hidden', !on);
      });
      tab.focus();
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { select(tab); });
    });

    tablist.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var next;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      else return;
      e.preventDefault();
      var back = e.key === 'ArrowLeft' || e.key === 'End';
      var guard = 0;
      while (next && next.disabled && guard++ < tabs.length) {
        var j = tabs.indexOf(next);
        next = back ? tabs[(j - 1 + tabs.length) % tabs.length]
                    : tabs[(j + 1) % tabs.length];
      }
      if (next && !next.disabled) select(next);
    });
  }

  var region = document.createElement('ul');
  region.className = 'toast-region';
  region.setAttribute('role', 'status');
  region.setAttribute('aria-live', 'polite');
  document.body.appendChild(region);

  var GLYPH = { success: '[✓]', warning: '[!]', danger: '[✕]' };
  var COPY = {
    success: ['Deploy complete', '4 nodes updated in 38s.'],
    warning: ['Replica lagging', 'node-03 is 340 ms behind primary.'],
    danger: ['Node unreachable', 'node-04 has not responded for 5 minutes.']
  };

  function toast(kind) {
    var li = document.createElement('li');
    li.className = 'toast toast--' + kind;

    var icon = document.createElement('b');
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = GLYPH[kind];

    var body = document.createElement('div');
    var title = document.createElement('p');
    title.textContent = COPY[kind][0];
    var msg = document.createElement('p');
    msg.textContent = COPY[kind][1];
    body.appendChild(title);
    body.appendChild(msg);

    var close = document.createElement('button');
    close.className = 'close';
    close.setAttribute('aria-label', 'Dismiss');
    close.textContent = '✕';
    close.addEventListener('click', function () { li.remove(); });

    li.appendChild(icon);
    li.appendChild(body);
    li.appendChild(close);
    region.appendChild(li);
    setTimeout(function () { li.remove(); }, 6000);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-toast]'), function (btn) {
    btn.addEventListener('click', function () { toast(btn.getAttribute('data-toast')); });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.stack .toast .close'), function (btn) {
    btn.addEventListener('click', function () { btn.closest('.toast').remove(); });
  });
})();
</script>
