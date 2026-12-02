/// <reference types="vite/client" />
import { expect, test } from "vitest";
import { answerText } from "./LessonViews";
import { conversationOf, findLesson, formKey, groupsKey, Media, storageKey } from "./lesson";

const c = findLesson("understanding-climate")!;
const GROUPS = ["Tropical", "Dry", "Temperate", "Continental", "Polar"];

test("quiz: 3 weather/climate, 3 video (with timestamps), 2 matching, 4 tense — answers as taught", () => {
  const q = c.quiz;
  expect(q).toHaveLength(12);
  expect(q.slice(0, 3).every((x) => x.type === "choice" && x.options.map((o) => o.text).join() === "Weather,Climate")).toBe(true);
  for (const x of q.slice(3, 6)) expect(x.note, x.id).toMatch(/\d:\d\d–\d:\d\d “/);
  expect(q.filter((x) => x.type === "match")).toHaveLength(2);
  expect(q.slice(8).every((x) => x.type === "choice" && x.q.startsWith("Choose the best form"))).toBe(true);
  expect(q.map(answerText).join(" | ")).toBe(
    "A) Weather | B) Climate | A) Weather | C) Parts of South Africa | B) Polar bears and camels | B) Burn fuels and cut down trees | " +
      "Cairo → B · Riga → D · Singapore → A · Antarctica → E · London → C | Tropical → C · Dry → A · Temperate → D · Continental → E · Polar → B | " +
      "B) is snowing | A) gets | B) is rising | A) wear",
  );
});

test("one classification system: Latvia/Riga is continental on the map, the slides and the quiz", () => {
  const q7 = c.quiz.find((x) => x.id === "q7")!;
  if (q7.type !== "match") throw new Error("q7 should be matching");
  expect(q7.meanings).toEqual(GROUPS);
  expect(q7.meanings[q7.items.find((i) => i.expr === "Riga")!.answer]).toBe("Continental");
  const map = c.steps.find((s) => s.kind === "map")!;
  if (map.kind !== "map") throw new Error();
  expect(map.legend.map((l) => l.label)).toEqual(GROUPS);
  for (const p of map.pins!) expect(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100, p.label).toBe(true);
  const latvia = c.steps.find((s) => s.id === "latvia")!;
  expect(latvia.kind === "big" && latvia.text).toBe("On our map: Continental.");
  expect(c.cards!.find((k) => k.place.startsWith("Riga"))!.group).toMatch(/^Continental/);
});

test("video: three segments in order inside the 3:07 video, each followed by a checked pause", () => {
  const i = c.steps.map((s) => s.kind);
  const videos = c.steps.flatMap((s) => (s.kind === "video" ? [[s.start ?? 0, s.end!]] : []));
  expect(videos).toEqual([[0, 40], [40, 95], [95, 166]]);
  c.steps.forEach((s, k) => s.kind === "video" && expect(i[k + 1]).toBe("question"));
});

test("grammar: six gap-fills (3 Present Simple, 3 Present Continuous) and one transformation", () => {
  const gaps = c.steps.filter((s) => /^g\d$/.test(s.id)).map((s) => (s.kind === "question" ? answerText(s.question) : ""));
  expect(gaps.filter((a) => / is \w+ing$/.test(a))).toHaveLength(3);
  expect(gaps).toHaveLength(6);
  expect(c.steps.find((s) => s.id === "transform")?.kind).toBe("question");
});

test("group work: two-page worksheet, offline cards with two sources, separate storage", () => {
  const f = c.form!;
  expect(f.pages).toHaveLength(2);
  const ids = f.pages.flatMap((p) => p.blocks.flatMap((b) => [...(b.fields ?? []), ...(b.panels ?? []).flatMap((x) => x.fields)].map((x) => x.id)));
  expect(new Set(ids).size).toBe(ids.length);
  expect(c.cards!.length).toBeGreaterThanOrEqual(5);
  for (const k of c.cards!) expect(k.sources).toHaveLength(2);
  expect(new Set([storageKey(c.id), formKey(c.id), groupsKey(c.id), "faboolous-v1"]).size).toBe(4);
  expect(conversationOf(c).map((x) => x.prompt)).toContain("Where would you prefer to live, and why?");
});

test("media: files exist, 10 distinct memes, never on photo or map slides", () => {
  const files = Object.keys(import.meta.glob("../public/**/*.{jpg,png,webp}")).map((f) => f.replace("../public/", ""));
  const memes = new Set<string>();
  const all: Media[] = [];
  for (const s of c.steps) {
    if (s.meme) memes.add(s.meme.src);
    if (s.kind === "map" || (s.kind === "big" && s.image)) expect(s.meme, s.id).toBeUndefined();
    if (s.kind === "map") all.push(s.image);
    if (s.kind === "big" && s.image) all.push(s.image);
  }
  c.quiz.forEach((q) => q.meme && memes.add(q.meme.src));
  memes.add(c.celebration!.src);
  expect(memes.size).toBe(10);
  expect(all).toHaveLength(6);
  for (const src of [...memes, ...all.map((m) => m.src)]) expect(files, src).toContain(src);
  for (const m of all) expect(m.credit && m.licence && m.source, m.src).toBeTruthy();
});
