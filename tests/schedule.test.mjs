import test from 'node:test';
import assert from 'node:assert/strict';
import { dayPlan } from '../lib/schedule.ts';

test('После переноса церемонии весь день сдвигается на тот же интервал',()=>{
  assert.deepEqual(dayPlan(960).map(item=>item.time), ['15:15','16:00','16:30','17:30','19:00']);
  assert.deepEqual(dayPlan(720).map(item=>item.time), ['11:15','12:00','12:30','13:30','15:00']);
  assert.deepEqual(dayPlan(1140).map(item=>item.time), ['18:15','19:00','19:30','20:30','22:00']);
});
