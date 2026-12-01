// Test hosts each serve only their own folder, hosts/<name>/:
//   t1.seoresearch.uk, t2.seoresearch.uk, ...  -> hosts/tN/
//   www.seoresearch2.uk                         -> hosts/seoresearch2/  (seoresearch2.uk redirects to www)
//   s1/s2.seoresearch2.uk                       -> only robots.txt + split-3-hosts scripts from hosts/seoresearch2/
// Runs before static files, so a test host never shows the main site's pages.
export const config = { matcher: '/:path*' };

const notFound = () => new Response('Not found', { status: 404 });

export default function middleware(request) {
  const url = new URL(request.url);
  const host = url.hostname;
  // LLM render test: log every request with IP and user agent (Vercel runtime logs), so each AI fetcher can be identified and verified.
  if ((url.pathname.startsWith('/llm-render-test/') || url.pathname.startsWith('/google-render-test/stable-') || url.pathname.startsWith('/google-render-test/beacon/stable-') || url.pathname.startsWith('/google-render-test/beacon-img/') || url.pathname.startsWith('/rendering-limits/')) && host === 'www.seoresearch.uk') {
    const h = request.headers;
    console.log(JSON.stringify({ llmtest: true, t: new Date().toISOString(), path: url.pathname + url.search,
      ip: h.get('x-real-ip') || (h.get('x-forwarded-for') || '').split(',')[0].trim(), ua: h.get('user-agent') || '',
      country: h.get('x-vercel-ip-country') || '', referer: h.get('referer') || '', accept: h.get('accept') || '' }));
  }
  if (host === 'seoresearch2.uk') {
    url.hostname = 'www.seoresearch2.uk';
    return Response.redirect(url.toString(), 301);
  }
  // Script-only hosts for the split test: serve robots.txt and the split-3-hosts scripts, nothing else.
  if (host === 's1.seoresearch2.uk' || host === 's2.seoresearch2.uk') {
    const ok = url.pathname === '/robots.txt' || /^\/google-render-test\/split-3-hosts-files\/square-\d{3}\.js$/.test(url.pathname);
    if (!ok) return notFound();
    return new Response(null, { headers: { 'x-middleware-rewrite': new URL('/hosts/seoresearch2' + url.pathname, url).toString() } });
  }
  // Rendering-limits study (protocol 1.0): /rl/ on www.seoresearch2.uk goes to the shared endpoint (natural-discovery cohort).
  if (host === 'www.seoresearch2.uk' && url.pathname.startsWith('/rl/')) return undefined;
  let folder = null;
  const t = host.match(/^(t\d+)\.seoresearch\.uk$/);
  if (t) folder = t[1];
  else if (host === 'www.seoresearch2.uk') folder = 'seoresearch2';
  if (!folder) return url.pathname.startsWith('/hosts/') ? notFound() : undefined; // main site: unchanged, test folders private
  const prefix = `/hosts/${folder}`;
  if (url.pathname.startsWith('/hosts/')) return notFound();
  let path = url.pathname;
  if (path.endsWith('/')) path += 'index.html';
  return new Response(null, { headers: { 'x-middleware-rewrite': new URL(prefix + path, url).toString() } });
}
