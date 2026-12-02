import { load, save } from "../lesson";
import type { BoxSpec, Look } from "./iso";
import type { Studio } from "./types";

/* ───────── Preferences: separate from learning progress ───────── */
export const PREFS_KEY = "faboolous-studio-prefs-v1";
export type Prefs = {
  game: boolean;
  sound: boolean;
  memes: boolean;
  walk: boolean;
};
export const DEFAULT_PREFS: Prefs = {
  game: false,
  sound: false,
  memes: true,
  walk: true,
};
export function loadPrefs(): Prefs {
  const d = load(PREFS_KEY, DEFAULT_PREFS);
  return {
    game: d.game === true,
    sound: d.sound === true,
    memes: d.memes !== false,
    walk: d.walk !== false,
  };
}
export const savePrefs = (p: Prefs) => save(PREFS_KEY, p);

/** Progress comes only from completed activities, so repeating a check or switching modes can never add more. */
export function progressOf(studio: Studio, solved: string[]) {
  const ids = studio.activities.map((a) => a.id);
  const done = ids.filter((id) => solved.includes(id));
  return {
    done: done.length,
    total: ids.length,
    xp: done.length * 100,
    ids: done,
  };
}
/** Completed activities that have not been celebrated yet (celebrate once, ever). */
export const newRewards = (solved: string[], rewarded: string[]) =>
  solved.filter((id) => !rewarded.includes(id));

/* ───────── Worlds ───────── */
export type Spot = {
  id: string;
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  c: string;
  label: string;
  icon: string;
  kind?: "stage" | "tower" | "screen" | "board";
};
export type World = {
  name: string;
  guide: { name: string; role: string; look: Look; intro: string[] };
  size: [number, number];
  ground: (x: number, y: number) => string | null;
  spots: Spot[];
  props: BoxSpec[];
  player: Look;
  start: [number, number];
};

const rockGround = (x: number, y: number) =>
  (x + y) % 2 ? "#5a4a42" : "#4f4039";
const rock: World = {
  name: "Save the Show campus",
  guide: {
    name: "Max",
    role: "band manager",
    look: {
      tone: "#8d5a3b",
      top: "#ffd166",
      style: "jacket",
      hat: "headphones",
      acc: "none",
      pattern: "plain",
      shoes: "#1b1b1b",
    },
    intro: [
      "Doors open at eight and nothing is ready. Pick a spot on the mission board.",
      "Every room has one problem. Fix them and the main stage lights up.",
    ],
  },
  size: [12, 12],
  ground: rockGround,
  start: [6, 8],
  player: {
    tone: "#c98b5e",
    top: "#e63946",
    style: "hoodie",
    hat: "beanie",
    acc: "none",
    pattern: "stripes",
    shoes: "#2b2b2b",
  },
  spots: [
    {
      id: "warm-up",
      x: 0.6,
      y: 0.6,
      w: 1.6,
      d: 1,
      h: 1.5,
      c: "#8d99ae",
      label: "Word lockers",
      icon: "🔤",
    },
    {
      id: "cold-open",
      x: 4,
      y: 0.6,
      w: 2,
      d: 1.5,
      h: 1.7,
      c: "#e2572b",
      label: "Stage door",
      icon: "🚪",
    },
    {
      id: "info-gap",
      x: 8.4,
      y: 0.6,
      w: 2.4,
      d: 2,
      h: 1.4,
      c: "#2a9d8f",
      label: "Green room",
      icon: "🃏",
    },
    {
      id: "set-list",
      x: 0.6,
      y: 4.4,
      w: 2.4,
      d: 2.4,
      h: 1.7,
      c: "#6d597a",
      label: "Rehearsal room",
      icon: "🎛️",
    },
    {
      id: "make",
      x: 5,
      y: 3.6,
      w: 4.6,
      d: 3.4,
      h: 0.6,
      c: "#2b2b2b",
      label: "Main stage",
      icon: "🎤",
      kind: "stage",
    },
    {
      id: "fraud-hero",
      x: 0.6,
      y: 8.6,
      w: 2.2,
      d: 2,
      h: 1.9,
      c: "#457b9d",
      label: "Manager’s office",
      icon: "📋",
    },
    {
      id: "rescue",
      x: 8.6,
      y: 8.6,
      w: 2.2,
      d: 1.8,
      h: 1.2,
      c: "#f4a261",
      label: "Amp repair bench",
      icon: "🔧",
    },
  ],
  props: [
    { x: 3.2, y: 4.6, w: 0.7, d: 0.6, h: 1.4, c: "#1d1d1d" },
    { x: 3.2, y: 5.5, w: 0.7, d: 0.6, h: 1.0, c: "#1d1d1d" },
    { x: 5.2, y: 3.6, w: 0.6, d: 0.6, h: 1.6, c: "#111111" },
    { x: 9, y: 3.6, w: 0.6, d: 0.6, h: 1.6, c: "#111111" },
    { x: 4.6, y: 9.2, w: 3.2, d: 1.2, h: 1.3, c: "#ffd166" },
    { x: 10.6, y: 4.4, w: 0.8, d: 2.6, h: 0.4, c: "#e9c46a" },
  ],
};

/** The island: water outside an ellipse; the five forecast places sit on land tiles. */
export const islandPlaces: Record<string, [number, number]> = {
  portamber: [2, 5],
  hilltop: [6, 2],
  lakeside: [8, 6],
  eastcliff: [11, 4],
  sandybay: [5, 9],
};
const land = (x: number, y: number) =>
  ((x + 0.5 - 6.5) / 6) ** 2 + ((y + 0.5 - 5.8) / 5.2) ** 2 <= 1;
const weather: World = {
  name: "Weather Island",
  guide: {
    name: "Nimbus",
    role: "weather presenter",
    look: {
      tone: "#f1c27d",
      top: "#1565d8",
      style: "jacket",
      hat: "none",
      acc: "glasses",
      pattern: "plain",
      shoes: "#0b1f3a",
    },
    intro: [
      "Welcome to Weather Island — every forecast here is invented classroom data.",
      "The island shows your forecast. Change the data and the island changes too.",
    ],
  },
  size: [13, 12],
  start: [6, 6],
  ground: (x, y) => (land(x, y) ? ((x + y) % 2 ? "#8fcf6f" : "#86c766") : null),
  player: {
    tone: "#8d5524",
    top: "#ffb703",
    style: "jacket",
    hat: "cap",
    acc: "backpack",
    pattern: "plain",
    shoes: "#3a3a3a",
  },
  spots: [
    {
      id: "bluff",
      x: 1.1,
      y: 7.2,
      w: 1.2,
      d: 1,
      h: 1.2,
      c: "#e9ecef",
      label: "Weather station",
      icon: "🛰️",
    },
    {
      id: "editor",
      x: 3.1,
      y: 8.5,
      w: 1.4,
      d: 1.1,
      h: 1.1,
      c: "#b5838d",
      label: "Editor’s desk",
      icon: "📝",
    },
    {
      id: "desk",
      x: 4,
      y: 1.6,
      w: 1,
      d: 1,
      h: 3,
      c: "#e63946",
      label: "Forecast tower",
      icon: "📡",
      kind: "tower",
    },
    {
      id: "pack",
      x: 8.2,
      y: 2.2,
      w: 1.3,
      d: 1.1,
      h: 1.1,
      c: "#a0522d",
      label: "Trailhead hut",
      icon: "🎒",
    },
    {
      id: "newsroom",
      x: 10.4,
      y: 5.8,
      w: 1.4,
      d: 1.2,
      h: 1.4,
      c: "#457b9d",
      label: "Newsroom",
      icon: "📰",
    },
    {
      id: "breaking",
      x: 10.4,
      y: 8.3,
      w: 0.9,
      d: 0.9,
      h: 2.6,
      c: "#f1faee",
      label: "Lighthouse",
      icon: "🚨",
      kind: "tower",
    },
    {
      id: "broadcast",
      x: 4.8,
      y: 5.4,
      w: 1.9,
      d: 1.6,
      h: 1.5,
      c: "#1d3557",
      label: "TV studio",
      icon: "📺",
    },
    {
      id: "peer",
      x: 7.6,
      y: 8.8,
      w: 1.6,
      d: 1.2,
      h: 1.1,
      c: "#8ecae6",
      label: "Audience hall",
      icon: "👂",
    },
  ],
  props: [{ x: 7.6, y: 4.4, w: 1.4, d: 1.2, h: 0.08, c: "#4aa3d8" }],
};

const beauty: World = {
  name: "Photo Day Studio",
  guide: {
    name: "Rio",
    role: "story guide",
    look: {
      tone: "#a0662c",
      top: "#d6246e",
      style: "jacket",
      hat: "beanie",
      acc: "scarf",
      pattern: "plain",
      shoes: "#141414",
    },
    intro: [
      "Help Maya and Noah solve the Photo Day mystery. Start at the invitation.",
      "Read the messages, answer one short quiz, then follow the next clue.",
    ],
  },
  size: [12, 12],
  start: [6, 7],
  ground: (x, y) => ((x + y) % 2 ? "#f7d6e0" : "#fde2e4"),
  player: {
    tone: "#d9a77a",
    top: "#8338ec",
    style: "hoodie",
    hat: "none",
    acc: "none",
    pattern: "plain",
    shoes: "#2b2b2b",
  },
  spots: [
    {
      id: "story-invite",
      x: 0.6,
      y: 0.6,
      w: 2,
      d: 1.4,
      h: 1.6,
      c: "#ff8fab",
      label: "Invitation",
      icon: "👕",
    },
    {
      id: "story-mirror",
      x: 4.4,
      y: 0.6,
      w: 2.4,
      d: 0.4,
      h: 2.4,
      c: "#ffffff",
      label: "MirrorMix",
      icon: "🪧",
      kind: "board",
    },
    {
      id: "story-shoes",
      x: 8.6,
      y: 0.6,
      w: 2.2,
      d: 0.5,
      h: 2.2,
      c: "#1b1b1b",
      label: "Shoe shop",
      icon: "📱",
      kind: "screen",
    },
    {
      id: "story-gallery",
      x: 0.6,
      y: 4.4,
      w: 1.8,
      d: 1.8,
      h: 1.4,
      c: "#ffd166",
      label: "Gallery",
      icon: "💎",
    },
    {
      id: "story-cup",
      x: 4.4,
      y: 4.4,
      w: 2.6,
      d: 2.2,
      h: 0.5,
      c: "#8338ec",
      label: "Memory corner",
      icon: "🔄",
      kind: "stage",
    },
    {
      id: "story-filter",
      x: 8.6,
      y: 4.4,
      w: 2.2,
      d: 1.8,
      h: 1.6,
      c: "#3a86ff",
      label: "Photo lab",
      icon: "⚖️",
    },
    {
      id: "story-message",
      x: 0.6,
      y: 8.6,
      w: 2.2,
      d: 1.8,
      h: 1.5,
      c: "#2a9d8f",
      label: "Clue desk",
      icon: "🖼️",
    },
    {
      id: "story-poster",
      x: 4.6,
      y: 8.6,
      w: 2,
      d: 1.6,
      h: 1.3,
      c: "#fb5607",
      label: "New plan",
      icon: "🖨️",
    },
    {
      id: "story-photo",
      x: 8.4,
      y: 8.4,
      w: 2.6,
      d: 2.2,
      h: 0.5,
      c: "#2b2b2b",
      label: "Photo Day",
      icon: "🎤",
      kind: "stage",
    },
  ],
  props: [
    { x: 3.4, y: 2.6, w: 0.5, d: 0.5, h: 1.1, c: "#06d6a0" },
    { x: 7.6, y: 7.4, w: 0.5, d: 0.5, h: 1.1, c: "#06d6a0" },
  ],
};

function episodeWorld(
  name: string,
  guide: string,
  top: string,
  ground: string,
  labels: string[],
  icons: string[],
  props: World["props"],
): World {
  // The adapter supplies its activity IDs when the scene is rendered.
  return {
    name,
    guide: {
      name: guide,
      role: "story guide",
      look: { ...weather.guide.look, top },
      intro: [
        "Choose a place on the map. Each stop has one small task.",
        "Watch, think, and share your answer. You can always try again.",
      ],
    },
    size: [12, 12],
    start: [5, 9],
    ground: (x, y) => ((x + y) % 2 ? ground : "#d8edb8"),
    player: { ...weather.player, top },
    spots: labels.map((label, i) => ({
      id: "episode-" + i,
      x: 0.7 + (i % 3) * 3.8,
      y: 0.7 + Math.floor(i / 3) * 3.3,
      w: 2,
      d: 1.6,
      h: 0.7 + (i % 2) * 0.4,
      c: [top, "#ffca75", "#8ac9a7"][i % 3],
      label,
      icon: icons[i % icons.length],
      kind: "board" as const,
    })),
    props,
  };
}
const pancakes = episodeWorld(
  "Pancake Kitchen",
  "Pip",
  "#e99b49",
  "#f2dfbd",
  [
    "Welcome",
    "Kitchen chat",
    "Watch corner",
    "Story table",
    "True or false",
    "Word pantry",
    "Talk table",
    "Create together",
    "Goodbye",
  ],
  ["🥞", "🥣", "📺", "🍯"],
  [
    { x: 4, y: 4, w: 3, d: 2, h: 0.7, c: "#f5d09a" },
    { x: 8.5, y: 7, w: 1.4, d: 1.2, h: 1.8, c: "#f29269" },
  ],
);
const spider = episodeWorld(
  "Spider Garden",
  "Scout",
  "#688b51",
  "#b9d98a",
  [
    "Garden gate",
    "Spider chat",
    "Watch tree",
    "Story trail",
    "True or false",
    "Word web",
    "Kindness bench",
    "Create together",
    "Goodbye",
  ],
  ["🕷️", "🌿", "📺", "🕸️"],
  [
    { x: 4, y: 4, w: 1, d: 1, h: 2.3, c: "#63904c" },
    { x: 8.5, y: 7, w: 1, d: 1, h: 2.8, c: "#77a45c" },
  ],
);
const butterfly = episodeWorld(
  "Butterfly Meadow",
  "Luma",
  "#9883cb",
  "#d0e5b0",
  [
    "Meadow gate",
    "Animal chat",
    "Watch flower",
    "Story path",
    "True or false",
    "Word garden",
    "Thoughtful bench",
    "Imagine together",
    "Goodbye",
  ],
  ["🦋", "🌸", "📺", "🌼"],
  [
    { x: 4, y: 4, w: 1.5, d: 1.5, h: 0.6, c: "#ec9fc0" },
    { x: 8.5, y: 7, w: 1.3, d: 1.3, h: 0.7, c: "#d9b3f0" },
  ],
);
export const WORLDS: Record<Studio["look"], World> = {
  rock,
  weather,
  beauty,
  pancakes,
  spider,
  butterfly,
};

/** Short, optional chime for a newly completed task. Only ever called after a click; never loops. */
export function playChime() {
  try {
    const ctx = new AudioContext(),
      now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = ctx.createOscillator(),
        g = ctx.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.15, now + i * 0.09 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.3);
      o.connect(g).connect(ctx.destination);
      o.start(now + i * 0.09);
      o.stop(now + i * 0.09 + 0.32);
    });
    window.setTimeout(() => ctx.close(), 800);
  } catch {
    /* sound is optional */
  }
}
