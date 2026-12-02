import { expect, test } from "vitest";
import { findLesson } from "../lesson";
import {
  DEFAULT_PREFS,
  newRewards,
  PREFS_KEY,
  progressOf,
  WORLDS,
} from "./game";
import { lookOf, DEFAULT_LOOK } from "./iso";
import { studioKey } from "./Studio";

const ids = [
  "school-of-rock-3",
  "final-weather-report",
  "beauty-beyond-appearances",
];

test("game preferences are off by default and stored apart from any lesson's progress", () => {
  expect(DEFAULT_PREFS).toEqual({
    game: false,
    sound: false,
    memes: true,
    walk: true,
  });
  for (const id of ids) expect(studioKey(id)).not.toBe(PREFS_KEY);
  expect(PREFS_KEY).not.toMatch(/lesson-v1/);
});

test("every activity has a location in its own world; the six worlds are different", () => {
  for (const id of ids) {
    const s = findLesson(id)!.studio!;
    const spots = WORLDS[s.look].spots.map((x) => x.id);
    expect(spots.sort(), id).toEqual(s.activities.map((a) => a.id).sort());
  }
  const names = Object.values(WORLDS).map((w) =>
    [w.name, w.guide.name].join("/"),
  );
  expect(new Set(names).size).toBe(6);
});

test("progress counts completed activities only; rewards are new completions only, so nothing is counted twice", () => {
  const s = findLesson("school-of-rock-3")!.studio!;
  expect(
    progressOf(s, ["cold-open", "cold-open", "not-an-activity"]),
  ).toMatchObject({ done: 1, xp: 100, total: 7 });
  expect(newRewards(["cold-open", "set-list"], ["cold-open"])).toEqual([
    "set-list",
  ]);
  expect(newRewards(["cold-open"], ["cold-open"])).toEqual([]);
});

test("saved avatar choices are validated; unknown values fall back to the wardrobe", () => {
  expect(lookOf(undefined)).toBeNull();
  expect(
    lookOf({ look: { hat: "crown", top: "#ffd166", style: "jacket" } }),
  ).toMatchObject({ hat: "none", top: "#ffd166", style: "jacket" });
  expect(Object.keys(DEFAULT_LOOK).sort()).toEqual([
    "acc",
    "hat",
    "pattern",
    "shoes",
    "style",
    "tone",
    "top",
  ]);
});
