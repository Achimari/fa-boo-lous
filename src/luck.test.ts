/// <reference types="vite/client" />
import { expect, test } from "vitest";
import { findLesson, storageKey } from "./lesson";
import { REFERENCE, rank, seasons, show } from "./luck";
import lesson, { clips, memes, quiz, wordMemes, words } from "./lessons/luck";
import { voiceMemes } from "./voice-words";

const ids = (w: number) => rank(REFERENCE, w).map((r) => r.id);

test("close race: skill only → A, B win; with 5% luck → B, D win, with the exact scores", () => {
  expect(ids(0).slice(0, 2)).toEqual(["A", "B"]);
  expect(ids(0.05)).toEqual(["B", "D", "C", "A", "F", "E"]);
  expect(rank(REFERENCE, 0.05).map((r) => show(r.score))).toEqual(["96.65", "95.25", "93.70", "93.60", "92.35", "90.30"]);
  expect(Object.isFrozen(REFERENCE)).toBe(true);
});

test("ranking uses full precision; exact ties go to the earlier letter", () => {
  const r = rank([{ id: "B", skill: 50, luck: 0 }, { id: "A", skill: 50, luck: 0 }, { id: "C", skill: 50.004, luck: 0 }], 0);
  expect(r.map((x) => x.id)).toEqual(["C", "A", "B"]);
  expect(show(r[0].score)).toBe(show(r[1].score));
});

test("head start that grows: 2 → 14 over five seasons; rotating keeps it at 2", () => {
  expect(seasons(false).map(([j, d]) => j - d)).toEqual([2, 5, 8, 11, 14]);
  expect(seasons(true).map(([j, d]) => j - d)).toEqual([2, 2, 2, 2, 2]);
});

test("simple route: six clips inside the video, ~23 slides, no quiz checks on slides, a talk after every clip", () => {
  expect(findLesson("luck-and-success")).toBe(lesson);
  expect(clips.map((c) => [c.start, c.end])).toEqual([[9, 78], [78, 146], [175, 309], [444, 495], [570, 589], [608, 658]]);
  const videos = lesson.steps.filter((s) => s.kind === "video");
  expect(videos.map((v) => v.kind === "video" && [v.youtube, v.start, v.end])).toEqual(clips.map((c) => ["3LopI4YeC4I", c.start, c.end]));
  expect(lesson.steps.length).toBeLessThanOrEqual(24);
  expect(lesson.steps.filter((s) => s.kind === "question" || s.kind === "poll")).toHaveLength(0);
  // Within two slides of every clip there is a talk slide.
  lesson.steps.forEach((s, i) => s.kind === "video" && expect(lesson.steps.slice(i + 1, i + 3).some((n) => n.kind === "discuss")).toBe(true));
  expect(quiz).toHaveLength(6);
  expect(quiz.map((q) => q.type === "choice" && "ABC"[q.answer]).join("")).toBe("ABCBCA");
});

test("memes: 8 word memes (also in Voice memes) + slide memes, all local with stills and GIPHY links", () => {
  const files = Object.keys(import.meta.glob("../public/lessons/**/*.{webp,jpg}")).map((f) => f.replace("../public/", ""));
  expect(words.map((w) => w.word)).toEqual(["luck", "effort", "opportunity", "advantage", "bias", "outcome", "perseverance", "grateful"]);
  for (const m of [...Object.values(memes), ...Object.values(wordMemes)]) {
    for (const f of [m.src, m.still!]) expect(files, f).toContain(f);
    expect(m.source).toMatch(/^https:\/\/giphy\.com\/gifs\/[A-Za-z0-9]+$/);
  }
  expect(voiceMemes["luck-and-success"].map((v) => [v.word, v.image])).toEqual(words.map((w) => [w.word, w.meme]));
  expect(lesson.steps.filter((s) => s.kind === "video").every((s) => !s.meme)).toBe(true);
  expect(storageKey(lesson.id)).toBe("faboolous-lesson-v1:luck-and-success");
});
