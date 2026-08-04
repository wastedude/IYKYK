# IYKYK — Kenyan Charades

> A phone-on-forehead Kenyan word-guessing party game built as a Progressive Web App.

Players place their phone on their forehead, screen facing out. Their team sees a Kenyan word or phrase and describes it without saying it. Tilt forward to mark it **correct**, tilt back to **pass**.

---

## Project Structure

```
IYKYK/
├── unajua/          # React + Vite app source
│   ├── src/
│   │   ├── components/
│   │   │   ├── game/       # WordCard, Timer, ScoreBoard, TiltOverlay
│   │   │   ├── screens/    # Home, Setup, Category, Ready, Game, RoundEnd, GameEnd
│   │   │   └── ui/         # Button, Card, ThemeToggle
│   │   ├── data/decks/     # 5 Kenyan word decks (40+ words each)
│   │   ├── hooks/          # useTilt, useTimer, useTheme
│   │   ├── store/          # Zustand game store
│   │   ├── types/
│   │   └── utils/
│   └── ...
├── UNAJUA_SPEC.md   # Original build spec
└── README.md
```

## Quick Start

```bash
cd unajua
npm install
npm run dev
```

See [`unajua/README.md`](./unajua/README.md) for full documentation.

---

*Built for Kenya. Sawa sawa? Cheza! 🇰🇪*
