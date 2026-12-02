import { expect, test } from "vitest";
/// <reference types="vite/client" />
import { findLesson } from "./lesson";
import { voiceGifs } from "./voice-gifs";
import { heardWords, voiceMemes } from "./voice-words";

const words = (id: string, text: string) => heardWords(text, voiceMemes[id]).map((m) => m.word);

test("whole words and simple endings match; parts of other words do not", () => {
  expect(words("peppa-mister-skinnylegs", "Daddy, there's a SPIDER in my bedroom!")).toEqual(["spider"]);
  expect(words("peppa-mister-skinnylegs", "two spiders, I'm afraid")).toEqual(["spider", "scared"]);
  expect(words("peppa-mister-skinnylegs", "she plays with her doll’s house")).toEqual(["doll's house"]);
  expect(words("peppa-pancakes", "Daddy flipped the pancakes, so delicious")).toEqual(["pancake", "flip", "delicious"]);
  expect(words("peppa-pancakes", "eggplant and milkshake")).toEqual([]);
  expect(words("school-of-rock-3", "don't give up, he's an imposter")).toEqual(["give up", "impostor"]);
  expect(words("beauty-beyond-appearances", "self expression and a counter-argument")).toEqual(["self-expression", "counterargument"]);
});

test("voice memes exist only for real lessons", () => {
  for (const id of Object.keys(voiceMemes)) expect(findLesson(id), id).toBeTruthy();
});

test("every voice word has a saved image or at least one saved GIF on disk", () => {
  const files = Object.keys(import.meta.glob("../public/voice-memes/*.webp"));
  const images = Object.keys(import.meta.glob("../public/lessons/**/*.{jpg,png,webp,svg}"));
  for (const m of Object.values(voiceMemes).flat()) {
    if (m.image) {
      expect(images, m.word).toContain(`../public/${m.image.src}`);
      expect(m.image.caption, m.word).toBeTruthy();
      expect(m.image.source, m.word).toMatch(/^https:\/\//);
      continue;
    }
    expect(m.gif, m.word).toBeTruthy();
    if (!m.gif) continue;
    expect(voiceGifs[m.gif]?.length, m.gif).toBeGreaterThan(0);
    for (const g of voiceGifs[m.gif]) expect(files, g.id).toContain(`../public/voice-memes/${g.id}.webp`);
  }
});

test("inventor words stay distinct; past tense and common object names trigger their own memes", () => {
  expect(words("inventors-and-inventions", "She invented a robot.")).toEqual(["invent"]);
  expect(words("inventors-and-inventions", "The inventor made an invention.")).toEqual(["inventor", "invention"]);
  expect(words("inventors-and-inventions", "A phone, a lightbulb and an aeroplane.")).toEqual(["telephone", "light bulb", "airplane"]);
  expect(words("inventors-and-inventions", "reinvent the telephonebook")).toEqual([]);
});
