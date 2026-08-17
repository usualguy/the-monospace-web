import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";var n,r,i,a,o,s,c;function l(){return(l=t((()=>{n={title:`Foundations/Layout`},r={render:()=>e`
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
    </div>`},i={render:()=>e`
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
    </ul>`},a={render:()=>e`
    <div class="row">
      <button class="btn--primary">Apply</button>
      <button>Cancel</button>
      <span class="badge badge--success">Healthy</span>
      <span class="badge badge--warning">Lagging</span>
    </div>`},o={render:()=>e`
    <div class="stack">
      <div class="card"><div>First</div></div>
      <div class="card"><div>Second</div></div>
      <div class="card"><div>Third</div></div>
    </div>`},s={render:()=>e`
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
    </figure>`},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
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
    </div>\`
}`,...r.parameters?.docs?.source},description:{story:`index.css's \`.grid\` lays out equal columns that still land on character
boundaries. The column count comes from the number of children, so the
markup carries no numbers.

The cells are bordered here only so the column edges are visible — \`.grid\`
says nothing about how its children look.`,...r.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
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
    </ul>\`
}`,...i.parameters?.docs?.source},description:{story:`A hierarchy drawn with connector rules.`,...i.parameters?.docs?.description}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <button class="btn--primary">Apply</button>
      <button>Cancel</button>
      <span class="badge badge--success">Healthy</span>
      <span class="badge badge--warning">Lagging</span>
    </div>\`
}`,...a.parameters?.docs?.source},description:{story:"Row and column gaps set separately — a `gap` shorthand would space wrapped\n lines by a horizontal unit, which is not a grid row.",...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="stack">
      <div class="card"><div>First</div></div>
      <div class="card"><div>Second</div></div>
      <div class="card"><div>Third</div></div>
    </div>\`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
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
    </figure>\`
}`,...s.parameters?.docs?.source},description:{story:`Diagrams are preformatted text, which is the whole reason for the grid.`,...s.parameters?.docs?.description}}},c=[`Grid`,`Tree`,`Row`,`Stack`,`AsciiDrawing`]})))()}l();export{s as AsciiDrawing,r as Grid,a as Row,o as Stack,i as Tree,c as __namedExportsOrder,n as default};