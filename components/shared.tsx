import { Photo } from './photo';
import type { ReactNode } from 'react';
import { Arrow, Logo, SocialLinks } from './marks';
import { photoUrl, stories, tour } from '@/content/stories';
import type { Review } from '@/content/reviews';
import { Slider } from './slider';
import { details, phone, sections } from '@/content/site';
import { assetPath } from '@/lib/paths';

export function More({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return <a className="more" href={external ? href : assetPath(href)} {...(external ? {target:'_blank', rel:'noopener noreferrer'} : {})}>{children}</a>;
}

const projects = [
  ...stories.map(s=>({ ...s, title:s.names, href:'/projects/'+s.slug+'/' })),
  { ...tour, focus:'50%' },
];
export function Stories({ featured=false, weddingsOnly=false }: {featured?:boolean; weddingsOnly?:boolean}) {
  const links = projects.slice(0, weddingsOnly ? stories.length : projects.length).map(s =>
    <a key={s.href} className="project" href={assetPath(s.href)}>
      <div className="project-photo">
        <Photo src={assetPath(photoUrl(s.cover[0]))} fill alt={s.cover[1]} style={{objectPosition:'50% '+s.focus}} sizes={s.href === tour.href && !featured ? '90vw' : '(max-width: 700px) 90vw, 45vw'}
            loading={!featured && !weddingsOnly && s === projects[0] ? 'eager' : 'lazy'}/>
      </div>
      <div className="photo-caption">
        <p className="eyebrow">{s.theme}</p>
        <h3>{s.title} <Arrow/></h3>
        {featured && <p className="project-intro">{s.intro}</p>}
      </div>
    </a>
  );
  return featured ? <Slider label="Проекты KAZA">{links}</Slider> : <div className="album">{links}</div>;
}

export function ReviewPreview({ quote, section = '' }: { quote: Review; section?: 'weddings' | 'corporate' | '' }) {
  const title = section === 'weddings' ? 'Отзывы о свадьбах' : section === 'corporate' ? 'Отзывы о турслете' : 'Все отзывы';
  return <section id="reviews" className="frame section duo reviews">
    <h2>Отзывы</h2>
    <div>
      <figure>
        <blockquote>«{quote.text}»</blockquote>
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

export function Accordion({list,firstOpen=false}:{list: ReadonlyArray<readonly [string,string,string?]>;firstOpen?:boolean}) {
  return <div className="folds">{list.map(([title,text,href],i) =>
    <details key={title} open={firstOpen && i===0 ? true : undefined}>
      <summary>{firstOpen && <span className="step">0{i+1}</span>}<span>{title}</span><i aria-hidden="true"/></summary>
      <p>{text}{href && <More href={href}>Что входит в услугу<span className="sr-only"> «{title}»</span></More>}</p>
    </details>
  )}</div>;
}

export function Footer() {
  return <footer className="footer" id="contacts">
    <div className="frame">
      <div className="footer-main">
        <a href={assetPath('/')} className="footer-logo" aria-label="KAZA, на главную"><Logo/></a>
        <div className="footer-contact">
          <a href={'tel:'+phone}>Тел. {phone}</a>
          <SocialLinks/>
        </div>
        <address>
          <p>{details.owner}</p>
          <p>{details.address}</p>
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
