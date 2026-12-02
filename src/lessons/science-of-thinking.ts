import type { Lesson, Meme, Question, Step } from "../lesson";

/**
 * The Science of Thinking: a teacher-led video discussion lesson (no story).
 * Five short clips of Veritasium, "The Science of Thinking" (2017), each followed by pair talk and quick checks.
 * Memes are G-rated GIPHY GIFs, downloaded to public/lessons/thinking/ and reviewed by hand.
 */
export const VIDEO = "UBVV8pch1dM";
// Local copy of lesson.ts `clock`: importing values from lesson.ts here would be circular.
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

/** Editorial clip boundaries checked against the English auto-captions (three ends moved 1–2 s so no word is cut). */
export const clips = [
  { start: 89, end: 179, topic: "Gun and Drew: fast and slow thinking" },
  { start: 216, end: 256, topic: "familiar information and chunking" },
  { start: 262, end: 328, topic: "practice making skills automatic" },
  { start: 449, end: 496, topic: "habits and a changed rule" },
  { start: 634, end: 709, topic: "effort and active learning" },
] as const;

/** GIPHY GIF + a first-frame still for reduced motion. Captions are ours. */
const gif = (file: string, id: string, user: string, alt: string, caption: string): Meme => ({
  src: `lessons/thinking/${file}.webp`,
  still: `lessons/thinking/${file}-still.jpg`,
  alt,
  caption,
  credit: `GIPHY${user ? " · @" + user : ""}`,
  licence: "Shared on GIPHY (G-rated); rights stay with the owner. Classroom use, linked to the original.",
  source: `https://giphy.com/gifs/${id}`,
});
export const memes = {
  intro: gif("intro", "d3mlE7uhX8KFgEmY", "identity", "A man taps his head with a knowing smile (Roll Safe meme).", "Today we think… about thinking."),
  easy: gif("easy", "jBQ8eumPrHJq78eRFi", "firstwefeast", "A man in a teal sweater grins and says “Too easy, dude.”", "Me answering this in half a second."),
  mathLady: gif("mathlady", "WRQBXSCnEFJIuxktnw", "", "A woman looks puzzled while maths formulas float around her (Math Lady meme).", "Me checking whether my first answer really works."),
  bigBrain: gif("bigbrain", "4o8hUD1e84PcUo3Xti", "chuckdin", "Patrick Star from SpongeBob sits with a huge brain.", "Me after learning six words about my own brain."),
  pilot: gif("pilot", "RxxQ8LqCtkOfR0Xydx", "minions", "A Minion in a pilot’s cap flies a plane.", "Gun: “I’ve got this. Drew, you can relax.”"),
  calculate: gif("calculate", "DfSXiR60W9MVq", "", "A man thinks hard while equations float in front of him.", "Drew working out 13 × 17."),
  mindBlown: gif("mindblown", "OK27wINdQS5YQ", "", "Kramer from Seinfeld throws up his hands in amazement.", "When you notice two letters had exactly the same shape."),
  brainFull: gif("brainfull", "hxQ90mxnFsZS8sGnSF", "Threadheads", "A cartoon brain holds a sign: “Sorry, brain full.”", "My working memory after four random numbers."),
  boom: gif("boom", "3ohs4vukS8WeucjN1m", "cbc", "A man raises both hands and says “Boom.”", "Random numbers → one thing I already know."),
  practice: gif("practice", "l0HlzD5PQGJYZ0Szu", "Obama", "Barack Obama at a podium says “It’s called practice.”", "“How did you get so good at that?”"),
  lightSwitch: gif("lightswitch", "awv64kmRj9Jv2", "", "Count Orlok from the 1922 silent film Nosferatu flicks a light switch.", "Me in a new country, using the switch the old way… again."),
  oldHabits: gif("oldhabits", "s8a0jHOJi9EbkT2AIc", "cbs", "Two police officers walk side by side; caption: “Old habits die hard.”", "My brain when one small rule changes."),
  bored: gif("bored", "x77mujmMAGfMQ", "thesimpsons", "Bart Simpson leans on his hand, bored at his school desk.", "45 minutes of only listening."),
  dontUnderstand: gif("dontunderstand", "5mD8ycaRgPTecBfD1S", "nickelodeon", "A boy in a school uniform says “I don’t understand.”", "Me after watching the same explanation three times… then trying a new question."),
  doubleCheck: gif("doublecheck", "eHZP70aUfqAb06Dol0", "Milo_SiliconValley", "Two corgis sniff each other; caption: “Double checking.”", "Me before answering this time."),
  nailedIt: gif("nailedit", "8VrtCswiLDNnO", "", "A man in an office says “Nailed it.”", "Me checking my first answer before I say it."),
};

const choice = (id: string, q: string, options: string[], answer: number, why: string, note: string, meme?: Meme): Extract<Question, { type: "choice" }> => ({
  id,
  type: "choice",
  q,
  options: options.map((text) => ({ text })),
  answer,
  why,
  note,
  ...(meme ? { meme } : {}),
});
const trueFalse = (id: string, q: string, answer: boolean, why: string, note: string) => choice(id, q, ["True", "False"], answer ? 0 : 1, why, note);

export const quiz: Question[] = [
  choice("q-eraser", "A pen and an eraser cost €1.30 together. The pen costs €1 more than the eraser. How much is the eraser?", ["30 cents", "15 cents", "€1.15"], 1,
    "Pen €1.15 + eraser €0.15 = €1.30, and the difference is exactly €1. With 30 cents, the pen would cost €1.30 and the total would be €1.60.",
    "Original warm-up in the style of the video’s bat-and-ball question (0:18–0:50). Work in cents: 2 × eraser + 100 = 130.", memes.easy),
  choice("q-fast", "In the video, which character is fast and automatic?", ["Gun", "Drew", "Both are slow"], 0,
    "Gun (System 1) is incredibly quick and works automatically. Drew (System 2) is slow and careful.", "2:12 — “now meet system one, Gun. He is incredibly quick”."),
  choice("q-13x17", "Who has to work out 13 × 17 in your head?", ["Gun", "Drew", "Nobody: it happens by itself"], 1,
    "Drew follows steps and does hard calculations. It takes effort, so it feels slow.", "1:54 — “if you’re asked to calculate 13 × 17 in your head… he’s the one who has to do it”.", memes.calculate),
  choice("q-thecat", "How could you read “THE CAT” although two letters had the same shape?", ["Gun filled in the gap automatically", "Drew checked every letter slowly", "The two letters were different"], 0,
    "Gun used what you already know and made the right guess before you even decided to read.", "2:38–2:52 — “Gun fills in the gaps… Gun made the correct automatic assumption”.", memes.mindBlown),
  choice("q-2017", "In the video, what did the digits 7 1 0 2 become?", ["2017: one familiar year", "A phone number", "Four new chunks"], 0,
    "Backwards, 7102 is 2017, the year the video was made. One familiar chunk is easier to hold than four random digits.", "3:42–3:54 — the video says “the present year” because it was published in 2017.", memes.boom),
  choice("q-chunks", "According to the video, about how many chunks can working memory hold at once?", ["About four or five", "About a hundred", "Only one"], 0,
    "The video says we can hold about four or five chunks. Bigger chunks let us work with more information.", "3:57–4:01 — “you can actually hold four or five chunks in working memory at once”. Capacity also depends on the task."),
  choice("q-shoes", "How did tying shoelaces become automatic?", ["By doing it over and over again", "By watching someone once", "By reading a book about it"], 0,
    "At first it used all your working memory; after doing it over and over, it became automatic.", "4:22–4:35 — “after doing it over and over and over again it gradually became automatic”."),
  trueFalse("q-muscle", "True or false? “Muscle memory” is stored in your muscles.", false,
    "False. The video says the memory is not in the muscles: it is still in the brain, controlled by Gun.", "4:41–4:46 — “the memory is not in the muscles, it’s still in the brain”."),
  choice("q-switch", "Why did the presenter switch the lights the wrong way in Australia?", ["His habit from Canada: up means on", "The switches were broken", "He wanted to save energy"], 0,
    "In Canada, up meant on. He knew the new rule, but his automatic habit kept doing the old thing for years.", "7:45–8:05 — light switches in Canada and Australia.", memes.oldHabits),
  trueFalse("q-habits", "True or false? The presenter says automatic habits are a bad thing.", false,
    "False. He says it is not a bad thing: automatic habits save Drew’s limited effort for things that need attention.", "7:29–7:40 — “I don’t mean to make that sound like a bad thing”."),
  choice("q-effort", "Why do some students not like workshops and answering questions in class?", ["It takes more effort", "They learn nothing", "The lessons are too short"], 0,
    "Active learning makes Drew work harder, and that feels less comfortable, even though it helps learning.", "11:03–11:09 — “a lot of students don’t like it because it requires more effort”."),
  choice("q-feeling", "What can some videos give you, according to the presenter?", ["The feeling of understanding without really learning", "Expert skills in one day", "Unlimited memory"], 0,
    "A video can feel easy and familiar. Trying a new question yourself shows what you can really do.", "11:23–11:27 — “videos that give you the sensation of understanding without actually learning anything”.", memes.dontUnderstand),
  choice("q-ribbon", "Final check! A ribbon and a badge cost €2.40 together. The ribbon costs €2 more than the badge. How much is the badge?", ["40 cents", "€2.20", "20 cents"], 2,
    "Ribbon €2.20 + badge €0.20 = €2.40, and the difference is exactly €2. With 40 cents, the total would be €2.80.",
    "Transfer puzzle. Ask: did you check both clues this time?", memes.doubleCheck),
];
const Q = Object.fromEntries(quiz.map((q) => [q.id, q]));

const talkStarters = ["In the video, …", "I noticed that…", "I think … because…", "In my experience, …"];
const ask = (id: string, phase: string, title: string, prompts: string[], meme?: Meme, notes?: string): Step => ({
  id, kind: "discuss", phase, title, prompts, starters: talkStarters, write: true, ...(meme ? { meme } : {}), ...(notes ? { notes } : {}),
});
const check = (id: string, phase: string, notes?: string): Step => ({
  id, kind: "question", phase, title: "Quick check", question: Q[id], meme: Q[id].meme, notes: notes ?? Q[id].note,
});
const watch = (n: number, prompt: string, notes: string): Step => {
  const c = clips[n];
  return {
    id: `clip-${n + 1}`, kind: "video", phase: `Clip ${n + 1}`, title: `Clip ${n + 1}: ${c.topic}`,
    youtube: VIDEO, start: c.start, end: c.end, prompt,
    notes: `${clock(c.start)}–${clock(c.end)}. ${notes}`,
  };
};

export const words = [
  { word: "automatic", meaning: "happening without careful thought", example: "Reading your own name is automatic." },
  { word: "effort", meaning: "the energy you use to do something difficult", example: "13 × 17 in your head takes effort." },
  { word: "memory", meaning: "your ability to keep and bring back information", example: "I know the song from memory." },
  { word: "chunk", meaning: "a group of information you remember as one piece", example: "2017 is one chunk, not four digits." },
  { word: "habit", meaning: "something you do so often that you don’t think about it", example: "Checking my phone is a habit." },
  { word: "practice", meaning: "doing something again and again to get better", example: "With practice, typing became easy." },
];

const steps: Step[] = [
  {
    id: "intro", kind: "big", phase: "Start", title: "The Science of Thinking",
    text: "Why does thinking sometimes feel like hard work?",
    sub: "5 short clips · talk with a partner · quick checks",
    meme: memes.intro,
    notes: "B1 (A2 starters on every talk slide), 45–55 min: warm-up 6 · words 4 · five clips with talk and checks 35 · final puzzle and reflection 6. Total clip time about 5 min 18 s; the full 12-minute video is optional.",
  },
  check("q-eraser", "Warm-up", "Ask for a first answer before anyone explains. Hands up: who is very sure? Then reveal. A wrong first answer is normal; never treat it as an intelligence test. Bar diagram: eraser + (eraser + 100) = 130, so 2 × eraser = 30."),
  ask("talk-first", "Warm-up", "Your first answer", ["What was your first answer? How sure were you?", "Why does a fast answer feel so right?"], memes.mathLady,
    "Confidence is ungraded. The video opens with a similar puzzle (bat and ball, 0:18–0:50) if you want to show it."),
  {
    id: "words", kind: "vocab", phase: "Words", title: "Words for today", words,
    starters: ["Automatic means…", "It takes effort to…", "One habit I have is…"],
    meme: memes.bigBrain,
    notes: "Quick oral practice: students say one example for each word. Keep it to about 4 minutes.",
  },
  watch(0, "Watch: who is fast and who is careful? What do they call them?", "Gun = System 1 (fast, automatic); Drew = System 2 (slow, effortful). Present them as a useful model, not two people or two separate brain parts. Automatic thinking is often skilled and correct."),
  ask("talk-clip-1", "Clip 1", "Talk about clip 1", ["Gun and Drew: who is fast and who is careful?", "Try 13 × 17 in your head. How does it feel?", "What do you do on autopilot every morning?"], memes.pilot, "13 × 17 = 221."),
  check("q-fast", "Clip 1"),
  check("q-13x17", "Clip 1"),
  check("q-thecat", "Clip 1"),
  watch(1, "Watch: what happens to the four numbers? (The video was made in 2017.)", "Ends at 4:16 (2 s before the editorial 4:18) so it stops before “but in order for this…”. The speaker calls 2017 “the present year”: the video was published in 2017."),
  ask("talk-clip-2", "Clip 2", "Talk about clip 2", ["What did 7 1 0 2 turn into? Why was it easier to remember?", "What do you know by heart in chunks? (a song, a phone number, a football score)"], memes.brainFull,
    "Treat memory as limited and task-dependent, never as a personal score. Don’t ask students to compare how much they remember."),
  check("q-2017", "Clip 2"),
  check("q-chunks", "Clip 2"),
  watch(2, "Watch: how does a difficult skill become automatic?", "Around 5:17 the presenter says “I’d bet 99% of the time…”: a personal estimate, not a statistic."),
  ask("talk-clip-3", "Clip 3", "Talk about clip 3", ["Which skill took you lots of practice? Is it automatic now?", "The video says muscle memory is in the brain. Did that surprise you?"], memes.practice),
  check("q-shoes", "Clip 3"),
  check("q-muscle", "Clip 3"),
  watch(3, "Watch: what goes wrong when the rule changes?", "Ends at 8:16 (2 s after the editorial 8:14) so “riding a normal bike” isn’t cut. Avoid promises about how long changing a habit takes."),
  ask("talk-clip-4", "Clip 4", "Talk about clip 4", ["What happened with the light switches? Why?", "Have you ever done something the old way by habit? (an old password, an old classroom)", "Which of your habits are useful?"], memes.lightSwitch),
  check("q-switch", "Clip 4"),
  check("q-habits", "Clip 4"),
  watch(4, "Watch: why don’t some students like active lessons?", "Ends at 11:49 so “least somewhat unpleasant” isn’t cut. Don’t claim difficulty alone improves learning: trying, checking and feedback do. The hard-font passage (8:44–9:17) is deliberately skipped."),
  ask("talk-clip-5", "Clip 5", "Talk about clip 5", ["Do you learn more by listening or by doing tasks? Why?", "Have you ever watched a video, felt you understood, then couldn’t do it?"], memes.bored),
  check("q-effort", "Clip 5"),
  check("q-feeling", "Clip 5"),
  check("q-ribbon", "Final", "Same trick as the warm-up. Before revealing, ask: who checked both clues? Ribbon 220 c + badge 20 c = 240 c; 220 − 20 = 200 c."),
  ask("talk-final", "Final", "Last word", ["What surprised you most today?", "Next time I learn something, I will…"], undefined, "Reflections are ungraded. One sentence each is enough."),
  {
    id: "ending", kind: "big", phase: "Final", title: "Gun is fast. Drew checks.",
    text: "You need both.",
    sub: "Fast answer → check it → explain it → try it on something new.",
    meme: memes.nailedIt,
  },
];

const lesson: Lesson = {
  id: "science-of-thinking", subject: "english",
  icon: "🧠", cover: { art: "mind" },
  kicker: "English · Video lesson",
  title: "The Science of Thinking",
  subtitle: "Why does thinking feel like hard work?",
  summary: "Watch five short clips from Veritasium, talk about fast and slow thinking, habits, practice and effort, and test yourself with quick checks and two tricky price puzzles. Plenty of memes.",
  meta: "B1 (A2 support) · 45–55 min · pairs",
  steps,
  quiz,
  celebration: { ...memes.nailedIt, caption: "Quiz done. First answers checked." },
  theme: { "--accent": "#2557b8" },
  credits: [
    "Memes: G-rated GIFs from GIPHY, saved locally so the lesson works offline. Captions are ours; each GIF links to its GIPHY page.",
    "Quiz questions check what the video says; the two price puzzles are original warm-up and transfer tasks.",
  ],
  sources: [
    {
      label: "Veritasium: The Science of Thinking (2 March 2017, 12:10)",
      url: `https://www.youtube.com/watch?v=${VIDEO}`,
      supports: `Five clips, checked against the English auto-captions: ${clips.map((c) => `${clock(c.start)}–${clock(c.end)} (${c.topic})`).join("; ")}. Preview playback before class.`,
    },
    { label: "Evans & Stanovich (2013): Dual-process theories of higher cognition", url: "https://doi.org/10.1177/1745691612460685", supports: "Teacher context: System 1/System 2 is a model, not two people or brain compartments." },
    { label: "Roediger & Karpicke (2006): Test-enhanced learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", supports: "Why trying questions from memory helps learning." },
    { label: "Deslauriers et al. (2019): Actual learning vs. feeling of learning", url: "https://pubmed.ncbi.nlm.nih.gov/31484770/", supports: "Supports clip 5: active lessons can feel harder but teach more. Published after the video." },
    { label: "Weissgerber et al. (2023/2024): disfluent fonts replication", url: "https://link.springer.com/article/10.1007/s11409-023-09366-7", supports: "Why the video’s hard-to-read-font section is skipped: no reliable general benefit." },
  ],
};
export default lesson;
