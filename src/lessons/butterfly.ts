import { episodeStudio } from "../studio/episodes";
import type { Lesson } from "../lesson";
import type { Quiz } from "../quizzes";
import { quizForm } from "../quizForm";
import { kikorikiTheme } from "./teeth";
import { memes } from "./beauty";

const VIDEO = "8EkiEGc5O0E";
const choice = (q: string, options: [string, string][], answer: number, why: string) => ({ q, options: options.map(([text, img]) => ({ text, img })), answer, why });
const tf = (q: string, answer: boolean, why: string) => ({ q, options: [{ text: "True", img: "👍" }, { text: "False", img: "👎" }], answer: answer ? 0 : 1, why });

// Every assessed fact is said in the English captions of the linked upload; the wiki only confirms who says it.
const quiz: Quiz = {
  id: "kikoriki-the-butterfly", icon: "🦋", cover: { art: "screen", prop: "butterfly" }, kicker: "ENGLISH · KIKORIKI", title: "The Butterfly · KikoRiki", subtitle: "Who are you really?",
  intro: "Watch Dokko, Barry, Olga and Wally. Follow the story, learn six new words and talk about being yourself.",
  sections: [
    { type: "discuss", title: "Warm-up. If I were an animal…", questions: ["If you could be any animal, what would you be? Why?", "What do butterflies look like? What do they eat?", "When you play, do you like pretending to be someone else?"], prompt: "I would be a… because… / Butterflies have… / I like pretending to be…" },
    { type: "video", title: "Watch: The Butterfly", youtube: VIDEO, prompt: "Watch Dokko and his friends. Notice what Dokko believes, what he does, and how his friends react." },
    { type: "choice", title: "Exercise 1. Follow the story.", questions: [
      choice("Where does Dokko hear the idea that we all lived a past life?", [["On the radio", "📻"], ["In a book", "📖"], ["At school", "🏫"]], 0, "He heard a late-night radio programme."),
      choice("What does Dokko believe he was in his past life?", [["A tiger", "🐯"], ["A bird", "🐦"], ["A butterfly", "🦋"]], 2, "He wrote to the radio host, and she said he was a butterfly."),
      choice("What does Dokko wear on his back?", [["A big bag", "🎒"], ["Wings", "🪽"], ["A kite", "🪁"]], 1, "He is worried about the coloured scales on his wings."),
      choice("What has Barry been spraying on the plants?", [["Water", "💧"], ["Pesticide (bug spray)", "🧴"], ["Paint", "🎨"]], 1, "Dokko says the pesticide makes it hard for him to breathe."),
      choice("Why can’t Dokko go into his house in the evening?", [["It’s “a house for elks”, not butterflies", "🔒"], ["He has lost his key", "🔑"], ["It is full of bees", "🐝"]], 0, "They say butterflies make their homes in trees."),
      choice("What do the friends say butterflies eat?", [["Waffles and pies", "🧇"], ["Carrots", "🥕"], ["A tiny drop of nectar", "🌸"]], 2, "Butterflies only want a tiny drop of nectar; the friends eat waffles, pies and cake."),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("Dokko says he looks like an elk, but in his heart he is a butterfly.", true, "“I might look like an elk, but in my heart of hearts I am a butterfly.”"),
      tf("Dokko’s friends think his butterfly idea is great.", false, "They tell him to stop fooling around."),
      tf("The friends say butterflies make their homes in trees.", true, "That is why they say Dokko can’t come into the house."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["🦋 An insect with large, colourful wings", "🦌 A very large deer with big antlers", "🪽 The parts of an insect or bird’s body used for flying", "🌸 A sweet liquid inside flowers", "⏳ A life someone may have lived before this one", "🎭 Act as if something is true when it isn’t"], items: [
      { expr: "wings", answer: 2 }, { expr: "past life", answer: 4 }, { expr: "elk", answer: 1 }, { expr: "pretend", answer: 5 }, { expr: "nectar", answer: 3 }, { expr: "butterfly", answer: 0 },
    ] },
    { type: "discuss", title: "Talk together. Who decides who you are?", questions: ["Dokko says his friends think it is for them to decide who he should be. Is he right?", "Were the friends kind or unkind when they locked the door? Why?", "Why do you think Dokko stops being a butterfly at the end?"], prompt: "I think… because… / They were… because… / Maybe he… Opinions are not scored." },
    { type: "discuss", title: "Creative challenge. My past life", questions: ["Imagine you were an animal in a past life. Which animal were you?", "Describe one day in three sentences."], prompt: "In my past life I was a… / Every day I… / I lived in… / I ate… There is no single correct answer." },
    { type: "discuss", title: "Exit ticket. Being yourself", questions: ["Use one new word in a sentence.", "Say one thing that happened in the story.", "Complete: A good friend…"], prompt: "First… / Then… / A good friend…" },
  ],
};

const evidence = [
  "0:40–0:49: Dokko heard a late-night radio programme saying we have all lived a past life.",
  "0:51–1:00: he sent a letter; the host says that in his past life he was a butterfly.",
  "3:21–3:34: Dokko wears wings and warns his friends not to brush the coloured scales off them (wings visible on screen).",
  "3:36–3:41: “What have you been spraying here?” “Pesticide.” Dokko says it makes breathing difficult. Barry is the sprayer in the episode guide.",
  "5:02–5:07: “This is a house for elks… butterflies make their homes in trees.”",
  "5:13–5:18: butterflies only want a tiny drop of nectar; the friends like waffles, pies and cake.",
  "4:22–4:29: “I might look like an elk, but in my heart of hearts I am a butterfly.”",
  "4:04–4:08 and 4:36: “Time to stop all your fooling around.” “Looks like he’s completely lost his mind.”",
  "5:02–5:07: the friends say butterflies make their homes in trees.",
  "Teacher-authored vocabulary practice. Meanings are not quotations from the episode.",
];

/** Same quiz adapter, scoring, presentation and printable tools as The Bench. */
export function createButterflyLesson(adapt: (quiz: Quiz) => Lesson): Lesson {
  const lesson = adapt(quiz);
  lesson.meta = "A2–B1 · 25–35 min · 15 worksheet points / 10 team rounds";
  lesson.related = [{ id: "kikoriki-krashs-new-teeth", label: "Next episode: Krash’s New Teeth" }, { id: "kikoriki-the-bench", label: "Other episode: The Bench" }, { id: "kikoriki", label: "Meet the KikoRiki characters" }];
  lesson.theme = kikorikiTheme;
  lesson.form = quizForm(quiz, { title: "The Butterfly · KikoRiki quiz", reflection: "Should friends decide who we are? Why or why not?" });
  lesson.sources = [
    { label: "KikoRiki: The Butterfly · episode and English captions", url: `https://www.youtube.com/watch?v=${VIDEO}`, supports: "Primary viewing source (official KikoRiki channel, 6:30). English automatic captions retrieved 20 November 2026; every assessed fact is in these captions, with approximate ranges in the key. Captions do not name speakers. Paraphrased questions, not a copied script. Preview playback before teaching." },
    { label: "The Butterfly: episode guide (KikoRiki Wiki)", url: "https://kikoriki.fandom.com/wiki/The_Butterfly", supports: "Plot cross-check and speaker identity: Barry sprays the plants; Olga, Wally and Barry talk to Dokko; the locked door. Its ending details (tiger dream, pies) are not assessed. Community summary, not exact dialogue." },
  ];
  lesson.celebration = { ...memes.party, caption: "When the whole team remembers what butterflies eat." };
  lesson.steps[0].meme = { ...memes.mirror, caption: "Dokko’s friends when he “flies” past again." };
  lesson.steps[0].notes = "Warm-up 3 min; episode about 6.5 min; questions and vocabulary 10–12 min; discussion and creative challenge 7–10 min; exit 2 min. Student worksheet: 15 individual points. Team quiz: 10 rounds, with all six matching pairs worth one team point. Grammar focus for the creative task: past simple (I was / I lived / I ate). Keep the discussion about friendship and respect; avoid personal questions about identity unless students volunteer.";
  lesson.quiz.forEach((q, i) => { q.note = evidence[i]; });
  for (const s of lesson.steps) {
    if (s.kind === "video") s.notes = "Watch the linked complete episode. English auto-caption evidence is in the key, with approximate timestamps. Pause after the radio story (about 1:00) and ask students to predict what Dokko will do.";
    if (s.kind === "question") s.notes = s.question.note + " Let students answer before revealing. Vocabulary meanings are teacher-authored practice.";
    if (s.kind === "discuss") s.notes = "Allow pair talk before sharing. Support answers with a reason or story detail. Opinions and creative writing are not automatically graded.";
    if (s.kind === "discuss" && s.title.startsWith("Creative challenge")) s.meme = { ...memes.vocab, caption: "Me wondering what I was in my past life." };
    if (s.kind === "discuss" && s.title.startsWith("Exit ticket")) { s.write = true; s.meme = lesson.celebration; }
  }
  lesson.studio = episodeStudio(lesson, "butterfly");
  return lesson;
}
