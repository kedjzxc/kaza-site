import { Header } from '@/components/header';
import { instagram } from '@/content/site';
import { assetPath } from '@/lib/paths';
export const metadata = { title: 'Обработка данных формы — KAZA', robots: { index: false, follow: false } };
export default function Info() {
  return <><Header homeForm/><main id="main" className="frame subpage legal">
    <h1>Данные формы</h1>
    <p>Кнопка «Проверить заявку» открывает предпросмотр. В этом режиме данные остаются на странице, письмо не отправляется.</p>
    <p>Если в форме есть кнопка «Отправить заявку», при её нажатии данные передаются на сервер сайта и через почтовый сервис Resend команде KAZA для связи по вашему мероприятию.</p>
    <p>Для ответа нужен один контакт. Имя, дату, количество гостей и пожелания можно не указывать. Если вы открыли форму на странице свадьбы, к заявке добавляется название истории.</p>
    <p>Если хотите что-то уточнить или удалить ранее отправленное обращение, напишите нам в <a href={instagram} target="_blank" rel="noreferrer">Instagram</a>.</p>
    <a className="more" href={assetPath('/#brief')}>Вернуться к форме ↗</a>
  </main></>;
}
