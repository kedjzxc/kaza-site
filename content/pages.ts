import { stories, type Story } from './stories';

export type ShareCard = {
  slug: string;
  caption: string;
  photos: readonly [left: string, right: string];
  alt: string;
};

export type PageInfo = {
  path: string;
  title: string;
  description: string;
  crumb?: string;
  parent?: 'services' | 'projects';
  draft?: boolean;
  story?: Story;
  card: ShareCard;
};

const brand: ShareCard = {
  slug: 'kaza', caption: 'Замечайте главное', photos: ['cover', 'ts09'],
  alt: 'Логотип KAZA между портретом молодоженов и фотографией команды на турслете',
};

export const pages = {
  home: {
    path: '/', card: brand,
    title: 'KAZA | Организация свадеб и событий в Минске',
    description: 'Организуем свадьбы и корпоративные события в Минске. К первой встрече подготовим предварительную смету',
  },
  about: {
    path: '/about/', crumb: 'О нас',
    title: 'Об ивент-агентстве KAZA в Минске',
    description: 'Команда KAZA и ее подход к организации свадеб и корпоративных событий в Минске',
    card: { slug: 'about', caption: 'Команда KAZA', photos: ['yi32', 'yi30'], alt: 'Координатор KAZA на свадебной площадке' },
  },
  services: {
    path: '/services/', crumb: 'Услуги',
    title: 'Услуги KAZA | Организация мероприятий в Минске',
    description: 'Организация свадеб, семейных праздников и корпоративов в Минске. Координация в день события, консультация для невест и помощь с предложением руки и сердца',
    card: { slug: 'services', caption: 'Услуги агентства', photos: ['lm04','ts34'], alt: 'Невеста с букетом и вечерний праздник под гирляндами' },
  },
  weddings: {
    path: '/weddings/', crumb: 'Свадьбы', parent: 'services',
    title: 'Организация и координация свадеб в Минске | KAZA',
    description: 'Поможем подготовить свадьбу в Минске или возьмем на себя координацию в день торжества. Истории пар и их отзывы',
    card: { slug: 'weddings', caption: 'Свадьбы', photos: ['lm37','vs58'], alt: 'Лида и Макс в лепестках цветов и свадебный торт в свете искр' },
  },
  corporate: {
    path: '/corporate/', crumb: 'Для бизнеса', parent: 'services',
    title: 'Организация корпоративных мероприятий в Минске | KAZA',
    description: 'Организация корпоративов и деловых встреч. Как мы собрали 250 участников из 19 лизинговых компаний на турслете',
    card: { slug: 'corporate', caption: 'Для бизнеса', photos: ['ts22','ts30'], alt: 'Эстафета в лесу и награждение команды на турслете' },
  },
  projects: {
    path: '/projects/', crumb: 'Портфолио',
    title: 'Портфолио KAZA | Свадьбы и корпоративные события',
    description: 'Истории пар и турслет для 19 лизинговых компаний. Фотографии и детали проектов KAZA',
    card: { slug: 'projects', caption: 'Портфолио', photos: ['yi39','ts37'], alt: 'Свадебный портрет Юли и Ильи и салют на турслете' },
  },
  reviews: {
    path: '/reviews/', crumb: 'Отзывы',
    title: 'Отзывы о KAZA | Свадьбы и корпоративные события в Минске',
    description: 'Сообщения пар после свадьбы и отзывы участников турслета лизинговых компаний',
    card: { slug: 'reviews', caption: 'Отзывы', photos: ['vs53','ts01'], alt: 'Молодожены в саду и участники турслета KAZA' },
  },
  contacts: {
    path: '/contacts/', crumb: 'Контакты', card: brand,
    title: 'Контакты KAZA | Обсудить событие в Минске',
    description: 'Позвоните, напишите в Telegram или Instagram, чтобы обсудить дату события и подготовку предварительной сметы',
  },
  offer: {
    path: '/offer/', draft: true, card: brand,
    title: 'Оферта на организацию события | KAZA',
    description: 'Проект условий организации мероприятий. Эта редакция пока не действует',
  },
  privacy: {
    path: '/privacy/', draft: true, card: brand,
    title: 'Политика обработки персональных данных | KAZA',
    description: 'Как работает форма, какие данные вы вводите и что происходит с текстом заявки в режиме предпросмотра',
  },
} as const satisfies Record<string, PageInfo>;

export function storyPage(story: Story): PageInfo {
  return {
    path: '/projects/' + story.slug + '/', crumb: story.names, parent: 'projects', story,
    title: story.names + ' | ' + story.theme + ' | KAZA',
    description: story.intro,
    card: {
      slug: story.slug, caption: story.names,
      photos: story.sharePhotos ?? [story.cover[0], story.gallery[0]?.[0] ?? story.cover[0]],
      alt: story.names + ' в день свадьбы | ' + story.theme,
    },
  };
}

export const shareCards = new Map(
  [...Object.values(pages), ...stories.map(storyPage)].map(({ card }) => [card.slug + '.jpg', card]),
);
