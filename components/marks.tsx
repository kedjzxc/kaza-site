import { instagram, telegram } from '@/content/site';
import { assetPath } from '@/lib/paths';

export function Logo() {
  return <span className="logo" aria-hidden="true">
    <img alt="" src={assetPath('/kaza.svg')} width={1000} height={1000} decoding="async"/>
  </span>;
}

export function InstagramIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5.6"/>
    <circle cx="12" cy="12" r="4.65"/>
    <circle cx="17.95" cy="6.1" r="1.25" fill="currentColor" stroke="none"/>
  </svg>;
}

export function TelegramIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.83 3.45c.3-1.42-.63-1.85-1.62-1.46L1.56 9.56c-1.35.53-1.34 1.28-.24 1.62l5.08 1.59L18.14 5.4c.55-.34.98-.15.58.2l-9.53 8.6-.37 5.17c.53 0 .76-.23 1.06-.51l2.51-2.44 5.21 3.85c.96.54 1.65.26 1.89-.89z"/>
  </svg>;
}

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? 'social compact' : 'social'}>
    <a href={instagram} aria-label="KAZA в Instagram" target="_blank" rel="noopener noreferrer">
      <InstagramIcon/>
      {!compact && 'Instagram'}
    </a>
    <a href={telegram} aria-label="Написать KAZA в Telegram" target="_blank" rel="noopener noreferrer">
      <TelegramIcon/>
      {!compact && 'Telegram'}
    </a>
  </div>;
}

export function Arrow() {
  return <svg className="arrow" width="26" height="18" viewBox="0 0 26 18" fill="none" aria-hidden="true">
    <path d="M1 9h23m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="1.65"/>
  </svg>;
}
export function Underline() {
  return <svg className="ink" viewBox="0 0 454 31" fill="currentColor" preserveAspectRatio="none" aria-hidden="true">
    <path d="M1 22Q100 0 277 2Q392 1 445 10Q452 11 453 14Q448 13 423 12Q438 14 432 15Q232 3 23 30Q11 31 16 27L4 28Q-2 28 1 22Z"/>
  </svg>;
}
