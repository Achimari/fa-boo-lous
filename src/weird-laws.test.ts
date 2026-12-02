/// <reference types="vite/client" />
import { expect, test } from "vitest";
import { findLesson } from "./lesson";
import lesson, { claims, previewIds } from "./lessons/weird-laws";

test("covers all fifteen video claims in order and stops at the requested 5:17", () => {
  expect(findLesson("weird-american-laws")).toBe(lesson);
  expect(claims).toHaveLength(15);
  expect(claims.map(c => c.id)).toEqual(["moose", "donkey", "cactus", "ducklings", "sheep", "snakes", "camel", "rabbit", "pickle", "soup", "cone", "fire", "ocean", "pie", "vermont"]);
  const clips = lesson.steps.filter(s => s.kind === "video");
  expect(clips).toHaveLength(15);
  expect(clips[0].start).toBe(0);
  for (let i = 1; i < clips.length; i++) expect(clips[i].start).toBeLessThanOrEqual(clips[i - 1].end!);
  for (const clip of clips) { expect(clip.youtube).toBe("NQ2Zvd4Qn1U"); expect(clip.start).toBeGreaterThanOrEqual(0); expect(clip.end).toBeLessThanOrEqual(317); }
  expect(clips.at(-1)?.end).toBe(317);
  expect(previewIds).toHaveLength(10);
  expect(lesson.steps.filter(s => s.kind === "photo")).toHaveLength(10);
});

test("claim labels distinguish evidence from a plausible story; all preview images exist", () => {
  expect(claims.find(c => c.id === "pickle")?.status).toBe("contradicted");
  expect(claims.find(c => c.id === "ducklings")?.status).toBe("supported");
  expect(claims.find(c => c.id === "cactus")?.status).toBe("qualified");
  expect(claims.find(c => c.id === "donkey")?.status).toBe("unverified");
  const files = Object.keys(import.meta.glob("../public/lessons/**/*.{jpg,webp,png,svg}"));
  for (const s of lesson.steps) if (s.kind === "photo" && s.reveal) {
    expect(files).toContain(`../public/${s.photo.src}`);
    expect(s.reveal.facts.some(f => f.label === "Video claim")).toBe(true);
    expect(s.reveal.facts.some(f => f.label === "Narrator’s explanation")).toBe(true);
    expect(s.photo.alt).not.toMatch(/illegal|banned|law|prohibit/i);
  }
});
