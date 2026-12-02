import { expect, test } from "vitest";
import {
  answerNumber,
  calculate,
  jumps,
  makeTen,
  decoy,
  MAZE,
  MAZES,
  mazeMove,
  STORIES,
} from "./numberLab";
test("whole-number answers reject blanks, partials and invalid forms", () => {
  for (const s of ["", " ", "13cats", "1e1", "1.5", "-2"])
    expect(answerNumber(s)).toBeNull();
  expect(answerNumber(" 013 ")).toBe(13);
  expect(answerNumber("0")).toBe(0);
});
test("counting on counts jumps, not the starting number; subtraction goes back", () => {
  expect(jumps(8, 5, "+")).toEqual([8, 9, 10, 11, 12, 13]);
  expect(jumps(14, 6, "−")).toEqual([14, 13, 12, 11, 10, 9, 8]);
  expect(jumps(19, 2, "+")).toEqual([]);
  expect(jumps(2, 3, "−")).toEqual([]);
  expect(makeTen(8, 5)).toEqual([2, 3]);
  expect(makeTen(15, 3)).toBeNull();
});
test("maze wrong paths do not advance; correct route finishes with addition and subtraction", () => {
  let i = 0;
  expect(mazeMove(i, -1)).toBe(i);
  for (const cell of MAZE) {
    expect(mazeMove(i, calculate(cell.a, cell.b, cell.op))).toBe(i + 1);
    i++;
  }
  expect(i).toBe(MAZE.length);
  expect(new Set(MAZE.map((c) => c.op))).toEqual(new Set(["+", "−"]));
});
test("every maze walks all nine clearings once, answers fit its level and wrong paths never equal the answer", () => {
  expect(new Set(MAZES.map((m) => m.id)).size).toBe(MAZES.length);
  for (const m of MAZES) {
    expect([...m.route].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    for (let i = 1; i < 9; i++) {
      const [a, b] = [m.route[i - 1], m.route[i]];
      expect(Math.abs((a % 3) - (b % 3)) + Math.abs(Math.floor(a / 3) - Math.floor(b / 3)), m.id).toBe(1);
    }
    expect(m.cells).toHaveLength(8);
    let i = 0;
    for (const q of m.cells) {
      const n = calculate(q.a, q.b, q.op);
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThanOrEqual(m.id === "mountain" ? 100 : 20);
      const wrong = [0, 1, 2].map((k) => decoy(n, k, i));
      expect(new Set([n, ...wrong]).size, m.id).toBe(4);
      expect(Math.min(...wrong)).toBeGreaterThanOrEqual(0);
      i = mazeMove(i, n, m.cells);
    }
    expect(i).toBe(8);
  }
});
test("story tasks have valid non-negative answers and differentiated bounds", () => {
  for (const story of STORIES) {
    for (const q of story.questions) {
      const n = calculate(q.a, q.b, q.op);
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThanOrEqual(story.level === "stretch" ? 100 : 20);
    }
  }
  const stamps = STORIES.find((s) => s.id === "stamps")!;
  expect(stamps.questions.map((q) => calculate(q.a, q.b, q.op))).toEqual([
    45, 15,
  ]);
});
