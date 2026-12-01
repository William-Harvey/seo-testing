'use strict';
// Rendering-limits study, protocol 1.0.0: page and resource generator shared by the live endpoint (api/rl.js) and the
// local validation harness. Pages are generated on request from (segment, variant), so every cohort and replicate gets
// its own URLs and markers without committing files. Searchable markers (made-up words and natural sentences) are
// derived from RL_SECRET (never published); words added by JavaScript are sent only as character codes.
//
// Segment: <cohort><replicate><track>, e.g. L01c. Cohort L = Search Console live inspection, I = requested indexing,
// N = natural discovery, V = local validation only. Track c = clean (DOM markers only), d = diagnostic (timings,
// errors, long tasks, beacons, server timestamps).
const crypto = require('crypto');

const PROTOCOL_VERSION = '1.0.0';
const NATURAL_SEGMENTS = ['N01c']; // live from protocol freeze; hub + sitemap on www.seoresearch2.uk only // natural-discovery segments that are linked from /rl/hub/ and listed in /rl/sitemap.xml

const ONSET = ['b','d','f','g','k','l','m','n','p','r','s','t','v','z','br','dr','kr','pl','tr','vr','zl','qu','x'];
const VOWEL = ['a','e','i','o','u','ae','io','ou'];
const CODA = ['','','n','r','l','x','th','q'];
const ADJ = ['amber','brass','cedar','chalk','cobalt','copper','crimson','dappled','dusky','ember','fennel','flint','frosted','gilded','granite','hazel','heather','indigo','ivory','juniper','linen','mossy','nutmeg','ochre','olive','opal','pewter','plum','quartz','quiet','rusted','saffron','sable','silver','slate','smoky','sorrel','spruce','tawny','teal','thistle','timber','umber','velvet','violet','walnut','willow','woollen','zinc','birch','bramble','cinder','damson','emerald','garnet','lilac','maple','russet','tidal','hollow'];
const NOUN = ['kettle','heron','ledger','lantern','barrow','compass','bellows','saddle','anvil','spindle','trellis','beacon','quill','satchel','ladle','gimlet','chisel','sextant','tankard','pennant','wicket','thimble','bobbin','sickle','ferrule','lintel','trowel','harrow','cleaver','brazier','oar','rudder','kiln','loom','mallet','plinth','pulley','scythe','tiller','winch'];
const VERB = ['mended','painted','counted','carried','polished','stacked','gathered','folded','weighed','sorted','traded','ferried','lifted','hid','buried','guarded','tuned','varnished','bundled','rescued','borrowed','measured','labelled','coiled','sharpened','stitched','ground','kindled','rinsed','swapped'];
const PLURAL = ['lanterns','buckets','spoons','ropes','barrels','baskets','bells','candles','chisels','kettles','ladders','nails','oars','pails','quills','sacks','sails','saucers','sieves','spades','tankards','thimbles','ribbons','buttons','bobbins','crates','flagons','hooks','jugs','keys','mallets','nets','paddles','pegs','plates','rakes','rings','shovels','tiles','wheels'];
const PLACE = ['mill','granary','ferry steps','chapel','boathouse','quarry','orchard wall','toll bridge','rope walk','malt house','signal box','weir','tannery','forge','dovecote','lock gate','tithe barn','harbour wall','bandstand','cider press','watermill','lime kiln','brewhouse','smithy','pinfold','lighthouse','ice house','bell tower','wharf','coach house','sawmill','salt store','gatehouse','pump house','wool shed','net loft','glasshouse','mill race','tide mill','ford'];
const NUMW = ['two','three','four','five','six','seven','eight','nine','ten'];
// CPU work units per millisecond on the owner's Mac (headless Chrome), measured by the harness's calibrate step.
const UNITS_PER_MS = { arith: 142980, json: 13587, dom: 5891, sort: 3741 }; // measured 2026-12-01, headless Chrome on the owner's Mac (validate.js --calibrate)

const secret = () => process.env.RL_SECRET || '';
const hb = (...p) => crypto.createHmac('sha256', secret()).update(p.join('|')).digest();
function word(seg, v, id) {
  const b = hb('w', seg, v, id); let w = '';
  for (let i = 0; i < 4; i++) w += ONSET[b[3 * i] % ONSET.length] + VOWEL[b[3 * i + 1] % VOWEL.length] + CODA[b[3 * i + 2] % CODA.length];
  return w[0].toUpperCase() + w.slice(1);
}
function sentence(seg, v, id) {
  const b = hb('s', seg, v, id);
  return `The ${ADJ[b[1] % ADJ.length]} ${NOUN[b[2] % NOUN.length]} ${VERB[b[3] % VERB.length]} ${NUMW[b[0] % NUMW.length]} ${ADJ[b[4] % ADJ.length]} ${PLURAL[b[5] % PLURAL.length]} beside the ${PLACE[b[6] % PLACE.length]}`;
}
const linkToken = (seg, v, id) => hb('k', seg, v, id).toString('hex').slice(0, 16);
const codes = (s) => [...s].map((c) => c.charCodeAt(0)).join(',');
const J = JSON.stringify;
const F = (n) => 'f' + String(n).padStart(2, '0');
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => F(a + i));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function parseSeg(seg) { const m = /^([LINV])(\d\d)([cd])$/.exec(seg || ''); return m ? { cohort: m[1], rep: +m[2], diag: m[3] === 'd' } : null; }

// ---------------------------------------------------------------- variant definitions
// Each variant: family, matched control, description, E (content insertions that trigger the completion marker),
// ids (every content id it can produce), expect {c: content ids present, cAbsent, x: exec ids present, xAbsent,
// xPrefix: exec id prefixes present, err: true if a JS error is part of the design, links}, maxWait (ms) and build(ctx).
const V = {};
const def = (name, o) => { V[name] = Object.assign({ name, E: 0, expect: { c: [], cAbsent: [], x: [], xAbsent: [] }, maxWait: 15000 }, o); };
const xse = (ids) => ids.flatMap((f) => [f + ':s', f + ':e']);
const all30 = (extra = {}) => Object.assign({ c: [...range(1, 30), 'done'], cAbsent: [], x: xse(range(1, 30)), xAbsent: [] }, extra);
const tag = (ctx, id, q, attr = '') => `<script${attr} src="${ctx.R('js', id, q)}"></script>`;
const sync30 = (ctx, perFile = () => ({}), attr = () => '', from = 1, to = 30) =>
  range(from, to).map((id, i) => tag(ctx, id, perFile(from + i), attr(from + i))).join('\n');
const staticParas = (ctx, ids, style = () => '') =>
  ids.map((id, i) => `<p data-rl-c="${id}"${style(i)}>${esc(sentence(ctx.seg, ctx.v, id))}. Reference ${word(ctx.seg, ctx.v, id)}.</p>`).join('\n');

// Global reference pages
def('g-static', { family: 'G', control: null, desc: 'All 30 content items in the static HTML; no JavaScript content.', ids: range(1, 30),
  expect: { c: range(1, 30), cAbsent: ['done'], x: [], xAbsent: [] }, build: (ctx) => ({ body: staticParas(ctx, range(1, 30)) }) });
def('g-inline', { family: 'G', control: 'g-static', desc: 'All 30 items generated by one inline script (no external files).', E: 30, ids: range(1, 30),
  expect: { c: [...range(1, 30), 'done'], cAbsent: [], x: [], xAbsent: [] },
  build: (ctx) => ({ body: '<script>' + range(1, 30).map((id) => `__rl.c(${J(id)},[${codes(sentence(ctx.seg, ctx.v, id))}],[${codes(word(ctx.seg, ctx.v, id))}]);`).join('') + '</script>' }) });
def('g-single', { family: 'G', control: 'g-inline', desc: 'All 30 items generated by one external file.', E: 30, ids: range(1, 30),
  expect: { c: [...range(1, 30), 'done'], cAbsent: [], x: ['f00:s', 'f00:e'], xAbsent: [] }, build: (ctx) => ({ body: tag(ctx, 'f00', { m: 'cm', cnt: 30 }) }) });
def('g-30', { family: 'G', control: 'g-single', desc: '30 external files, each generating one item (ordinary scripts).', E: 30, ids: range(1, 30), expect: all30(),
  build: (ctx) => ({ body: sync30(ctx) }) });
def('g-missing', { family: 'G', control: 'g-30', desc: 'Known-negative control: files 5, 15 and 25 run but deliberately insert nothing.', E: 30, ids: range(1, 30),
  expect: { c: range(1, 30).filter((f) => !['f05', 'f15', 'f25'].includes(f)), cAbsent: ['f05', 'f15', 'f25', 'done'], x: xse(range(1, 30)), xAbsent: [] },
  build: (ctx) => ({ body: sync30(ctx, (i) => ([5, 15, 25].includes(i) ? { m: 'n' } : {})) }) });
def('g-fail', { family: 'G', control: 'g-30', desc: 'Known-failure control: files 5, 15 and 25 return HTTP 500.', E: 30, ids: range(1, 30), expectFailed: 3,
  expect: { c: range(1, 30).filter((f) => !['f05', 'f15', 'f25'].includes(f)), cAbsent: ['f05', 'f15', 'f25', 'done'],
    x: xse(range(1, 30).filter((f) => !['f05', 'f15', 'f25'].includes(f))), xAbsent: ['f05:s', 'f15:s', 'f25:s'] },
  build: (ctx) => ({ body: sync30(ctx, (i) => ([5, 15, 25].includes(i) ? { x: 500 } : {})) }) });
def('g-hidden', { family: 'G', control: 'g-static', desc: '30 static items: 10 visible, 10 display:none, 10 visibility:hidden.', ids: range(1, 30),
  expect: { c: range(1, 30), cAbsent: ['done'], x: [], xAbsent: [] },
  build: (ctx) => ({ body: staticParas(ctx, range(1, 30), (i) => (i >= 20 ? ' style="visibility:hidden"' : i >= 10 ? ' style="display:none"' : '')) }) });

// W: dependency depth x per-file delay (all files inserted dynamically, so only the dependency architecture differs)
for (const depth of [1, 2, 3, 6, 10, 15, 30]) for (const d of [0, 250, 1000]) {
  def(`w-d${depth}-${d}`, { family: 'W', control: d ? `w-d${depth}-0` : 'w-d1-0', desc: `${30 / depth} chain(s) of ${depth}: each file discovers and loads the next; every response delayed ${d} ms.`,
    E: 30, ids: range(1, 30), expect: all30(), maxWait: 15000 + depth * d * 1.5,
    build: (ctx) => ({ body: '<script>' + Array.from({ length: 30 / depth }, (_, k) => k * depth + 1)
      .map((h) => `__rl.l(${J(ctx.R('js', F(h), { d: d || undefined, e: depth > 1 ? h + depth - 1 : undefined }))});`).join('') + '</script>' }) });
}
for (const d of [0, 250, 1000]) def(`wo-${d}`, { family: 'W', control: d ? 'wo-0' : 'w-d1-0', desc: `All 30 files discovered at once but executed in order (async=false); every response delayed ${d} ms.`,
  E: 30, ids: range(1, 30), expect: all30(), maxWait: 15000 + d * 3,
  build: (ctx) => ({ body: '<script>' + range(1, 30).map((id) => `__rl.l(${J(ctx.R('js', id, { d: d || undefined }))},1);`).join('') + '</script>' }) });

// S: one slow resource
for (const d of [0, 5000, 15000]) {
  for (const [pos, n] of [['first', 1], ['mid', 15], ['last', 30]])
    def(`s-${pos}-${d}`, { family: 'S', control: `s-${pos}-0`, desc: `30 ordinary scripts; file ${n} (${pos}) responds after ${d / 1000} s.`, E: 30, ids: range(1, 30), expect: all30(), maxWait: 15000 + d * 1.5,
      build: (ctx) => ({ body: sync30(ctx, (i) => (i === n ? { d: d || undefined } : {})) }) });
  def(`s-async-${d}`, { family: 'S', control: 's-async-0', desc: `29 ordinary scripts plus file 15 as an async script responding after ${d / 1000} s.`, E: 30, ids: range(1, 30), expect: all30(), maxWait: 15000 + d * 1.5,
    build: (ctx) => ({ body: sync30(ctx, (i) => (i === 15 ? { d: d || undefined } : {}), (i) => (i === 15 ? ' async' : '')) }) });
  def(`s-defer-${d}`, { family: 'S', control: 's-defer-0', desc: `30 deferred scripts; file 15 responds after ${d / 1000} s.`, E: 30, ids: range(1, 30), expect: all30(), maxWait: 15000 + d * 1.5,
    build: (ctx) => ({ body: sync30(ctx, (i) => (i === 15 ? { d: d || undefined } : {}), () => ' defer') }) });
  def(`s-module-${d}`, { family: 'S', control: 's-module-0', desc: `29 ordinary scripts plus a module (m1) whose imported dependency (file 30) responds after ${d / 1000} s.`,
    E: 30, ids: range(1, 30), expect: all30({ x: [...xse(range(1, 30)), 'm1:s', 'm1:e'] }), maxWait: 15000 + d * 1.5,
    build: (ctx) => ({ body: sync30(ctx, () => ({}), () => '', 1, 29) + '\n' + tag(ctx, 'm1', { m: 'mi', dep: ctx.R('js', 'f30', { d: d || undefined }) }, ' type="module"') }) });
  def(`s-noncrit-${d}`, { family: 'S', control: 's-noncrit-0', desc: `30 ordinary scripts plus an unrelated async script (no content) responding after ${d / 1000} s.`,
    E: 30, ids: range(1, 30), expect: all30({ x: [...xse(range(1, 30)), 'n1:s'] }), maxWait: 15000 + d * 1.5,
    build: (ctx) => ({ body: sync30(ctx) + '\n' + tag(ctx, 'n1', { m: 'n', d: d || undefined }, ' async') }) });
  if (d) def(`s-stream-${d}`, { family: 'S', control: 's-mid-0', desc: `30 ordinary scripts; file 15 starts responding at once but its body takes ${d / 1000} s to finish.`,
    E: 30, ids: range(1, 30), expect: all30(), maxWait: 15000 + d * 1.5,
    build: (ctx) => ({ body: sync30(ctx, (i) => (i === 15 ? { sd: d, k: 20 } : {})) }) });
}

// L: browser lifecycle / when is rendering complete
def('l-idle', { family: 'L', control: null, desc: 'All 30 items inserted immediately by an inline script; nothing else happens.', E: 30, ids: range(1, 30),
  expect: { c: [...range(1, 30), 'done'], cAbsent: [], x: [], xAbsent: [] }, build: (ctx) => V['g-inline'].build(ctx) });
for (const t of [0, 10]) def(`l-timer-${t}`, { family: 'L', control: 'l-timer-0', desc: `One script inserts one item after a ${t} s timer.`, E: 1, ids: [`t${t}`],
  expect: { c: [`t${t}`, 'done'], cAbsent: [], x: ['f01:s', 'f01:e'], xAbsent: [] }, maxWait: 15000 + t * 1000, build: (ctx) => ({ body: tag(ctx, 'f01', { m: 's', s: String(t) }) }) });
const SCHED = [0, 1, 3, 5, 10, 15, 20, 30, 60];
for (const chained of [0, 1]) def(chained ? 'l-timers-chain' : 'l-timers-multi', { family: 'L', control: 'l-timer-0',
  desc: `One script inserts items at ${SCHED.join(', ')} s using ${chained ? 'a chain of 1-second timers' : 'one timer per item'}.`, E: SCHED.length, ids: SCHED.map((s) => 't' + s),
  expect: { c: [...SCHED.map((s) => 't' + s), 'done'], cAbsent: [], x: ['f01:s', 'f01:e'], xAbsent: [] }, maxWait: 75000,
  build: (ctx) => ({ body: tag(ctx, 'f01', { m: 's', s: SCHED.join('.'), cs: chained || undefined }) }) });
def('l-promise', { family: 'L', control: 'g-30', desc: '30 ordinary scripts plus a promise that never resolves (no network).', E: 30, ids: range(1, 30),
  expect: all30({ x: [...xse(range(1, 30)), 'p1:s', 'p1:e'], xAbsent: ['p1:never'] }), build: (ctx) => ({ body: sync30(ctx) + '\n' + tag(ctx, 'p1', { m: 'lp' }) }) });
for (const d of [0, 90000]) {
  def(`l-fetch-pend-${d / 1000}`, { family: 'L', control: 'l-fetch-pend-0', desc: `30 ordinary scripts plus an API request taking ${d / 1000} s that adds one item.`, E: 31, ids: [...range(1, 30), 'a1-01'],
    expect: all30({ c: [...range(1, 30), 'a1-01', 'done'], x: [...xse(range(1, 30)), 'a1:s', 'a1:q', 'a1:r', 'a1:e'] }), maxWait: 15000 + d * 1.2,
    build: (ctx) => ({ body: sync30(ctx) + '\n' + tag(ctx, 'a1', { m: 'a', api: d, cnt: 1 }) }) });
  def(`l-css-pend-${d / 1000}`, { family: 'L', control: 'l-css-pend-0', desc: `30 ordinary scripts plus a stylesheet at the end of the page taking ${d / 1000} s.`, E: 30, ids: range(1, 30),
    expect: all30(), maxWait: 15000 + d * 1.2, build: (ctx) => ({ body: sync30(ctx) + `\n<link rel="stylesheet" href="${ctx.R('css', 'p1', { d: d || undefined })}">` }) });
  def(`l-js-pend-${d / 1000}`, { family: 'L', control: 'l-js-pend-0', desc: `30 ordinary scripts plus an async script taking ${d / 1000} s that adds one item.`, E: 31, ids: [...range(1, 30), 'p1'],
    expect: all30({ c: [...range(1, 30), 'p1', 'done'], x: [...xse(range(1, 30)), 'p1:s', 'p1:e'] }), maxWait: 15000 + d * 1.2,
    build: (ctx) => ({ body: sync30(ctx) + '\n' + tag(ctx, 'p1', { d: d || undefined }, ' async') }) });
  def(`l-img-pend-${d / 1000}`, { family: 'L', control: 'l-img-pend-0', desc: `30 ordinary scripts plus an image taking ${d / 1000} s whose load event adds one item.`, E: 31, ids: [...range(1, 30), 'p1'],
    expect: all30({ c: [...range(1, 30), 'p1', 'done'] }), maxWait: 15000 + d * 1.2,
    build: (ctx) => ({ body: sync30(ctx) + `\n<img src="${ctx.R('img', 'p1', { d: d || undefined })}" alt="" width="1" height="1" onload="__rl.c('p1',[${codes(sentence(ctx.seg, ctx.v, 'p1'))}],[${codes(word(ctx.seg, ctx.v, 'p1'))}])">` }) });
}
def('l-fetch-repeat', { family: 'L', control: 'l-fetch-pend-0', desc: 'Ten API requests one after another, each taking 1 s and adding one item.', E: 10, ids: Array.from({ length: 10 }, (_, i) => 'r' + String(i + 1).padStart(2, '0')),
  expect: { c: [...Array.from({ length: 10 }, (_, i) => 'r' + String(i + 1).padStart(2, '0')), 'done'], cAbsent: [], x: ['f01:s', 'f01:e'], xAbsent: [] }, maxWait: 30000,
  build: (ctx) => ({ body: tag(ctx, 'f01', { m: 'lr', cnt: 10, api: 1000 }) }) });
def('l-cpu-repeat', { family: 'L', control: 'l-timers-multi', desc: 'Short CPU tasks (about 40 ms every 50 ms) for 60 s; one item added every 5 s.', E: 12, ids: Array.from({ length: 12 }, (_, i) => 'c' + String((i + 1) * 5).padStart(2, '0')),
  expect: { c: [...Array.from({ length: 12 }, (_, i) => 'c' + String((i + 1) * 5).padStart(2, '0')), 'done'], cAbsent: [], x: ['f01:s', 'f01:e'], xAbsent: [] }, maxWait: 80000,
  build: (ctx) => ({ body: tag(ctx, 'f01', { m: 'lcpu' }) }) });
def('l-mutate', { family: 'L', control: 'l-timer-0', desc: 'One paragraph whose text changes every 0.5 s for 30 s (version 60 is final).', E: 1, ids: Array.from({ length: 61 }, (_, i) => 'mut' + i),
  expect: { c: ['mut', 'mut60', 'done'], cAbsent: [], x: ['f01:s', 'f01:e'], xAbsent: [], mutFinal: 60 }, maxWait: 45000,
  build: (ctx) => ({ body: tag(ctx, 'f01', { m: 'lm' }) }) });
def('l-unrelated', { family: 'L', control: 'g-30', desc: '30 ordinary scripts plus a background request every 2 s that never changes the page.', E: 30, ids: range(1, 30),
  expect: all30({ x: [...xse(range(1, 30)), 'bg:s'] }), build: (ctx) => ({ body: sync30(ctx) + '\n' + tag(ctx, 'bg', { m: 'lb' }) }) });

// A: slow API (critical vs unrelated)
for (const s of [0, 1, 3, 5, 10, 30]) def(`a-crit-${s}`, { family: 'A', control: 'a-crit-0', desc: `The page's 30 items come from one API that responds after ${s} s.`, E: 30, ids: range(1, 30),
  expect: { c: [...range(1, 30), 'done'], cAbsent: [], x: ['f00:s', 'f00:q', 'f00:r', 'f00:e'], xAbsent: [] }, maxWait: 15000 + s * 1500,
  build: (ctx) => ({ body: tag(ctx, 'f00', { m: 'a', api: s * 1000, cnt: 30 }) }) });
for (const s of [0, 10, 30]) def(`a-unrel-${s}`, { family: 'A', control: 'a-unrel-0', desc: `All 30 items inserted at once; an unrelated API request (no effect on the page) responds after ${s} s.`, E: 30, ids: range(1, 30),
  expect: { c: [...range(1, 30), 'done'], cAbsent: [], x: ['f00:s', 'f00:e'], xAbsent: [] }, maxWait: 15000 + s * 1500,
  build: (ctx) => ({ body: tag(ctx, 'f00', { m: 'u', api: s * 1000, cnt: 30 }) }) });

// C: computational workload (fixed operations, checksum), continuous vs split into 50 real tasks
for (const type of ['arith', 'json', 'dom', 'sort']) for (const [lvl, ms] of [['ctl', 10], ['1s', 1000], ['5s', 5000]]) for (const sc of (lvl === 'ctl' ? ['c'] : ['c', 'k'])) {
  const name = `c-${type}-${lvl}${lvl === 'ctl' ? '' : '-' + sc}`;
  def(name, { family: 'C', control: `c-${type}-ctl`, desc: `30 ordinary scripts with a ${type} workload (about ${ms} ms on a laptop) between files 15 and 16, run ${sc === 'k' ? 'as 50 separate tasks' : 'continuously'}.`,
    E: 31, ids: [...range(1, 30), 'wk'], expect: all30({ c: [...range(1, 30), 'wk', 'done'], x: [...xse(range(1, 30)), 'wk:s', 'wk:e'], xPrefix: ['wk:w'] }), maxWait: 20000 + ms * 6,
    build: (ctx) => ({ body: sync30(ctx, () => ({}), () => '', 1, 15) + '\n' + tag(ctx, 'wk', { m: 'w', w: type, u: Math.round(ms * UNITS_PER_MS[type]), sc }) + '\n' + sync30(ctx, () => ({}), () => '', 16, 30) }) });
}

// B: render-blocking stylesheet before 30 scripts of each loading type
for (const attr of ['classic', 'defer', 'async', 'module']) for (const d of [0, 5000])
  def(`b-${attr}-${d}`, { family: 'B', control: `b-${attr}-0`, desc: `A 200 KB stylesheet responding after ${d / 1000} s, then 30 ${attr} scripts.`, E: 30, ids: range(1, 30), expect: all30(), maxWait: 15000 + d * 1.5,
    build: (ctx) => ({ head: `<link rel="stylesheet" href="${ctx.R('css', 's1', { d: d || undefined, k: 200 })}">`,
      body: sync30(ctx, () => ({}), () => ({ classic: '', defer: ' defer', async: ' async', module: ' type="module"' })[attr]) }) });

// T: weight. pt: r = random comment (bytes on the wire), z = repetitive comment (compresses away), p = code parsed but not run, e = code run
def('t-ctl', { family: 'T', control: null, desc: '30 ordinary scripts of about 1 KB.', E: 30, ids: range(1, 30), expect: all30(), build: (ctx) => ({ body: sync30(ctx, () => ({ k: 1, pt: 'r' })) }) });
for (const k of [10, 100, 500]) for (const pt of ['r', 'z', 'p', 'e'])
  def(`t-${k}-${pt}`, { family: 'T', control: 't-ctl', desc: `30 scripts of ${k} KB (${({ r: 'random comment', z: 'repetitive comment', p: 'functions parsed but not called', e: 'functions called' })[pt]}).`,
    E: 30, ids: range(1, 30), expect: all30(), maxWait: 20000 + k * 60, build: (ctx) => ({ body: sync30(ctx, () => ({ k, pt })) }) });

// H: hydration (plain JavaScript; framework versions are phase 4)
const H = (ctx, ids) => ids.map((id) => `<p data-rl-c="${id}" id="srv-${id}">Rendered on the server: ${esc(sentence(ctx.seg, ctx.v, id))}. Reference ${word(ctx.seg, ctx.v, id)}.</p>`).join('');
const hyd = (name, desc, server, act, expect, E = 0, extra = {}) => def(name, Object.assign({ family: 'H', control: 'h-ssr', desc, E, ids: ['hA', 'hA2', 'hA3', 'hB', 'hC', 'hF', 'ph'],
  expect: Object.assign({ x: ['f01:s'], xAbsent: [] }, expect), maxWait: 15000,
  build: (ctx) => ({ body: `<div id="app">${server(ctx)}</div>\n` + (act ? tag(ctx, 'f01', { m: 'h', act }) : '') }) }, extra));
hyd('h-ssr', 'Server HTML A; the client bundle hydrates without changing anything.', (c) => H(c, ['hA']), 'ssr', { c: ['hA'], cAbsent: ['done'], x: ['f01:s', 'f01:e'] });
hyd('h-csr', 'Empty server HTML; the client renders B.', () => '', 'csr', { c: ['hB', 'done'], cAbsent: [], x: ['f01:s', 'f01:e'] }, 1);
hyd('h-add', 'Server HTML A; the client adds B.', (c) => H(c, ['hA']), 'add', { c: ['hA', 'hB', 'done'], cAbsent: [], x: ['f01:s', 'f01:e'] }, 1);
hyd('h-remove', 'Server HTML A and B; the client removes B.', (c) => H(c, ['hA', 'hB']), 'remove', { c: ['hA'], cAbsent: ['hB'], x: ['f01:s', 'f01:e'] });
hyd('h-replace', 'Server HTML A; the client replaces it with B.', (c) => H(c, ['hA']), 'replace', { c: ['hB', 'done'], cAbsent: ['hA'], x: ['f01:s', 'f01:e'] }, 1);
hyd('h-dreplace', 'Server HTML A; the client replaces it with B after 3 s.', (c) => H(c, ['hA']), 'dreplace', { c: ['hB', 'done'], cAbsent: ['hA'], x: ['f01:s', 'f01:e'] }, 1);
hyd('h-mismatch', 'Server HTML A; the client discards the server markup and re-renders B and C (recovery).', (c) => H(c, ['hA', 'hA2']), 'mismatch', { c: ['hB', 'hC', 'done'], cAbsent: ['hA', 'hA2'], x: ['f01:s', 'f01:e'] }, 2);
hyd('h-fail', 'Server HTML A; the client bundle throws before hydrating.', (c) => H(c, ['hA']), 'fail', { c: ['hA'], cAbsent: ['hB', 'done'], x: ['f01:s'], xAbsent: ['f01:e'] }, 0, { errJs: true });
hyd('h-partial', 'Server HTML A, A2, A3; the client updates only the middle section to B.', (c) => H(c, ['hA', 'hA2', 'hA3']), 'partial', { c: ['hA', 'hB', 'hA3', 'done'], cAbsent: ['hA2'], x: ['f01:s', 'f01:e'] }, 1);
hyd('h-suspense', 'Server HTML has a loading placeholder; the client fetches data (2 s) and replaces it with B.',
  (c) => `<p data-rl-c="ph" id="srv-ph">Loading: ${esc(sentence(c.seg, c.v, 'ph'))}. Reference ${word(c.seg, c.v, 'ph')}.</p>`, 'suspense', { c: ['hB', 'done'], cAbsent: ['ph'], x: ['f01:s', 'f01:e'] }, 1);
hyd('h-faildata', 'Server HTML A; the client data request fails (HTTP 500) and it renders fallback content F instead.', (c) => H(c, ['hA']), 'faildata', { c: ['hF', 'done'], cAbsent: ['hA'], x: ['f01:s', 'f01:e'] }, 1, { expectFailed: 1 });
def('h-stream', { family: 'H', control: 'h-ssr', desc: 'Streamed server HTML: section A arrives at once, section B 3 s later in the same response.', ids: ['hA', 'hB'], stream: 3000,
  expect: { c: ['hA', 'hB'], cAbsent: ['done'], x: [], xAbsent: [] }, build: (ctx) => ({ body: `<div id="app">${H(ctx, ['hA'])}<!--rl-flush-->${H(ctx, ['hB'])}</div>` }) });

// K: link discovery (each link points at a unique destination that appears nowhere else)
const LINKS = ['k1', 'k2', 'k3'];
const staticLinks = (ctx, style = '') => `<div${style}>` + LINKS.map((id) => `<p data-rl-c="${id}"><a data-rl-k="${id}" href="/rl/k/${linkToken(ctx.seg, ctx.v, id)}/">${esc(sentence(ctx.seg, ctx.v, id))}</a>. Reference ${word(ctx.seg, ctx.v, id)}.</p>`).join('') + '</div>';
def('k-static', { family: 'K', control: null, desc: 'Three links in the static HTML.', ids: LINKS, expect: { c: LINKS, cAbsent: ['done'], x: [], xAbsent: [], links: LINKS }, build: (ctx) => ({ body: staticLinks(ctx) }) });
def('k-hidden', { family: 'K', control: 'k-static', desc: 'Three links in the static HTML inside a display:none block.', ids: LINKS, expect: { c: LINKS, cAbsent: ['done'], x: [], xAbsent: [], links: LINKS }, build: (ctx) => ({ body: staticLinks(ctx, ' style="display:none"') }) });
def('k-js', { family: 'K', control: 'k-static', desc: 'Three links inserted by one script at once.', E: 3, ids: LINKS, expect: { c: [...LINKS, 'done'], cAbsent: [], x: ['f01:s', 'f01:e'], xAbsent: [], links: LINKS }, build: (ctx) => ({ body: tag(ctx, 'f01', { m: 'k' }) }) });
def('k-chain30', { family: 'K', control: 'k-js', desc: 'Three links inserted by the last file of a 30-file chain, each response delayed 1 s.', E: 33, ids: [...range(1, 30), ...LINKS],
  expect: { c: [...range(1, 30), ...LINKS, 'done'], cAbsent: [], x: xse(range(1, 30)), xAbsent: [], links: LINKS }, maxWait: 70000,
  build: (ctx) => ({ body: `<script>__rl.l(${J(ctx.R('js', 'f01', { d: 1000, e: 30, lk: 1 }))});</script>` }) });
def('k-api10', { family: 'K', control: 'k-js', desc: 'Three links inserted after an API request taking 10 s.', E: 3, ids: LINKS, expect: { c: [...LINKS, 'done'], cAbsent: [], x: ['f01:s', 'f01:q', 'f01:r', 'f01:e'], xAbsent: [], links: LINKS }, maxWait: 30000,
  build: (ctx) => ({ body: tag(ctx, 'f01', { m: 'ka', api: 10000 }) }) });
def('k-timer30', { family: 'K', control: 'k-js', desc: 'Three links inserted after a 30 s timer.', E: 3, ids: LINKS, expect: { c: [...LINKS, 'done'], cAbsent: [], x: ['f01:s', 'f01:e'], xAbsent: [], links: LINKS }, maxWait: 45000,
  build: (ctx) => ({ body: tag(ctx, 'f01', { m: 'k', t: 30000 }) }) });

// ---------------------------------------------------------------- page
const HELPER = `(function(){var s=document.currentScript,E=+s.getAttribute('data-e'),DS=s.getAttribute('data-ds').split(',').map(Number),DW=s.getAttribute('data-dw').split(',').map(Number),n=0,q=[],fin=0;
function g(i){return document.getElementById(i)}function t(c){return String.fromCharCode.apply(null,c)}
function put(b,node){var e=g(b);if(e)e.appendChild(node);else q.push([b,node])}
document.addEventListener('DOMContentLoaded',function(){for(var i=0;i<q.length;i++)g(q[i][0]).appendChild(q[i][1]);q=[]});
function D(k,id){if(window.__rlD)window.__rlD(k,id)}
function para(id,sc,wc){var p=document.createElement('p');p.setAttribute('data-rl-c',id);p.textContent=t(sc)+'. Reference '+t(wc)+'.';return p}
window.__rl={t:t,D:D,para:para,
x:function(id){var i=document.createElement('i');i.setAttribute('data-rl-x',id);put('rl-x',i);D('x',id)},
c:function(id,sc,wc,box,node){if(box!==false)put(box||'rl-c',node||para(id,sc,wc));D('c',id);n++;if(E&&n>=E&&!fin){fin=1;put('rl-c',para('done',DS,DW));D('c','done')}},
l:function(src,ord){var e=document.createElement('script');e.src=src;e.async=!ord;document.head.appendChild(e)}};})();`;
const DIAG = `(function(){var s=document.currentScript,SEG=s.getAttribute('data-seg'),V=s.getAttribute('data-v'),NAV=s.getAttribute('data-nav'),P=performance,t0=P.now(),d0=Date.now(),ev={nav:NAV,start:d0,ev:[],err:[],lt:[]};
function w(){var e=document.getElementById('rl-ev');if(e)e.textContent=JSON.stringify(ev)}
window.__rlD=function(k,id){ev.ev.push([k,id,Math.round(P.now()-t0),Date.now()-d0]);w()};
addEventListener('error',function(e){var t=e.target;ev.err.push((t&&t!==window&&(t.src||t.href))?('resource '+(t.src||t.href)):String(e.message));w()},true);
addEventListener('unhandledrejection',function(e){ev.err.push('rejection '+String(e.reason));w()});
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(x){ev.lt.push([Math.round(x.startTime),Math.round(x.duration)])});w()}).observe({entryTypes:['longtask']})}catch(e){}
function b(st){try{fetch('/rl/b/'+SEG+'/'+V+'/'+st+'/'+NAV+'/'+document.querySelectorAll('[data-rl-c]').length+'/'+(document.querySelector('[data-rl-c="done"]')?1:0)+'/',{cache:'no-store',keepalive:true})}catch(e){}}
document.addEventListener('DOMContentLoaded',function(){__rlD('dcl','')});
addEventListener('load',function(){__rlD('load','');b('load')});
[10,30,65].forEach(function(x){setTimeout(function(){__rlD('t'+x,'');b('t'+x)},x*1000)});})();`;
const STYLE = "body{margin:0;background:#0d1117;color:#e6edf3;font:16px/1.55 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}main{max-width:46rem;margin:0 auto;padding:2.5rem 1.25rem}h1{font-size:1.6rem;line-height:1.25}#rl-c p,#app p{margin:.25rem 0}pre{white-space:pre-wrap;word-break:break-all;font-size:.75rem;color:#8b949e}a{color:#3fb950}";

function makeCtx(seg, v, nav) {
  const diag = parseSeg(seg).diag;
  return { seg, v, diag, nav, R: (kind, id, q = {}) => {
    const ext = { js: 'js', css: 'css', api: 'json', img: 'gif' }[kind];
    const qq = Object.assign({}, q); if (diag && nav) qq.n = nav;
    const qs = Object.entries(qq).filter(([, x]) => x !== undefined && x !== null && x !== '').map(([k, x]) => `${k}=${encodeURIComponent(x)}`).join('&');
    return `/rl/r/${seg}/${v}/${id}.${ext}${qs ? '?' + qs : ''}`;
  } };
}
const hostFor = (seg) => (seg[0] === 'N' ? 'www.seoresearch2.uk' : 'www.seoresearch.uk');
function page(seg, v, nav) {
  const spec = V[v]; const ctx = makeCtx(seg, v, nav); const b = spec.build(ctx);
  const t = hb('t', seg, v);
  const title = `The ${ADJ[t[0] % ADJ.length]} ${NOUN[t[1] % NOUN.length]}: rendering study page ${seg}/${v}`;
  const fill = ['i1', 'i2', 'i3'].map((id) => `<p data-rl-c="${id}">${esc(sentence(seg, v, id))}. Reference ${word(seg, v, id)}.</p>`).join('\n');
  const helper = `<script data-e="${spec.E}" data-ds="${codes(sentence(seg, v, 'done'))}" data-dw="${codes(word(seg, v, 'done'))}">${HELPER}</script>`;
  const diag = ctx.diag ? `<script data-seg="${seg}" data-v="${v}" data-nav="${esc(nav || '')}">${DIAG}</script>` : '';
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:,">
<title>${esc(title)}</title>
<link rel="canonical" href="https://${hostFor(seg)}/rl/${seg}/${v}/">
<style>${STYLE}</style>
${diag}${helper}
${b.head || ''}
</head>
<body>
<main>
<h1>${esc(title)}</h1>
<p>Part of an SEO research study (protocol ${PROTOCOL_VERSION}) into how Google renders JavaScript. This page: ${esc(spec.desc)}</p>
${fill}
<div id="rl-x" hidden></div>
<div id="rl-c"></div>
${ctx.diag ? '<pre id="rl-ev">{}</pre>' : ''}
${b.body}
</main>
</body>
</html>
`;
}

// ---------------------------------------------------------------- resources
function prng(seed) { let x = seed.readUInt32LE(0) || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x; }; }
function pad(seg, v, id, k, pt) {
  if (!k) return '';
  const bytes = Math.round(k * 1024);
  if (pt === 'z') return '/*' + 'abcdefgh'.repeat(Math.ceil(bytes / 8)).slice(0, bytes) + '*/\n';
  if (pt === 'p' || pt === 'e') {
    const fns = []; let len = 0, i = 0;
    while (len < bytes) { const f = `function(a){var b=a*${i}+${i % 7};for(var j=0;j<3;j++){b=(b*31+j+${i % 13})%1000003}return b}`; fns.push(f); len += f.length + 1; i++; }
    return `(function(){var P=[${fns.join(',')}];${pt === 'e' ? 'var s=0;for(var i=0;i<P.length;i++)s=(s+P[i](i))%1000003;window.__rlPad=(window.__rlPad||0)+s;' : ''}})();\n`;
  }
  const r = prng(hb('pad', seg, v, id)); const buf = Buffer.alloc(Math.ceil(bytes * 0.75));
  for (let i = 0; i < buf.length; i += 4) buf.writeUInt32LE(r(), Math.min(i, buf.length - 4));
  return '/*' + buf.toString('base64').slice(0, bytes) + '*/\n';
}
function content(seg, v, id, box) { return `__rl.c(${J(id)},[${codes(sentence(seg, v, id))}],[${codes(word(seg, v, id))}]${box ? ',' + J(box) : ''});`; }
function linkCode(seg, v) {
  return LINKS.map((id) => `(function(){var p=document.createElement('p');p.setAttribute('data-rl-c',${J(id)});var a=document.createElement('a');a.setAttribute('data-rl-k',${J(id)});a.href=${J('/rl/k/' + linkToken(seg, v, id) + '/')};a.textContent=__rl.t([${codes(sentence(seg, v, id))}]);p.appendChild(a);p.appendChild(document.createTextNode('. Reference '+__rl.t([${codes(word(seg, v, id))}])+'.'));__rl.c(${J(id)},0,0,0,p)})();`).join('');
}
function jsBody(seg, v, id, q) {
  const X = (s) => `__rl.x(${J(id + ':' + s)});`;
  const m = q.m || 'c'; const n = q.n ? `&n=${encodeURIComponent(q.n)}` : '';
  const api = (aid, d, cnt, extra = '') => J(`/rl/r/${seg}/${v}/${aid}.json?d=${d}&cnt=${cnt}${extra}${n}`);
  let out = X('s');
  const P = pad(seg, v, id, +q.k || 0, q.pt || 'r');
  if (m === 'c') {
    out += P + content(seg, v, id);
    if (q.lk && q.e && parseInt(id.slice(1), 10) >= +q.e) out += linkCode(seg, v);
    if (q.e && parseInt(id.slice(1), 10) < +q.e) {
      const next = F(parseInt(id.slice(1), 10) + 1); const qq = Object.assign({}, q); delete qq.p; delete qq.path;
      out += `__rl.l(${J(`/rl/r/${seg}/${v}/${next}.js?` + Object.entries(qq).map(([k, x]) => `${k}=${encodeURIComponent(x)}`).join('&'))});`;
    }
  } else if (m === 'cm') out += P + Array.from({ length: +q.cnt }, (_, i) => content(seg, v, F(i + 1))).join('');
  else if (m === 'n') out += P;
  else if (m === 'a') out += P + X('q') + `fetch(${api(id, q.api, q.cnt)},{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){__rl.x(${J(id + ':r')});j.items.forEach(function(it){__rl.c(it.id,it.s,it.w)})});`;
  else if (m === 'u') out += P + Array.from({ length: +q.cnt }, (_, i) => content(seg, v, F(i + 1))).join('') + `fetch(${api(id, q.api, 0)},{cache:'no-store'});`;
  else if (m === 'lr') out += `(function(){var k=0;function go(){k++;fetch(${J(`/rl/r/${seg}/${v}/`)}+'r'+(k<10?'0':'')+k+'.json?d=${+q.api}&cnt=1&one=1${n}',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){j.items.forEach(function(it){__rl.c(it.id,it.s,it.w)});if(k<${+q.cnt})go()})}go()})();`;
  else if (m === 'lcpu') out += `(function(){var W={${Array.from({ length: 12 }, (_, i) => { const cid = 'c' + String((i + 1) * 5).padStart(2, '0'); return `${(i + 1) * 5}:[[${codes(sentence(seg, v, cid))}],[${codes(word(seg, v, cid))}],${J(cid)}]`; }).join(',')}},t=0;var iv=setInterval(function(){var a=performance.now(),x=0,i=0;while(i<${40 * UNITS_PER_MS.arith}){x=(x*1103515245+12345+i)%2147483647;i++}t++;if(t%100===0){var s=t/20,e=W[s];if(e)__rl.c(e[2],e[0],e[1])}if(t>=1200)clearInterval(iv)},50)})();`;
  else if (m === 'lm') {
    const versions = Array.from({ length: 61 }, (_, i) => `[${codes(sentence(seg, v, 'mut' + i))}]|[${codes(word(seg, v, 'mut' + i))}]`);
    out += `(function(){var V=[${versions.map((x) => '[' + x.split('|').join(',') + ']').join(',')}],p=document.createElement('p'),i=0;p.setAttribute('data-rl-c','mut');function set(){p.setAttribute('data-rl-v',String(i));p.textContent='Version '+i+': '+__rl.t(V[i][0])+'. Reference '+__rl.t(V[i][1])+'.';__rl.D('mut',String(i))}set();var b=document.getElementById('rl-c');if(b)b.appendChild(p);else document.addEventListener('DOMContentLoaded',function(){document.getElementById('rl-c').appendChild(p)});var iv=setInterval(function(){i++;set();if(i>=60){clearInterval(iv);__rl.c('mut60',V[60][0],V[60][1])}},500)})();`;
  } else if (m === 'lp') out += `new Promise(function(){}).then(function(){__rl.x(${J(id + ':never')})});`;
  else if (m === 'lb') out += `(function(){var k=0,iv=setInterval(function(){k++;fetch('/rl/b/${seg}/${v}/bg/'+k+'/0/0/',{cache:'no-store'});if(k>=150)clearInterval(iv)},2000)})();`;
  else if (m === 'mi') out = `import ${J(q.dep)};\n` + out + P;
  else if (m === 'w') {
    const cnt = content(seg, v, id);
    out += P + `(function(){var T=${J(q.w)},U=${+q.u},K=${q.sc === 'k' ? 50 : 1},per=Math.ceil(U/K),sum=0;
function work(n){var i;if(T==='arith'){var x=sum;for(i=0;i<n;i++){x=(x*1103515245+12345+i)%2147483647}sum=x}
else if(T==='json'){var B=window.__rlJ;if(!B){var a=[];for(i=0;i<2000;i++)a.push('{"a":'+i+',"b":"xy","c":[1,2,3]}');B=window.__rlJ='['+a.join(',')+']'}for(i=0;i<n;i+=2000)sum=(sum+JSON.parse(B).length+i)%2147483647}
else if(T==='dom'){var box=document.createElement('div');for(i=0;i<n;i++){var e=document.createElement('span');e.textContent=String(i);box.appendChild(e)}sum=(sum+box.childNodes.length)%2147483647}
else{var s=(sum%2147483646)+1,arr=new Array(n);for(i=0;i<n;i++){s=(s*16807)%2147483647;arr[i]=s}arr.sort(function(p,q){return p-q});sum=(sum+arr[n>>1])%2147483647}}
function fin(){__rl.x(${J(id + ':w')}+sum);${cnt}__rl.x(${J(id + ':e')})}
if(K===1){work(U);fin()}else{var ch=new MessageChannel(),k=0;ch.port1.onmessage=function(){work(per);k++;if(k<K)ch.port2.postMessage(0);else fin()};ch.port2.postMessage(0)}})();`;
    return out;
  } else if (m === 'h') {
    const B = (cid, box) => content(seg, v, cid, box);
    const rm = (cid) => `(function(){var e=document.getElementById('srv-${cid}');if(e)e.parentNode.removeChild(e)})();`;
    const act = q.act;
    const run = { ssr: '', csr: B('hB', 'app'), add: B('hB', 'app'), remove: rm('hB'), replace: rm('hA') + B('hB', 'app'),
      dreplace: `setTimeout(function(){${rm('hA')}${B('hB', 'app')}${X('e')}},3000);`,
      mismatch: `document.getElementById('app').innerHTML='';` + B('hB', 'app') + B('hC', 'app'),
      fail: `throw new TypeError('rl: hydration failure (by design)');`,
      partial: `(function(){var o=document.getElementById('srv-hA2');var p=__rl.para('hB',[${codes(sentence(seg, v, 'hB'))}],[${codes(word(seg, v, 'hB'))}]);o.parentNode.replaceChild(p,o);__rl.c('hB',0,0,false,p)})();`,
      suspense: `fetch(${api('hB', 2000, 1, '&one=1&as=hB')},{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){${rm('ph')}var it=j.items[0];__rl.c(it.id,it.s,it.w,'app');${X('e')}});`,
      faildata: `fetch(${api('hF', 0, 1, '&x=500')},{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){${rm('hA')}${B('hF', 'app')}${X('e')}});` }[act];
    const wrap = (s) => `(function(){function go(){${s}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();`;
    out += P + wrap(run) + (['dreplace', 'suspense', 'faildata', 'fail'].includes(act) ? '' : X('e'));
    return out;
  } else if (m === 'k') out += P + (q.t ? `setTimeout(function(){${linkCode(seg, v)}},${+q.t});` : linkCode(seg, v));
  else if (m === 'ka') out += P + X('q') + `fetch(${api(id, q.api, 0)},{cache:'no-store'}).then(function(){__rl.x(${J(id + ':r')});${linkCode(seg, v)}});`;
  else if (m === 's') {
    const secs = String(q.s).split('.').map(Number); const W = secs.map((s) => `[[${codes(sentence(seg, v, 't' + s))}],[${codes(word(seg, v, 't' + s))}],${J('t' + s)}]`);
    out += q.cs ? `(function(){var S=${J(secs)},W=[${W.join(',')}],k=0,mx=Math.max.apply(null,S);function hit(s){var i=S.indexOf(s);if(i>=0)__rl.c(W[i][2],W[i][0],W[i][1])}hit(0);(function tick(){setTimeout(function(){k++;__rl.D('tick',String(k));hit(k);if(k<mx)tick()},1000)})()})();`
      : `(function(){var S=${J(secs)},W=[${W.join(',')}];S.forEach(function(s,i){setTimeout(function(){__rl.c(W[i][2],W[i][0],W[i][1])},s*1000)})})();`;
  }
  return out + X('e');
}
function apiBody(seg, v, id, q, startedAt) {
  const cnt = +q.cnt || 0;
  const ids = q.as ? [q.as] : q.one ? [id] : Array.from({ length: cnt }, (_, i) => (id === 'a1' ? 'a1-' + String(i + 1).padStart(2, '0') : F(i + 1)));
  const o = { items: ids.slice(0, cnt || ids.length).filter(() => cnt > 0).map((cid) => ({ id: cid, s: [...sentence(seg, v, cid)].map((c) => c.charCodeAt(0)), w: [...word(seg, v, cid)].map((c) => c.charCodeAt(0)) })) };
  if (parseSeg(seg).diag) Object.assign(o, { server_received: new Date(startedAt).toISOString(), server_sent: new Date().toISOString() });
  return JSON.stringify(o);
}

// ---------------------------------------------------------------- request handler (Node req/res)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const int = (x, def, max) => { const n = parseInt(x, 10); return Number.isFinite(n) ? Math.max(0, Math.min(n, max)) : def; };
const validTokens = (seg) => { const m = new Map(); for (const v of Object.keys(V).filter((k) => k.startsWith('k-'))) for (const id of [...LINKS, 'n1', 'n2', 'n3']) m.set(linkToken(seg, v, id), [v, id]); return m; };

async function handle(req, res, log = () => {}) {
  const started = Date.now(); const t0 = process.hrtime.bigint();
  const u = new URL(req.url, 'https://www.seoresearch.uk');
  const path = (u.searchParams.get('p') || u.pathname.replace(/^\/rl\/?/, '')).replace(/^\/+|\/+$/g, '');
  const q = Object.fromEntries([...u.searchParams].filter(([k]) => k !== 'p' && k !== 'path'));
  const h = req.headers || {};
  const meta = { ip: h['x-real-ip'] || String(h['x-forwarded-for'] || '').split(',')[0].trim(), ua: h['user-agent'] || '', country: h['x-vercel-ip-country'] || '', referer: h['referer'] || '' };
  const L = (extra) => log(Object.assign({ llmtest: true, rl1: true, t: new Date(started).toISOString(), path: '/rl/' + path + (Object.keys(q).length ? '?' + new URLSearchParams(q) : '') }, meta, extra));
  const send = (status, type, body, extra = {}) => {
    res.statusCode = status; res.setHeader('Content-Type', type); res.setHeader('Cache-Control', 'no-store');
    if (extra.noindex) res.setHeader('X-Robots-Tag', 'noindex');
    res.end(body);
    L({ phase: 'end', status, bytes: Buffer.byteLength(body || ''), ms: Number((process.hrtime.bigint() - t0) / 1000000n) });
  };
  if (!secret()) return send(500, 'text/plain', 'RL_SECRET not set');
  const host = String(h.host || '').toLowerCase(); const local = /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host);
  const segMatch = /^(?:r\/|b\/)?([A-Z]\d\d[cd])\//.exec(path);
  if (!local && segMatch && hostFor(segMatch[1]) !== host) return send(404, 'text/plain', 'Not found');
  if (!local && (path === 'hub' || path === 'sitemap.xml') && host !== 'www.seoresearch2.uk') return send(404, 'text/plain', 'Not found');
  let m;
  if ((m = /^b\/([A-Z]\d\d[cd])\/([a-z0-9-]+)\/(.+)$/.exec(path))) { L({ phase: 'beacon' }); res.statusCode = 204; res.setHeader('Cache-Control', 'no-store'); return res.end(); }
  if ((m = /^k\/([0-9a-f]{16})$/.exec(path))) {
    for (const seg of segsSeen) { const hit = validTokens(seg).get(m[1]); if (hit) { L({ phase: 'start', dest: [seg, ...hit] });
      return send(200, 'text/html; charset=utf-8', `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(sentence(seg, hit[0], 'dest-' + hit[1]))}</title></head><body><main><h1>${esc(sentence(seg, hit[0], 'dest-' + hit[1]))}</h1><p>Destination page for a link-discovery test. Reference ${word(seg, hit[0], 'dest-' + hit[1])}.</p></main></body></html>`); } }
    return send(404, 'text/plain', 'Not found');
  }
  if (path === 'hub' || path === 'sitemap.xml') {
    if (!NATURAL_SEGMENTS.length) return send(404, 'text/plain', 'Not found');
    const urls = NATURAL_SEGMENTS.flatMap((seg) => Object.keys(V).map((v) => `/rl/${seg}/${v}/`));
    if (path === 'hub') return send(200, 'text/html; charset=utf-8', `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Rendering study pages</title></head><body><main><h1>Rendering study pages</h1><ul>${urls.map((x) => `<li><a href="${x}">${x}</a></li>`).join('')}</ul></main></body></html>`);
    return send(200, 'application/xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/rl/hub/', ...urls].map((x) => `<url><loc>https://www.seoresearch2.uk${x}</loc></url>`).join('')}</urlset>`);
  }
  if ((m = /^([A-Z]\d\d[cd])\/([a-z0-9-]+)$/.exec(path)) && parseSeg(m[1]) && V[m[2]]) {
    const [, seg, v] = m; segsSeen.add(seg);
    const nav = parseSeg(seg).diag ? crypto.randomBytes(6).toString('hex') : '';
    L({ phase: 'start', kind: 'page', nav });
    const html = page(seg, v, nav);
    if (V[v].stream) {
      const [a, b] = html.split('<!--rl-flush-->');
      res.statusCode = 200; res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
      res.write(a); await sleep(V[v].stream); res.end(b);
      return L({ phase: 'end', status: 200, bytes: Buffer.byteLength(html), ms: Number((process.hrtime.bigint() - t0) / 1000000n), stream: V[v].stream });
    }
    return send(200, 'text/html; charset=utf-8', html);
  }
  if ((m = /^r\/([A-Z]\d\d[cd])\/([a-z0-9-]+)\/([A-Za-z0-9-]+)\.(js|css|json|gif)$/.exec(path)) && parseSeg(m[1]) && V[m[2]]) {
    const [, seg, v, id, ext] = m; segsSeen.add(seg);
    const d = int(ext === 'json' ? q.d : q.d, 0, 95000), sd = int(q.sd, 0, 95000);
    L({ phase: 'start', kind: ext, delay: d, nav: q.n || '' });
    if (q.x) { await sleep(d); return send(int(q.x, 500, 599), 'text/plain', 'Deliberate failure', { noindex: true }); }
    await sleep(d);
    if (ext === 'js') {
      const body = jsBody(seg, v, id, q);
      if (sd) {
        res.statusCode = 200; res.setHeader('Content-Type', 'application/javascript; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex');
        const cut = Math.floor(body.length / 2); res.write(body.slice(0, cut)); await sleep(sd); res.end(body.slice(cut));
        return L({ phase: 'end', status: 200, bytes: Buffer.byteLength(body), ms: Number((process.hrtime.bigint() - t0) / 1000000n), streamed: sd });
      }
      return send(200, 'application/javascript; charset=utf-8', body, { noindex: true });
    }
    if (ext === 'css') return send(200, 'text/css; charset=utf-8', `:root{--rl-${id}:1}\n` + pad(seg, v, id, int(q.k, 0, 1200), 'r'), { noindex: true });
    if (ext === 'json') return send(200, 'application/json', apiBody(seg, v, id, q, started), { noindex: true });
    res.statusCode = 200; res.setHeader('Content-Type', 'image/gif'); res.setHeader('Cache-Control', 'no-store');
    res.end(Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64'));
    return L({ phase: 'end', status: 200, bytes: 43, ms: Number((process.hrtime.bigint() - t0) / 1000000n) });
  }
  return send(404, 'text/plain', 'Not found');
}
const segsSeen = new Set(['L01c', 'L01d', 'I01c', 'I01d', 'N01c', 'N01d']);
for (let r = 1; r <= 60; r++) for (const c of ['L', 'I', 'N', 'V']) for (const t of ['c', 'd']) segsSeen.add(`${c}${String(r).padStart(2, '0')}${t}`);

module.exports = { PROTOCOL_VERSION, V, page, handle, word, sentence, linkToken, parseSeg, UNITS_PER_MS, NATURAL_SEGMENTS, range };
