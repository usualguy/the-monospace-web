#!/usr/bin/env node
/**
 * check-grid.js — verify that a page's elements land on the character grid.
 *
 *   node tools/check-grid.js index.html
 *   node tools/check-grid.js components.html --tolerance=1 --limit=20
 *
 * A value being a multiple of the grid unit is necessary but not sufficient:
 * a bordered box padded by a whole unit is 2x its border TOO TALL, a `gap`
 * shorthand on a wrapping row spaces lines by a horizontal unit, a half-unit
 * control pushes every container holding it off the grid. None of that is
 * visible by reading the CSS. This measures the rendered result instead.
 *
 * Loads the page in headless Chrome, walks every rendered element, and
 * compares its document-relative top and its height against the grid unit.
 * Exits non-zero if anything drifts further than the tolerance.
 *
 * Deliberately excluded, because they are false positives rather than bugs:
 *   - inline boxes          height is the font's content box, not the line box
 *   - positioned elements   out of flow by design
 *   - table internals       row geometry is the table's business
 *   - <caption>, <legend>   both sit outside normal flow within their parent
 */

'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const CHROME =
  process.env.CHROME ||
  [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((p) => fs.existsSync(p));

function usage(msg) {
  if (msg) console.error('error: ' + msg + '\n');
  console.error('usage: node tools/check-grid.js <file.html> [--tolerance=1] [--limit=25]');
  process.exit(msg ? 2 : 0);
}

const args = process.argv.slice(2);
if (!args.length || args.includes('-h') || args.includes('--help')) usage();
if (!CHROME) usage('could not find Chrome; set CHROME=/path/to/chrome');

const target = args.find((a) => !a.startsWith('--'));
if (!target) usage('no HTML file given');
if (!fs.existsSync(target)) usage('no such file: ' + target);

const opt = (name, dflt) => {
  const hit = args.find((a) => a.startsWith('--' + name + '='));
  return hit ? Number(hit.split('=')[1]) : dflt;
};
const tolerance = opt('tolerance', 1);
const limit = opt('limit', 25);

/* The audit runs in the page. It reports through a <pre> because --dump-dom
   gives us the DOM back and nothing else. */
const AUDIT = `
<script>
window.addEventListener('load', function () {
  // Measure the unit rather than assuming it: --grid-unit resolves through
  // index.css's --line-height, so a probe is more reliable than parsing.
  //
  // Measure 1000 of them and divide. A single-unit probe is only accurate to
  // the compositor's sub-pixel rounding — reading 19.19 instead of 19.20 is
  // enough for the error to compound down a long page and report every
  // correctly-placed element as a pixel off the grid.
  var probe = document.createElement('div');
  probe.style.cssText =
    'position:absolute;visibility:hidden;height:calc(var(--grid-unit) * 1000)';
  document.body.appendChild(probe);
  var U = probe.getBoundingClientRect().height / 1000;
  probe.remove();
  if (!U) U = parseFloat(getComputedStyle(document.documentElement).fontSize) * 1.2;

  var origin = document.body.getBoundingClientRect().top + window.scrollY +
               parseFloat(getComputedStyle(document.body).paddingTop);

  var SKIP = /^(thead|tbody|tfoot|tr|th|td|col|colgroup|option|br|caption|legend|script|style)$/i;
  var rows = [], checked = 0, worst = 0;

  function name(el) {
    var s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    if (el.className && typeof el.className === 'string' && el.className.trim())
      s += '.' + el.className.trim().split(/\\s+/).join('.');
    return s;
  }
  function off(v) { var m = ((v % U) + U) % U; return Math.min(m, U - m); }

  document.querySelectorAll('body *').forEach(function (el) {
    if (SKIP.test(el.tagName)) return;
    if (el.closest('#__grid_audit')) return;
    var cs = getComputedStyle(el);
    if (cs.position !== 'static' && cs.position !== 'sticky') return;
    if (cs.display === 'inline' || cs.display === 'none') return;
    var r = el.getBoundingClientRect();
    if (!r.height || !r.width) return;
    checked++;
    var top = r.top + window.scrollY - origin;
    var oT = off(top), oH = off(r.height);
    if (oT > worst) worst = oT;
    rows.push([name(el), top, oT, r.height, oH]);
  });

  // Horizontal overflow is a grid bug in its own right, and a nastier one
  // than being a pixel out: an element with overflow-x:auto that overflows
  // grows a scrollbar, and a scrollbar's height is not a multiple of the row.
  // Everything below it then drifts. Overlay scrollbars (macOS) take no space,
  // so this is invisible on a laptop and only appears on Linux — which is
  // exactly how it got missed.
  var overflow = [];
  document.querySelectorAll('body *').forEach(function (el) {
    if (el.closest('#__grid_audit')) return;
    var cs = getComputedStyle(el);
    if (!/^(auto|scroll)$/.test(cs.overflowX)) return;
    if (el.scrollWidth > el.clientWidth + 1) {
      overflow.push([name(el), el.scrollWidth, el.clientWidth,
                     el.offsetHeight - el.clientHeight]);
    }
  });

  var out = { unit: U, checked: checked, worst: worst, overflow: overflow,
              rows: rows.filter(function (r) { return r[2] > ${tolerance} || r[4] > ${tolerance}; }) };
  var pre = document.createElement('pre');
  pre.id = '__grid_audit';
  pre.textContent = JSON.stringify(out);
  document.body.appendChild(pre);
});
</script>
`;

/* Write the instrumented copy beside the original so relative stylesheet and
   script paths still resolve. */
const dir = path.dirname(path.resolve(target));
const tmp = path.join(dir, '.check-grid-' + process.pid + '.html');
const html = fs.readFileSync(target, 'utf8');
fs.writeFileSync(
  tmp,
  html.includes('</body>') ? html.replace('</body>', AUDIT + '</body>') : html + AUDIT
);

let dom;
try {
  dom = execFileSync(
    CHROME,
    [
      '--headless',
      '--disable-gpu',
      // Required when running as root, which is the normal case inside a CI
      // container; ignored elsewhere.
      '--no-sandbox',
      '--disable-dev-shm-usage',
      // index.css pulls a webfont over the network. Whether it arrives before
      // layout is a race, and the fallback has a different character width —
      // which moves every element and makes the numbers meaningless.
      '--disable-remote-fonts',
      '--virtual-time-budget=4000',
      '--dump-dom',
      'file://' + tmp,
    ],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }
  );
} catch (err) {
  fs.unlinkSync(tmp);
  console.error('failed to run ' + CHROME);
  if (err.stderr) console.error(String(err.stderr).split('\n').slice(0, 5).join('\n'));
  process.exit(2);
} finally {
  if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
}

const m = dom.match(/<pre id="__grid_audit">([\s\S]*?)<\/pre>/);
if (!m) {
  console.error('audit did not run — the page may not have finished loading');
  process.exit(2);
}
const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const res = JSON.parse(decode(m[1]));

const pct = res.checked ? Math.round(((res.checked - res.rows.length) / res.checked) * 100) : 100;
console.log(
  `grid unit ${res.unit.toFixed(2)}px   checked ${res.checked}   ` +
  `off-grid ${res.rows.length}   on-grid ${pct}%   worst drift ${res.worst.toFixed(2)}px`
);

if (res.rows.length) {
  console.log('');
  res.rows.slice(0, limit).forEach((r) => {
    console.log(
      '  ' + r[0].slice(0, 44).padEnd(46) +
      'top=' + r[1].toFixed(1).padStart(9) +
      ' off=' + r[2].toFixed(1).padStart(5) +
      '  h=' + r[3].toFixed(1).padStart(8) +
      ' offH=' + r[4].toFixed(1).padStart(5)
    );
  });
  if (res.rows.length > limit) console.log(`  ... and ${res.rows.length - limit} more`);
}

/*
 * Horizontal overflow fails the build, unconditionally.
 *
 * Unlike the grid percentage this is not font-dependent in the way that
 * matters — it is a yes/no fact about whether a scroll container is being
 * overflowed, and the consequence (a scrollbar whose height is not a whole
 * row) breaks the grid for everything below it. Deterministic, and always a
 * bug, so it gates.
 */
if (res.overflow && res.overflow.length) {
  console.log('');
  console.error(`FAIL: ${res.overflow.length} element(s) overflow horizontally.`);
  console.error('A scrollbar on these adds a non-row height and drifts the page below.');
  res.overflow.forEach((o) => {
    console.error(
      '  ' + o[0].slice(0, 44).padEnd(46) +
      'content=' + String(o[1]).padStart(6) +
      ' visible=' + String(o[2]).padStart(6) +
      ' scrollbar=' + String(o[3]).padStart(3) + 'px'
    );
  });
  process.exit(1);
}

/*
 * Exit code.
 *
 * This is a diagnostic, not a pass/fail gate, and it does not fail the build
 * unless you ask it to with --max-off-grid.
 *
 * The reason is that the absolute number is font-dependent. Character width
 * decides where text wraps, which decides how many rows a block occupies, so
 * the same stylesheet scores differently under a different fallback face — the
 * components page scores 94% under macOS's mono fallback and 67% under
 * Linux's. The upstream page scores 95% under both, so the gap is a real
 * fragility in the added CSS rather than noise, but a magic threshold would
 * only encode whichever font the person who set it happened to have.
 *
 * Compare against the upstream page rendered in the SAME environment; that is
 * the number that means something.
 */
const gate = args.find((a) => a.startsWith('--max-off-grid='));
if (gate) {
  const max = Number(gate.split('=')[1]);
  if (res.rows.length > max) {
    console.error(`\nFAIL: ${res.rows.length} elements off the grid, limit ${max}`);
    process.exit(1);
  }
}
process.exit(0);
