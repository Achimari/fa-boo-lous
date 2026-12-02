export type Op = "+" | "−";
export const calculate = (a: number, b: number, op: Op) =>
  op === "+" ? a + b : a - b;
export function answerNumber(s: string): number | null {
  if (!/^\d+$/.test(s.trim())) return null;
  const n = Number(s.trim());
  return Number.isSafeInteger(n) ? n : null;
}
export function jumps(a: number, b: number, op: Op) {
  const end = calculate(a, b, op);
  return Number.isInteger(a) &&
    Number.isInteger(b) &&
    a >= 0 &&
    a <= 20 &&
    b >= 0 &&
    end >= 0 &&
    end <= 20
    ? Array.from({ length: b + 1 }, (_, i) => a + (op === "+" ? i : -i))
    : [];
}
export function makeTen(a: number, b: number): [number, number] | null {
  return a < 10 && a + b > 10 ? [10 - a, b - (10 - a)] : null;
}
export const MODELS = [
  { a: 15, b: 3 },
  { a: 8, b: 5 },
  { a: 7, b: 7 },
  { a: 10, b: 9 },
];
export type Story = {
  id: string;
  level: "support" | "core" | "stretch";
  title: string;
  story: string;
  questions: { text: string; a: number; b: number; op: Op; hint: string }[];
};
export const STORIES: Story[] = [
  {
    id: "drinks",
    level: "support",
    title: "Picnic drinks",
    story: "There are 5 milkshakes and 2 fizzy drinks.",
    questions: [
      {
        text: "How many drinks altogether?",
        a: 5,
        b: 2,
        op: "+",
        hint: "Start at 5. Count on 2.",
      },
    ],
  },
  {
    id: "cakes",
    level: "support",
    title: "Cake table",
    story: "There are 5 cherry cakes and 5 plain cakes.",
    questions: [
      {
        text: "How many cakes altogether?",
        a: 5,
        b: 5,
        op: "+",
        hint: "This is a double. Show 5 on each hand.",
      },
    ],
  },
  {
    id: "bottles",
    level: "core",
    title: "Bottle collection",
    story: "There are 10 glass bottles and 3 plastic bottles.",
    questions: [
      {
        text: "How many bottles altogether?",
        a: 10,
        b: 3,
        op: "+",
        hint: "A full ten frame and 3 more.",
      },
    ],
  },
  {
    id: "birds",
    level: "core",
    title: "Garden visitors",
    story: "There are 5 blackbirds and 9 robins in the garden.",
    questions: [
      {
        text: "How many birds altogether?",
        a: 5,
        b: 9,
        op: "+",
        hint: "Try starting with 9. Add 1 to reach 10, then 4 more.",
      },
    ],
  },
  {
    id: "chocolate",
    level: "core",
    title: "Chocolate treats",
    story: "There are 14 chocolate squares and 5 chocolate fingers.",
    questions: [
      {
        text: "How many treats altogether?",
        a: 14,
        b: 5,
        op: "+",
        hint: "Start at 14 and count on five jumps.",
      },
    ],
  },
  {
    id: "mystery",
    level: "core",
    title: "The missing acorns",
    story:
      "There are 8 acorns in a basket. After some more are added, there are 13.",
    questions: [
      {
        text: "How many acorns were added?",
        a: 13,
        b: 8,
        op: "−",
        hint: "Count from 8 to 13. How many jumps?",
      },
    ],
  },
  {
    id: "robot",
    level: "core",
    title: "Repair the robot",
    story: "A robot says: “8 + 5 = 12. I counted 8, 9, 10, 11, 12.”",
    questions: [
      {
        text: "What is the correct total?",
        a: 8,
        b: 5,
        op: "+",
        hint: "The start at 8 is not a jump. The first jump lands on 9.",
      },
    ],
  },
  {
    id: "stamps",
    level: "stretch",
    title: "Stamp collector",
    story:
      "Lauren has 26 stamps. A friend gives her 19 more. Her album holds 60.",
    questions: [
      {
        text: "How many stamps does Lauren have now?",
        a: 26,
        b: 19,
        op: "+",
        hint: "26 + 20 − 1. Use tens and ones on paper.",
      },
      {
        text: "How many more stamps fill the album?",
        a: 60,
        b: 45,
        op: "−",
        hint: "Use your first answer: 45 + ? = 60.",
      },
    ],
  },
  {
    id: "stickers",
    level: "stretch",
    title: "Sticker swap",
    story: "Ted has 25 football stickers. Sophie has 36.",
    questions: [
      {
        text: "How many stickers altogether?",
        a: 25,
        b: 36,
        op: "+",
        hint: "Add the tens, then the ones: 20 + 30 and 5 + 6.",
      },
      {
        text: "How many more stickers does Sophie have?",
        a: 36,
        b: 25,
        op: "−",
        hint: "Compare 36 and 25. This is a difference question.",
      },
    ],
  },
  {
    id: "cookies",
    level: "stretch",
    title: "The school bake sale",
    story:
      "Hannah needs 100 cookies. She bakes 44 on Monday and 39 on Tuesday.",
    questions: [
      {
        text: "How many cookies has she baked?",
        a: 44,
        b: 39,
        op: "+",
        hint: "44 + 40 − 1.",
      },
      {
        text: "How many more cookies does she need?",
        a: 100,
        b: 83,
        op: "−",
        hint: "Count from 83 to 100 using tens and ones.",
      },
    ],
  },
];
type Cell = { a: number; b: number; op: Op };
const c = (a: number, op: Op, b: number): Cell => ({ a, b, op });
/** Each maze walks every clearing of a 3×3 grid once (cells 0–8, row by row); `route` lists the clearings in order. */
export type MazeMap = { id: string; name: string; icon: string; focus: string; finish: string; bg: string; route: number[]; cells: Cell[] };
export const MAZES: MazeMap[] = [
  { id: "autumn", name: "Autumn maze", icon: "🍂", focus: "Mixed + and − within 20", finish: "🧺 Picnic", bg: "#f7eddb",
    route: [0, 1, 2, 5, 4, 3, 6, 7, 8],
    cells: [c(8, "+", 5), c(16, "−", 7), c(6, "+", 9), c(18, "−", 6), c(7, "+", 7), c(10, "+", 9), c(15, "−", 8), c(9, "+", 8)] },
  { id: "pumpkin", name: "Pumpkin patch", icon: "🎃", focus: "Make ten to add and subtract", finish: "🎃 Giant pumpkin", bg: "#fde3c8",
    route: [0, 3, 6, 7, 4, 1, 2, 5, 8],
    cells: [c(9, "+", 6), c(14, "−", 5), c(8, "+", 4), c(17, "−", 9), c(5, "+", 6), c(20, "−", 7), c(7, "+", 9), c(13, "−", 6)] },
  { id: "owl", name: "Owl forest", icon: "🦉", focus: "Doubles and near doubles", finish: "🦉 Owl’s nest", bg: "#e3ecd6",
    route: [6, 3, 0, 1, 4, 7, 8, 5, 2],
    cells: [c(6, "+", 6), c(6, "+", 7), c(8, "+", 8), c(8, "+", 9), c(12, "−", 6), c(9, "+", 9), c(14, "−", 7), c(10, "−", 5)] },
  { id: "river", name: "River stones", icon: "🪨", focus: "Subtraction: take away and find the difference", finish: "🐟 Fishing spot", bg: "#dcecf4",
    route: [2, 1, 0, 3, 4, 5, 8, 7, 6],
    cells: [c(11, "−", 3), c(15, "−", 6), c(12, "−", 8), c(18, "−", 11), c(4, "+", 7), c(16, "−", 10), c(13, "−", 8), c(20, "−", 4)] },
  { id: "mountain", name: "Mountain challenge", icon: "⛰️", focus: "Optional stretch: tens and ones within 100", finish: "🚩 Summit", bg: "#e6e2f0",
    route: [8, 7, 6, 3, 4, 5, 2, 1, 0],
    cells: [c(20, "+", 30), c(45, "+", 10), c(60, "−", 20), c(34, "+", 5), c(57, "−", 4), c(28, "+", 12), c(70, "−", 25), c(36, "+", 27)] },
];
export const MAZE = MAZES[0].cells;
export const mazeMove = (i: number, answer: number, cells: Cell[] = MAZE) =>
  i >= 0 &&
  i < cells.length &&
  answer === calculate(cells[i].a, cells[i].b, cells[i].op)
    ? i + 1
    : i;
/** Wrong-path numbers sit next to the answer (a likely slip), alternating above/below; distinct distances keep them unique. */
export const decoy = (answer: number, i: number, step: number) => {
  const d = i + 1, down = (step + i) % 2 === 0;
  return down && answer - d >= 0 ? answer - d : answer + d;
};
export const EXITS = [
  { a: 6, b: 3 },
  { a: 8, b: 5 },
  { a: 7, b: 7 },
  { a: 10, b: 9 },
];
export const LAB_KEY = "faboolous-lesson-v1:addition-adventure:lab-v1";
export const TABS = [
  ["count", "Count & move"],
  ["counters", "Counter lab"],
  ["line", "Jump line"],
  ["stories", "Story detectives"],
  ["maze", "Number mazes"],
  ["finish", "Quick challenge"],
] as const;
export type Tab = (typeof TABS)[number][0];
