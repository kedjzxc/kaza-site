'use client';
import { useState } from 'react';
import { ceremonyTimes, dayPlan, formatTime, scheduleNote } from '@/lib/schedule';

export function Schedule() {
  const [start, setStart] = useState(960);
  return <section id="schedule" className="frame section duo schedule" aria-labelledby="plan-title">
    <div>
      <h2 id="plan-title">Свадьба<br/> <em>по часам</em></h2>
      <p className="explain">Выберите время церемонии и посмотрите пример расписания свадебного дня на одной площадке.</p>
      <label className="time-field">Начало церемонии
        <select value={start} onChange={e=>setStart(Number(e.target.value))}>
          {ceremonyTimes.map(value=>
            <option key={value} value={value}>{formatTime(value)}</option>
          )}
        </select>
      </label>
    </div>
    <div className="plan">
      <ol aria-live="polite" aria-atomic="true">
        {dayPlan(start).map(({time,title})=><li key={title}><time>{time}</time>{title}</li>)}
      </ol>
      <p className="note" aria-live="polite">{scheduleNote(start)}</p>
    </div>
    <p className="schedule-signature">У хорошего сценария есть структура. <em>Но нет обязательных правил <span aria-hidden="true">🤘</span></em></p>
  </section>;
}
