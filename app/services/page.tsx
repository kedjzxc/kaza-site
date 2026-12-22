import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import './services.css';
import { Header } from '@/components/header';
import { Breadcrumbs, InlineLink, LinkedText, More } from '@/components/shared';
import { Arrow } from '@/components/marks';
import { Photo } from '@/components/photo';
import { ContactCTA } from '@/components/contact-cta';
import { ServiceIndex } from '@/components/service-index';
import { Schedule } from '@/components/schedule';
import { phone } from '@/content/site';
import { services } from '@/content/services';
import { photoUrl } from '@/content/stories';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(pages.services);

export default function Services() {
  return <>
    <StructuredData info={pages.services}/>
    <Header/>
    <main id="main">
      <div className="frame subpage services-page">
        <Breadcrumbs current="Услуги"/>
        <div className="page-intro">
          <h1>Организация <em>мероприятий</em></h1>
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
            {services.map(({ id, title, photo, intro, formats, summary, tasks, action }, i) =>
              <section key={id} id={id} className="service" aria-labelledby={id+'-title'}>
                <div className="service-photo">
                  <Photo src={assetPath(photoUrl(photo[0]))} alt={photo[1]} fill framed
                    loading={i===0 ? 'eager' : 'lazy'} sizes="(max-width: 700px) 90vw, (max-width:1120px) 55vw, (min-width:1806px) 948px, 53vw"/>
                </div>
                <h2 id={id+'-title'}><em aria-hidden="true">0{i+1}</em> {title}</h2>
                <p><LinkedText copy={intro}/></p>
                {formats && <>
                  <dl className="coordination-formats">
                    {formats.map(([name, description]) =>
                      <div key={name}><dt>{name}</dt><dd>{description}</dd></div>
                    )}
                  </dl>
                  <p>Подробности и подходящий формат обсудим <a className="text-link" href={'tel:' + phone}>по телефону</a>.</p>
                </>}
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
        <h2>Стоимость<br/> <em>мероприятия</em></h2>
        <div>
          <p className="explain">Назовите примерную дату и число гостей. На первой встрече бесплатно разберём смету по вашему запросу.</p>
          <div className="price-line"><h3>Работа KAZA</h3><p>Стоимость организации мероприятия зависит от того, что вы хотите нам поручить. Рассчитаем гонорар за подготовку под ключ или только за <InlineLink href="#coordination">координацию в день праздника</InlineLink>.</p></div>
          <div className="price-line"><h3>Бюджет дня</h3><p>Заранее учитываем все расходы, даже неочевидные и непредвиденные. Чтобы в процессе подготовки вы приятно удивлялись сэкономленным суммам, а не расстраивались из-за неожиданных доплат.</p></div>
          <div className="service-links">
            <More href="#brief">Обсудить бюджет</More>
            <More href="/#process">Все этапы подготовки</More>
          </div>
        </div>
      </section>
      <Schedule/>
      <ContactCTA/>
    </main>
  </>;
}
