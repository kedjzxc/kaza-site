import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { weddingReviews } from '@/content/reviews';
import { Photo } from '@/components/photo';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Accordion, LinkedText, More, PortfolioInstagram, Stories, ReviewPreview } from '@/components/shared';
import { ContactCTA } from '@/components/contact-cta';
import { assetPath } from '@/lib/paths';
import { principles, questions, processSteps } from '@/content/site';
import { pageMeta, productionSite } from '@/lib/meta';

export const metadata = {
  ...pageMeta(pages.home),
  verification: productionSite ? {
    google: 'T0cWqQdohmz0Bs_91iodsJpG-NGAQOWY-716NXU0LMk',
    yandex: '77fd48a4ccd2b571',
  } : undefined,
};

export default function Home() {
  return <>
    <StructuredData info={pages.home}/>
    <Header/>
    <main id="main">
      <Hero/>
      <section id="about" className="team">
        <div className="frame duo">
          <div className="team-copy">
            <p className="eyebrow">О нас</p>
            <h2>Замечайте <em>главное</em></h2>
            <p className="explain">В мире, где всё требует внимания, мы дарим его смыслу.</p>
            <More href="/about/">Познакомиться с KAZA</More>
          </div>
          <div className="team-photo">
            <Photo src={assetPath('/photos/team-kaza.webp')} alt="Молодожёны и команда KAZA под белыми драпировками" fill framed sizes="(max-width: 700px) 90vw, 44vw"/>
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
          <More href="/projects/">Избранные проекты</More>
        </div>
        <Stories featured/>
        <PortfolioInstagram heading="h3"/>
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
              <div>
                <h3>{title}</h3>
                {(typeof text === 'string' ? text.split('\n\n') : [text]).map((p,j)=>
                  <p key={j}><LinkedText copy={p}/></p>
                )}
              </div>
            </li>
          )}
        </ol>
      </section>

      <ReviewPreview quote={weddingReviews[0].quotes[0]}/>
      <section className="frame section duo faq">
        <h2>Частые<br/> <em>вопросы</em></h2>
        <Accordion list={questions}/>
      </section>
      <ContactCTA/>
    </main>
  </>;
}
