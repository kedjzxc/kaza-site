import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { shareCards } from '@/content/pages';

export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from(shareCards.keys(), file => ({ file }));
}

const width = 1200;
const height = 630;
const panel = 332;

async function photo(file: string) {
  const png = await sharp(join(process.cwd(), 'public/photos', file + '.webp'))
    .resize(panel, height, { fit: 'cover' }).png().toBuffer();
  return 'data:image/png;base64,' + png.toString('base64');
}

// The centered logo and caption also fit a square link thumbnail.
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const card = shareCards.get(file);
  if (!card) return new Response(null, { status: 404 });

  const [logo, font, left, right] = await Promise.all([
    readFile(join(process.cwd(), 'app/share/agency.png')),
    readFile(join(process.cwd(), 'app/fonts/bebas-neue-cyrillic.otf')),
    photo(card.photos[0]), photo(card.photos[1]),
  ]);
  const layout = new ImageResponse(
    <div style={{ display: 'flex', width, height, background: '#000', color: '#f8f7f3' }}>
      <img src={left} width={panel} height={height} alt=""/>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', width: width - 2 * panel }}>
        <img src={'data:image/png;base64,' + logo.toString('base64')} width={364} height={318} alt="KAZA"/>
        <div style={{ fontFamily: 'Bebas', fontSize: 46, lineHeight: 1, letterSpacing: 2, marginTop: 36, textAlign: 'center' }}>
          {card.caption.toUpperCase()}
        </div>
      </div>
      <img src={right} width={panel} height={height} alt=""/>
    </div>,
    { width, height, fonts: [{ name: 'Bebas', data: font, weight: 700 }] }
  );
  const image = await sharp(await layout.arrayBuffer()).jpeg({ quality: 89, chromaSubsampling: '4:4:4' }).toBuffer();
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/jpeg' } });
}
