import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from '@playwright/test';

/**
 * Screenshot every story, in both themes.
 *
 * Two sources of nondeterminism specific to this project have to be shut off
 * before any of this is meaningful:
 *
 *   1. index.css @imports a webfont from a CDN. Whether it arrives before
 *      layout depends on network timing, and the fallback has a different
 *      character width — which moves every element on the page. Blocked below,
 *      so every run uses the same fallback face.
 *
 *   2. Stories that animate or self-dismiss can never be stable. Those are
 *      excluded by name rather than screenshotted flakily.
 */

const STORYBOOK = path.join(process.cwd(), 'storybook-static', 'index.json');

/** Stories deliberately not captured, and why. */
const SKIP = new Set([
  // Fixed-position live region that self-dismisses after six seconds.
  'components-feedback--toast-live',
  // Opens in the top layer, which escapes the frame and captures unreliably.
  // The static `Dialog` story covers the same styling.
  'components-surfaces--dialog-modal',
]);

if (!fs.existsSync(STORYBOOK)) {
  throw new Error(
    'storybook-static/index.json not found — run `npm run build-storybook` first'
  );
}

const stories = Object.values(JSON.parse(fs.readFileSync(STORYBOOK, 'utf8')).entries)
  .filter((e) => e.type === 'story' && !SKIP.has(e.id));

test.describe('stories', () => {
  test.beforeEach(async ({ page }) => {
    // See note 1 above. Abort rather than fulfil, so a silent success can't
    // leave the real font in place on one run and not another.
    await page.route(/fonts\.(cdnfonts|googleapis|gstatic)\.com/, (route) => route.abort());
  });

  for (const story of stories) {
    test(story.id, async ({ page }, testInfo) => {
      const theme = testInfo.project.name; // 'light' | 'dark'

      await page.goto(
        `/iframe.html?id=${encodeURIComponent(story.id)}` +
          `&globals=theme:${theme}&viewMode=story`
      );

      // Storybook signals a rendered story on the root element.
      await page.waitForSelector('#storybook-root', { state: 'attached' });
      await expect
        .poll(() => page.locator('#storybook-root').innerHTML(), { timeout: 10_000 })
        .not.toBe('');
      await page.evaluate(() => document.fonts.ready);

      // Real keyboard modality — `.focus()` from script does not reliably set
      // :focus-visible, so the ring would not appear.
      if (story.id.includes('focus-ring')) {
        await page.keyboard.press('Tab');
      }

      await expect(page).toHaveScreenshot(`${story.id}.png`, { fullPage: true });
    });
  }
});
