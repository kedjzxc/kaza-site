import type { Copy } from '@/content/copy';
import { photoUrl, type CaseDetails } from '@/content/stories';
import { assetPath } from '@/lib/paths';
import { Photo } from './photo';
import { LinkedText } from './shared';
import './case-details.css';

export function CaseFacts({ facts, corporate = false }: { facts: CaseDetails['facts']; corporate?: boolean }) {
  return <dl className="case-facts">
    <div><dt>Дата</dt><dd>{facts.date}</dd></div>
    <div><dt>Площадка</dt><dd>{facts.venue}</dd></div>
    <div><dt>{corporate ? 'Участников' : 'Гостей'}</dt><dd>{facts.guests}</dd></div>
    <div><dt>Формат</dt><dd>{facts.format}</dd></div>
    <div><dt>Подготовка</dt><dd>{facts.preparation}</dd></div>
  </dl>;
}

function Paragraphs({ items }: { items: Copy[] }) {
  return <div>{items.map((copy, i) => <p key={i}><LinkedText copy={copy}/></p>)}</div>;
}

export function CaseBody({ item, corporate = false }: { item: CaseDetails; corporate?: boolean }) {
  const Heading = corporate ? 'h3' : 'h2';
  const EpisodeTitle = corporate ? 'h4' : 'h3';
  return <div className="case-body">
    <section className="case-row">
      <Heading>{corporate ? 'Задача заказчика' : 'Задача пары'}</Heading>
      <p className="intro-text"><LinkedText copy={item.goal}/></p>
    </section>
    <section className="case-episodes">
      <Heading className="eyebrow">Особенности организации</Heading>
      {item.episodes.map(({ title, paragraphs, photos, landscape = corporate }) =>
        <section key={title}>
          <div className="case-row">
            <EpisodeTitle>{title}</EpisodeTitle>
            <Paragraphs items={paragraphs}/>
          </div>
          <div className={landscape ? 'tour-pair' : 'case-gallery'}>
            {photos.map(([file, alt]) =>
              <div key={file} className={landscape ? 'scene' : 'gallery-photo'}>
                <Photo src={assetPath(photoUrl(file))} fill alt={alt} framed={file === 'ts05'}
                  sizes="(max-width:700px) 90vw, (min-width:1806px) 776px, 45vw"/>
              </div>
            )}
          </div>
        </section>
      )}
    </section>
    <section className="case-row">
      <Heading>Сложности и решения</Heading>
      <Paragraphs items={item.challenges}/>
    </section>
    <section className="case-row case-result">
      <Heading>Результат</Heading>
      <Paragraphs items={item.result}/>
    </section>
  </div>;
}
