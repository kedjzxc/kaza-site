'use client';
import { Children, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Arrow } from './marks';

export function Slider({ label, children }: { label: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const [current, setCurrent] = useState(0);
  const start = useRef<{x: number; y: number} | null>(null);
  const slider = useRef<HTMLDivElement>(null);
  const focusNext = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (!focusNext.current) return;
    slider.current?.querySelector<HTMLElement>('.slide:not([hidden]) ' + focusNext.current)?.focus({preventScroll:true});
    focusNext.current = null;
  }, [current]);
  const move = (step: number) => setCurrent(i => (i + step + slides.length) % slides.length);
  const pad = (n: number) => String(n).padStart(2, '0');

  return <div ref={slider} className="slider" role="group" aria-label={label}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const target = e.target as HTMLElement;
        if (target.closest('.slide')) focusNext.current = target.closest('a') ? 'a' : 'button';
        move(e.key === 'ArrowLeft' ? -1 : 1);
      }
    }}
    onTouchStart={e => {
      const touch = e.touches[0];
      start.current = { x: touch.clientX, y: touch.clientY };
    }}
    onTouchCancel={() => { start.current = null; }}
    onTouchEnd={e => {
      if (!start.current) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.current.x;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(touch.clientY - start.current.y) * 1.6) move(dx < 0 ? 1 : -1);
      start.current = null;
    }}>
    {slides.map((slide,i) => <div className="slide" key={i} hidden={i !== current}>{slide}</div>)}
    {slides.length > 1 && <div className="carousel">
      <button type="button" className="previous" aria-label="Назад" onClick={()=>move(-1)}><Arrow/></button>
      <span className="counter" aria-live="polite" aria-atomic="true">
        <b>{pad(current + 1)}</b><span className="track" aria-hidden="true"><i style={{width: ((current + 1) * 100 / slides.length) + '%'}}/></span>
        <span className="sr-only"> из </span>{pad(slides.length)}
      </span>
      <button type="button" className="next" aria-label="Далее" onClick={()=>move(1)}><Arrow/></button>
    </div>}
  </div>;
}
