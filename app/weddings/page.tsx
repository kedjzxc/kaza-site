import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Header } from '@/components/header';
import { Accordion, Breadcrumbs, More, ReviewPreview, Stories } from '@/components/shared';
import { ContactCTA } from '@/components/contact-cta';
import { Photo } from '@/components/photo';
import { weddings } from '@/content/site';
import { weddingReviews } from '@/content/reviews';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(pages.weddings);

export default function Weddings() {
  return <>
    <StructuredData info={pages.weddings}/>
    <Header/>
    <main id="main">
      <section className="frame subpage direction-page">
        <Breadcrumbs current="Свадьбы" parent="services"/>
        <div className="page-intro">
          <h1>Организация свадьбы <em>в&nbsp;Минске</em></h1>
          <p>Начнём с плана и сметы. Если вы уже всё подготовили, возьмём на себя проведение свадьбы.</p>
        </div>
        <div className="duo offerings">
          <div className="offering-photo"><Photo src={assetPath('/photos/garden.webp')} loading="eager" fill alt="Лида и Максим в саду в день свадьбы" sizes="(max-width:700px) 90vw, 42vw"/></div>
          <div>
            <Accordion list={weddings} firstOpen/>
            <div className="service-links">
              <More href="/services/#price">Как рассчитываем бюджет свадьбы</More>
              <More href="/services/#schedule">Пример расписания свадьбы</More>
            </div>
          </div>
        </div>
      </section>
      <section className="frame section stories">
        <div className="section-heading"><h2>Истории <em>пар</em></h2></div>
        <Stories weddingsOnly/>
      </section>
      <ReviewPreview quote={weddingReviews[2].quotes[0]} section="weddings"/>
      <ContactCTA/>
    </main>
  </>;
}
