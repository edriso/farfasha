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
2. Each round draws one card. A random player starts (everyone gets a fair share of starts), then
   the phone goes to the person on their right. Each turn has two choices: «خلصت» or «هعدّي».
   «كارت تاني» swaps the card, but only before anyone has answered.
3. Besides regular questions there are a few card types: «مين فينا؟» (everyone points at once),
   «توقع إجابتي», «اسألني أنت», «علمني حاجة», «احكيلنا حكاية» and «كلمة حلوة».
4. Around 30 minutes in, the group is offered the optional «أنا دلوقتي واللي نفسي أبقاه» round
   (or start it anytime from the 🌱 button): five gentle prompts, each person picks what to talk about.
5. Around 45 minutes, a one-time prompt suggests wrapping up. The closing: everyone shares something
   nice they discovered, then the group picks something to do together next time.

The screen stays awake during play, and the game works offline after a single visit.

## Where things live

- `src/data/questions.js` — the question bank (Egyptian Arabic), grouped by category and card type.
- `src/data/categories.js` — categories, card types, time-based stages, the special round, activities.
- `src/game/engine.js` — reducer, question picker, starter rotation.

Stages follow the clock: «فكها شوية», «نعرف بعض أكتر», «من تجربتي», «قبل ما نقوم». Cards never repeat
within a session or repeat a category back to back. Over an hour the mix comes out around
80% light / 20% deeper.
