import { episodeStudio } from "../studio/episodes";
import type { Lesson, Meme, Source } from "../lesson";
import type { Quiz } from "../quizzes";
import { quizForm } from "../quizForm";
import { memes } from "./beauty";
import { giphy } from "./giphy";

// Original questions paraphrased from episode content, not copied dialogue.
// English automatic captions for both teacher-supplied uploads were retrieved and checked on 13 November 2026.
const choice = (q: string, options: [string, string][], answer: number, why: string) => ({
  q, options: options.map(([text, img]) => ({ text, img })), answer, why,
});
const tf = (q: string, answer: boolean, why: string) => ({ q, options: [{ text: "True", img: "👍" }, { text: "False", img: "👎" }], answer: answer ? 0 : 1, why });

const whistling: Quiz = {
  id: "peppa-whistling", icon: "🎵", cover: { art: "screen", prop: "whistle" }, kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Whistling", subtitle: "Keep trying!",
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
  id: "peppa-potato-city", icon: "🥔", cover: { art: "screen", prop: "coaster" }, kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Potato City", subtitle: "A day at the theme park",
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

const skinnylegs: Quiz = {
  id: "peppa-mister-skinnylegs", icon: "🕷️", cover: { art: "screen", prop: "spider" }, kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Mister Skinnylegs", subtitle: "Who’s afraid of a spider?",
  intro: "Watch Mister Skinnylegs, then answer. Practise scared of / afraid of and invite a friend to a tea party.",
  sections: [
    { type: "discuss", title: "Warm-up. Spiders and tea parties.", questions: ["Do you like spiders?", "What are you scared of? What are you not scared of?", "What do you eat and drink at a tea party?"], prompt: "I like… / I’m scared of… / I’m not scared of… / At a tea party we have… You can say “I don’t want to say.”" },
    { type: "video", title: "Watch: Mister Skinnylegs", youtube: "2aKqBrtlWLY", prompt: "Watch Mister Skinnylegs. Notice who likes the spider, who is scared, and how Peppa changes." },
    { type: "choice", title: "Exercise 1. Choose the answer.", questions: [
      choice("What is Peppa playing with?", [["A ball", "⚽"], ["Her doll’s house", "🏠"], ["A bicycle", "🚲"]], 1, "Peppa is playing with her doll’s house."),
      choice("What does George like doing with the dolls?", [["Putting them to bed", "🛏️"], ["Painting them", "🎨"], ["Hiding them", "🙈"]], 0, "George likes putting the dolls to bed."),
      choice("What does Peppa ask George to fill with water?", [["The bath", "🛁"], ["A bucket", "🪣"], ["The teapot", "🫖"]], 2, "George’s job for the tea party is to fill the teapot."),
      choice("Where does George find the spider?", [["In the garden", "🌳"], ["In the sink", "🚰"], ["In a shoe", "👟"]], 1, "George finds the spider in the sink."),
      choice("The spider is quite big. What does Daddy Pig do?", [["He goes to get Mummy Pig", "👩"], ["He takes it outside", "🚪"], ["He gives it some cake", "🍰"]], 0, "Daddy says he will fetch Mummy Pig."),
      choice("What does Peppa call the spider?", [["Mr. Bigfeet", "🦶"], ["Mr. Tiptoes", "🩰"], ["Mr. Skinnylegs", "🕷️"]], 2, "Peppa says hello to Mr. Skinnylegs."),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("George is scared of the spider.", false, "George likes the spider. He wants it to be his friend."),
      tf("Daddy says spiders can’t hurt you.", true, "Daddy says spiders are very small and can’t hurt you."),
      tf("At the end, Peppa is still afraid of the spider.", false, "Peppa isn’t afraid any more. She invites Mr. Skinnylegs to tea."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["🕷️ A small animal with eight legs", "🫖 A pot for making and pouring tea", "🚰 A bowl with taps, for washing your hands", "🏠 A toy house for dolls", "😨 Feeling frightened", "💪 Not afraid; ready to try something difficult"], items: [
      { expr: "brave", answer: 5 }, { expr: "spider", answer: 0 }, { expr: "scared", answer: 4 }, { expr: "teapot", answer: 1 }, { expr: "doll’s house", answer: 3 }, { expr: "sink", answer: 2 },
    ] },
    { type: "discuss", title: "Talk together. Feeling brave.", questions: ["How does Peppa feel at the start? How does she feel at the end?", "Daddy says he isn’t scared. Do you believe him? Why?", "What helps you when you feel scared?"], prompt: "At the start she feels… / At the end… / I think Daddy is… because… / When I’m scared, I… These are opinions, not scored answers." },
    { type: "discuss", title: "Exit ticket. Tea with Mr. Skinnylegs.", questions: ["Name one thing you remember from the episode.", "Say: I’m scared of… / I’m not scared of…", "Invite a friend to your tea party."], prompt: "I remember… / Would you like some tea? / Would you like some cake? Yes, please!" },
  ],
};

const pancakes: Quiz = {
  id: "peppa-pancakes", icon: "🥞", cover: { art: "screen", prop: "pancakes" }, kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Pancakes", subtitle: "1, 2, 3, hoopla!",
  intro: "Watch Pancakes, then answer. Learn kitchen words, say the steps of a recipe and offer food politely.",
  sections: [
    { type: "discuss", title: "Warm-up. Pancake time.", questions: ["Do you like pancakes?", "What do you put on your pancakes?", "Can you cook anything?"], prompt: "I like… / I put… on my pancakes. / I can make…" },
    { type: "video", title: "Watch: Pancakes", youtube: "Q6dd3EyuJsM", prompt: "Watch Pancakes. Notice how they make the batter and what happens to Daddy Pig’s pancake." },
    { type: "choice", title: "Exercise 1. Choose the answer.", questions: [
      choice("What is Mummy Pig’s surprise?", [["Ice cream", "🍦"], ["Pancakes", "🥞"], ["A birthday cake", "🎂"]], 1, "Mummy says today is a day for pancakes."),
      choice("What does Mummy Pig put in the bowl first?", [["Flour", "🌾"], ["Milk", "🥛"], ["An egg", "🥚"]], 0, "First flour, then an egg, then the milk."),
      choice("Who gets the first pancake?", [["Peppa", "🐷"], ["Daddy Pig", "👨"], ["George", "👦"]], 2, "The first pancake is for George."),
      choice("What does Mummy Pig pour on the pancakes?", [["Ketchup", "🍅"], ["Syrup", "🍯"], ["Orange juice", "🧃"]], 1, "Mummy pours syrup on the pancakes."),
      choice("Daddy Pig flips his pancake too high. Where does it go?", [["Onto the ceiling", "⬆️"], ["Into the garden", "🌳"], ["Into the dog’s bowl", "🐶"]], 0, "It sticks to the ceiling and Daddy can’t reach it."),
      choice("How do they get the pancake down?", [["Daddy uses a ladder", "🪜"], ["George climbs up", "🧗"], ["Mummy, Peppa and George jump upstairs", "🦘"]], 2, "They jump up and down upstairs until the pancake falls."),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("Daddy Pig says he is the expert at flipping pancakes.", true, "He says, “Leave that to me.”"),
      tf("Peppa doesn’t want to help make the pancakes.", false, "Peppa asks to help, and she loves stirring."),
      tf("At the end, the pancake falls on Daddy Pig’s head.", true, "Peppa says Daddy has a pancake on his head."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["🌾 A white powder for making bread and cakes", "🥚 It comes from a hen and has a yellow middle", "🥄 Move a spoon round and round", "🥣 A round dish for mixing food", "🔄 Turn something over quickly in the air", "🍯 A sweet, sticky sauce"], items: [
      { expr: "flip", answer: 4 }, { expr: "syrup", answer: 5 }, { expr: "flour", answer: 0 }, { expr: "bowl", answer: 3 }, { expr: "stir", answer: 2 }, { expr: "egg", answer: 1 },
    ] },
    { type: "discuss", title: "Talk together. The pancake expert.", questions: ["Daddy says he is the expert. Is he? Why do you think so?", "Mummy’s idea works. What other ideas could get the pancake down?", "Tell your partner how to make pancakes."], prompt: "I think Daddy is… because… / We could… / First… Then… Next… Finally… These are opinions, not scored answers." },
    { type: "discuss", title: "Exit ticket. Pancakes for everyone.", questions: ["Name one thing you remember from the episode.", "Say the recipe: First…, then…, then…", "Offer a friend a pancake."], prompt: "I remember… / Would you like syrup on your pancake? Yes, please! / No, thank you." },
  ],
};

const puddles: Quiz = {
  id: "peppa-muddy-puddles", icon: "🌧️", cover: { art: "screen", prop: "puddle" }, kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Muddy Puddles", subtitle: "Boots on, jump in!",
  intro: "Watch Muddy Puddles, then answer. Learn weather and clothes words, make rules with must, and talk about playing outside.",
  sections: [
    { type: "discuss", title: "Warm-up. Rainy days.", questions: ["What’s the weather like today?", "What do you like doing on a rainy day?", "Do you like jumping in puddles?"], prompt: "It’s sunny / raining / cloudy… / On a rainy day I… / Yes, I do! / No, I don’t." },
    { type: "video", title: "Watch: Muddy Puddles", youtube: "WdvGYRaRHUs", prompt: "Watch Muddy Puddles. Notice the weather, what everyone must wear and who gets muddy at the end." },
    { type: "choice", title: "Exercise 1. Choose the answer.", questions: [
      choice("Why can’t Peppa and George play outside at the start?", [["It is raining", "🌧️"], ["It is night", "🌙"], ["They are ill", "🤒"]], 0, "It is raining, so they have to stay inside."),
      choice("What must Peppa wear to jump in muddy puddles?", [["A hat", "🧢"], ["A coat", "🧥"], ["Her boots", "👢"]], 2, "Mummy says: if you jump in muddy puddles, you must wear your boots."),
      choice("Who tells George to wear his boots?", [["Daddy Pig", "👨"], ["Peppa", "🐷"], ["Grandpa Pig", "👴"]], 1, "Peppa likes to look after her little brother."),
      choice("What does Peppa say before George jumps in the really big puddle?", [["She must check if it’s safe", "✅"], ["She must call Mummy", "📞"], ["She must take a photo", "📸"]], 0, "She says she must check, then she jumps in first!"),
      choice("Daddy guesses what they have been doing. What is his first guess?", [["Painting", "🎨"], ["Watching television", "📺"], ["Cooking", "🍳"]], 1, "First television, then a bath, then muddy puddles."),
      choice("Where does the whole family play at the end?", [["In the kitchen", "🍽️"], ["At the beach", "🏖️"], ["In the garden", "🌳"]], 2, "Daddy says they can all play in the garden."),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("George likes jumping in muddy puddles too.", true, "The narrator says George likes it too."),
      tf("Daddy Pig is angry about the mess.", false, "He says it’s only mud, and they clean up."),
      tf("At the end, Mummy and Daddy are wearing boots too.", true, "Everyone wears boots and jumps in the puddles."),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["🌧️ Water that falls from the sky", "💧 A small pool of water on the ground", "🟤 Wet, soft earth", "👢 Tall shoes for rain and mud", "🧽 Make things clean again", "🦘 Push yourself up into the air"], items: [
      { expr: "boots", answer: 3 }, { expr: "rain", answer: 0 }, { expr: "jump", answer: 5 }, { expr: "puddle", answer: 1 }, { expr: "clean up", answer: 4 }, { expr: "mud", answer: 2 },
    ] },
    { type: "discuss", title: "Talk together. Rainy-day rules.", questions: ["Peppa says she must check if the puddle is safe. Then she jumps in first! Is that fair?", "Daddy says, “It’s only mud.” Do you agree?", "What must you wear on a rainy day? What mustn’t you do?"], prompt: "I think… because… / You must wear… / You mustn’t… These are opinions, not scored answers." },
    { type: "discuss", title: "Exit ticket. Muddy puddles!", questions: ["Name one thing you remember from the episode.", "Say what the weather is like today.", "Make a rule: If you…, you must…"], prompt: "I remember… / Today it’s… / If you jump in puddles, you must wear boots." },
  ],
};

const glasses: Quiz = {
  id: "peppa-daddy-loses-his-glasses", icon: "👓", cover: { art: "screen", prop: "glasses" }, kicker: "ENGLISH · PEPPA PIG", title: "Peppa Pig: Daddy Loses His Glasses", subtitle: "Where are they?",
  intro: "Watch Daddy Loses His Glasses, then answer. Practise in / on / under and talk about looking for lost things.",
  sections: [
    { type: "discuss", title: "Warm-up. Lost and found.", questions: ["Who wears glasses in your family?", "What do you sometimes lose?", "Where do you look for lost things?"], prompt: "My… wears glasses. / I sometimes lose my… / I look under / in / on…" },
    { type: "video", title: "Watch: Daddy Loses His Glasses", youtube: "Izul_xs5dWo", prompt: "Watch Daddy Loses His Glasses. Notice where Peppa and George look, and where the glasses really are." },
    { type: "choice", title: "Exercise 1. Choose the answer.", questions: [
      choice("Why does Daddy Pig need his glasses?", [["To see clearly", "👀"], ["To look cool", "😎"], ["To keep the sun out", "☀️"]], 0, "Without them, everything looks soft and fuzzy."),
      choice("What can’t Daddy Pig read without his glasses?", [["A book", "📖"], ["A letter", "✉️"], ["His newspaper", "📰"]], 2, "He tries to read his newspaper, but he can’t see anything."),
      choice("Where does Daddy always put his glasses when he isn’t wearing them?", [["In his pocket", "👖"], ["In a drawer", "🗄️"], ["On the table", "🪑"]], 0, "He always puts them in his pocket, but they aren’t there now."),
      choice("Where does George look downstairs?", [["Under the pillows", "🛏️"], ["On top of the television", "📺"], ["In the bath", "🛁"]], 1, "Peppa looks under the newspaper; George looks on top of the television."),
      choice("Where does George look in the bedroom?", [["In Daddy’s slippers", "🥿"], ["Under the bed", "🛏️"], ["In the wardrobe", "🚪"]], 0, "George looks in Daddy’s slippers. Peppa looks under the pillows."),
      choice("Where are the glasses at the end?", [["In the toilet", "🚽"], ["Under Daddy Pig: he was sitting on them", "🛋️"], ["In Peppa’s bag", "🎒"]], 1, "Daddy was sitting on them all the time!"),
    ] },
    { type: "choice", title: "Exercise 2. True or false?", questions: [
      tf("Without his glasses, Daddy Pig is very grumpy.", true, "Mummy says it makes him very grumpy."),
      tf("Peppa and George find the glasses in the bathroom.", false, "The glasses are not in the bath or the toilet."),
      tf("At the end, Daddy agrees that he was grumpy.", false, "He says, “I was not grumpy.”"),
    ] },
    { type: "match", title: "Exercise 3. Match the words and meanings.", meanings: ["👓 You wear them on your face to see clearly", "😠 In a bad mood", "🔍 Not know where something is", "🌫️ Not clear; soft and blurry", "📰 Big sheets of paper with the news", "🥿 Soft, warm shoes for the house"], items: [
      { expr: "grumpy", answer: 1 }, { expr: "lose", answer: 2 }, { expr: "slippers", answer: 5 }, { expr: "glasses", answer: 0 }, { expr: "fuzzy", answer: 3 }, { expr: "newspaper", answer: 4 },
    ] },
    { type: "discuss", title: "Talk together. Silly Daddy!", questions: ["Daddy says, “Somebody must have put my glasses somewhere.” Was he right? Why is it funny?", "Is Daddy grumpy? How do you know?", "What can you do when you lose something?"], prompt: "I think… because… / He says… but… / First I… then I look in / on / under… These are opinions, not scored answers." },
    { type: "discuss", title: "Exit ticket. Where is it?", questions: ["Name one thing you remember from the episode.", "Hide a pencil. Your partner asks: Is it under…? Is it in…?", "Say where one thing is in your classroom."], prompt: "I remember… / Is it on…? Yes, it is. / No, it isn’t. / It’s under the…" },
  ],
};

const sources: Record<string, Source[]> = {
  [puddles.id]: [
    { label: "Muddy Puddles: episode video (Peppa Pig’s Pretend Play)", url: "https://www.youtube.com/watch?v=WdvGYRaRHUs", supports: "Single-episode upload (5:00), the same channel as Mister Skinnylegs and Pancakes. English captions retrieved and checked against every factual answer on 27 November 2026; approximate ranges in the teacher key. One caption line is garbled (“it’s only bad”; the transcript says “it’s only mud”) and is not assessed." },
    { label: "Muddy Puddles: episode transcript (Peppa Pig Wiki)", url: "https://peppapig.fandom.com/wiki/Muddy_Puddles_(episode)/Transcript", supports: "Speaker cross-check (Mummy gives the boots rule; Peppa tells George) and the puddle-check scene. Community transcription; not official captions." },
    { label: "Muddy Puddles: episode guide", url: "https://peppapig.fandom.com/wiki/Muddy_Puddles_(episode)", supports: "Episode identity: Series 1, Episode 1. Season numbers are not assessed." },
  ],
  [glasses.id]: [
    { label: "Daddy Loses His Glasses: episode video (Peppa Pig’s Pretend Play)", url: "https://www.youtube.com/watch?v=Izul_xs5dWo", supports: "Single-episode upload (5:00). English captions retrieved and checked against every factual answer on 27 November 2026; approximate ranges in the teacher key. Captions do not name speakers; see the transcript." },
    { label: "Daddy Loses His Glasses: episode transcript (Peppa Pig Wiki)", url: "https://peppapig.fandom.com/wiki/Daddy_Loses_His_Glasses/Transcript", supports: "Speaker cross-check: Mummy asks about the glasses and says Daddy was sitting on them; Peppa spots them. Community transcription; not official captions." },
    { label: "Daddy Loses His Glasses: episode guide", url: "https://peppapig.fandom.com/wiki/Daddy_Loses_His_Glasses", supports: "Episode identity: Series 1. Season numbers are not assessed." },
  ],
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
  [skinnylegs.id]: [
    { label: "Mister Skinnylegs: teacher-supplied episode video", url: "https://www.youtube.com/watch?v=2aKqBrtlWLY", supports: "Teacher-supplied viewing link (Peppa Pig’s Pretend Play, 4:49). English automatic captions retrieved and checked against the factual quiz on 20 November 2026; approximate evidence ranges appear in the teacher key. Captions skip two short lines; those were checked against the transcript below." },
    { label: "Mister Skinnylegs: episode transcript (Peppa Pig Wiki)", url: "https://peppapig.fandom.com/wiki/Mister_Skinnylegs_(episode)/Transcript", supports: "Cross-check of every factual answer, including Daddy fetching Mummy Pig and the spider’s name. Community transcription; not official captions." },
    { label: "Mister Skinnylegs: episode guide", url: "https://peppapig.fandom.com/wiki/Mister_Skinnylegs_(episode)", supports: "Episode identity, Series 1 listing and plot cross-check." },
  ],
};

const evidence: Record<string, string[]> = {
  [puddles.id]: [
    "0:26–0:33: the narrator says it is raining, so Peppa and George cannot play outside.",
    "1:00–1:05: “If you jump in muddy puddles, you must wear your boots.” Mummy is the speaker in the episode transcript.",
    "1:21–1:36: Peppa tells George to wear his boots; the narrator says Peppa likes to look after her little brother.",
    "2:17–2:28: Peppa stops George and says she must check if it’s safe for him.",
    "3:11–3:19: Daddy’s first guess is watching television; then a bath.",
    "3:45–4:03: Daddy says they can all play in the garden.",
    "1:17–1:21: the narrator says George likes to jump in muddy puddles too.",
    "3:35–3:45: Daddy says it’s only mud; they clean up before Mummy sees the mess.",
    "4:03–4:07: the narrator says Mummy and Daddy are wearing their boots.",
    "Teacher-authored vocabulary practice; meanings are not dialogue quotations.",
  ],
  [glasses.id]: [
    "0:35–0:58: Daddy needs glasses to see clearly; without them everything looks soft and fuzzy.",
    "1:38–1:43: without his glasses, Daddy Pig cannot read his newspaper.",
    "1:49–2:00: when he doesn’t wear them, he always puts them in his pocket, but they aren’t there now.",
    "2:16–2:28: Peppa looks under the newspaper; George looks on top of the television.",
    "3:00–3:16: Peppa looks under the pillows; George looks in Daddy’s slippers.",
    "3:56–4:08: Peppa sees the glasses; Mummy says Daddy was sitting on them all the time (speakers checked against the transcript).",
    "1:30–1:38: Mummy says Daddy cannot see without them and it makes him very grumpy.",
    "3:21–3:43: the glasses are not in the bath or the toilet; the children cannot find them anywhere.",
    "2:07–2:12 and 4:26–4:46: Daddy says he is not grumpy, and at the end that he was not grumpy.",
    "Teacher-authored vocabulary practice; meanings are not dialogue quotations.",
  ],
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
  [skinnylegs.id]: [
    "0:21–0:30: the narrator says Peppa is playing with her doll’s house.",
    "0:43–1:07: George puts the dolls to bed and is too busy to listen.",
    "1:07–1:18: Peppa asks George to fill the teapot with water.",
    "1:33–1:39: the narrator says George has found a spider in the sink.",
    "3:00–3:14: Daddy sees the spider is quite big and says he will fetch Mummy Pig. The captions skip this line; checked against the episode transcript.",
    "3:12–3:30: Peppa says hello to Mr. Skinnylegs and tells Mummy his name.",
    "1:36–1:54: George wants the spider to be his friend; George likes the spider.",
    "2:49–3:00: Daddy says spiders are very small and can’t hurt you.",
    "3:51–3:58: the narrator says Peppa isn’t afraid of the spider any more.",
    "Teacher-authored vocabulary practice; meanings are not dialogue quotations.",
  ],
  [pancakes.id]: [
    "0:24–0:40: the narrator says Mummy has a surprise; Mummy says today is a day for pancakes.",
    "1:04–1:19: Mummy puts flour in the bowl first, then an egg, then the milk.",
    "2:04–2:07: the narrator says the first pancake is for George.",
    "2:07–2:18: Mummy pours syrup on George’s pancake (captions cut off; checked against the transcript). Later: “Syrup on your pancake, Daddy Pig?”",
    "3:10–3:38: Daddy flips the pancake too high; it sticks to the ceiling (visible) and the narrator says he cannot reach it.",
    "3:38–4:14: Mummy takes the children upstairs; they jump on the count of three and it works (jumping line checked against the transcript).",
    "0:40–0:45: Daddy says he is the expert at flipping pancakes.",
    "1:00–1:26: Peppa asks to help make the pancakes and asks to stir.",
    "4:14–4:30: the pancake lands on Daddy’s head (visible); Peppa says so in the transcript.",
    "Teacher-authored vocabulary practice; meanings are not dialogue quotations.",
  ],
};

/** Per-episode extras. Each episode links on to the next one. */
const extras: Record<string, { reflection: string; next: [Quiz, string]; meme: Meme }> = {
  [whistling.id]: { reflection: "What could you say to a friend who finds something difficult?", next: [potato, "Next episode: Potato City"], meme: { ...memes.vocab, caption: "Me learning a new skill: not yet… not yet… YES!" } },
  [potato.id]: { reflection: "Which theme park ride would you choose? Why?", next: [skinnylegs, "Next episode: Mister Skinnylegs"], meme: { ...memes.confident, caption: "Me confidently arriving at the wrong place." } },
  [skinnylegs.id]: { reflection: "What helps you feel brave?", next: [pancakes, "Next episode: Pancakes"], meme: { ...memes.quizTime, caption: "Me when there’s a spider in the sink." } },
  [pancakes.id]: { reflection: "What would you put on your perfect pancake?", next: [puddles, "Next episode: Muddy Puddles"], meme: { ...memes.confident, caption: "Me: “I’m the expert. Leave it to me.” The pancake: 🫠" } },
  [puddles.id]: { reflection: "What is your favourite thing to do on a rainy day?", next: [glasses, "Next episode: Daddy Loses His Glasses"], meme: giphy("episodes", "puddles-jump", "Pq2fdlMQwFvQvBTd0e", "PeppaPigOfficial", "Peppa Pig in yellow boots jumps happily in a muddy puddle.", "Me when it finally stops raining.") },
  [glasses.id]: { reflection: "Where do you look first when you lose something?", next: [whistling, "Other episode: Whistling"], meme: giphy("episodes", "glasses-velma", "26DN2fRMBPgbIYWFG", "scoobydoo", "A cartoon girl crawls on the floor, feeling for her glasses. Text: My glasses! I can’t see without my glasses!", "Daddy Pig every morning.") },
};

/** Extra memes on single question slides (new episodes only). */
const questionMemes: Record<string, Record<string, Meme>> = {
  [puddles.id]: { s2q3: giphy("episodes", "puddles-george", "J2xK9jzk1egWAWbtiz", "nickjr", "Peppa and George jump together in a big muddy puddle.", "George: is this puddle big enough? Peppa: yes!") },
  [glasses.id]: { s2q3: giphy("episodes", "glasses-look", "JO9pi3EeHzyBu5YNMK", "nickjr", "Peppa Pig searches through a toy basket in a messy bedroom.", "George looking in every corner.") },
};

/** Reuse the existing quiz adapter and enrich only these lessons’ data. */
export function createPeppaLessons(adapt: (quiz: Quiz) => Lesson): Lesson[] {
  return [whistling, potato, skinnylegs, pancakes, puddles, glasses].map((quiz) => {
    const lesson = adapt(quiz);
    const extra = extras[quiz.id];
    lesson.meta = "A1–A2 · 20–25 min · 15 worksheet points / 10 team rounds";
    lesson.theme = { "--accent": "#c2185b" };
    lesson.sources = sources[quiz.id];
    lesson.form = quizForm(quiz, { title: `${quiz.title.replace("Peppa Pig: ", "")} quiz`, reflection: extra.reflection });
    lesson.related = [{ id: extra.next[0].id, label: extra.next[1] }, { id: "miss-rabbits-taxi", label: "More Peppa: Miss Rabbit’s Taxi" }];
    lesson.celebration = { ...memes.party, caption: "When your team remembers the tiny detail everyone missed." };
    lesson.steps[0].meme = extra.meme;
    lesson.steps[0].notes = "Warm up, watch only the named story, then try the questions. Each worksheet has 15 points: 6 choices + 3 true/false + 6 vocabulary pairs. Team quiz has 10 rounds: 1 point per choice or true/false, and 1 point for all six matching pairs. Opinions are ungraded. Answer keys were checked against the English automatic captions of the corrected teacher-supplied videos and cross-checked with secondary transcripts. Approximate timestamp ranges appear in the teacher key. Names follow the characters rather than caption spelling errors.";
    for (const s of lesson.steps) {
      if (s.kind === "question") s.notes = "Let students answer before revealing. Accept only the factual answer for this question. Discuss why the alternatives do not fit.";
      if (s.kind === "discuss") { s.notes = "Pair talk: give thinking time, then invite a short answer with the sentence starter. Opinions are not graded."; s.write = s.title.startsWith("Exit ticket"); }
      if (s.kind === "video") s.notes = "Play the corrected teacher-supplied episode. Its English automatic captions were checked against the quiz; see the teacher key for approximate evidence ranges. Allow time for thinking before showing answers.";
    }
    const exit = lesson.steps.at(-1)!;
    exit.meme = lesson.celebration;
    if (quiz.id === puddles.id || quiz.id === glasses.id) {
      lesson.steps[0].notes = lesson.steps[0].notes!.replace("the corrected teacher-supplied videos", "the linked single-episode upload");
      for (const s of lesson.steps) if (s.kind === "video") s.notes = "Play the linked single-episode upload (Peppa Pig’s Pretend Play, 5:00). Its English captions were checked against the quiz; see the teacher key for approximate evidence ranges. Allow time for thinking before showing answers.";
    }
    if (quiz.id === pancakes.id) lesson.steps[0].notes += " Stop the video at about 4:45: this upload runs straight into the next episode at 4:49.";
    if (quiz.id === potato.id) lesson.steps[0].notes += " Season note: despite the supplied Season 3 label, Potato City is commonly listed as UK Series 4 Episode 1; avoid assessing season numbers.";
    lesson.quiz.forEach((q, i) => { q.note = evidence[quiz.id][i]; });
    for (const s of lesson.steps) if (questionMemes[quiz.id]?.[s.id]) s.meme = questionMemes[quiz.id][s.id];
    if (quiz.id === pancakes.id || quiz.id === skinnylegs.id) lesson.studio = episodeStudio(lesson, quiz.id === pancakes.id ? "pancakes" : "spider");
    return lesson;
  });
}
