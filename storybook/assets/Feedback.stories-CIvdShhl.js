import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";var n,r,i,a,o,s;function c(){return(c=t((()=>{n={title:`Components/Feedback`},r={render:()=>e`
    <div class="row">
      <span class="badge">Neutral</span>
      <span class="badge badge--accent">Accent</span>
      <span class="badge badge--success">Healthy</span>
      <span class="badge badge--warning">Lagging</span>
      <span class="badge badge--danger">Down</span>
    </div>`},i={render:()=>e`
    <div class="row">
      <span class="badge badge--solid">Neutral</span>
      <span class="badge badge--solid badge--accent">Accent</span>
      <span class="badge badge--solid badge--success">Healthy</span>
      <span class="badge badge--solid badge--warning">Lagging</span>
      <span class="badge badge--solid badge--danger">Down</span>
    </div>`},a={render:()=>e`
    <div class="stack" style="max-width: 56ch">
      <div class="toast toast--accent">
        <b aria-hidden="true">[i]</b>
        <div><p>Snapshot scheduled</p><p>Runs tonight at 03:00 UTC.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--success">
        <b aria-hidden="true">[&#10003;]</b>
        <div><p>Deploy complete</p><p>4 nodes updated in 38s.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--warning">
        <b aria-hidden="true">[!]</b>
        <div><p>Replica lagging</p><p>node-03 is 340 ms behind primary.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--danger">
        <b aria-hidden="true">[&#10005;]</b>
        <div><p>Node unreachable</p><p>node-04 has not responded for 5 minutes.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
    </div>`},o={parameters:{screenshot:{skip:!0}},render:()=>{let t=e`
      <div class="row">
        <button data-toast="success">Success</button>
        <button data-toast="warning">Warning</button>
        <button data-toast="danger">Error</button>
      </div>`,n=document.querySelector(`.toast-region`);n||(n=document.createElement(`ul`),n.className=`toast-region`,n.setAttribute(`role`,`status`),n.setAttribute(`aria-live`,`polite`),document.body.appendChild(n));let r={success:`[✓]`,warning:`[!]`,danger:`[✕]`},i={success:[`Deploy complete`,`4 nodes updated in 38s.`],warning:[`Replica lagging`,`node-03 is 340 ms behind primary.`],danger:[`Node unreachable`,`node-04 has not responded for 5 minutes.`]};return t.querySelectorAll(`[data-toast]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.toast,a=document.createElement(`li`);a.className=`toast toast--${t}`;let o=document.createElement(`b`);o.setAttribute(`aria-hidden`,`true`),o.textContent=r[t];let s=document.createElement(`div`),c=document.createElement(`p`);c.textContent=i[t][0];let l=document.createElement(`p`);l.textContent=i[t][1],s.append(c,l);let u=document.createElement(`button`);u.className=`close`,u.setAttribute(`aria-label`,`Dismiss`),u.textContent=`✕`,u.addEventListener(`click`,()=>a.remove()),a.append(o,s,u),n.appendChild(a),setTimeout(()=>a.remove(),6e3)})}),t}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <span class="badge">Neutral</span>
      <span class="badge badge--accent">Accent</span>
      <span class="badge badge--success">Healthy</span>
      <span class="badge badge--warning">Lagging</span>
      <span class="badge badge--danger">Down</span>
    </div>\`
}`,...r.parameters?.docs?.source},description:{story:`A badge carries its state as a word as well as a colour, so it still reads
 in monochrome or to anyone who cannot separate the hues.`,...r.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <span class="badge badge--solid">Neutral</span>
      <span class="badge badge--solid badge--accent">Accent</span>
      <span class="badge badge--solid badge--success">Healthy</span>
      <span class="badge badge--solid badge--warning">Lagging</span>
      <span class="badge badge--solid badge--danger">Down</span>
    </div>\`
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="stack" style="max-width: 56ch">
      <div class="toast toast--accent">
        <b aria-hidden="true">[i]</b>
        <div><p>Snapshot scheduled</p><p>Runs tonight at 03:00 UTC.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--success">
        <b aria-hidden="true">[&#10003;]</b>
        <div><p>Deploy complete</p><p>4 nodes updated in 38s.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--warning">
        <b aria-hidden="true">[!]</b>
        <div><p>Replica lagging</p><p>node-03 is 340 ms behind primary.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
      <div class="toast toast--danger">
        <b aria-hidden="true">[&#10005;]</b>
        <div><p>Node unreachable</p><p>node-04 has not responded for 5 minutes.</p></div>
        <button class="close" aria-label="Dismiss">&#10005;</button>
      </div>
    </div>\`
}`,...a.parameters?.docs?.source},description:{story:`Toasts in place rather than in the fixed region, so the screenshot is stable.
Each leads with a bracketed marker on the same reasoning as the badge.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => {
    const node = frag\`
      <div class="row">
        <button data-toast="success">Success</button>
        <button data-toast="warning">Warning</button>
        <button data-toast="danger">Error</button>
      </div>\`;
    let region = document.querySelector('.toast-region');
    if (!region) {
      region = document.createElement('ul');
      region.className = 'toast-region';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    const GLYPH = {
      success: '[✓]',
      warning: '[!]',
      danger: '[✕]'
    };
    const COPY = {
      success: ['Deploy complete', '4 nodes updated in 38s.'],
      warning: ['Replica lagging', 'node-03 is 340 ms behind primary.'],
      danger: ['Node unreachable', 'node-04 has not responded for 5 minutes.']
    };
    node.querySelectorAll('[data-toast]').forEach(btn => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.toast;
        const li = document.createElement('li');
        li.className = \`toast toast--\${kind}\`;
        const icon = document.createElement('b');
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = GLYPH[kind];
        const body = document.createElement('div');
        const t = document.createElement('p');
        t.textContent = COPY[kind][0];
        const m = document.createElement('p');
        m.textContent = COPY[kind][1];
        body.append(t, m);
        const close = document.createElement('button');
        close.className = 'close';
        close.setAttribute('aria-label', 'Dismiss');
        close.textContent = '✕';
        close.addEventListener('click', () => li.remove());
        li.append(icon, body, close);
        region.appendChild(li);
        setTimeout(() => li.remove(), 6000);
      });
    });
    return node;
  }
}`,...o.parameters?.docs?.source},description:{story:`The live-region version, for trying in Storybook. Not screenshotted — it
 is fixed-position and self-dismissing, so it would never be stable.`,...o.parameters?.docs?.description}}},s=[`BadgeOutline`,`BadgeSolid`,`Toasts`,`ToastLive`]})))()}c();export{r as BadgeOutline,i as BadgeSolid,o as ToastLive,a as Toasts,s as __namedExportsOrder,n as default};