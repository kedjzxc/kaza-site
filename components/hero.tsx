'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { slides } from '@/content/site';
import { assetPath } from '@/lib/paths';
import { Arrow, Heart, Underline } from './marks';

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
        {slides.map(({image,alt},i) => <Image src={assetPath(image)} alt={alt} fill key={image} sizes="100vw"
          className={'hero-pic pic-'+i+(current===i?' active':'')} aria-hidden={i!==current}
          loading={i===0?'eager':'lazy'} fetchPriority={i===0?'high':'low'}/>)}
      </div>
      <div className="frame hero-inner">
        <div className="hero-copy">
          <h1 className="eyebrow hero-label"><span aria-hidden="true" className="orange-dot"/>Свадебное агентство в Минске</h1>
          <p className="hero-title"><span>Важное не</span>{' '}<span>обязано быть</span>{' '}
            <span className="accent-word"><em>серьёзным</em><Underline/><Heart/></span>
          </p>
          <a href="#stories" className="button primary">Смотреть свадьбы <Arrow direction="down" size={21}/></a>
        </div>
        <div className="carousel" role="group" aria-label="Фотографии на обложке">
          <span className="counter" aria-live="polite">
            <span className="sr-only">Фото </span>0{current+1}<span className="meter"><i style={{transform:'translateX('+(100*current)+'%)'}}/></span>
            <span className="sr-only"> из </span><span className="total">0{slides.length}</span>
          </span>
          <button type="button" className="round" aria-label="Предыдущее фото" onClick={()=>offset(-1)}><Arrow direction="left"/></button>
          <button type="button" className="round" aria-label="Следующее фото" onClick={()=>offset(1)}><Arrow direction="right"/></button>
        </div>
      </div>
    </section>
  );
}
