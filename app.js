// ------------------------------------------------------------------
//  YOUR APP GOES HERE. This example is a shared shopping-style list,
//  small on purpose, to show the pattern every app follows:
//
//    1. newData()   the starting document for a new space
//    2. normalize() fill in anything missing from older documents
//    3. views       one function per tab in app.config.js, returning HTML
//    4. actions     what each data-action="…" button or form does
//    5. update()    the only way to change data: small field changes
//
//  Everything else (sign-in, invites, offline, syncing, Settings, updates,
//  notifications) comes from core/ and is the same in every app.
//
//  Data shape (one document per space):
//    items: { [id]: { name, done, by, at, doneBy?, doneAt? } }
//  Each item has its own key, so two phones adding at once never clash.
// ------------------------------------------------------------------
import { startApp, ctx, update, openSheet, closeSheet, openConfirm } from './core/framework.js';
import { DEL, esc, rid, toast, plural } from './core/util.js';

const items = () => Object.entries(ctx.S.items).map(([id, it]) => ({ id, ...it }));
const nameOf = (key) => ctx.S.members?.[key]?.name || 'Someone';

startApp({
  newData: () => ({ items: {} }),

  normalize(d) { d.items ||= {}; return d; },

  views: {
    list() {
      const todo = items().filter((i) => !i.done).sort((a, b) => a.at - b.at);
      const done = items().filter((i) => i.done).sort((a, b) => b.doneAt - a.doneAt);
      const row = (i) => `<div class="row item ${i.done ? 'done' : ''}">
        <button class="tick" data-action="toggle" data-id="${i.id}" aria-pressed="${!!i.done}" aria-label="${i.done ? 'Untick' : 'Tick'} ${esc(i.name)}"></button>
        <button class="main plain" data-action="edit" data-id="${i.id}">${esc(i.name)}<small>${i.done ? `Ticked by ${esc(nameOf(i.doneBy))}` : `Added by ${esc(nameOf(i.by))}`}</small></button></div>`;
      return `<form class="add" data-action="add">
          <label class="sr" for="new-item">New item</label>
          <input class="field" id="new-item" name="name" placeholder="Add something…" autocomplete="off" maxlength="80" required>
          <button class="btn primary">Add</button></form>
        <section><div class="sec"><h2>To get</h2><span class="hint">${plural(todo.length, 'item')}</span></div>
          <div class="card">${todo.map(row).join('') || '<p class="hint pad">Nothing on the list.</p>'}</div></section>
        ${done.length ? `<section><div class="sec"><h2>Got</h2><button class="link" data-action="clear-done">Clear</button></div>
          <div class="card">${done.map(row).join('')}</div></section>` : ''}`;
    },
  },

  sheets: {
    edit(s) {
      const it = ctx.S.items[s.id];
      if (!it) return '<p>That item has gone.</p>';
      return `<h2>Edit item</h2><form class="col" data-action="rename-item" data-id="${s.id}">
        <input class="field" id="item-name" name="name" value="${esc(it.name)}" maxlength="80" required>
        <button class="btn primary">Save</button></form>
        <button class="btn ghost danger" data-action="delete-item" data-id="${s.id}">Delete</button>`;
    },
  },

  actions: {
    add(form, ev, f) {
      const name = f.name.trim(); if (!name) return;
      update({ [`items.${rid()}`]: { name, done: false, by: ctx.me.key, at: Date.now() } });
      form.reset(); document.getElementById('new-item')?.focus();
    },
    toggle(el) {
      const id = el.dataset.id, it = ctx.S.items[id]; if (!it) return;
      update(it.done
        ? { [`items.${id}.done`]: false, [`items.${id}.doneBy`]: DEL, [`items.${id}.doneAt`]: DEL }
        : { [`items.${id}.done`]: true, [`items.${id}.doneBy`]: ctx.me.key, [`items.${id}.doneAt`]: Date.now() });
    },
    edit(el) { openSheet({ type: 'edit', id: el.dataset.id }); },
    'rename-item'(form, ev, f) { update({ [`items.${form.dataset.id}.name`]: f.name.trim() }); closeSheet(); },
    'delete-item'(el) { const id = el.dataset.id; closeSheet(); update({ [`items.${id}`]: DEL }); toast('Deleted'); },
    'clear-done'() {
      const done = items().filter((i) => i.done);
      openConfirm('Clear the ticked items?', `${plural(done.length, 'item')} will be removed.`, 'Clear', () => {
        update(Object.fromEntries(done.map((i) => [`items.${i.id}`, DEL])));
      });
    },
  },
});
