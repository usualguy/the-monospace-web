/** @type {import('@storybook/html-vite').StorybookConfig} */
export default {
  stories: ['../stories/**/*.stories.js'],
  framework: {
    name: '@storybook/html-vite',
    options: {},
  },
  // Stories are plain HTML strings against the real stylesheets — no framework,
  // no component runtime. Storybook is a dev dependency only; nothing here is
  // needed to consume the CSS.
  addons: [],
  core: { disableTelemetry: true },
};
