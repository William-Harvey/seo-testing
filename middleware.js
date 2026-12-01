// Test hosts each serve only their own folder, hosts/<name>/:
//   t1.seoresearch.uk, t2.seoresearch.uk, ...  -> hosts/tN/
//   www.seoresearch2.uk                         -> hosts/seoresearch2/  (seoresearch2.uk redirects to www)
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
