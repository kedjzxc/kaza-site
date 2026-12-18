import test from 'node:test';
import assert from 'node:assert/strict';
import { dayPlan, scheduleNote } from '../lib/schedule.ts';

const times = start => dayPlan(start).map(item=>item.time);

test('После полуденной церемонии есть обед и прогулка до ужина', () => {
  assert.deepEqual(times(720), ['11:15','12:00','12:30','17:00','18:30']);
  assert.match(scheduleNote(720), /13:00.*обед.*14:00.*прогулку/);
  assert.match(scheduleNote(810), /14:30.*обед/);
  assert.match(scheduleNote(840), /15:00.*фуршет/);
  assert.match(scheduleNote(900), /16:00.*фуршет/);
  assert.doesNotMatch(scheduleNote(930), /фуршет|обед/);
});

test('Для дневной церемонии сохраняется время на фото, для вечерней пауза короче', () => {
  assert.deepEqual(times(960), ['15:15','16:00','16:30','17:30','19:00']);
  assert.deepEqual(times(1080), ['17:15','18:00','18:30','19:00','20:00']);
  assert.deepEqual(times(1140), ['18:15','19:00','19:30','20:00','21:00']);
  assert.match(scheduleNote(1140), /до церемонии/);
});

test('Для всех 15 вариантов ужин начинается не раньше 17:00, события идут по порядку', () => {
  let lastDinner = 0;
  for (let start = 720; start <= 1140; start += 30) {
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
