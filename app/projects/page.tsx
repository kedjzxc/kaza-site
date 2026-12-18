import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Header } from '@/components/header';
import { Stories, Breadcrumbs } from '@/components/shared';
import { Brief } from '@/components/brief';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(pages.projects);
export default function Portfolio() {
  return <>
    <StructuredData info={pages.projects}/>
    <Header/>
    <main id="main">
      <section className="frame subpage portfolio">
        <Breadcrumbs current="Портфолио"/>
        <div className="page-intro">
          <h1>Портфолио</h1>
          <p>Здесь четыре свадьбы и один выезд на 250 человек. Откройте проект, чтобы посмотреть фотографии</p>
        </div>
        <Stories/>
      </section>
      <Brief/>
    </main>
  </>;
}
