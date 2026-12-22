import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { pageMeta } from '@/lib/meta';
import { Header } from '@/components/header';
import { More } from '@/components/shared';
import { instagramDirect, telegram } from '@/content/site';

export const metadata = pageMeta(pages.privacy);

export default function Privacy() {
  return <><StructuredData info={pages.privacy}/>
    <Header homeContact/><main id="main" className="frame subpage legal">
    <p className="eyebrow">Демонстрационная версия сайта</p>
    <h1>Политика обработки персональных данных</h1>
    <p className="intro-text">Написать нам можно в <a href={telegram} target="_blank" rel="noopener noreferrer">Telegram</a> или <a href={instagramDirect} target="_blank" rel="noopener noreferrer">Instagram</a>. Вы сами выбираете, что отправить. Переход по ссылке не отправляет сообщение.</p>
    <h2>Что получает агентство</h2>
    <p>Когда вы пишете нам, мы видим ваше сообщение, вложения и те сведения профиля, которые доступны собеседнику. Используем их, чтобы ответить на вопрос и обсудить ваше событие.</p>
    <p>Переписка идет в выбранном вами сервисе. У Telegram и Instagram свои правила обработки данных. Сайт не хранит переписку.</p>
    <h2>Что происходит на сайте</h2>
    <p>Пример свадебного расписания рассчитывается в вашем браузере. Выбранное время церемонии не передается агентству.</p>
    <p>При посещении сайта хостинг может обрабатывать IP-адрес, время запроса, адрес страницы и технические данные браузера для доставки страниц и защиты сервера. Срок хранения технических журналов зависит от провайдера.</p>
    <h2>Как обратиться в агентство</h2>
    <p>Если хотите уточнить, изменить или удалить сведения, напишите нам в том же чате или свяжитесь с нами через страницу контактов.</p>
    <h2>Статус документа</h2>
    <p>Это проект политики. До публикации агентству предстоит подтвердить реквизиты оператора, основания и сроки обработки, получателей данных, условия передачи за рубеж и порядок реализации ваших прав.</p>
    <More href="/contacts/">Контакты KAZA</More>
  </main></>;
}
