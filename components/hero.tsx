'use client';

import { useRef, useState } from 'react';
import { Photo } from './photo';
import { slides } from '@/content/site';
import { assetPath } from '@/lib/paths';
import { Underline } from './marks';

export function Hero() {
  const [current, setCurrent] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const offset = (step:number) => setCurrent(i => (i + step + slides.length) % slides.length);
  return (
    <section className="hero" aria-label="Свадебное агентство KAZA"
      onTouchStart={e => { const p=e.touches[0]; touch.current={x:p.clientX,y:p.clientY}; }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const p=e.changedTouches[0];
        const dx = p.clientX - touch.current.x;
        if (Math.abs(dx) > 65 && Math.abs(dx)>Math.abs(p.clientY-touch.current.y)*1.6) offset(dx<0?1:-1);
        touch.current=null;
      }}>
      <div className="hero-images">
        {slides.map(({image,alt},i) => <div key={image}
          className={'hero-pic pic-'+i+(current===i?' active':'')} aria-hidden={i!==current}>
          <Photo src={assetPath(image)} alt={alt} fill sizes="100vw"
            loading={i===0?'eager':'lazy'} fetchPriority={i===0?'high':'low'}/>
        </div>)}
      </div>
      <div className="frame hero-inner">
        <div className="hero-copy">
          <h1 className="eyebrow hero-label">Свадебное агентство в Минске</h1>
          <p className="hero-title"><span>Важное не</span>{' '}<span>обязано быть</span>{' '}
            <span className="accent-word"><em>серьёзным</em><Underline/></span>
          </p>
          <a href="#stories" className="button primary">Смотреть свадьбы</a>
        </div>
        <div className="carousel" role="group" aria-label="Фотографии на обложке">
          <button type="button" className="previous" aria-label="Предыдущее фото" onClick={()=>offset(-1)}>Назад</button>
          <span className="counter" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Фото </span><b>{String(current+1).padStart(2,'0')}</b>
            <span aria-hidden="true"> / </span><span className="sr-only"> из </span>{String(slides.length).padStart(2,'0')}
          </span>
          <button type="button" className="next" aria-label="Следующее фото" onClick={()=>offset(1)}>Далее</button>
        </div>
      </div>
    </section>
  );
}
