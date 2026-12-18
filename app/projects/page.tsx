import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Header } from '@/components/header';
import { Stories, Breadcrumbs, InlineLink } from '@/components/shared';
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
          <p>Посмотрите, как мы организуем <InlineLink href="/weddings/">свадьбы в Минске</InlineLink> и <InlineLink href="/corporate/">выездные корпоративы</InlineLink>. Здесь четыре истории пар и турслет для 19 компаний</p>
        </div>
        <Stories/>
      </section>
      <Brief/>
    </main>
  </>;
}
