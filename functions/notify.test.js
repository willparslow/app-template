// Tests for notify.js. Run: cd functions && npm test   (no Firebase needed)
const test = require('node:test');
const assert = require('node:assert');
const { notificationsFor, remindersFor } = require('./notify');

const now = Date.now();
const base = {
  name: 'The Smiths', memberEmails: ['will@x.com', 'sam@x.com'],
  members: { will_x_com: { name: 'Will Parslow' }, sam_x_com: { name: 'Sam' } },
  items: { a: { name: 'Milk', done: false, by: 'will_x_com', at: now - 1000 } },
};
const clone = (o) => structuredClone(o);

test('an item added by Sam tells everyone else', () => {
  const after = clone(base); after.items.b = { name: 'Eggs', done: false, by: 'sam_x_com', at: now };
  const n = notificationsFor(base, after, now);
  assert.equal(n.length, 1);
  assert.equal(n[0].title, 'Sam added Eggs');
  assert.equal(n[0].exceptKey, 'sam_x_com');
  assert.equal(n[0].type, 'activity');
});

test('ticking off an item', () => {
  const after = clone(base); Object.assign(after.items.a, { done: true, doneBy: 'sam_x_com', doneAt: now });
  const n = notificationsFor(base, after, now);
  assert.equal(n.length, 1);
  assert.equal(n[0].title, 'Sam ticked off Milk');
});

test('old offline changes, deletions and renames send nothing', () => {
  let after = clone(base); after.items.c = { name: 'Old', by: 'sam_x_com', at: now - 7 * 3600e3 };
  assert.equal(notificationsFor(base, after, now).length, 0);
  after = clone(base); delete after.items.a;
  assert.equal(notificationsFor(base, after, now).length, 0);
  after = clone(base); after.name = 'New name';
  assert.equal(notificationsFor(base, after, now).length, 0);
});

test('the 6pm reminder', () => {
  assert.equal(remindersFor(base, {}, { hour: 18, weekday: 5, date: '2026-12-04' }).length, 1);
  assert.equal(remindersFor(base, {}, { hour: 9, weekday: 5, date: '2026-12-04' }).length, 0);
  const empty = clone(base); empty.items.a.done = true;
  assert.equal(remindersFor(empty, {}, { hour: 18, weekday: 5, date: '2026-12-04' }).length, 0);
});
