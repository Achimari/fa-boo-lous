import { expect, test } from "vitest";
import lesson, { cards, words } from "./lessons/rock-bingo";

test("printed cards: four different cards, 16 unique known words each", () => {
  const known = new Set(words.map((w) => w.word));
  expect(new Set(cards.map((c) => c.join())).size).toBe(4);
  for (const c of cards) { expect(new Set(c).size).toBe(16); for (const w of c) expect(known.has(w)).toBe(true); }
});

test("review covers all 20 words: bank answers + one choice question per remaining word", () => {
  const banked = lesson.review!.items.map((i) => i.answers[0]);
  expect(new Set(banked)).toEqual(new Set(lesson.review!.bank));
  const whys = lesson.quiz.map((q) => (q.type === "choice" ? q.why!.toLowerCase() : "")).join(" ");
  for (const w of words) expect(banked.includes(w.word.toLowerCase()) || whys.includes(w.word.toLowerCase()), w.word).toBe(true);
});
