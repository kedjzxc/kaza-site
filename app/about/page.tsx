import Image from 'next/image';
import { Header } from '@/components/header';
import { Breadcrumbs, More } from '@/components/shared';
import { Brief } from '@/components/brief';
import { Heart } from '@/components/marks';
import { creator } from '@/content/site';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata=pageMeta('/about/', 'О свадебном агентстве KAZA в Минске', 'Кто помогает парам выбрать площадку, подготовить программу и провести свадьбу. Знакомство с командой KAZA.', '/photos/studio.webp');

export default function About() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage about">
        <Breadcrumbs current="О нас"/>
        <div className="page-intro">
          <h1>Мы — <em>KAZA</em><Heart/></h1>
          <p>Свадебное агентство в Минске.<br/>За KAZA стоят <a href={creator} target="_blank" rel="noreferrer">@katrin_zhukovaa</a> и команда организаторов.</p>
        </div>
        <div className="about-photo"><Image src={assetPath('/photos/studio.webp')} alt="Подготовка невесты к церемонии" fill loading="eager" sizes="90vw"/></div>
        <div className="duo about-text">
          <h2>По вашим<br/><em>правилам</em></h2>
          <div>
            <p className="intro-text">На первой встрече нам интересно услышать, как вы обычно проводите время вместе. С этого разговора часто начинается идея свадьбы.</p>
            <p>Кто-то мечтает о церемонии с длинной фатой, а кто-то уже придумал, как превратить семейный ужин в вечеринку. Нам нравится разбираться в том, что объединяет именно вас.</p>
            <p>Мы готовим варианты, сравниваем условия, сводим смету и составляем план дня. Вы выбираете то, что откликается. В день свадьбы мы остаёмся на площадке и берём на себя все рабочие звонки.</p>
            <More href="/projects/">Посмотреть наши свадьбы</More>
          </div>
        </div>
      </section>
      <Brief/>
    </main>
  </>;
}
