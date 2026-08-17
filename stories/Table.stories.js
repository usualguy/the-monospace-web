import { frag } from './helpers.js';

export default {
  title: 'Components/Table',
};

/**
 * The table itself needs no class. index.css's cell padding is already
 * correct and deliberately uneven — with collapsed borders neighbouring rows
 * share a border, so the paddings sum to slightly under two rows for each row
 * to come out at exactly two. This layer does not touch it.
 */
export const Plain = {
  render: () => frag`
    <table>
      <tr><th class="width-min">Engine</th><td class="width-auto">postgres 16.2</td></tr>
      <tr><th class="width-min">Storage</th><td>512 GiB</td></tr>
      <tr><th class="width-min">Window</th><td>03:00&ndash;04:00 UTC</td></tr>
    </table>`,
};

export const Striped = {
  render: () => frag`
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
    </div>`,
};

export const Compact = {
  render: () => frag`
    <table class="table--compact">
      <thead><tr><th>Key</th><th>Value</th></tr></thead>
      <tbody>
        <tr><td>engine</td><td>postgres 16.2</td></tr>
        <tr><td>storage</td><td>512 GiB</td></tr>
        <tr><td>backup_window</td><td>03:00&ndash;04:00 UTC</td></tr>
      </tbody>
    </table>`,
};

export const Numeric = {
  render: () => frag`
    <table class="table--numeric">
      <thead><tr><th>Node</th><th>Reads/s</th><th>Writes/s</th></tr></thead>
      <tbody>
        <tr><td>node-01</td><td>12,481</td><td>3,902</td></tr>
        <tr><td>node-02</td><td>9,317</td><td>0</td></tr>
        <tr><td>node-03</td><td>108</td><td>0</td></tr>
      </tbody>
    </table>`,
};

/** A <table> inside <header> is a masthead — the classless companion to
 *  index.css's own `table.header`. */
export const Masthead = {
  render: () => frag`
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
    </header>`,
};
