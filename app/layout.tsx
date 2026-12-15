import type { Metadata } from 'next';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import './globals.css';
import { Footer } from '@/components/shared';
import { indexing, siteUrl } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : null,
  title: 'KAZA | Свадебное агентство в Минске',
  description: 'Организуем свадьбы в Минске. Посмотрите истории пар, познакомьтесь с командой и обсудите вашу дату.',
  icons: {icon: assetPath('/mark.svg')},
  robots: { index: indexing, follow: indexing },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body id="top">
    <a className="skip" href="#main">К содержанию</a>
    {children}
    <Footer/>
  </body></html>;
}
