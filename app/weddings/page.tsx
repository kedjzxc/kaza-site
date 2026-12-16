import { Header } from '@/components/header';
import { Accordion, Breadcrumbs, More, Reviews, Stories } from '@/components/shared';
import { Brief } from '@/components/brief';
import { Photo } from '@/components/photo';
import { weddings } from '@/content/site';
import { weddingReviews } from '@/content/reviews';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/weddings/', 'Организация и координация свадеб в Минске | KAZA', 'Организация свадьбы, координация свадебного дня, консультации и предложения руки и сердца. Свадьбы наших пар и отзывы.');

export default function Weddings() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage direction-page">
        <Breadcrumbs current="Свадьбы"/>
        <div className="page-intro">
          <h1>Свадьбы <em>в Минске</em></h1>
          <p>Начнём с того, что для вас важно в этот день. Можно доверить нам всю подготовку или только день свадьбы.</p>
        </div>
        <div className="duo offerings">
          <div className="offering-photo"><Photo src={assetPath('/photos/garden.webp')} loading="eager" fill alt="Лида и Макс в саду в день свадьбы" sizes="(max-width:700px) 90vw, 42vw"/></div>
          <div>
            <Accordion list={weddings} firstOpen/>
            <div className="service-links">
              <More href="/services/#price">Как считаем стоимость</More>
              <More href="/services/#schedule">Расписание свадьбы</More>
            </div>
          </div>
        </div>
      </section>
      <section className="frame section stories">
        <div className="section-heading"><h2>Истории <em>пар</em></h2></div>
        <Stories weddingsOnly/>
      </section>
      <Reviews items={weddingReviews}/>
      <Brief/>
    </main>
  </>;
}
