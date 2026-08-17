/**
 * Stories are plain HTML against the real stylesheets. No framework, no
 * component runtime — if a story needs a wrapper element to exist, that is a
 * signal the CSS needs it too.
 */

/** Build a single element from a template literal. */
export function el(strings, ...values) {
  const tpl = document.createElement('template');
  tpl.innerHTML = String.raw({ raw: strings }, ...values).trim();
  return tpl.content.firstElementChild;
}

/**
 * Build several sibling elements. Wrapped in a plain <div> because the
 * renderer wants one root — the wrapper carries no styling, and siblings stay
 * siblings so adjacent-sibling rules (a hint after a field) still match.
 */
export function frag(strings, ...values) {
  const div = document.createElement('div');
  div.innerHTML = String.raw({ raw: strings }, ...values).trim();
  return div;
}
