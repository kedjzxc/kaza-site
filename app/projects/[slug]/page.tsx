import { StructuredData } from '@/components/structured-data';
import { storyPage } from '@/content/pages';
import './case.css';
import { Photo } from '@/components/photo';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Breadcrumbs } from '@/components/shared';
import { CaseBody, CaseFacts } from '@/components/case-details';
import { ContactCTA } from '@/components/contact-cta';
import { stories, photoUrl } from '@/content/stories';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return stories.map(({slug})=>({slug})); }
export async function generateMetadata({params}:Props) {
  const {slug} = await params;
  const item = stories.find(s=>s.slug===slug);
  if (!item) notFound();
  return pageMeta(storyPage(item));
}

export default async function Project({ params }: Props) {
  const {slug} = await params;
  const index = stories.findIndex(s=>s.slug===slug);
  if (index === -1) notFound();
  const item = stories[index];
  const next = stories[(index+1)%stories.length];
  const [first,second]=item.names.split(' и ');
  return <>
    <StructuredData info={storyPage(item)}/>
    <Header/>
    <main id="main">
      <div className="frame subpage case-page">
        <Breadcrumbs current={item.names} parent="projects"/>
        <article>
          <div className="case">
            <div className="case-pic">
              <Photo src={assetPath(photoUrl(item.cover[0]))} alt={item.cover[1]} loading="eager" fill
                style={{objectPosition:'50% '+item.focus}} sizes="(max-width:700px) 90vw, (min-width:1806px) 745px, 44vw"/>
            </div>
            <div className="case-copy">
              <p className="eyebrow">{item.theme}</p>
              <h1>{first} <em>и {second}</em></h1>
              <CaseFacts facts={item.facts}/>
              <a className="button primary" href="#brief">Обсудить свою свадьбу</a>
            </div>
          </div>
          <CaseBody item={item}/>
        </article>
        <a className="next-case" href={assetPath('/projects/'+next.slug+'/')}>
          <div className="thumb"><Photo alt="" fill src={assetPath(photoUrl(next.cover[0]))} sizes="110px"/></div>
          <div><small>Следующая история</small><h2>{next.names}</h2></div>
        </a>
      </div>
      <ContactCTA/>
    </main>
  </>;
}
