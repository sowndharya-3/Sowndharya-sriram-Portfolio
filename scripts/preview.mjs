import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('out');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const redirects = {
        '/projects/nexlon-ai': '/projects/nexlaun-ai/',
        '/projects/aiosol': '/projects/sol-ai/',
        '/projects/neugen-biosciences': '/projects/new-gen-bio-science/',
      };
      const redirect = redirects[url.pathname.replace(/\/$/, '')];
      if (redirect) {
        res.writeHead(308, { Location: redirect + url.search });
        return res.end();
      }
      let file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
      if (file !== root && !file.startsWith(root + path.sep)) {
        res.writeHead(403);
        return res.end();
      }
      if (!path.extname(file)) file = path.join(file, 'index.html');
      const body = await readFile(file);
      res.writeHead(200, {
        'Content-Type': mime[path.extname(file)] || 'application/octet-stream',
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(await readFile(path.join(root, '404.html')).catch(() => 'Not found'));
    }
  })
  .listen(3000, '127.0.0.1', () => console.log('Local: http://127.0.0.1:3000'));
