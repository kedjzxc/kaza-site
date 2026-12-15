import Image from "next/image";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Accordion, More, Stories } from "@/components/shared";
import { Arrow, Rays } from "@/components/marks";
import { Brief } from "@/components/brief";
import { assetPath } from "@/lib/paths";
import { questions, processSteps } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta('/', 'Свадебное агентство KAZA — организация свадеб в Минске', 'Помогаем выбрать площадку и команду, согласовать смету и подготовить свадебный день. Посмотрите истории пар и обсудите вашу дату с KAZA.');

export default function Home() {
  return <>
    <Header overlay/>
    <main id="main">
      <Hero/>
      <section id="stories" className="frame section stories">
        <div className="section-heading">
          <h2>Истории <em>пар</em><Rays/></h2>
          <More href="/projects/">Все истории</More>
        </div>
        <Stories/>
      </section>

      <section id="services" className="frame section duo services">
        <div>
          <p className="eyebrow"><span className="orange-dot"/>Организация свадьбы</p>
          <h2>Кто тут<br/><em>решает?</em></h2>
          <p className="explain">Вы. Мы находим варианты, считаем расходы и договариваемся с командой. Вам остаётся выбрать то, что по душе.</p>
        </div>
        <Accordion firstOpen list={processSteps.map(x=>[x.heading,x.text] as const)}/>
      </section>

      <section className="price" id="price">
        <div className="price-photo"><Image src={assetPath('/photos/table.webp')} fill sizes="(max-width: 700px) 100vw, 50vw" alt="Солнечный свет на столе с розами и оранжевыми маками"/></div>
        <div className="price-copy">
          <p className="eyebrow"><span className="orange-dot"/>Стоимость</p>
          <h2>Сколько стоит<br/><em>свадьба?</em></h2>
          <p>Начнём с даты, числа гостей и того, на чём вам точно не хочется экономить.</p>
          <div className="price-line"><h3>Работа KAZA</h3><p>Обсудим, какая часть подготовки уже сделана. Отдельно покажем стоимость нашей работы и что в неё входит.</p></div>
          <div className="price-line"><h3>Бюджет дня</h3><p>Соберём расходы на площадку, ужин, съёмку, оформление и программу. Вы увидите, как каждое решение меняет сумму.</p></div>
          <a className="button primary" href="#brief">Обсудить бюджет <Arrow/></a>
        </div>
      </section>

      <section className="frame section duo team">
        <div className="team-copy">
          <p className="eyebrow"><span className="orange-dot"/>Команда KAZA</p>
          <h2>Мы будем<br/><em>рядом</em><Rays/></h2>
          <p className="explain">Утром поправим фату, перед церемонией найдём потерявшегося гостя, а вечером подскажем фотографу, когда папа собирается произнести тост.</p>
          <More href="/about/">Познакомиться с нами</More>
        </div>
        <div className="team-photo"><Image src={assetPath('/photos/studio.webp')} alt="Последние штрихи перед церемонией" fill sizes="(max-width: 700px) 90vw, 48vw"/></div>
      </section>
      <section className="frame section duo faq">
        <h2>Частые<br/><em>вопросы</em></h2>
        <Accordion list={questions}/>
      </section>
      <Brief/>
    </main>
  </>;
}
