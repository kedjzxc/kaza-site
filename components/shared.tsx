import { Photo } from './photo';
import type { ReactNode } from 'react';
import type { Copy } from '@/content/copy';
import { Arrow, InstagramIcon, Logo, SocialLinks } from './marks';
import { photoUrl, projects, stories, tour } from '@/content/stories';
import type { Review } from '@/content/reviews';
import { Moments } from './moments';
import { Slider } from './slider';
import { details, instagram, phone, phoneLabel, sections } from '@/content/site';
import { assetPath } from '@/lib/paths';

export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="text-link" href={assetPath(href)}>{children}</a>;
}

export function LinkedText({ copy }: { copy: Copy }) {
  if (typeof copy === 'string') return copy;
  return <>{copy.before}<InlineLink href={copy.href}>{copy.label}</InlineLink>{copy.after}</>;
}

export function More({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return <a className="more" href={external ? href : assetPath(href)} {...(external ? {target:'_blank', rel:'noopener noreferrer'} : {})}>{children}</a>;
}

export function Stories({ featured=false, weddingsOnly=false }: {featured?:boolean; weddingsOnly?:boolean}) {
  const Title = featured || weddingsOnly ? 'h3' : 'h2';
  const links = projects.slice(0, weddingsOnly ? stories.length : projects.length).map(s =>
    <a key={s.href} className="project" href={assetPath(s.href)}>
      <div className="project-photo">
        <Photo src={assetPath(photoUrl(s.cover[0]))} fill framed={s.href !== tour.href} alt={s.cover[1]} style={{objectPosition:'50% '+s.focus}}
          sizes={s.href === tour.href
            ? (featured ? '(max-width: 700px) 129vw, 67vw' : '(max-width: 700px) 129vw, 90vw')
            : '(max-width: 700px) 90vw, 45vw'}
          loading={!featured && !weddingsOnly && s === projects[0] ? 'eager' : 'lazy'}/>
      </div>
      <div className="photo-caption">
        <p className="eyebrow">{s.theme}</p>
        <Title>{s.title} <Arrow/></Title>
        {featured && <p className="project-intro">{s.intro}</p>}
      </div>
    </a>
  );
  return featured ? <Slider label="Проекты KAZA">{links}</Slider> : <div className="album">{links}</div>;
}

export function PortfolioInstagram({ heading: Heading = 'h2' }: { heading?: 'h2' | 'h3' }) {
  return <>
    <Moments heading={Heading}/>
    <div className="portfolio-instagram">
      <Heading>Больше наших проектов <em>в Instagram</em></Heading>
      <a className="button" href={instagram} target="_blank" rel="noopener noreferrer"
        aria-label="Открыть профиль KAZA в Instagram">
        <InstagramIcon/> Открыть профиль <Arrow/>
      </a>
    </div>
  </>;
}

export function ReviewQuote({ text }: { text: string }) {
  return <blockquote>«{text}»{!/[.!?…]$/.test(text) && '.'}</blockquote>;
}

export function ReviewPreview({ quote, section = '' }: { quote: Review; section?: 'weddings' | 'corporate' | '' }) {
  const title = section === 'weddings' ? 'Отзывы о свадьбах' : section === 'corporate' ? 'Отзывы о турслёте' : 'Все отзывы';
  return <section id="reviews" className="frame section duo reviews">
    <h2>Отзывы</h2>
    <div>
      <figure>
        <ReviewQuote text={quote.text}/>
        <figcaption>{quote.author}</figcaption>
      </figure>
      <More href={'/reviews/' + (section ? '#' + section : '')}>{title} <Arrow/></More>
    </div>
  </section>;
}

export function Breadcrumbs({current, parent}: {current:string;parent?:keyof typeof sections}) {
  return <nav className="crumbs" aria-label="Навигационная цепочка">
    <a href={assetPath('/')}>Главная</a>
    {parent && <><span>/</span><a href={assetPath(sections[parent][1])}>{sections[parent][0]}</a></>}
    <span>/</span><span aria-current="page">{current}</span>
  </nav>;
}

export function Accordion({list,firstOpen=false}:{list: ReadonlyArray<readonly [string,Copy] | readonly [string,Copy,string,string]>;firstOpen?:boolean}) {
  return <div className="folds">{list.map(([title,text,href,label],i) =>
    <details key={title} open={firstOpen && i===0 ? true : undefined}>
      <summary>{firstOpen && <span className="step">0{i+1}</span>}<span>{title}</span><i aria-hidden="true"/></summary>
      <p><LinkedText copy={text}/>{href && <More href={href}>{label}<span className="sr-only"> на странице услуг</span></More>}</p>
    </details>
  )}</div>;
}

export function Footer() {
  return <footer className="footer" id="contacts">
    <div className="frame">
      <div className="footer-main">
        <a href={assetPath('/')} className="footer-logo" aria-label="KAZA, на главную"><Logo/></a>
        <div className="footer-contact">
          <a href={'tel:'+phone}>Тел. {phoneLabel}</a>
          <SocialLinks/>
        </div>
        <address>
          <p>{details.owner}</p>
          <p>УНП {details.unp}</p>
        </address>
        <div className="bank">
          <p>Р/с <span>{details.account}</span></p>
          <p>в {details.bank}</p>
          <p>БИК {details.bic}</p>
        </div>
      </div>
      <div className="footer-sub">
        <span>© KAZA Event Agency</span>
        <a href={assetPath('/weddings/')}>Свадьбы</a>
        <a href={assetPath('/corporate/')}>Для бизнеса</a>
        <a href={assetPath('/services/#price')}>Стоимость</a>
        <a href={assetPath('/offer/')}>Оферта</a>
        <a href={assetPath('/privacy/')}>Политика обработки данных</a>
        <a href="#top" className="back-top">Наверх</a>
      </div>
    </div>
  </footer>;
}
