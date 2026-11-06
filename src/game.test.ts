import { describe, it, expect } from "vitest";
import { expected, solutions, reward, budgetPlan, parameters } from "./game";
describe("Original worksheet accuracy", () => {
  it("preserves every numeric answer", () => {
    expect(expected(0, 32)).toBe(3);
    expect(expected(1, 36)).toBe(9);
    expect(expected(2, 300)).toBe(20);
    expect(expected(3, 24)).toBe(3);
    expect(expected(4, 30)).toBe(3);
    expect(expected(5, 24)).toBe(360);
    expect(expected(6, 30)).toBe(5);
    expect([0, 1, 2, 3].map((s) => expected(7, 5, s))).toEqual([2, 2, 4, 6]);
  });
  it("explains spare quantities and fractions", () => {
    expect(solutions(0, 32).join(" ")).toContain("4 cakes left");
    expect(solutions(4, 30).join(" ")).toContain("1 left over");
    expect(solutions(6, 30).join(" ")).toContain("28 guests");
    expect(solutions(7, 5).join(" ")).toContain("1/4");
  });
});
describe("Practice and rewards", () => {
  it("generates different valid quantities", () => {
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 20; j++) {
        const n = parameters(i, true);
        expect(n).not.toBe(parameters(i));
        if (i === 1) expect(n % 4).toBe(0);
        if (i === 2) expect(n % 15).toBe(0);
      }
    }
  });
  it("uses specified rewards and never removes progress", () => {
    expect(reward(1, 0)).toEqual({ points: 120, stars: 3 });
    expect(reward(1, 1)).toEqual({ points: 60, stars: 2 });
    expect(reward(2, 0).points).toBe(60);
    expect(reward(2, 1).points).toBe(40);
  });
});
describe("Budget challenge", () => {
  it("buys minimum whole packs with editable fictional prices", () => {
    for (const guests of [12, 20, 28])
      for (const prices of [
        [3, 2, 5],
        [20, 1, 7],
      ]) {
        const p = budgetPlan(guests, prices);
        expect(p.quantities[0] * 12).toBeGreaterThanOrEqual(guests);
        expect((p.quantities[0] - 1) * 12).toBeLessThan(guests);
        expect(p.quantities[1] * 8).toBeGreaterThanOrEqual(guests);
        expect((p.quantities[1] - 1) * 8).toBeLessThan(guests);
        expect(p.quantities[2] * 8).toBeGreaterThanOrEqual(guests * 2);
        expect((p.quantities[2] - 1) * 8).toBeLessThan(guests * 2);
        expect(p.cost).toBe(
          p.quantities.reduce((s, q, i) => s + q * prices[i], 0),
        );
      }
  });
});
