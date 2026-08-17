import { defineConfig, devices } from '@playwright/test';

const PORT = 6007;

export default defineConfig({
  testDir: './tests',

  // Baselines are platform-specific: font rasterisation differs between macOS
  // and Linux, so a snapshot taken on a laptop will never match CI. Baselines
  // here are Linux, generated in the same container CI uses —
  // `npm run test:visual:docker`. The platform is in the path so that is
  // obvious rather than surprising.
  snapshotPathTemplate:
    '{testDir}/__screenshots__/{platform}/{arg}{-projectName}{ext}',

  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],

  expect: {
    toHaveScreenshot: {
      // Strict on purpose. Playwright's defaults (threshold 0.2, and a
      // permissive diff ratio) do not fail on a changed token colour: a
      // moderate hue shift falls under the per-pixel threshold, so those
      // pixels are never counted as different at all, and a small component
      // is a rounding error against a full-page shot either way. Verified by
      // shifting --danger-600 and watching the suite pass.
      //
      // Because every run happens in one pinned container, rendering is
      // deterministic and there is no antialiasing noise to absorb. If this
      // ever does start flaking, raise maxDiffPixels — not threshold, which
      // is what blinds the comparison.
      threshold: 0,
      maxDiffPixels: 0,
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
    },
  },

  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    // A fixed device scale keeps snapshots comparable across machines.
    ...devices['Desktop Chrome'],
    viewport: { width: 900, height: 600 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
  },

  projects: [
    { name: 'light', use: { colorScheme: 'light' } },
    { name: 'dark', use: { colorScheme: 'dark' } },
  ],

  webServer: {
    // Serves the built Storybook. Run `npm run build-storybook` first.
    command: `python3 -m http.server ${PORT} --directory storybook-static --bind 127.0.0.1`,
    url: `http://127.0.0.1:${PORT}/index.json`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
