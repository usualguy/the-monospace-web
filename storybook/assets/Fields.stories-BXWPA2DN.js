import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";var n,r,i,a,o,s,c,l,u;function d(){return(d=t((()=>{n={title:`Components/Fields`},r={render:()=>e`
    <label for="host">Hostname</label>
    <input id="host" type="text" value="db-primary.internal">
    <label for="notes">Notes</label>
    <textarea id="notes" rows="2">Drain before promoting.</textarea>`},i={render:()=>e`
    <label for="region">Region</label>
    <select id="region">
      <option>us-east-1</option>
      <option>eu-west-2</option>
      <option>ap-southeast-1</option>
    </select>`},a={render:()=>e`
    <label for="port">Port</label>
    <input id="port" type="number" value="5432" aria-describedby="port-hint">
    <small id="port-hint">Between 1024 and 65535.</small>`},o={render:()=>e`
    <label for="replicas">Replica count</label>
    <input id="replicas" value="-1" aria-invalid="true" aria-describedby="replicas-error">
    <span class="error-text" id="replicas-error">Must be a positive integer.</span>`},s={render:()=>e`
    <label for="locked">Instance class</label>
    <input id="locked" type="text" value="t3.micro" disabled>
    <label for="locked-region">Region</label>
    <select id="locked-region" disabled><option>us-east-1</option></select>`},c={render:()=>e`
    <fieldset>
      <legend>Tier</legend>
      <label><input type="radio" name="tier" checked> Standard</label>
      <label><input type="radio" name="tier"> High availability</label>
      <label><input type="radio" name="tier" disabled> Reserved (unavailable)</label>
    </fieldset>`},l={render:()=>e`
    <label for="focus-host">Hostname</label>
    <input id="focus-host" type="text" value="db-primary.internal">`},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <label for="host">Hostname</label>
    <input id="host" type="text" value="db-primary.internal">
    <label for="notes">Notes</label>
    <textarea id="notes" rows="2">Drain before promoting.</textarea>\`
}`,...r.parameters?.docs?.source},description:{story:`Labels, inputs and textareas are all styled by index.css with no classes.`,...r.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <label for="region">Region</label>
    <select id="region">
      <option>us-east-1</option>
      <option>eu-west-2</option>
      <option>ap-southeast-1</option>
    </select>\`
}`,...i.parameters?.docs?.source},description:{story:`select is the gap this layer closes first: index.css styles input, button
and textarea but not select, so a dropdown otherwise renders as a raw
browser widget next to fully styled siblings.`,...i.parameters?.docs?.description}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <label for="port">Port</label>
    <input id="port" type="number" value="5432" aria-describedby="port-hint">
    <small id="port-hint">Between 1024 and 65535.</small>\`
}`,...a.parameters?.docs?.source},description:{story:`A <small> directly after a field is that field's hint.`,...a.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <label for="replicas">Replica count</label>
    <input id="replicas" value="-1" aria-invalid="true" aria-describedby="replicas-error">
    <span class="error-text" id="replicas-error">Must be a positive integer.</span>\`
}`,...o.parameters?.docs?.source},description:{story:`Invalid is driven by aria-invalid rather than :invalid, so what is seen
matches what a screen reader is told, and it does not fire on fields nobody
has reached yet. The marker carries the state without colour.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <label for="locked">Instance class</label>
    <input id="locked" type="text" value="t3.micro" disabled>
    <label for="locked-region">Region</label>
    <select id="locked-region" disabled><option>us-east-1</option></select>\`
}`,...s.parameters?.docs?.source},description:{story:`index.css has no disabled styling at all; a11y.css adds it.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <fieldset>
      <legend>Tier</legend>
      <label><input type="radio" name="tier" checked> Standard</label>
      <label><input type="radio" name="tier"> High availability</label>
      <label><input type="radio" name="tier" disabled> Reserved (unavailable)</label>
    </fieldset>\`
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <label for="focus-host">Hostname</label>
    <input id="focus-host" type="text" value="db-primary.internal">\`
}`,...l.parameters?.docs?.source},description:{story:`Focus ring — the test presses Tab (see the note in Button.stories.js).`,...l.parameters?.docs?.description}}},u=[`TextFields`,`Select`,`WithHint`,`Invalid`,`Disabled`,`Fieldset`,`FocusRing`]})))()}d();export{s as Disabled,c as Fieldset,l as FocusRing,o as Invalid,i as Select,r as TextFields,a as WithHint,u as __namedExportsOrder,n as default};