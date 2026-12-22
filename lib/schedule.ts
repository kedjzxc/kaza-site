export function formatTime(minutes: number) {
  return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
}

// Пример для одной площадки. Все значения заданы в минутах от начала дня.
const earliestDinner = 17 * 60;
const eveningCeremony = 18 * 60;

export function dayPlan(start: number) {
  const dinner = Math.max(earliestDinner, start + (start >= eveningCeremony ? 60 : 90));
  const dance = dinner + (dinner >= 19 * 60 ? 60 : 90);
  return [
    { time: formatTime(start - 45), title: 'Встречаем гостей' },
    { time: formatTime(start), title: 'Церемония' },
    { time: formatTime(start + 30), title: 'Поздравления и общие фото' },
    { time: formatTime(dinner), title: 'Ужин' },
    { time: formatTime(dance), title: 'Первый танец' },
  ];
}

export function scheduleNote(start: number) {
  const breakStart = start + 60;
  const freeTime = earliestDinner - breakStart;
  if (freeTime >= 150) {
    return `В ${formatTime(breakStart)} предложим гостям обед. С ${formatTime(breakStart + 60)} до ужина оставим время на прогулку и отдых.`;
  }
  if (freeTime >= 60) {
    return `В ${formatTime(breakStart)} начнется фуршет. Пока гости общаются, пара успеет прогуляться с фотографом.`;
  }
  if (start >= eveningCeremony) {
    return 'На поздравления и общие фото оставим полчаса. Съемку вдвоем лучше провести до церемонии.';
  }
  return 'После церемонии останется час на поздравления и фотографии. Если банкет в другом месте, заложите время на дорогу.';
}
