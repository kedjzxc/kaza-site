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
const origin = 'https://kazaevent.by';
const pixel = 'https://mc.yandex.ru/watch/115278472';
const pages = new Map();
let count = 0;
const links = [];
const routes = new Map();
const localImages = new Set();
const titles = new Set();
const descriptions = new Set();

function checkPage(html, route) {
  const head = html.split('</head>')[0];
  for (const name of ['google-site-verification', 'yandex-verification']) {
    const tags = [...head.matchAll(/<meta name="([^"]+)" content="([^"]+)"[^>]*>/g)]
      .filter(match => match[1] === name);
    assert.equal(tags.length, live && route === '/' ? 1 : 0, route + ' ' + name);
  }
  const counters = head.match(/<script id="kaza-metrika">/g) ?? [];
  assert.equal(counters.length, Number(live), route + ' Metrika script count');
  if (live) {
    assert.ok(head.includes('https://mc.yandex.ru/metrika/tag.js?id=115278472'), route + ' Metrika ID');
    assert.ok(html.includes('<noscript><div><img src="' + pixel + '"'), route + ' Metrika fallback');
    assert.ok(!head.includes(pixel), route + ' tracking image must not be preloaded');
  } else {
    assert.ok(!html.includes('mc.yandex.ru'), route + ' analytics in demo');
  }
  const title = [...html.matchAll(/<title>([^<]*)<\/title>/g)];
  const description = [...html.matchAll(/<meta name="description" content="([^"]*)"/g)];
  for (const [name, matches, seen] of [['title', title, titles], ['description', description, descriptions]]) {
    assert.equal(matches.length, 1, route + ' should have exactly one ' + name);
    const value = matches[0][1].trim();
    assert.ok(value && !seen.has(value), route + ' empty or duplicate ' + name);
    seen.add(value);
  }
  const headings = [...html.matchAll(/<h([1-6])\b/g)].map(m => Number(m[1]));
  assert.equal(headings.filter(level => level === 1).length, 1, route + ' H1 count');
  let previous = 0;
  for (const level of headings) {
    assert.ok(level <= previous + 1, route + ' skipped heading level before H' + level);
    previous = level;
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(tag, /\salt="/, route + ' missing alt attribute');
  }
  for (const [,url] of html.matchAll(/(?:src|href)="([^"]*\/_next\/static\/[^"]*)"/g)) {
    assert.ok(url.startsWith(prefix + '/_next/static/'), route + ' wrong asset prefix');
    assert.ok(existsSync(join('out', decodeURIComponent(url.slice(prefix.length)))), route + ' missing ' + url);
  }
}
const prefix = read('index.html').match(/<link rel="stylesheet" href="([^"]*)\/_next\//)?.[1] ?? '';
const icons = ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png'];
for (const name of icons) assert.ok(existsSync(join('out', name)), 'Missing ' + name);

for (const raw of readdirSync('out', { recursive: true })) {
  const file = raw.replaceAll('\\', '/');
  if (!file.endsWith('index.html') || /^(404|_not-found|_next)\//.test(file)) continue;
  const route = '/' + file.slice(0, -'index.html'.length);
  const html = read(file);
  const base = live ? origin : process.env.SITE_URL || (prefix ? 'https://kedjzxc.github.io' + prefix : origin);
  checkPage(html, route);
  if (route === '/' || route === '/projects/') {
    const gallery = html.indexOf('class="moments"');
    assert.ok(gallery > html.indexOf('class="project"') && gallery < html.indexOf('class="portfolio-instagram"'), route + ' photo gallery placement');
    assert.ok(html.includes('data-path="' + prefix + '/photos/moments/"'), route + ' gallery path');
    assert.doesNotMatch(html, /<(?:img|source|link)\b[^>]*\/moments\/[^>]+\.webp/i, route + ' gallery photos must load on approach');
  }
  assert.doesNotMatch(html, /ig\.me\/m\/|instagram\.com\/direct\//i, route + ' Instagram should link to the profile');
  assert.doesNotMatch(html, /"streetAddress":|70\+|70<!-- -->\+/, route + ' removed address or project count');
  assert.doesNotMatch(html, /<form\b|\/api\/brief\b/i, route + ' unexpected contact form');
  if (!['/privacy/', '/offer/'].includes(route)) {
    const contact = html.match(/<section\b[^>]*\bid="brief"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert.ok(contact, route + ' missing contact section');
    for (const contactPrefix of ['https://t.me/', 'https://www.instagram.com/kaza.event.agency/', 'tel:+']) {
      assert.ok(contact.includes('href="' + contactPrefix), route + ' missing contact link ' + contactPrefix);
    }
  }
  await checkSharing(html, base, route);
  routes.set(route, {
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])),
    hrefs: [...html.matchAll(/<a\s[^>]*?\bhref="([^"]+)"/g)].map(m => m[1]),
  });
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
  for (const [,url] of html.matchAll(/<img [^>]*?\bsrc="([^"]+)"/g)) {
    if (url !== pixel) localImages.add(url);
  }
  for (const [,set] of html.matchAll(/<(?:img|source) [^>]*?\bsrcset="([^"]+)"/gi)) {
    for (const item of set.split(', ')) localImages.add(item.split(' ')[0]);
  }
}
assert.ok(count >= 14, 'Missing exported pages');
// Walk the exported links from the home page, including in-page destinations.
const reachable = new Set(['/']);
for (const from of reachable) {
  for (const href of routes.get(from).hrefs) {
    if (/^(?:[a-z]+:|\/\/)/i.test(href)) continue;
    const url = new URL(href, 'https://local.invalid' + prefix + from);
    const context = from + ' -> ' + href;
    assert.ok(url.pathname.startsWith(prefix + '/'), 'Wrong base path ' + context);
    const path = url.pathname.slice(prefix.length);
    const target = routes.get(path);
    assert.ok(target, 'Missing page ' + context);
    if (url.hash) assert.ok(target.ids.has(decodeURIComponent(url.hash.slice(1))), 'Missing anchor ' + context);
    reachable.add(path);
  }
}
assert.deepEqual([...routes.keys()].filter(route => !reachable.has(route)), [], 'Unreachable pages');
assert.match(read('404.html'), /name="robots" content="noindex/);
assert.ok(!/^Disallow:\s*\/\s*$/mi.test(robots), 'Crawlers must be able to read noindex');
assert.match(robots, /^User-Agent: \*$/mi);
assert.match(llms, /^# KAZA/);
assert.ok(read('index.html').includes('srcSet=') || read('index.html').includes('srcset='));
for (const image of localImages) {
  assert.ok(image.startsWith(prefix + '/'), image + ' wrong base path');
  assert.ok(existsSync(join('out', image.slice(prefix.length))), image);
}
// The carousel is lazy-loaded, so its images are absent from static img tags.
for (const folder of ['photos/moments', 'photos/moments/small']) {
  const names = Array.from({length: 25}, (_, i) => String(i+1).padStart(2, '0') + '.webp');
  assert.deepEqual(readdirSync(join('out', folder)).filter(f => f.endsWith('.webp')).sort(), names);
  for (const name of names) {
    const file = folder + '/' + name;
    const bytes = readFileSync(join('out', file));
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', file);
    localImages.add(prefix + '/' + file);
  }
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

if (live && process.argv.includes('--zip')) {
  const { packDomain } = await import('./pack-domain.mjs');
  packDomain(localImages);
}
