import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header';
import { Breadcrumbs, More } from '@/components/shared';
import { Arrow } from '@/components/marks';
import { Brief } from '@/components/brief';
import { stories } from '@/content/stories';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return stories.map(({slug})=>({slug})); }
export async function generateMetadata({params}:Props) {
  const {slug} = await params;
  const item = stories.find(s=>s.slug===slug);
  if (!item) notFound();
  return pageMeta('/projects/'+slug+'/', item.names+' — '+item.theme+' | KAZA', item.intro, item.image);
}

export default async function Project({ params }: Props) {
  const {slug} = await params;
  const index = stories.findIndex(s=>s.slug===slug);
  if (index === -1) notFound();
  const item = stories[index];
  const next = stories[(index+1)%stories.length];
  const [first,second]=item.names.split(' и ');
  return <>
    <Header/>
    <main id="main">
      <div className="frame subpage case-page">
        <Breadcrumbs current={item.names} parent/>
        <article className="case">
          <figure className="portrait">
            <div className="case-pic"><Image src={assetPath(item.image)} alt={item.alt} loading="eager" fill sizes="(max-width: 700px) 92vw, 45vw"/></div>
            <figcaption className="note">Демонстрационное фото. <a href={item.source} target="_blank" rel="noreferrer">Публикация KAZA ↗</a></figcaption>
          </figure>
          <div className="case-copy">
            <p className="eyebrow"><span className="orange-dot"/>{item.theme}</p>
            <h1>{first} <em>и {second}</em></h1>
            <p className="intro-text">{item.intro}</p>
            {item.paragraphs.map(p=><p key={p}>{p}</p>)}
            <More href={item.source} external>Смотреть оригинал в Instagram</More>
            <div className="case-question"><h2>{item.takeaway}</h2><a className="button primary" href="#brief">Обсудить свою свадьбу <Arrow/></a></div>
          </div>
        </article>
        <a className="next-case" href={assetPath('/projects/'+next.slug+'/')}>
          <div className="thumb"><Image alt="" fill src={assetPath(next.image)} sizes="110px"/></div>
          <div><small>Следующая история</small><h2>{next.names}</h2></div>
          <Arrow direction="right" size={44}/>
        </a>
      </div>
      <Brief project={item.names}/>
    </main>
  </>;
}
