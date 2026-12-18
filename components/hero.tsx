import { Photo } from './photo';
import { Arrow, Underline } from './marks';
import { assetPath } from '@/lib/paths';

const directions = [
  { href: '/weddings/', image: 'cover', alt: 'Ваня целует Соню в щеку', title: 'Про любовь', text: 'Свадьбы, в которых вы остаетесь собой', link: 'Свадьбы' },
  { href: '/corporate/', image: 'ts09', alt: 'Команда болеет за коллег на турслете', title: 'Про команду', text: 'Повод встретиться за пределами рабочего чата', link: 'События для бизнеса' },
];
export function Hero() {
  return <section className="frame hero" id="services">
    <div className="hero-heading">
      <h1>Выразительные свадьбы и <span>события<Underline/></span></h1>
      <p>Создаем события, где важное не обязано быть серьезным</p>
    </div>
    <div className="directions">
      {directions.map(({href,image,alt,title,text,link}) =>
        <a key={href} className="direction" href={assetPath(href)}>
          <div className="direction-photo">
            <Photo src={assetPath('/photos/'+image+'.webp')} fill alt={alt} loading="eager" fetchPriority="high" sizes={image === 'ts09' ? '(max-width: 700px) 80vw, 44vw' : '(max-width: 700px) 42vw, 44vw'}/>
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
