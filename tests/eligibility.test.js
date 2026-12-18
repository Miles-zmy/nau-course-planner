// Zero-dependency regression tests for the homepage eligibility logic.
// Run: node tests/eligibility.test.js
// Executes the production <script> from index.html in a vm with a minimal
// DOM stub; the judgment engine is not copied here.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) { console.error('FAIL: no <script> found in index.html'); process.exit(1); }
const productionScript = match[1];

function element() {
  return {
    children: [], style: {}, dataset: {}, className: '', textContent: '',
    innerHTML: '', checked: false, type: '', href: '', id: '',
    appendChild(c) { this.children.push(c); return c; },
    addEventListener() {},
    scrollIntoView() {},
  };
}

// Load production code with a given ?done= value; returns its globals.
function load(doneParam) {
  const byId = {};
  const sandbox = {
    console,
    URLSearchParams,
    location: { search: doneParam ? '?done=' + doneParam : '', pathname: '/' },
    history: { replaceState() {} },
    document: {
      getElementById(id) { return byId[id] || (byId[id] = element()); },
      createElement() { return element(); },
    },
  };
  vm.createContext(sandbox);
  vm.runInContext(productionScript, sandbox);
  return sandbox;
}

// Eligible-next slugs (can take, not already completed) for a done list.
function eligible(doneList) {
  const ctx = load(doneList.join(','));
  return ctx.COURSES
    .map(c => c[0])
    .filter(slug => !ctx.done.has(slug) && ctx.canTake(slug, {}));
}

const cases = [
  ['baseline ?done=cs-105,cs-126,mat-125: 3 completed, 5 eligible, MAT 239 locked', () => {
    const ctx = load('cs-105,cs-126,mat-125');
    assert(ctx.done.size === 3, 'completed=' + ctx.done.size);
    const el = eligible(['cs-105', 'cs-126', 'mat-125']);
    assert(el.length === 5, 'eligible=' + el.join(','));
    assert(!el.includes('mat-239'), 'mat-239 must be locked');
  }],
  ['MAT 239 locked with only MAT 125 + MAT 136', () => {
    assert(!eligible(['mat-125', 'mat-136']).includes('mat-239'), 'mat-239 must be locked');
  }],
  ['MAT 239 eligible after MAT 137 (MAT 237/238 same term)', () => {
    assert(eligible(['mat-137']).includes('mat-239'), 'mat-239 must be eligible');
  }],
  ['CS 249 eligible when strict prereqs done and pre/coreqs same-term possible', () => {
    // CS 105 + CS 136 done; CS 200 (needs CS 126 done) and MAT 226
    // (needs MAT 136 done) can be taken in the same term.
    assert(eligible(['cs-105', 'cs-136', 'cs-126', 'mat-136']).includes('cs-249'),
      'cs-249 must be eligible');
  }],
  ['CS 249 locked when a pre/coreq path is not same-term possible (AND groups)', () => {
    // CS 200 same-term possible, but MAT 226 needs MAT 136 completed first.
    assert(!eligible(['cs-105', 'cs-136', 'cs-126']).includes('cs-249'),
      'cs-249 must be locked');
  }],
  ['CS 126 eligible with MAT 125 completed', () => {
    assert(eligible(['mat-125']).includes('cs-126'), 'cs-126 must be eligible');
  }],
  ['strict prerequisite is not satisfied same-term (CS 136 needs CS 126 done)', () => {
    assert(!eligible([]).includes('cs-136'), 'cs-136 must be locked with nothing done');
    assert(eligible(['cs-126']).includes('cs-136'), 'cs-136 must be eligible after cs-126');
  }],
  ['invalid slugs are filtered from completed state', () => {
    const ctx = load('CS105,CS126,MAT125,not-a-course');
    assert(ctx.done.size === 0, 'completed=' + ctx.done.size);
  }],
  ['untracked alternatives do not auto-satisfy (EE 215 / IMG 186 for CS 249)', () => {
    // MAT 226 same-term possible, but no tracked CS 200 path:
    // CS 126 not completed, so CS 200 cannot be taken this term either.
    assert(!eligible(['cs-105', 'cs-136', 'mat-136']).includes('cs-249'),
      'cs-249 must be locked without a tracked pre/coreq path');
  }],
  ['pre/coreq OR group: either MAT 237 or MAT 238 path unlocks MAT 239', () => {
    // MAT 137 done makes both 237 and 238 same-term possible; the OR
    // group needs only one of them.
    assert(eligible(['mat-125', 'mat-136', 'mat-137']).includes('mat-239'),
      'mat-239 must be eligible via the OR group');
  }],
];

function assert(cond, msg) { if (!cond) throw new Error(msg); }

let failed = 0;
for (const [name, fn] of cases) {
  try { fn(); console.log('PASS: ' + name); }
  catch (e) { failed++; console.log('FAIL: ' + name + ' — ' + e.message); }
}
console.log(failed === 0
  ? 'All ' + cases.length + ' eligibility regression tests passed.'
  : failed + ' of ' + cases.length + ' tests FAILED.');
process.exit(failed === 0 ? 0 : 1);
