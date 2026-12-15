export function dayPlan(start: number) {
  const events = [
    [-45, 'Встречаем гостей'],
    [0, 'Церемония'],
    [30, 'Поздравления и общие фото'],
    [90, 'Ужин'],
    [180, 'Первый танец'],
  ] as const;
  return events.map(([offset, title]) => {
    const minutes = start + offset;
    return {
      title,
      time: String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0'),
    };
  });
}
