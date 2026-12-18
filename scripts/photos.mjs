import { mkdir, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

// The export has no image server. Keep originals for full resolution and social previews.
export async function preparePhotos() {
  const root = join(process.cwd(), 'public', 'photos');
  const output = join(root, 'responsive');
  const widths = {};
  await mkdir(output, { recursive: true });

  for (const file of (await readdir(root)).sort()) {
    if (!file.endsWith('.webp')) continue;
    const source = join(root, file);
    const original = await stat(source);
    const { width } = await sharp(source).metadata();
    const candidates = [360, 640, 768, 1080, 1440].filter(w => w < width * 0.9);
    const variants = await Promise.all(candidates.map(async w => {
      const destination = join(output, w + '-' + file);
      const cached = await stat(destination).catch(() => undefined);
      if (cached?.mtimeMs >= original.mtimeMs && cached.size > 0) return cached.size;
      const result = await sharp(source).resize({width: w, withoutEnlargement: true})
        .webp({quality: 79, effort: 5}).toFile(destination);
      return result.size;
    }));
    widths[file] = [...candidates.filter((_, i) => variants[i] < original.size), width];
  }
  return widths;
}
