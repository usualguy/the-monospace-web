import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";function n(e){let t=e.querySelector(`[role="tablist"]`),n=Array.from(t.querySelectorAll(`[role="tab"]`)),r=t=>{t.disabled||(n.forEach(n=>{let r=n===t;n.setAttribute(`aria-selected`,String(r)),n.tabIndex=r?0:-1,e.querySelector(`#`+n.getAttribute(`aria-controls`)).toggleAttribute(`hidden`,!r)}),t.focus())};return n.forEach(e=>e.addEventListener(`click`,()=>r(e))),t.addEventListener(`keydown`,e=>{let t=n.indexOf(document.activeElement);if(t<0)return;let i;if(e.key===`ArrowRight`)i=n[(t+1)%n.length];else if(e.key===`ArrowLeft`)i=n[(t-1+n.length)%n.length];else if(e.key===`Home`)i=n[0];else if(e.key===`End`)i=n[n.length-1];else return;e.preventDefault();let a=e.key===`ArrowLeft`||e.key===`End`,o=0;for(;i&&i.disabled&&o++<n.length;){let e=n.indexOf(i);i=a?n[(e-1+n.length)%n.length]:n[(e+1)%n.length]}i&&!i.disabled&&r(i)}),e}var r,i,a,o;function s(){return(s=t((()=>{r={title:`Components/Tabs`},i={render:()=>n(e`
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
      </div>`)},a={render:()=>n(e`
      <div>
        <div role="tablist" aria-label="Cluster detail">
          <button role="tab" id="s1" aria-controls="q1" aria-selected="false" tabindex="-1">Overview</button>
          <button role="tab" id="s2" aria-controls="q2" aria-selected="true" tabindex="0">Metrics</button>
          <button role="tab" id="s3" aria-controls="q3" aria-selected="false" tabindex="-1">Logs</button>
        </div>
        <div role="tabpanel" id="q1" aria-labelledby="s1" tabindex="0" hidden>Four nodes across three regions.</div>
        <div role="tabpanel" id="q2" aria-labelledby="s2" tabindex="0">Read latency 12 ms, write 34 ms.</div>
        <div role="tabpanel" id="q3" aria-labelledby="s3" tabindex="0" hidden>No entries in the last hour.</div>
      </div>`)},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => wire(frag\`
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
      </div>\`)
}`,...i.parameters?.docs?.source},description:{story:`Styled through ARIA roles rather than classes, so the way it looks cannot
drift from what a screen reader is told — wrong roles means no styling at
all. Roving tabindex: the strip is one stop in the tab order and the arrow
keys move within it, stepping over disabled tabs.`,...i.parameters?.docs?.description}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => {
    const node = wire(frag\`
      <div>
        <div role="tablist" aria-label="Cluster detail">
          <button role="tab" id="s1" aria-controls="q1" aria-selected="false" tabindex="-1">Overview</button>
          <button role="tab" id="s2" aria-controls="q2" aria-selected="true" tabindex="0">Metrics</button>
          <button role="tab" id="s3" aria-controls="q3" aria-selected="false" tabindex="-1">Logs</button>
        </div>
        <div role="tabpanel" id="q1" aria-labelledby="s1" tabindex="0" hidden>Four nodes across three regions.</div>
        <div role="tabpanel" id="q2" aria-labelledby="s2" tabindex="0">Read latency 12 ms, write 34 ms.</div>
        <div role="tabpanel" id="q3" aria-labelledby="s3" tabindex="0" hidden>No entries in the last hour.</div>
      </div>\`);
    return node;
  }
}`,...a.parameters?.docs?.source},description:{story:`Second tab selected, to show the join between the strip and the panel.`,...a.parameters?.docs?.description}}},o=[`Default`,`SecondSelected`]})))()}s();export{i as Default,a as SecondSelected,o as __namedExportsOrder,r as default};