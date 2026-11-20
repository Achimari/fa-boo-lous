/// <reference types="vite/client" />
import { expect, test } from "vitest";
import { answerKey } from "./EnglishQuiz";
import { answerText } from "./LessonViews";
import { conversationOf, findLesson, freshQuiz, lessons, loadQuiz, Media, parseRoute, saveQuiz, storageKey, toggleAward, totals } from "./lesson";
import { quizzes } from "./quizzes";

const beauty = findLesson("beauty-around-the-world")!;

test("registry: new lessons plus all five existing lessons, unique ids", () => {
  expect(lessons.map((l) => l.id)).toEqual(["beauty-beyond-appearances", "final-weather-report", "psychology-of-ownership", "supermarket-challenge", "kikoriki-the-bench", "peppa-whistling", "peppa-potato-city", "school-rock-band-2", "understanding-climate", "beauty-around-the-world", "school-of-rock", "miss-rabbits-taxi", "amazon-tribes", "airbnb", "kikoriki"]);
  for (const l of lessons) expect(new Set(l.steps.map((s) => s.id)).size).toBe(l.steps.length);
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

test("media: every image exists, 12 distinct memes, none on documentary slides", () => {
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
  expect(memes.size).toBe(12);
  const files = Object.keys(import.meta.glob("../public/**/*.{jpg,png}")).map((f) => f.replace("../public/", ""));
  for (const src of [...memes, ...all.map((m) => m.src)]) expect(files, src).toContain(src);
  // Alt text must not reveal the community before the checkpoint.
  for (const s of beauty.steps) if (s.kind === "photo") expect(s.photo.alt).not.toMatch(/Afar|Apatani|Bodi|Dayak|Himba/);
});
