import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { pageMeta } from '@/lib/meta';
import { Header } from '@/components/header';
import { More } from '@/components/shared';
import { instagramDirect, telegram } from '@/content/site';

export const metadata = pageMeta(pages.offer);

export default function Offer() {
  return <><StructuredData info={pages.offer}/>
    <Header homeContact/><main id="main" className="frame subpage legal">
    <p className="eyebrow">Проект для согласования</p>
    <h1>Публичная оферта</h1>
    <p className="intro-text">Эта редакция пока не действует. На сайте нельзя заключить договор, оплатить услуги или забронировать дату.</p>
    <h2>Предмет услуги</h2>
    <p>KAZA организует свадьбы и корпоративные события. В работу могут входить подбор площадки и подрядчиков, подготовка сметы, составление программы и координация в день события. Состав услуг, место, дату и сроки стороны указывают в индивидуальном плане.</p>
    <h2>Обсуждение даты</h2>
    <p>Чтобы узнать, свободна ли ваша дата, напишите нам в <a href={telegram} target="_blank" rel="noopener noreferrer">Telegram</a> или <a href={instagramDirect} target="_blank" rel="noopener noreferrer">Instagram</a>. Сообщение не закрепляет за вами дату.</p>
    <h2>Стоимость и расчеты</h2>
    <p>Стоимость работы организаторов и расходы на подрядчиков указываются отдельно. До начала работы стороны согласуют смету, график платежей и порядок утверждения дополнительных расходов.</p>
    <h2>Изменения и отмена</h2>
    <p>Порядок переноса даты, отмены услуг и возврата средств нужно согласовать до заключения договора с учетом условий площадки и подрядчиков.</p>
    <h2>Статус документа</h2>
    <p>До публикации действующей оферты агентству предстоит подтвердить реквизиты исполнителя, порядок акцепта, условия оплаты и возврата, ответственность сторон и способ направления обращений.</p>
    <More href="/privacy/">Политика обработки данных</More>
  </main></>;
}
