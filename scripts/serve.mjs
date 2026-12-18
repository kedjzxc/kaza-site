// Local preview of the exported site, including project-relative GitHub Pages builds.
import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = fileURLToPath(new URL('../out/', import.meta.url));
const index = join(root, 'index.html');
if (!existsSync(index)) throw new Error('Сначала выполните npm run build');
const prefix = readFileSync(index, 'utf8').match(/href="([^"]*?)\/_next\/static\//)?.[1] ?? '';
const { values } = parseArgs({options: {port: {type: 'string', short:'p'}}});
const port = Number(values.port ?? process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Неверный номер порта');

const types = {
  html:'text/html; charset=utf-8', txt:'text/plain; charset=utf-8', xml:'application/xml',
  css:'text/css', js:'text/javascript', svg:'image/svg+xml', webp:'image/webp',
  jpg:'image/jpeg', png:'image/png', ico:'image/x-icon', woff2:'font/woff2',
};
const files = new Map();
function collect(directory, url) {
  for (const entry of readdirSync(directory, {withFileTypes:true})) {
    if (entry.name.startsWith('.')) continue;
    const file = join(directory, entry.name);
    const route = url + entry.name;
    if (entry.isDirectory()) collect(file, route + '/');
    if (entry.isFile() && Object.hasOwn(types, entry.name.split('.').pop())) files.set(route, file);
  }
}
collect(root, prefix + '/');

const server = createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {Allow:'GET, HEAD'}).end();
    return;
  }
  let url, path;
  try {
    url = new URL(req.url, 'http://127.0.0.1');
    path = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (prefix && path === '/') path = prefix;
  if (files.has(path + '/index.html')) {
    res.writeHead(308, {Location: encodeURI(path) + '/' + url.search}).end();
    return;
  }
  const found = files.get(path.endsWith('/') ? path + 'index.html' : path);
  const file = found ?? files.get(prefix + '/404.html');
  if (!file) return res.writeHead(404).end();
  res.writeHead(found ? 200 : 404, {
    'Content-Type': types[file.split('.').pop()],
    'Cache-Control': 'no-store',
  });
  if (req.method === 'HEAD') return res.end();
  const stream = createReadStream(file);
  stream.on('error', () => res.destroy());
  stream.pipe(res);
});
server.listen(port, '127.0.0.1', () => {
  console.log('KAZA http://127.0.0.1:' + server.address().port + prefix + '/');
});
