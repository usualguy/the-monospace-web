import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";var n,r,i,a,o,s,c;function l(){return(l=t((()=>{n={title:`Components/Table`},r={render:()=>e`
    <table>
      <tr><th class="width-min">Engine</th><td class="width-auto">postgres 16.2</td></tr>
      <tr><th class="width-min">Storage</th><td>512 GiB</td></tr>
      <tr><th class="width-min">Window</th><td>03:00&ndash;04:00 UTC</td></tr>
    </table>`},i={render:()=>e`
    <div class="table-scroll">
      <table class="table--striped">
        <caption>Cluster nodes</caption>
        <thead>
          <tr><th>Node</th><th>Region</th><th>Lag</th><th class="width-min">Status</th></tr>
        </thead>
        <tbody>
          <tr><td>node-01</td><td>us-east-1</td><td>0 ms</td><td><span class="badge badge--success">Healthy</span></td></tr>
          <tr><td>node-02</td><td>us-east-1</td><td>12 ms</td><td><span class="badge badge--success">Healthy</span></td></tr>
          <tr><td>node-03</td><td>eu-west-2</td><td>340 ms</td><td><span class="badge badge--warning">Lagging</span></td></tr>
          <tr><td>node-04</td><td>ap-southeast-1</td><td>&mdash;</td><td><span class="badge badge--danger">Down</span></td></tr>
        </tbody>
      </table>
    </div>`},a={render:()=>e`
    <table class="table--compact">
      <thead><tr><th>Key</th><th>Value</th></tr></thead>
      <tbody>
        <tr><td>engine</td><td>postgres 16.2</td></tr>
        <tr><td>storage</td><td>512 GiB</td></tr>
        <tr><td>backup_window</td><td>03:00&ndash;04:00 UTC</td></tr>
      </tbody>
    </table>`},o={render:()=>e`
    <table class="table--numeric">
      <thead><tr><th>Node</th><th>Reads/s</th><th>Writes/s</th></tr></thead>
      <tbody>
        <tr><td>node-01</td><td>12,481</td><td>3,902</td></tr>
        <tr><td>node-02</td><td>9,317</td><td>0</td></tr>
        <tr><td>node-03</td><td>108</td><td>0</td></tr>
      </tbody>
    </table>`},s={render:()=>e`
    <header>
      <table>
        <tr>
          <td colspan="2" rowspan="2">
            <h1>Cluster report</h1>
            <p>Generated nightly from the primary</p>
          </td>
          <th>Region</th><td>us-east-1</td>
        </tr>
        <tr><th>Nodes</th><td>4</td></tr>
        <tr>
          <th>Owner</th><td class="width-auto">platform-infra</td>
          <th>Status</th><td>Degraded</td>
        </tr>
      </table>
    </header>`},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <table>
      <tr><th class="width-min">Engine</th><td class="width-auto">postgres 16.2</td></tr>
      <tr><th class="width-min">Storage</th><td>512 GiB</td></tr>
      <tr><th class="width-min">Window</th><td>03:00&ndash;04:00 UTC</td></tr>
    </table>\`
}`,...r.parameters?.docs?.source},description:{story:`The table itself needs no class. index.css's cell padding is already
correct and deliberately uneven — with collapsed borders neighbouring rows
share a border, so the paddings sum to slightly under two rows for each row
to come out at exactly two. This layer does not touch it.`,...r.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="table-scroll">
      <table class="table--striped">
        <caption>Cluster nodes</caption>
        <thead>
          <tr><th>Node</th><th>Region</th><th>Lag</th><th class="width-min">Status</th></tr>
        </thead>
        <tbody>
          <tr><td>node-01</td><td>us-east-1</td><td>0 ms</td><td><span class="badge badge--success">Healthy</span></td></tr>
          <tr><td>node-02</td><td>us-east-1</td><td>12 ms</td><td><span class="badge badge--success">Healthy</span></td></tr>
          <tr><td>node-03</td><td>eu-west-2</td><td>340 ms</td><td><span class="badge badge--warning">Lagging</span></td></tr>
          <tr><td>node-04</td><td>ap-southeast-1</td><td>&mdash;</td><td><span class="badge badge--danger">Down</span></td></tr>
        </tbody>
      </table>
    </div>\`
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <table class="table--compact">
      <thead><tr><th>Key</th><th>Value</th></tr></thead>
      <tbody>
        <tr><td>engine</td><td>postgres 16.2</td></tr>
        <tr><td>storage</td><td>512 GiB</td></tr>
        <tr><td>backup_window</td><td>03:00&ndash;04:00 UTC</td></tr>
      </tbody>
    </table>\`
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <table class="table--numeric">
      <thead><tr><th>Node</th><th>Reads/s</th><th>Writes/s</th></tr></thead>
      <tbody>
        <tr><td>node-01</td><td>12,481</td><td>3,902</td></tr>
        <tr><td>node-02</td><td>9,317</td><td>0</td></tr>
        <tr><td>node-03</td><td>108</td><td>0</td></tr>
      </tbody>
    </table>\`
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <header>
      <table>
        <tr>
          <td colspan="2" rowspan="2">
            <h1>Cluster report</h1>
            <p>Generated nightly from the primary</p>
          </td>
          <th>Region</th><td>us-east-1</td>
        </tr>
        <tr><th>Nodes</th><td>4</td></tr>
        <tr>
          <th>Owner</th><td class="width-auto">platform-infra</td>
          <th>Status</th><td>Degraded</td>
        </tr>
      </table>
    </header>\`
}`,...s.parameters?.docs?.source},description:{story:"A <table> inside <header> is a masthead — the classless companion to\n index.css's own `table.header`.",...s.parameters?.docs?.description}}},c=[`Plain`,`Striped`,`Compact`,`Numeric`,`Masthead`]})))()}l();export{a as Compact,s as Masthead,o as Numeric,r as Plain,i as Striped,c as __namedExportsOrder,n as default};