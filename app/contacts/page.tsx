import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Header } from '@/components/header';
import { Breadcrumbs } from '@/components/shared';
import { Brief } from '@/components/brief';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(pages.contacts);

export default function Contacts() {
  return <>
    <StructuredData info={pages.contacts}/>
    <Header/>
    <main id="main" className="contacts-page">
      <div className="frame"><Breadcrumbs current="Контакты"/></div>
      <Brief contactsPage/>
    </main>
  </>;
}
