import { expect, test } from "vitest";
import { findLesson, storageKey } from "../lesson";
import { budgetState, cueLines, editorNotes, feedOf, formsIn, int, orderScore, record, strings, surpriseFor, variety, windRotation, wordsUsed } from "./logic";
import { studioKey } from "./Studio";
import type { Block } from "./types";

const STUDIOS = ["school-of-rock-3", "final-weather-report", "beauty-beyond-appearances"];
const lessonOf = (id: string) => findLesson(id)!;
const blockOf = <K extends Block["kind"]>(lesson: string, id: string) => lessonOf(lesson).studio!.activities.flatMap((a) => a.blocks).find((b) => b.id === id) as Extract<Block, { kind: K }>;

test("three studios exist, look different and are made of different task structures", () => {
  const looks = STUDIOS.map((id) => lessonOf(id).studio!.look);
  expect(new Set(looks).size).toBe(3);
  for (const id of STUDIOS) {
    const s = lessonOf(id).studio!;
    const kinds = new Set(s.activities.flatMap((a) => a.blocks.map((b) => b.kind)));
    if(id === "beauty-beyond-appearances") expect([...kinds].sort()).toEqual(["story-quiz","video"]);
    else expect(kinds.size, id).toBeGreaterThanOrEqual(6);
    const core = s.activities.filter((a) => !a.optional).reduce((m, a) => m + a.minutes, 0);
    expect(core, `${id} core minutes`).toBeGreaterThanOrEqual(id === "beauty-beyond-appearances" ? 27 : 45);
    expect(core, `${id} core minutes`).toBeLessThanOrEqual(60);
    const memes = id === "beauty-beyond-appearances" ? s.activities.flatMap(a=>a.blocks).filter(b=>b.kind === "story-quiz" && b.question.meme).length : s.activities.filter((a) => a.meme).length;
    expect(memes, `${id} meme moments`).toBeGreaterThanOrEqual(id === "beauty-beyond-appearances" ? 9 : 4);
    expect(memes).toBeLessThanOrEqual(id === "beauty-beyond-appearances" ? 18 : 6);
    const ids = s.activities.flatMap((a) => [a.id, ...a.blocks.map((b) => b.id)]);
    expect(new Set(ids).size, `${id} unique ids`).toBe(ids.length);
    for (const a of s.activities) expect(a.teacher.length, a.id).toBeGreaterThan(20);
  }
});

test("role cards really hold different information, and combined questions need more than one card", () => {
  for (const id of STUDIOS) for (const a of lessonOf(id).studio!.activities) for (const b of a.blocks) if (b.kind === "roles") {
    const infos = b.cards.map((c) => c.info.join("|"));
    expect(new Set(infos).size).toBe(b.cards.length);
  }
  const check = blockOf<"check">("school-of-rock-3", "gap-check");
  expect(check.questions.find((q) => q.id === "songs")!.answer.map((k) => check.questions.find((q) => q.id === "songs")!.options[k])).toEqual(["“Permanent Record”", "“Pushover Polka”"]);
  for (const id of STUDIOS) for (const a of lessonOf(id).studio!.activities) for (const b of a.blocks) if (b.kind === "check")
    for (const q of b.questions) { expect(q.answer.length).toBeGreaterThan(0); for (const k of q.answer) expect(q.options[k], q.id).toBeDefined(); }
});

test("budget: exclusions, discounts, pick limit, budget limit, live warnings and the harder version", () => {
  const set = blockOf<"budget">("school-of-rock-3", "setlist");
  let st = budgetState(set, ["record", "polka"]);
  expect(st.used).toBe(8);
  expect(st.cost(set.items.find((i) => i.id === "singalong")!)).toBe(1);
  expect(budgetState(set, ["solo"]).reason(set.items.find((i) => i.id === "acoustic")!)).toMatch(/Not with/);
  expect(budgetState(set, ["record", "polka", "solo"]).reason(set.items.find((i) => i.id === "entrance")!)).toMatch(/already have 3/);
  expect(budgetState(set, ["acoustic", "teach"]).picked).toEqual(["acoustic", "teach"]); // stored state is kept, but…
  expect(budgetState(set, ["acoustic"]).reason(set.items.find((i) => i.id === "teach")!)).toMatch(/Not with/); // …the UI cannot create it
  st = budgetState(set, ["record", "acoustic", "teach"].filter((x) => x !== "teach").concat("singalong"));
  expect(st.warnings).toEqual([]);
  expect(budgetState(set, ["record", "teach", "acoustic"]).warnings[0]).toMatch(/two loud songs/);
  expect(budgetState(set, ["record", "solo", "polka"], true).over).toBe(true);
  for (const id of STUDIOS) for (const a of lessonOf(id).studio!.activities) for (const b of a.blocks) if (b.kind === "budget")
    for (const plan of b.strategies) { const s = budgetState(b, plan.items); expect(s.over, plan.name).toBe(false); expect(plan.items.length, plan.name).toBeLessThanOrEqual(b.picks); expect(s.warnings, plan.name).toEqual([]); }
  expect(budgetState(set, ["nope", "record"]).picked).toEqual(["record"]);
});

test("feed simulation: rule A becomes repetitive, rule B stays varied, both deterministic", () => {
  expect(feedOf({}, "same")).toHaveLength(6);
  expect(variety(feedOf({}, "same"))).toBe(6);
  expect(variety(feedOf({ neon: 3 }, "same"))).toBe(3);
  expect(variety(feedOf({ neon: 5 }, "same"))).toBe(1);
  expect(variety(feedOf({ neon: 5 }, "diverse"))).toBe(5);
  expect(feedOf({ neon: 5 }, "diverse").filter((x) => x === "neon")).toHaveLength(2);
  expect(feedOf({ thrift: 2, sport: 1 }, "same")).toEqual(feedOf({ thrift: 2, sport: 1 }, "same"));
});

test("weather desk: tense labels, below-zero wording, editor notes and wind arrows", () => {
  const cloudy = cueLines("Lakeside", { sky: "cloudy", temp: 6, wind: "W", warning: false });
  expect(cloudy[0]).toEqual({ text: "In Lakeside, it is cloudy.", form: "Present Simple: a state now (not an action)" });
  expect(cueLines("Hilltop", { sky: "snow", temp: -3, wind: "NW", warning: false })[1].text).toBe("The temperature is -3°C (minus 3 degrees, below zero).");
  expect(cueLines("X", { sky: "rain", temp: 9, wind: "W", warning: false })[0].form).toMatch(/Present Continuous/);
  expect(cueLines("X", { sky: "sunny", temp: 20, wind: "S", warning: false })[1].form).toMatch(/Present Simple/);
  expect(editorNotes("X", { sky: "snow", temp: 12, wind: "N", warning: false })[0]).toMatch(/Snow at 12°C/);
  expect(editorNotes("X", { sky: "storm", temp: 12, wind: "N", warning: false })[0]).toMatch(/add a warning/);
  expect(editorNotes("X", { sky: "rain", temp: 9, wind: "W", warning: false })).toEqual([]);
  expect(windRotation("W")).toBe(0);
  expect(windRotation("N")).toBe(90);
});

test("bluff rounds: exactly one wrong sentence per round, and each repair agrees with the map", () => {
  const bluff = blockOf<"bluff">("final-weather-report", "bluff-rounds");
  for (const r of bluff.rounds) expect(r.reports.flatMap((x) => x.sentences).filter((x) => x.fix)).toHaveLength(1);
  expect(bluff.data.hilltop).toMatchObject({ sky: "snow", temp: -3 });
  expect(bluff.rounds[0].reports[1].sentences[1].fix!.options[0]).toMatch(/snowing.*minus three/);
  expect(bluff.data.lakeside.wind).toBe("W");
});

test("language checks look at form, never opinion; vocabulary detection handles endings", () => {
  expect(formsIn("Right now it is raining and flooding may occur. People should avoid floodwater.")).toEqual({ continuous: true, possibility: true, advice: true, certainty: false });
  expect(formsIn("It is cloudy.").continuous).toBe(false);
  expect(formsIn("There will definitely be a flood").certainty).toBe(true);
  expect(wordsUsed("We nearly gave up but stuck up for ourselves; the impostors were desperate.", ["give up", "impostor", "desperate", "fraud"])).toEqual(["impostor", "desperate"]);
  expect(wordsUsed("Our mission is to never give up", ["give up", "mission"])).toEqual(["give up", "mission"]);
});

test("surprises are deterministic by group number; order checking counts lines in place", () => {
  const cards = ["a", "b", "c"];
  expect([1, 2, 3, 4, 0, -2].map((g) => surpriseFor(cards, g))).toEqual(["a", "b", "c", "a", "a", "a"]);
  const order = blockOf<"order">("final-weather-report", "news-order");
  expect(orderScore(order.answer, order.answer)).toBe(6);
  expect(orderScore([...order.answer].reverse(), order.answer)).toBe(0);
});

test("saved-state guards reject malformed data; studio storage is isolated from quiz and maths", () => {
  expect(strings(["a", 3, null, "b"], ["a"])).toEqual(["a"]);
  expect(record("x")).toEqual({});
  expect(int(2.5, 0, 9, 7)).toBe(7);
  expect(studioKey("final-weather-report")).toBe("faboolous-lesson-v1:final-weather-report:studio-v1");
  expect(studioKey("final-weather-report")).not.toBe(storageKey("final-weather-report"));
  expect(studioKey("x")).not.toContain("faboolous-v1:");
});

test("beauty story keeps optional verified excerpts and checks observations rather than guesses", () => {
  const clips = blockOf<"video">("beauty-beyond-appearances", "photo-day-gallery-clips").clips;
  expect(clips.map((c) => [c.name, c.start, c.end])).toEqual([["Kayan", 285, 319], ["Mundari", 364, 382], ["Mursi", 406, 416], ["Mwila", 451, 483], ["Yanomami", 524, 557]]);
  // Student-facing text only: teacher notes may warn about the story, students never see it.
  const shown = JSON.stringify(lessonOf("beauty-beyond-appearances").studio, (k, v) => (["note", "teacher", "teacherExtras"].includes(k) ? undefined : v));
  expect(shown).not.toMatch(/slave/i);
  expect(shown).not.toMatch(/9:1[89]|9:2/);
  const observation = blockOf<"story-quiz">("beauty-beyond-appearances", "photo-day-4b");
  expect(observation.question.options[observation.question.answer].text).toBe("This person is wearing facial ornaments.");
});
