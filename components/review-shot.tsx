'use client';
import { useRef, useState } from 'react';
import { Photo } from './photo';

export function ReviewShot({src, alt, height, first}: {src: string; alt: string; height: number; first: boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom,setZoom] = useState(false);
  return <div className="review-shot">
    <button className="open-shot" type="button" aria-haspopup="dialog"
      aria-label={'Увеличить скриншот. '+alt} onClick={() => dialog.current?.showModal()}>
      <Photo src={src} width={591} height={height} alt={alt} loading={first ? 'eager' : 'lazy'}/>
      <span aria-hidden="true">Увеличить
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5"/>
        </svg>
      </span>
    </button>
    <dialog ref={dialog} aria-label={alt} onClose={()=>setZoom(false)} onClick={e=>{
      if(e.target === e.currentTarget) e.currentTarget.close();
    }} onKeyDown={e=>e.stopPropagation()} onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()}>
      <button className="close-shot" type="button" onClick={()=>dialog.current?.close()}>Закрыть <span aria-hidden="true">×</span></button>
      <div className="shot-full">
        <button type="button" aria-pressed={zoom} aria-label="Увеличить текст сообщения" onClick={()=>setZoom(v=>!v)}>
          <Photo src={src} alt={alt} width={591} height={height}/>
        </button>
      </div>
    </dialog>
  </div>;
}
