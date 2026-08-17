import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";var n,r,i,a,o,s,c,l;function u(){return(u=t((()=>{n={title:`Components/Surfaces`},r={render:()=>e`
    <div class="card">
      <header>Cluster</header>
      <div>Four nodes across three regions. One replica is lagging and one is unreachable.</div>
      <footer>
        <button class="btn--sm btn--primary">Apply</button>
        <button class="btn--sm">Cancel</button>
      </footer>
    </div>`},i={render:()=>e`
    <div class="card">
      <div>A card with no header and no footer still comes out a whole number of rows tall.</div>
    </div>`},a={render:()=>e`
    <div class="card card--raised">
      <header>Raised</header>
      <div>A hard offset shadow &mdash; zero blur, on the same 2px rhythm as the borders.</div>
    </div>`},o={render:()=>e`
    <div class="card card--muted">
      <header>Muted</header>
      <div>Sits on the muted surface token, for secondary content.</div>
    </div>`},s={render:()=>e`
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
      </dialog>`},c={render:()=>{let t=e`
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
      </dialog>`,n=t.querySelector(`dialog`);return t.querySelector(`[data-open]`).addEventListener(`click`,()=>n.showModal()),t.querySelectorAll(`[data-close]`).forEach(e=>e.addEventListener(`click`,()=>n.close())),t}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="card">
      <header>Cluster</header>
      <div>Four nodes across three regions. One replica is lagging and one is unreachable.</div>
      <footer>
        <button class="btn--sm btn--primary">Apply</button>
        <button class="btn--sm">Cancel</button>
      </footer>
    </div>\`
}`,...r.parameters?.docs?.source},description:{story:`Nothing in HTML means "card", so this takes a class — but its parts are real
<header> and <footer> elements. The header and footer are each exactly two
grid rows including their dividing border, so the body alone decides the
card's height whether or not either is present.`,...r.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="card">
      <div>A card with no header and no footer still comes out a whole number of rows tall.</div>
    </div>\`
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="card card--raised">
      <header>Raised</header>
      <div>A hard offset shadow &mdash; zero blur, on the same 2px rhythm as the borders.</div>
    </div>\`
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="card card--muted">
      <header>Muted</header>
      <div>Sits on the muted surface token, for secondary content.</div>
    </div>\`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const node = frag\`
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
      </dialog>\`;
    return node;
  }
}`,...s.parameters?.docs?.source},description:{story:"A native <dialog>, no class. Focus trapping, inertness and Esc come from the\nbrowser. Rendered open here so it can be screenshotted; `show()` rather than\n`showModal()` because the top layer escapes the story frame's clipping and\nwould produce an unstable capture.",...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const node = frag\`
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
      </dialog>\`;
    const dlg = node.querySelector('dialog');
    node.querySelector('[data-open]').addEventListener('click', () => dlg.showModal());
    node.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => dlg.close()));
    return node;
  }
}`,...c.parameters?.docs?.source},description:{story:`The interactive version, for clicking through in Storybook.`,...c.parameters?.docs?.description}}},l=[`Card`,`CardBodyOnly`,`CardRaised`,`CardMuted`,`Dialog`,`DialogModal`]})))()}u();export{r as Card,i as CardBodyOnly,o as CardMuted,a as CardRaised,s as Dialog,c as DialogModal,l as __namedExportsOrder,n as default};