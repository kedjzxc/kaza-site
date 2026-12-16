import type { Metadata } from 'next';
import './globals.css';
import { Footer } from '@/components/shared';
import { indexing, siteUrl } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : null,
  title: 'KAZA | Выразительные свадьбы и события в Минске',
  description: 'Организация свадеб, семейных праздников и корпоративных событий в Минске. Познакомьтесь с командой KAZA и обсудите вашу дату.',
  icons: {icon: assetPath('/kaza.svg')},
  robots: { index: indexing, follow: indexing },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body id="top">
    <a className="skip" href="#main">К содержанию</a>
    {children}
    <Footer/>
  </body></html>;
}
