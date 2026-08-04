# IYKYK — Kenyan Charades

> A phone-on-forehead Kenyan word-guessing party game built as a Progressive Web App.

---

## What It Does

Players place their phone on their forehead, screen facing out. Their team sees a Kenyan word or phrase and describes it without saying it. Tilt forward to mark it **correct**, tilt back to **pass**. The round ends when the timer hits zero. Points are tallied per team across all rounds.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State | Zustand |
| PWA | `vite-plugin-pwa` + Workbox |
| Motion | Framer Motion |
| Icons | Lucide React |

---

## Getting Started

```bash
cd unajua
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run Oxlint |

---

## Word Decks

Five built-in Kenyan-themed decks (40+ words each):

- 🗣️ **Sheng & Slang** — Kenyan street language
- 🌆 **Nairobi Fiti** — Streets, estates, and landmarks
- ⭐ **Watu Maarufu** — Kenyan celebrities and icons
- 🍲 **Chakula cha Kenya** — Dishes, snacks, and drinks
- 🗺️ **Tembea Kenya** — Counties and attractions nationwide

---

## Gameplay

1. Set up teams and choose round settings
2. Pick your word decks
3. Place the phone on your forehead — screen facing your team
4. Tilt forward (✅) to mark correct, tilt back (❌) to pass
5. Timer runs out → round ends → scores tallied
6. Most points after all rounds wins

Manual ✅ / ❌ buttons are available as fallback for devices without a gyroscope.

---

## PWA

The app is installable as a PWA. After building, deploy to Firebase Hosting (or any static host over HTTPS) and it will be installable from the browser.

```bash
npm run build
firebase deploy
```

---

*Built for Kenya. Sawa sawa? Cheza! 🇰🇪*
