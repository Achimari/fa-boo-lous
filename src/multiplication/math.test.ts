import { expect, test } from "vitest";
import { arrangements, classify, commonMultiples, riddleCandidates, missingProducts, vaultDigit, VAULT_CODE, initialEquation, operate, solveLinear, rational, parseRational, equal, quadraticCorrect, systemCorrect, combineRows, makeDeck, drawRound } from "./math";

test("Whizz-Bang classifies common multiples before single triggers", () => {
  expect([1, 4, 6, 12, 24].map(n => classify(n, 4, 6))).toEqual(["number", "whizz", "bang", "both", "both"]);
  expect(commonMultiples(4, 6, 36)).toEqual([12, 24, 36]);
  expect(commonMultiples(6, 9, 54)).toEqual([18, 36, 54]);
});
test("card arrangements use each indexed card exactly once and find the genuine maximum", () => {
  const all = arrangements([4, 7, 8]);
  expect(all).toHaveLength(6);
  expect(Math.max(...all.map(a => a.product))).toBe(592);
  expect(all.find(a => a.product === 592)).toMatchObject({ number: 74, factor: 8 });
  expect(arrangements([4, 4, 8]).every(a => a.product === a.number * a.factor)).toBe(true);
  const deck = makeDeck(() => 0.5);
  expect(deck).toHaveLength(36);
  for (let n = 1; n <= 9; n++) expect(deck.filter(x => x === n)).toHaveLength(4);
  const round = drawRound(deck);
  expect(round.cards).toHaveLength(6); expect(round.remaining).toHaveLength(30);
  expect(drawRound([1, 2, 3]).cards).toHaveLength(0);
});
test("the repaired missing-digit puzzle and riddle each have exactly one solution", () => {
  expect(missingProducts()).toEqual([{ a: 54, b: 39, unitsRow: 486, tensRow: 1620, total: 2106 }]);
  expect(riddleCandidates()).toEqual([36]);
  expect(24 * 38).toBe(912); expect(24 * 38 * 15).toBe(13680);
  expect(145 * 45 * 3).toBe(19575); expect(145 * 45 * 3 - 19500).toBe(75);
  expect([vaultDigit(0, 912), vaultDigit(1, 54), vaultDigit(2, 19575), vaultDigit(3, 36)].join("")).toBe(VAULT_CODE);
  expect(VAULT_CODE).toBe("9556");
});
test("rational input is exact, handles signs, and rejects code, blanks and invalid denominators", () => {
  expect(parseRational(" -6/8 ")).toEqual(rational(-3, 4));
  expect(parseRational("0.5")).toEqual(rational(1, 2));
  for (const s of ["", "1/0", "2+3", "Infinity", "<script>", "1/2/3"]) expect(parseRational(s)).toBeNull();
});
test("equivalent operations preserve linear solutions and reject multiplying or dividing by zero", () => {
  let e = initialEquation("brackets");
  expect(solveLinear(e)).toEqual(rational(19));
  e = operate(e, "x", rational(-3));
  e = operate(e, "constant", rational(-12));
  expect(e).toEqual({ a: rational(1), b: rational(0), c: rational(0), d: rational(19) });
  for (const id of ["brackets", "fraction", "expert"] as const) {
    const start = initialEquation(id), answer = solveLinear(start);
    for (const op of ["x", "constant", "multiply", "divide"] as const) expect(equal(solveLinear(operate(start, op, rational(-2, 3)))!, answer!)).toBe(true);
  }
  expect(solveLinear(initialEquation("fraction"))).toEqual(rational(29, 4));
  expect(solveLinear(initialEquation("expert"))).toEqual(rational(10));
  expect(() => operate(e, "divide", rational(0))).toThrow();
  expect(() => operate(e, "multiply", rational(0))).toThrow();
});
test("quadratic factor checks require both coefficient conditions; system checks both equations", () => {
  expect(quadraticCorrect("core", rational(3), rational(4))).toBe(true);
  expect(quadraticCorrect("core", rational(4), rational(3))).toBe(true);
  expect(quadraticCorrect("core", rational(2), rational(6))).toBe(false);
  expect(quadraticCorrect("expert", rational(1, 2), rational(3))).toBe(true);
  expect(systemCorrect(rational(5), rational(4))).toBe(true);
  expect(systemCorrect(rational(3), rational(7))).toBe(false);
  expect(combineRows(rational(2))).toEqual({ x: rational(7), y: rational(0), total: rational(35) });
  expect(combineRows(rational(-3, 2))).toEqual({ x: rational(0), y: rational(7, 2), total: rational(14) });
});
