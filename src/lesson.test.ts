/// <reference types="vite/client" />
import { expect, test } from "vitest";
import { answerKey } from "./EnglishQuiz";
import { answerText, viewsOf } from "./LessonViews";
import { conversationOf, findLesson, freshQuiz, lessons, libraryQuery, loadQuiz, Media, parseRoute, saveQuiz, seriesOf, shelfOrder, storageKey, SUBJECTS, toggleAward, totals } from "./lesson";
import { quizzes } from "./quizzes";

const beauty = findLesson("beauty-around-the-world")!;

/** The 29 lessons registered before the library was unified (Dec 2026). New lessons may be added; none may vanish. */
const BASELINE = ["luck-and-success", "multiplication-heist", "christmas-chronicles", "weird-american-laws", "inventors-and-inventions", "science-of-thinking", "school-of-rock-3", "addition-adventure", "beauty-beyond-appearances", "final-weather-report", "psychology-of-ownership", "supermarket-challenge", "kikoriki-the-bench", "kikoriki-the-butterfly", "kikoriki-krashs-new-teeth", "peppa-whistling", "peppa-potato-city", "peppa-mister-skinnylegs", "peppa-pancakes", "peppa-muddy-puddles", "peppa-daddy-loses-his-glasses", "school-rock-band-2", "understanding-climate", "beauty-around-the-world", "school-of-rock", "miss-rabbits-taxi", "amazon-tribes", "airbnb", "kikoriki"];

test("registry: one library holds every earlier lesson exactly once, plus the original maths adventure", () => {
  const ids = lessons.map((l) => l.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const id of [...BASELINE, "food-adventure"]) expect(ids.filter((x) => x === id), id).toHaveLength(1);
  // The five original English picker quizzes are ordinary library lessons now.
  for (const q of quizzes) expect(findLesson(q.id)!.subject).toBe("english");
  for (const l of lessons) expect(new Set(l.steps.map((s) => s.id)).size).toBe(l.steps.length);
});

test("subjects are explicit and series are ordered", () => {
  for (const l of lessons) expect(Object.keys(SUBJECTS)).toContain(l.subject);
  expect(lessons.filter((l) => l.subject === "maths").map((l) => l.id).sort()).toEqual(["addition-adventure", "food-adventure", "multiplication-heist", "supermarket-challenge"]);
  expect(seriesOf(findLesson("supermarket-challenge")!).map((l) => l.id)).toEqual(["food-adventure", "supermarket-challenge", "addition-adventure"]);
  expect(seriesOf(findLesson("school-of-rock")!).map((l) => l.id)).toEqual(["school-of-rock", "school-rock-band-2", "school-of-rock-3"]);
  expect(findLesson("food-adventure")!.title).toBe("Maths Part 1: Fa-Boo-Lous Food Adventure");
});

test("views come from content: every lesson can start; no tool without data behind it", () => {
  for (const l of lessons) {
    const modes = viewsOf(l).map((v) => v.mode);
    expect(modes[0], l.id).toBe("lesson");
    expect(modes.includes("quiz"), l.id).toBe(l.quiz.length > 0);
    expect(modes.includes("presentation"), l.id).toBe(l.steps.length > 0);
    expect(modes.includes("activity"), l.id).toBe(!!l.form);
    expect(modes.includes("pack"), l.id).toBe(!!l.studio);
    expect(modes).toContain("key");
  }
  expect(viewsOf(findLesson("supermarket-challenge")!).map((v) => v.mode)).not.toContain("quiz");
  expect(viewsOf(findLesson("food-adventure")!).map((v) => v.mode)).toEqual(["lesson", "key"]);
});

test("adapter keeps every existing answer: one quiz item per choice question, one per matching set", () => {
  for (const q of quizzes) {
    const l = findLesson(q.id)!;
    const flat = l.quiz.flatMap((x) => (x.type === "match" ? x.items.map((m) => "ABCDEFGH"[m.answer]) : x.type === "choice" ? [String(x.answer)] : []));
    expect(flat).toEqual(answerKey(q).map(([, v]) => v));
    expect(l.legacy).toBe(q);
  }
  // A second lesson really goes through the shared presentation/conversation tools.
  expect(findLesson("airbnb")!.steps.some((s) => s.kind === "video")).toBe(true);
  expect(conversationOf(findLesson("airbnb")!).length).toBeGreaterThan(0);
});

test("only the first five communities, in video order, stopping before Kayan (4:45)", () => {
  const names = beauty.steps.flatMap((s) => (s.kind === "checkpoint" ? [s.reveal.name] : []));
  expect(names).toEqual(["Afar", "Apatani", "Bodi (Me'en)", "Dayak", "Himba"]);
  const videos = beauty.steps.flatMap((s) => (s.kind === "video" ? [[s.start ?? 0, s.end!]] : []));
  expect(videos).toEqual([[0, 95], [96, 131], [132, 208], [209, 234], [235, 284]]);
});

test("quiz: 5 MC (one per community), 2 matching, 2 true/false, 1 short answer, each with video evidence", () => {
  const q = beauty.quiz;
  expect(q).toHaveLength(10);
  const tf = q.filter((x) => x.type === "choice" && x.options.map((o) => o.text).join() === "True,False");
  const mc = q.filter((x) => x.type === "choice" && !tf.includes(x));
  expect(mc.map((x) => x.q.match(/Afar|Apatani|Bodi|Dayak|Himba/)?.[0])).toEqual(["Afar", "Apatani", "Bodi", "Dayak", "Himba"]);
  expect(tf).toHaveLength(2);
  expect(q.filter((x) => x.type === "match")).toHaveLength(2);
  expect(q.filter((x) => x.type === "open")).toHaveLength(1);
  for (const x of q.filter((x) => x.type !== "open")) expect(x.note).toMatch(/\d:\d\d/);
  expect(q.map(answerText).slice(0, 9).join(" | ")).toBe(
    "B) Sharp, pointed teeth | C) To make women look less attractive to raiders | A) Cow's blood and milk | " +
      "C) With brass weights, adding more each year | B) Butterfat and red ochre | " +
      "Afar → D · Apatani → E · Bodi → B · Dayak → A · Himba → C | Afar → C · Apatani → A · Bodi → E · Dayak → D · Himba → B | " +
      "B) False | A) True",
  );
});

test("routes", () => {
  expect(parseRoute("#/lessons")).toEqual({ id: undefined, mode: undefined, item: undefined });
  expect(parseRoute("#/lessons/beauty-around-the-world/presentation/check-2")).toEqual({ id: "beauty-around-the-world", mode: "presentation", item: "check-2" });
  expect(parseRoute("#/lessons?subject=maths&q=pizza")).toEqual({ id: undefined, mode: undefined, item: undefined });
  expect(parseRoute("#/lessons/food-adventure/lesson/level-3")).toEqual({ id: "food-adventure", mode: "lesson", item: "level-3" });
  expect(libraryQuery("maths", " pizza ")).toBe("?subject=maths&q=pizza");
  expect(libraryQuery("", "")).toBe("");
  expect(parseRoute("#/somewhere")).toBeNull();
  expect(parseRoute("")).toBeNull();
});

test("team scoring: one toggle = one point, toggling again corrects it", () => {
  let s = freshQuiz();
  s = toggleAward(s, "q1", 0);
  s = toggleAward(s, "q1", 1);
  s = toggleAward(s, "q2", 0);
  expect(totals(s)).toEqual([2, 1, 0]);
  s = toggleAward(s, "q1", 0);
  expect(totals(s)).toEqual([1, 1, 0]);
});

test("lesson state is namespaced and never touches the maths save", () => {
  const store = new Map<string, string>([["faboolous-v1", "maths"]]);
  globalThis.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) } as Storage;
  saveQuiz("airbnb", toggleAward(freshQuiz(), "x", 2));
  expect(loadQuiz("airbnb").awards).toEqual({ x: [2] });
  expect(loadQuiz("beauty-around-the-world").awards).toEqual({});
  expect(store.get("faboolous-v1")).toBe("maths");
  expect(storageKey("airbnb")).not.toBe("faboolous-v1");
  globalThis.localStorage = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } } as unknown as Storage;
  expect(loadQuiz("airbnb")).toEqual(freshQuiz());
  expect(saveQuiz("airbnb", freshQuiz())).toBe(false);
});

test("media: every image exists, 16 distinct memes, none on documentary slides", () => {
  const all: Media[] = [];
  const memes = new Set<string>();
  for (const s of beauty.steps) {
    if (s.meme) memes.add(s.meme.src);
    if (s.kind === "photo" || s.kind === "checkpoint") {
      expect(s.meme).toBeUndefined();
      all.push(s.photo);
    }
    if (s.kind === "big" && s.image) all.push(s.image);
  }
  beauty.quiz.forEach((q) => q.meme && memes.add(q.meme.src));
  memes.add(beauty.celebration!.src);
  expect(memes.size).toBe(16);
  const files = Object.keys(import.meta.glob("../public/**/*.{jpg,png,webp}")).map((f) => f.replace("../public/", ""));
  for (const src of [...memes, ...all.map((m) => m.src)]) expect(files, src).toContain(src);
  // Alt text must not reveal the community before the checkpoint.
  for (const s of beauty.steps) if (s.kind === "photo") expect(s.photo.alt).not.toMatch(/Afar|Apatani|Bodi|Dayak|Himba/);
});

test("library shelf: each series sits together in part order, every lesson exactly once", () => {
  const shelf = shelfOrder(lessons);
  expect(new Set(shelf.map((l) => l.id)).size).toBe(lessons.length);
  for (const name of new Set(lessons.flatMap((l) => (l.series ? [l.series.name] : [])))) {
    const at = shelf.flatMap((l, i) => (l.series?.name === name ? [i] : []));
    expect(at[at.length - 1] - at[0], name).toBe(at.length - 1);
    expect(at.map((i) => shelf[i].series!.part), name).toEqual([...at.map((i) => shelf[i].series!.part)].sort((a, b) => a - b));
  }
  // Every lesson names its own cover scene: no shared fallback in the current library.
  expect(lessons.filter((l) => !l.cover).map((l) => l.id)).toEqual([]);
});
