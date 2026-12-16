import { Header } from '@/components/header';
import { Accordion, Breadcrumbs, More, Reviews } from '@/components/shared';
import { Brief } from '@/components/brief';
import { Photo } from '@/components/photo';
import { business } from '@/content/site';
import { corporateReviews } from '@/content/reviews';
import { photoUrl, tour } from '@/content/stories';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/corporate/', 'Организация корпоративных мероприятий в Минске | KAZA', 'Тимбилдинги, корпоративы, турслёты, деловые события и презентации. Как мы собрали 19 лизинговых компаний на выезде с ночёвкой.', '/photos/ts09.webp');

function Scene({file, alt}: {file:string; alt:string}) {
  return <div className="scene"><Photo src={assetPath(photoUrl(file))} fill alt={alt} sizes="(max-width: 700px) 90vw, 48vw"/></div>;
}

export default function Corporate() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage direction-page">
        <Breadcrumbs current="Для бизнеса"/>
        <div className="page-intro">
          <h1>Корпоративные <em>события</em></h1>
          <p>Знакомим коллег из разных отделов, собираем партнёров и помогаем командам отметить важные даты.</p>
        </div>
        <div className="duo offerings">
          <div className="offering-photo"><Photo src={assetPath('/photos/ts18.webp')} fill loading="eager" alt={tour.cover[1]} sizes="(max-width:700px) 90vw, 42vw"/></div>
          <div>
            <Accordion list={business} firstOpen/>
            <div className="service-links"><More href="#turslet">Как прошёл турслёт</More><More href="#brief">Обсудить событие</More></div>
          </div>
        </div>
      </section>
      <article id="turslet" className="frame section tour">
        <p className="eyebrow">Проект KAZA / 2026</p>
        <h2>Турслёт <em>лизингодателей</em></h2>
        <p className="intro-text">19 лизинговых компаний, 250 участников и выезд с ночёвкой. Как познакомить людей, которые в обычной жизни конкурируют за клиентов?</p>
        <div className="tour-pair">
          <Scene file="ts03" alt="Бейджи команд турслёта"/>
          <Scene file="ts09" alt="Болельщики поддерживают команды"/>
        </div>
        <div className="tour-copy">
          <h3>Лагерь в сосновом лесу</h3>
          <p>Для каждой команды мы подготовили места в домиках и палатках. До приезда гостей поставили палатки, разложили всё необходимое и подписали их, чтобы участники быстро нашли своих.</p>
        </div>
        <div className="tour-pair">
          <Scene file="ts05" alt="Палатки в лагере"/>
          <Scene file="ts16" alt="Команда на полосе препятствий"/>
        </div>
        <div className="tour-copy">
          <h3>Гонка с неожиданным финишем</h3>
          <p>Сотрудники и руководители вместе проходили квест. В финале команды на байдарках наперегонки добрались до острова. Чтобы финишировать, на берегу нужно было решить математический пример без телефона.</p>
        </div>
        <div className="tour-pair">
          <Scene file="ts28" alt="Старт гонки на байдарках у берега"/>
          <Scene file="ts20" alt="Участники на воде"/>
        </div>
        <div className="tour-copy">
          <h3>Вечер под открытым небом</h3>
          <p>Каждой команде вручили награды и сувениры. Пока участники соревновались, мы снимали интервью и тут же монтировали их. После ужина все вместе смеялись над своими ответами, пели и танцевали. Закончился вечер салютом.</p>
        </div>
        <div className="tour-pair">
          <Scene file="ts30" alt="Награждение команды на сцене"/>
          <Scene file="ts34" alt="Вечерняя программа под гирляндами"/>
          <Scene file="ts40" alt="Участники на танцполе"/>
          <Scene file="ts37" alt="Салют над площадкой в финале турслёта"/>
        </div>
      </article>
      <Reviews items={corporateReviews}/>
      <Brief/>
    </main>
  </>;
}
