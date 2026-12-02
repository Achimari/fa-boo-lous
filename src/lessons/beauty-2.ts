import type { Form, Lesson, Step } from "../lesson";
import { memes } from "./beauty";
import { createBeautyStory } from "./beauty-story";
export const viewing = [
  {
    name: "Kayan",
    start: 285,
    end: 319,
    feature: "Brass neck ornaments",
    question: "Can jewellery express both personal style and belonging?",
    note: "Observe the brass ornaments. Do not teach the later origin story or numerical weight claim as established fact. Pitt Rivers Museum documents Kayan neck ornaments; avoid anatomical or health speculation.",
  },
  {
    name: "Mundari",
    start: 364,
    end: 382,
    feature: "Facial scar patterns described by the narrator",
    question:
      "Why might a mark mean belonging to one person and feel unfamiliar to another?",
    note: "This is a video description, not a claim about all Mundari people. The short excerpt avoids the later insect/sun-protection claims. Do not infer pain or medical effects from appearance.",
  },
  {
    name: "Mursi",
    start: 406,
    end: 416,
    feature: "Lip plates",
    question:
      "Can a choice be personal and influenced by social expectations at the same time?",
    note: "Short excerpt stops before the cutting description and the unsupported slave-trade origin story. Mursi Online challenges that origin story and a simple link between plate size and bridewealth; individual decisions vary. Use the source-check slide.",
  },
  {
    name: "Mwila",
    start: 451,
    end: 483,
    feature: "Elaborate hairstyles and hair decoration",
    question:
      "What can a hairstyle communicate, and what should we avoid assuming?",
    note: "The narrator describes hairstyle preparation. Do not assess exact ingredients, section counts or fixed meanings: these have not been independently established for this lesson.",
  },
  {
    name: "Yanomami",
    start: 524,
    end: 557,
    feature: "Facial ornaments",
    question:
      "How can we describe an unfamiliar appearance without turning a person into a stereotype?",
    note: "End at 9:17 before the disparaging generalisation at 9:17–9:23. Do not play the full remainder. The video is a selective outsider account, not a complete description of Yanomami lives.",
  },
];
const studio = createBeautyStory(viewing);
const stories = studio.activities
  .flatMap((a) => a.blocks)
  .filter((b) => b.kind === "story-quiz");
const quiz = stories.map((b) => b.question);
const steps: Step[] = [
  {
    id: "intro",
    kind: "big",
    phase: "Start the story",
    title: "The Photo Day Mystery",
    text: "One strange app. Two friends. Nine short chapters.",
    sub: "Read the messages. Answer the quizzes. Help Maya and Noah reach Photo Day.",
    notes:
      "A2–B1, approximately 30–40 min. Nine chapters at about three minutes each, plus a brief introduction and partner talk. Gallery clips are optional. All story people, events and the app MirrorMix are fictional.",
  },
];
for (const a of studio.activities) {
  for (const b of a.blocks)
    if (b.kind === "story-quiz") {
      steps.push({
        id: b.id + "-scene",
        kind: "big",
        phase: "Chapter " + a.tag + " · " + a.title,
        title: a.title,
        text: b.setting,
        list: b.lines.map((l) => l.speaker + ": " + l.text),
      });
      steps.push({
        id: b.id,
        kind: "question",
        phase: "Chapter " + a.tag + " · " + a.title,
        title: "Choose one answer",
        question: b.question,
        meme: b.question.meme,
        notes: b.question.why,
      });
    }
}
steps.push({
  id: "ending",
  kind: "big",
  phase: "The ending",
  title: "Different looks. Same team.",
  text: "Maya keeps her blue hoodie. Noah keeps his glasses and Grandad’s cup. The photo shows the whole class as they are.",
  sub: "The mystery is solved. Everybody belongs in the picture.",
  meme: {
    ...memes.party,
    caption:
      "Photo Day: complete. Friendship: still loading? No. Already saved.",
  },
});
steps.push(
  ...studio.activities.map(
    (a): Step => ({
      id: a.id + "-talk",
      kind: "discuss",
      phase: "Optional pair talk",
      title: a.title,
      prompts: [a.discuss!],
      starters: ["I think…", "My favourite part was…", "Because…"],
      notes: "Optional, ungraded conversation. One short response is enough.",
    }),
  ),
);
// These verified clips remain directly available in the slide overview as optional extras.
steps.push(
  ...viewing.map(
    (v, i): Step => ({
      id: "video-" + (i + 1),
      kind: "video",
      phase: "Optional gallery",
      title: v.name + ": watch and notice",
      youtube: "EBKT8MegMus",
      start: v.start,
      end: v.end,
      prompt:
        "Name one thing you can see. You do not need to guess how a person feels.",
      notes: v.note,
    }),
  ),
);
const form: Form = {
  title: "The Photo Day Mystery",
  subtitle: "Read the story · circle A, B or C",
  mission:
    "Follow Maya and Noah from the invitation to Photo Day. Each question has one answer in the messages.",
  footer: "Beauty, Part 2 · The Photo Day Mystery",
  pages: Array.from({ length: 3 }, (_, page) => ({
    title: "Chapters " + (page * 3 + 1) + "–" + (page * 3 + 3),
    blocks: studio.activities.slice(page * 3, page * 3 + 3).flatMap((a) =>
      a.blocks.flatMap((b) =>
        b.kind === "story-quiz"
          ? [
              {
                title: a.tag + ". " + a.title,
                layout: "list" as const,
                items: [
                  b.setting,
                  ...b.lines.map((l) => l.speaker + ": " + l.text),
                ],
              },
              {
                layout: "lines" as const,
                fields: [
                  {
                    id: b.id,
                    label:
                      b.question.q +
                      " · " +
                      b.question.options
                        .map((o, i) => "ABC"[i] + ") " + o.text)
                        .join(" / "),
                  },
                ],
              },
            ]
          : [],
      ),
    ),
  })),
};
const lesson: Lesson = {
  id: "beauty-beyond-appearances", subject: "english",
  icon: "🪞", cover: { art: "camera" },
  kicker: "English · Beauty, Part 2",
  title: "Beauty, Part 2: Beyond Appearances",
  subtitle: "The Photo Day Mystery",
  summary:
    "Follow Maya and Noah through a funny Photo Day mystery. Read short messages, solve 18 simple quizzes and unlock meme reactions. A complete story about filters, friendship and choosing your own style.",
  meta: "A2–B1 · 30–40 min · 18 short quizzes",
  steps,
  quiz,
  form,
  studio,
  related: [
    { id: "beauty-around-the-world", label: "Part 1: Beauty Around the World" },
  ],
  celebration: {
    ...memes.party,
    caption: "Different looks. Same team. Story complete!",
  },
  theme: { "--accent": "#8b4d65" },
  credits: [
    "Original fictional story: The Photo Day Mystery. Characters, MirrorMix app and Photo Day events are invented.",
    "Quiz answers check the story and simple vocabulary, never a student’s appearance or personal preferences. Captioned reaction images reuse the credited local media from Beauty Part 1.",
  ],
  sources: [
    {
      label: "Things Around: selected gallery excerpts",
      url: "https://www.youtube.com/watch?v=EBKT8MegMus",
      supports:
        "Previously checked English captions and visible details. Optional excerpts: Kayan 4:45–5:19; Mundari 6:04–6:22; Mursi 6:46–6:56; Mwila 7:31–8:03; Yanomami 8:44–9:17. Keep the end times; the story only checks visible ornaments, not claims about health or origins.",
    },
    {
      label: "Mursi Online: Lip-plates",
      url: "https://www.mursi.org/introducing-the-mursi/Body%20Decoration/lip-plates",
      supports:
        "Background for teacher questions: individual choices vary, and popular origin explanations should not be assumed.",
    },
    {
      label: "Pitt Rivers Museum: Neck Coils",
      url: "https://web.prm.ox.ac.uk/bodyarts/index.php/permanent-body-arts/reshaping-and-piercing/151-neck-coils.html",
      supports:
        "Background on Kayan neck ornaments. No medical claims are part of the story quiz.",
    },
  ],
};
export default lesson;
