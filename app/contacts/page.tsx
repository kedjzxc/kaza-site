import { StructuredData } from '@/components/structured-data';
import { pages } from '@/content/pages';
import { Header } from '@/components/header';
import { Breadcrumbs } from '@/components/shared';
import { ContactCTA } from '@/components/contact-cta';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta(pages.contacts);

export default function Contacts() {
  return <>
    <StructuredData info={pages.contacts}/>
    <Header/>
    <main id="main" className="contacts-page">
      <div className="frame"><Breadcrumbs current="Контакты"/></div>
      <ContactCTA contactsPage/>
    </main>
  </>;
}
