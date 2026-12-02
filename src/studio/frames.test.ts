import { expect, test } from "vitest";
import { activityFrames, frameAddress } from "./frames";
import { findLesson } from "../lesson";
const ids = [
  "peppa-pancakes",
  "peppa-mister-skinnylegs",
  "kikoriki-the-butterfly",
];
test("episode worlds preserve every original quiz answer and keep one question per block", () => {
  for (const id of ids) {
    const l = findLesson(id)!;
    expect(l.studio, id).toBeDefined();
    const qs = l
      .studio!.activities.flatMap((a) => a.blocks)
      .flatMap((b) =>
        b.kind === "lesson-step" && b.step.kind === "question"
          ? [b.step.question]
          : [],
      );
    expect(qs).toEqual(l.quiz);
    expect(l.legacy).toBeDefined();
  }
});
test("dense activities become stable small frames without changing their storage IDs", () => {
  const l = findLesson("final-weather-report")!;
  const a = l.studio!.activities.find((a) => a.id === "newsroom")!;
  const f = activityFrames(a, l);
  expect(f.length).toBeGreaterThan(a.blocks.length);
  expect(f.filter((p) => p.block.kind === "check")).toHaveLength(4);
  expect(new Set(f.map((p) => p.id)).size).toBe(f.length);
  for (const p of f) {
    expect(a.blocks).toContain(p.block);
    expect(frameAddress(a, p)).toContain(a.id + "~");
  }
  const sorting = l.studio!.activities.find((a) => a.id === "editor")!;
  expect(activityFrames(sorting, l)).toHaveLength(4);
});
