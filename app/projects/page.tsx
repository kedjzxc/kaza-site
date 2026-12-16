import { Header } from '@/components/header';
import { Stories, Breadcrumbs } from '@/components/shared';
import { Brief } from '@/components/brief';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/projects/', 'Свадьбы KAZA | истории пар', 'Портфолио KAZA. Свадьбы в Минске и личные истории о семейных традициях, больших чувствах и маленьких деталях.');
export default function Portfolio() {
  return <>
    <Header/>
    <main id="main">
      <section className="frame subpage portfolio">
        <Breadcrumbs current="Портфолио"/>
        <div className="page-intro">
          <h1>Истории <em>пар</em></h1>
          <p>У кого-то вся семья собирается вместе делать декор. Кто-то мечтает о вечеринке. С чего начнётся ваша история?</p>
        </div>
        <Stories/>
        <p className="note">Здесь пока демонстрационные фотографии. В каждой истории есть ссылка на оригинальную публикацию KAZA.</p>
      </section>
      <Brief/>
    </main>
  </>;
}
