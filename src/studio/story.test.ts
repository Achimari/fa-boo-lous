import { expect, test } from "vitest";
import { findLesson } from "../lesson";
import { progressOf } from "./game";
const lesson = findLesson("beauty-beyond-appearances")!;
test("Beauty is a continuous nine-chapter story with short self-checking quizzes and an ending", () => {
  const activities = lesson.studio!.activities;
  expect(activities).toHaveLength(9);
  expect(activities[0].id).toBe("story-invite");
  expect(activities.at(-1)!.id).toBe("story-photo");
  const story = activities
    .flatMap((a) => a.blocks)
    .filter((b) => b.kind === "story-quiz");
  expect(story).toHaveLength(18);
  expect(story.map((b) => b.question)).toEqual(lesson.quiz);
  expect(story.filter((b) => b.question.meme).length).toBeGreaterThanOrEqual(9);
  expect(
    activities.every((a) => a.blocks.some((b) => b.kind === "story-quiz")),
  ).toBe(true);
  for (const block of story) {
    expect(block.lines.length).toBeLessThanOrEqual(3);
    expect(block.question.options).toHaveLength(3);
    expect(block.question.options[block.question.answer]).toBeDefined();
  }
  expect(JSON.stringify(story)).toContain("MirrorMix");
  expect(JSON.stringify(story.at(-1))).toContain("different");
  expect(
    activities
      .flatMap((a) => a.blocks)
      .some((b) =>
        ["budget", "negotiate", "make", "sort", "evidence"].includes(b.kind),
      ),
  ).toBe(false);
});
test("old Beauty completions do not complete the new story and all quiz data is shared with print/presentation", () => {
  expect(
    progressOf(lesson.studio!, [
      "avatar",
      "campaign",
      "feed",
      "values",
      "switch",
      "courtroom",
      "culture",
      "design",
      "pitch",
    ]).done,
  ).toBe(0);
  const questions = lesson.steps.flatMap((s) =>
    s.kind === "question" ? [s.question] : [],
  );
  expect(questions).toEqual(lesson.quiz);
  expect(lesson.quiz.every((q) => q.type === "choice")).toBe(true);
  expect(lesson.form!.title).toContain("Photo Day");
});
