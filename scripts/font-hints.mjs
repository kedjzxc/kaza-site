// Static exports cannot send Next's HTTP preload headers. Make the two first-screen fonts discoverable in HTML.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'out';
const media = 'static/media/';
const fonts = readdirSync(join(root, '_next', media)).filter(name => name.endsWith('.p.woff2'));
for (const file of readdirSync(root, {recursive: true})) {
  if (!file.endsWith('.html') || file === 'KAZA.html') continue;
  const destination = join(root, file);
  const html = readFileSync(destination, 'utf8');
  const prefix = html.match(/<link rel="stylesheet" href="([^"]*\/_next\/)static\/css\//)?.[1];
  if (!prefix) continue;
  const hints = fonts.filter(name => !html.split('</head>')[0].includes(prefix + media + name))
    .map(name => '<link rel="preload" href="' + prefix + media + name + '" as="font" type="font/woff2" crossorigin="anonymous"/>');
  if (hints.length) writeFileSync(destination, html.replace('<link ', hints.join('') + '<link '));
}
