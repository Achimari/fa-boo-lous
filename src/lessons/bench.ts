import type { Lesson } from "../lesson";
import type { Quiz } from "../quizzes";
import { quizForm } from "../quizForm";
import { kikorikiTheme } from "./teeth";
import { memes } from "./beauty";

const VIDEO = "LAisXiVwJqM";
const choice = (q: string, options: [string, string][], answer: number, why: string) => ({ q, options: options.map(([text, img]) => ({ text, img })), answer, why });
const tf = (q: string, answer: boolean, why: string) => ({ q, options: [{ text: "True", img: "👍" }, { text: "False", img: "👎" }], answer: answer ? 0 : 1, why });

const quiz: Quiz = {
  id: "kikoriki-the-bench", icon: "🪑", cover: { art: "screen", prop: "bench" }, kicker: "ENGLISH · KIKORIKI", title: "The Bench · KikoRiki", subtitle: "Paint, poetry and friendship",
  intro: "Watch Krash, Chiko and Wally. Follow the story, learn six new words and talk about being a good friend.",
  sections: [
    { type: "discuss", title: "Warm-up. Making something special", questions: ["Have you made something you were proud of?", "Do you find it easy or difficult to wait?", "What can friends make together?"], prompt: "I made… / Waiting is… because… / We can make…" },
    { type: "video", title: "Watch: The Bench", youtube: VIDEO, prompt: "Watch the KikoRiki version with Krash, Chiko and Wally. Notice what Krash makes, what Wally needs and how the friends solve a problem." },
    { type: "choice", title: "Exercise 1. Follow the story.", questions: [
      choice("What does Krash build?", [["A bench", "🪑"], ["A boat", "⛵"], ["A house", "🏠"]], 0, "He builds somewhere to sit."),
      choice("What colour does Krash paint it?", [["Blue", "🔵"], ["Green", "🟢"], ["Pink", "🩷"]], 2, "The narrator describes the bench as pink."),
      choice("Why can’t Krash sit on the bench straight away?", [["It is too small", "📏"], ["The paint is still wet", "🎨"], ["Someone has taken it", "❓"]], 1, "The paint dries slowly, so Krash has to wait."),
      choice("What is Wally trying to write?", [["Poems", "📝"], ["A shopping list", "🛒"], ["A recipe", "🥣"]], 0, "Wally is a poet looking for inspiration."),
      choice("Why does Wally say he cannot get down from the tree?", [["He wants to sleep there", "😴"], ["He is afraid of heights", "😨"], ["He has lost his shoes", "👟"]], 1, "He tells his friends that heights terrify him."),
      choice("What matters more to Krash in his final words?", [["Having more paint", "🪣"], ["Finishing first", "🏁"], ["His friend Wally", "🤝"]], 2, "He can build another bench, but his friend is irreplaceable."),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("Krash offers to paint Chiko’s glasses pink.", true, "Chiko declines the offer."),
      tf("Wally is pleased with the first poems he has written that day.", false, "He dislikes them and paints over the pages."),
      tf("Krash and Chiko help Wally get down.", true, "They work together to help their friend."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["💡 An idea or feeling that helps you create", "💧 Not dry", "🆘 Help someone out of danger", "🪑 A long seat for more than one person", "📝 A piece of creative writing, often with rhythm", "🎨 A coloured substance used to cover a surface"], items: [
      { expr: "bench", answer: 3 }, { expr: "paint", answer: 5 }, { expr: "wet", answer: 1 }, { expr: "poem", answer: 4 }, { expr: "inspiration", answer: 0 }, { expr: "rescue", answer: 2 },
    ] },
    { type: "discuss", title: "Talk together. Friends and treasured things", questions: ["Why do you think the bench matters to Krash?", "How might Krash feel when it breaks?", "What do his final words tell you about friendship?", "What could Wally say to thank his friends?"], prompt: "I think… because… / He might feel… / Thank you for… Opinions and interpretations are not scored." },
    { type: "discuss", title: "Creative challenge. Find your inspiration", questions: ["Choose an ordinary object and describe it in two playful lines.", "Which words or sounds make your lines fun? Share them with a partner."], prompt: "My object is… / It looks like… Rhyming is optional; there is no single correct poem." },
    { type: "discuss", title: "Exit ticket. One good friend", questions: ["Use one new word in a sentence.", "Say one thing that happened in the story.", "Complete: A good friend…"], prompt: "First… / Then… / A good friend…" },
  ],
};

const evidence = [
  "0:24–0:40: the narrator introduces the bench Krash builds.",
  "0:35–0:40: the narrator identifies the paint colour.",
  "0:59–1:15: the friends discuss slow-drying paint and waiting.",
  "1:44–2:12: Wally is introduced as a poet seeking inspiration.",
  "4:15–4:28: Wally explains his fear of heights.",
  "5:43–6:02: the friends’ closing exchange compares Wally’s value with the bench.",
  "1:24–1:37: Krash offers to paint Chiko’s glasses; Chiko declines.",
  "2:54–3:23: Wally covers unwanted writing with paint.",
  "4:28–5:45: the rescue sequence and Wally’s acknowledgement of his friends’ help.",
  "Teacher-authored vocabulary practice. Meanings are not quotations from the episode.",
];

/** Same quiz adapter, scoring, presentation and printable tools as existing lessons. */
export function createBenchLesson(adapt: (quiz: Quiz) => Lesson): Lesson {
  const lesson = adapt(quiz);
  lesson.meta = "A2–B1 · 25–35 min · 15 worksheet points / 10 team rounds";
  lesson.related = [{ id: "kikoriki-the-butterfly", label: "Next episode: The Butterfly" }, { id: "kikoriki", label: "Meet the KikoRiki characters" }];
  lesson.theme = kikorikiTheme;
  lesson.form = quizForm(quiz, { title: "The Bench · KikoRiki quiz", reflection: "What do Krash’s final words tell you about friendship?" });
  lesson.sources = [
    { label: "KikoRiki: The Bench · episode and English captions", url: `https://www.youtube.com/watch?v=${VIDEO}`, supports: "Primary viewing source. English automatic captions retrieved 13 November 2026; teacher notes give approximate ranges from this upload. Auto-captions misspell Krash/Chiko; names follow the channel description. Paraphrased questions, not a copied script. Preview playback before teaching." },
    { label: "The Bench: episode guide", url: "https://kikoriki.fandom.com/wiki/The_Bench", supports: "Secondary plot cross-check: pink bench, slow-drying paint, poetry, tree and rescue. Not the source of exact dialogue." },
    { label: "The Bench: partial community transcript", url: "https://kikoriki.fandom.com/wiki/The_Bench/transcript", supports: "Opening-scene cross-check only; this transcript is incomplete. Older English dubs use different names, so use the linked Krash/Chiko/Wally version." },
  ];
  lesson.celebration = { ...memes.party, caption: "When the whole team helps solve the problem." };
  lesson.steps[0].meme = { ...memes.watching, caption: "Me checking whether the paint is dry. Again." };
  lesson.steps[0].notes = "Warm-up 3 min; episode about 6 min; questions and vocabulary 10–12 min; discussion/poetry 7–10 min; exit 2 min. Student worksheet: 15 individual points. Team quiz: 10 rounds, with all six matching pairs worth one team point. Use the linked modern English dub; do not switch to the Jumpy/Fluff or GoGoRiki version without adapting names.";
  lesson.quiz.forEach((q, i) => { q.note = evidence[i]; });
  for (const s of lesson.steps) {
    if (s.kind === "video") s.notes = "Watch the linked complete episode. English auto-caption evidence is available in the key, with approximate timestamps. Pause for predictions if useful; no exact quotation gap-fill is assessed.";
    if (s.kind === "question") s.notes = s.question.note + " Let students answer before revealing. Vocabulary meanings are teacher-authored practice.";
    if (s.kind === "discuss") s.notes = "Allow pair talk before sharing. Support answers with a reason or story detail. Opinions and creative writing are not automatically graded.";
    if (s.kind === "discuss" && s.title.startsWith("Creative challenge")) s.meme = { ...memes.vocab, caption: "My brain waiting for a brilliant first line." };
    if (s.kind === "discuss" && s.title.startsWith("Exit ticket")) { s.write = true; s.meme = lesson.celebration; }
  }
  return lesson;
}
