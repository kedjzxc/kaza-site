import { pages, storyPage, type PageInfo } from '@/content/pages';
import { business, details, founder, instagram, phone, questions, sections, telegram, weddings } from '@/content/site';
import { services } from '@/content/services';
import { plainText } from '@/content/copy';
import { corporateReviews, weddingReviews } from '@/content/reviews';
import { galleryOf, photoUrl, stories, tour, type Shot } from '@/content/stories';
import { absoluteUrl, shareImage } from '@/lib/meta';

const agency = { '@id': absoluteUrl('/#agency') };
const website = { '@id': absoluteUrl('/#website') };
const area = { '@type': 'City', name: 'Минск' };
const organization = {
  ...agency, '@type': 'Organization', name: 'KAZA', alternateName: 'KAZA Event Agency',
  legalName: details.owner, url: absoluteUrl('/'), logo: absoluteUrl('/kaza.svg'),
  founder: { '@type': 'Person', name: founder.name, sameAs: [founder.instagram] },
  image: shareImage(pages.home).url,
  telephone: phone, sameAs: [instagram], areaServed: area,
  address: {
    '@type': 'PostalAddress', addressCountry: 'BY', addressLocality: area.name,
    streetAddress: details.address.replace(/^г\. Минск, /, ''),
  },
  contactPoint: { '@type': 'ContactPoint', telephone: phone, url: telegram, availableLanguage: 'ru' },
};

function breadcrumbs(info: PageInfo) {
  const links: (readonly [string, string])[] = [['Главная', '/']];
  if (info.parent) links.push(sections[info.parent]);
  links.push([info.crumb ?? info.title, info.path]);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: links.map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name,
      item: { '@type': 'WebPage', '@id': absoluteUrl(path) },
    })),
  };
}

function image([file, caption]: Shot) {
  return { '@type': 'ImageObject', contentUrl: absoluteUrl(photoUrl(file)), caption };
}

function service(name: string, description: string, path: string) {
  return {
    '@type': 'Service', name, description, url: absoluteUrl(path),
    provider: agency, areaServed: area,
  };
}

function serviceCatalog(name: string, entries: object[]) {
  return {
    '@type': 'OfferCatalog', name,
    itemListElement: entries.map(itemOffered => ({ '@type': 'Offer', itemOffered })),
  };
}

const tourStory = {
  '@type': 'CreativeWork', '@id': absoluteUrl(tour.href), url: absoluteUrl(tour.href),
  name: tour.title, description: tour.intro, image: image(tour.cover),
};

function pageDetails(info: PageInfo) {
  if (info.story) {
    const { cover, theme } = info.story;
    return {
      '@type': 'ImageGallery', headline: theme, genre: 'Свадебная фотография',
      primaryImageOfPage: image(cover), image: [cover, ...galleryOf(info.story)].map(image),
    };
  }
  switch (info.path) {
    case '/':
      return {
        mainEntity: agency,
        hasPart: questions.map(([name, text]) => ({
          '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text: plainText(text) },
        })),
      };
    case '/about/': return { '@type': 'AboutPage', mainEntity: agency };
    case '/contacts/': return { '@type': 'ContactPage', mainEntity: agency };
    case '/services/':
      return {
        '@type': 'CollectionPage',
        mainEntity: serviceCatalog('Услуги KAZA', services.map(s => ({
          ...service(s.title, plainText(s.intro), '/services/#' + s.id), image: image(s.photo),
        }))),
      };
    case '/weddings/':
    case '/corporate/': {
      const isWedding = info.path === '/weddings/';
      const formats = isWedding ? weddings : business;
      const name = isWedding ? 'Организация и координация свадеб' : 'Организация корпоративных мероприятий';
      return {
        mainEntity: {
          ...service(name, info.description, info.path),
          hasOfferCatalog: serviceCatalog(info.crumb ?? name, formats.map(([title, text, path]) =>
            service(title, plainText(text), path || info.path))),
        },
        ...(!isWedding ? { hasPart: tourStory } : {}),
      };
    }
    case '/projects/': {
      const works = stories.map(story => ({
        '@type': 'ImageGallery', url: absoluteUrl(storyPage(story).path),
        name: story.names, image: image(story.cover),
      }));
      return {
        '@type': 'CollectionPage',
        mainEntity: {
          '@type': 'ItemList', name: pages.projects.title,
          itemListElement: [...works, tourStory].map((item, index) => ({
            '@type': 'ListItem', position: index + 1, item,
          })),
        },
      };
    }
    case '/reviews/':
      return {
        '@type': 'CollectionPage',
        hasPart: [...weddingReviews, ...corporateReviews].flatMap(group =>
          group.quotes.map(quote => ({ '@type': 'Quotation', text: quote.text, about: agency }))),
      };
    default: return {}; // Policy and draft terms are informational pages.
  }
}

export function StructuredData({ info }: { info: PageInfo }) {
  const url = absoluteUrl(info.path);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      { ...website, '@type': 'WebSite', name: 'KAZA', url: absoluteUrl('/'), publisher: agency, inLanguage: 'ru-BY' },
      {
        '@type': 'WebPage', '@id': url, url, name: info.title,
        description: info.description, inLanguage: 'ru-BY', isPartOf: website, publisher: agency,
        image: shareImage(info).url,
        ...(info.crumb ? { breadcrumb: breadcrumbs(info) } : {}),
        ...pageDetails(info),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(graph).replace(/</g, '\\u003c'),
  }}/>;
}
