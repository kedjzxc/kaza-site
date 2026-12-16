import { Photo } from '@/components/photo';
import { Header } from '@/components/header';
import { Breadcrumbs, More } from '@/components/shared';
import { Brief } from '@/components/brief';
import { creator } from '@/content/site';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata=pageMeta('/about/', 'Об ивент-агентстве KAZA в Минске', 'Команда KAZA и её подход к организации свадеб, семейных праздников и корпоративных событий в Минске.', '/photos/studio.webp');

export default function About() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage about">
        <Breadcrumbs current="О нас"/>
        <div className="page-intro">
          <h1>Команда <em>KAZA</em></h1>
          <p>Ивент-агентство в Минске.<br/>За KAZA стоят <a href={creator} target="_blank" rel="noreferrer">@katrin_zhukovaa</a> и команда организаторов.</p>
        </div>
        <div className="about-photo"><Photo src={assetPath('/photos/studio.webp')} alt="Подготовка невесты к церемонии" fill loading="eager" sizes="90vw"/></div>
        <div className="duo about-text">
          <h2>Замечайте<br/> <em>главное</em></h2>
          <div>
            <p className="intro-text">В мире, где всё требует внимания, мы дарим его смыслу.</p>
            <p>На первой встрече нам интересно услышать, что вас объединяет. Может, вся семья каждый год собирается на даче и хочется перенести эту традицию на свадьбу. Или у вашей команды есть шутка, из которой вырастет целый сценарий корпоратива.</p>
            <p>Мы готовим варианты, сравниваем условия, сводим смету и составляем план дня. Вы выбираете то, что откликается. В день события остаёмся на площадке и берём на себя все рабочие звонки.</p>
            <More href="/#principles">Наши принципы</More>
          </div>
        </div>
      </section>
      <Brief/>
    </main>
  </>;
}
