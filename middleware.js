// Test hosts: t1.seoresearch.uk, t2.seoresearch.uk, ... each serve only their own folder, hosts/<name>/.
// Runs before static files, so a test host never shows the www site's pages.
export const config = { matcher: '/:path*' };

export default function middleware(request) {
  const url = new URL(request.url);
  const m = url.hostname.match(/^(t\d+)\.seoresearch\.uk$/);
  if (!m) return url.pathname.startsWith('/hosts/') ? new Response('Not found', { status: 404 }) : undefined; // www/apex: unchanged, but test-host folders stay private
  const prefix = `/hosts/${m[1]}`;
  if (url.pathname.startsWith(prefix + '/')) return new Response('Not found', { status: 404 });
  let path = url.pathname;
  if (path.endsWith('/')) path += 'index.html';
  return new Response(null, { headers: { 'x-middleware-rewrite': new URL(prefix + path, url).toString() } });
}
