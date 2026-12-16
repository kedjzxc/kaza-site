import { Photo } from './photo';
import { Arrow, Underline } from './marks';
import { assetPath } from '@/lib/paths';

const directions = [
  { href: '/weddings/', image: 'cover', alt: 'Ваня целует Соню в щёку', title: 'Про любовь.', text: 'Свадьбы, в которых вы остаётесь собой.', link: 'Свадьбы' },
  { href: '/corporate/', image: 'ts09', alt: 'Команда болеет за коллег на турслёте', title: 'Про команду.', text: 'Объединяем людей не только рабочими чатами.', link: 'События для бизнеса' },
];

export function Hero() {
  return <section className="frame hero" id="services">
    <div className="hero-heading">
      <h1>Выразительные свадьбы и <span>события<Underline/></span></h1>
      <p>Создаём события, где важное не обязано быть серьёзным.</p>
    </div>
    <div className="directions">
      {directions.map(({href,image,alt,title,text,link}) =>
        <a key={href} className="direction" href={assetPath(href)} aria-label={link}>
          <div className="direction-photo">
            <Photo src={assetPath('/photos/'+image+'.webp')} fill alt={alt} loading="eager" fetchPriority="high" sizes="44vw"/>
          </div>
          <div className="direction-copy">
            <h2>{title}</h2>
            <p>{text}</p>
            <span>{href === '/corporate/' ? <>
              <span className="long-label">{link}</span><span className="short-label">Для бизнеса</span>
            </> : link} <Arrow/></span>
          </div>
        </a>
      )}
    </div>
  </section>;
}
