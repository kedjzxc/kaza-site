import { reviews } from '@/content/reviews';
import { Photo } from '@/components/photo';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Accordion, More, Stories } from '@/components/shared';
import { Brief } from '@/components/brief';
import { assetPath } from '@/lib/paths';
import { services, principles, questions, processSteps } from '@/content/site';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/', 'KAZA | Организация свадеб и событий в Минске', 'Выразительные свадьбы, семейные праздники и корпоративные события в Минске. Знакомство с KAZA, портфолио, бесплатная консультация и предварительная смета.');

export default function Home() {
  return <>
    <Header/>
    <main id="main">
      <Hero/>
      <section id="services" className="frame section services">
        <div className="section-heading">
          <h2>Наши <em>услуги</em></h2>
          <p>Создаём события, где важное не обязано быть серьёзным.</p>
        </div>
        <div className="duo">
          <div className="service-photo">
            <Photo src={assetPath('/photos/table.webp')} fill sizes="(max-width: 700px) 90vw, 43vw" alt="Ужин в саду с оранжевыми маками и свечами на столе"/>
          </div>
          <div className="service-list">
            <Accordion list={services} firstOpen/>
            <div className="service-links">
              <More href="/services/">Услуги и стоимость</More>
              <More href="/services/#schedule">Пример расписания свадьбы</More>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="team">
        <div className="frame duo">
          <div className="team-copy">
            <p className="eyebrow">О нас</p>
            <h2>Замечайте <em>главное</em></h2>
            <p className="explain">В мире, где всё требует внимания, мы дарим его смыслу.</p>
            <More href="/about/">Познакомиться с KAZA</More>
          </div>
          <div className="team-photo">
            <Photo src={assetPath('/photos/studio.webp')} alt="Последние штрихи перед церемонией" fill sizes="(max-width: 700px) 100vw, 48vw"/>
            <span className="motto">#напозитиве</span>
          </div>
        </div>
      </section>

      <section id="principles" className="frame section duo principles">
        <h2>У нас так<br/> <em>принято</em></h2>
        <Accordion list={principles} firstOpen/>
      </section>

      <section id="stories" className="frame section stories">
        <div className="section-heading">
          <h2>Портфолио</h2>
          <More href="/projects/">Все истории</More>
        </div>
        <Stories featured/>
      </section>

      <section id="process" className="frame section duo process">
        <div>
          <h2>Как мы<br/> <em>работаем</em></h2>
          <a className="button primary" href="#brief">Обсудить событие</a>
        </div>
        <ol>
          {processSteps.map(([title,text],i) =>
            <li key={title}>
              <span className="step" aria-hidden="true">0{i+1}</span>
              <div><h3>{title}</h3>{text.split('\n\n').map(p=><p key={p}>{p}</p>)}</div>
            </li>
          )}
        </ol>
      </section>

      {reviews.length > 0 && <section id="reviews" className="frame section duo reviews">
        <h2>Отзывы</h2>
        <div>{reviews.map(({ text, author }) => <figure key={author+text}>
          <blockquote>{text}</blockquote><figcaption>{author}</figcaption>
        </figure>)}</div>
      </section>}
      <section className="frame section duo faq">
        <h2>Частые<br/> <em>вопросы</em></h2>
        <Accordion list={questions}/>
      </section>
      <Brief/>
    </main>
  </>;
}
