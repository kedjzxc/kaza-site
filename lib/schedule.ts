export function formatTime(minutes: number) {
  return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
}

// Пример для одной площадки. Все значения заданы в минутах от начала дня.
export const ceremonyTimes = Array.from({ length: 11 }, (_, i) => 14 * 60 + i * 30);
const welcomeLead = 45;
const earliestDinner = 17 * 60;
const eveningCeremony = 18 * 60;

export function dayPlan(start: number) {
  const dinner = Math.max(earliestDinner, start + (start >= eveningCeremony ? 60 : 90));
  const dance = dinner + (dinner >= 19 * 60 ? 60 : 90);
  return [
    { time: formatTime(start - welcomeLead), title: 'Встречаем гостей' },
    { time: formatTime(start), title: 'Церемония' },
    { time: formatTime(start + 30), title: 'Поздравления и общие фото' },
    { time: formatTime(dinner), title: 'Ужин' },
    { time: formatTime(dance), title: 'Первый танец' },
  ];
}

export function scheduleNote(start: number) {
  if (start <= 15 * 60 + 30) {
    return `В ${formatTime(start - welcomeLead)} начнётся фуршет. Пока гости общаются, вы можете прогуляться с фотографом или присоединиться к ним.`;
  }
  if (start >= eveningCeremony) {
    return 'На поздравления и общие фото оставим полчаса. Съёмку вдвоём лучше провести до церемонии.';
  }
  return 'После церемонии останется час на неспешные поздравления и фотографии.';
}
