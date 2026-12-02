import type { Form, Lesson, Step, Question } from "../lesson";
import { calculate, EXITS, MAZES, STORIES } from "../numberLab";
const base = "#/lessons/addition-adventure/lesson/";
const jump = (
  id: string,
  title: string,
  text: string,
  station: string,
  notes: string,
): Step => ({
  id,
  title,
  text,
  notes,
  phase: "Explore",
  kind: "big",
  link: { label: "Open " + station + " station", href: base + station },
});
const words = [
  ["Add / addition", "Put groups together or increase an amount."],
  ["Plus (+)", "The sign we use for addition."],
  ["Equals (=)", "Both sides have the same value."],
  ["Total / altogether / sum", "The amount after adding."],
  ["Count on", "Start with a number, then count forward."],
  ["More", "An extra amount."],
  ["Subtract / take away", "Remove an amount or find a difference."],
  ["Minus (−)", "The sign we use for subtraction."],
];
const quiz: Question[] = EXITS.map((q, i) => ({
  id: "q" + (i + 1),
  type: "open",
  q: `${q.a} + ${q.b} = ? Show or explain your method.`,
  model: String(q.a + q.b),
  accept: [
    "Correct total: " + (q.a + q.b),
    "Counters, ten frames, counting on or a correct mental method are all welcome.",
  ],
}));
const form: Form = {
  title: "Number Explorers",
  subtitle: "Maths Part 3 · addition within 20, with optional challenges",
  mission:
    "Build a model, explain a strategy and solve a story. Use counters or drawings whenever you need them.",
  footer: "Maths Part 3 · Number Explorers",
  pages: [
    {
      title: "Build + jump",
      blocks: [
        {
          layout: "inline",
          fields: [{ id: "name", label: "Name / partners:" }],
        },
        {
          title: "1. Warm up",
          layout: "lines",
          fields: [
            { id: "twos", label: "Count in twos: 2, 4, …" },
            {
              id: "one-more",
              label: "One more than 9 is… One more than 19 is…",
            },
          ],
        },
        {
          title: "2. Draw two ten frames",
          layout: "list",
          items: [
            "Draw two rectangles. Split each into two rows of five spaces.",
            "Model 15 + 3 with two different marks or colours.",
            "Try 8 + 5. Can you make a full ten first?",
          ],
        },
        {
          layout: "lines",
          fields: [
            { id: "model", label: "My ten-frame drawings:", lines: 5 },
            { id: "sentence", label: "My number sentence:" },
          ],
        },
        {
          title: "3. Count on",
          layout: "lines",
          fields: [
            {
              id: "jumps",
              label: "Start at 8. Write the landing numbers for five jumps:",
            },
            {
              id: "robot",
              label:
                "A robot counts 8 as its first jump in 8 + 5. Explain its mistake:",
            },
          ],
        },
      ],
    },
    {
      title: "Stories + reasoning",
      blocks: [
        {
          title: "4. Pick a story",
          layout: "list",
          items: [
            "Core: There are 5 blackbirds and 9 robins. How many birds altogether?",
            "Missing number: 8 acorns become 13 acorns. How many were added?",
            "Challenge: Lauren has 26 stamps and gets 19 more. Her album holds 60. How many does she have, and how many more does she need?",
          ],
        },
        {
          layout: "lines",
          fields: [
            { id: "story", label: "My chosen story:" },
            { id: "work", label: "My drawing / working:", lines: 4 },
            { id: "why", label: "I need to add / subtract because…" },
          ],
        },
        {
          title: "5. Quick challenge",
          layout: "table",
          fields: EXITS.map((q, i) => ({
            id: "exit-" + i,
            label: `${q.a} + ${q.b} =`,
          })),
        },
        {
          title: "6. Make it interesting",
          layout: "lines",
          fields: [
            { id: "own", label: "Invent a story with a total of 18:" },
            {
              id: "same",
              label: "Find two different additions with the same total:",
            },
            { id: "reflection", label: "My best strategy today was… because…" },
          ],
          note: "For a paper maze, use the supplied original addition-to-20 sheet. The online autumn maze adds subtraction practice.",
        },
      ],
    },
  ],
};
const lesson: Lesson = {
  id: "addition-adventure", subject: "maths", series: { name: "Maths", part: 3 },
  icon: "🍂", cover: { art: "trail" },
  kicker: "Maths · Part 3",
  title: "Maths Part 3: Number Explorers",
  subtitle: "Add, build, jump and find the autumn treasure",
  summary:
    "Six hands-on stations: count and move, build two ten frames, jump a number line, solve differentiated stories, navigate an autumn maze and explain your quick challenge.",
  meta: "Early primary · maths through English · 55–65 min",
  numberLab: true,
  related: [
    {
      id: "supermarket-challenge",
      label: "Maths Part 2: Supermarket Challenge",
    },
  ],
  steps: [
    {
      id: "intro",
      kind: "big",
      phase: "Welcome",
      title: "Little numbers. Big discoveries.",
      text: "Maths Part 3: add, build, jump and explain.",
      sub: "Work with a partner. Swap the builder and explainer roles.",
      link: { label: "Start the interactive workshop", href: base + "count" },
      notes:
        "Suggested sequence: 6 min count/move; 5 vocabulary; 10 counters; 8 ten frames/number line; 10 differentiated stories; 10 maze; 6 exit/reflection (55 min plus transitions). Workshop stations can be used on a projector or shared devices. Complete one counter model, one line task and one story; extensions are optional. Counting badge requires all three patterns. No timers or penalties. Teacher reads stories aloud as needed.",
    },
    {
      id: "vocab",
      kind: "vocab",
      phase: "Say it together",
      title: "Repeat, gesture, explain",
      words: words.map(([word, meaning]) => ({ word, meaning })),
      notes:
        "Say each expression, let children echo it, then show a gesture: bring hands together for add, move one hand away for subtract, balance both hands for equals. Total, sum and altogether name the result. Explain equals as same value, not merely the signal to write an answer.",
    },
    jump(
      "count",
      "Let’s count and move",
      "Count to 20, back from 20, then in twos. Tap each next number.",
      "count",
      "One more cards use 0–19 so the answer stays within 20. Movement can be a seated tap, clap or step.",
    ),
    jump(
      "counters",
      "Let’s add together",
      "Build 15 counters. Add 3 more. How many altogether?",
      "counters",
      "Use two colours. On paper or physically, distribute 15 counters plus 3 in reserve. Digital help can fill the first group. Do not require counting all from 1; invite count-on strategies.",
    ),
    {
      id: "language",
      kind: "big",
      phase: "Say the maths",
      title: "Tell your partner what changed",
      list: [
        "“Three plus four equals seven.”",
        "“I have 5 counters. I add 3 more.”",
        "“There are 8 altogether.”",
        "“The total is 12.”",
        "“I need to add / subtract…”",
        "“The answer is… I know because…”",
      ],
      notes:
        "These are separate example sentences, not one continuous calculation. Encourage full sentences without withholding a correct maths result for English mistakes.",
    },
    jump(
      "make-ten",
      "Can you make ten first?",
      "For 8 + 5, move 2 into the first ten frame. Then add the remaining 3.",
      "counters",
      "A filled ten and 3 ones make 13. Ask children to build the same total in a different arrangement. Roll two dice for an additional model within 12.",
    ),
    jump(
      "line",
      "Be the number-line frog",
      "For 8 + 5, start on 8. Make five jumps: 9, 10, 11, 12, 13.",
      "line",
      "The start is not a jump. Demonstrate physically on a floor line, then on screen. Subtraction jumps travel backward. On a narrow screen, scroll the number line horizontally.",
    ),
    {
      id: "detective",
      kind: "discuss",
      phase: "Reason together",
      title: "Spot the robot’s mistake",
      prompts: [
        "The robot says 8 + 5 = 12. It counted 8, 9, 10, 11, 12. What went wrong?",
      ],
      starters: ["The first jump should land on…", "I know because…"],
      notes:
        "It counted the starting number as a jump. The five landing numbers are 9,10,11,12,13.",
    },
    jump(
      "stories",
      "Be a story detective",
      "What do you know? What do you need to find out? Choose a level, then explain your operation.",
      "stories",
      "Support to 10; core within 20; stretch two-step questions to 100 from selected higher cards. Counters/number line support only 0–20: use tens/ones on paper for stretch. These are selected adapted tasks, not all original cards.",
    ),
    {
      id: "build-story",
      kind: "discuss",
      phase: "Create together",
      title: "Give your partner a mystery",
      prompts: [
        "Invent a story with a total of 18. Can your partner model it in two different ways?",
      ],
      starters: [
        "There are… Then…",
        "How many altogether?",
        "Another way to make 18 is…",
      ],
      notes:
        "Accept any non-negative addition summing to 18. Extension: write 8 + ? = 13, or show that reversing two addends keeps the same total.",
    },
    jump(
      "maze",
      "The number mazes",
      "Five mazes: autumn, pumpkin patch, owl forest, river stones and a mountain challenge. Solve each clearing and choose the path labelled with its answer.",
      "maze",
      "Model the first problem together: 8 + 5 = 13. Mazes: autumn (mixed within 20), pumpkin patch (make ten), owl forest (doubles and near doubles), river stones (subtraction), mountain challenge (optional, tens within 100). Wrong paths sit one to three away from the answer and give retry feedback and do not remove progress. Digital maze is original and mixes operations. Supplied Education.com maze has addition only, despite the outline description; it is preserved separately.",
    ),
    jump(
      "exit",
      "Your quick maths challenge",
      "Solve 6 + 3, 8 + 5, 7 + 7 and 10 + 9. Explain one strategy.",
      "finish",
      "Answers: 9,13,14,19. Ask: what does addition mean; what does plus mean; what does equals mean; how did you find the total?",
    ),
    {
      id: "reflect",
      kind: "discuss",
      phase: "Wrap up",
      title: "How did your thinking grow?",
      prompts: [
        "Which helped most today: counters, ten frames, a number line or a number fact? Why?",
      ],
      starters: ["I found the total by…", "Next time I will try…"],
      write: true,
      notes:
        "Worksheet key: one more than 9 = 10; one more than 19 = 20; 15 + 3 = 18; 8 + 5 = 13. Birds = 14; missing acorns = 5; stamps = 45 then 15 more. Any correct addition totalling 18 is valid. Story key: " +
        STORIES.map(
          (s) =>
            s.title +
            ": " +
            s.questions
              .map(
                (q) =>
                  q.a +
                  " " +
                  q.op +
                  " " +
                  q.b +
                  " = " +
                  calculate(q.a, q.b, q.op),
              )
              .join("; "),
        ).join(" | ") +
        ". Maze routes: " +
        MAZES.map(
          (m) =>
            m.name +
            ": " +
            m.cells
              .map((q) => q.a + " " + q.op + " " + q.b + " = " + calculate(q.a, q.b, q.op))
              .join(" → "),
        ).join(" | "),
    },
  ],
  quiz,
  form,
  theme: { "--accent": "#ba4c24" },
  downloads: [
    { label: "Lesson plan and teaching ideas", href: "lessons/addition/lesson-plan.pdf" },
    { label: "Number cards, ten frames and number line", href: "lessons/addition/number-cards-and-models.pdf" },
    { label: "Within-20 challenge cards", href: "lessons/addition/original-middle.pdf" },
    { label: "Higher challenge cards", href: "lessons/addition/original-higher.pdf" },
    { label: "Original addition-only maze", href: "lessons/addition/original-maze.pdf" },
  ],
  sources: [
    {
      label: "Teacher-supplied middle challenge cards (Twinkl)",
      url: "lessons/addition/original-middle.pdf",
      supports:
        "Retrieved and read: seven pages, within-20 addition stories. Selected bottle, drink, cake, bird and chocolate stories adapted in the workshop.",
    },
    {
      label: "Teacher-supplied higher challenge cards (Twinkl)",
      url: "lessons/addition/original-higher.pdf",
      supports:
        "Retrieved and read: six pages, two-step addition/comparison to 100. Selected stamp, sticker and cookie stories adapted.",
    },
    {
      label: "Teacher-supplied Education.com maze",
      url: "lessons/addition/original-maze.pdf",
      supports:
        "Retrieved and visually inspected: one-page Math Maze: Addition to 20. Addition-only; the online mixed-operation maze is an original supplement.",
    },
  ],
  credits: [
    "Teacher outline expanded with original digital manipulatives, an original mixed-operation maze, partner reasoning and optional challenges. Linked source sheets are preserved unmodified and may include teacher answers.",
  ],
};
export default lesson;
