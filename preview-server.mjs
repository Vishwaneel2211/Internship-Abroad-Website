// Shows the live site with flight-to-about.js added. Read-only: nothing is sent to or changed on the site.
import http from 'node:http'; import fs from 'node:fs';
const SITE = 'https://www.internabroads.com', local = {'/flight-to-about.js': 'text/javascript', '/flight-plane.webp': 'image/webp', '/about-clouds.js': 'text/javascript', '/about-clouds.css': 'text/css'};
http.createServer(async (q, r) => {
  try {
    const path = q.url.split('?')[0];
    if (local[path]) { r.writeHead(200, {'content-type': local[path], 'cache-control': 'no-store'}); return r.end(fs.readFileSync('website' + path)); }
    if (q.method !== 'GET') { r.writeHead(405); return r.end(); }
    const u = await fetch(SITE + q.url, {headers: {'user-agent': 'Mozilla/5.0'}}), type = u.headers.get('content-type') || '';
    let body = Buffer.from(await u.arrayBuffer());
    if (type.includes('text/html')) body = body.toString().replace('</head>', '<link rel="stylesheet" href="/about-clouds.css"></head>').replace('</body>', '<script src="/about-clouds.js" defer></script><script src="/flight-to-about.js" defer></script></body>');
    r.writeHead(u.status, {'content-type': type}); r.end(body);
  } catch (e) { r.writeHead(502); r.end(String(e)); }
}).listen(8124, '127.0.0.1');
