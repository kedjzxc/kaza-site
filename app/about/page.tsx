import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Photo } from '@/components/photo';
import { Header } from '@/components/header';
import { Breadcrumbs, InlineLink, More } from '@/components/shared';
import { Brief } from '@/components/brief';
import { founder } from '@/content/site';
import { projects, tour } from '@/content/stories';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata = pageMeta(pages.about);

export default function About() {
  const count = projects.length;
  const plural = new Intl.PluralRules('ru').select(count);
  const projectWord = plural === 'one' ? 'проект' : plural === 'few' ? 'проекта' : 'проектов';
  return <>
    <StructuredData info={pages.about}/>
    <Header/>
    <main id="main">
      <section className="frame subpage about">
        <Breadcrumbs current="О нас"/>
        <div className="page-intro">
          <h1>Команда <em>KAZA</em></h1>
          <p>
            <a href={founder.instagram} target="_blank" rel="noreferrer">{founder.name}</a> основала KAZA<br/>
            С {founder.experienceSince} года она <InlineLink href="/services/">организует свадьбы и корпоративы</InlineLink> в Минске и за городом
          </p>
        </div>
        <div className="about-photo"><Photo src={assetPath('/photos/yi30.webp')} alt="Координатор на связи у входа на площадку" fill framed loading="eager" sizes="90vw"/></div>
        <div className="duo about-text">
          <h2>Замечайте<br/> <em>главное</em></h2>
          <div>
            <p className="intro-text">В мире, где все требует внимания, мы дарим его смыслу</p>
            <p>Сейчас в <InlineLink href="/projects/">портфолио KAZA</InlineLink> {count} {projectWord}. На <InlineLink href="/projects/lida-maks/">свадьбе Лиды и Макса</InlineLink> зонт понадобился только на прогулке. К началу церемонии в саду выглянуло солнце. Для таких свадеб мы заранее обсуждаем с площадкой, куда перенести церемонию, если дождь затянется</p>
            <p>Мы организовали <InlineLink href={tour.href}>турслет лизингодателей</InlineLink> для 250 человек из 19 компаний. К приезду гостей подготовили лагерь в сосновом лесу. Днем провели квест с гонкой на байдарках и сняли интервью с участниками. Уже после ужина показали всем готовый ролик</p>
            <More href="/#principles">Наши принципы</More>
          </div>
        </div>
      </section>
      <Brief/>
    </main>
  </>;
}
