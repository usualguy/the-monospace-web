import { frag } from './helpers.js';

export default {
  title: 'Foundations/Layout',
};

/**
 * index.css's `.grid` lays out equal columns that still land on character
 * boundaries. The column count comes from the number of children, so the
 * markup carries no numbers.
 *
 * The cells are bordered here only so the column edges are visible — `.grid`
 * says nothing about how its children look.
 */
export const Grid = {
  render: () => frag`
    <div>
      <style>
        .grid > .cell {
          border: var(--border-width) solid var(--color-border);
          padding: calc(var(--space-0-5) - var(--border-width)) var(--space-col-1);
        }
      </style>
      <div class="grid">
        <div class="cell">us-east-1</div>
        <div class="cell">eu-west-2</div>
      </div>
      <div class="grid">
        <div class="cell">node-01</div>
        <div class="cell">node-02</div>
        <div class="cell">node-03</div>
      </div>
      <div class="grid">
        <div class="cell">primary</div>
        <div class="cell">replica</div>
        <div class="cell">replica</div>
        <div class="cell">witness</div>
      </div>
    </div>`,
};

/** A hierarchy drawn with connector rules. */
export const Tree = {
  render: () => frag`
    <ul class="tree">
      <li><strong>cluster</strong>
        <ul>
          <li>us-east-1
            <ul>
              <li>node-01 (primary)</li>
              <li>node-02</li>
            </ul>
          </li>
          <li>eu-west-2
            <ul><li>node-03</li></ul>
          </li>
        </ul>
      </li>
    </ul>`,
};

/** Row and column gaps set separately — a `gap` shorthand would space wrapped
 *  lines by a horizontal unit, which is not a grid row. */
export const Row = {
  render: () => frag`
    <div class="row">
      <button class="btn--primary">Apply</button>
      <button>Cancel</button>
      <span class="badge badge--success">Healthy</span>
      <span class="badge badge--warning">Lagging</span>
    </div>`,
};

export const Stack = {
  render: () => frag`
    <div class="stack">
      <div class="card"><div>First</div></div>
      <div class="card"><div>Second</div></div>
      <div class="card"><div>Third</div></div>
    </div>`,
};

/** Diagrams are preformatted text, which is the whole reason for the grid. */
export const AsciiDrawing = {
  render: () => frag`
    <figure>
      <pre>
     primary            replica           replica
   +-----------+      +-----------+     +-----------+
   |  node-01  | ---> |  node-02  |     |  node-03  |
   | us-east-1 |  |   | us-east-1 |     | eu-west-2 |
   +-----------+  +-------------------->+-----------+
         |              0 ms              340 ms
      writes
      </pre>
      <figcaption>Replication topology. Lag is measured against the primary.</figcaption>
    </figure>`,
};
