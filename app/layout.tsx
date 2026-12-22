import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Footer } from '@/components/shared';
import { indexing, productionSite, siteUrl } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

const display = localFont({
  src: './fonts/bebas-neue-cyrillic.woff2', weight: '700', display: 'swap',
  variable: '--bebas', adjustFontFallback: false,
});
const text = localFont({
  src: './fonts/inter-regular.woff2', weight: '400', display: 'swap',
  variable: '--inter', adjustFontFallback: 'Arial',
});

// Internal links load full documents, so init already counts each pageview.
const counterId = 115278472;
const metrika = `
(function (m, e, r, id) {
  if (m.location.origin !== '${siteUrl}') return;
  for (var j = 0; j < e.scripts.length; j++) {
    if (e.scripts[j].src === r) return;
  }
  m.ym = m.ym || function () { (m.ym.a = m.ym.a || []).push(arguments); };
  m.ym.l = Date.now();
  var script = e.createElement('script');
  script.async = true;
  script.src = r;
  e.head.appendChild(script);
  m.ym(id, 'init', {
    ssr: true, webvisor: true, clickmap: true, ecommerce: 'dataLayer',
    referrer: e.referrer, url: m.location.href, accurateTrackBounce: true, trackLinks: true
  });
})(window, document, 'https://mc.yandex.ru/metrika/tag.js?id=${counterId}', ${counterId});`;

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
      {productionSite && <script id="kaza-metrika" dangerouslySetInnerHTML={{ __html: metrika }}/>}
    </head>
    <body id="top">
      <a className="skip" href="#main">К содержанию</a>
      {children}
      <Footer/>
      {productionSite && <noscript><div>
        <img src={`https://mc.yandex.ru/watch/${counterId}`} alt="" width="1" height="1" style={{position:'absolute', left:'-9999px'}}/>
      </div></noscript>}
    </body>
  </html>;
}
