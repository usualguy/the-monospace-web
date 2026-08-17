import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";var n,r,i,a,o,s,c;function l(){return(l=t((()=>{n={title:`Components/Button`},r={render:()=>e`
    <div class="row">
      <button>Secondary</button>
      <button class="btn--primary">Primary</button>
      <button class="btn--danger">Danger</button>
      <button class="btn--ghost">Ghost</button>
      <a href="#" class="btn">Link</a>
    </div>`},i={render:()=>e`
    <div class="row">
      <button class="btn--sm">Small</button>
      <button>Default</button>
      <button class="btn--lg">Large</button>
    </div>`},a={render:()=>e`
    <div class="row">
      <button disabled>Disabled</button>
      <button class="btn--primary" disabled>Disabled primary</button>
      <button aria-busy="true">Deploying</button>
    </div>`},o={render:()=>e`<button class="btn--primary btn--block">Deploy</button>`},s={render:()=>e`
    <div class="row">
      <button class="btn--primary">First</button>
      <button>Second</button>
    </div>`},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <button>Secondary</button>
      <button class="btn--primary">Primary</button>
      <button class="btn--danger">Danger</button>
      <button class="btn--ghost">Ghost</button>
      <a href="#" class="btn">Link</a>
    </div>\`
}`,...r.parameters?.docs?.source},description:{story:"A bare <button> is the secondary button — index.css already styles it.\nOnly intent, size and `.btn` (so a link can borrow the look) are added.",...r.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <button class="btn--sm">Small</button>
      <button>Default</button>
      <button class="btn--lg">Large</button>
    </div>\`
}`,...i.parameters?.docs?.source},description:{story:`Whole grid rows only — one, two, three. A half-row control pushes every
 container that holds one off the grid.`,...i.parameters?.docs?.description}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <button disabled>Disabled</button>
      <button class="btn--primary" disabled>Disabled primary</button>
      <button aria-busy="true">Deploying</button>
    </div>\`
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => frag\`<button class="btn--primary btn--block">Deploy</button>\`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <button class="btn--primary">First</button>
      <button>Second</button>
    </div>\`
}`,...s.parameters?.docs?.source},description:{story:`The ring is an outline on :focus-visible, so it never moves the control.

Deliberately NOT focused here. \`.focus()\` from script does not reliably set
:focus-visible — the browser only counts it as keyboard focus if the last
interaction was a key. The screenshot test presses Tab on any story whose
name contains "Focus", which is real keyboard modality and shows the ring.`,...s.parameters?.docs?.description}}},c=[`Variants`,`Sizes`,`States`,`FullWidth`,`FocusRing`]})))()}l();export{s as FocusRing,o as FullWidth,i as Sizes,a as States,r as Variants,c as __namedExportsOrder,n as default};