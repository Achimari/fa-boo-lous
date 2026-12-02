import type { Lesson } from "../lesson";

/** The original Fa-Boo-Lous maths game (src/Adventure.tsx). It has no slides or quiz: its
 *  missions, practice, budget task and finale live under #/lessons/food-adventure/lesson/…,
 *  its Teacher's corner under …/key. Progress stays in the original "faboolous-v1" key. */
const lesson: Lesson = {
  id: "food-adventure",
  subject: "maths",
  series: { name: "Maths", part: 1 },
  icon: "👾", cover: { art: "party", accent: "#7a52b3" },
  kicker: "Maths · Part 1",
  title: "Maths Part 1: Fa-Boo-Lous Food Adventure",
  subtitle: "Big party. Little monsters. Brilliant maths.",
  summary:
    "Hamish is throwing a Halloween party. Eight hands-on food missions — divide, round up, measure, share — then plan the final party on a fictional budget.",
  meta: "Ages 8–16 · 8 hands-on challenges · no timers",
  adventure: true,
  steps: [],
  quiz: [],
};
export default lesson;
