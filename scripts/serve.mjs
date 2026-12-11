import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = new URL('../out/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const port = Number(process.env.PORT || 4173);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let file = decodeURIComponent(url.pathname);
    if (file.endsWith('/')) file += 'index.html';
    let full = normalize(join(root, file));
    if (!full.startsWith(normalize(root))) {
      res.writeHead(403).end('Forbidden');
      return;
    }
    let body;
    try {
      body = await readFile(full);
    } catch {
      const dirIndex = await stat(full + (file.endsWith('/') ? '' : '/index.html'))
        .then(() => true)
        .catch(() => false);
      const alt = dirIndex ? full + '/index.html' : `${full}.html`;
      const ok = dirIndex ? true : await stat(alt).then(() => true).catch(() => false);
      if (!ok) {
        body = await readFile(join(root, '404.html')).catch(() => Buffer.from('Not found'));
        res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }).end(body);
        return;
      }
      full = alt;
      body = await readFile(full);
    }
    res
      .writeHead(200, {
        'content-type': types[extname(full).toLowerCase()] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      })
      .end(body);
  } catch {
    res.writeHead(500).end('Server error');
  }
}).listen(port, () => console.log(`Ostrelle static server on http://localhost:${port}`));
