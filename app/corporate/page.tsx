import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import './tour.css';
import { Header } from '@/components/header';
import { Accordion, Breadcrumbs, More, ReviewPreview } from '@/components/shared';
import { ContactCTA } from '@/components/contact-cta';
import { Photo } from '@/components/photo';
import { business } from '@/content/site';
import { corporateReviews } from '@/content/reviews';
import { tour } from '@/content/stories';
import { CaseBody, CaseFacts } from '@/components/case-details';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(pages.corporate);

export default function Corporate() {
  const [event, ...organizer] = tour.title.split(' ');
  return <>
    <StructuredData info={pages.corporate}/>
    <Header/>
    <main id="main">
      <section className="frame subpage direction-page corporate-page">
        <Breadcrumbs current="Для бизнеса" parent="services"/>
        <div className="page-intro">
          <h1>Организация <em>корпоративов</em></h1>
          <p>Где соберем коллег? Проведем корпоратив в Минске или устроим турслет за городом.</p>
        </div>
        <div className="duo offerings">
          <div className="offering-photo"><Photo src={assetPath('/photos/ts22.webp')} fill loading="eager" alt="Участник турслета проходит командную эстафету" sizes="(max-width:700px) 90vw, 42vw"/></div>
          <div>
            <Accordion list={business} firstOpen/>
            <div className="service-links">
              <More href="/services/#corporate">Организация корпоратива под ключ</More>
              <More href="#turslet">Турслет для 19 компаний</More>
              <More href="#brief">Обсудить событие</More>
            </div>
          </div>
        </div>
      </section>
      <article id="turslet" className="frame section tour">
        <p className="eyebrow">Проект KAZA / 2026</p>
        <h2>{event} <em>{organizer.join(' ')}</em></h2>
        <div className="tour-intro">
          <p className="intro-text">{tour.lead}</p>
          <CaseFacts facts={tour.facts} corporate/>
        </div>
        <CaseBody item={tour} corporate/>
      </article>
      <ReviewPreview quote={corporateReviews[0].quotes[0]} section="corporate"/>
      <ContactCTA/>
    </main>
  </>;
}
