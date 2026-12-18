'use client';
import { useState, type ComponentPropsWithoutRef } from 'react';

const sizesByFile: Record<string, number[]> = JSON.parse(process.env.KAZA_PHOTO_WIDTHS || '{}');
type Props = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt'> & {
  src: string;
  alt: string;
  fill?: boolean;
};

function sources(src: string) {
  const slash = src.lastIndexOf('/') + 1;
  const file = src.slice(slash);
  const widths = sizesByFile[file];
  if (!widths || widths.length < 2) return undefined;
  return widths.map((w, index) => {
    const url = index === widths.length - 1 ? src : src.slice(0, slash) + 'responsive/' + w + '-' + file;
    return url + ' ' + w + 'w';
  }).join(', ');
}

export function Photo({ fill, src, alt, sizes, loading = 'lazy', ...props }: Props) {
  const [state, setState] = useState<'pending' | 'ready' | 'fallback' | 'failed'>('pending');
  const srcSet = sizes && state !== 'fallback' ? sources(src) : undefined;
  if (state === 'failed') return <span className="missing-photo">{alt || 'Фото недоступно'}</span>;

  return <>
    {state === 'pending' && <span className="skeleton" aria-hidden="true"/>}
    <img {...props} className={fill ? 'fill-photo' : undefined} alt={alt}
      decoding={loading === 'eager' ? 'auto' : 'async'} loading={loading} sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={src}
      ref={img => { if (img?.complete && img.naturalWidth && state === 'pending') setState('ready'); }}
      onLoad={() => { if (state === 'pending') setState('ready'); }}
      onError={() => setState(srcSet ? 'fallback' : 'failed')}/>
  </>;
}
