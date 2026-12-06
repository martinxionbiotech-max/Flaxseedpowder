// Serve the existing Markdown sidecar when an agent explicitly asks for it.
// The static HTML page remains the default; no content negotiation is invented
// when the sidecar is absent.
export async function onRequest(context) {
  const { request, next, env } = context;
  const accept = request.headers.get('Accept') || '';
  const url = new URL(request.url);

  if (
    !accept.toLowerCase().includes('text/markdown') ||
    url.pathname.endsWith('.md') ||
    url.pathname.startsWith('/_') ||
    request.method !== 'GET'
  ) {
    return next();
  }

  const sidecar = url.pathname.endsWith('/')
    ? `${url.pathname}index.md`
    : `${url.pathname}/index.md`;
  const target = new URL(sidecar, url);

  try {
    const asset = await env.ASSETS.fetch(new Request(target, { method: 'GET' }));
    if (asset.status === 200 && (asset.headers.get('content-type') || '').includes('text/markdown')) {
      const headers = new Headers(asset.headers);
      headers.set('Content-Type', 'text/markdown; charset=utf-8');
      headers.set('Vary', 'Accept');
      return new Response(asset.body, { status: 200, headers });
    }
  } catch (_) {
    // Fall through to the normal HTML response.
  }

  const response = await next();
  const headers = new Headers(response.headers);
  headers.set('Vary', 'Accept');
  return new Response(response.body, { status: response.status, headers });
}
