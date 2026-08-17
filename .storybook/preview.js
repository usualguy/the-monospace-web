// The real stylesheets, in the order the layer requires. tokens.css must come
// after index.css for its bridge to take effect.
import '../src/reset.css';
import '../src/index.css';
import '../src/tokens.css';
import '../src/components.css';
import '../src/a11y.css';

export const globalTypes = {
  theme: {
    description: 'Colour theme',
    toolbar: {
      title: 'Theme',
      icon: 'circlehollow',
      items: [
        { value: 'light', title: 'Light' },
        { value: 'dark', title: 'Dark' },
        { value: 'system', title: 'System' },
      ],
      dynamicTitle: true,
    },
  },
  grid: {
    description: 'Character grid overlay',
    toolbar: {
      title: 'Grid',
      icon: 'grid',
      items: [
        { value: 'off', title: 'Grid off' },
        { value: 'on', title: 'Grid on' },
      ],
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = { theme: 'light', grid: 'off' };

export const decorators = [
  (story, context) => {
    const root = document.documentElement;

    // 'system' means stamp nothing and let prefers-color-scheme decide — the
    // same three-state behaviour tokens.css implements.
    if (context.globals.theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', context.globals.theme);

    // index.css's own debug grid, driven the way its script drives it.
    document.body.classList.toggle('debug', context.globals.grid === 'on');
    let overlay = document.body.querySelector(':scope > .debug-grid');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'debug-grid';
      document.body.appendChild(overlay);
    }

    const el = story();
    return typeof el === 'string' ? el : el;
  },
];

export const parameters = {
  // Screenshots are taken of the whole frame, so keep the padding predictable
  // and on the grid.
  layout: 'fullscreen',
  controls: { expanded: true },
};
