# فرفشة — Farfasha

نضحك، نعرف بعض، ونقرب من بعض ❤️

A mobile-first social card game for one phone passed around a group. React + Tailwind, no backend,
no accounts, no scoring. Game state lives in `sessionStorage` only, so a refresh mid-game survives
and nothing outlives the tab.

```bash
npm install
npm run dev      # http://localhost:5173/farfasha/
npm run build    # static site in dist/
```

## How it plays

1. Players enter their names in seating order.
2. Each round draws one question; a random player starts, then the phone goes to the person on
   their right until everyone has had a turn. Anyone can pass, and deeper questions say so.
3. «سؤال تاني» swaps the question, «السؤال اللي بعده» jumps to a new round, «إنهاء» goes to the closing.
4. Closing: everyone shares something nice they discovered, then the group picks an activity to do
   together.

## Where things live

- `src/data/questions.js` — the question bank (~190, Egyptian Arabic), grouped by category.
- `src/data/categories.js` — category look, per-stage weights, closing activities.
- `src/game/engine.js` — reducer and question picker.

Questions ramp from light to deeper as the session goes on (by time, or by rounds in small groups),
never repeat within a session, and never repeat a category back to back. Over a full session the
mix comes out around 70% light / 30% deeper.
