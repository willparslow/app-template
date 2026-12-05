// Settings for the notification sender. Keep in step with app.config.js.
module.exports = {
  // Must match your Firestore database's location (Firebase console → Firestore Database, shown at the top).
  // europe-west2 = London. If yours says eur3 use 'europe-west1'; if it says nam5 use 'us-central1'.
  REGION: 'europe-west2',

  // Where the app lives, so tapping a notification opens it
  APP_URL: 'https://willparslow.github.io/your-app/',

  // Same as APP.space and APP.collection ('users' for personal apps)
  SPACE: 'shared',
  COLLECTION: 'spaces',

  // Which kinds of notification this app sends (see notify.js):
  ACTIVITY: true,     // when a space document changes: "Sam ticked off Milk"
  REMINDERS: false,   // checked once an hour: "You haven't trained since Monday"
  TIME_ZONE: 'Europe/London',
};
