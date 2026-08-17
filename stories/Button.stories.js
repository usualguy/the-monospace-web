import { frag } from './helpers.js';

export default {
  title: 'Components/Button',
};

/**
 * A bare <button> is the secondary button — index.css already styles it.
 * Only intent, size and `.btn` (so a link can borrow the look) are added.
 */
export const Variants = {
  render: () => frag`
    <div class="row">
      <button>Secondary</button>
      <button class="btn--primary">Primary</button>
      <button class="btn--danger">Danger</button>
      <button class="btn--ghost">Ghost</button>
      <a href="#" class="btn">Link</a>
    </div>`,
};

/** Whole grid rows only — one, two, three. A half-row control pushes every
 *  container that holds one off the grid. */
export const Sizes = {
  render: () => frag`
    <div class="row">
      <button class="btn--sm">Small</button>
      <button>Default</button>
      <button class="btn--lg">Large</button>
    </div>`,
};

export const States = {
  render: () => frag`
    <div class="row">
      <button disabled>Disabled</button>
      <button class="btn--primary" disabled>Disabled primary</button>
      <button aria-busy="true">Deploying</button>
    </div>`,
};

export const FullWidth = {
  render: () => frag`<button class="btn--primary btn--block">Deploy</button>`,
};

/**
 * The ring is an outline on :focus-visible, so it never moves the control.
 *
 * Deliberately NOT focused here. `.focus()` from script does not reliably set
 * :focus-visible — the browser only counts it as keyboard focus if the last
 * interaction was a key. The screenshot test presses Tab on any story whose
 * name contains "Focus", which is real keyboard modality and shows the ring.
 */
export const FocusRing = {
  render: () => frag`
    <div class="row">
      <button class="btn--primary">First</button>
      <button>Second</button>
    </div>`,
};
