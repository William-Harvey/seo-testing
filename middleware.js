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
