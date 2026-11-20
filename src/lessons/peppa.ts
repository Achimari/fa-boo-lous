import type { Lesson, Meme, Source } from "../lesson";
import type { Quiz } from "../quizzes";
import { quizForm } from "../quizForm";
import { memes } from "./beauty";

// Original questions paraphrased from episode content, not copied dialogue.
// English automatic captions for both teacher-supplied uploads were retrieved and checked on 13 November 2026.
const choice = (q: string, options: [string, string][], answer: number, why: string) => ({
  q, options: options.map(([text, img]) => ({ text, img })), answer, why,
});
const tf = (q: string, answer: boolean, why: string) => ({ q, options: [{ text: "True", img: "👍" }, { text: "False", img: "👎" }], answer: answer ? 0 : 1, why });

const whistling: Quiz = {
  id: "peppa-whistling", icon: "🎵", kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Whistling", subtitle: "Keep trying!",
  intro: "Watch Whistling, then answer. Practise can / can’t and talk about learning something new.",
  sections: [
    { type: "discuss", title: "Warm-up. What can you do?", questions: ["Can you whistle?", "What can you do well?", "What would you like to learn?"], prompt: "I can… / I can’t… yet. / I want to learn… You can answer without demonstrating." },
    { type: "video", title: "Watch: Whistling", youtube: "unYgayV27N4", prompt: "Watch Whistling. Notice who can whistle and how Peppa learns." },
    { type: "choice", title: "Exercise 1. Choose the answer.", questions: [
      choice("What does Peppa want to learn?", [["To whistle", "🎵"], ["To swim", "🏊"], ["To paint", "🎨"]], 0, "Peppa tries to make a whistling sound."),
      choice("Who first shows Peppa how to whistle?", [["Suzy Sheep", "🐑"], ["Daddy Pig", "👨"], ["Madame Gazelle", "👩‍🏫"]], 1, "Daddy demonstrates at the beginning."),
      choice("What is Mummy Pig making?", [["Soup", "🥣"], ["Pizza", "🍕"], ["Cookies", "🍪"]], 2, "Mummy is baking cookies in the kitchen."),
      choice("Which friend does Peppa phone?", [["Suzy Sheep", "🐑"], ["Danny Dog", "🐶"], ["Rebecca Rabbit", "🐰"]], 0, "Peppa calls Suzy to talk about whistling."),
      choice("What does Peppa do after Suzy whistles on the phone?", [["She sings", "🎤"], ["She hangs up", "📞"], ["She dances", "💃"]], 1, "Peppa ends the call when Suzy whistles."),
      choice("When does Peppa finally whistle?", [["While riding a bike", "🚲"], ["While painting", "🖌️"], ["While blowing on a hot cookie", "🍪"]], 2, "Blowing to cool the cookie produces her first whistle."),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("Only the grown-ups can whistle.", false, "George and Suzy can whistle too."),
      tf("Daddy tells Peppa that she needs practice.", true, "He encourages her to keep learning."),
      tf("Peppa still cannot whistle at the end.", false, "She succeeds before the story ends."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["📞 A device for calling someone", "👄 The edges of your mouth", "🔁 Do something again to improve", "🎶 Make a musical sound with your mouth", "🎼 A melody", "💨 Send air out of your mouth"], items: [
      { expr: "whistle", answer: 3 }, { expr: "practise", answer: 2 }, { expr: "blow", answer: 5 }, { expr: "lips", answer: 1 }, { expr: "tune", answer: 4 }, { expr: "telephone", answer: 0 },
    ] },
    { type: "discuss", title: "Talk together. Be a kind friend.", questions: ["How do you think Peppa feels when Suzy whistles? Why?", "What could Peppa say instead of hanging up?", "What helps you when something is difficult?"], prompt: "I think she feels… / She could say… / A kind friend says… These are opinions, not scored answers." },
    { type: "discuss", title: "Exit ticket. I can…", questions: ["Say one thing you can do.", "Say one thing you can’t do yet.", "Say something encouraging to a friend."], prompt: "I can… / I can’t… yet. / Keep trying!" },
  ],
};

const potato: Quiz = {
  id: "peppa-potato-city", icon: "🥔", kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Potato City", subtitle: "A day at the theme park",
  intro: "Watch Potato City, then answer. Learn words for a day out and talk about what you like.",
  sections: [
    { type: "discuss", title: "Warm-up. Plan a day out.", questions: ["Do you like theme parks?", "Which ride would you choose?", "What vegetables can you name?"], prompt: "I like… / I would choose… / I know carrots, …" },
    { type: "video", title: "Watch: Potato City", youtube: "glWtqpaRFkQ", prompt: "Watch Potato City. Notice the first stop, the tickets and the rocket ride." },
    { type: "choice", title: "Exercise 1. Choose the answer.", questions: [
      choice("What is Potato City?", [["A school", "🏫"], ["A theme park", "🎡"], ["A hospital", "🏥"]], 1, "The family visits a vegetable-themed park."),
      choice("Where does the family stop by mistake first?", [["A potato field", "🌱"], ["A beach", "🏖️"], ["An airport", "✈️"]], 0, "Daddy mistakes the farmer’s field for their destination."),
      choice("Who sells the family their tickets?", [["Mr. Potato", "🥔"], ["Grandpa Pig", "👴"], ["Miss Rabbit", "🐰"]], 2, "Miss Rabbit works at the entrance."),
      choice("Which ride do Peppa and her friends go on?", [["A pirate ship", "🏴‍☠️"], ["The Potato Rocket", "🚀"], ["A train", "🚂"]], 1, "They ride the Potato Rocket."),
      choice("Why does Daddy Pig get on the rocket at first?", [["George needs a grown-up with him", "👨‍👦"], ["He is driving it", "🚗"], ["He wants a nap", "😴"]], 0, "George is too small to ride alone."),
      choice("What does George do before the rocket starts?", [["He buys a balloon", "🎈"], ["He falls asleep", "💤"], ["He changes his mind and gets off", "👋"]], 2, "George goes back to Mummy; Daddy stays on."),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("Daddy Pig likes being high up.", false, "He is uncomfortable with heights."),
      tf("Peppa meets her friends at Potato City.", true, "Her friends visit the park too."),
      tf("The dinosaurs in the dinosaur garden are real.", false, "They are models, not living dinosaurs."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["🥕 A plant or plant part eaten as food", "🚀 A vehicle that can travel into space", "🎟️ Something that lets you enter", "🎢 An attraction you travel on for fun", "🌱 Land where a farmer grows crops", "👨‍👩‍👧‍👦 A large group of people"], items: [
      { expr: "ticket", answer: 2 }, { expr: "vegetable", answer: 0 }, { expr: "field", answer: 4 }, { expr: "rocket", answer: 1 }, { expr: "crowd", answer: 5 }, { expr: "ride", answer: 3 },
    ] },
    { type: "discuss", title: "Talk together. Your perfect theme park.", questions: ["Would you like to visit Potato City? Why?", "Which ride would you choose?", "What could you say if you didn’t want to go on a ride?", "What would you put in your own theme park?"], prompt: "I would like… / My favourite ride is… / No, thank you. / My park has… These are opinions, not scored answers." },
    { type: "discuss", title: "Exit ticket. My day out.", questions: ["Name one thing you remember from the episode.", "Use one new word in a sentence.", "Say what you would like to do at a theme park."], prompt: "I remember… / I would like to…" },
  ],
};

const sources: Record<string, Source[]> = {
  [whistling.id]: [
    { label: "Whistling: teacher-supplied episode video", url: "https://www.youtube.com/watch?v=unYgayV27N4", supports: "Teacher-supplied viewing link. English automatic captions retrieved and checked against the factual quiz on 13 November 2026; approximate evidence ranges appear in the teacher key. Secondary transcripts cross-check actions such as ending the phone call. Auto-captions can misspell names; no verbatim listening gaps are assessed." },
    { label: "Whistling: episode transcript (Peppa Pig Wiki)", url: "https://peppapig.fandom.com/wiki/Whistling/Transcript", supports: "Comprehension answers, checked against the independent transcript below. Community transcription; not official captions." },
    { label: "Whistling: independent transcript (Forever Dreaming)", url: "https://transcripts.foreverdreaming.org/viewtopic.php?t=132643", supports: "Whistling segment only: Daddy’s demonstration, cookies, Suzy’s phone call and Peppa’s success. This page also contains other episodes." },
    { label: "Whistling: episode guide", url: "https://peppapig.fandom.com/wiki/Whistling", supports: "Episode identity, plot cross-check and UK Series 3 listing. Platforms group episodes differently." },
  ],
  [potato.id]: [
    { label: "Potato City: teacher-supplied episode video", url: "https://www.youtube.com/watch?v=glWtqpaRFkQ", supports: "Teacher-supplied viewing link. English automatic captions retrieved and checked against the factual quiz on 13 November 2026; approximate evidence ranges appear in the teacher key. Secondary transcripts cross-check actions such as ending the phone call. Auto-captions can misspell names; no verbatim listening gaps are assessed." },
    { label: "Potato City: independent transcript (Forever Dreaming)", url: "https://transcripts.foreverdreaming.org/viewtopic.php?t=132650", supports: "Potato City segment only: arrival, tickets, ride, George getting off and the model dinosaurs. This page also contains other episodes." },
    { label: "Potato City: subtitle archive", url: "https://subsaga.com/bbc/childrens/peppa/dinas-y-tatws.html", supports: "Cross-check of the story sequence. Welsh broadcast with English subtitles; its timestamps are not asserted to match the linked YouTube upload." },
    { label: "Potato City: episode guide", url: "https://peppapig.fandom.com/wiki/Potato_City_(episode)", supports: "Episode identity and plot cross-check. Common UK listing is Series 4 Episode 1; the teacher requested it alongside Series 3 material." },
  ],
};

const evidence: Record<string, string[]> = {
  [whistling.id]: [
    "0:34–0:46: Daddy introduces whistling and invites Peppa to try.",
    "0:34–0:59: Daddy demonstrates how to make the sound.",
    "1:31–1:36: the narrator identifies what Mummy is making.",
    "2:57–3:15: Peppa asks to call Suzy, and the call begins.",
    "3:35–3:49: Suzy tries whistling, then asks whether Peppa is still there. The phone hang-up is also cross-checked against the episode transcript.",
    "4:23–4:47: Peppa blows on a hot cookie, and the family recognises her whistle.",
    "2:13–2:42 and 3:35–3:49: George and Suzy demonstrate whistling.",
    "1:07–1:26: Daddy explains that learning needs practice and time.",
    "4:32–4:47: the narrator confirms Peppa has learned to whistle.",
    "Teacher-authored vocabulary practice; meanings are not dialogue quotations.",
  ],
  [potato.id]: [
    "0:25–0:34: Mummy explains what Potato City is.",
    "0:43–1:05: the first stop is a farmer’s field, and the family is redirected.",
    "1:15–1:25: Mummy buys tickets from Miss Rabbit.",
    "2:02–2:12: the narrator names the ride the friends choose.",
    "2:17–2:26: Daddy agrees to accompany George because he is too small to go alone.",
    "2:31–2:40: George changes his mind and returns to Mummy.",
    "2:10–2:17: the narrator explains Daddy’s discomfort with heights.",
    "1:27–1:36: Peppa meets her friends in the park.",
    "3:30–3:41: Mr. Potato explains that the dinosaurs are not real.",
    "Teacher-authored vocabulary practice; meanings are not dialogue quotations.",
  ],
};

/** Reuse the existing quiz adapter and enrich only this pair’s lesson data. */
export function createPeppaLessons(adapt: (quiz: Quiz) => Lesson): Lesson[] {
  return [whistling, potato].map((quiz) => {
    const lesson = adapt(quiz);
    lesson.meta = "A1–A2 · 20–25 min · 15 worksheet points / 10 team rounds";
    lesson.sources = sources[quiz.id];
    lesson.form = quizForm(quiz, { title: `${quiz.title.replace("Peppa Pig: ", "")} quiz`, reflection: quiz.id === whistling.id ? "What could you say to a friend who finds something difficult?" : "Which theme park ride would you choose? Why?" });
    lesson.related = [{ id: quiz.id === whistling.id ? potato.id : whistling.id, label: quiz.id === whistling.id ? "Next episode: Potato City" : "Other episode: Whistling" }, { id: "miss-rabbits-taxi", label: "More Peppa: Miss Rabbit’s Taxi" }];
    lesson.celebration = { ...memes.party, caption: "When your team remembers the tiny detail everyone missed." };
    const reaction: Meme = quiz.id === whistling.id ? { ...memes.vocab, caption: "Me learning a new skill: not yet… not yet… YES!" } : { ...memes.confident, caption: "Me confidently arriving at the wrong place." };
    lesson.steps[0].meme = reaction;
    lesson.steps[0].notes = "Warm up, watch only the named story, then try the questions. Each worksheet has 15 points: 6 choices + 3 true/false + 6 vocabulary pairs. Team quiz has 10 rounds: 1 point per choice or true/false, and 1 point for all six matching pairs. Opinions are ungraded. Answer keys were checked against the English automatic captions of the corrected teacher-supplied videos and cross-checked with secondary transcripts. Approximate timestamp ranges appear in the teacher key. Names follow the characters rather than caption spelling errors.";
    for (const s of lesson.steps) {
      if (s.kind === "question") s.notes = "Let students answer before revealing. Accept only the factual answer for this question. Discuss why the alternatives do not fit.";
      if (s.kind === "discuss") { s.notes = "Pair talk: give thinking time, then invite a short answer with the sentence starter. Opinions are not graded."; s.write = s.title.startsWith("Exit ticket"); }
      if (s.kind === "video") s.notes = "Play the corrected teacher-supplied episode. Its English automatic captions were checked against the quiz; see the teacher key for approximate evidence ranges. Allow time for thinking before showing answers.";
    }
    const exit = lesson.steps.at(-1)!;
    exit.meme = lesson.celebration;
    if (quiz.id === potato.id) lesson.steps[0].notes += " Season note: despite the supplied Season 3 label, Potato City is commonly listed as UK Series 4 Episode 1; avoid assessing season numbers.";
    lesson.quiz.forEach((q, i) => { q.note = evidence[quiz.id][i]; });
    return lesson;
  });
}
