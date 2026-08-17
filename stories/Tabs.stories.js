import { frag } from './helpers.js';

export default {
  title: 'Components/Tabs',
};

function wire(node) {
  const tablist = node.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

  const select = (tab) => {
    if (tab.disabled) return;
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      node.querySelector('#' + t.getAttribute('aria-controls'))
        .toggleAttribute('hidden', !on);
    });
    tab.focus();
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => select(tab)));

  tablist.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let next;
    if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    else return;
    e.preventDefault();

    const back = e.key === 'ArrowLeft' || e.key === 'End';
    let guard = 0;
    while (next && next.disabled && guard++ < tabs.length) {
      const j = tabs.indexOf(next);
      next = back ? tabs[(j - 1 + tabs.length) % tabs.length]
                  : tabs[(j + 1) % tabs.length];
    }
    if (next && !next.disabled) select(next);
  });

  return node;
}

/**
 * Styled through ARIA roles rather than classes, so the way it looks cannot
 * drift from what a screen reader is told — wrong roles means no styling at
 * all. Roving tabindex: the strip is one stop in the tab order and the arrow
 * keys move within it, stepping over disabled tabs.
 */
export const Default = {
  render: () =>
    wire(frag`
      <div>
        <div role="tablist" aria-label="Cluster detail">
          <button role="tab" id="t1" aria-controls="p1" aria-selected="true" tabindex="0">Overview</button>
          <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">Metrics</button>
          <button role="tab" id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">Logs</button>
          <button role="tab" id="t4" aria-controls="p4" aria-selected="false" tabindex="-1" disabled>Billing</button>
        </div>
        <div role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0">Four nodes across three regions.</div>
        <div role="tabpanel" id="p2" aria-labelledby="t2" tabindex="0" hidden>Read latency 12 ms, write 34 ms.</div>
        <div role="tabpanel" id="p3" aria-labelledby="t3" tabindex="0" hidden>No entries in the last hour.</div>
        <div role="tabpanel" id="p4" aria-labelledby="t4" tabindex="0" hidden>Unavailable.</div>
      </div>`),
};

/** Second tab selected, to show the join between the strip and the panel. */
export const SecondSelected = {
  render: () => {
    const node = wire(frag`
      <div>
        <div role="tablist" aria-label="Cluster detail">
          <button role="tab" id="s1" aria-controls="q1" aria-selected="false" tabindex="-1">Overview</button>
          <button role="tab" id="s2" aria-controls="q2" aria-selected="true" tabindex="0">Metrics</button>
          <button role="tab" id="s3" aria-controls="q3" aria-selected="false" tabindex="-1">Logs</button>
        </div>
        <div role="tabpanel" id="q1" aria-labelledby="s1" tabindex="0" hidden>Four nodes across three regions.</div>
        <div role="tabpanel" id="q2" aria-labelledby="s2" tabindex="0">Read latency 12 ms, write 34 ms.</div>
        <div role="tabpanel" id="q3" aria-labelledby="s3" tabindex="0" hidden>No entries in the last hour.</div>
      </div>`);
    return node;
  },
};
