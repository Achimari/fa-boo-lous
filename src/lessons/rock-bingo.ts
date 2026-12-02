import type { GapExercise, Lesson, Question, Step } from "../lesson";
import { backstage } from "./rock-backstage";
import { memeSources } from "../studio/sources";

/** One list of words: slides, bingo help, bonus-round answers and the quiz all read from it. */
export const words = [
  { word: "Influence", meaning: "the power to change how someone thinks or behaves", example: "Music can have a big influence on how we feel." },
  { word: "Substitute teacher", meaning: "a teacher who takes the usual teacher’s place for a short time", example: "Our teacher was ill, so a substitute teacher taught us today." },
  { word: "Permanent record", meaning: "an official school file about a student that is kept for a long time", example: "Bad behaviour might go on your permanent record." },
  { word: "Prestigious", meaning: "respected and admired because it is very good or important", example: "It’s a prestigious school. Many families want to send their children there." },
  { word: "Fooling around", meaning: "behaving in a silly way instead of being serious", example: "Stop fooling around and finish your homework!" },
  { word: "Dedicated", meaning: "working very hard for something you care about", example: "She’s a dedicated musician. She practises every day." },
  { word: "Give up", meaning: "to stop trying", example: "Don’t give up. You’re almost there!" },
  { word: "Fraud", meaning: "someone who pretends to be someone they aren’t", example: "He wasn’t a real doctor. He was a fraud." },
  { word: "Desperate", meaning: "when you really want or need something and feel you have no other choice", example: "After the race, I was desperate for a glass of water." },
  { word: "Mission", meaning: "an important job or goal", example: "Our mission is to win the competition." },
  { word: "Selfish", meaning: "thinking only about yourself and not about other people", example: "It’s selfish to eat all the sweets and not share." },
  { word: "Breach", meaning: "breaking a rule, promise or agreement", example: "Reading someone’s private messages is a breach of trust." },
  { word: "Punk rock", meaning: "a fast, loud and rebellious style of rock music", example: "Punk rock songs are short, loud and full of energy." },
  { word: "Stick up for yourself", meaning: "to defend yourself when someone treats you unfairly", example: "If someone is unfair to you, stick up for yourself." },
  { word: "Impostor", meaning: "a person who pretends to be someone else to trick people", example: "The man in the uniform was an impostor, not a real police officer." },
  { word: "In jeopardy", meaning: "in danger of being lost or harmed", example: "If we lose this match, our place in the final is in jeopardy." },
  { word: "Secure", meaning: "safe and protected; or to get something for certain", example: "Keep your password secure." },
  { word: "Obsessed with", meaning: "thinking about something all the time", example: "My brother is obsessed with football." },
  { word: "Confidentiality", meaning: "keeping information private and secret", example: "Doctors must respect patient confidentiality." },
  { word: "Pushover", meaning: "a person who finds it difficult to say no to others", example: "She always says yes. She’s a bit of a pushover." },
];

/** The teacher’s four printed cards, row by row (used for bingo-cards.pdf and the teacher key). */
export const cards: string[][] = [
  ["Influence", "Substitute teacher", "Permanent record", "Prestigious", "Fooling around", "Dedicated", "Give up", "Fraud", "Desperate", "Mission", "Selfish", "Breach", "Punk rock", "Stick up for yourself", "Impostor", "In jeopardy"],
  ["Prestigious", "Fooling around", "Substitute teacher", "Breach", "Impostor", "Influence", "Secure", "In jeopardy", "Obsessed with", "Mission", "Dedicated", "Punk rock", "Confidentiality", "Selfish", "Fraud", "Stick up for yourself"],
  ["Desperate", "Influence", "Dedicated", "Selfish", "Punk rock", "Confidentiality", "Impostor", "Pushover", "In jeopardy", "Obsessed with", "Substitute teacher", "Prestigious", "Fraud", "Stick up for yourself", "Give up", "Secure"],
  ["In jeopardy", "Give up", "Breach", "Dedicated", "Fraud", "Desperate", "Influence", "Selfish", "Obsessed with", "Stick up for yourself", "Impostor", "Pushover", "Mission", "Fooling around", "Secure", "Prestigious"],
];

const choice = (id: string, q: string, options: string[], answer: number, why: string): Question => ({ id, type: "choice", q, options: options.map((text) => ({ text })), answer, why });
/** Task 2 covers the ten words that Task 1 does not, so the review touches all 20. */
const quiz: Question[] = [
  choice("influence", "“Music has a big influence on me.” Music…", ["changes how I think and feel.", "is very expensive.", "is too loud for me."], 0, "Influence: the power to change how someone thinks or behaves."),
  choice("record", "Bad behaviour may go on your permanent record. That means…", ["the teacher forgets it tomorrow.", "it is written in your official school file.", "you win a music prize."], 1, "A permanent record is an official school file that is kept for a long time."),
  choice("fooling", "“Stop fooling around!” means…", ["Stop being silly.", "Stop playing music.", "Stop running away."], 0, "Fooling around: behaving in a silly way instead of being serious."),
  choice("mission", "“Our mission is to win the Battle of the Bands.” A mission is…", ["a band uniform.", "an important goal.", "a type of song."], 1, "Mission: an important job or goal."),
  choice("breach", "Telling everyone your friend’s secret is a breach of trust. A breach is…", ["breaking a promise or rule.", "a kind of present.", "keeping a secret."], 0, "Breach: breaking a rule, promise or agreement."),
  choice("punk", "Punk rock is…", ["slow, quiet music for relaxing.", "fast, loud, rebellious rock music.", "music without instruments."], 1, "Punk rock: a fast, loud and rebellious style of rock music."),
  choice("impostor", "Which word means “a person who pretends to be someone else to trick people”?", ["impostor", "mission", "secure"], 0, "An impostor pretends to be someone else to trick people."),
  choice("secure", "“Keep your password secure.” Secure means…", ["easy to guess.", "safe and protected.", "written on the board."], 1, "Secure: safe and protected."),
  choice("obsessed", "She’s obsessed with guitars. She…", ["never thinks about guitars.", "thinks about guitars all the time.", "is afraid of guitars."], 1, "Obsessed with: thinking about something all the time."),
  choice("confidentiality", "Confidentiality means…", ["telling everyone the news.", "keeping information private.", "being late for school."], 1, "Confidentiality: keeping information private and secret."),
];

const review: GapExercise = {
  instruction: "Complete the sentences with words from the bank.",
  bank: ["substitute teacher", "fraud", "dedicated", "pushover", "give up", "in jeopardy", "selfish", "desperate", "prestigious", "stick up for yourself"],
  items: [
    { text: "Our usual teacher is ill today, so we have a ______.", answers: ["substitute teacher"] },
    { text: "He said he was a famous guitarist, but he couldn’t play at all. He was a ______.", answers: ["fraud"] },
    { text: "I practise the drums every day. I’m really ______.", answers: ["dedicated"] },
    { text: "My brother always says yes when people ask for his sweets. He’s such a ______.", answers: ["pushover"] },
    { text: "The song is hard, but don’t ______! Keep practising.", answers: ["give up"] },
    { text: "If you fail this test, your place in the school band is ______.", answers: ["in jeopardy"] },
    { text: "She wouldn’t share her snacks with anyone. That was really ______.", answers: ["selfish"] },
    { text: "We had no money and no time. We were ______ for help.", answers: ["desperate"] },
    { text: "It’s one of the most ______ schools in the country. Everyone wants to go there.", answers: ["prestigious"] },
    { text: "If someone is unkind to you, you should ______.", answers: ["stick up for yourself"] },
  ],
};
const talks = [
  { title: "Fraud or hero?", prompt: "Think about the main character in a scene you watched. Fraud, hero, or both? Give one reason from what you saw.", starter: "I think he was… because…" },
  { title: "Your band’s mission.", prompt: "If you had a band, what would its mission be? Who would have the biggest influence on your music?", starter: "Our mission would be to…" },
  { title: "Can you say no?", prompt: "When is it hard to say no? How can you stick up for yourself without being selfish?", starter: "It’s hard to say no when…" },
];

const lesson: Lesson = {
  id: "school-of-rock-3", subject: "english", series: { name: "School of Rock", part: 3 }, icon: "🎤", cover: { art: "stage", prop: "mic" }, kicker: "ENGLISH · FILM · BACKSTAGE MISSION", title: "School of Rock 3", subtitle: "Backstage: Save the Show",
  summary: "The show starts soon, the set list is missing and the band disagrees. Share secret role cards, trade off a set list, judge a fraud-or-hero case, negotiate fair deals and pitch your band — using the 20 bingo words in real situations.",
  meta: "A2–B1 (B1–B2 extensions) · 50–55 min · groups of 4 + pairs", theme: { "--accent": "#e2572b" }, quiz, steps: [], studio: backstage, review,
  related: [{ id: "school-rock-band-2", label: "School Rock Band 2 · Finding Their Sound" }],
  credits: ["Word list and printed bingo cards: teacher-supplied. Meanings for fraud, desperate and pushover use the teacher’s wording. Backstage mission, songs, role cards and Sam’s case are original fiction, not taken from the film. Meme moments are original redraws of well-known formats; no template image is reused."],
  sources: memeSources(backstage),
};
lesson.steps = [
  { id: "intro", phase: "Start", kind: "big", title: "School of Rock 3", text: "Backstage: Save the Show", sub: "These slides are the optional word review. The main lesson is the backstage mission.", link: { label: "Open the backstage mission", href: "#/lessons/school-of-rock-3" },
    notes: "Optional retrieval deck from the bingo lesson (film from about 1:20:00). The main lesson is the interactive backstage mission. Printed bingo cards and teacher key: Kids/school-of-rock-3." },
  { id: "meet", phase: "Remember", kind: "vocab", title: "Remember the words", words, starters: ["It means…", "For example…"] },
  { id: "talk-1", phase: "Talk", kind: "discuss", title: talks[0].title, prompts: [talks[0].prompt], starters: [talks[0].starter] },
  { id: "gaps", phase: "Task 1", kind: "exercise", title: "Find the missing word", exercise: review },
  { id: "talk-2", phase: "Talk", kind: "discuss", title: talks[1].title, prompts: [talks[1].prompt], starters: [talks[1].starter] },
  ...quiz.map((question): Step => ({ id: question.id, phase: "Task 2", kind: "question", title: "Pick the right answer", question })),
  { id: "talk-3", phase: "Talk", kind: "discuss", title: talks[2].title, prompts: [talks[2].prompt], starters: [talks[2].starter], write: true },
];
export default lesson;
