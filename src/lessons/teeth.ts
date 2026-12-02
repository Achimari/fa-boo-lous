import type { Lesson } from "../lesson";
import type { Quiz } from "../quizzes";
import { quizForm } from "../quizForm";
import { memes } from "./beauty";
import { giphy } from "./giphy";

/** KikoRiki series colour (also used by The Bench and The Butterfly). */
export const kikorikiTheme = { "--accent": "#0b7285" };

const VIDEO = "3lRRrsLjeQA";
const choice = (q: string, options: [string, string][], answer: number, why: string) => ({ q, options: options.map(([text, img]) => ({ text, img })), answer, why });
const tf = (q: string, answer: boolean, why: string) => ({ q, options: [{ text: "True", img: "👍" }, { text: "False", img: "👎" }], answer: answer ? 0 : 1, why });

// Every assessed fact is in the English captions of the linked upload; the episode guide only confirms who says it.
const quiz: Quiz = {
  id: "kikoriki-krashs-new-teeth", icon: "🦷", cover: { art: "screen", prop: "tooth" }, kicker: "ENGLISH · KIKORIKI", title: "Krash’s New Teeth · KikoRiki", subtitle: "A loose tooth and a big fear",
  intro: "Watch Krash, Chiko, Pin and Olga. Follow the story, learn six new words and talk about being brave at the dentist.",
  sections: [
    { type: "discuss", title: "Warm-up. Teeth talk", questions: ["Have you ever had a loose tooth? What happened?", "How do you feel about going to the dentist?", "What do you do to keep your teeth healthy?"], prompt: "When I was little, my tooth… / I feel… at the dentist. / I brush my teeth… times a day." },
    { type: "video", title: "Watch: Krash’s New Teeth", youtube: VIDEO, prompt: "Watch Krash and his friends. Notice Krash’s problem, his friends’ strange ideas, and who finally helps him." },
    { type: "choice", title: "Exercise 1. Follow the story.", questions: [
      choice("What does Krash want to eat when his tooth becomes loose?", [["A new crop of carrots", "🥕"], ["A birthday cake", "🎂"], ["Some apples", "🍎"]], 0, "He was getting ready to taste a new crop of carrots."),
      choice("Who do Krash’s friends say can fix teeth?", [["Chiko", "🦔"], ["Olga", "🦉"], ["Wally", "🐏"]], 1, "They tell him to visit Olga, but Krash says no."),
      choice("What is Krash’s idea to keep his tooth in?", [["Eat only soup", "🥣"], ["Turn him upside down", "🙃"], ["Tie it with string", "🧵"]], 1, "He thinks the tooth will fall back in and grow back."),
      choice("What does Pin want to use to put the tooth back?", [["Super glue", "🧴"], ["A plaster", "🩹"], ["Chewing gum", "🍬"]], 0, "“The tooth can be glued. I have super glue.”"),
      choice("Why does Krash say no to the glue?", [["It smells bad", "👃"], ["It is too expensive", "💰"], ["He couldn’t eat carrots for a while", "🥕"]], 2, "After the glue, munching on carrots is a bad idea."),
      choice("What does Olga say about Krash’s teeth?", [["They are completely healthy", "✅"], ["They all need to come out", "😱"], ["They are made of wood", "🪵"]], 0, "“Congratulations. Your teeth are completely healthy.”"),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("Krash puts on false teeth, and at first he quite likes them.", true, "At first, Krash kind of liked his new teeth."),
      tf("Krash goes to Olga straight away.", false, "He tries other ideas first. Later he finds the courage to go."),
      tf("Krash lost a baby tooth, and a new tooth is coming in.", true, "Olga says a molar is coming in; that’s why his gum hurts."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["🦷 A doctor who looks after teeth", "🔩 Not firmly fixed; it can move", "🧴 A sticky substance that joins things together", "💪 Being brave when you feel afraid", "🍏 Strong and well; not ill", "💧 Wash something quickly with water"], items: [
      { expr: "glue", answer: 2 }, { expr: "loose", answer: 1 }, { expr: "healthy", answer: 4 }, { expr: "dentist", answer: 0 }, { expr: "rinse", answer: 5 }, { expr: "courage", answer: 3 },
    ] },
    { type: "discuss", title: "Talk together. Brave enough for the dentist?", questions: ["Why doesn’t Krash want to go to Olga?", "Were his friends’ ideas good ideas? Why or why not?", "What would you say to a friend who is scared of the dentist?"], prompt: "I think he… because… / The glue idea was… / Don’t worry! The dentist… Opinions are not scored." },
    { type: "discuss", title: "Creative challenge. Tips for Krash", questions: ["Give Krash three tips for healthy teeth.", "Make one tip funny and one tip serious."], prompt: "You should… / You shouldn’t… / Don’t forget to… There is no single correct answer." },
    { type: "discuss", title: "Exit ticket. Be brave", questions: ["Use one new word in a sentence.", "Say one thing that happened in the story.", "Complete: When I feel scared, I…"], prompt: "First… / Then… / In the end… / When I feel scared, I…" },
  ],
};

const evidence = [
  "0:27–0:37: the narrator says Krash was getting ready to taste a new crop of carrots when his tooth became loose.",
  "1:13–1:18 and 2:30–2:40: the friends suggest visiting Olga, who can fix teeth; Krash refuses.",
  "1:24–1:36: Krash asks to be turned upside down so the tooth falls back in and grows back.",
  "2:18–2:23: “The tooth can be glued. I have super glue.” The episode guide names Pin as the speaker; the captions spell him “Pete”.",
  "2:18–2:30: “Just don’t eat for a while after… Munching on carrots is a bad idea.” Krash says he can’t do that.",
  "5:41–5:46: Olga: “Congratulations. Your teeth are completely healthy.”",
  "2:46–3:31: Krash puts on the false teeth; the narrator says that at first he kind of liked them.",
  "1:13–1:24 and 4:28–4:43: Krash refuses Olga at first and only later gathers the courage to go.",
  "5:46–5:55: “You lost your baby tooth… and now you have a molar coming in.”",
  "Teacher-authored vocabulary practice. Meanings are not quotations from the episode.",
];

/** Same quiz adapter, scoring, presentation and printable tools as The Bench and The Butterfly. */
export function createTeethLesson(adapt: (quiz: Quiz) => Lesson): Lesson {
  const lesson = adapt(quiz);
  lesson.meta = "A2–B1 · 25–35 min · 15 worksheet points / 10 team rounds";
  lesson.related = [{ id: "kikoriki-the-bench", label: "Other episode: The Bench" }, { id: "kikoriki-the-butterfly", label: "Other episode: The Butterfly" }, { id: "kikoriki", label: "Meet the KikoRiki characters" }];
  lesson.form = quizForm(quiz, { title: "Krash’s New Teeth · KikoRiki quiz", reflection: "What would you say to a friend who is scared of the dentist?" });
  lesson.sources = [
    { label: "KikoRiki: Krash’s New Teeth · episode and English captions", url: `https://www.youtube.com/watch?v=${VIDEO}`, supports: "Primary viewing source (official KikoRiki channel, 6:30). English captions retrieved 27 November 2026; every assessed fact is in these captions, with approximate ranges in the key. Captions spell Krash “Crash” and Pin “Pete”. In the night scene the captions say “Olga” but the episode guide says Rosa, so that scene is not assessed. Preview playback before teaching." },
    { label: "Krash’s New Teeth: episode guide (KikoRiki Wiki)", url: "https://kikoriki.fandom.com/wiki/Krash%27s_New_Teeth", supports: "Plot cross-check and speaker identity: Pin offers the super glue and finds the false teeth. Season 1, Episode 24. Community summary, not exact dialogue." },
  ];
  lesson.celebration = { ...memes.party, caption: "When the whole team remembers what Olga said." };
  lesson.theme = kikorikiTheme;
  lesson.steps[0].meme = giphy("episodes", "tooth-first", "X3hugSgqs8dYIxSkbk", "MyBTFF", "A cartoon tooth wobbles. Text: First lost tooth!", "Krash when his tooth starts to wobble.");
  lesson.steps[0].notes = "Warm-up 3 min; episode about 6.5 min; questions and vocabulary 10–12 min; discussion and creative challenge 7–10 min; exit 2 min. Student worksheet: 15 individual points. Team quiz: 10 rounds, with all six matching pairs worth one team point. Language focus for the creative task: should / shouldn’t. Talk about the dentist gently: some students may be anxious, and nobody has to share personal experiences.";
  lesson.quiz.forEach((q, i) => { q.note = evidence[i]; });
  for (const s of lesson.steps) {
    if (s.kind === "video") s.notes = "Watch the linked complete episode. English caption evidence is in the key, with approximate timestamps. Pause after the glue idea (about 2:30) and ask students to predict what Krash will do.";
    if (s.kind === "question") s.notes = s.question.note + " Let students answer before revealing. Vocabulary meanings are teacher-authored practice.";
    if (s.kind === "discuss") s.notes = "Allow pair talk before sharing. Support answers with a reason or story detail. Opinions and creative writing are not automatically graded.";
    if (s.id === "s3q2") s.meme = giphy("episodes", "tooth-molar", "xUPJPwr7QMTFRMEtb2", "spongebob", "A cartoon X-ray of teeth: a grown-up tooth pushes a baby tooth out of the way.", "The new molar making space.");
    if (s.kind === "discuss" && s.title.startsWith("Talk together")) s.meme = giphy("episodes", "tooth-hero", "gM0md83cl8AVzIHd2K", "TeamDfsp", "A smiling cartoon tooth in a red superhero cape.", "Me at the dentist: brave mode on.");
    if (s.kind === "discuss" && s.title.startsWith("Creative challenge")) s.meme = { ...memes.vocab, caption: "Me thinking of tips for Krash’s teeth." };
    if (s.kind === "discuss" && s.title.startsWith("Exit ticket")) { s.write = true; s.meme = lesson.celebration; }
  }
  return lesson;
}
