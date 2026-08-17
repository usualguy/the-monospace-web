import { frag } from './helpers.js';

export default {
  title: 'Components/Feedback',
};

/** A badge carries its state as a word as well as a colour, so it still reads
 *  in monochrome or to anyone who cannot separate the hues. */
export const BadgeOutline = {
  render: () => frag`
    <div class="row">
      <span class="badge">Neutral</span>
      <span class="badge badge--accent">Accent</span>
      <span class="badge badge--success">Healthy</span>
      <span class="badge badge--warning">Lagging</span>
      <span class="badge badge--danger">Down</span>
    </div>`,
};

export const BadgeSolid = {
  render: () => frag`
    <div class="row">
      <span class="badge badge--solid">Neutral</span>
      <span class="badge badge--solid badge--accent">Accent</span>
      <span class="badge badge--solid badge--success">Healthy</span>
      <span class="badge badge--solid badge--warning">Lagging</span>
      <span class="badge badge--solid badge--danger">Down</span>
    </div>`,
};

/**
 * Toasts in place rather than in the fixed region, so the screenshot is stable.
 * Each leads with a bracketed marker on the same reasoning as the badge.
 */
export const Toasts = {
  render: () => frag`
    <div class="stack" style="max-width: 56ch">
      <div class="toast toast--accent">
        <b aria-hidden="true">[i]</b>
        <div><p>Snapshot scheduled</p><p>Runs tonight at 03:00 UTC.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--success">
        <b aria-hidden="true">[&#10003;]</b>
        <div><p>Deploy complete</p><p>4 nodes updated in 38s.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--warning">
        <b aria-hidden="true">[!]</b>
        <div><p>Replica lagging</p><p>node-03 is 340 ms behind primary.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--danger">
        <b aria-hidden="true">[&#10005;]</b>
        <div><p>Node unreachable</p><p>node-04 has not responded for 5 minutes.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
    </div>`,
};

/** The live-region version, for trying in Storybook. Not screenshotted — it
 *  is fixed-position and self-dismissing, so it would never be stable. */
export const ToastLive = {
  parameters: { screenshot: { skip: true } },
  render: () => {
    const node = frag`
      <div class="row">
        <button data-toast="success">Success</button>
        <button data-toast="warning">Warning</button>
        <button data-toast="danger">Error</button>
      </div>`;

    let region = document.querySelector('.toast-region');
    if (!region) {
      region = document.createElement('ul');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }

    const GLYPH = { success: '[✓]', warning: '[!]', danger: '[✕]' };
    const COPY = {
      success: ['Deploy complete', '4 nodes updated in 38s.'],
      warning: ['Replica lagging', 'node-03 is 340 ms behind primary.'],
      danger: ['Node unreachable', 'node-04 has not responded for 5 minutes.'],
    };

    node.querySelectorAll('[data-toast]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.toast;
        const li = document.createElement('li');
        li.className = `toast toast--${kind}`;

        const icon = document.createElement('b');
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = GLYPH[kind];

        const body = document.createElement('div');
        const t = document.createElement('p');
        t.textContent = COPY[kind][0];
        const m = document.createElement('p');
        m.textContent = COPY[kind][1];
        body.append(t, m);

        const close = document.createElement('button');
        close.className = 'close';
        close.setAttribute('aria-label', 'Dismiss');
        close.textContent = '✕';
        close.addEventListener('click', () => li.remove());

        li.append(icon, body, close);
        region.appendChild(li);
        setTimeout(() => li.remove(), 6000);
      });
    });

    return node;
  },
};
