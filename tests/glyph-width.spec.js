import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test, expect } from '@playwright/test';

/**
 * Regression cover for a bug that only appeared on Linux.
 *
 * The ASCII drawings were made of box-drawing characters (─ │ ┌ ┘ …). Those
 * are in the mono fallback on macOS and render one column wide, but on Linux
 * they fall back to a font where they are DOUBLE width — measured at 16px
 * against 8px for ASCII. The drawings then rendered about twice as wide as
 * intended, overflowed the column, and `overflow-x: auto` grew a 19px
 * horizontal scrollbar. 19px is not a multiple of the 19.2px row, so every
 * element below drifted: the page scored 94% on the grid on macOS and 67% on
 * Linux. Overlay scrollbars on macOS take no space, which is why it was
 * invisible during development.
 *
 * Rather than keep a blocklist of characters that might be wide — which would
 * need updating for every font and platform — this asserts the property that
 * actually has to hold: inside a <pre>, every character is one column wide.
 * That is true by definition for a monospace grid, and it is what the drawings
 * depend on.
 */

const PAGE = pathToFileURL(path.join(process.cwd(), 'components.html')).href;

// Measuring once is enough — glyph advance does not depend on the colour theme.
test.describe.configure({ mode: 'default' });

test('every character inside a <pre> is one column wide', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'light', 'glyph width is theme-independent');

  await page.route(/fonts\.(cdnfonts|googleapis|gstatic)\.com/, (r) => r.abort());
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);

  const wide = await page.evaluate(() => {
    const pres = Array.from(document.querySelectorAll('pre'));
    const chars = new Set();
    for (const pre of pres) {
      for (const ch of pre.textContent) {
        if (ch !== '\n' && ch !== ' ') chars.add(ch);
      }
    }

    // Measure advance width against a known-monospace reference, in the same
    // font context the <pre> actually uses.
    const probe = document.createElement('span');
    probe.style.cssText =
      'position:absolute;visibility:hidden;white-space:pre;font:inherit';
    (pres[0] || document.body).appendChild(probe);

    const widthOf = (s) => {
      probe.textContent = s.repeat(20);
      return probe.getBoundingClientRect().width / 20;
    };

    const unit = widthOf('X');
    const bad = [];
    for (const ch of chars) {
      const w = widthOf(ch);
      // A quarter of a column is far more slack than any rounding needs, and
      // far less than the 2x a fallback introduces.
      if (Math.abs(w - unit) > unit * 0.25) {
        bad.push({
          char: ch,
          code: 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'),
          width: Number(w.toFixed(2)),
          expected: Number(unit.toFixed(2)),
        });
      }
    }
    probe.remove();
    return bad;
  });

  expect(
    wide,
    'Characters wider or narrower than one column break every drawing that ' +
      'contains them, and push the <pre> into horizontal overflow. Use plain ' +
      'ASCII (+ - | > ^) for diagrams.'
  ).toEqual([]);
});

/**
 * The consequence, asserted directly: nothing that scrolls horizontally may
 * actually be overflowing. A scrollbar's height is not a whole row, so it
 * drifts the whole page below it.
 */
test('no element overflows its horizontal scroll container', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'light', 'overflow is theme-independent');

  await page.route(/fonts\.(cdnfonts|googleapis|gstatic)\.com/, (r) => r.abort());
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);

  const overflowing = await page.evaluate(() =>
    Array.from(document.querySelectorAll('body *'))
      .filter((el) => {
        const ox = getComputedStyle(el).overflowX;
        return (ox === 'auto' || ox === 'scroll') && el.scrollWidth > el.clientWidth + 1;
      })
      .map((el) => ({
        tag: el.tagName.toLowerCase(),
        content: el.scrollWidth,
        visible: el.clientWidth,
        scrollbar: el.offsetHeight - el.clientHeight,
      }))
  );

  expect(overflowing, 'A horizontal scrollbar adds a non-row height').toEqual([]);
});
