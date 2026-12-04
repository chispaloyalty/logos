// Solo se ejecuta cuando el archivo todavía NO está en el despliegue
// (foto recién subida): la trae directo desde GitHub mientras Cloudflare publica.
const RAW = 'https://raw.githubusercontent.com/chispaloyalty/logos/main';
const TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    const type = TYPES[pathname.split('.').pop().toLowerCase()];
    const headers = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };

    if (type && ['GET', 'HEAD'].includes(request.method)) {
      const res = await fetch(RAW + pathname, { method: request.method });
      if (res.ok) {
        headers['Content-Type'] = type;
        headers['Cache-Control'] = 'public, max-age=300';
        return new Response(res.body, { headers });
      }
    }
    return new Response('No encontrado', { status: 404, headers });
  }
};
