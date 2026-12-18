import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Photo } from '@/components/photo';
import { Header } from '@/components/header';
import { Breadcrumbs, More } from '@/components/shared';
import { Brief } from '@/components/brief';
import { creator } from '@/content/site';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata = pageMeta(pages.about);

export default function About() {
  return <>
    <StructuredData info={pages.about}/>
    <Header/>
    <main id="main">
      <section className="frame subpage about">
        <Breadcrumbs current="О нас"/>
        <div className="page-intro">
          <h1>Команда <em>KAZA</em></h1>
          <p>Ивент-агентство в Минске<br/>За KAZA стоят <a href={creator} target="_blank" rel="noreferrer">@katrin_zhukovaa</a> и команда организаторов</p>
        </div>
        <div className="about-photo"><Photo src={assetPath('/photos/yi30.webp')} alt="Координатор на связи у входа на площадку" fill loading="eager" sizes="90vw"/></div>
        <div className="duo about-text">
          <h2>Замечайте<br/> <em>главное</em></h2>
          <div>
            <p className="intro-text">В мире, где все требует внимания, мы дарим его смыслу</p>
            <p>О чем ваша семья вспоминает за ужином? Есть ли у коллег шутка, которую поймут только свои? С таких вопросов часто начинается первая встреча</p>
            <p>После встречи мы узнаем, какие площадки свободны, и сравним их по стоимости. А в день праздника будем на месте, чтобы за каждым уточнением подрядчики звонили нам</p>
            <More href="/#principles">Наши принципы</More>
          </div>
        </div>
      </section>
      <Brief/>
    </main>
  </>;
}
