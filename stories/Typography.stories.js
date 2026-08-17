import { frag } from './helpers.js';

export default {
  title: 'Foundations/Typography',
};

/**
 * index.css sizes only h1 and h2 and leaves the other four to the browser,
 * which renders h5 and h6 smaller than body text. This layer sizes all six,
 * each in a whole number of grid rows.
 */
export const Headings = {
  render: () => frag`
    <div>
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>
      <h6>Heading 6</h6>
    </div>`,
};

export const Inline = {
  render: () => frag`
    <p>
      Text sits on the grid. <code>inline code</code>, <strong>bold</strong>,
      <em>italic</em>, a <kbd>&#8984;K</kbd> key, and <a href="#">links</a> all
      share the same baseline.
    </p>`,
};

export const Blockquote = {
  render: () => frag`
    <blockquote>
      A blockquote takes a rule down its left edge and the muted ink. Everything
      stays on the same rhythm as the paragraphs around it.
    </blockquote>`,
};

/**
 * A rule is four rows: one for itself and one and a half of margin each side.
 * Between paragraphs those margins collapse to a clean four rows; directly
 * above a heading they collapse to four and a half and drift the page.
 */
export const HorizontalRule = {
  render: () => frag`
    <div>
      <p>Above the rule.</p>
      <hr>
      <p>Below the rule.</p>
    </div>`,
};

export const Lists = {
  render: () => frag`
    <div>
      <ul>
        <li>Nodes are grouped by region</li>
        <li>Each region holds one primary
          <ul>
            <li>Replicas follow the primary</li>
            <li>Lag is measured against it</li>
          </ul>
        </li>
      </ul>
      <ol>
        <li>Drain connections</li>
        <li>Promote a replica</li>
        <li>Retire the old primary</li>
      </ol>
      <dl>
        <dt>Primary</dt>
        <dd>Accepts writes. One per cluster.</dd>
        <dt>Replica</dt>
        <dd>Read-only. Follows the primary and reports its lag.</dd>
      </dl>
    </div>`,
};

export const Preformatted = {
  render: () => frag`
    <pre><code>$ make check
  78/78 contrast pairings pass
  grid: 94% on-grid</code></pre>`,
};
