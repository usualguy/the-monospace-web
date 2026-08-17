import { frag, el } from './helpers.js';

export default {
  title: 'Components/Surfaces',
};

/**
 * Nothing in HTML means "card", so this takes a class — but its parts are real
 * <header> and <footer> elements. The header and footer are each exactly two
 * grid rows including their dividing border, so the body alone decides the
 * card's height whether or not either is present.
 */
export const Card = {
  render: () => frag`
    <div class="card">
      <header>Cluster</header>
      <div>Four nodes across three regions. One replica is lagging and one is unreachable.</div>
      <footer>
        <button class="btn--sm btn--primary">Apply</button>
        <button class="btn--sm">Cancel</button>
      </footer>
    </div>`,
};

export const CardBodyOnly = {
  render: () => frag`
    <div class="card">
      <div>A card with no header and no footer still comes out a whole number of rows tall.</div>
    </div>`,
};

export const CardRaised = {
  render: () => frag`
    <div class="card card--raised">
      <header>Raised</header>
      <div>A hard offset shadow &mdash; zero blur, on the same 2px rhythm as the borders.</div>
    </div>`,
};

export const CardMuted = {
  render: () => frag`
    <div class="card card--muted">
      <header>Muted</header>
      <div>Sits on the muted surface token, for secondary content.</div>
    </div>`,
};

/**
 * A native <dialog>, no class. Focus trapping, inertness and Esc come from the
 * browser. Rendered open here so it can be screenshotted; `show()` rather than
 * `showModal()` because the top layer escapes the story frame's clipping and
 * would produce an unstable capture.
 */
export const Dialog = {
  render: () => {
    const node = frag`
      <dialog open aria-labelledby="dlg-title">
        <header>
          <h2 id="dlg-title">Destroy cluster</h2>
          <button class="close" aria-label="Close">&#10005;</button>
        </header>
        <div>This removes the primary and all replicas. Snapshots older than 30 days are not retained.</div>
        <footer>
          <button>Cancel</button>
          <button class="btn--danger">Destroy</button>
        </footer>
      </dialog>`;
    return node;
  },
};

/** The interactive version, for clicking through in Storybook. */
export const DialogModal = {
  render: () => {
    const node = frag`
      <button class="btn--primary" data-open>Open dialog</button>
      <dialog aria-labelledby="dlg2-title">
        <header>
          <h2 id="dlg2-title">Destroy cluster</h2>
          <button class="close" data-close aria-label="Close">&#10005;</button>
        </header>
        <div>This removes the primary and all replicas.</div>
        <footer>
          <button data-close>Cancel</button>
          <button class="btn--danger" data-close>Destroy</button>
        </footer>
      </dialog>`;
    const dlg = node.querySelector('dialog');
    node.querySelector('[data-open]').addEventListener('click', () => dlg.showModal());
    node.querySelectorAll('[data-close]').forEach((b) =>
      b.addEventListener('click', () => dlg.close())
    );
    return node;
  },
};
