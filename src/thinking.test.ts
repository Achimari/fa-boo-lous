/// <reference types="vite/client" />
import { expect, test } from "vitest";
import { findLesson } from "./lesson";
import lesson, { clips, memes } from "./lessons/science-of-thinking";

test("registered as a plain video discussion lesson (no story, no studio)", () => {
  expect(findLesson("science-of-thinking")).toBe(lesson);
  expect(lesson.studio).toBeUndefined();
  expect(JSON.stringify(lesson)).not.toMatch(/Maya|Noah|Autopilot|Checker|Brain HQ/);
});

test("answer keys and both price puzzles in cents", () => {
  const key = Object.fromEntries(lesson.quiz.map((q) => [q.id, q.type === "choice" ? q.options[q.answer].text : ""]));
  expect(key).toEqual({
    "q-eraser": "15 cents", "q-fast": "Gun", "q-13x17": "Drew", "q-thecat": "Gun filled in the gap automatically",
    "q-2017": "2017: one familiar year", "q-chunks": "About four or five", "q-shoes": "By doing it over and over again",
    "q-muscle": "False", "q-switch": "His habit from Canada: up means on", "q-habits": "False", "q-effort": "It takes more effort",
    "q-feeling": "The feeling of understanding without really learning", "q-ribbon": "20 cents",
  });
  const cheap = (total: number, diff: number) => (total - diff) / 2;
  expect(cheap(130, 100)).toBe(15);
  expect(cheap(240, 200)).toBe(20);
  expect(13 * 17).toBe(221);
  // Every quiz question appears on a slide, unchanged.
  expect(lesson.steps.flatMap((s) => (s.kind === "question" ? [s.question] : []))).toEqual(lesson.quiz);
});

test("five clips, each followed by a talk about the video; no autoplay params; hard-font passage skipped", () => {
  const videos = lesson.steps.flatMap((s, i) => (s.kind === "video" ? [[s, lesson.steps[i + 1]] as const] : []));
  expect(videos.map(([v]) => [v.start, v.end])).toEqual(clips.map((c) => [c.start, c.end]));
  expect(clips.map((c) => [c.start, c.end])).toEqual([[89, 179], [216, 256], [262, 328], [449, 496], [634, 709]]);
  for (const [v, next] of videos) {
    expect(v.youtube).toBe("UBVV8pch1dM");
    expect(next.kind).toBe("discuss");
  }
  const total = clips.reduce((t, c) => t + c.end - c.start, 0);
  expect(total).toBe(318);
  for (const c of clips) expect(c.end <= 524 || c.start >= 557).toBe(true);
});

test("memes: local GIPHY files with still frames, credited and linked, on most slides", () => {
  const files = Object.keys(import.meta.glob("../public/lessons/thinking/*.{webp,jpg}")).map((f) => f.replace("../public/", ""));
  for (const m of Object.values(memes)) {
    for (const f of [m.src, m.still!]) expect(files, f).toContain(f);
    expect(m.source).toMatch(/^https:\/\/giphy\.com\/gifs\/[A-Za-z0-9]+$/);
    expect(m.alt.length).toBeGreaterThan(15);
  }
  const withMeme = lesson.steps.filter((s) => s.meme).length;
  expect(withMeme).toBeGreaterThanOrEqual(15);
  expect(lesson.steps.filter((s) => s.kind === "video").every((s) => !s.meme)).toBe(true);
});
