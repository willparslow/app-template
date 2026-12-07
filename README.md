# App template

The shared starting point for our phone apps (Meal Planner, Scrubber Duckies, Worth It, Prep Pal and whatever comes next). Each app is a plain web app on GitHub Pages that installs to the home screen, works with no signal, and syncs through Firebase. No build step, nothing to install.

The example in `app.js` is a small shared list. Replace it with your app.

## What's in it

| File | What it is | Changes per app? |
|---|---|---|
| `app.config.js` | The switches: name, shared or personal, how people join, sign-in methods, tabs, notifications | **Yes** |
| `app.js` | Your app: its data, screens and buttons | **Yes** |
| `styles.css` | Your app's colours and its own screens | **Yes** |
| `index.html`, `manifest.webmanifest`, `icons/` | Name, colours and icon | **Yes** (name and colours only) |
| `firebase-config.js` | Your Firebase project's details | **Yes** (paste in) |
| `sw.js` | Offline support and notifications | Only `VERSION` and `APP_FILES` at the top |
| `core/` | Sign-in, invites, syncing, Settings, updates, notifications, base styles | **No.** Improve it here, then copy it out |
| `rules/` | Firestore security rules, one file per kind of app | Fill in your email when pasting |
| `functions/` | The notification sender (optional) | `config.js` and `notify.js` only |
| `SETUP.md` | Step-by-step setup, written to be followed on a phone | Rename the app |

## Starting a new app

1. On GitHub, mark this repo as a template (Settings → Template repository), then **Use this template → Create a new repository**.
2. Edit `app.config.js`: name, prefix, `space`, `joining`, `spaceWord`, tabs.
3. Change the name and colours in `index.html`, `manifest.webmanifest` and `styles.css`, and replace the icons.
4. Write your app in `app.js` (see the comments at the top of it).
5. Set `VERSION` in `sw.js` to `your-app-v1`, and add any new files to `APP_FILES`.
6. Follow `SETUP.md`. Until `firebase-config.js` is filled in, the app runs in local mode, so you can try it straight away.

## The choices

**Shared or personal** (`space`). Shared apps keep one document per group (a family, a house) and people join by email invite. Personal apps keep one private document per person. Pick the rules file that matches.

**Who can start** (`joining`). Shared: `admin-codes` (you hand out single-use codes) or `open`. Personal: `user-invites` (people already using it make single-use invite links) or `open`. For `open`, also switch `openSignup()` to `true` in the rules.

**Sign-in** (`signIn`). Google, email and password, or both. Email accounts must confirm their address before they get in.

**Notifications** (`push`). Off by default. See below.

## Optional hooks

Beyond `newData`, `views` and `actions`, `startApp()` takes a few optional hooks (all documented at the top of `core/framework.js`):

- `settings()`, `headerExtra()`, `subtitle()`, `logo(size)`: add to the Settings tab and header, or replace the logo.
- `onData(S, prev)`: runs when a new copy of the data arrives (for "Sam just did X" toasts, or tidying old entries).
- `messages: { invite(email, S), code(code) }`: the invite text people copy and send.
- `starter`: lets the admin publish their own list for new spaces to start from, like Meal Planner's starter meals. Give it `label`, `describe(info)`, `adminHint` and `toDoc(S)`; `newData(me, { starter, wantsStarter })` then receives the published copy.
- Text boxes and dropdowns with `data-action` run their action when changed, with the new value as the third argument.
- **Swipeable rows**: wrap a row with `swipeable(rowHTML, { id, right, left })` from `core/swipe.js`, like Mail and Gmail. Swiping left-to-right runs `right.action`, right-to-left runs `left.action` (each `{ action, label, icon, color, away }`; `away: true` slides the row off first, for things that leave the list). The row still works as a normal tap, and up-and-down scrolling is untouched. Scrubber Duckies uses it for "done" and "not needed today".

## How data is saved (the same in every app)

Each space is one Firestore document. The app listens to it, and changes it with small field updates:

```js
update({ [`items.${id}.done`]: true });       // set one field
update({ [`items.${id}`]: DEL });              // delete one
update({ [`score.${me.key}`]: INC(1) });       // add to a number safely
```

Because each change touches only its own fields, two phones editing at once both keep their changes, and changes made with no signal are sent when signal returns. Give things their own keys (`items.abc`) rather than keeping them in arrays, so they can be changed one at a time.

The pill in the header always shows one of: **Synced**, **Saving…**, **Offline · saved here**, **Not saving** (with the reason), or **On this phone** (local mode).

## Local mode

With no Firebase config, or with `?local` on the end of the address, everything is saved on that phone only and there's no sign-in. To try sharing on one computer, open a second tab with `?local&as=sam@test`, invite `sam@test` from the first tab, and join from the second.

## Notifications (optional)

Turn on `push.enabled` in `app.config.js`, add the `vapidKey` to `firebase-config.js`, then deploy the function in `/functions` (SETUP.md, "Notifications"). Two kinds:

- **Activity**: sent when the space changes, to everyone except whoever made the change. Write `notificationsFor(before, after)` in `functions/notify.js`.
- **Reminders**: checked once an hour, in each person's own time zone. Write `remindersFor(space, person, local)`, and set `REMINDERS: true` in `functions/config.js`. This is the useful kind for personal apps.

People choose which topics they want in Settings → Notifications. The topics are listed in `app.config.js`. Test `notify.js` with `cd functions && npm test`.

## Improving the template

Fix or improve shared behaviour in `core/` here first, then copy the `core/` folder into each app (and bump each app's `VERSION`). Because `core/` is identical everywhere, copying it is safe.
