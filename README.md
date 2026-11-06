# Fa-Boo-Lous Food Adventure

A complete, browser-local Halloween maths game built with React, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Run

```sh
npm install
npm run dev
```

Open the Vite URL (normally http://localhost:5173). `npm run build` checks TypeScript and creates the static `dist/` site.

## Verify

```sh
npm test
npx playwright install chromium
npm run dev -- --port 5173
# In a separate terminal:
npm run test:e2e
```

The browser tests exercise all eight missions, the four pizza scenarios, incorrect attempts, hints, hard-mode leftovers, practice, persistence, reset, mobile layout and the budget finale.

## Learning design

`src/spec.json` preserves the supplied specification. The adventure uses its original questions and answers. Easy supplies a visible initial strategy; Medium requires independent planning; Hard adds explicit leftover calculations. No mode has a countdown. Practice generates different, mathematically valid quantities and does not change saved adventure scores. Every activity supports keyboard/touch; the cake basket also accepts drag-and-drop.

Stars: three for an independent first attempt, two after hints, one after retrying. Coins follow the supplied 100/60/40 rule plus 20 without hints. Best completed results persist; replay cannot reduce earned rewards. Pizza counts as one mission with four required scenarios. An optional hint sequence ends with a worked method.

The final challenge requires cakes, crisp servings and two pizza slices for each guest, using minimum whole packs. Prices are explicitly fictional and teacher-editable. Its budget is the minimum plan cost plus five coins, so edited prices always leave a feasible challenge. Easy/Medium/Hard use 12/20/28 guests respectively.

## Privacy and storage

No accounts, backend, analytics or personal information. Progress and teacher settings use `faboolous-v1` in localStorage on this browser. Teacher results show the best completed run per mission, not cross-device or class-wide tracking. Reset clears progress and restores settings. If browser storage is unavailable, play continues with a visible notice. Fonts fall back locally if the Google Fonts stylesheet cannot load.

## Project structure

- `src/App.tsx`: screens, navigation, progress, teacher controls and budget finale
- `src/Activity.tsx`: eight interactive activities and accessible controls
- `src/game.ts`: content, maths, scoring, practice and persistence
- `src/Scene.tsx`: original vector monster and progressive party scene
- `src/style.css`: responsive visual system and reduced-motion/print styles
