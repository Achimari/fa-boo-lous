import type { GapExercise, Lesson, Media, Meme, Question, Step } from "../lesson";

const choice = (id: string, q: string, options: string[], answer: number, why: string): Question => ({ id, type: "choice", q, options: options.map((text) => ({ text })), answer, why, note: "Vocabulary taught in this worksheet; no unverified scene inference." });
const quiz: Question[] = [
  choice("lyrics", "What are lyrics?", ["The words of a song", "Musical instruments", "Stage clothes"], 0, "Lyrics are the words that are sung in a song."),
  choice("distracting", "Something distracting…", ["helps you concentrate.", "takes your attention away.", "makes no sound."], 1, "A distraction takes your attention away from what you are doing."),
  choice("style", "Style is about…", ["how something looks or sounds.", "how old something is.", "how much something weighs."], 0, "Style is a particular way of dressing, looking or performing."),
  choice("wrote", "What is the past simple of “write”?", ["written", "writing", "wrote"], 2, "Write → wrote. Written is the past participle."),
  choice("memorize", "To memorize means…", ["to change something.", "to learn and remember.", "to forget something."], 1, "Memorize (also memorise) means to learn something so you can recall it."),
  choice("fabulous", "Which word means “extremely good or impressive”?", ["distracting", "fabulous", "uniform"], 1, "Fabulous expresses strong approval: extremely good or impressive."),
];

const quickBank: GapExercise = {
  instruction: "Complete the sentences with words from the bank.",
  bank: ["lyrics", "fabulous", "memorize", "distracting", "wrote", "style"],
  items: [
    { text: "I can’t concentrate when people talk loudly. It’s really ______.", answers: ["distracting"] },
    { text: "The concert looks amazing! It will be ______!", answers: ["fabulous"] },
    { text: "I wear whatever I like. I have my own ______.", answers: ["style"] },
    { text: "My friend ______ a song for our band.", answers: ["wrote"] },
    { text: "Before the show, we have to ______ the words.", answers: ["memorize", "memorise"] },
    { text: "We have the music. Now let’s write the ______.", answers: ["lyrics"] },
  ],
};
export const sixSeven: Meme = {
  src: "lessons/rock-band/six-seven-kid.png", alt: "The six-seven meme personality at an outdoor fan meetup.", caption: "When you hear “six questions”… and your brain adds “seven”.",
  credit: "u/GamerMcNoober; cropped by JohnGold6000; classroom caption added", licence: "CC BY 4.0",
  source: 'https://commons.wikimedia.org/wiki/File:Maverick_Trevillian,_also_known_as_the_%2267_Kid%22_on_a_dirt_bike_-_October_2025_(cropped).png',
};

export const sixSevenVideo: Media = { src: "lessons/rock-band/six-seven.webm", alt: "A performer makes the alternating six-seven hand gesture.", credit: "Kpubkalanami", licence: "CC0 1.0", source: "https://commons.wikimedia.org/wiki/File:67_Meme_Performance_(6-7,_6_7).webm" };

const lesson: Lesson = {
  id: "school-rock-band-2", subject: "english", series: { name: "School of Rock", part: 2 }, icon: "🎸", cover: { art: "stage", prop: "guitar" }, kicker: "ENGLISH · MUSIC & TEAMWORK", title: "School Rock Band 2", subtitle: "Finding Their Sound",
  summary: "Six missing words, six quick choices and a few things to talk about. Get every answer right for the meme drop.",
  meta: "A2–B1 · 20–25 min · 2 tasks + conversation", theme: { "--accent": "#2856e8" }, steps: [], quiz, celebration: sixSeven,
  session: {
    exercise: quickBank, videoKey: "faboolous-lesson-v1:school-rock-band-2:video", meme: sixSeven,
    memeVideo: sixSevenVideo,
    talks: [
      { title: "Your band. Your rules.", prompt: "What’s your band called? What kind of music do you play?", starter: "Our band is called… We play…" },
      { title: "A little stage presence.", prompt: "Matching outfits or everyone’s own style? Choose one and tell your partner why.", starter: "I would choose… because…" },
      { title: "Give your band a voice.", prompt: "One person wants loud music. Another wants a quiet song. Can you agree in three spoken lines?", starter: "I have an idea… What about…? Let’s try it." },
    ],
  },
  related: [{ id: "school-of-rock", label: "School of Rock 1 · The Battle of the Bands" }],
  credits: ["Exercises and listening key: teacher-supplied School of Rock – Finding Their Sound worksheet. Correct scene clip not supplied; answers remain worksheet-derived."],
  sources: [
    { label: "Six-seven image · u/GamerMcNoober", url: sixSeven.source!, supports: "CC BY 4.0 photo, cropped by JohnGold6000. Classroom caption added; no endorsement implied. https://creativecommons.org/licenses/by/4.0/" },
    { label: "Six-seven performance · Kpubkalanami", url: "https://commons.wikimedia.org/wiki/File:67_Meme_Performance_(6-7,_6_7).webm", supports: "Unmodified local video, CC0 1.0. Plays muted during the completion celebration; static alternative for reduced motion." },
    { label: "MLG-style completion audio", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API", supports: "Original synthesized airhorn chord and bass impact. No sampled song, speech or copyrighted audio clip. Plays only after a completion/replay click, with a visible mute control." },
  ],
};
lesson.steps = [
  { id: "intro", phase: "Start", kind: "big", title: lesson.title, text: lesson.subtitle, sub: "Two tasks. Twelve answers. A little conversation.", link: { label: "Open the combined lesson", href: "#/lessons/school-rock-band-2" }, notes: "The combined lesson is the default student view. Complete six word-bank gaps and six choices. Conversation prompts are ungraded. The worksheet vocabulary is the source; no unverified scene facts are assessed." },
  { id: "build-your-band", phase: "Talk", kind: "discuss", title: "Your band. Your rules.", prompts: [lesson.session!.talks[0].prompt], starters: [lesson.session!.talks[0].starter] },
  { id: "scene-video", phase: "Watch", kind: "video", title: "Watch: Finding Their Sound", youtube: "", configKey: lesson.session!.videoKey, prompt: "Watch the band find its sound. The teacher can add the correct scene.", notes: "Optional clip. No correct scene URL has been supplied; the original scene has not been reused. The vocabulary tasks can be completed without video." },
  { id: "listening", phase: "Task 1", kind: "exercise", title: "Find the missing word", exercise: quickBank },
  { id: "band-style", phase: "Talk", kind: "discuss", title: "A little stage presence.", prompts: [lesson.session!.talks[1].prompt], starters: [lesson.session!.talks[1].starter] },
  ...quiz.map((question): Step => ({ id: question.id, phase: "Task 2", kind: "question", title: "Pick the right answer", question })),
  { id: "exit-ticket", phase: "Talk", kind: "discuss", title: "Give your band a voice.", prompts: [lesson.session!.talks[2].prompt], starters: [lesson.session!.talks[2].starter], write: true },
];
export default lesson;
