import { Photo } from './photo';
import { Arrow, Underline } from './marks';
import { assetPath } from '@/lib/paths';

const directions = [
  { href: '/weddings/', image: 'cover', alt: 'Ваня целует Софу в щёку', title: 'Про любовь', text: 'Свадьба под ключ или помощь координатора', link: 'Свадьбы' },
  { href: '/corporate/', image: 'ts09', alt: 'Команда болеет за коллег на турслёте', title: 'Про команду', text: 'Корпоратив в Минске или выезд с ночёвкой', link: 'События для бизнеса' },
];

export function Hero() {
  return <>
    <section className="hero">
      <div className="hero-photo">
        <Photo src={assetPath('/photos/hero-0377.webp')} fill framed alt="Лида и Максим на свадьбе в саду среди белых драпировок"
          loading="eager" sizes="(max-width: 700px) 100vw, 74vw"
          landscape={{ src: assetPath('/photos/hero-4151.webp'), sizes: '(min-width: 1806px) 1180px, (max-width: 1180px) 780px, 65vw' }}/>
      </div>
      <div className="frame hero-heading">
        <h1>Выразительные<br/> свадьбы и <span>события<Underline/></span></h1>
        <p className="hero-lead"><strong>KAZA event</strong> – агентство событий, где важное не обязано быть серьёзным.</p>
        <p>Смелые идеи, настоящие эмоции и ваши смыслы. Всё продумано настолько, чтобы вы могли позволить себе спонтанность.</p>
        <div className="hero-actions">
          <a className="button primary" href="#brief">Обсудить событие <Arrow/></a>
          <a className="button" href={assetPath('/projects/')}>Наши проекты <Arrow/></a>
        </div>
      </div>
    </section>
    <div className="frame directions" id="services">
      {directions.map(({href,image,alt,title,text,link}, i) =>
        <a key={href} className="direction" href={assetPath(href)}>
          <div className="direction-photo">
            <Photo src={assetPath('/photos/'+image+'.webp')} fill framed alt={alt}
              sizes="(max-width: 700px) 90vw, (min-width: 1806px) 970px, 54vw"/>
          </div>
          <div className="direction-copy">
            <p className="eyebrow"><span aria-hidden="true">0{i+1} / </span>{link}</p>
            <h2>{title}</h2>
            <p>{text}</p>
            <span>Смотреть направление <Arrow/></span>
          </div>
        </a>
      )}
    </div>
  </>;
}
