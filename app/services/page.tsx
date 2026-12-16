import { Header } from '@/components/header';
import { Breadcrumbs, More } from '@/components/shared';
import { Photo } from '@/components/photo';
import { Brief } from '@/components/brief';
import { Schedule } from '@/components/schedule';
import { weddings, business } from '@/content/site';
import { assetPath } from '@/lib/paths';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/services/', 'Услуги KAZA | Свадьбы и корпоративы в Минске', 'Что входит в организацию события, из чего складывается бюджет и каким может быть расписание свадьбы. Бесплатная консультация с предварительной сметой', '/photos/table.webp');

export default function Services() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage formats">
        <Breadcrumbs current="Услуги"/>
        <div className="page-intro">
          <h1>Услуги <em>KAZA</em></h1>
          <p>Можно доверить нам всю подготовку или пригласить координатора на день события<br/><a className="more" href="#price">Как считаем стоимость</a></p>
        </div>
        <div className="about-photo">
          <Photo src={assetPath('/photos/table.webp')} alt="Сервировка свадебного ужина у окна" fill loading="eager" sizes="90vw"/>
        </div>
        <div className="duo format">
          <h2>Свадьбы</h2>
          <div><p>{weddings.map(([title])=>title).join(' · ')}</p><More href="/weddings/">Услуги для пар</More></div>
        </div>
        <div className="duo format">
          <h2>Для бизнеса</h2>
          <div><p>{business.map(([title])=>title).join(' · ')}</p><More href="/corporate/">Корпоративные события</More></div>
        </div>
        <More href="/#process">Все этапы подготовки</More>
      </section>
      <section id="price" className="frame section duo price">
        <h2>Стоимость<br/> <em>события</em></h2>
        <div>
          <p className="explain">Первую смету подготовим к бесплатной консультации</p>
          <div className="price-line"><h3>Работа KAZA</h3><p>Сначала уточним, о чем вы уже договорились сами. Затем рассчитаем стоимость нашей работы и перечислим, что в нее входит</p></div>
          <div className="price-line"><h3>Бюджет дня</h3><p>Отдельно посчитаем расходы на площадку и подрядчиков. Если вы выбираете между двумя залами, покажем итоговую сумму по каждому</p></div>
          <More href="#brief">Обсудить бюджет</More>
        </div>
      </section>
      <Schedule/>
      <Brief/>
    </main>
  </>;
}
