import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const assets = new Map([
  ['/', ['index.html', 'text/html']], ['/index.html', ['index.html', 'text/html']],
  ['/style.css', ['style.css', 'text/css']], ['/app.mjs', ['app.mjs', 'text/javascript']],
  ['/model.mjs', ['model.mjs', 'text/javascript']]
]);
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 4173);
createServer(async (request, response) => {
  const route = (request.url ?? '/').split('?')[0];
  if (!['GET', 'HEAD'].includes(request.method)) return void response.writeHead(405).end();
  if (!assets.has(route)) return void response.writeHead(404).end('Not found');
  const [file, type] = assets.get(route);
  try {
    const data = await readFile(new URL(file, import.meta.url));
    response.writeHead(200, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch { response.writeHead(500).end('Unable to load page'); }
}).listen(port, host, function () { console.log('CasaClue ready at http://' + host + ':' + this.address().port); });
