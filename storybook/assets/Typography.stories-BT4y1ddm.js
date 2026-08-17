import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";var n,r,i,a,o,s,c,l;function u(){return(u=t((()=>{n={title:`Foundations/Typography`},r={render:()=>e`
    <div>
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>
      <h6>Heading 6</h6>
    </div>`},i={render:()=>e`
    <p>
      Text sits on the grid. <code>inline code</code>, <strong>bold</strong>,
      <em>italic</em>, a <kbd>&#8984;K</kbd> key, and <a href="#">links</a> all
      share the same baseline.
    </p>`},a={render:()=>e`
    <blockquote>
      A blockquote takes a rule down its left edge and the muted ink. Everything
      stays on the same rhythm as the paragraphs around it.
    </blockquote>`},o={render:()=>e`
    <div>
      <p>Above the rule.</p>
      <hr>
      <p>Below the rule.</p>
    </div>`},s={render:()=>e`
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
    </div>`},c={render:()=>e`
    <pre><code>$ make check
  78/78 contrast pairings pass
  grid: 94% on-grid</code></pre>`},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div>
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
      <h4>Heading 4</h4>
      <h5>Heading 5</h5>
      <h6>Heading 6</h6>
    </div>\`
}`,...r.parameters?.docs?.source},description:{story:`index.css sizes only h1 and h2 and leaves the other four to the browser,
which renders h5 and h6 smaller than body text. This layer sizes all six,
each in a whole number of grid rows.`,...r.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <p>
      Text sits on the grid. <code>inline code</code>, <strong>bold</strong>,
      <em>italic</em>, a <kbd>&#8984;K</kbd> key, and <a href="#">links</a> all
      share the same baseline.
    </p>\`
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <blockquote>
      A blockquote takes a rule down its left edge and the muted ink. Everything
      stays on the same rhythm as the paragraphs around it.
    </blockquote>\`
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div>
      <p>Above the rule.</p>
      <hr>
      <p>Below the rule.</p>
    </div>\`
}`,...o.parameters?.docs?.source},description:{story:`A rule is four rows: one for itself and one and a half of margin each side.
Between paragraphs those margins collapse to a clean four rows; directly
above a heading they collapse to four and a half and drift the page.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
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
    </div>\`
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <pre><code>$ make check
  78/78 contrast pairings pass
  grid: 94% on-grid</code></pre>\`
}`,...c.parameters?.docs?.source}}},l=[`Headings`,`Inline`,`Blockquote`,`HorizontalRule`,`Lists`,`Preformatted`]})))()}u();export{a as Blockquote,r as Headings,o as HorizontalRule,i as Inline,s as Lists,c as Preformatted,l as __namedExportsOrder,n as default};