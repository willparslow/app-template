// YOUR APP'S NOTIFICATIONS. The only file in /functions that differs between apps.
// Both functions are pure (no Firebase calls), so they can be tested on their own: npm test.
//
// A notification is:
//   { type: 'activity',                 one of the topic ids in APP.push.topics (people can switch each off)
//     to: 'others' | 'everyone',        'others' skips the person whose key is in exceptKey
//     exceptKey: 'will_x_com',          who made the change (members' keys are their email with _ for symbols)
//     title: '…', body: '…',
//     tag: 'item-abc' }                 a new notification with the same tag replaces the old one

// Changes made while a phone was offline sync later; don't announce anything older than this.
const MAX_AGE_MS = 6 * 60 * 60 * 1000;
const firstName = (s) => String(s || '').trim().split(/\s+/)[0] || 'Someone';

/**
 * Called whenever a space document changes. Compare before and after; return what to send.
 * Example (the Shared List): an item added or ticked off by someone else.
 */
function notificationsFor(before, after, now = Date.now()) {
  if (!before || !after) return [];
  const out = [];
  const nameOf = (key) => firstName(after.members?.[key]?.name || before.members?.[key]?.name);
  const list = after.name || 'The list';
  for (const [id, it] of Object.entries(after.items || {})) {
    const was = (before.items || {})[id];
    if (!was && now - (it.at || 0) < MAX_AGE_MS) {
      out.push({ type: 'activity', to: 'others', exceptKey: it.by, tag: `item-${id}`,
        title: `${nameOf(it.by)} added ${it.name}`, body: list });
    } else if (was && !was.done && it.done && now - (it.doneAt || 0) < MAX_AGE_MS) {
      out.push({ type: 'activity', to: 'others', exceptKey: it.doneBy, tag: `item-${id}`,
        title: `${nameOf(it.doneBy)} ticked off ${it.name}`, body: list });
    }
  }
  return out;
}

/**
 * Called once an hour for each person with notifications on (when REMINDERS is true in config.js).
 * `local` is the time where they are: { hour: 0-23, weekday: 0 (Sun) - 6, date: '2026-12-05' }.
 * Return the reminders due this hour; usually that means checking local.hour.
 * Example: at 6pm, if anything is still on the list.
 */
function remindersFor(space, person, local) {
  if (local.hour !== 18) return [];
  const left = Object.values(space.items || {}).filter((i) => !i.done).length;
  if (!left) return [];
  return [{ type: 'reminders', to: 'everyone', tag: `reminder-${local.date}`,
    title: `${left} thing${left === 1 ? '' : 's'} still on the list`, body: 'Passing a shop on the way home?' }];
}

module.exports = { notificationsFor, remindersFor };
