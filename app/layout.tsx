import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Footer } from '@/components/shared';
import { indexing, siteUrl } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

const display = localFont({
  src: './fonts/bebas-neue-cyrillic.woff2', weight: '700', display: 'swap',
  variable: '--bebas', adjustFontFallback: false,
});
const text = localFont({
  src: './fonts/inter-regular.woff2', weight: '400', display: 'swap',
  variable: '--inter', adjustFontFallback: 'Arial',
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : null,
  title: 'KAZA | Выразительные свадьбы и события в Минске',
  description: 'Организация свадеб и корпоративных событий в Минске. Познакомьтесь с командой KAZA и обсудите вашу дату',
  icons: {
    icon: [
      { url: assetPath('/favicon.ico'), type: 'image/x-icon', sizes: '16x16 32x32 48x48' },
      { url: assetPath('/favicon.svg'), type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: { url: assetPath('/apple-touch-icon.png'), type: 'image/png', sizes: '180x180' },
  },
  robots: indexing ? undefined : { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru" className={display.variable + ' ' + text.variable}>
    <head>
      {indexing && <link rel="describedby" type="text/plain" title="О KAZA" href={assetPath('/llms.txt')}/>}
    </head>
    <body id="top">
      <a className="skip" href="#main">К содержанию</a>
      {children}
      <Footer/>
    </body>
  </html>;
}
