import { expect, test } from "vitest";
import { gradeSession } from "./session";
import type { GapExercise, Question } from "./lesson";

const bank: GapExercise = { instruction: "Complete", bank: ["memorize", "lyrics"], items: [{ text: "We ______ the words.", answers: ["memorize", "memorise"] }, { text: "Song words are ______.", answers: ["lyrics"] }] };
const questions: Question[] = [{ id: "words", type: "choice", q: "Lyrics?", options: [{ text: "Words" }, { text: "Shoes" }], answer: 0, why: "Song words." }];

test("a perfect run requires correct answers in BOTH tasks; zero is a valid choice", () => {
  expect(gradeSession(bank, questions, {}, {})).toMatchObject({ perfect: false, answered: 0, total: 3 });
  expect(gradeSession(bank, questions, { 0: " MEMORISE ", 1: "lyrics" }, { words: 0 })).toEqual({ bankCorrect: 2, choiceCorrect: 1, answered: 3, total: 3, perfect: true });
  expect(gradeSession(bank, questions, { 0: "wrong", 1: "lyrics" }, { words: 0 }).perfect).toBe(false);
  expect(gradeSession(bank, questions, { 0: "memorize", 1: "lyrics" }, { words: 1 }).perfect).toBe(false);
});

test("unknown saved answers cannot inflate progress or trigger an empty quiz celebration", () => {
  expect(gradeSession(bank, questions, { 99: "lyrics" }, { unknown: 0 }).answered).toBe(0);
  expect(gradeSession({ ...bank, items: [] }, [], {}, {}).perfect).toBe(false);
});
