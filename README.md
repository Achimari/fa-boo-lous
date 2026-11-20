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

---

# English lessons

The site also hosts teacher-led English lessons. Click **Lessons** in the top navigation, or open a lesson directly.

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

Every slide has its own URL (e.g. `…/presentation/check-3`), so links can be copied and refresh, Back and Forward all work. Unknown lessons, views or slides show a clear message. The same views exist for all five older lessons, e.g. `#/lessons/airbnb/presentation`. Their original interactive worksheets are at `#/lessons/<id>/worksheet`, and the **English quiz** tab still works as before.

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
| meme-athens.jpg | "…everyone suddenly wears the same shoes" | Raphael | Public domain |
| meme-prodigal.jpg | "Fashion trends returning…" | Rembrandt | Public domain |
| meme-narcissus.jpg | Beauty-filter joke | Caravaggio | Public domain |
| meme-thinker.jpg | "…remembering the meme but forgetting the vocabulary" | AndrewHorne / Rodin | Public domain |
| meme-napoleon.jpg | Confident prediction | J.-L. David | Public domain |
| meme-owl.jpg | Watching the video | Trebol-a (derivative: Stemo) | CC BY-SA 3.0 |
| meme-courbet.jpg | "When your prediction sounded convincing…" | Courbet | Public domain |
| meme-scream.jpg | "Quiz time" | Munch | Public domain |
| meme-cardsharps.jpg | "Team agrees immediately. Suspicious." | Caravaggio | Public domain |
| meme-washington.jpg | "Going with answer B" | Leutze | Public domain |
| meme-grumpy.jpg | Lost point | Gage Skidmore | CC BY-SA 3.0 |
| meme-bruegel.jpg | Final-score celebration | Bruegel | Public domain |

The 12 meme moments are real reaction images with our own captions: classical-art memes plus Grumpy Cat. Branded meme templates (Drake, Distracted Boyfriend, etc.) are copyrighted with no reuse licence, so they were not used. Memes appear only in their own frame and never on documentary photos. Documentary photos showing nudity were excluded. Photo alt text is neutral so it doesn't reveal the community before the checkpoint. The recall slide reuses `public/quiz/rainforest.jpg` from the Amazon lesson.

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
| meme-caillebotte.jpg | "The weather forecast: bring options." | Caillebotte | Public domain |
| meme-suitcase.jpg | "Me packing for every possible season." | Familydestinationsguide.com Images | CC BY 2.0 |
| meme-monet.jpg | "Sunglasses AND an umbrella" | Monet (NGA) | CC0 |
| meme-wanderer.jpg | "…after finding ONE reliable source." | C. D. Friedrich | Public domain |

The other 6 of the 10 memes reuse the Beauty lesson's files with new captions: The Thinker (one cold day ≠ climate), owl, Scream, Napoleon (third-person "s"), Washington and Bruegel.

## Supermarket Challenge (second maths lesson)

Direct link: `#/lessons/supermarket-challenge` (steps: `…/lesson/prices`, `scan`, `stories`, `shops`, `budget`, `explain`, `bonus`).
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

`/#/lessons/beauty-beyond-appearances` continues Beauty Around the World, with automatic links in both directions. B1–B2, 60–65 minutes when selecting 2–3 of the six discussion dilemmas. Includes an original reflective teacher opening, five short video excerpts, observation notes, a source check, everyday dilemmas, an ungraded philosophical vote, a 60–90 second speech task, peer feedback, a two-page saved/printable planner and an optional six-round argument/vocabulary quiz. Opinions are never automatically graded.

The English auto-captions of EBKT8MegMus were retrieved and checked for Part 2: Kayan 4:45–5:19; Mundari 6:04–6:22; Mursi 6:46–6:56; Mwila 7:31–8:03; Yanomami 8:44–9:17. The excerpts deliberately avoid unsupported origin stories, graphic procedure descriptions and the disparaging Yanomami generalisation after 9:17. Narrator claims are separated from observations; no exact ingredients, neck-coil weights or medical effects are assessed. Mursi Online supplies an explicit challenge to the slave-trade origin story. No new PowerPoint was supplied: paused video frames support predictions instead of a claimed photo deck.

Discussion scenarios cover filters, school appearance rules, conformity, meaningful objects, an audience-free world and compliments beyond appearance. Abstract questions cover beauty and memory, perfection, authenticity and the difference between personal preference and a social standard. The speech asks for a claim, one cultural example, one everyday/imagined example, a counterargument and a closing question. Students can use fictional people rather than share personal appearance concerns. Four paragraphs of the original teacher opening are stored in `openingSpeech`; full text is also in the opening slide's teacher notes. Two captioned reaction images reuse credited Part 1 assets.

Implementation: one content file `src/lessons/beauty-2.ts` and one registry entry. Existing presentation, conversation, print and scoring tools are reused. `tests/beauty-2.spec.ts` verifies links, opening notes, the final excerpt boundary, source-check slide, all images, discussion scenarios, saved work, mobile width and print separation.
