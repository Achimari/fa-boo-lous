import type { Form, Lesson, Meme, Question, Step } from "../lesson";
import { giphy } from "./giphy";
import { mathMemes } from "../multiplication/memes";

/**
 * Luck, Effort & the Success Myth: a video discussion lesson built around one classroom simulation.
 * Six short clips of Veritasium (video ID 3LopI4YeC4I, 28 August 2020), each followed by a learner task.
 * The Selection Lab model is an invented classroom illustration (see src/luck.ts), not NASA's scoring.
 */
export const VIDEO = "3LopI4YeC4I";
// Local copy of lesson.ts `clock`: importing values from lesson.ts here would be circular.
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;

/** Editorial cuts checked against the English auto-captions on 28 November 2026. Clip 3 ends at 5:09 (not 5:08) so “catch a break” is not cut. */
export const clips = [
  { start: 9, end: 78, topic: "Who did the work?" },
  { start: 78, end: 146, topic: "A tiny head start" },
  { start: 175, end: 309, topic: "Skill, luck and a toy selection model" },
  { start: 444, end: 495, topic: "Only hearing from winners" },
  { start: 570, end: 589, topic: "A thank-you for a lucky break" },
  { start: 608, end: 658, topic: "The paradox" },
] as const;

const g = (file: string, id: string, user: string, alt: string, caption: string) => giphy("luck", file, id, user, alt, caption);
export const memes = {
  lucky: g("lucky", "yaYV8i5n1OjZe", "ben-l", "Napoleon Dynamite says one word, “Lucky.”, with a flat face.", "Lucky… or did they work for it? Today: probably both."),
  groupProject: g("i-did", "yDcE7KU8ZIaBVm0im5", "brittanybroski", "A woman in a flower crown proudly says “I did.”", "When everyone did 60% of the group project."),
  bias: g("all-about-me", "DFKT0TolbqpWv7lxZ6", "PBSSoCal", "A woman points at herself and says “It’s all about me!”", "BIAS: my brain’s documentary, starring me."),
  rearranged: { ...mathMemes.product, caption: "Five percent just rearranged the leaderboard." },
  missing: g("where-everybody", "Quzzsh5jKnJQI", "superdeluxe", "A man in a suit at an empty office desk. Text: “Where did everybody go?”", "Winner stories: the missing rows are doing a lot of work."),
  assist: g("each-others-backs", "QdX7XIkBjw6zk63rZZ", "TheBearFX", "A chef in a kitchen says “We have each other’s backs.”", "Plot twist: acknowledging help did not delete my effort."),
  weather: g("rain-plans", "hTAXL8ZLaE101i61mN", "foilarmsandhog", "A man dressed as a rain cloud shouts “What did you expect?!”", "I controlled the preparation. The weather had other plans."),
  levelUp: g("level-up", "mB0DmKFQdvFUMhpV1H", "Opportuni", "A pixel-art green mushroom under the words “Level up”.", "Better opportunities unlocked. Guaranteed outcomes still unavailable."),
  teamwork: g("teamwork", "dSetNZo2AJfptAk9hp", "abi-bock", "Office workers jump for a group high five. Text: “Teamwork”.", "Effort + help + a little luck. Thanks, team."),
};

/** One captioned GIF per target word: shown on the Words slide and by Voice memes (said or tapped). */
export const wordMemes: Record<string, Meme> = {
  luck: g("dice", "3ohjUMQWKmu9GbjP4A", "heyarnold", "Two cartoon dice roll across a green table (Hey Arnold!).", "LUCK: the random number generator has entered the chat."),
  effort: g("cat-working", "pOKrXLf9N5g76", "", "A black-and-white cat taps away at a laptop keyboard.", "EFFORT: practice is still required."),
  opportunity: g("come-in", "9ombSPmG6i3AryZ4lI", "jennrobbins", "A woman opens a front door and waves someone in. Text: “Come on in…”", "OPPORTUNITY: same effort, a different door opens."),
  advantage: g("head-start", "3oKHWgwdJKTpRFHtpC", "spongebob", "A SpongeBob character by a microwave. Text: “Without a 10-second head start!”", "ADVANTAGE: a tiny head start, several upgrades later."),
  bias: memes.bias,
  outcome: g("results", "2MGiqFczMpJGFFS6gw", "LegendSeeds", "Bold letters in a dotted circle: “Results are in”.", "OUTCOME: the result arrived. Now check how it happened."),
  perseverance: g("try-again", "xUNd9SyTTuCQrWj7y0", "nickrewind", "Rugrats babies with a toy phone. Text: “Let’s try again.”", "PERSEVERANCE: attempt 7, using the useful feedback."),
  grateful: g("thank-you", "PNwuDV9ut4h55AshNB", "cbc", "David from Schitt’s Creek smiles and says “Thank you so much.”", "GRATEFUL: I did it. Also: thanks, team."),
};

export const words = [
  { word: "luck", meaning: "events or circumstances outside a person’s control that affect an outcome", example: "Rain on match day was bad luck." },
  { word: "effort", meaning: "work or energy put into something", example: "She put real effort into every training session." },
  { word: "opportunity", meaning: "a chance or situation that makes doing something possible", example: "The open study room gave us an opportunity to practise." },
  { word: "advantage", meaning: "something that makes a situation easier or improves a position", example: "Being a few months older was an advantage in the under-10 team." },
  { word: "bias", meaning: "a pattern that can distort judgement", example: "I remember my own work best: that’s a bias." },
  { word: "outcome", meaning: "the result of an event or process", example: "The outcome was a place on the team." },
  { word: "perseverance", meaning: "continuing with useful effort despite difficulties", example: "Perseverance: try again, using the feedback." },
  { word: "grateful", meaning: "feeling appreciation for help or benefits", example: "I’m grateful to my coach for the extra practice." },
].map((w) => ({ ...w, meme: wordMemes[w.word] }));


const choice = (id: string, q: string, options: [string, string, string], answer: number, why: string, note: string): Extract<Question, { type: "choice" }> => ({
  id, type: "choice", q, options: options.map((text) => ({ text })), answer, why, note,
});

/** A short 6-round team quiz on the big ideas (no calculations). One point each. Agreement with the speaker is never scored. */
export const quiz: Question[] = [
  choice("q1", "Why might somebody overestimate their share of group work?", ["Their own actions are easier to remember.", "Every team member intentionally lies.", "Percentages cannot describe contributions."], 0,
    "Our own actions are easier to recall. That can push estimates up without anyone being dishonest.", "Clip 1 (0:09–1:18) and Ross & Sicoly (1979): own contributions were more readily recalled."),
  choice("q2", "How can a small head start grow?", ["A birth month automatically creates talent.", "Earlier selection can bring extra practice and coaching.", "Practice no longer matters."], 1,
    "Opportunities can pile up: selection → more practice and coaching → more skill. A possible mechanism, not destiny.", "Clip 2 (1:18–2:26) and the “head start that grows” chart."),
  choice("q3", "What is the 5% luck weight in the video’s selection model?", ["NASA’s real hiring formula.", "The measured share of every person’s success caused by luck.", "An assumption in a toy model."], 2,
    "The speaker says “let’s assume”. A model shows what follows from its assumptions; it does not measure real causes.", "Clip 3 (3:50–4:10): “we can make a toy model… let’s assume…”."),
  choice("q4", "What is missing from a feed that only shows winners?", ["The fact that winners exist.", "Everyone who tried and didn’t make it, including strong people.", "All useful information, so nothing can ever be learned."], 1,
    "You need the whole group before you generalise.", "Clip 4 (7:24–8:15) and the highlight-feed reveal."),
  choice("q5", "Does thanking someone for help mean your own effort didn’t matter?", ["Yes, every time.", "Only if you won.", "No; both can be true."], 2,
    "You can thank someone and still own your work.", "Clip 5 (9:30–9:49). A personal story, not a study proving that gratitude causes success."),
  choice("q6", "Which summary keeps both main ideas of the lesson?", ["Work on what you can influence, and recognise luck and support.", "Success is guaranteed if you want it enough.", "Outcomes are uncertain, so trying is pointless."], 0,
    "Effort matters, and outcomes are not fully controlled. This is the lesson’s summary, not a quotation or clinical advice.", "Clip 6 (10:08–10:58) and the lesson synthesis."),
];

const ask = (id: string, phase: string, title: string, prompts: string[], starters: string[], o: { meme?: Meme; notes?: string } = {}): Step => ({
  id, kind: "discuss", phase, title, prompts, starters, write: true, ...(o.meme ? { meme: o.meme } : {}), ...(o.notes ? { notes: o.notes } : {}),
});
const watch = (n: number, phase: string, prompt: string, notes: string): Step => {
  const c = clips[n];
  return { id: `clip-${n + 1}`, kind: "video", phase, title: `Clip ${n + 1}: ${c.topic}`, youtube: VIDEO, start: c.start, end: c.end, prompt, notes: `${clock(c.start)}–${clock(c.end)}. ${notes}` };
};
const show = (id: string, phase: string, title: string, which: Extract<Step, { kind: "lab" }>["lab"], notes: string, meme?: Meme): Step => ({ id, kind: "lab", phase, title, lab: which, notes, ...(meme ? { meme } : {}) });

/** One teacher-led route: picture → clip → talk. One idea and at most one or two buttons per slide. */
const steps: Step[] = [
  { id: "intro", kind: "big", phase: "Start", title: "Luck, Effort & the Success Myth", text: "When somebody succeeds, what made it happen?", sub: "6 short clips · pictures · lots of talk", meme: memes.lucky,
    notes: "B1–B2, about 60 min. Every part is: picture → short clip → pair talk. Opinions are never marked. Nobody has to share personal things: fictional examples are fine." },

  show("credit", "Credit", "Who did the group project?", "credit", "Ask: is this possible? Then tap “Add them up”. Fictional numbers.", memes.groupProject),
  watch(0, "Credit", "Why do the numbers add up to more than 100%?", "We remember our own work best. That is not lying."),
  ask("talk-clip-1", "Credit", "Talk", ["Why do we remember our own work best?", "What work in a group is easy to forget?"], ["I think…", "People forget…", "For example…"], { meme: memes.bias }),
  show("iceberg", "Credit", "The success iceberg", "iceberg", "Ask what people usually see. Let students guess, then reveal one card at a time."),
  ask("talk-iceberg", "Credit", "Talk", ["Think of someone you admire (real or invented). What is under their water line?"], ["Under the water there is…", "People don’t see…"]),

  { id: "words", kind: "lab", phase: "Words", title: "Eight words for today", lab: "words", words, notes: "Tap a word to see its meme. Students make one sentence with it." },

  watch(1, "Head start", "Watch: how can a small age difference grow?", "Kids born early in the year can be a bit bigger, get picked, and get more practice. The video’s numbers are an old example, not a rule. Birthdays are not destiny."),
  show("loop", "Head start", "A head start that grows", "loop", "Click “Next season” four times. Then tick “Coach rotates”: the gap stops growing. Invented numbers."),
  ask("talk-loop", "Head start", "Talk", ["Where else can a small head start grow? (school, music, games…)", "How could a coach stop the gap from growing?"], ["A small head start in… can grow because…", "A coach could…"], { meme: wordMemes.advantage }),

  watch(2, "Close race", "Watch: what happens when lots of good people want a few places?", "The 5% luck model is the video’s made-up example, not NASA’s real formula. NASA picked 12 from 18,300+ in 2017; 11 graduated."),
  show("race", "Close race", "Six good candidates, two places", "race", "Ask first: will a tiny bit of luck change the winners? Then tap “Add 5% luck”. A and B win on skill; with luck, B and D win."),
  ask("talk-race", "Close race", "Talk", ["When everyone is very good, why can a little luck decide?", "Think of a close final, audition or tryout. What tiny thing changed it?"], ["When everyone is good…", "A tiny thing like…"], { meme: memes.rearranged }),

  show("feed", "Only winners", "The highlight feed", "feed", "Ask what someone would think from the feed. Then show everyone who tried."),
  watch(3, "Only winners", "Watch: whose story is missing?", "Survivorship bias: we only hear from winners. Keep it about evidence, not about politicians."),
  ask("talk-clip-4", "Only winners", "Talk", ["What might winners wrongly think about people who didn’t win?", "Where do we only see winners’ stories?"], ["Winners might think…", "On social media…"], { meme: memes.missing }),

  watch(4, "Thanks", "Watch: who does he thank, and why?", "A personal story, not proof that saying thanks brings success."),
  ask("talk-assist", "Thanks", "Talk", ["Make a sentence: “I practised…, and … helped me by…”", "Does saying thank you make your own work less important?"], ["I practised…, and … helped me by…", "Saying thanks doesn’t mean…"], { meme: memes.assist, notes: "Invented examples are fine." }),

  watch(5, "The paradox", "Watch: his advice has two parts. Why do they seem to clash?", "Stops before the advert. “Believe you control everything” is a way to stay motivated, not a fact."),
  ask("talk-paradox", "The paradox", "Talk", ["Work as if it all depends on you… but remember it doesn’t. Do you agree?"], ["I agree because…", "I partly agree…", "I disagree because…"], { meme: memes.weather }),
  show("line", "The paradox", "Stand on the line", "line", "Students stand along the room from “disagree” to “agree”. Ask one person from each end: why?"),

  ask("exit", "Your turn", "Exit ticket", ["One thing I can do…", "One thing I can’t fully control…", "One way I could help someone get a chance…"], ["I can…", "I can’t fully control…", "I could help by…"], { meme: memes.levelUp, notes: "Ungraded. Invented answers are fine." }),
  { id: "ending", kind: "big", phase: "Final", title: "Work on what you can influence.", text: "Remember luck and the people who help.", sub: "Then help somebody else catch a break.", meme: memes.teamwork },
];

const form: Form = {
  title: "Luck & Success",
  subtitle: "Student sheet · talk notes and exit ticket",
  mission: "Notice what is hidden and say what you think, with a reason. Nothing here is marked.",
  footer: "Invented examples only · nobody has to share personal information",
  origin: "Print blank copies for the class; typed answers stay on this device.",
  pages: [
    { title: "Credit, iceberg and words", blocks: [
      { layout: "lines", title: "Group project", fields: [{ id: "credit", label: "Why do we remember our own work best?", lines: 2 }] },
      { layout: "drawing", title: "My success iceberg", intro: "Someone you admire. Above the water: what people see. Below: what helped." },
      { layout: "list", title: "Words", items: words.map((w) => `${w.word}: ${w.meaning}`) },
    ] },
    { title: "Head starts, close races and winners", blocks: [
      { layout: "lines", fields: [
        { id: "head-start", label: "Where else can a small head start grow?", lines: 2 },
        { id: "close-race", label: "A close race I know, and the tiny thing that changed it", lines: 2 },
        { id: "feed", label: "From the feed alone, someone might think…", lines: 2 },
        { id: "assist", label: "I practised…, and … helped me by…", lines: 2 },
      ] },
      { layout: "lines", title: "Exit ticket", fields: [
        { id: "exit-action", label: "One thing I can do", lines: 1 },
        { id: "exit-factor", label: "One thing I can’t fully control", lines: 1 },
        { id: "exit-help", label: "One way I could help someone get a chance", lines: 1 },
      ] },
    ] },
  ],
};

const lesson: Lesson = {
  id: "luck-and-success", subject: "english",
  icon: "🎲", cover: { art: "dice" },
  kicker: "English · Video discussion lesson",
  title: "Luck, Effort & the Success Myth",
  subtitle: "Is success luck or hard work?",
  summary: "Six short Veritasium clips, simple pictures to think with and lots of pair talk: why we remember our own work best, how a head start grows, why winners’ stories hide the rest, and what you can influence.",
  meta: "B1–B2 · about 60 min · pairs",
  steps,
  quiz,
  form,
  celebration: { ...memes.teamwork, caption: "Quiz done. Effort, help and a little luck." },
  theme: { "--accent": "#9a5b00" },
  credits: [
    "Memes: G-rated GIFs from GIPHY, saved locally (WebP + a still frame for reduced motion). Captions are ours; each GIF links to its GIPHY page. The “rearranged” meme reuses the Multiplication Heist file.",
    "The pictures (group project bar, iceberg, head-start chart, close race, highlight feed, opinion line) are original code with invented examples.",
  ],
  keyNotes: [
    { title: "How to run it (about 60 min)", items: [
      "Every part is the same: show the picture → play the clip → pairs talk → a few share.",
      "Credit (10 min) · Words (5) · Head start (8) · Close race (8) · Only winners (8) · Thanks (4) · The paradox (10) · Exit ticket (5).",
      "Short on time? Skip the iceberg talk and the opinion line.",
      "Optional: the 6-round team quiz (about 5 min).",
    ] },
    { title: "Numbers on the slides (all invented)", items: [
      "Group project: 60 + 35 + 45 = 140%: more than one whole project.",
      "Head start: the gap grows 2 → 5 → 8 → 11 → 14. With “Coach rotates”, it stays at 2.",
      "Close race: skill only → A and B win. With 5% luck → B and D win; A, the most skilled, misses out.",
      "Highlight feed: 2 of 24 bands appear on the feed.",
    ] },
    { title: "Clips (video ID 3LopI4YeC4I)", items: [
      ...clips.map((c, i) => `Clip ${i + 1}: ${clock(c.start)}–${clock(c.end)}, ${c.topic}.`),
      `Total ${clips.reduce((t, c) => t + c.end - c.start, 0)} s (6:31). Checked against the English captions (28 Nov 2026); clip 3 ends at 5:09 so “catch a break” is not cut. Preview once before class. The advert at the end is never shown.`,
    ] },
    { title: "Be careful", items: [
      "The 5% luck model is the video’s made-up example, not NASA’s formula and not a real measurement.",
      "NASA 2017: 12 chosen from more than 18,300 applicants; 11 later graduated. The video mixes these up.",
      "Hockey birthday numbers are the video’s old example; a 2014 study found a smaller effect. Birthdays are not destiny.",
      "Remembering your own work best is not lying (Ross & Sicoly, 1979).",
      "The thank-you clip is a personal story, not proof.",
    ] },
  ],
  sources: [
    { label: "Veritasium: Why Being Delusional is a Superpower (also titled “Is Success Luck or Hard Work?”), 28 August 2020, about 12:04", url: `https://www.youtube.com/watch?v=${VIDEO}`,
      supports: `Identified by video ID 3LopI4YeC4I. Six clips checked against the English auto-captions on 28 November 2026: ${clips.map((c) => `${clock(c.start)}–${clock(c.end)}`).join(", ")}. Caption-based timing, not a full playback check: preview before class.` },
    { label: "NASA (2017): NASA’s Newest Astronaut Recruits… (release 17-054)", url: "https://www.nasa.gov/news-release/nasas-newest-astronaut-recruits-to-conduct-research-off-the-earth-for-the-earth-and-deep-space-missions/",
      supports: "12 astronaut candidates chosen from more than 18,300 applicants (selection stage). Checked 28 November 2026." },
    { label: "NASA (2020): An Astronaut’s Guide to Applying to Be an Astronaut (Anne McClain)", url: "https://www.nasa.gov/humans-in-space/astronauts/an-astronauts-guide-to-applying-to-be-an-astronaut/",
      supports: "“In 2017, more than 18,300 people applied, and 11 new astronauts just graduated from that class” (graduation stage). Checked 28 November 2026." },
    { label: "Ross & Sicoly (1979): Egocentric biases in availability and attribution. Journal of Personality and Social Psychology 37(3), 322–336", url: "https://web.mit.edu/curhan/www/docs/Articles/biases/37_J_Personality_Social_Psychology_322_%28Ross%29.pdf",
      supports: "Clip 1 concept: one’s own contributions to a joint product were more readily recalled. Checked 28 November 2026." },
    { label: "Parent-Harvey, Desjardins & Harvey (2014): Factors affecting the relative age effect in NHL athletes. Canadian Journal of Surgery 57(3), 157–161", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4035396/",
      supports: "Clip 2 context: a smaller relative-age effect than earlier studies (ratio 1.31); the true effect is uncertain. Checked 28 November 2026." },
  ],
};
export default lesson;
