# Curioport

**Open a lesson. Open a world.** Interactive lessons for curious classrooms.

Curioport brings interactive English and maths lessons together in one library: presentations, conversations, team quizzes, worksheets, workshops and teacher resources. It is a static React site. There are no accounts, no backend and no analytics, and progress stays in the browser that made it.

## What a teacher can do

- **Find a lesson.** `#/lessons` is the library: every lesson in one list, with All / English / Maths filters and search. The filter lives in the URL (`#/lessons?subject=maths&q=pizza`) and comes back when you press "All lessons".
- **Open a lesson.** Every lesson has the same overview at `#/lessons/<id>`. It shows the subject and series, a summary, **Start lesson** (or **Continue lesson** when the Food Adventure has saved progress), learning tools, teacher resources, "Next in this series" and "Keep exploring".
- **Teach it your way.** Each lesson offers only the tools its content supports: Presentation (arrow keys to move, N for notes, F for full screen), Conversation, Team quiz and Worksheet, plus lesson-specific workshops, studios and games.
- **Prepare.** **For teachers** (`#/teachers`) explains how a lesson is organised and what is saved, and lists every lesson's teacher notes & answers, printable packs, handouts, sources & credits and PDFs. Student printouts never include answers.

## Run

```sh
npm install
npm run dev            # Vite on http://localhost:5173
npm run build          # TypeScript check + static site in dist/
```

## Verify

```sh
npm test                                  # unit tests (vitest)
npx playwright install chromium
npx vite --host 127.0.0.1 --port 5173     # the browser tests expect this server; they do not start it
npm run test:e2e                          # in a second terminal
```

`tests/library.spec.ts` opens every registered lesson from its card: overview, Start lesson and every advertised tool. It also covers filters, search and the empty state, School of Rock 1 through refresh and Back/Forward, saved-progress survival and reset isolation, and horizontal overflow at 1366×768, 768×1024 and 390×844. `tests/brand.spec.ts` covers titles, metadata, the teacher area, Continue lesson, rendered contrast and print headers. The other specs cover each lesson's own behaviour.

## Routes

| Route | What it shows |
| --- | --- |
| `#/lessons` | The library (`?subject=english\|maths&q=…` optional) |
| `#/teachers` | For teachers: how lessons work, saving and privacy, every lesson's teacher resources |
| `#/lessons/<id>` | The shared lesson overview |
| `#/lessons/<id>/lesson[/<item>]` | The lesson's own experience (adventure, studio, workshop, shop, session). Lessons without one open their presentation at the first (or named) slide |
| `#/lessons/<id>/<mode>[/<item>]` | `presentation`, `conversation`, `quiz`, `worksheet`, `activity`, `research`, `investigation`, `pack`, `key`, `handout`, `sources`, only where the lesson has that content. Otherwise the page says "This lesson has no …" |

Any other address (including a clean visit to `/`) opens the library. Every learning view has the same lesson bar: All lessons · Lesson overview · title · current view · the lesson's own controls · Resources.

The Food Adventure's screens can be addressed directly: `…/food-adventure/lesson` (missions), `…/lesson/level-1` to `level-8`, `…/lesson/practice-1` to `practice-8`, `…/lesson/budget`, `…/lesson/finale`. Its Teacher's corner is at `…/food-adventure/key`. Locked parts say what unlocks them.

## Add a lesson

1. Write the lesson in `src/lessons/<name>.ts` as a `Lesson` (`src/lesson.ts`). Give it a unique `id`, a `subject` (`"english"` or `"maths"`), a title, subtitle, summary, icon and content. Add `series: { name, part }` only for a real numbered sequence. List PDFs in `downloads`.
2. Add it to the `lessons` array in `src/lesson.ts`. The library, overview, lesson bar, Resources menu and For teachers page all read that array.
3. The available tools come from `viewsOf()` in `src/LessonViews.tsx`, which derives them from the content (slides → Presentation, Worksheet, Slide handout; `quiz` → Team quiz; and so on). Nothing is configured by hand.
4. Add the ID to `BASELINE` in `src/lesson.test.ts` and run the checks above. The parameterized browser test picks up the new lesson automatically.

## Saving and storage boundaries

Everything is saved in this browser's `localStorage`, one key per lesson or activity:

- `faboolous-v1`: Food Adventure progress and teacher settings
- `faboolous-lesson-v1:<id>`: team quiz scores; suffixes such as `:form`, `:groups`, `:session-v2`, `:shop`, `:workshop`, `:lab-v1` and `:studio-v1` hold each lesson's own work
- `faboolous-studio-prefs-v1` and `faboolous-split-v1`: display preferences

The library remembers its filter in `sessionStorage` (`faboolous-library-v1`). Keys keep their original `faboolous` names so existing progress carries over. Each reset asks first and clears only its own lesson or activity. If storage is unavailable, lessons keep working and show: "You can keep learning. Your progress could not be saved on this device." Microphone features stay off until a teacher switches them on. Another browser or device starts fresh.

## Brand and code map

Brand strings: `src/brand.ts`. Mark: `src/Logo.tsx` and `public/favicon.svg`. Shell styles and tokens: `src/curioport.css`. Guidance: [`docs/brand.md`](docs/brand.md). The library, overviews, lesson bar and teacher area are in `src/LessonViews.tsx`; routing and the registry are in `src/lesson.ts`; the header is in `src/App.tsx`.

---

## The Multiplication Heist

Open `/#/lessons/multiplication-heist` or a direct station such as `/#/lessons/multiplication-heist/lesson/equations`. Confident upper-primary/secondary learners; 75-minute core, with 15–25 additional minutes to complete every expert proof. Six live stations preserve the supplied circle, card battle, vault and Heads Up sequence, with an area engine and substantial algebra added.

- **Whizz-Bang:** configurable triggers, circle elimination/restart or practice, a labelled multiples grid that grows enough to include the least common multiple.
- **Card battle:** a real shuffled 36-card deck (four each of 1–9), six-card rounds without replacement, indexed card selection, checked products, tie pots and six-arrangement product bars. A final unresolved pot stays shared/unclaimed.
- **Area engine:** proportional SVG rectangles, two factor sliders, independently revealed partial products and checked totals.
- **Vault:** 912 seats; repaired missing multiplication `54×39=2106`; 19,575 gaming points; unique riddle answer 36. Explicit extraction gives **9556**. All four clues must be solved before the vault opens. The ticket price is extra information for seat count; revenue extension is $13,680.
- **Equation lab:** balanced operations/undo for three linear problems, including a fractional solution 29/4; two quadratic tasks with sum/product coefficient checks and overlaid graphs, including roots 1/2 and 3; elimination plus graph/substitution for the system with solution (5,4). Station completion requires a linear proof and a quadratic or simultaneous proof. Graphs include value tables; arithmetic uses exact rational pairs, never `eval`.
- **Heads Up:** hidden cards, product clues, inverse operations and optional algebra clues. Eight vocabulary memes and manual reaction breaks use existing credited stills.

Working remains while switching stations. Only badges, solved locks and vault opening persist across refresh under `faboolous-lesson-v1:multiplication-heist:workshop`; reset is confirmed and does not clear other lessons. Card-round inputs restart on refresh. All maths models and tap-triggered memes run locally; automatic voice recognition depends on browser support, permission and sometimes an online speech provider.

Files: `src/multiplication/` (pure maths, tests, visual models and six station components); `src/lessons/multiplication.ts` (slides, worksheets, notes and quiz). Shared integration adds `Lesson.multiplicationLab`. Print exports and a teacher guide are in `../multiplication-heist/`; downloadable pack is `../multiplication-heist-pack.zip`. Verification: `npm run build`, `npm test`, and `npx playwright test tests/multiplication.spec.ts tests/lessons.spec.ts` with the dev server on port 5173.

## Weird American Laws · Animals & Food

Open `/#/lessons/weird-american-laws` or `/#/lessons/weird-american-laws/presentation/intro`. Assumed teenagers 13+, B1–B2, 55 minutes plus an optional ten-round quiz (+6–8 minutes). The 42 presentation frames connect to the beauty lessons, invite fictional laws, teach eight words, show ten large photo predictions with a single deliberate reveal, play fifteen short video checkpoints, compare three official sources and finish with discussion, a hypothetical council and an exit ticket. No story mode or student accounts.

The supplied video is **The World Made Local, “30 Weird Laws Still on the Books in America”**, ID `NQ2Zvd4Qn1U`. English automatic captions were retrieved 27 November 2026. The requested 0:00–5:17 includes **15 claims**, not ten: eight animal/wildlife items and seven food/drink items. All are covered in order. Integer-second clip boundaries overlap slightly to preserve sentence endings; no excerpt goes past 317 seconds. The following Public Behavior content is excluded. No need to add `authuser=0` to public links. Videos use the existing YouTube embed and original-link fallback.

The lesson consistently distinguishes **video claim**, **narrator's explanation** and **independent evidence**. Kentucky's dyeing-baby-animals restriction is supported by its statute; Arizona's native-plant rule needs qualification; Connecticut's State Library contradicts the bounce-law claim. The other twelve specific stories remain unverified in this research, which does not mean disproved. Related general rules do not validate exact anecdotes. Source links and scope are in `/sources`; full notes are in `/key`. No student opinion or prediction is automatically scored.

`/activity` is the three-page case-notes worksheet: ten photo predictions, all fifteen listening items, evidence and council/exit work. `/worksheet` is extra language/quiz practice. **Voice memes** supports illegal, ban, permit, fine, enforce, repeal, claim and evidence. Speech is opt-in and browser-dependent; tapping the words shows the same local captioned stills. Stop listening during the video. The app does not save audio/transcripts; browser speech services may process audio online.

Ten Wikimedia photographs were downloaded and inspected. Documentary photos illustrate objects/animals; the camel image is from India and is not an Idaho incident photograph. Eight existing credited reaction images are reused with thirteen original captions. Licences and authors: `public/lessons/weird-laws/asset-manifest.json`. Exported PDFs, a teacher guide, media and a portable pack are in `../weird-american-laws/` and `../weird-laws-lesson-pack.zip`.

Content: `src/lessons/weird-laws.ts`; media/captions: `src/lessons/weird-laws-media.ts`. The shared photo-investigation step now accepts an optional `reveal` and `revealLabel`; prior photo/checkpoint lessons keep their original flow. Verification: `npm run build`, `npm test`, `npx playwright test tests/weird-laws.spec.ts tests/lessons.spec.ts tests/inventors.spec.ts tests/voice-memes.spec.ts` (development server on port 5173). Video-parameter tests stub playback and do not claim to test YouTube availability.

## Amazing People · Inventors & Inventions

Open `/#/lessons/inventors-and-inventions` or start at `/#/lessons/inventors-and-inventions/presentation/intro`. Assumed ages 7–10, A1, 45 minutes, with an optional eight-round quiz (+6–8 minutes). The 27 slides include a four-picture memory game, six individual meme vocabulary slides, gestures/mime, three inventor portraits, optional one-minute viewing, now/past voting, grammar repair, inventor matching/interviews, a drawing project and an exit ticket. Existing lessons and maths progress are preserved.

Use **Voice memes** to turn listening on deliberately or tap any of eight words. “Invented” triggers **invent**; phone, lightbulb, aeroplane and plane are aliases. Each trigger shows a saved, captioned reaction image and the word. The microphone depends on browser speech support, permission and usually internet; manual buttons work locally. Stop listening during videos. Browser speech services may process audio; this app does not save recordings/transcripts. Existing GIF vocabulary lessons keep their original behaviour.

The **project sheet** (`/activity`) has a blank drawing space, two core sentence frames and an optional second page for listening/retrieval. `/worksheet` supplies language practice; `/key` has quiz answers and teacher notes; `/sources` links factual sources, three web-found video choices, the supplied URLs, Baamboozle and media credits. Teacher guide and exported PDFs are in `../inventors-and-inventions/`.

Seven Wikimedia photographs were downloaded; six credited local reaction images are reused with eleven original captions. Full media records and licence URLs: `public/lessons/inventors/asset-manifest.json`. The core lesson works without external video services after the local app loads. This is not an offline-installable PWA. Web-found video titles/topics were checked, but full playback/transcripts were unavailable; preview before class. The supplied video and Twinkl page remain unverified optional references. Assessment uses independently sourced lesson content.

Content: `src/lessons/inventors.ts`; photos/captions: `src/lessons/inventors-media.ts`; shared memory activity: `src/PictureGame.tsx`. New shared content variants: `Step.kind = "picture-game"` and `FormBlock.layout = "drawing"`. Checks: `npm test`, `npm run build`, `npx playwright test tests/inventors.spec.ts tests/voice-memes.spec.ts tests/lessons.spec.ts` (with the development server on port 5173).

## Maths Part 1: Fa-Boo-Lous Food Adventure

The original browser-local Halloween maths game (`food-adventure`). Its browser tests (`tests/adventure.spec.ts`) cover all eight missions, the four pizza scenarios, incorrect attempts, hints, hard-mode leftovers, practice, persistence, reset, mobile layout and the budget finale.

### Learning design

`src/spec.json` preserves the supplied specification. The adventure uses its original questions and answers. Easy supplies a visible initial strategy; Medium requires independent planning; Hard adds explicit leftover calculations. No mode has a countdown. Practice generates different, mathematically valid quantities and does not change saved adventure scores. Every activity supports keyboard/touch; the cake basket also accepts drag-and-drop.

Stars: three for an independent first attempt, two after hints, one after retrying. Coins follow the supplied 100/60/40 rule plus 20 without hints. Best completed results persist; replay cannot reduce earned rewards. Pizza counts as one mission with four required scenarios. An optional hint sequence ends with a worked method.

The final challenge requires cakes, crisp servings and two pizza slices for each guest, using minimum whole packs. Prices are explicitly fictional and teacher-editable. Its budget is the minimum plan cost plus five coins, so edited prices always leave a feasible challenge. Easy/Medium/Hard use 12/20/28 guests respectively.

### Privacy and storage

No accounts, backend, analytics or personal information. Progress and teacher settings use `faboolous-v1` in localStorage on this browser. Teacher results show the best completed run per mission, not cross-device or class-wide tracking. Reset clears progress and restores settings. If browser storage is unavailable, play continues with a visible notice. Fonts fall back locally if the Google Fonts stylesheet cannot load.

### Project structure

- `src/Adventure.tsx`: screens, routes, progress, teacher controls and budget finale
- `src/Activity.tsx`: eight interactive activities and accessible controls
- `src/game.ts`: content, maths, scoring, practice and persistence
- `src/Scene.tsx`: original vector monster and progressive party scene
- `src/style.css`: responsive visual system and reduced-motion/print styles

---

# English lessons

Teacher-led English lessons. Open them from the library (filter **English**), or open a lesson directly.

## Start

```sh
npm install
npm run dev          # http://localhost:5173
```

| What | URL (dev server) |
| --- | --- |
| Lesson library | http://localhost:5173/#/lessons |
| **Beauty Around the World** | http://localhost:5173/#/lessons/beauty-around-the-world |
| Presentation (first slide) | http://localhost:5173/#/lessons/beauty-around-the-world/presentation/intro |
| Conversation | http://localhost:5173/#/lessons/beauty-around-the-world/conversation |
| Team quiz | http://localhost:5173/#/lessons/beauty-around-the-world/quiz |
| Student worksheet | …/beauty-around-the-world/worksheet |
| Teacher notes & answer key | …/beauty-around-the-world/key |
| Slide handout | …/beauty-around-the-world/handout |
| Sources & media credits | …/beauty-around-the-world/sources |
| **Understanding Climate** | http://localhost:5173/#/lessons/understanding-climate |
| Presentation (first slide) | …/understanding-climate/presentation/intro |
| Climate Experts worksheet (2 pages, typed or printed) | …/understanding-climate/activity |
| Group list & research cards | …/understanding-climate/research |
| Conversation · Team quiz · Key · Handout · Sources | …/understanding-climate/conversation (quiz, key, handout, sources) |

If another project's dev server is also on port 5173, `localhost` may open that one instead. Use `http://127.0.0.1:5173/…` in that case.

Every slide has its own URL (e.g. `…/presentation/check-3`), so links can be copied and refresh, Back and Forward all work. Unknown lessons, views or slides show a clear message. The same views exist for all five older lessons, e.g. `#/lessons/airbnb/presentation`. Their original interactive worksheets are at `#/lessons/<id>/worksheet`; the separate English quiz picker has been replaced by the library's English filter.

## Teaching controls

- **Presentation:** a full-screen stage (the site header and footer hide while presenting). ← / → (or a clicker's PageUp/PageDown) to move, **N** for teacher notes, **F** for fullscreen, **Slides** for the overview, **⋯** for the other views (conversation, quiz, worksheet, key, handout, sources). Discussions with several questions and word lists longer than five show as consecutive slides (e.g. `…/talk-1~2`), one task per slide. Styles live in `src/lesson-stage.css`. Notes close whenever the slide changes. Reveals (photo identities, quick checks) are separate buttons and start hidden each time you arrive on a slide.
- **Video slides:** each one embeds only that community's section (YouTube start/end). If the embed fails, the link underneath opens YouTube at the right second.
- **Conversation:** one big prompt at a time, with sentence starters, follow-ups and a word bank. Opinions are never scored.
- **Team quiz:** rename teams, add or remove teams (2–6), reveal each answer, then tap the teams that earned the point. Tap again to correct a mistake; a team can't get two points for one question. **Reset scores** asks for confirmation. Scores are saved per lesson under `faboolous-lesson-v1:<lessonId>` and never touch the maths game's `faboolous-v1`.
- **Printing:** open Worksheet, Key, Handout or Sources and press **Print**. The site header, notes, memes and unrevealed answers are left out of student printouts.

## Beauty Around the World: the lesson

The lesson is for teenagers at B1–B2 and runs 45–60 minutes, teacher-led on a projector. It has 34 slides; optional prompts are marked in the notes. Timing: recall 4 min · big idea and vocabulary 8 · photos 7 · video and checkpoints 20–25 · quiz 8 · reflection 3–5.

**Video:** [10 Tribes With Unusual Beauty Standards | Things Around](https://www.youtube.com/watch?v=EBKT8MegMus) (9:47). The lesson covers only the first five communities, in the video's order. Timestamps were checked against the video's timed captions:

| # | Community | Section | Pause |
| --- | --- | --- | --- |
| 1 | Afar | 0:29 (intro from 0:00) | 1:35 |
| 2 | Apatani | 1:36 | 2:11 |
| 3 | Bodi (Me'en) | 2:12 | 3:28 |
| 4 | Dayak | 3:29 | 3:54 |
| 5 | Himba | 3:55 | 4:44 (Kayan starts 4:45) |

Every quiz fact is stated in the video. The transcript quote and timestamp for each are in `src/lessons/beauty.ts` and on the Key page. Checkpoints show what the video says separately from other sources. The video's weaker claims are flagged in the teacher notes:

- **Afar:** tooth sharpening is backed only by photojournalism.
- **Apatani:** the raider story is the "popular explanation", not the only one.
- **Bodi:** the video says "every generation"; other sources say the ceremony is yearly.
- **Dayak:** earrings were also silver or iron, not only brass.
- **Himba:** the sunblock claim has lab support, and no more.

The video's internet joke about body size (2:20) and its mention of alcohol (3:10) are deliberately left out.

### Media manifest

All images were downloaded from Wikimedia Commons into `public/lessons/beauty/`. Their licences were read from the Commons API, and the **Sources** page lists each one with its link.

| File | Purpose | Credit | Licence |
| --- | --- | --- | --- |
| afar.jpg | Photo 1 | Rod Waddington | CC BY-SA 4.0 |
| apatani.jpg | Photo 2 | Bullo Doilyang | CC BY-SA 4.0 |
| bodi.jpg | Photo 3 (Ka'el ceremony) | Omobesa | CC BY-SA 4.0 |
| dayak.jpg | Photo 4 | Safriekalilucharles | CC BY-SA 4.0 |
| himba.jpg | Photo 5 | Lele0804 | CC BY-SA 4.0 |

The 16 meme moments are real internet memes from GIPHY (all G-rated), with our own captions: Grumpy Cat, Side-eye dog, Surprised Pikachu, Kermit's panic, Suspicious Fry, Doge “Deal with it”, Pepe Silvia, Woody “I'm back”, Pooh “Think, think”, Carlton's dance and more. Files are in `public/lessons/memes/` and are shared by many lessons through `memes` in `src/lessons/beauty.ts`. Memes appear only in their own frame and never on documentary photos. Documentary photos showing nudity were excluded. Photo alt text is neutral so it doesn't reveal the community before the checkpoint. The recall slide reuses `public/quiz/rainforest.jpg` from the Amazon lesson.

### Known gaps

- **Picture-investigation PowerPoint:** none was found in the workspace, so the photos were sourced as above.
- **Video access:** the video is a YouTube embed, so the lesson needs internet to play it; everything else works offline once loaded.
- **Captions:** the timestamps come from auto-captions, which misspell some names ("apatoni", "body", "ohgis"). The lesson uses the correct names.

## Understanding Climate: the lesson

B1–B2, about 60 minutes plus group presentations (usually at the start of the next lesson), 37 slides, navy/green/pale-blue theme. Flow: weather-or-climate sort → weather vs climate → "grammar clue, not a rule" → climate words → five groups and map → one slide per group → Latvia → video in three parts with checks → Climate Experts → grammar challenge (6 gap-fills + 1 transformation) → Riga vs Singapore conversation → 12-question team quiz → exit ticket.

**Video:** [Understanding Climates | Educational videos for kids!](https://www.youtube.com/watch?v=ZautGpisgTo) by Twinkl South Africa (3:07). Captions and frames were checked. Parts: 0:00–0:40 (what is climate), 0:40–1:35 (tropical 0:46, desert 1:00, temperate 1:12, polar 1:23), 1:35–2:46 (plants, animals, people, map at 2:28; stops before the advert). The video names only four types; "continental" appears only on its band map. It also says deserts are "very hot", so the notes point out cold deserts.

**Classification:** the five Köppen main groups (Met Office), mapped from Beck et al. (2023) 1991–2020 data with the 0 °C rule. On that map, all of Latvia is **continental (Dfb)**, and the slides, cards and quiz all use that. The Latvia slide explains that older maps with the −3 °C rule (and Kalvāne et al. 2021, University of Latvia) put Riga and western Latvia in **temperate (Cfb)**, and that everyday "temperate" just means mild.

**Climate figures** are 1991–2020 normals from national weather services (LVĢMC, NEA Singapore, Met Office, NOAA, BoM, DWD), read from Wikipedia climate tables. Each research card lists its two sources.

**Climate Experts worksheet:** follows the original two-page Drive PDF. Added for this lesson: a note that clothes and activities are not rules for everyone, an accurate third-person note (it rains / it has / it is), and the requested sentence starters and checklist. Typing is optional and saved per device under `faboolous-lesson-v1:understanding-climate:form`. The group list is saved under `…:groups`. Quiz scores stay in their own key. **Print blank copy** ignores anything typed.

| File (`public/lessons/climate/`) | Purpose | Credit | Licence |
| --- | --- | --- | --- |
| koppen-5-groups.png | Map, re-coloured into 5 groups | Beck, H.E. et al. (2023) | CC BY 4.0 |
| tropical.jpg | Amazon near Manaus | James Martins | CC BY 3.0 |
| dry.jpg | Sahara, Algeria | Fiontain | CC BY-SA 4.0 |
| temperate.jpg | Table Mountain, Cape Town | South African Tourism | CC BY 2.0 |
| continental.jpg | Riga in winter | Lee Vilenski | CC BY-SA 4.0 |
| polar.jpg | Paradise Harbour, Antarctica | Liam Quinn | CC BY-SA 2.0 |

All 10 memes are G-rated GIPHY GIFs in `public/lessons/memes/`: a chaotic TV forecast, Mickey packing, “Why not both?” and a jumping high-five, plus 6 shared reactions from the Beauty set with new captions.

## Supermarket Challenge (second maths lesson)

Direct link: `#/lessons/supermarket-challenge` (overview), `…/lesson` (journey; steps: `…/lesson/prices`, `scan`, `stories`, `shops`, `budget`, `explain`, `bonus`).
Printables: `…/worksheet` (student worksheet) and `…/key` (answer key with working, pacing and mission examples).

- **Prices live once**, in `src/shop.ts` → `PRODUCTS`, in integer cents (€1.50 = `150`). The two-shop table is `SHOPS` and the offers are `OFFERS`, both kept apart from the standard list. All money maths uses cents; only `euro()` formats.
- **Cases** live in `src/lessons/supermarket.ts`: `{ title, story, basket: { bread: 2 }, build: true, asks: [{ kind: "total" }, { kind: "change", from: 1000 }] }`. Answers, hints, receipts and the key are derived from the prices, so never type an answer in. Mark extras `optional: true`; core items for the perfect finish are listed in `coreItems`.
- **Missions** (`MISSIONS` in `src/shop.ts`) each have their own `check(basket)` and an `example` basket; `src/shop.test.ts` proves every example passes.
- Progress lives under `faboolous-lesson-v1:supermarket-challenge:shop` (plus `:settings` for sound and motion). The lesson's Reset clears only those keys.
- UI: `src/Supermarket.tsx`, `src/ProductArt.tsx` (illustrations drawn for this lesson), `src/supermarket.css` (scoped under `.sm`).
- Tests: `src/shop.test.ts` pins every worksheet answer; `tests/supermarket.spec.ts` plays through the lesson.



Lessons are data. Adding one requires no UI, routing or CSS changes:

1. Create `src/lessons/<id>.ts` exporting a `Lesson` (types are in `src/lesson.ts`).
2. Put its images in `public/lessons/<id>/`.
3. Add it to the `lessons` array in `src/lesson.ts` (one line).

```ts
import type { Lesson } from "../lesson";
const lesson: Lesson = {
  id: "my-next-lesson",
  icon: "🌋",
  kicker: "ENGLISH · VIDEO LESSON",
  title: "Volcanoes",
  subtitle: "Living on the edge",
  summary: "…",
  steps: [
    { id: "intro", phase: "Start", kind: "big", title: "Volcanoes", text: "Would you live here?" },
    { id: "talk", phase: "Start", kind: "discuss", title: "Let's talk", prompts: ["…"], starters: ["I think…"] },
    { id: "video", phase: "Video", kind: "video", title: "Watch", youtube: "VIDEO_ID", start: 0, end: 90, prompt: "…" },
  ],
  quiz: [{ id: "q1", type: "choice", q: "…", options: [{ text: "…" }, { text: "…" }], answer: 0, why: "…", note: "0:42 — quote" }],
  sources: [{ label: "…", url: "…", supports: "…" }],
};
export default lesson;
```

Step kinds: `big` (optional `facts` list and `image`), `map` (image, text legend, % pins), `poll`, `discuss` (feeds Conversation; `write: true` adds it to the worksheet), `vocab`, `question` (optional `discuss` prompt), `photo`, `table`, `video`, `checkpoint`, `meme`, `exercise` (word-bank gap fills with accepted variants and a separate practice score) and `dialogue` (4–6 lines and at least three task expressions; teacher judges communication). Any step can carry a `meme` and teacher `notes`. Matching items can have their own `why`. Optional lesson fields: `theme` (CSS colour variables), `related` (lesson links, with automatic backlinks), `form` (a printable/typeable group worksheet → the `activity` view) and `cards` (offline research cards + an editable group list → the `research` view). Quiz questions are `choice` (use True/False options for T/F), `match` or `open` (judged by the teacher).

## School Rock Band 2 · Finding Their Sound

Open `/#/lessons/school-rock-band-2` on the running site. Direct views:

- Presentation: `/#/lessons/school-rock-band-2/presentation/intro`
- Conversation: `/#/lessons/school-rock-band-2/conversation`
- Vocabulary team quiz: `/#/lessons/school-rock-band-2/quiz`
- Printable exercises: `/#/lessons/school-rock-band-2/worksheet`
- Separate teacher key: `/#/lessons/school-rock-band-2/key`
- Credits: `/#/lessons/school-rock-band-2/sources`

Includes 14 presentation steps, two ten-item exercises, eight multiple-choice questions, discussion, a role-play writer and an exit ticket. The first School of Rock lesson and this lesson link to each other. Listening and vocabulary exercise scores are each out of 10 and never contribute to the vocabulary team quiz (out of 8). Typed gap answers and role-play text are temporary and reset on leaving their slide or refreshing; team scores retain the existing per-lesson persistence. Reveals start hidden each time a slide opens. British spellings `memorise` and `hypnotised` are accepted. Context exercise item 4 requires singular `uniform`.

**Video remains missing:** on the “Watch: Finding Their Sound” slide, a teacher can enter the correct HTTPS YouTube URL or video ID. It is stored locally under `faboolous-lesson-v1:school-rock-band-2:video`, independently of maths and quiz scores. Adding a link does not verify the listening key: the key comes from the supplied worksheet and must be checked against the correct scene before listening assessment. No scene timestamps or factual scene answers have been invented. The supplied worksheet is the source for the exercises; extra discussion and vocabulary questions are lesson activities, not claimed transcript quotations.

**Six reaction images:** this lesson reuses the existing locally stored web assets with new captions; no duplicated downloads or runtime image dependencies. Commons source links and public-domain status were checked. Full source-page URLs and credits appear in the lesson’s Sources & credits view:

| Existing file in `public/lessons/beauty/` | Creator / artwork | New caption theme | Status |
| --- | --- | --- | --- |
| meme-athens.jpg | Raphael, The School of Athens | Agreeing on a band name | Public domain |
| meme-napoleon.jpg | Jacques-Louis David, Napoleon Crossing the Alps | Costume budget | Public domain |
| meme-thinker.jpg | AndrewHorne photo; Rodin sculpture, The Thinker | Forgetting the next lyric | Public domain |
| meme-courbet.jpg | Gustave Courbet, The Desperate Man | Discovering a classmate’s talent | Public domain |
| meme-cardsharps.jpg | Caravaggio, The Cardsharps | Group decisions | Public domain |
| meme-bruegel.jpg | Pieter Bruegel the Elder, The Peasant Dance | Playing together | Public domain |

The word-bank `exercise`, `dialogue` and configurable `video` activities are shared in `src/LessonActivities.tsx`. For a future configurable video, set `youtube: ""` and a unique namespaced `configKey` on a video step. Gap exercises take `instruction`, `bank`, and `items` containing `text` with one `______` gap, `answers` and optional `why`. Dialogue tasks take `prompt`, `roles` and `phrases`. The shared worksheet and key automatically include these activities. Local assets and exercises work offline after serving/caching; YouTube playback requires internet access.

`src/practice.test.ts` covers answer variants, conversation requirements and video URL validation. `tests/rock-band.spec.ts` covers library/direct links, both lesson links, independent scores, controlled reveals, video configuration and persistence, role-play feedback, all six images, mobile layout and print visibility.

**Existing quizzes:** `fromQuiz()` in `src/lesson.ts` turns each `Quiz` from `src/quizzes.ts` into a `Lesson`. Videos become video slides, discussions become discuss slides, and each choice question or matching set becomes a question slide and a quiz item. Their answer keys are unchanged; `src/lesson.test.ts` checks this.

**Files:** `src/lesson.ts` (model, registry, routes, scoring, storage) · `src/LessonViews.tsx` (library, presentation, conversation, quiz, printables, group worksheet, research cards) · `src/lessons/beauty.ts`, `src/lessons/climate.ts` (content) · styles under `.lx-*` in `src/style.css`.

## Tests

## Peppa Pig · Whistling and Potato City

Two separate A1–A2 episode quizzes are available in Lessons:

- `/#/lessons/peppa-whistling`
- `/#/lessons/peppa-potato-city`

Each provides six picture-supported multiple-choice questions, three true/false statements and six vocabulary pairs, plus speaking prompts, two captioned reaction-image moments, an interactive self-check worksheet, a two-page printable quiz and a teacher key. Automatic worksheet scoring is out of **15**; team scoring is **10 rounds**, because the matching set earns one team point for all six correct pairs. The original taxi episode remains available. The two new episodes link to each other and the taxi lesson.

Use `/worksheet` for the interactive quiz, `/activity` for the printable quiz (including **Print blank copy**), `/key` for teacher answers, `/presentation` for classroom slides, `/conversation` for speaking prompts, and `/sources` for provenance. Question numbering and printable answers come from the same source data in `src/lessons/peppa.ts`, adapted with the existing `fromQuiz()` tool.

Episode answers were cross-checked against independent online transcripts and plot guides. Viewing links have been corrected to the teacher-supplied episodes: Whistling https://www.youtube.com/watch?v=unYgayV27N4 and Potato City https://www.youtube.com/watch?v=glWtqpaRFkQ. English automatic captions for both replacement uploads were retrieved and checked against the factual questions on 13 November 2026. Approximate evidence ranges now appear in the teacher key; the answer keys remain correct. Secondary transcripts also cross-check actions such as Peppa ending the phone call. Auto-caption spelling errors are not used as character names. Full source links and these limitations are included in the lesson notes and credits. Season numbering varies: Whistling is commonly UK Series 3, while Potato City is commonly UK Series 4 Episode 1 (despite the initial Season 3 label). Season numbers are not quiz questions.

The printable form stores optional typed responses separately from quiz scores. The quizzes and local reaction images work without external image requests; viewing YouTube requires internet access. `tests/peppa.spec.ts` checks all 15 student answers for each episode, controlled reveals/reset, viewing links, conversation, printing and independent team scores.

## Test coverage

## The Bench · KikoRiki

Open `/#/lessons/kikoriki-the-bench`. The lesson uses the existing presentation, conversation, automatic worksheet, team quiz, printable form and answer-key tools. It links to the original KikoRiki character quiz, which remains separate.

Includes six picture-supported comprehension questions, three true/false statements and six vocabulary matches (**15 worksheet points** or **10 team rounds**), plus a warm-up, friendship discussion, a two-line poetry activity, exit ticket and three captioned reaction images reused from the credited local assets. The two-page printable quiz is at `/activity`, the self-check worksheet at `/worksheet`, and the teacher key at `/key` under the lesson URL.

Viewing source: https://www.youtube.com/watch?v=LAisXiVwJqM, the KikoRiki version using **Krash, Chiko and Wally**. English automatic captions were retrieved and used to check the factual answers; approximate evidence ranges appear in the teacher key. Character names follow the channel description because automatic captions spell Krash/Chiko inconsistently. Older English dubs use other names. The partial community transcript and episode guide are secondary cross-checks, not a substitute for the complete caption source. The quiz paraphrases story details; vocabulary meanings, discussion and poetry prompts are teacher-authored. Preview regional video playback before class.

Content: `src/lessons/bench.ts`. Episode worksheets now share `src/quizForm.ts` with the two Peppa lessons; printable questions derive from the same answer data. `tests/bench.spec.ts` checks all 15 answers, controlled reveals/reset, direct links, images, conversation, score persistence/isolation, printing and caption-evidence notes.

`npm test` covers the answer keys, five-community order and timestamps, quiz composition and evidence, routes, scoring, storage isolation and that every image exists. `npm run test:e2e` (with the dev server running) covers direct links, refresh, Back/Forward, unknown routes, notes, reveals, image loading on every slide, team scoring, isolation from other lessons and the maths save, keyboard matching, the shared views for an older lesson, and print output. It also runs the original maths-adventure tests. `src/climate.test.ts` and `tests/climate.spec.ts` cover the climate lesson: quiz composition and answers, one consistent classification for Latvia, video segments, grammar items, the worksheet and cards, memes and media, image loading on all slides, the map legend, scoring per lesson, separate storage for typed work and groups, and print output.

## The Psychology of Ownership · The Endowment Effect

Lesson: `/#/lessons/psychology-of-ownership`. The existing Airbnb lesson links forward to it, and it links back to Airbnb. B1–B2, approximately 50–60 minutes: recap and transition, vocabulary, the supplied video, comprehension checks, pair investigation, review quiz and reflection.

Viewing source: https://www.youtube.com/watch?v=LEiLOvXoo28 — Simplify and Succeed, “What is the Endowment Effect? Economics, Psychology & Marketing (Loss Aversion)” (3:29). English automatic captions were retrieved on 14 November 2026; the presentation plays 0:00–3:22, stopping before the subscription outro. Approximate evidence ranges accompany the quiz answers. The original 1990 paper and a 2015 review provide context: the effect varies, several explanations are possible, and no fixed valuation multiplier is universal.

- `/presentation`: 21 teaching steps: one brief Airbnb recap, vocabulary and video checks, then everyday cases about books, games, a plant, free trials, trainers, apps and loyalty points. Follow-up questions stay on the same slide. Ten captioned meme cards accompany the cases, including books and biology; they reuse locally stored, credited images.
- `/conversation`: conversational case questions, optional follow-ups, ethics and reflection.
- `/quiz`: ten review rounds (six multiple choice, two true/false, one five-pair vocabulary set and one teacher-judged open reflection). One point per round; all vocabulary pairs must match for that round’s point.
- `/investigation`: thirteen cases; choose a maximum of three, reorder them with accessible buttons, select a possible influence and write explanations. Rankings and opinions are ungraded. Work persists locally under `faboolous-lesson-v1:psychology-of-ownership:investigation-v1`. Reset clears only this investigation.
- `/activity`: printable/typeable three-page worksheet: video notes, all thirteen case descriptions, and the pair shortlist, with a Print blank copy option.
- `/key`: answers, timestamps, teaching notes and a discussion guide for all thirteen cases.
- `/sources`: source links and factual scope.

The streaming trial is hypothetical, not a current Netflix offer. Nike’s customisation service is verified, but the attachment response is a classroom scenario. The cases distinguish ownership from habit, switching effort, past effort and progress towards rewards. Personal memories can provide real subjective value; reluctance to rent a home is not automatically evidence of bias.

Content: `src/lessons/ownership.ts`. The reusable case investigation is `src/CaseInvestigation.tsx`, activated by `Lesson.investigation` data. No changes to the approved School Rock Band 2 files or its flow are required. `tests/ownership.spec.ts` checks navigation, the supplied video ID, controlled quiz reveals/scoring, thirteen cases, the three-case limit, ranking, saved reasons, reset isolation, mobile width, printing, the brief recap transition and successful loading of the book and biology memes.

Meme additions: ownership now includes six extra case captions (trials, games, growing a plant, custom trainers, loyalty points and cancellation). Beauty adds four captions about front cameras, algorithms, old haircuts and outfit confidence. Existing credited templates are reused; community photos are not used as reaction memes. No extra teaching slides are added.

## Final Project: Weather Report

Open `/#/lessons/final-weather-report`. A continuation of **Understanding Climate**, which links forward to this project automatically. Assumed B1–B2, pairs or groups of three. The 26 presentation frames follow the teacher's four stages: forecast warm-up → supplied model report and tense work → project preparation → Weather Channel presentations. Conversation, an optional eight-round team quiz, student practice sheet, project planner, teacher notes/key, sources and slide handout use the existing shared tools. No new runtime dependencies.

- `/presentation/forecast-map`: original local schematic diagram, with four cities, symbols and a text legend. All temperatures, forecasts and warnings are invented examples, visibly labelled. No live forecast or official alert is implied.
- `/presentation/model-now`: first half of the teacher's supplied report; the next slide completes it. Tense matching explicitly includes **“The temperature is 5°C” as Present Simple describing a current state**, and separates future/modal forms from the two target tenses.
- `/activity`: three-page, optionally typeable project planner: team/region/forecast facts; script and eight-item rehearsal checklist; audience notes and reflection. Work and checklist state persist under `faboolous-lesson-v1:final-weather-report:form`, separately from quiz, climate work and maths progress. Print blank copy ignores saved answers. The map is drawn separately on paper or in students' own slides.
- `/worksheet`: additional grammar practice, tense sort and exit prompt; `/key`: exercise answers, quiz answers, tense classifications, teaching timings, project feedback criteria and slide notes.
- `/quiz`: eight rounds, one point each; the four-pair matching round earns one point only when all pairs are correct. Open response is teacher-judged. The six-item grammar exercise has a separate practice score and never awards quiz points.
- `public/lessons/weather/original-weather-report.pdf`: unmodified teacher-supplied Twinkl sheet, linked from the sentence-starters slide and Sources. The supplied Drive file was downloaded and its text checked against the attachment: the same one-page word bank and writing scaffold. The Pinterest image could not be retrieved, so the original local SVG supplies the warm-up visual.

Timing: 5 min warm-up + 10 model/language + 20 preparation + 4 rehearsal + up to 2 min per group + 3 reflection, plus transitions (approximately 55–65 min for 6–10 groups). The review quiz adds 6–8 min and can be used next lesson. For a large class, continue presentations in a second lesson. The teacher's short model is a scaffold to expand, not a 1–2 minute final script. Record a climate source for factual claims about real regions; invented regions can have coherent invented climates.

Weather vocabulary, role allocation, sentence starters, peer checks and delivery criteria support all seven required report elements. Flood/lightning wording follows the linked National Weather Service guidance; tense explanations reference the British Council. Four reaction-image moments reuse already-credited local Beauty assets, with new weather captions. No video is required. Core lesson content works without third-party media requests after loading.

Files: `src/lessons/weather.ts`, the registry entry in `src/lesson.ts`, and `public/lessons/weather/`. `tests/weather.spec.ts` covers links/backlinks, the original PDF, hidden notes/reveals, tense matching, exercise/quiz separation, saved project work and reset isolation, every slide's images, 320/390/768/1366px layouts and print separation. A small scoped header adjustment keeps the lesson navigation within 320px screens.

## Beauty, Part 2: Beyond Appearances

`/#/lessons/beauty-beyond-appearances` is now **The Photo Day Mystery**, a complete fictional story for A2–B1 (approximately 30–40 minutes). Maya and Noah receive a Photo Day invitation, try MirrorMix, follow a shoe trend, visit a gallery, learn why a cup matters, discover an edited photo, check a mystery message, make a new plan and reach Photo Day. Each of the nine chapters contains two short dialogue quizzes with three choices. The former budgeting, debate, courtroom and abstract-speech activities have been replaced.

The 18 questions check story details and simple vocabulary such as trend, edited and comfortable. Wrong answers can be retried; an explicit answer reveal does not complete a quiz. Both answers must be checked correctly to complete a chapter. Eleven captioned meme reactions unlock after correct answers, respect the global meme preference and reuse credited local images. Every opinion/partner question is optional and ungraded. The ending resolves the app mystery and shows friends respecting different tastes.

The same question objects supply the presentation, 18-round team quiz, three-page story worksheet, printable story pack and teacher key. Story block answers and chapter completion persist in the existing separate Studio storage. New chapter and question IDs keep previous Beauty Lab completions from marking the new story finished. The Block World map is now Photo Day Studio with nine corresponding stops; turning it off preserves story answers. A presentation question can open its corresponding story block in Block World.

Five optional gallery clips preserve the previously verified boundaries: Kayan 4:45–5:19, Mundari 6:04–6:22, Mursi 6:46–6:56, Mwila 7:31–8:03 and Yanomami 8:44–9:17. Only visible adornment is checked; no medical or origin claims are assessed. Captions and source context remain teacher resources. Memes target the fictional app and the learners' reactions, never the communities shown.

Content: `src/lessons/beauty-story.ts`, with lesson views generated in `beauty-2.ts`. `src/studio/StoryQuiz.tsx` renders the dialogue, checks answers and reveals the meme reward. `tests/studio-beauty.spec.ts` covers every answer, retries, deliberate reveals, state persistence, all chapter rewards, ending, media, gallery clips, print and phone layouts. `tests/beauty-2.spec.ts` checks presentation continuity, images, the team key, links and handout.

## Maths Part 3: Number Explorers

Open `/#/lessons/addition-adventure/lesson` for the six-station workshop. The Supermarket Challenge links forward to it; the workshop links back. Presentation, conversation, four-round teacher-led review, the two-page project worksheet, teacher key, sources and handout remain available through the shared lesson tools. Core number work stays within 20, with explicit optional two-step story challenges up to 100.

- `.../lesson/count`: tap the next number in forwards/backwards/twos sequences; all three complete the counting badge. Partner extension: one more using 0–19 cards.
- `.../lesson/counters`: place/remove blue and orange counters in two ten frames; both group counts must match. Includes 15+3, 8+5, 7+7, 10+9, optional first-group scaffold and two-dice models. The make-ten prompt splits 8+5 into 2 and 3.
- `.../lesson/line`: select one landing number at a time for 8+5, 15+3 or 14−6. Starting positions are not counted as jumps. A narrow screen scrolls the 0–20 line inside its own container.
- `.../lesson/stories`: support to 10, core to 20 and stretch to 100. Selected stories adapt the linked Twinkl sheets; missing-acorn and robot-error tasks are original additions. Each two-step challenge checks both answers. Hints show a strategy; correct feedback shows working. Tens/ones on paper replace the within-20 line for stretch.
- `.../lesson/maze`: original 3×3 autumn route, with eight mixed-operation clearings and a picnic finish. Wrong branches retain position and allow a retry. The user-supplied Education.com sheet is **addition-only**, so it is preserved as the original paper alternative, not described as the mixed maze.
- `.../lesson/finish`: the four requested exit questions, automatically checked without a timer, followed by a spoken explanation.

Station badges persist under `faboolous-lesson-v1:addition-adventure:lab-v1`; models, jumps and typed exercise answers reset on leaving their station. Badge reset requires confirmation and affects only this workshop. Original maths progress, quiz points and other lessons are separate. Each station gives one completion badge, except counting which requires all three patterns; repeated correct checks never duplicate badges. One successful counter model, one number-line task and one complete story earn their corresponding badges. Additional models and stories are optional.

The three original supplied PDFs were downloaded and inspected: middle cards (7 pages, within 20), higher cards (6 pages, questions to 100), and the Education.com addition-to-20 maze (1 page, visually checked). Unmodified copies are under `public/lessons/addition/` and linked under teacher resources because the original packs may include keys. All new automatic answers, hints and teacher working derive from the data in `src/numberLab.ts`. `src/lessons/addition.ts` holds slides, vocabulary, pacing, partner tasks, printable form and teacher notes. The interactive renderer is `src/NumberWorkshop.tsx`, with scoped `src/number-lab.css`; `Lesson.numberLab` enables it without another App screen. Native buttons allow tap and keyboard play; colour groups have accessible text labels, feedback is announced, motion is restrained and no sound/autoplay is required.

Suggested pacing: 6 min warm-up, 5 vocabulary with gestures, 10 counters, 8 visual strategies, 10 differentiated stories, 10 maze and 6 exit/reflection (55 min plus transitions). Choose tasks rather than require all extensions. `src/numberLab.test.ts` checks integer answers, number-line direction/bounds, make-ten splits, maze progression and story answers. `tests/number-lab.spec.ts` exercises all six stations, two-colour model validation, jump counting, two-step stories, wrong/correct maze branches, persistence/reset isolation, responsive widths, keyboard controls, original PDFs, lesson links and print output.


## Focused blocks and story worlds

Studio lessons now show one block at a time. Evidence checks use one question per block; sorting, writing fields and vocabulary gaps are split into groups of three. Previous/Next and the block overview keep navigation explicit. Direct activity links still work; a selected block uses `activity~block~part` in the hash. Stored block IDs stay unchanged, so previous answers, role cards, project notes and completion records survive the layout change. Supplemental talk, reactions and help expand separately. Navigation stays below the task without covering answers.

Block World also supports `peppa-pancakes` (Pancake Kitchen), `peppa-mister-skinnylegs` (Spider Garden), and `kikoriki-the-butterfly` (Butterfly Meadow). These reuse the existing verified episode steps and answer keys. Discussion prompts become individual blocks, each choice question has its own screen, and vocabulary matching keeps native selects. Story answers, checked status and deliberate reveals persist in the Studio's existing separate storage namespace. Discussion completion is self-reported, never an opinion grade. Original worksheets, team quizzes, presentations and teacher keys remain accessible; the presentation toolbar can open its current story step in Block World. The Pancakes embed stops at 4:45 before the next story in the supplied upload.

The mission board offers the full map. During an activity, the avatar/progress bar stays visible and the map opens on request, giving the task the full width. Game preference, local work and completed objectives survive mode changes. All world artwork is original SVG block geometry; no Roblox account or external game service is required. `src/studio/frames.ts` owns pagination, `episodes.ts` adapts story data, and `EpisodeStep.tsx` saves/checks story answers. `tests/studio-episodes.spec.ts` verifies all original story answers, matching, mode changes, refresh, direct links, packs and phone layouts. Existing Studio browser tests use the visible block overview to reach each task.

## The Science of Thinking (video discussion lesson)

Open `/#/lessons/science-of-thinking` → **Present**. B1 (A2 sentence starters on every talk slide), 45–55 min, teacher-led with pair talk. No story: 29 slides of watch → talk → quick check, with a GIF meme on most slides.

- **Flow:** title → pen-and-eraser warm-up (reveal) → "your first answer" talk → six words → five clips, each followed by a *Talk about clip N* slide (2–3 questions, ungraded) and 2–3 quick checks → ribbon-and-badge transfer puzzle → last word → ending.
- **Clips** of [Veritasium, *The Science of Thinking*](https://www.youtube.com/watch?v=UBVV8pch1dM) (2017): 1:29–2:59, 3:36–4:16, 4:22–5:28, 7:29–8:16, 10:34–11:49 (5 min 18 s). Checked against the auto-captions in `../science-of-thinking-prep/`; three ends moved 1–2 s so no word is cut. Preview playback before class. Each video slide has an *Open it on YouTube* fallback; no autoplay. The hard-font section (8:44–9:17) is skipped.
- **13 quick checks** (also the team quiz, worksheet and key): what the video says, with caption timestamps in the key, plus the two price puzzles.
- **Memes:** 16 G-rated GIPHY GIFs (Roll Safe, Math Lady, Kramer, Obama "It's called practice", Nosferatu at the light switch…), picked by hand and saved in `public/lessons/thinking/` (≈8 MB) so slides work offline. Captions are ours; Sources links each GIF to its GIPHY page. Rights stay with the owners (classroom use, like `public/voice-memes/`). With *reduce motion* on, a still frame is shown (new optional `Media.still`).
- Also fixed for every lesson: on phones, question slides with a meme now stack instead of squeezing the answers.

Content: `src/lessons/science-of-thinking.ts`. Tests: `src/thinking.test.ts`, `tests/science-of-thinking.spec.ts`.

## New episodes: Muddy Puddles, Daddy Loses His Glasses, Krash's New Teeth

Same format as the other episode quizzes (6 choices + 3 true/false + 6 word matches = 15 worksheet points, 10 team rounds, printable quiz, teacher key with caption timestamps). Single-episode uploads were found by YouTube search; English captions were retrieved and checked against every answer on 27 November 2026, with speakers cross-checked against the community transcripts / episode guide.

| Lesson | Video | Language focus |
| --- | --- | --- |
| `/#/lessons/peppa-muddy-puddles` | [WdvGYRaRHUs](https://www.youtube.com/watch?v=WdvGYRaRHUs) · Peppa Pig's Pretend Play · 5:00 | weather, clothes, rules with *must* |
| `/#/lessons/peppa-daddy-loses-his-glasses` | [Izul_xs5dWo](https://www.youtube.com/watch?v=Izul_xs5dWo) · Peppa Pig's Pretend Play · 5:00 | *in / on / under*, looking for lost things |
| `/#/lessons/kikoriki-krashs-new-teeth` | [3lRRrsLjeQA](https://www.youtube.com/watch?v=3lRRrsLjeQA) · official KikoRiki channel · 6:30 | teeth, the dentist, being brave, *should / shouldn't* |

Episode chain: Pancakes → Muddy Puddles → Daddy Loses His Glasses → Whistling; The Butterfly → Krash's New Teeth. Not assessed: the garbled Muddy Puddles caption line ("it's only bad" = "it's only mud") and the KikoRiki night scene (captions say Olga, the episode guide says Rosa). Content: `src/lessons/peppa.ts`, `src/lessons/teeth.ts`. Tests: `tests/peppa.spec.ts`, `tests/teeth.spec.ts`.

## The Christmas Chronicles (first 20 minutes)

`/#/lessons/christmas-chronicles` · [src/lessons/christmas.ts](src/lessons/christmas.ts). The teacher plays the film; the lesson holds only the talk and the quiz, with no video slides. Pause after 0:00–8:15, 8:15–14:30 and 14:30–20:35 (“Maybe Santa has a blanket?”) for each part’s four questions: 12 questions plus 6 vocabulary pairs make 18 worksheet points and 13 team rounds. The answers were checked against the film’s English subtitles; each one is in the key with its time. The warm-up uses the teacher’s four questions word for word. Memes are G-rated GIPHY GIFs in `public/lessons/christmas/`, with still frames for reduced motion. The teacher notes flag the car theft, the mild swearing and the dad who has died.

## UI pass on the new lessons (28 November 2026)

- **Series colours:** Peppa Pig is pink (`#c2185b`), KikoRiki is teal (`#0b7285`, via `kikorikiTheme` in [src/lessons/teeth.ts](src/lessons/teeth.ts)) and The Christmas Chronicles is red (`#b8322a`). The slide background takes a 5% wash of the lesson colour.
- **Picture tiles:** choice questions with two to four emoji answers show as picture tiles. On phones, three or more answers become compact rows.
- **New memes:** the new episodes use themed GIPHY memes stored in `public/lessons/episodes/`, created with the shared `giphy()` helper in [src/lessons/giphy.ts](src/lessons/giphy.ts). Memes smaller than 300px are scaled up.
- **Fixes:** on phones, the Split screen button is now a round icon, so it no longer covers Next. In the interactive worksheet, the pale headings and the dark-on-dark buttons are fixed. For quiz-based lessons, the second worksheet link is now called "Printable worksheet".

## Real memes everywhere (28 November 2026)

All museum paintings and stock photos used as memes were replaced with real, well-known G-rated GIPHY memes, using the shared `giphy()` helper. Each one has a still frame for reduced motion and a link to the original GIF.

- **Shared set (16)**, used by Beauty, Peppa, KikoRiki, Climate, Weather, Supermarket, Inventors, Weird Laws, Ownership and Multiplication: Grumpy Cat, Side-eye dog, Mordecai cringe, pink-suit strut, Pepe Silvia, Woody “I'm back”, SpongeBob mirror, Pooh “Think”, Doge “Deal with it”, staring owl, Surprised Pikachu, Kermit panic, Suspicious Fry, Kung Fu Panda “Let's do this”, sad SpongeBob, Carlton dance.
- **Climate (4):** chaotic forecast, Mickey packing, “Why not both?”, “We did it” high-five.
- **Ownership (4):** Gollum “My precious”, Finding Nemo seagulls “Mine!”, Wile E. Coyote searching, Buzz Lightyears everywhere.
- Documentary photos (communities, climates, inventions, laws) are not memes and were not changed. The old painting files are still in `public/lessons/beauty/`, `climate/` and `ownership/`, but nothing uses them now.
- **Voice memes (words):** in Inventors, Weird Laws and Multiplication, every one of the 24 lesson words now has its own matching GIPHY meme, stored in `public/lessons/words/`. Examples: *ban* is Gandalf's “You shall not pass”, *distribute* is Oprah's “You get a car!”, *quadratic* is Team Rocket's “make it double”. The same GIFs also appear on those lessons' slides. The other lessons' voice words already used GIPHY GIFs in `public/voice-memes/`.

## Luck, Effort & the Success Myth (simple video discussion lesson)

**Route:** `#/lessons/luck-and-success` (start: `npm run dev`, then http://localhost:5173/#/lessons/luck-and-success). The lesson home links to Present, Conversation, Team quiz, the 2-page student sheet (“Luck & Success worksheet”), Teacher notes & key, Slide handout and Sources & credits.

- **Easy to present:** 23 slides, B1–B2, about 60 minutes. Every part follows the same pattern: a picture, then a short clip, then pair talk with 2–3 sentence starters. Each picture has at most one or two buttons, and there are no quiz checks on the slides. The optional team quiz has 6 rounds with no calculations.
- **Video:** Veritasium, video ID `3LopI4YeC4I`. Six clips, 391 s (6:31): 0:09–1:18, 1:18–2:26, 2:55–5:09, 7:24–8:15, 9:30–9:49, 10:08–10:58. The cuts were checked against the English captions. The players use `youtube-nocookie` with no autoplay and have an “Open it on YouTube” link. The advert at the end is never shown.
- **Pictures** (`src/LuckLab.tsx`, numbers in `src/luck.ts`, all invented):
  - Group project: bars adding up to 140%, with an “Add them up” button.
  - Success iceberg: “Reveal one more” card at a time.
  - Eight words with memes: tap a word.
  - A head start that grows: “Next season”, plus a “Coach rotates” switch.
  - Close race: one button, “Add 5% luck”. A and B win on skill; with luck, B and D win.
  - Highlight feed: “Show everyone who tried”.
  - Stand on the line: 3 statements.
- **Simplified after feedback:** removed the polls, the birthday calendar, the slider/prediction/reroll Selection Lab, the influence sort, the 3-part pair talk and the group proposal. The proposal is now one line on the exit ticket.
- **Saved state:** quiz scores are saved under `faboolous-lesson-v1:luck-and-success` and the student sheet under `…:form`. Maths progress (`faboolous-v1`) is never touched. The quiz reset and the sheet's “Clear” both ask for confirmation.
- **Voice memes:** the eight words show their own captioned GIF when said or tapped. Listening is opt-in, and tapping works without a microphone. **For all lessons:** listening pauses while a YouTube player is on screen, and on phones the button is now a round icon that no longer covers the Previous button.
- **Sources (checked 28 Nov 2026):**
  - NASA release 17-054: 12 chosen from more than 18,300 applicants.
  - NASA / Anne McClain (2020): 11 graduated.
  - Ross & Sicoly (1979).
  - Parent-Harvey et al. (2014).
  - The cautions are in the teacher key under “Be careful”.

**Asset manifest** (all files are in `public/lessons/luck/` as WebP plus a `-still.jpg` for reduced motion; source `https://giphy.com/gifs/<id>`; G-rated on GIPHY, rights stay with the owner, used for classroom purposes with a link. Change: none, apart from the caption, which is ours. Status: in use.)

| File | GIPHY id | Creator | Used for |
| --- | --- | --- | --- |
| lucky | yaYV8i5n1OjZe | @ben-l | Title slide |
| i-did | yDcE7KU8ZIaBVm0im5 | @brittanybroski | “When everyone did 60% of the group project.” |
| all-about-me | DFKT0TolbqpWv7lxZ6 | @PBSSoCal | BIAS (word + talk slide) |
| dice | 3ohjUMQWKmu9GbjP4A | @heyarnold | LUCK |
| cat-working | pOKrXLf9N5g76 | — | EFFORT |
| come-in | 9ombSPmG6i3AryZ4lI | @jennrobbins | OPPORTUNITY |
| head-start | 3oKHWgwdJKTpRFHtpC | @spongebob | ADVANTAGE |
| results | 2MGiqFczMpJGFFS6gw | @LegendSeeds | OUTCOME |
| try-again | xUNd9SyTTuCQrWj7y0 | @nickrewind | PERSEVERANCE |
| thank-you | PNwuDV9ut4h55AshNB | @cbc | GRATEFUL |
| where-everybody | Quzzsh5jKnJQI | @superdeluxe | “Winner stories: the missing rows…” |
| each-others-backs | QdX7XIkBjw6zk63rZZ | @TheBearFX | “Acknowledging help did not delete my effort.” |
| rain-plans | hTAXL8ZLaE101i61mN | @foilarmsandhog | “The weather had other plans.” |
| level-up | mB0DmKFQdvFUMhpV1H | @Opportuni | “Better opportunities unlocked…” |
| teamwork | dSetNZo2AJfptAk9hp | @abi-bock | Ending + quiz celebration |
| *(reused)* `lessons/words/product.webp` | gsNJquWNIJ8mKbipk3 | @thenopecat | “Five percent just rearranged the leaderboard.” |

The pictures are original HTML/CSS drawn from invented lesson data; no video frames are copied.

**Verification (28 Nov 2026):**
- `tsc` is clean, `npm run build` passes, unit tests pass 87/87 and Playwright passes 110/110 (`tests/luck.spec.ts` adds 4).
- The browser tests cover:
  - all 23 slides at 1366×768 and 390×844, with no page errors, no horizontal overflow, and every meme loaded;
  - embed IDs and ranges, with no autoplay;
  - every picture button;
  - word taps;
  - print views without answers;
  - quiz-reset isolation.
- Speech recognition is **mocked** in tests; the physical microphone was not tested. The YouTube embeds were checked by URL and the clip times against the captions, not by playing them. Preview the clips once before class.
