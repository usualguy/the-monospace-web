# The Monospace Web — components fork

**[Components](https://usualguy.github.io/the-monospace-web/components.html)**
&nbsp;·&nbsp;
**[Storybook](https://usualguy.github.io/the-monospace-web/storybook/)**
&nbsp;·&nbsp;
[The original demo](https://usualguy.github.io/the-monospace-web/)
&nbsp;·&nbsp;
[Upstream](https://github.com/owickstrom/the-monospace-web)

A fork of **[The Monospace Web](https://github.com/owickstrom/the-monospace-web)**
by Oskar Wickström, adding the parts a design system needs on top of his design.
None of his files are edited. The original README follows below.

| Added | What it is |
|---|---|
| `src/tokens.css` | Full colour ramps, a three-state dark mode, and a bridge that re-points index.css's own colour variables at them |
| `src/components.css` | The things the base has no rule for — `select`, card, dialog, tabs, toast, badge, table modifiers |
| `src/a11y.css` | A focus ring that does not move the layout, plus disabled and invalid states |
| `tools/check-contrast.py` | Asserts every token pairing meets WCAG AA in both themes |
| `tools/check-grid.js` | Reports any element that leaves the character grid |
| `stories/`, `.storybook/` | Storybook catalogue of every component |
| `tests/` | Playwright screenshot tests, in both themes |

The shipped CSS still has **no dependencies and no build step**. Storybook and
Playwright are devDependencies; nothing in `src/` needs them.

## Usage

Five stylesheets, in this order. Order is load-bearing — `tokens.css` bridges
into `index.css` and must be parsed after it.

```html
<link rel="stylesheet" href="src/reset.css">
<link rel="stylesheet" href="src/index.css">
<link rel="stylesheet" href="src/tokens.css">
<link rel="stylesheet" href="src/components.css">
<link rel="stylesheet" href="src/a11y.css">
```

Then write ordinary semantic HTML. See [components.html](components.html) for
the full catalogue, or run Storybook.

## Develop

```bash
make                    # build index.html and components.html (needs pandoc)
npm run storybook       # component catalogue at :6006
```

## Checks

```bash
npm run check:contrast  # WCAG AA on every token pairing, both themes
npm run check:grid      # character-grid alignment of a built page
npm run test:visual     # screenshot tests (see the note below)
```

`check:grid` reports the share of elements sitting on the grid. **The upstream
demo page scores 95%** — that is the benchmark, not 100%; elements nested inside
a bordered component legitimately sit on half rows.

The percentage is reported rather than gated, because the absolute number is
font-dependent: character width decides where text wraps, which decides how many
rows a block occupies. Compare against the upstream page rendered in the *same*
environment. Pass `--max-off-grid=N` if you want a hard gate.

**Horizontal overflow is gated**, because it is a yes/no fact and always a bug:
an element with `overflow-x: auto` that overflows grows a scrollbar, and a
scrollbar's height is not a whole row, so everything below it drifts.

### Don't draw with box-drawing characters

They are not reliably one column wide. On macOS they are in the mono fallback;
on Linux they fall back to a font where they are **double width** — 16px against
8px for ASCII. A diagram built from them renders twice as wide as intended,
overflows, and grows that scrollbar. This is not hypothetical: it cost 27 points
of grid score, and was invisible during development because macOS uses overlay
scrollbars that take no space.

Draw with plain ASCII (`+ - | > ^`). `tests/glyph-width.spec.js` measures every
character inside a `pre` against the ASCII advance width and fails on any that
differs — a property test rather than a blocklist, so it holds for fonts and
platforms nobody has tried yet.

### Screenshot baselines are Linux

Font rasterisation differs between macOS and Linux, so a baseline generated on
a laptop will never match a CI runner. Baselines are generated in the same
container CI uses:

```bash
npm run test:visual:docker          # run against the committed baselines
npm run test:visual:docker:update   # regenerate them
```

Running `npm run test:visual` directly on macOS writes baselines under
`tests/__screenshots__/darwin/` and leaves the Linux set alone, so it is safe
for a quick local look — but the Linux set is what CI compares.

Two things about this page had to be pinned before screenshots meant anything:
`index.css` pulls a webfont from a CDN, so load timing decides whether a render
gets the real face or the fallback — and their character widths differ enough to
move every element. The tests block that request. Stories that animate or
self-dismiss are excluded by name rather than captured flakily.

## Attribution

Base design, and everything in `src/reset.css`, `src/index.css` and
`src/index.js`, is Oskar Wickström's work, MIT licensed, Copyright 2024. See
[NOTICE](NOTICE) for the full breakdown of what was added and
[LICENSE.md](LICENSE.md) for the licence, which the added files share.

---

# The Monospace Web

Monospace fonts are dear to many of us. Some find them more readable, consistent, and beautiful, than their proportional alternatives. Maybe we’re just brainwashed from spending years in terminals? Or are we hopelessly nostalgic? I’m not sure. But I like them, and that’s why I started experimenting with all-monospace Web.

https://owickstrom.github.io/the-monospace-web/

## Install

```
npm install @owickstrom/the-monospace-web
```

## Usage

```html
<link rel="stylesheet" href="node_modules/@owickstrom/the-monospace-web/dist/reset.css">
<link rel="stylesheet" href="node_modules/@owickstrom/the-monospace-web/dist/index.css">
```

## Build

```
nix develop # or `direnv allow .`
make
```

## License

[MIT](LICENSE.md)
