# FORGE

Strength, hybrid and mobility training web app with a guided workout timer.

## Features
- Daily plans: muscle building, hybrid, running, calisthenics, fight training, stretching
- Guided set and rest timer
- Progress benchmarks, weigh-ins, diet checklist, workout records
- Email sign-in with cloud sync (Firebase), or local demo mode

## Stack
HTML, Tailwind CSS (CDN), JavaScript modules, Three.js, Lucide, Firebase Auth and Firestore

## Run locally
The app uses JavaScript modules, so opening `index.html` directly will not work.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Firebase setup
1. Create a Firebase project and put its web config in `js/firebase-config.js`.
2. Enable Email/Password under Authentication.
3. Create a Firestore database and publish the contents of `firestore.rules`.
4. Add your site's domain under Authentication > Settings > Authorized domains.

## Deploy on GitHub Pages
Repository Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`.

## Structure
```
index.html              markup
css/styles.css          styles
js/app.js               app logic
js/data.js              workout and diet plans
js/firebase-config.js   Firebase settings
firestore.rules         database security rules
```

## Disclaimer
General fitness information, not medical advice.

## License
MIT
