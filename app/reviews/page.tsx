import { Header } from '@/components/header';
import { Brief } from '@/components/brief';
import { Breadcrumbs } from '@/components/shared';
import { Arrow } from '@/components/marks';
import { Slider } from '@/components/slider';
import { ReviewShot } from '@/components/review-shot';
import { corporateReviews, weddingReviews } from '@/content/reviews';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata = pageMeta('/reviews/', 'Отзывы о KAZA | Свадьбы и корпоративные события в Минске',
  'Сообщения пар после свадьбы и отзывы участников турслета лизинговых компаний');

const sections = [
  { id: 'weddings', title: 'Свадьбы', screens: weddingReviews },
  { id: 'corporate', title: 'Для бизнеса', screens: corporateReviews },
];

export default function ReviewsPage() {
  return <>
    <Header/>
    <main id="main">
      <div className="frame subpage reviews-page">
        <Breadcrumbs current="Отзывы"/>
        <div className="page-intro">
          <h1>Отзывы <em>о KAZA</em></h1>
          <nav aria-label="Разделы отзывов">
            {sections.map(s => <a className="more" key={s.id} href={'#'+s.id}>{s.title} <Arrow/></a>)}
          </nav>
        </div>
        {sections.map(({id,title,screens}) =>
          <section className="review-series" id={id} key={id} aria-label={title}>
            <Slider label={title}>
              {screens.map(screen =>
                <article className="review-item" key={screen.file}>
                  <ReviewShot src={assetPath('/photos/reviews/'+screen.file+'.webp')} alt={screen.alt} height={screen.height}/>
                  <div className="review-excerpts">
                    <h2>{title}</h2>
                    {screen.quotes.map(({author,text})=>
                      <figure key={text}>
                        <blockquote>«{text}»</blockquote>
                        <figcaption>{author}</figcaption>
                      </figure>)}
                  </div>
                </article>
              )}
            </Slider>
          </section>)}
      </div>
      <Brief/>
    </main>
  </>;
}
