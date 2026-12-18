import { StructuredData } from '@/components/structured-data';
import { storyPage } from '@/content/pages';
import './case.css';
import { Photo } from '@/components/photo';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Breadcrumbs, LinkedText } from '@/components/shared';
import { Brief } from '@/components/brief';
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
        <article className="case">
          <div className="case-pic">
            <Photo src={assetPath(photoUrl(item.cover[0]))} alt={item.cover[1]} loading="eager" fill
              style={{objectPosition:'50% '+item.focus}} sizes="(max-width: 700px) 92vw, 45vw"/>
          </div>
          <div className="case-copy">
            <p className="eyebrow">{item.theme}</p>
            <h1>{first} <em>и {second}</em></h1>
            <p className="intro-text">{item.intro}</p>
            {item.paragraphs.map((p,i)=><p key={i}><LinkedText copy={p}/></p>)}
            <a className="button primary" href="#brief">Обсудить свою свадьбу</a>
          </div>
        </article>
        <div className="case-gallery">
          {item.gallery.map(([file, alt])=><div key={file} className="gallery-photo">
            <Photo src={assetPath(photoUrl(file))} fill alt={alt} sizes="(max-width: 700px) 90vw, 44vw"/>
          </div>)}
        </div>
        <a className="next-case" href={assetPath('/projects/'+next.slug+'/')}>
          <div className="thumb"><Photo alt="" fill src={assetPath(photoUrl(next.cover[0]))} sizes="110px"/></div>
          <div><small>Следующая история</small><h2>{next.names}</h2></div>
        </a>
      </div>
      <Brief/>
    </main>
  </>;
}
