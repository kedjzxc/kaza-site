import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import './reviews.css';
import { Header } from '@/components/header';
import { ContactCTA } from '@/components/contact-cta';
import { Breadcrumbs, InlineLink, ReviewQuote } from '@/components/shared';
import { Arrow } from '@/components/marks';
import { Slider } from '@/components/slider';
import { ReviewShot } from '@/components/review-shot';
import { corporateReviews, weddingReviews } from '@/content/reviews';
import { pageMeta } from '@/lib/meta';
import { assetPath } from '@/lib/paths';

export const metadata = pageMeta(pages.reviews);

const sections = [
  { id: 'weddings', title: 'Свадьбы', project: 'Свадьбы KAZA', href: '/weddings/', screens: weddingReviews },
  { id: 'corporate', title: 'Для бизнеса', project: 'Турслет', href: '/corporate/#turslet', screens: corporateReviews },
];

export default function ReviewsPage() {
  return <>
    <StructuredData info={pages.reviews}/>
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
        {sections.map(({id,title,project,href,screens}) =>
          <section className="review-series" id={id} key={id} aria-label={title}>
            <Slider label={title}>
              {screens.map((screen,i) =>
                <article className="review-item" key={screen.file}>
                  <ReviewShot first={id === 'weddings' && i === 0} src={assetPath('/photos/reviews/'+screen.file+'.webp')} alt={screen.alt} height={screen.height}/>
                  <div className="review-excerpts">
                    <h2><InlineLink href={href}>{project}</InlineLink></h2>
                    {screen.quotes.map(({author,text})=>
                      <figure key={text}>
                        <ReviewQuote text={text}/>
                        <figcaption>{author}</figcaption>
                      </figure>)}
                  </div>
                </article>
              )}
            </Slider>
          </section>)}
      </div>
      <ContactCTA/>
    </main>
  </>;
}
