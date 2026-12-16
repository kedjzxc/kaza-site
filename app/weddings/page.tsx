import { Header } from '@/components/header';
import { Accordion, Breadcrumbs, More, ReviewPreview, Stories } from '@/components/shared';
import { Brief } from '@/components/brief';
import { Photo } from '@/components/photo';
import { weddings } from '@/content/site';
import { weddingReviews } from '@/content/reviews';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/weddings/', 'Организация и координация свадеб в Минске | KAZA', 'Поможем подготовить свадьбу в Минске или возьмем на себя координацию в день торжества. Истории пар и их отзывы');

export default function Weddings() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage direction-page">
        <Breadcrumbs current="Свадьбы" parent="services"/>
        <div className="page-intro">
          <h1>Свадьбы <em>в Минске</em></h1>
          <p>Только выбрали дату? Начнем с плана и сметы. Если вы уже все подготовили, поможем провести сам день свадьбы</p>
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
      <ReviewPreview quote={weddingReviews[2].quotes[0]} section="weddings"/>
      <Brief/>
    </main>
  </>;
}
