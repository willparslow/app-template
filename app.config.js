// ------------------------------------------------------------------
//  The switches for this app. Every choice that differed between
//  Meal Planner, Scrubber Duckies, Worth It and Prep Pal lives here,
//  so the files in core/ stay identical across every app.
//
//  If you change `space`, `joining` or `push`, paste the matching rules
//  file into Firebase again (see SETUP.md), and keep sw.js in step.
// ------------------------------------------------------------------
export const APP = {
  name: 'Shared List',          // shown in headers and on sign-in
  shortName: 'List',            // under the home-screen icon (also set in manifest.webmanifest)
  prefix: 'sl',                 // short, unique per app: keys on the phone are `${prefix}.something`
  adminName: 'Will',            // who hands out invite codes ("Ask Will for a code")
  // codeWords: ['DUCK', 'SUDS'], // optional: words for invite codes (DUCK-7K2Q9). Short, at least 3 letters.

  // Who the data belongs to:
  //   'shared'   one document per group (family, house), people invited by email   → rules/shared.rules
  //   'personal' one private document per person                                    → rules/personal.rules
  space: 'shared',
  spaceWord: 'list',            // what a space is called in the app: "family", "house", "list"…
  // spaceWordPlural: 'lists',   // only needed when adding an s is wrong (family → families)

  // Who can start using it:
  //   shared:   'admin-codes' (new groups need a code from the admin) | 'open' (anyone signed in)
  //   personal: 'user-invites' (people already in it make single-use invite links) | 'open'
  // 'open' also needs openSignup() switched to true in the rules file.
  joining: 'admin-codes',

  // Sign-in methods, in the order shown. 'email' adds email + password with a verification email.
  signIn: ['google', 'email'],

  // Firestore collection that holds the spaces. Shared default: 'spaces'; personal is always 'users'.
  // Existing apps keep their old name here ('households', 'homes') so no data has to move.
  collection: 'spaces',

  // Bottom tabs: id → what the app's views object renders. 'settings' is supplied by core.
  tabs: [
    { id: 'list', label: 'List', icon: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/></svg>' },
    { id: 'settings', label: 'Settings', icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>' },
  ],

  // Push notifications (optional module). Needs vapidKey in firebase-config.js and the
  // Cloud Function in /functions deployed (SETUP.md, "Notifications").
  // Each topic is a switch people see in Settings → Notifications; the function tags
  // every notification with one of these ids.
  push: {
    enabled: false,
    topics: {
      activity: { label: 'When someone else changes the list', hint: 'Items added or ticked off', on: true },
      reminders: { label: 'Reminders', hint: 'A nudge when something’s due', on: true },
    },
  },
};
