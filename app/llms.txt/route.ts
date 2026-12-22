import { absoluteUrl, indexing } from '@/lib/meta';
import { services } from '@/content/services';
import { stories, tour } from '@/content/stories';
import { phone, instagram, telegram } from '@/content/site';

export const dynamic = 'force-static';

export function GET() {
  if (!indexing) return new Response('# KAZA\n\n> Демонстрационная версия сайта\n');

  const link = (label: string, path: string, info?: string) =>
    '- [' + label + '](' + absoluteUrl(path) + ')' + (info ? ': ' + info : '');

  return new Response([
    '# KAZA Event Agency',
    '',
    '> Ивент-агентство в Минске, Беларусь. Организует свадьбы, частные праздники и события для бизнеса.',
    '',
    'На первой бесплатной встрече команда обсуждает пожелания и предварительную смету. Стоимость работы агентства и расходы на подрядчиков рассчитываются отдельно.',
    '',
    '## Агентство',
    '',
    link('KAZA', '/', 'Принципы работы, этапы подготовки и частые вопросы'),
    link('О нас', '/about/', 'Команда агентства'),
    link('Свадьбы в Минске', '/weddings/', 'Форматы работы и истории пар'),
    link('Для бизнеса', '/corporate/', 'Корпоративы, тимбилдинги, турслеты и деловые мероприятия'),
    '',
    '## Услуги',
    '',
    link('Все услуги', '/services/'),
    ...services.map(service => link(service.title, '/services/#' + service.id)),
    link('Как рассчитывается стоимость', '/services/#price'),
    link('Пример расписания свадьбы', '/services/#schedule'),
    '',
    '## Проекты и отзывы',
    '',
    link('Портфолио', '/projects/'),
    ...stories.map(story => link(story.names, '/projects/' + story.slug + '/', story.theme)),
    link(tour.title, tour.href, tour.intro),
    link('Отзывы', '/reviews/', 'Сообщения пар и участников турслета'),
    '',
    '## Контакты',
    '',
    link('Связаться с KAZA', '/contacts/', 'Телефон ' + phone),
    '- [Telegram](' + telegram + ')',
    '- [Instagram](' + instagram + ')',
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
