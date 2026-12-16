'use client';

import { useEffect, type ReactNode } from 'react';

function revealService(hash: string) {
  const section = document.getElementById(hash.slice(1));
  const details = section?.matches('.service') && section.querySelector('details');
  if (details) details.open = true;
}

export function ServiceIndex({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reveal = () => revealService(window.location.hash);
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);

  return <nav className="service-index" aria-label="Список услуг"
    onClick={event => {
      // Повторный переход по тому же якорю не вызывает hashchange
      const link = event.target instanceof Element && event.target.closest('a');
      if (link && link.hash === window.location.hash) revealService(link.hash);
    }}>
    {children}
  </nav>;
}
