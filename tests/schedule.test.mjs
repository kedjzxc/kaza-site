import test from 'node:test';
import assert from 'node:assert/strict';
import { ceremonyTimes, dayPlan, scheduleNote } from '../lib/schedule.ts';

const times = start => dayPlan(start).map(item=>item.time);

test('С 14:00 до 15:30 фуршет начинается за 45 минут до церемонии', () => {
  assert.deepEqual(ceremonyTimes, [840,870,900,930,960,990,1020,1050,1080,1110,1140]);
  assert.deepEqual(times(840), ['13:15','14:00','14:30','17:00','18:30']);
  for (const start of ceremonyTimes.slice(0,4)) {
    assert.ok(scheduleNote(start).startsWith('В ' + times(start)[0] + ' начнётся фуршет.'));
  }
  assert.match(scheduleNote(960), /час на неспешные/);
  assert.match(scheduleNote(1050), /час на неспешные/);
  assert.match(scheduleNote(1080), /полчаса/);
});

test('Для дневной церемонии сохраняется время на фото, для вечерней пауза короче', () => {
  assert.deepEqual(times(960), ['15:15','16:00','16:30','17:30','19:00']);
  assert.deepEqual(times(1080), ['17:15','18:00','18:30','19:00','20:00']);
  assert.deepEqual(times(1140), ['18:15','19:00','19:30','20:00','21:00']);
  assert.match(scheduleNote(1140), /до церемонии/);
});

test('Для всех 11 вариантов ужин начинается не раньше 17:00, события идут по порядку', () => {
  let lastDinner = 0;
  for (const start of ceremonyTimes) {
    const plan = dayPlan(start);
    const minutes = plan.map(({ time }) => {
      assert.match(time, /^([01]\d|2[0-3]):[0-5]\d$/);
      const [h,m] = time.split(':').map(Number);
      return h * 60 + m;
    });
    const dinner = minutes[3];
    assert.equal(plan[3].title, 'Ужин');
    assert.deepEqual(minutes.slice(0,3), [start - 45, start, start + 30]);
    assert.ok(dinner >= Math.max(17*60, start + 60, lastDinner));
    assert.ok(minutes[4] >= dinner + 60);
    lastDinner = dinner;
  }
});
