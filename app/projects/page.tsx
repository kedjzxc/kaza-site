import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { projectMilestone } from '@/content/site';
import { Header } from '@/components/header';
import { Stories, Breadcrumbs, InlineLink, PortfolioInstagram } from '@/components/shared';
import { ContactCTA } from '@/components/contact-cta';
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
          <p>
            <span className="portfolio-total"><em>{projectMilestone}+</em> проектов KAZA</span>
            Здесь мы показываем только часть наших работ. Посмотрите, как мы организуем <InlineLink href="/weddings/">свадьбы в Минске</InlineLink> и <InlineLink href="/corporate/">выездные корпоративы</InlineLink>.
          </p>
        </div>
        <Stories/>
        <PortfolioInstagram/>
      </section>
      <ContactCTA/>
    </main>
  </>;
}
