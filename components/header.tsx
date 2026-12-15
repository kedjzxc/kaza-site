'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { nav } from '@/content/site';
import { Logo, Arrow } from './marks';
import { assetPath } from '@/lib/paths';

export function Header({ overlay = false, homeForm = false }: { overlay?: boolean; homeForm?: boolean }) {
  const briefHref = homeForm ? assetPath('/#brief') : '#brief';
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => {
    if (!open) return;
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    function onResize() { if (window.innerWidth > 860) setOpen(false); }
    window.addEventListener('keydown', close);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', close);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return <header className={'mast' + (overlay ? ' mast--overlay' : '') + (open ? ' mast--open' : '')}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <div className="frame nav-in">
      <a href={assetPath('/')} className="brand" aria-label="KAZA, главная" onClick={()=>setOpen(false)}><Logo/></a>
      <button className="burger" aria-controls="main-nav" aria-expanded={open} aria-label={open?'Закрыть меню':'Открыть меню'}
        ref={trigger} onClick={()=>setOpen(!open)}><span/><span/></button>
      <nav id="main-nav" aria-label="Основное меню">
        {nav.map(([title,url]) => <a key={url} onClick={()=>setOpen(false)}
          aria-current={path === url ? 'page' : undefined} href={url === '#brief' ? briefHref : path === '/' && url.startsWith('/#') ? url.slice(1) : assetPath(url)}>{title}</a>)}
      </nav>
      <a href={briefHref} className="button header-cta" onClick={()=>setOpen(false)}>Обсудить свадьбу <Arrow size={19}/></a>
    </div>
    {open && <button className="curtain" aria-label="Свернуть меню" onClick={()=>setOpen(false)} tabIndex={-1}/>}
  </header>;
}
