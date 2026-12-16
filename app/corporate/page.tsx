import { Header } from '@/components/header';
import { Accordion, Breadcrumbs, More, ReviewPreview } from '@/components/shared';
import { Brief } from '@/components/brief';
import { Photo } from '@/components/photo';
import { business } from '@/content/site';
import { corporateReviews } from '@/content/reviews';
import { photoUrl } from '@/content/stories';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/corporate/', 'Организация корпоративных мероприятий в Минске | KAZA', 'Организация корпоративов и деловых встреч. Как мы собрали 250 участников из 19 лизинговых компаний на турслете', '/photos/ts09.webp');

function Scene({file, alt}: {file:string; alt:string}) {
  return <div className="scene"><Photo src={assetPath(photoUrl(file))} fill alt={alt} sizes="(max-width: 700px) 90vw, 48vw"/></div>;
}

export default function Corporate() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage direction-page corporate-page">
        <Breadcrumbs current="Для бизнеса" parent="services"/>
        <div className="page-intro">
          <h1>Корпоративные <em>события</em></h1>
          <p>Что у вас в планах на этот год? Можно устроить праздник для коллег или собрать партнеров на выезде с ночевкой</p>
        </div>
        <div className="duo offerings">
          <div className="offering-photo"><Photo src={assetPath('/photos/ts22.webp')} fill loading="eager" alt="Участник турслета проходит командную эстафету" sizes="(max-width:700px) 90vw, 42vw"/></div>
          <div>
            <Accordion list={business} firstOpen/>
            <div className="service-links">
              <More href="/services/#corporate">Что входит в организацию</More>
              <More href="#turslet">Как прошел турслет</More>
              <More href="#brief">Обсудить событие</More>
            </div>
          </div>
        </div>
      </section>
      <article id="turslet" className="frame section tour">
        <p className="eyebrow">Проект KAZA / 2026</p>
        <h2>Турслет <em>лизингодателей</em></h2>
        <p className="intro-text">В сосновом лесу мы собрали 250 человек из 19 лизинговых компаний. На полосе препятствий руководители и сотрудники выступали в одной команде</p>
        <div className="tour-pair">
          <Scene file="ts03" alt="Бейджи команд турслета"/>
          <Scene file="ts09" alt="Болельщики поддерживают команды"/>
        </div>
        <div className="tour-copy">
          <h3>Лагерь в сосновом лесу</h3>
          <p>Часть гостей поселили в домиках, остальные ночевали в палатках. Мы поставили их заранее и подписали названиями команд. После дороги можно было сразу оставить вещи и идти к своим</p>
        </div>
        <div className="tour-pair">
          <Scene file="ts05" alt="Палатки в лагере"/>
          <Scene file="ts16" alt="Команда на полосе препятствий"/>
        </div>
        <div className="tour-copy">
          <h3>Гонка с неожиданным финишем</h3>
          <p>Команды наперегонки гребли к острову. Победу определяли на берегу, где участникам предстояло решить математический пример без телефона</p>
        </div>
        <div className="tour-pair">
          <Scene file="ts28" alt="Старт гонки на байдарках у берега"/>
          <Scene file="ts20" alt="Участники на воде"/>
        </div>
        <div className="tour-copy">
          <h3>Вечер под открытым небом</h3>
          <p>Пока шли соревнования, мы снимали интервью с участниками. Ролик успели смонтировать за день, и после ужина все вместе смеялись над ответами. Каждой команде вручили награды и сувениры. В конце вечера над лагерем зажглись огни салюта</p>
        </div>
        <div className="tour-pair">
          <Scene file="ts30" alt="Награждение команды на сцене"/>
          <Scene file="ts34" alt="Вечерняя программа под гирляндами"/>
          <Scene file="ts40" alt="Участники на танцполе"/>
          <Scene file="ts37" alt="Салют над площадкой в финале турслета"/>
        </div>
      </article>
      <ReviewPreview quote={corporateReviews[0].quotes[0]} section="corporate"/>
      <Brief/>
    </main>
  </>;
}
