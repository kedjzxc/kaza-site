import { mkdir, readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const sizes = [360, 640, 768, 1080, 1440];

// Exported pages use the original as a fallback. Only advertise responsive
// variants smaller than the source and never overwrite an original photo.
export async function preparePhotos() {
  const root = join(process.cwd(), 'public', 'photos');
  const output = join(root, 'responsive');
  const catalog = join(process.cwd(), 'content', 'photo-frames.json');
  const [config, settings, script, files] = await Promise.all([
    readFile(catalog, 'utf8'), stat(catalog), stat(new URL(import.meta.url)), readdir(root),
  ]);
  const frames = JSON.parse(config);
  const widths = {};
  await mkdir(output, { recursive: true });

  for (const file of files.sort()) {
    if (!file.endsWith('.webp')) continue;
    const source = join(root, file);
    const [original, {width, height}] = await Promise.all([stat(source), sharp(source).metadata()]);
    const candidates = sizes.filter(w => w < width * 0.9);

    async function variants(name, region) {
      const updated = Math.max(original.mtimeMs, script.mtimeMs, region ? settings.mtimeMs : 0);
      const choices = region ? [...candidates, width] : candidates;
      const bytes = await Promise.all(choices.map(async w => {
        const destination = join(output, w + '-' + name);
        const cached = await stat(destination).catch(() => undefined);
        if (cached?.mtimeMs >= updated && cached.size > 0) return cached.size;
        const photo = sharp(source);
        if (region) photo.extract(region);
        const result = await photo.resize({width: w, withoutEnlargement: true})
          .webp({quality: 79, effort: 5}).toFile(destination);
        return result.size;
      }));
      return choices.filter((_, i) => bytes[i] < original.size);
    }

    widths[file] = [...await variants(file), width];
    const frame = frames[file];
    if (!frame) continue;
    // Keep everything visible at the narrowest CSS aspect ratio. Reusing the
    // same vertical object-position preserves the composition on wider screens.
    const visible = Math.round(width / frame.ratio);
    if (visible >= height) continue;
    const top = Math.round((height - visible) * frame.focus / 100);
    const key = 'frame-' + file;
    const selected = await variants(key, {left:0, top, width, height:visible});
    if (selected.length) widths[key] = selected;
  }
  return widths;
}
