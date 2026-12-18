import assert from 'node:assert/strict';
import { join } from 'node:path';
import sharp from 'sharp';

const checked = new Set();

// Inspect the exported head without a browser. Messengers need the tags before hydration.
export async function checkSharing(html, base, route) {
  const head = html.split('</head>')[0];
  const tags = new Map();
  for (const [,key,value] of head.matchAll(/<meta (?:name|property)="((?:og|twitter):[^"]+)" content="([^"]*)"[^>]*>/g)) {
    assert.ok(!tags.has(key), route + ' duplicate ' + key);
    tags.set(key, value);
  }
  for (const key of ['og:title','og:description','og:image:alt','og:site_name','og:type']) {
    assert.ok(tags.get(key)?.trim(), route + ' missing ' + key);
  }
  assert.equal(tags.get('og:url'), base + route);
  assert.equal(tags.get('twitter:card'), 'summary_large_image');
  for (const key of ['title','description','image','image:alt']) {
    assert.equal(tags.get('twitter:' + key), tags.get('og:' + key), route + ' mismatched ' + key);
  }
  const cover = tags.get('og:image');
  assert.ok(cover?.startsWith(base + '/share/'), route + ' invalid image URL');
  const file = cover.slice(base.length + 1);
  assert.match(file, /^share\/[a-z0-9-]+\.jpg$/);
  assert.equal(tags.get('og:image:type'), 'image/jpeg');
  assert.equal(tags.get('og:image:width'), '1200');
  assert.equal(tags.get('og:image:height'), '630');
  if (!checked.has(file)) {
    const { format, width, height } = await sharp(join('out', file)).metadata();
    assert.deepEqual([format, width, height], ['jpeg', 1200, 630], file);
    checked.add(file);
  }

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
  assert.equal(blocks.length, 1, route + ' JSON-LD');
  const data = JSON.parse(blocks[0][1]);
  assert.equal(data['@context'], 'https://schema.org');
  const graph = data['@graph'];
  const page = graph.find(node => node.url === base + route && node['@type'] !== 'Organization' && node['@type'] !== 'WebSite');
  assert.ok(page?.name && page.description, route + ' page metadata');
  assert.ok(graph.some(node => node['@type'] === 'WebSite' && node['@id'] === page.isPartOf['@id']));
  const organization = graph.find(node => node['@type'] === 'Organization' && node['@id'] === page.publisher['@id']);
  assert.ok(organization, route + ' missing Organization');
  assert.equal(organization.founder?.['@type'], 'Person', route + ' Organization.founder');
  assert.ok(organization.founder.name?.trim(), route + ' founder name');
  if (route === '/about/') assert.ok(html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1].includes(organization.founder.name), 'Founder on About page');
  assert.equal(organization.image, base + '/share/kaza.jpg', route + ' Organization.image');
  assert.equal(organization.logo, base + '/kaza.svg', route + ' Organization.logo');
  assert.equal(Boolean(page.breadcrumb), html.includes('class="crumbs"'), route);
  if (page.breadcrumb) {
    const trail = page.breadcrumb.itemListElement;
    assert.equal(trail[0].item['@id'], base + '/');
    assert.equal(trail.at(-1).item['@id'], base + route);
    trail.forEach((entry, i) => assert.equal(entry.position, i + 1));
  }
  if (route === '/services/') assert.equal(page.mainEntity.itemListElement.length, (html.match(/class="service"/g) ?? []).length);
  if (route === '/projects/') assert.equal(page.mainEntity.itemListElement.length, (html.match(/class="project"/g) ?? []).length);
  if (route.startsWith('/projects/') && route !== '/projects/') assert.equal(page['@type'], 'ImageGallery');
  if (route === '/reviews/') assert.equal(page.hasPart.length, (html.match(/<blockquote>/g) ?? []).length);
  if (route === '/weddings/' || route === '/corporate/') assert.equal(page.mainEntity['@type'], 'Service');
}
