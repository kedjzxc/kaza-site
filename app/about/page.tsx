import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Photo } from '@/components/photo';
import { Header } from '@/components/header';
import { Breadcrumbs, InlineLink, More } from '@/components/shared';
import { ContactCTA } from '@/components/contact-cta';
import { founder } from '@/content/site';
import { tour } from '@/content/stories';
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
        <div className="duo about-intro">
          <div className="about-photo">
            <Photo src={assetPath('/photos/ekaterina.webp')} alt="Екатерина Жукова, основательница KAZA event"
              fill loading="eager" sizes="(max-width: 700px) 90vw, (min-width: 1806px) 680px, 40vw"/>
          </div>
          <div className="about-copy">
            <h1>Команда <em>KAZA</em></h1>
            <p className="intro-text">Мы по-новому смотрим на привычные форматы и не боимся переосмысливать традиции.</p>
            <p>Именно с таким подходом <a className="text-link" href={founder.instagram} target="_blank" rel="noopener noreferrer">{founder.name}</a> создала KAZA event – агентство <InlineLink href="/services/">свадеб и событий</InlineLink> с характером, смелыми идеями и географией проектов по всему СНГ.</p>
          </div>
        </div>
        <div className="duo about-text">
          <h2>Замечайте<br/> <em>главное</em></h2>
          <div>
            <p className="intro-text">В нашем <InlineLink href="/projects/">портфолио</InlineLink> самые разные истории – от камерных свадеб с семейными традициями до масштабных корпоративных событий.</p>
            <p>У каждой свой характер, но неизменен наш подход – внимание к людям и деталям.</p>
            <p>На <InlineLink href="/projects/lida-maks/">свадьбе Лиды и Максима</InlineLink> пара хотела провести время с каждым гостем. Мы спланировали пересадки в перерывах, и за вечер молодожёны успели побывать за всеми столами.</p>
            <p>На <InlineLink href={tour.href}>турслёт Ассоциации лизингодателей</InlineLink> приехали около 250 человек из 19 компаний. К их приезду мы подготовили целый лагерь в сосновом лесу, организовали командные испытания с финалом на байдарках и сняли подставное интервью с участниками. А уже вечером показали готовый ролик.</p>
            <More href="/#principles">Наши принципы</More>
          </div>
        </div>
      </section>
      <ContactCTA/>
    </main>
  </>;
}
