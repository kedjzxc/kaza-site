// Run on a completed export. Never fetch the actual domain to validate a local build.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { checkSharing } from './check-sharing.mjs';

const mode = process.argv[2];
assert.ok(['demo', 'domain'].includes(mode), 'Use node scripts/check-export.mjs demo|domain');
const live = mode === 'domain';
const read = file => readFileSync(join('out', file), 'utf8');
const robots = read('robots.txt');
const sitemap = read('sitemap.xml');
const llms = read('llms.txt');
const origin = 'https://kazaagency.by';
const pages = new Map();
let count = 0;
const links = [];
const localImages = new Set();
const prefix = read('index.html').match(/<link rel="stylesheet" href="([^"]*)\/_next\//)?.[1] ?? '';
const icons = ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png'];
for (const name of icons) assert.ok(existsSync(join('out', name)), 'Missing ' + name);

for (const raw of readdirSync('out', { recursive: true })) {
  const file = raw.replaceAll('\\', '/');
  if (!file.endsWith('index.html') || /^(404|_not-found|_next)\//.test(file)) continue;
  const route = '/' + file.slice(0, -'index.html'.length);
  const html = read(file);
  const base = live ? origin : process.env.SITE_URL || (prefix ? 'https://kedjzxc.github.io' + prefix : origin);
  await checkSharing(html, base, route);
  for (const name of icons) assert.ok(html.includes('href="' + prefix + '/' + name + '"'), route + ' missing ' + name);
  count++;
  const include = live && !['/privacy/', '/offer/'].includes(route);
  const directives = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  assert.ok(directives, route + ' missing robots meta');
  assert.equal(directives.includes('noindex'), !include, route + ' indexing');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(canonical, include ? origin + route : undefined, route + ' canonical');
  const menu = html.match(/<nav id="main-nav"[^>]*>(.*?)<\/nav>/)?.[1];
  assert.ok(menu?.includes('>Услуги</a>') && !menu.includes('>Свадьбы</a>') && !menu.includes('>Для бизнеса</a>'), route + ' navigation');
  if (include) pages.set(canonical, html);
  for (const [,url] of html.matchAll(/<img [^>]*?\bsrc="([^"]+)"/g)) localImages.add(url);
  for (const [,set] of html.matchAll(/<img [^>]*?\bsrcset="([^"]+)"/gi)) {
    for (const item of set.split(', ')) localImages.add(item.split(' ')[0]);
  }
}
assert.ok(count >= 14, 'Missing exported pages');
assert.match(read('404.html'), /name="robots" content="noindex/);
assert.ok(!/^Disallow:\s*\/\s*$/mi.test(robots), 'Crawlers must be able to read noindex');
assert.match(robots, /^User-Agent: \*$/mi);
assert.match(llms, /^# KAZA/);
assert.ok(read('index.html').includes('srcSet=') || read('index.html').includes('srcset='));
for (const image of localImages) {
  assert.ok(image.startsWith(prefix + '/'), image + ' wrong base path');
  assert.ok(existsSync(join('out', image.slice(prefix.length))), image);
}
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const images = [...sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(m=>m[1]);
if (live) {
  assert.ok(pages.size > 0 && images.length > 0);
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.ok(!sitemap.includes('github.io') && !llms.includes('github.io'));
  assert.deepEqual(locations.sort(), [...pages.keys()].sort());
  for (const image of images) {
    assert.ok(image.startsWith(origin + '/photos/') && localImages.has(image.slice(origin.length)), image);
  }
  for (const [,href] of llms.matchAll(/\]\((https:[^)]+)\)/g)) {
    const url = new URL(href);
    if (['www.instagram.com','t.me'].includes(url.hostname)) continue;
    const target = url.origin + url.pathname;
    const html = pages.get(target);
    assert.ok(html, href);
    if (url.hash) assert.ok(html.includes('id="' + url.hash.slice(1) + '"'), href);
    links.push(target);
  }
  for (const page of pages.keys()) assert.ok(links.includes(page), 'Missing in llms.txt ' + page);
} else {
  assert.doesNotMatch(robots, /Sitemap:/i);
  assert.doesNotMatch(llms, /https?:\/\//);
  assert.equal(locations.length + images.length, 0);
}
console.log(mode, count, 'pages verified,', pages.size, 'indexable URLs,', new Set(images).size, 'sitemap images,', localImages.size, 'image paths verified');
