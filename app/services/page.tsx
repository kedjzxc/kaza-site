import { Header } from '@/components/header';
import { Breadcrumbs, More } from '@/components/shared';
import { Arrow } from '@/components/marks';
import { Photo } from '@/components/photo';
import { Brief } from '@/components/brief';
import { ServiceIndex } from '@/components/service-index';
import { Schedule } from '@/components/schedule';
import { services } from '@/content/services';
import { photoUrl } from '@/content/stories';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/services/', 'Услуги KAZA | Организация мероприятий в Минске',
  'Организация свадеб, семейных праздников и корпоративов в Минске. Координация в день события, консультация для невест и помощь с предложением руки и сердца',
  photoUrl(services[0].photo[0]));

export default function Services() {
  return <>
    <Header/>
    <main id="main">
      <div className="frame subpage services-page">
        <Breadcrumbs current="Услуги"/>
        <div className="page-intro">
          <h1>Услуги <em>KAZA</em></h1>
          <nav aria-label="Направления">
            <More href="/weddings/">Свадьбы <Arrow/></More>
            <More href="/corporate/">Для бизнеса <Arrow/></More>
          </nav>
        </div>
        <div className="service-catalog">
          <ServiceIndex>
            {services.map(({ id, label }, i) =>
              <a key={id} href={'#'+id}>
                <span className="step" aria-hidden="true">0{i+1}</span>
                {label}
                <Arrow/>
              </a>
            )}
            <div className="service-links">
              <More href="#price">Как считаем стоимость</More>
              <More href="#schedule">Расписание свадьбы</More>
            </div>
          </ServiceIndex>
          <div>
            {services.map(({ id, title, photo, focus, intro, summary, tasks, action }, i) =>
              <section key={id} id={id} className="service" aria-labelledby={id+'-title'}>
                <div className="service-photo">
                  <Photo src={assetPath(photoUrl(photo[0]))} alt={photo[1]} fill
                    loading={i===0 ? 'eager' : 'lazy'} sizes="(max-width: 700px) 90vw, 54vw"
                    style={{ objectPosition:'50% '+focus }}/>
                </div>
                <h2 id={id+'-title'}><em aria-hidden="true">0{i+1}</em> {title}</h2>
                <p>{intro}</p>
                <div className="folds">
                  <details>
                    <summary>{summary}<i aria-hidden="true"/></summary>
                    <ul>{tasks.map(task => <li key={task}>{task}</li>)}</ul>
                    <More href="#brief">{action}</More>
                  </details>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
      <section id="price" className="frame section duo price">
        <h2>Стоимость<br/> <em>события</em></h2>
        <div>
          <p className="explain">К первой встрече подготовим примерную смету. Эта встреча бесплатная</p>
          <div className="price-line"><h3>Работа KAZA</h3><p>Сначала уточним, о чем вы уже договорились сами. Затем рассчитаем стоимость нашей работы и перечислим, что в нее входит</p></div>
          <div className="price-line"><h3>Бюджет дня</h3><p>Отдельно посчитаем расходы на площадку и подрядчиков. Если вы выбираете между двумя залами, покажем итоговую сумму по каждому</p></div>
          <div className="service-links">
            <More href="#brief">Обсудить бюджет</More>
            <More href="/#process">Все этапы подготовки</More>
          </div>
        </div>
      </section>
      <Schedule/>
      <Brief/>
    </main>
  </>;
}
