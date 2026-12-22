'use client';

import { useEffect, useRef } from 'react';
import { assetPath } from '@/lib/paths';
import { Arrow } from './marks';

export function Moments({ heading: Heading }: { heading: 'h2' | 'h3' }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current!;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      import('@/lib/moments').then(({ startMoments }) => {
        if (!cancelled) dispose = startMoments(root);
      });
    }, { rootMargin: '450px 0px' });
    near.observe(root);
    return () => {
      cancelled = true;
      near.disconnect();
      dispose?.();
    };
  }, []);

  return <section ref={section} className="moments" data-path={assetPath('/photos/moments/')}
    aria-labelledby="moments-title" aria-roledescription="Карусель">
    <div className="moments-header">
      <Heading id="moments-title">Любимые люди <em>в любимых кадрах</em></Heading>
      <div className="moments-controls">
        <button type="button" className="previous" aria-label="Предыдущий кадр"><Arrow/></button>
        <button type="button" className="motion" aria-label="Приостановить прокрутку">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path className="pause" d="M5 3h3v14H5zM12 3h3v14h-3z"/>
            <path className="play" d="M5 2l12 8-12 8z"/>
          </svg>
        </button>
        <button type="button" className="next" aria-label="Следующий кадр"><Arrow/></button>
      </div>
    </div>
    <div className="moments-window" tabIndex={0} role="group" aria-label="Фотографии свадеб и турслёта">
      <div className="moments-track"/>
    </div>
    <span className="sr-only" aria-live="polite"/>
  </section>;
}
