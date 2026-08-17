import { frag } from './helpers.js';

export default {
  title: 'Components/Fields',
};

/** Labels, inputs and textareas are all styled by index.css with no classes. */
export const TextFields = {
  render: () => frag`
    <label for="host">Hostname</label>
    <input id="host" type="text" value="db-primary.internal">
    <label for="notes">Notes</label>
    <textarea id="notes" rows="2">Drain before promoting.</textarea>`,
};

/**
 * select is the gap this layer closes first: index.css styles input, button
 * and textarea but not select, so a dropdown otherwise renders as a raw
 * browser widget next to fully styled siblings.
 */
export const Select = {
  render: () => frag`
    <label for="region">Region</label>
    <select id="region">
      <option>us-east-1</option>
      <option>eu-west-2</option>
      <option>ap-southeast-1</option>
    </select>`,
};

/** A <small> directly after a field is that field's hint. */
export const WithHint = {
  render: () => frag`
    <label for="port">Port</label>
    <input id="port" type="number" value="5432" aria-describedby="port-hint">
    <small id="port-hint">Between 1024 and 65535.</small>`,
};

/**
 * Invalid is driven by aria-invalid rather than :invalid, so what is seen
 * matches what a screen reader is told, and it does not fire on fields nobody
 * has reached yet. The marker carries the state without colour.
 */
export const Invalid = {
  render: () => frag`
    <label for="replicas">Replica count</label>
    <input id="replicas" value="-1" aria-invalid="true" aria-describedby="replicas-error">
    <span class="error-text" id="replicas-error">Must be a positive integer.</span>`,
};

/** index.css has no disabled styling at all; a11y.css adds it. */
export const Disabled = {
  render: () => frag`
    <label for="locked">Instance class</label>
    <input id="locked" type="text" value="t3.micro" disabled>
    <label for="locked-region">Region</label>
    <select id="locked-region" disabled><option>us-east-1</option></select>`,
};

export const Fieldset = {
  render: () => frag`
    <fieldset>
      <legend>Tier</legend>
      <label><input type="radio" name="tier" checked> Standard</label>
      <label><input type="radio" name="tier"> High availability</label>
      <label><input type="radio" name="tier" disabled> Reserved (unavailable)</label>
    </fieldset>`,
};

/** Focus ring — the test presses Tab (see the note in Button.stories.js). */
export const FocusRing = {
  render: () => frag`
    <label for="focus-host">Hostname</label>
    <input id="focus-host" type="text" value="db-primary.internal">`,
};
