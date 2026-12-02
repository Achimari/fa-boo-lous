import type { Lesson, Meme } from "../lesson";
import type { Quiz } from "../quizzes";
import { quizForm } from "../quizForm";
import { giphy } from "./giphy";

const choice = (q: string, options: [string, string][], answer: number, why: string) => ({ q, options: options.map(([text, img]) => ({ text, img })), answer, why });
const tf = (q: string, answer: boolean, why: string) => ({ q, options: [{ text: "True", img: "👍" }, { text: "False", img: "👎" }], answer: answer ? 0 : 1, why });
const gif = (file: string, id: string, user: string, alt: string, caption: string) => giphy("christmas", file, id, user, alt, caption);

export const memes = {
  dance: gif("dance", "jlR2mOs4ZHh7KE6Ecw", "OnStar", "A man dressed as Santa dances in front of Christmas lights. Text: Holiday spirit: activated.", "Me when the Christmas lesson starts."),
  letter: gif("letter", "3E2ORcVHto9H8HMi2h", "lifetimetv", "Santa Claus sits in a big chair, smiles and nods happily.", "Santa reading my wish list."),
  caught: gif("caught", "1rjEPbv5qlEX82ocC6", "theowisseh", "A young man holds up a phone and films the viewer with a surprised face.", "Kate with Dad’s old video camera."),
  cookies: gif("cookies", "MuwJJ78y1i58Y", "pusheen", "A cartoon cat ticks a list that says “make cookies for Santa”, crosses out “for Santa” and eats a cookie.", "Mom: “Take the cookies out in 20 minutes.” Me:"),
  santa: gif("santa", "KDH9hJ2mSEUYU", "", "Santa Claus holds the reins of his sleigh and waves.", "When you appear in someone’s old home video."),
  awake: gif("awake", "PpqCEBjdVGURDjcRyI", "thenopecat", "A cartoon cat tries very hard to keep its eyes open. Text: Fighting the snooze.", "Kate and Teddy at 2 a.m., waiting for Santa."),
  sneak: gif("sneak", "2zdn4TYq1EyZB3xdy2", "", "A cat walks across a room hiding behind a raccoon. Text: sneak level 100.", "Kate climbing into Santa’s sleigh."),
  sleigh: gif("sleigh", "cFtDgfYsjfQuQ", "", "Two small dogs in reindeer antlers pull a person dressed as Santa in a little sleigh.", "Santa taking off without checking the back seat."),
  freezing: gif("freezing", "l0ExudAUhVIyBcqyI", "marko", "A cartoon cat stands in falling snow, shivering with wide eyes.", "Kate and Teddy, high up in the sky in their pyjamas."),
};

// Every assessed fact is in the film’s English subtitles; times are from the Netflix release (± a few seconds).
const quiz: Quiz = {
  id: "christmas-chronicles", icon: "🎅", cover: { art: "night" }, kicker: "ENGLISH · MOVIE", title: "The Christmas Chronicles", subtitle: "First 20 minutes: a plan to catch Santa",
  intro: "Talk about Christmas, then watch the first 20 minutes of the film in three parts. Pause after each part, answer the questions with your partner and guess what happens next.",
  sections: [
    { type: "discuss", title: "Before watching. Christmas talk", questions: [
      "How do you usually celebrate Christmas? Are there any special Christmas traditions in your country? Does your family follow any of them?",
      "Have you ever written a letter to Santa Claus? If so, what did you ask for? If you could ask Santa for one thing this year, what would it be?",
      "In the past, people used to write letters to communicate over long distances. How do you think people could contact Santa and ask for presents nowadays? What would be the easiest way?",
      "In your opinion, what is the true meaning of Christmas? Why is it important to people?",
    ], prompt: "In my family, we usually… / I asked for… / I think the easiest way is… / For me, Christmas means…" },
    { type: "choice", title: "Part 1. Kate’s letter and Teddy’s secret (0:00–8:15)", questions: [
      choice("What does Kate ask Santa for?", [["A red skateboard with a skeleton on it", "🛹"], ["A new bike", "🚲"], ["A puppy", "🐶"]], 0, "“Just a Bones Brigade skateboard… the red one with the skeleton on it.”"),
      choice("How does Kate say she helps Mom?", [["She walks the dog every day", "🐕"], ["She starts dinner, does the dishes and takes out the trash", "🍽️"], ["She does Teddy’s homework", "📚"]], 1, "Mom works at the hospital most nights, so Kate starts dinner, does the dishes and takes out the trash."),
      choice("What does Kate secretly film?", [["Santa on the roof", "🎅"], ["Mom wrapping presents", "🎁"], ["Teddy and his friends stealing a car", "🚗"]], 2, "“You’re not allowed to steal cars from the deli parking lot.” “I saw the whole thing.”"),
      tf("Kate tells Mom about the car.", false, "She keeps the tape and only says that Teddy pushed her into a picture."),
    ] },
    { type: "choice", title: "Part 2. Christmas Eve and an old video (8:15–14:30)", questions: [
      choice("Why can’t Mom stay home on Christmas Eve?", [["She has to work at the hospital", "🏥"], ["She is visiting Aunt Peggy", "👵"], ["She is going shopping", "🛒"]], 0, "“Even more reason for me to be at the hospital. Some people have no one else to take care of them.”"),
      choice("Which one is NOT one of Mom’s rules?", [["Stay home with your sister", "🏠"], ["No junk food", "🍟"], ["Go to bed at eight o’clock", "🛏️"]], 2, "Mom says: don’t leave your sister, no soda, no junk food and don’t stay up too late. She never says eight o’clock."),
      choice("What does Kate see in the old Christmas Eve video?", [["A reindeer in the garden", "🦌"], ["A hand next to the fireplace", "✋"], ["Aunt Peggy in an ugly sweater", "🧶"]], 1, "Someone was standing next to the fireplace: “a shot of the whole Santa Claus, and not just his hand!”"),
      tf("Teddy agrees to help because Kate will give him the car video.", true, "“I’ll give you back the tape of you in the car.” “Okay. Deal.”"),
    ] },
    { type: "choice", title: "Part 3. The Santa trap (14:30–20:35)", questions: [
      choice("How do Kate and Teddy try to stay awake?", [["They drink lots of coffee", "☕"], ["They eat junk food", "🍫"], ["They play loud music", "🎵"]], 1, "“Mom said no junk food!” “Yeah, well, we gotta stay up somehow.”"),
      choice("Where is Santa when the children run outside?", [["On the roof", "🏠"], ["In the kitchen", "🍳"], ["At the front door", "🚪"]], 0, "“He’s on the roof, let’s go!”"),
      choice("Why does Kate climb into the sleigh?", [["She wants to steal a present", "🎁"], ["She is cold", "🥶"], ["She wants a closer look", "🔍"]], 2, "“I wanted to get a closer look at the sleigh.”"),
      tf("Santa sees the children before he takes off.", false, "“Did he see us?” “I don’t think so.” They hide in the back."),
    ] },
    { type: "match", title: "Words from the film. Match the words and meanings.", meanings: ["🛷 A vehicle that slides over snow, pulled by animals", "🔥 An open place in a wall where you can make a fire", "🚫 Not allowed to go out, as a punishment", "🍟 Tasty food that is not healthy", "🌙 Staying awake all night", "🔍 Something that shows that a thing is true"], items: [
      { expr: "fireplace", answer: 1 }, { expr: "proof", answer: 5 }, { expr: "sleigh", answer: 0 }, { expr: "all-nighter", answer: 4 }, { expr: "grounded", answer: 2 }, { expr: "junk food", answer: 3 },
    ] },
    { type: "discuss", title: "Talk together. Kate and Teddy", questions: [
      "In the old videos Teddy is happy. Why do you think he is different now?",
      "Was it fair for Kate to use the car video to make a deal with Teddy?",
      "Mom says: “There is more to Christmas than all that stuff.” What does she mean? Do you agree?",
      "Teddy says: “Sometimes you gotta break the rules for the greater good.” Do you agree? When?",
    ], prompt: "I think he… because… / It was (not) fair because… / She means that… / I agree / I don’t agree, because…" },
    { type: "discuss", title: "Predict. What happens next?", questions: ["Kate goes to look for a blanket. What will happen when Santa sees her?", "Will Kate and Teddy get their Santa video? Why or why not?", "Will Teddy and Kate become friends again?"], prompt: "I think… will… / Maybe… / I’m sure that…" },
    { type: "discuss", title: "Exit ticket. Your letter to Santa", questions: ["Write a short letter to Santa, like Kate.", "Use one word from the film."], prompt: "Dear Santa, this is… This year I have been… I help… I would like… Merry Christmas!" },
  ],
};

const evidence = [
  "3:44–3:52: “Just a Bones Brigade skateboard. You know, the red one with the skeleton on it?”",
  "3:27–3:35: “She has to work at the hospital most nights, so I start dinner three, four times a week, do the dishes, and take out the trash.”",
  "5:38–6:17 (the car scene); 6:35–6:42: “You’re not allowed to steal cars from the deli parking lot.” “I saw the whole thing.”",
  "7:36–7:45: Mom asks what Teddy did; Kate only says he shoved her against the wall, into the picture.",
  "9:35–9:46: “You gotta work tonight?” … “Even more reason for me to be at the hospital, honey. Some people have no one else to take care of them.”",
  "10:24–10:53: stay home with your sister, “don’t stay up too late”, “no soda”, “absolutely no junk food”.",
  "12:59–14:00: the old video; “standing flat up against the wall… next to the… fireplace!”; “a shot of the whole Santa Claus, and not just his hand!”",
  "14:10–14:16: “I’ll give you back the tape of you in the car.” “Okay. Deal.”",
  "15:21: “Hey! Mom said no junk food!” “Yeah, well, we gotta stay up somehow.”",
  "16:55: “He’s on the roof, let’s go!”",
  "19:06–19:10: “Why’d you do that?” “I wanted to get a closer look at the sleigh.”",
  "19:19: “Did he see us?” “I don’t think so.”",
  "Teacher-authored vocabulary practice; all six words are used in the first 20 minutes. Meanings are not quotations.",
];

/** Same quiz adapter, scoring and print tools as the episode lessons. The teacher plays the film separately. */
export function createChristmasLesson(adapt: (quiz: Quiz) => Lesson): Lesson {
  const lesson = adapt(quiz);
  lesson.theme = { "--accent": "#b8322a" };
  lesson.meta = "A2–B1 · 45–60 min · 18 worksheet points / 13 team rounds";
  lesson.form = quizForm(quiz, { title: "The Christmas Chronicles · first 20 minutes", reflection: "What is the true meaning of Christmas for you?" });
  lesson.sources = [
    { label: "The Christmas Chronicles · Wikipedia", url: "https://en.wikipedia.org/wiki/The_Christmas_Chronicles", supports: "The teacher shows the film (PG, 104 min), 0:00–20:35, pausing after 8:15, 14:30 and 20:35 (“Maybe Santa has a blanket? I’ll look.”). Answers checked against the English subtitles on 28 November 2026; times may differ by a few seconds. Plot cross-check: Kate sees an arm come out of the fireplace in an old family video, and the children hide in Santa’s sleigh." },
  ];
  lesson.celebration = { ...memes.dance, caption: "When your team remembers every rule Mom gave." };
  lesson.steps[0].meme = memes.dance;
  lesson.steps[0].notes = "Warm-up 8–10 min; film 20 min in three parts; questions after each pause 3–5 min; vocabulary, talk and prediction 10–15 min; exit 3 min. Worksheet: 18 individual points. Team quiz: 13 rounds. Each student has a worksheet and works with a partner. Play the film yourself and pause after 8:15, 14:30 and 20:35 for each part’s questions. Before class: the first 20 minutes contain a car theft, some rude words (“what the hell”, “crap”) and talk about the children’s dad, who has died. Talk about Dad gently; nobody has to share personal experiences.";
  lesson.quiz.forEach((q, i) => { q.note = evidence[i]; });
  const qMemes: Record<string, Meme> = { s1q2: memes.caught, s2q1: memes.cookies, s2q2: memes.santa, s3q0: memes.awake, s3q2: memes.sneak, s3q3: memes.sleigh };
  for (const s of lesson.steps) {
    if (s.kind === "question") {
      s.notes = s.question.note + " Let pairs agree on an answer before revealing.";
      if (qMemes[s.id]) s.meme = qMemes[s.id];
    }
    if (s.kind !== "discuss") continue;
    s.notes = "Pair talk first, then share with the class. Opinions and predictions are not graded.";
    if (s.title.startsWith("Before watching")) s.meme = memes.letter;
    if (s.title.startsWith("Predict")) s.meme = memes.freezing;
    if (s.title.startsWith("Exit ticket")) { s.write = true; s.meme = lesson.celebration; }
  }
  return lesson;
}
