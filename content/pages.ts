import { galleryOf, stories, type Story } from './stories';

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
  alt: 'Логотип KAZA между портретом молодожёнов и фотографией команды на турслёте',
};

export const pages = {
  home: {
    path: '/', card: brand,
    title: 'Ивент-агентство KAZA в Минске | Свадьбы и корпоративы',
    description: 'Организуем свадьбы и корпоративные мероприятия в Минске и за городом. К первой встрече подготовим примерную смету. Встреча бесплатная',
  },
  about: {
    path: '/about/', crumb: 'О нас',
    title: 'Об ивент-агентстве KAZA в Минске',
    description: 'Команда KAZA и её подход к организации свадеб и корпоративных событий в Минске',
    card: { slug: 'about', caption: 'Команда KAZA', photos: ['yi32', 'yi30'], alt: 'Координатор KAZA на свадебной площадке' },
  },
  services: {
    path: '/services/', crumb: 'Услуги',
    title: 'Организация и проведение мероприятий в Минске | KAZA',
    description: 'Что входит в организацию свадьбы, семейного праздника или корпоратива. Как рассчитать бюджет и когда достаточно пригласить координатора',
    card: { slug: 'services', caption: 'Услуги агентства', photos: ['lm04','ts34'], alt: 'Невеста с букетом и вечерний праздник под гирляндами' },
  },
  weddings: {
    path: '/weddings/', crumb: 'Свадьбы', parent: 'services',
    title: 'Свадьба под ключ в Минске | Свадебный организатор KAZA',
    description: 'Подберём площадку и команду, составим смету и план дня. Если вы сами готовите свадьбу, координатор встретит гостей и проследит за расписанием',
    card: { slug: 'weddings', caption: 'Свадьбы', photos: ['lm37','vs58'], alt: 'Лида и Максим в лепестках цветов и свадебный торт в свете искр' },
  },
  corporate: {
    path: '/corporate/', crumb: 'Для бизнеса', parent: 'services',
    title: 'Организация корпоративных мероприятий в Минске | KAZA',
    description: 'Поможем организовать корпоратив в Минске или выезд за город. Подберём площадку по числу гостей, составим программу и согласуем с вами смету',
    card: { slug: 'corporate', caption: 'Для бизнеса', photos: ['ts22','ts30'], alt: 'Эстафета в лесу и награждение команды на турслёте' },
  },
  projects: {
    path: '/projects/', crumb: 'Портфолио',
    title: 'Портфолио KAZA | Свадьбы и корпоративные события',
    description: 'Истории пар и турслёт для 19 лизинговых компаний. Фотографии и детали проектов KAZA',
    card: { slug: 'projects', caption: 'Портфолио', photos: ['yi39','ts37'], alt: 'Свадебный портрет Юли и Ильи и салют на турслёте' },
  },
  reviews: {
    path: '/reviews/', crumb: 'Отзывы',
    title: 'Отзывы о KAZA | Свадьбы и корпоративные события в Минске',
    description: 'Сообщения пар после свадьбы и отзывы участников турслёта лизинговых компаний',
    card: { slug: 'reviews', caption: 'Отзывы', photos: ['vs53','ts01'], alt: 'Молодожёны в саду и участники турслёта KAZA' },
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
    description: 'Как связаться с KAZA через Telegram и Instagram, какие данные получает агентство и куда обратиться по поводу своих данных',
  },
} as const satisfies Record<string, PageInfo>;

export function storyPage(story: Story): PageInfo {
  return {
    path: '/projects/' + story.slug + '/', crumb: story.names, parent: 'projects', story,
    title: story.meta.title,
    description: story.meta.description,
    card: {
      slug: story.slug, caption: story.names,
      photos: story.sharePhotos ?? [story.cover[0], galleryOf(story)[0]?.[0] ?? story.cover[0]],
      alt: story.names + ' в день свадьбы | ' + story.theme,
    },
  };
}

export const shareCards = new Map(
  [...Object.values(pages), ...stories.map(storyPage)].map(({ card }) => [card.slug + '.jpg', card]),
);
