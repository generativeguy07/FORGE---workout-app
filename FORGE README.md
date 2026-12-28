# FORGE — Strength, Hybrid & Mobility Tracker

A single-file, mobile-first fitness and training web application featuring a scroll-reactive 3D Three.js black-smoke backdrop, multi-discipline workout programming, a guided countdown workout player with Screen Wake Lock, and real-time cloud persistence via Firebase.

## Highlights & Features

- **Multi-Track Training Hub**
  - **Build Muscle**: Weekly split (Push A, Pull A, Legs A, Push B, Pull B, Legs B, and Rest) with warm-up routines, pull-up/chin-up progression counters, ab roller stages, Monday bodyweight logging, and daily protein tracking.
  - **Hybrid**: Strength and endurance sessions (VO2 max intervals, Zone 2 runs, long runs/rucks).
  - **Running**: Aerobic base, Norwegian 4×4 intervals, plyometrics, threshold blocks, and pacing notes.
  - **Calisthenics**: Planche/90° hold ladder and skill milestones.
  - **Train to Fight**: Footwork, defensive drills, fight mobility, Russian kicks, and conditioning rounds.
  - **Stretch**: Timed decompression and mobility flows.
  - **Diet**: Daily nutrition and cleanse checklist with custom item support.
  - **Resources**: Curated training links plus support for saving/uploading lightweight files.
- **Guided Countdown Workout Player**
  - Full-screen step-by-step countdown rings, rest timers, audio cues, and **Screen Wake Lock API** integration to keep the display awake during active sessions.
- **Profile & Records**
  - Dedicated profile view with customizable display name (independent of email parsing) and a collapsible **Records** history of completed sessions.
- **Authentication & Cloud Sync**
  - Email/Password sign-up and sign-in with OAuth provider buttons (Google, Microsoft, GitHub) and clear fallback messaging to email sign-in when third-party providers are unavailable.
  - Real-time Firestore state synchronization per authenticated user (`users/{uid}/appData/forgeState`).
- **3D Scroll-Driven Visuals**
  - Full-viewport manga artwork backdrop paired with a Three.js rising black-smoke and crimson-tinted plume layer driven by scroll velocity and position.

## Tech Stack

- **Markup & Styling**: HTML5, Tailwind CSS (CDN), custom CSS glassmorphism & crimson/obsidian theme tokens.
- **3D Graphics & Animation**: Three.js (`r128`, `WebGLRenderer`, procedural `CanvasTexture` smoke plumes, scroll-linked parallax).
- **Icons**: Lucide Icons (`lucide@latest`).
- **Client Logic**: Vanilla JavaScript (ES Modules).
- **Authentication**: Firebase Authentication (`firebase/auth` v11.6.1).
- **Database & Sync**: Cloud Firestore (`firebase/firestore` v11.6.1, Spark free tier).
- **Media Hosting**: Cloudinary (background artwork, FORGE emblem, and icons).
- **Hosting / Deployment**: GitHub Pages (static single-file hosting).

## Repository Structure

```text
forge/
├── index.html   # Self-contained application (HTML, CSS, Three.js, Firebase logic)
└── README.md    # Project documentation
```

## Setup & Deployment (GitHub Pages)

1. **Add the App File**: Upload the single-file app as `index.html` in the root of your repository.
2. **Configure Firebase (Free Spark Plan)**:
   - Enable **Email/Password** under **Authentication → Sign-in method** (and optionally configure Google, Microsoft, or GitHub).
   - Create a **Firestore Database** and apply per-user security rules:
     ```rules
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /users/{userId}/{document=**} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
       }
     }
     ```
   - Add your GitHub Pages domain (`<username>.github.io`) under **Authentication → Settings → Authorized domains**.
3. **Publish**: In GitHub **Settings → Pages**, deploy from the `main` branch and `/ (root)` folder.
4. **Mobile Install**: Open the live `https://` URL in a mobile browser and choose **Add to Home Screen**.

## Notes

- Open the app over **HTTPS** (such as GitHub Pages) rather than `file://` or `content://` so ES modules, Firebase Auth, and Screen Wake Lock function properly.