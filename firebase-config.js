// Paste your Firebase web app config here (see SETUP.md, step 2).
// While this is null the app runs in local mode: saved on this phone only, no sign-in, no syncing.
// (You can also add ?local to the address to try local mode with a config in place.)
//
// It will look like this:
// export const firebaseConfig = {
//   apiKey: "AIza...",
//   authDomain: "my-app-12345.firebaseapp.com",
//   projectId: "my-app-12345",
//   storageBucket: "my-app-12345.firebasestorage.app",
//   messagingSenderId: "1234567890",
//   appId: "1:1234567890:web:abc123"
// };
// These values aren't secret: the rules in /rules are what keep data private. Use one Firebase
// project per app, so each app's rules can be pasted in whole without breaking another app.
export const firebaseConfig = null;

// Push notifications: Firebase console → Project settings → Cloud Messaging → Web Push certificates →
// the "Key pair" (a long string starting with B). Leave as null to keep notifications switched off.
export const vapidKey = null;

// Firebase library version loaded from Google's CDN (cached for offline use by sw.js).
// Change it here only: the service worker reads it from this file.
export const FIREBASE_VERSION = '10.14.1';
