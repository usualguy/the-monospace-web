import { frag } from './helpers.js';

export default {
  title: 'Foundations/Colour',
};

const NEUTRAL = [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950, 1000];
const HUE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const HUES = ['accent', 'success', 'warning', 'danger'];

/** Chips are inline so they line up on the character grid; the swatch itself
 *  is a bordered block one row tall, and the step number sits beside it. */
function ramp(name, steps, prefix) {
  const cells = steps
    .map(
      (s) => `<td class="width-min">
        <span class="swatch" style="--sw: var(--${prefix}-${s})"></span> ${s}
      </td>`
    )
    .join('');
  return `<tr><th class="width-min">${name}</th>${cells}<td class="width-auto"></td></tr>`;
}

/**
 * The four colours index.css uses keep their exact values but are now the
 * visible surface of a full ramp. Neutrals pass through the original greys:
 * #eee is step 100, #666 is step 600, #111 is step 950.
 *
 * Step index carries a fixed contract in both themes — 50/100 light-theme tint
 * surfaces, 200/300 dark-theme ink, 500/600 light-theme ink, 800/900
 * dark-theme tint surfaces. Switch the Theme toolbar to see the inversion.
 */
export const Ramps = {
  render: () => frag`
    <div>
      <style>
        .swatch {
          display: inline-block;
          width: 2ch;
          height: var(--space-1);
          vertical-align: top;
          background: var(--sw);
          border: var(--border-width-thin) solid var(--color-border-muted);
        }
      </style>
      <table>
        ${ramp('Neutral', NEUTRAL, 'n')}
        ${HUES.map((h) => ramp(h[0].toUpperCase() + h.slice(1), HUE_STEPS, h)).join('')}
      </table>
    </div>`,
};

/** What components actually address. Raw ramp steps are theme-independent and
 *  must never be used directly — these aliases are what flip. */
export const SemanticAliases = {
  render: () => frag`
    <div>
      <style>
        .swatch {
          display: inline-block;
          width: 2ch;
          height: var(--space-1);
          vertical-align: top;
          background: var(--sw);
          border: var(--border-width-thin) solid var(--color-border-muted);
        }
      </style>
      <table>
        ${[
          'color-bg',
          'color-bg-subtle',
          'color-bg-muted',
          'color-text',
          'color-text-muted',
          'color-border',
          'color-focus',
          'color-accent',
          'color-success',
          'color-warning',
          'color-danger',
        ]
          .map(
            (t) =>
              `<tr><th class="width-min">--${t}</th>
               <td class="width-min"><span class="swatch" style="--sw: var(--${t})"></span></td>
               <td class="width-auto"></td></tr>`
          )
          .join('')}
      </table>
    </div>`,
};

/** Every pairing here is asserted by tools/check-contrast.py at >=4.5:1 for
 *  text and >=3:1 for borders and focus rings, in both themes. */
export const OnFills = {
  render: () => frag`
    <div class="row">
      <span class="badge badge--solid badge--accent">Accent fill</span>
      <span class="badge badge--solid badge--success">Success fill</span>
      <span class="badge badge--solid badge--warning">Warning fill</span>
      <span class="badge badge--solid badge--danger">Danger fill</span>
    </div>`,
};
