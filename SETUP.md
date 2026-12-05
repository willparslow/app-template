# Shared List: setup guide

About 20 minutes, all doable on a phone. Until step 2 is done the app works in local mode (this phone only).

## 1. Create the Firebase project (about 8 min)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and sign in with your Google account.
2. **Create a project**. Name it after the app. Google Analytics isn't needed.
3. **Build → Authentication → Get started.** Turn on **Google**, and **Email/Password** if `app.config.js` uses email.
4. **Authentication → Settings → Authorised domains → Add domain**: `yourname.github.io`.
5. **Build → Firestore Database → Create database.** Pick a location near you (`europe-west2` is London) and start in **production mode**.
6. **Firestore → Rules.** Delete what's there and paste in `rules/shared.rules` (or `rules/personal.rules` for a personal app). Replace `ADMIN_EMAIL` with your email in lower case, keeping the quotes. **Publish.**

Use a separate Firebase project for each app, so pasting one app's rules never breaks another.

## 2. Get the app's Firebase config (about 2 min)

1. **Project settings** (the cog) → **Your apps** → the **</>** web icon. Name it anything; skip Hosting.
2. Copy the `firebaseConfig = { … }` part.
3. In this repo on GitHub, open `firebase-config.js`, tap the pencil, and replace `export const firebaseConfig = null;` with what you copied (keep `export const` in front). Commit.

## 3. Put it on GitHub Pages (about 5 min)

1. In the repo: **Settings → Pages**. Source: **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
2. After a minute or two the address appears at the top, like `https://yourname.github.io/shared-list/`.

## 4. Set up each phone (about 2 min each)

1. Open the address in **Safari** (iPhone) or **Chrome** (Android) with signal.
2. Add it to the home screen: iPhone **Share → Add to Home Screen**; Android **⋮ → Install app**.
3. Open it from the icon and sign in. It stays signed in, even offline.
4. The first person (the admin) can start straight away. Everyone else needs an invite: see Settings in the app.

## Updating the app later

Change the files on GitHub, and bump `VERSION` at the top of `sw.js` (for example `shared-list-v2`). Phones download the new version in the background and show an **Update** banner.

## Backups

Settings → **Download a backup** saves everything as a file.

## Notifications (optional, about 20 minutes once)

Notifications need a small program (a Cloud Function) running in Firebase. That needs Firebase's pay-as-you-go **Blaze** plan; at this size it normally stays within the free allowance, but set a budget alert to be sure.

### In Firebase

1. Upgrade the project to **Blaze** (bottom left of the console) and set a budget alert (for example £1).
2. **Project settings → Cloud Messaging → Web Push certificates → Generate key pair.** Copy the key (it starts with B) into `vapidKey` in `firebase-config.js`.
3. In `app.config.js`, set `push.enabled` to `true`. In `sw.js`, bump `VERSION`.

### Deploy the sender (once, and again whenever `functions/` changes)

1. Put your Firebase project ID in `.firebaserc`, and check `functions/config.js` (region, app address, which kinds of notification).
2. Open [shell.cloud.google.com](https://shell.cloud.google.com) (it works on a phone), then run:
   ```
   git clone https://github.com/yourname/shared-list.git && cd shared-list && bash scripts/deploy-push.sh
   ```
3. If it asks you to sign in, follow the link, sign in with the same Google account, and paste the code back.

### On each phone

Settings → **Notifications** → **Turn on notifications**. On an iPhone this only works from the home-screen app.
