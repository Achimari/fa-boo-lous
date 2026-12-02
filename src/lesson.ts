/**
 * Shared lesson model. A lesson is data: steps for Presentation, prompts for Conversation
 * (derived from "discuss" steps), questions for the team Quiz, and sources/credits for print.
 * Add a lesson = add a content file + one entry in `lessons` below. No UI changes.
 */
import { quizzes, type Quiz, type Section } from "./quizzes";
import beauty from "./lessons/beauty";
import climate from "./lessons/climate";
import rockBand from "./lessons/rock-band";
import supermarket, { type ShopLesson } from "./lessons/supermarket";
import { createPeppaLessons } from "./lessons/peppa";
import { createBenchLesson } from "./lessons/bench";
import { createButterflyLesson } from "./lessons/butterfly";
import { createTeethLesson } from "./lessons/teeth";
import { createChristmasLesson } from "./lessons/christmas";
import ownership from "./lessons/ownership";
import weather from "./lessons/weather";
import beautyTwo from "./lessons/beauty-2";
import addition from "./lessons/addition";
import rockBingo from "./lessons/rock-bingo";
import scienceOfThinking from "./lessons/science-of-thinking";
import inventors from "./lessons/inventors";
import weirdLaws from "./lessons/weird-laws";
import multiplication from "./lessons/multiplication";
import luck from "./lessons/luck";
import foodAdventure from "./lessons/food-adventure";
import type { Studio } from "./studio/types";

/** A picture with its credit. `src` is relative to public/. */
/** `still`: a first-frame image shown instead of an animated GIF when the viewer prefers reduced motion. */
export type Media = { src: string; alt: string; credit?: string; licence?: string; source?: string; still?: string };
/** Humour is kept apart from documentary photos: memes only ever render in the meme slot. */
export type Meme = Media & { caption: string };

type ChoiceSection = Extract<Section, { type: "choice" }>;
type MatchSection = Extract<Section, { type: "match" }>;
/** Questions reuse the existing quiz shapes; `note` is teacher-only evidence (timestamp, quote). */
export type Question = { id: string; note?: string; meme?: Meme } & (
  | ({ type: "choice" } & ChoiceSection["questions"][number])
  | ({ type: "match"; q: string; why?: string; items: (MatchSection["items"][number] & { why?: string })[] } & Pick<MatchSection, "meanings" | "pictures">)
  | { type: "open"; q: string; model: string; accept: string[] }
);

/** Verified information shown only after a deliberate reveal. */
export type Fact = { label: string; text: string };
export type Reveal = { name: string; place: string; facts: Fact[] };

type StepBase = { id: string; phase: string; title: string; notes?: string; meme?: Meme };
export type GapExercise = { instruction: string; bank: string[]; items: { text: string; answers: string[]; why?: string }[]; evidence?: string };
export type DialogueTask = { prompt: string; roles: string[]; phrases: string[] };
export type Step = StepBase &
  (
    | { kind: "big"; text?: string; sub?: string; list?: string[]; facts?: Fact[]; image?: Media; link?: { label: string; href: string } }
    /** A map with a text legend; pins are % positions on the image so labels stay readable text. */
    | { kind: "map"; image: Media; legend: { color: string; label: string; text: string }[]; pins?: { x: number; y: number; label: string; left?: boolean }[] }
    | { kind: "poll"; options: string[] }
    | { kind: "picture-game"; cards: { word: string; image: Media }[] }
    | { kind: "discuss"; prompts: string[]; starters?: string[]; followUps?: string[]; write?: boolean }
    | { kind: "vocab"; words: { word: string; meaning: string; example?: string }[]; starters?: string[] }
    | { kind: "question"; question: Question; discuss?: string }
    /** Identity stays out of the slide (and alt text) until the matching checkpoint. */
    | { kind: "photo"; photo: Media; prompts: string[]; reveal?: Reveal; revealLabel?: string }
    | { kind: "table"; columns: string[]; rows: string[]; instructions: string[] }
    | { kind: "video"; youtube: string; start?: number; end?: number; prompt: string; configKey?: string }
    | { kind: "exercise"; exercise: GapExercise }
    | { kind: "dialogue"; task: DialogueTask }
    | { kind: "checkpoint"; photo: Media; reveal: Reveal; check: Question; discuss: string }
    | { kind: "meme" }
    /** Interactive blocks of the Luck & Success lesson (src/LuckLab.tsx); each has a static print version. */
    | { kind: "lab"; lab: "credit" | "words" | "iceberg" | "loop" | "race" | "feed" | "line"; words?: { word: string; meaning: string; example: string; meme: Meme }[] }
  );

export type Source = { label: string; url: string; supports: string };

/** A printable, optionally typed-in group worksheet. Field ids key the saved answers. */
export type Field = { id: string; label: string; lines?: number; hint?: string };
export type FormBlock = {
  title?: string;
  intro?: string;
  layout: "table" | "inline" | "lines" | "drawing" | "panels" | "list" | "checklist";
  fields?: Field[];
  panels?: { title: string; fields: Field[] }[];
  items?: string[];
  note?: string;
};
export type Form = { title: string; subtitle: string; mission: string; footer: string; origin?: string; pages: { title?: string; blocks: FormBlock[] }[] };
/** Offline research material so groups can work without internet. */
export type ResearchCard = { place: string; group: string; region: string; facts: Fact[]; ideas: string[]; sources: { label: string; url: string }[] };

/** Library filter. Set explicitly on every lesson; never inferred from titles or ids. */
export const SUBJECTS = { english: "English", maths: "Maths" } as const;
export type Subject = keyof typeof SUBJECTS;
/** An established numbered sequence; the overview links every part in order. */
export type Series = { name: string; part: number };
/** Library/overview artwork (src/covers.tsx). Pick a scene that shows the lesson's world, never an answer or a reveal. */
export type CoverArt = "party" | "stage" | "forecast" | "climate" | "vault" | "basket" | "trail" | "dice" | "gavel" | "bulb" | "mind" | "mug" | "camera" | "mirror" | "screen" | "night" | "jungle" | "house" | Subject;
export type CoverProp = "bench" | "butterfly" | "tooth" | "ears" | "whistle" | "coaster" | "spider" | "pancakes" | "puddle" | "glasses" | "taxi" | "mic" | "guitar" | "drums";
/** `accent` defaults to the lesson theme's --accent. */
export type Cover = { art: CoverArt; prop?: CoverProp; accent?: string };

export type Lesson = {
  id: string;
  subject: Subject;
  series?: Series;
  icon: string;
  cover?: Cover;
  kicker: string;
  title: string;
  subtitle: string;
  summary: string;
  /** e.g. "B1–B2 · 45–60 min" */
  meta?: string;
  steps: Step[];
  quiz: Question[];
  sources?: Source[];
  /** Plain-text credits for legacy lessons that predate structured media. */
  credits?: string[];
  related?: { id: string; label: string }[];
  /** Extra teacher-key sections (plan, arithmetic, caveats), printed before the quiz key. */
  keyNotes?: { title: string; items: string[] }[];
  /** Shown on the quiz's final-scores screen. */
  celebration?: Meme;
  /** CSS custom properties that re-colour the shared views (e.g. { "--accent": "#2f7d55" }). */
  theme?: Record<string, string>;
  /** Group worksheet (view: "activity") and research cards + group list (view: "research"). */
  form?: Form;
  cards?: ResearchCard[];
  /** Original interactive worksheet, kept for the existing English quizzes. */
  legacy?: Quiz;
  /** One connected student worksheet, using the same lesson content and question types. */
  /** Interactive shopping lesson (maths): stages, cases and memes. */
  shop?: ShopLesson;
  numberLab?: boolean;
  multiplicationLab?: boolean;
  /** The original Fa-Boo-Lous food adventure (src/Adventure.tsx): eight missions, budget and finale. */
  adventure?: boolean;
  /** Ready-made files for the teacher (PDFs in public/). */
  downloads?: { label: string; href: string }[];
  investigation?: { instructions: string; cases: { id: string; icon: string; title: string; scenario: string; teacherNote: string }[] };
  /** Activity-based studio lesson (default view when present). */
  studio?: Studio;
  /** Optional word-bank retrieval round used inside a studio. */
  review?: GapExercise;
  session?: { exercise: GapExercise; talks: { title: string; prompt: string; starter: string }[]; videoKey?: string; meme: Meme; memeVideo?: Media };
};

/** Adapter: an existing English quiz becomes a lesson that the shared views can present. */
export function fromQuiz(quiz: Quiz): Lesson {
  const steps: Step[] = [{ id: "intro", phase: "Start", kind: "big", title: quiz.title, text: quiz.subtitle, sub: quiz.intro }];
  const questions: Question[] = [];
  quiz.sections.forEach((s, si) => {
    const base = { phase: s.title.split(".")[0], title: s.title };
    if (s.type === "video") steps.push({ ...base, id: `s${si}`, kind: "video", youtube: s.youtube, prompt: s.prompt });
    if (s.type === "discuss")
      steps.push({ ...base, id: `s${si}`, kind: "discuss", prompts: s.questions, starters: s.prompt ? [s.prompt] : undefined });
    if (s.type === "dialogue")
      steps.push({ ...base, id: `s${si}`, kind: "big", text: s.prompt, sub: s.phrases.join(" · ") });
    const qs: Question[] =
      s.type === "choice"
        ? s.questions.map((q, i) => ({ ...q, type: "choice", id: `s${si}q${i}` }))
        : s.type === "match"
          ? [{ type: "match", id: `s${si}`, q: s.title, meanings: s.meanings, items: s.items, pictures: s.pictures }]
          : [];
    qs.forEach((q) => steps.push({ ...base, id: q.id, kind: "question", question: q }));
    questions.push(...qs);
  });
  return {
    id: quiz.id,
    subject: "english",
    series: quiz.series,
    icon: quiz.icon,
    cover: quiz.cover,
    kicker: quiz.kicker,
    title: quiz.title,
    subtitle: quiz.subtitle,
    summary: quiz.intro,
    steps,
    quiz: questions,
    credits: quiz.credits,
    legacy: quiz,
  };
}

export const lessons: Lesson[] = [foodAdventure, luck, multiplication, createChristmasLesson(fromQuiz), weirdLaws, inventors, scienceOfThinking, rockBingo, addition, beautyTwo, weather, ownership, supermarket, createBenchLesson(fromQuiz), createButterflyLesson(fromQuiz), createTeethLesson(fromQuiz), ...createPeppaLessons(fromQuiz), rockBand, climate, beauty, ...quizzes.map(fromQuiz)];
export const findLesson = (id?: string) => lessons.find((l) => l.id === id);

/** Conversation prompts are derived from discuss steps, so there is one source of truth. */
export function conversationOf(lesson: Lesson) {
  return lesson.steps.flatMap((s) =>
    s.kind === "discuss"
      ? s.prompts.map((prompt) => ({ prompt, phase: s.phase, starters: s.starters, followUps: s.followUps }))
      : s.kind === "checkpoint" || (s.kind === "question" && s.discuss)
        ? [{ prompt: s.discuss!, phase: s.phase, starters: undefined, followUps: undefined }]
        : [],
  );
}

export const MODES = ["lesson", "presentation", "conversation", "quiz", "worksheet", "activity", "research", "investigation", "pack", "key", "handout", "sources"] as const;
export type Mode = (typeof MODES)[number];
/** "#/lessons/<id>/<mode>/<item>" → parts. Unknown parts are left for the UI to handle.
 *  The library keeps its filter in a query: "#/lessons?subject=maths&q=peppa". */
export function parseRoute(hash: string) {
  const [, root, id, mode, item] = decodeURIComponent(hash.replace(/^#/, "").split("?")[0]).split("/");
  if (root !== "lessons") return null;
  return { id: id || undefined, mode: mode as Mode | undefined, item: item || undefined };
}
export const href = (...parts: (string | undefined)[]) => "#/" + ["lessons", ...parts.filter(Boolean)].join("/");
/** The teacher area: the only page outside the lesson routes. */
export const TEACHERS = "#/teachers";
/** The library with the teacher's last filter/search, so "All lessons" returns to where they were. */
const LIBRARY_KEY = "faboolous-library-v1";
export const libraryQuery = (subject?: Subject | "", q?: string) => {
  const p = new URLSearchParams();
  if (subject) p.set("subject", subject);
  if (q?.trim()) p.set("q", q.trim());
  const s = p.toString();
  return s ? `?${s}` : "";
};
export function rememberLibrary(query: string) {
  try {
    sessionStorage.setItem(LIBRARY_KEY, query);
  } catch {}
}
export function libraryHref() {
  try {
    return href() + (sessionStorage.getItem(LIBRARY_KEY) || "");
  } catch {
    return href();
  }
}
/** Library order: registry order, except that a series is shelved together, in part order, where its first part appears. */
export function shelfOrder(list: Lesson[]) {
  const out: Lesson[] = [],
    seen = new Set<string>();
  for (const l of list) {
    if (seen.has(l.id)) continue;
    const group = l.series ? list.filter((x) => x.series?.name === l.series!.name).sort((a, b) => a.series!.part - b.series!.part) : [l];
    for (const x of group) seen.add(x.id), out.push(x);
  }
  return out;
}
/** Lessons in the same series, in order. */
export const seriesOf = (l: Lesson) => (l.series ? lessons.filter((x) => x.series?.name === l.series!.name).sort((a, b) => a.series!.part - b.series!.part) : []);

/* ---------- Team scoring: one point per question per team, toggled by the teacher ---------- */
export type QuizState = { teams: string[]; awards: Record<string, number[]> };
export const freshQuiz = (): QuizState => ({ teams: ["Team A", "Team B", "Team C"], awards: {} });
/** Toggling twice removes the point, so duplicates are impossible and mistakes can be corrected. */
export function toggleAward(s: QuizState, questionId: string, team: number): QuizState {
  const got = s.awards[questionId] || [];
  const next = got.includes(team) ? got.filter((t) => t !== team) : [...got, team];
  return { ...s, awards: { ...s.awards, [questionId]: next } };
}
export const totals = (s: QuizState) => s.teams.map((_, t) => Object.values(s.awards).filter((a) => a.includes(t)).length);

/** Lesson state lives under its own key, never touching the maths game's `faboolous-v1`. */
export const storageKey = (lessonId: string) => `faboolous-lesson-v1:${lessonId}`;
export function load<T extends object>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return { ...fallback, ...JSON.parse(raw) };
  } catch {}
  return fallback;
}
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
export const loadQuiz = (lessonId: string) => load(storageKey(lessonId), freshQuiz());
export const saveQuiz = (lessonId: string, s: QuizState) => save(storageKey(lessonId), s);
/** Typed group work and the group list are stored apart from quiz scores. */
export const formKey = (lessonId: string) => `${storageKey(lessonId)}:form`;
export const groupsKey = (lessonId: string) => `${storageKey(lessonId)}:groups`;

/** "1:36" for teacher-facing timestamps. */
export const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
