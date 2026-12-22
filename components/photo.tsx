'use client';
import { useState, type ComponentPropsWithoutRef } from 'react';
import frames from '@/content/photo-frames.json';

const positions: Record<string, { focus: number }> = frames;
const sizesByFile: Record<string, number[]> = JSON.parse(process.env.KAZA_PHOTO_WIDTHS || '{}');
type Props = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt'> & {
  src: string;
  alt: string;
  fill?: boolean;
  framed?: boolean;
  landscape?: { src: string; sizes: string };
};

function sources(src: string, framed: boolean) {
  const slash = src.lastIndexOf('/') + 1;
  const file = src.slice(slash);
  const key = framed && sizesByFile['frame-' + file] ? 'frame-' + file : file;
  const widths = sizesByFile[key];
  if (!widths || (key === file && widths.length < 2)) return undefined;
  return widths.map((w, index) => {
    const original = index === widths.length - 1 && key === file;
    const url = original ? src : src.slice(0, slash) + 'responsive/' + w + '-' + key;
    return url + ' ' + w + 'w';
  }).join(', ');
}

export function Photo({ fill, src, alt, sizes, landscape, framed = false, loading = 'lazy', style, fetchPriority, ...props }: Props) {
  const [state, setState] = useState<'pending' | 'ready' | 'fallback' | 'failed'>('pending');
  const frame = framed && positions[src.slice(src.lastIndexOf('/') + 1)];
  const srcSet = sizes && state !== 'fallback' ? sources(src, framed) : undefined;
  if (state === 'failed') return <span className="missing-photo">{alt || 'Фото недоступно'}</span>;

  // A cached error may happen before hydration, with no later error event.
  const failed = () => setState(srcSet ? 'fallback' : 'failed');
  const image = <img key={state === 'fallback' ? 'original' : 'responsive'} {...props} className={fill ? 'fill-photo' : undefined} alt={alt}
      style={frame ? {...style, objectPosition:'50% ' + frame.focus + '%'} : style}
      fetchPriority={fetchPriority ?? (loading === 'eager' ? 'high' : undefined)}
      decoding={loading === 'eager' ? 'auto' : 'async'} loading={loading} sizes={srcSet ? sizes : undefined} srcSet={srcSet} src={src}
      ref={img => {
        if (!img?.complete) return;
        if (!img.naturalWidth) failed();
        else if (state === 'pending') setState('ready');
      }}
      onLoad={() => { if (state === 'pending') setState('ready'); }}
      onError={failed}/>;
  return <>
    {state === 'pending' && <span className="skeleton" aria-hidden="true"/>}
    {landscape ? <picture>
      {state !== 'fallback' && <source media="(min-width: 861px)"
        srcSet={sources(landscape.src, false) ?? landscape.src} sizes={landscape.sizes}/>}
      {image}
    </picture> : image}
  </>;
}
