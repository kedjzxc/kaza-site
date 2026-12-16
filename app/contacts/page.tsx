import { Header } from '@/components/header';
import { Breadcrumbs } from '@/components/shared';
import { Brief } from '@/components/brief';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/contacts/', 'Контакты KAZA | Обсудить событие в Минске', 'Позвоните, напишите в Telegram или Instagram, чтобы обсудить дату события и подготовку предварительной сметы.');

export default function Contacts() {
  return <>
    <Header/>
    <main id="main" className="contacts-page">
      <div className="frame"><Breadcrumbs current="Контакты"/></div>
      <Brief contactsPage/>
    </main>
  </>;
}
