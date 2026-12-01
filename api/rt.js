// Rendering-limits test resources (www.seoresearch.uk/rt/...), rewritten here by vercel.json as /api/rt?p=<path>.
//   /rt/js/<run>/<variant>/<id>.js   ?d=delay ms &k=size KB &c=CPU work units &e=last id of a chain &h=hydration action
//                                     &s=timer schedule (seconds, '.'-separated) &cs=1 chained 1 s timers &api=API delay ms
//   /rt/css/<run>/<variant>/<id>.css ?d=&k=        sets --rl-<id> so the page can tell the stylesheet applied
//   /rt/api/<run>/<variant>/<id>.json ?d=           returns {codes:[...]} for one word
//   /rt/img/<run>/<variant>/<id>.gif ?d=            1x1 gif
//   /rt/b/<run>/<variant>/<stage>/<count>/<done>/   beacon (204)
// Every word is derived from sha256(run|variant|id), so the same word list can be rebuilt offline (logs/rendering-limits/).
// Words are sent as character codes, never as plain text. Responses are never cached.
const crypto = require('crypto');

const ONSET = ['b','d','f','g','k','l','m','n','p','r','s','t','v','z','br','dr','kr','pl','tr','vr','zl','qu','x'];
const VOWEL = ['a','e','i','o','u','ae','io','ou'];
const CODA = ['','','n','r','l','x','th','q'];
function word(run, variant, id) {
  const b = crypto.createHash('sha256').update(`${run}|${variant}|${id}`).digest();
  let w = '';
  for (let i = 0; i < 4; i++) w += ONSET[b[3 * i] % ONSET.length] + VOWEL[b[3 * i + 1] % VOWEL.length] + CODA[b[3 * i + 2] % CODA.length];
  return w.charAt(0).toUpperCase() + w.slice(1);
}
const codes = (w) => [...w].map((ch) => ch.charCodeAt(0)).join(',');
const pad = (k) => (k > 0 ? '/*' + crypto.randomBytes(Math.round(k * 768)).toString('base64') + '*/\n' : '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const int = (v, def, max) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.max(0, Math.min(n, max)) : def; };

module.exports = async (req, res) => {
  const started = Date.now();
  const u = new URL(req.url, 'https://www.seoresearch.uk');
  const p = (u.searchParams.get('p') || '').replace(/^\/+/, '');
  const q = u.searchParams;
  const h = req.headers;
  const log = (extra) => console.log(JSON.stringify({ llmtest: true, rl: true, t: new Date(started).toISOString(),
    path: '/rt/' + p + (q.toString() ? '?' + [...q].filter(([k]) => k !== 'p' && k !== 'path').map(([k, v]) => `${k}=${v}`).join('&') : ''),
    ip: h['x-real-ip'] || String(h['x-forwarded-for'] || '').split(',')[0].trim(), ua: h['user-agent'] || '',
    country: h['x-vercel-ip-country'] || '', referer: h['referer'] || '', accept: h['accept'] || '', ...extra }));
  const m = p.match(/^(js|css|api|img|b)\/([a-z0-9]+)\/([a-z0-9-]+)\/(.+)$/);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!m) { res.statusCode = 404; res.end('Not found'); return; }
  const [, kind, run, variant, rest] = m;
  if (kind === 'b') { log({ phase: 'beacon' }); res.statusCode = 204; res.end(); return; }
  const id = rest.replace(/\.(js|css|json|gif)$/, '');
  if (!/^[a-z0-9-]+$/.test(id)) { res.statusCode = 404; res.end('Not found'); return; }
  const d = int(q.get('d'), 0, 95000), k = int(q.get('k'), 1, 1200);
  log({ phase: 'start', delay: d });
  if (d) await sleep(d);
  let body, type;
  if (kind === 'js') {
    type = 'application/javascript; charset=utf-8';
    const c = int(q.get('c'), 0, 100000000);
    let js = '';
    if (c) js += `__rl.cpu(${c},${JSON.stringify(id)});\n`;
    const hy = q.get('h');
    if (hy) js += `__rl.hydrate(${JSON.stringify(hy)},[${codes(word(run, variant, id))}],[${codes(word(run, variant, id + '-b'))}]);\n`;
    else if (q.get('s')) {
      const sched = q.get('s').split('.').map(Number).filter((x) => x >= 0 && x <= 300);
      js += `__rl.schedule([${sched.join(',')}],${q.get('cs') === '1' ? 1 : 0},[${sched.map((s) => `[${codes(word(run, variant, 't' + s))}]`).join(',')}]);\n`;
    } else if (q.get('api') !== null) {
      js += `__rl.api(${JSON.stringify(`/rt/api/${run}/${variant}/${id}-api.json?d=${int(q.get('api'), 0, 95000)}`)},${JSON.stringify(id + '-api')});\n`;
    } else js += `__rl.mark(${JSON.stringify(id)},[${codes(word(run, variant, id))}]);\n`;
    const e = q.get('e');
    if (e) {
      const n = parseInt(id.replace(/\D/g, ''), 10), end = parseInt(e, 10);
      if (n < end) {
        const next = new URLSearchParams(q); next.delete('p'); next.delete('path');
        js += `__rl.load(${JSON.stringify(`/rt/js/${run}/${variant}/f${String(n + 1).padStart(2, '0')}.js?${next}`)});\n`;
      }
    }
    body = js + pad(k);
  } else if (kind === 'css') {
    type = 'text/css; charset=utf-8';
    body = `:root{--rl-${id}:1}\n` + pad(k);
  } else if (kind === 'api') {
    type = 'application/json';
    body = JSON.stringify({ id, codes: [...word(run, variant, id)].map((ch) => ch.charCodeAt(0)) });
  } else {
    type = 'image/gif';
    body = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');
  }
  res.setHeader('Content-Type', type);
  res.end(body);
  log({ phase: 'end', delay: d, bytes: Buffer.byteLength(body), ms: Date.now() - started });
};
