import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { unzipSync, zipSync } from 'fflate';

// Use paths relative to out/ so the archive opens directly at the domain root.
function collect(directory, files, prefix = '') {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (name === 'KAZA.html' || /\.zip$/i.test(name)) continue;
    assert.ok(!/^(?:\.env.*|\.git|node_modules)$/i.test(entry.name), 'Unexpected export file: ' + name);
    const source = join(directory, entry.name);
    if (entry.isDirectory()) {
      collect(source, files, name + '/');
      continue;
    }
    assert.ok(entry.isFile(), 'Unexpected link or special file: ' + name);
    const data = readFileSync(source);
    files[name] = /\.(webp|jpe?g|png|woff2)$/i.test(name) ? [data, { level: 0 }] : data;
  }
}

export function packDomain(localImages) {
  const files = Object.create(null);
  collect('out', files);
  // Only include responsive sizes referenced by the exported pages. Keep every original URL.
  for (const name of Object.keys(files)) {
    if (name.startsWith('photos/responsive/') && !localImages.has('/' + name)) delete files[name];
  }
  const target = resolve('release', 'KAZA-kazaevent.by.zip');
  const temp = target + '.' + process.pid + '.tmp';
  const archive = zipSync(files);
  mkdirSync('release', { recursive: true });

  // Verify a complete write before replacing the previous successful release.
  try {
    writeFileSync(temp, archive);
    const extracted = unzipSync(readFileSync(temp));
    assert.ok(extracted['index.html'], 'Missing index.html at the archive root');
    for (const [name, entry] of Object.entries(files)) {
      const data = Array.isArray(entry) ? entry[0] : entry;
      assert.ok(extracted[name] && data.equals(extracted[name]), 'ZIP verification failed: ' + name);
    }
    renameSync(temp, target);
  } catch (error) {
    try { unlinkSync(temp); } catch { /* Preserve the original error. */ }
    throw error;
  }
  const size = (archive.length / 1e6).toFixed(1).replace('.', ',');
  console.log(`Готовый ZIP для хостинга (${size} МБ)\n${target}`);
}
