'use client';
import { useState } from 'react';
import { dayPlan } from '@/lib/schedule';

export function Schedule() {
  const [start, setStart] = useState(960);
  return <section id="schedule" className="frame section duo schedule" aria-labelledby="plan-title">
    <div>
      <h2 id="plan-title">Свадьба<br/><em>по часам</em></h2>
      <p className="explain">Во сколько позвать гостей и когда садиться за стол? Выберите время церемонии и посмотрите, как может пройти вечер.</p>
      <label className="time-field">Начало церемонии
        <select value={start} onChange={e=>setStart(Number(e.target.value))}>
          {Array.from({length:15}, (_, i) => 720 + 30*i).map(value=>
            <option key={value} value={value}>{dayPlan(value)[1].time}</option>
          )}
        </select>
      </label>
    </div>
    <div className="plan">
      <ol aria-live="polite" aria-atomic="true">
        {dayPlan(start).map(({time,title})=><li key={title}><time>{time}</time>{title}</li>)}
      </ol>
      <p className="note">Пример для одной площадки. Если ужин в другом месте, мы добавим время на дорогу.</p>
    </div>
  </section>;
}
