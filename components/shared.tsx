import { Photo } from './photo';
import type { ReactNode } from 'react';
import { Logo, SocialLinks } from './marks';
import { stories } from '@/content/stories';
import { details, phone } from '@/content/site';
import { assetPath } from '@/lib/paths';

export function More({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return <a className="more" href={external ? href : assetPath(href)} {...(external ? {target:'_blank', rel:'noopener noreferrer'} : {})}>{children}</a>;
}

export function Stories({ featured = false }: { featured?: boolean }) {
  const projects = featured ? stories.slice(0, 2) : stories;
  return <div className={featured ? "album featured" : "album"}>
    {projects.map((s, i) =>
      <article className="project" key={s.slug}>
        <a className="project-photo" href={assetPath('/projects/'+s.slug+'/')} aria-label={'Свадьба: '+s.names}>
          <Photo src={assetPath(s.image)} fill alt={s.alt} sizes="(max-width: 700px) 90vw, 45vw" />
        </a>
        <div className="photo-caption">
          <p className="eyebrow">{String(i+1).padStart(2,'0')} / {s.theme}</p>
          <h3>{s.names}</h3>
          <p className="project-intro">{s.intro}</p>
          <More href={'/projects/'+s.slug+'/'}>Читать историю</More>
        </div>
      </article>
    )}
  </div>;
}

export function Breadcrumbs({current, parent=false}: {current:string;parent?:boolean}) {
  return <nav className="crumbs" aria-label="Навигационная цепочка">
    <a href={assetPath('/')}>Главная</a>
    {parent && <><span>/</span><a href={assetPath('/projects/')}>Портфолио</a></>}
    <span>/</span><span aria-current="page">{current}</span>
  </nav>;
}

export function Accordion({list,firstOpen=false}:{list: ReadonlyArray<readonly [string,string]>;firstOpen?:boolean}) {
  return <div className="folds">{list.map(([title,text],i) =>
    <details key={title} open={firstOpen && i===0 ? true : undefined}>
      <summary>{firstOpen && <span className="step">0{i+1}</span>}<span>{title}</span><i aria-hidden="true"/></summary>
      <p>{text}</p>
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
        <span>В прототипе использованы демонстрационные фотографии</span>
        <a href={assetPath('/offer/')}>Оферта</a>
        <a href={assetPath('/privacy/')}>Политика обработки данных</a>
        <a href="#top" className="back-top" aria-label="К началу страницы">Наверх</a>
      </div>
    </div>
  </footer>;
}
