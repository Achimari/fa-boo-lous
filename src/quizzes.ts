import type { Cover } from "./lesson";
/** img: an emoji, or a path to a photo in public/ (e.g. "quiz/bee.jpg"). */
export type Option = { text: string; img?: string };
export type Section =
  | {
      type: "choice";
      title: string;
      questions: { q: string; img?: string; options: Option[]; answer: number; why: string }[];
    }
  | {
      type: "match";
      title: string;
      /** Shown as A, B, C… — big when `pictures` is set. */
      meanings: string[];
      pictures?: boolean;
      items: { expr: string; answer: number }[];
    }
  | {
      type: "dialogue";
      title: string;
      prompt: string;
      phrases: string[];
      example: string;
      placeholder: string;
    }
  | {
      /** A YouTube video placed at its step in the lesson, with before-watching instructions. */
      type: "video";
      title: string;
      prompt: string;
      youtube: string;
    }
  | {
      /** Talk-it-over prompts for class: shown, not graded. */
      type: "discuss";
      title: string;
      prompt?: string;
      questions: string[];
    };
export type Quiz = {
  id: string;
  icon: string;
  cover?: Cover;
  kicker: string;
  title: string;
  subtitle: string;
  intro: string;
  sections: Section[];
  series?: { name: string; part: number };
  /** Photo credits, required by the images' licences. */
  credits?: string[];
};

const abc = (...texts: string[]) => texts.map((text) => ({ text }));
const tf = [
  { text: "True", img: "👍" },
  { text: "False", img: "👎" },
];

export const quizzes: Quiz[] = [
  {
    id: "school-of-rock",
    series: { name: "School of Rock", part: 1 },
    icon: "🎸", cover: { art: "stage", prop: "drums", accent: "#6a48b0" },
    kicker: "ENGLISH · FILM SCENE QUIZ",
    title: "School of Rock",
    subtitle: "The Battle of the Bands",
    intro: "Watch the scene, then answer the questions. Try as often as you like.",
    sections: [
      {
        type: "choice",
        title: "Exercise 1. Choose the correct answer.",
        questions: [
          {
            q: "Why can't the band perform at first?",
            options: abc(
              "They haven't registered for the competition.",
              "The event is full and overbooked.",
              "They arrived too late.",
            ),
            answer: 1,
            why: "The organiser says the event is overbooked.",
          },
          {
            q: "How does Dewey try to convince the organisers?",
            options: abc(
              "He offers to pay for their performance.",
              "He tells them the children are professional musicians.",
              "He explains how hard the children have worked.",
            ),
            answer: 2,
            why: "Dewey explains how hard the children have worked.",
          },
          {
            q: "What does Summer suggest when they are rejected?",
            options: abc(
              "They should leave and try another competition.",
              "They shouldn't accept the rejection.",
              "They should perform outside the venue.",
            ),
            answer: 1,
            why: "Summer suggests not taking “no” for an answer.",
          },
          {
            q: "What excuse does Dewey invent to get the children onto the bill?",
            options: abc(
              "They are hospital patients with a rare disease.",
              "They are famous young musicians.",
              "They are performing for charity.",
            ),
            answer: 0,
            why: "Dewey pretends the children have a rare blood disease.",
          },
        ],
      },
      {
        type: "match",
        title: "Exercise 2. Match the expressions with their meanings.",
        meanings: [
          "To refuse to give up after being rejected.",
          "A warning that something urgent is happening.",
          "To have more people booked than there is space for.",
          "To work extremely hard.",
          "To feel excited about something that will happen in the future.",
        ],
        items: [
          { expr: "We're overbooked.", answer: 2 },
          { expr: "To work your fingers to the bone", answer: 3 },
          { expr: "Not take no for an answer", answer: 0 },
          { expr: "To look forward to something", answer: 4 },
          { expr: "Red alert!", answer: 1 },
        ],
      },
      {
        type: "dialogue",
        title: "Exercise 3. What would YOU do?",
        prompt:
          "The organisers have just rejected your band. Write a short conversation (4–5 lines) between Dewey (convince them!) and the Organiser (doesn’t want to change the schedule). Use at least two of these:",
        phrases: [
          "Give us a chance!",
          "You won't regret it!",
          "We have worked really hard!",
          "Don't judge a book by its cover!",
          "We're not giving up!",
        ],
        example:
          "Dewey: Please, give us a chance! We have worked really hard! / Organiser: Sorry, the schedule is full. / Dewey: Just one song. You won’t regret it! / Organiser: I can’t change the schedule. / Dewey: We’re not giving up!",
        placeholder: "Dewey: Please, give us a chance!\nOrganiser: Sorry, we're overbooked.\n…",
      },
    ],
  },
  {
    id: "miss-rabbits-taxi",
    icon: "🚕", cover: { art: "screen", prop: "taxi", accent: "#c2185b" },
    kicker: "ENGLISH · CARTOON QUIZ",
    title: "Peppa Pig",
    subtitle: "Miss Rabbit’s Taxi",
    intro: "Watch the episode, then tap the right pictures. Try as often as you like.",
    sections: [
      {
        type: "choice",
        title: "Exercise 1. Watch and choose the right picture.",
        questions: [
          {
            q: "Who is the taxi driver?",
            options: [
              { text: "Miss Rabbit", img: "🐰" },
              { text: "Mr Wolf", img: "🐺" },
              { text: "Mr Bull", img: "🐂" },
            ],
            answer: 0,
            why: "Miss Rabbit drives the taxi all day.",
          },
          {
            q: "Why does Mummy Pig call a taxi?",
            options: [
              { text: "It is raining.", img: "🌧️" },
              { text: "She didn’t bring the car.", img: "🚗" },
              { text: "Her bike is broken.", img: "🚲" },
            ],
            answer: 1,
            why: "Mummy Pig didn’t bring the car, and there is a lot of shopping.",
          },
          {
            q: "Where is Granny Pig going?",
            options: [
              { text: "To school", img: "🏫" },
              { text: "To the shop", img: "🛒" },
              { text: "To the airport", img: "✈️" },
            ],
            answer: 2,
            why: "Granny Pig takes a taxi to the airport. She is going on holiday.",
          },
          {
            q: "What does Granny Pig show Grandpa Pig?",
            options: [
              { text: "A tin opener", img: "🥫" },
              { text: "An umbrella", img: "☂️" },
              { text: "A football", img: "⚽" },
            ],
            answer: 0,
            why: "To get the food out of a tin, Grandpa Pig needs a tin opener.",
          },
          {
            q: "Who gets into the taxi at the airport?",
            options: [
              { text: "George", img: "🦖" },
              { text: "Mr Wolf", img: "🐺" },
              { text: "Granny Pig", img: "👵" },
            ],
            answer: 1,
            why: "Mr Wolf is back from his holiday, and he takes the taxi.",
          },
          {
            q: "What fills Miss Rabbit’s taxi at the end?",
            options: [
              { text: "Water", img: "💧" },
              { text: "Chocolate", img: "🍫" },
              { text: "Sand", img: "⏳" },
            ],
            answer: 2,
            why: "Mr Bull’s truck broke down, so his sand goes in the taxi.",
          },
        ],
      },
      {
        type: "choice",
        title: "Exercise 2. True or false?",
        questions: [
          {
            q: "Peppa and George are shopping with Daddy Pig.",
            img: "🛍️",
            options: tf,
            answer: 1,
            why: "False: they are shopping with Mummy Pig.",
          },
          {
            q: "Miss Rabbit talks a lot.",
            img: "🗣️",
            options: tf,
            answer: 0,
            why: "True: “It’s what taxi drivers do!”",
          },
          {
            q: "Peppa and George love waving goodbye.",
            img: "👋",
            options: tf,
            answer: 0,
            why: "True: “Bye-bye!”",
          },
          {
            q: "Mr Bull’s truck has broken down.",
            img: "🚚",
            options: tf,
            answer: 0,
            why: "True: so Mr Bull goes to the airport in the taxi.",
          },
          {
            q: "At the end, Miss Rabbit goes home to have a rest.",
            img: "🛏️",
            options: tf,
            answer: 1,
            why: "False: it’s just another busy day for Miss Rabbit!",
          },
        ],
      },
      {
        type: "match",
        title: "Exercise 3. Match the words with the pictures.",
        pictures: true,
        meanings: ["✈️", "🥚", "🚕", "🧳", "🚚", "🛍️"],
        items: [
          { expr: "taxi", answer: 2 },
          { expr: "plane", answer: 0 },
          { expr: "shopping", answer: 5 },
          { expr: "egg", answer: 1 },
          { expr: "truck", answer: 4 },
          { expr: "luggage", answer: 3 },
        ],
      },
    ],
  },
  {
    id: "amazon-tribes",
    icon: "🐜", cover: { art: "jungle", accent: "#3b7a3c" },
    kicker: "ENGLISH · VIDEO LESSON QUIZ",
    title: "Indigenous Tribes",
    subtitle: "The Bullet Ant Ritual",
    intro: "Watch “Initiation With Ants” (National Geographic), then answer. Try as often as you like.",
    sections: [
      {
        type: "choice",
        title: "Exercise 1. The ritual: choose the correct answer.",
        questions: [
          {
            q: "Where does the ritual take place?",
            options: [
              { text: "In the desert", img: "quiz/desert.jpg" },
              { text: "In the Amazon rainforest", img: "quiz/rainforest.jpg" },
              { text: "In the Arctic", img: "quiz/arctic.jpg" },
            ],
            answer: 1,
            why: "In a remote village in the Amazon rainforest.",
          },
          {
            q: "Which insect is used in the ritual?",
            options: [
              { text: "A bee", img: "quiz/bee.jpg" },
              { text: "A butterfly", img: "quiz/butterfly.jpg" },
              { text: "A bullet ant", img: "quiz/bullet-ant.jpg" },
            ],
            answer: 2,
            why: "Giant tropical bullet ants.",
          },
          {
            q: "Which Indigenous community practises this ritual?",
            options: abc("The Sateré-Mawé", "The Yanomami", "The Kayapó"),
            answer: 0,
            why: "The Sateré-Mawé hold the ritual several times a year.",
          },
          {
            q: "What is the purpose of the ritual?",
            options: abc(
              "To celebrate a good harvest.",
              "To show the boys are worthy to become adults.",
              "To welcome visitors to the village.",
            ),
            answer: 1,
            why: "It tests their worthiness to take on adult roles.",
          },
          {
            q: "How many times must a boy wear the gloves to be a true warrior?",
            options: abc("Once", "5 times", "20 times"),
            answer: 2,
            why: "Not just once, but 20 times.",
          },
          {
            q: "How much worse is a bullet ant sting than a bee sting?",
            options: abc("2 times worse", "30 times worse", "100 times worse"),
            answer: 1,
            why: "It is 30 times worse than a bee sting.",
          },
        ],
      },
      {
        type: "choice",
        title: "Exercise 2. Watch again: the details.",
        questions: [
          {
            q: "Who prepares the ants?",
            options: abc("The chief", "The medicine man", "Ted"),
            answer: 1,
            why: "The tribe’s medicine man prepares them.",
          },
          {
            q: "Why are the ants soaked in a herbal solution?",
            options: abc(
              "To wash them.",
              "To drug them so they can be put into the gloves.",
              "To make them angrier.",
            ),
            answer: 1,
            why: "The solution drugs the ants just long enough to put them into the gloves.",
          },
          {
            q: "How long must the young men keep the gloves on?",
            options: abc("More than 10 minutes", "About 1 minute", "24 hours"),
            answer: 0,
            why: "They must endure the stings for more than 10 minutes.",
          },
          {
            q: "What does the medicine man do to distract them?",
            options: abc(
              "He gives them sweets.",
              "He sings them to sleep.",
              "He leads them in a dance around the sacred pole.",
            ),
            answer: 2,
            why: "He leads them in a dance around the pole.",
          },
          {
            q: "How long does it take for the toxins to disappear?",
            options: abc("1 hour", "24 hours", "1 week"),
            answer: 1,
            why: "It takes 24 hours for the toxins to dissipate completely.",
          },
          {
            q: "How many more times does Ted promise to wear the gloves?",
            options: abc("19 more times", "5 more times", "100 more times"),
            answer: 0,
            why: "19 more times, until he becomes a true adult in the eyes of the tribe.",
          },
          {
            q: "What does the chief believe?",
            options: abc(
              "A life without suffering or effort isn’t worth anything.",
              "Pain is bad for young men.",
              "Only the chief needs to be brave.",
            ),
            answer: 0,
            why: "He says the ritual makes them better men.",
          },
        ],
      },
      {
        type: "choice",
        title: "Exercise 3. True or false?",
        questions: [
          {
            q: "Indigenous people are the original inhabitants of a region.",
            options: tf,
            answer: 0,
            why: "True: their ancestors lived there long before modern borders.",
          },
          {
            q: "Boys must be at least 18 to take part in the ritual.",
            options: tf,
            answer: 1,
            why: "False: boys as young as 12 take part.",
          },
          {
            q: "The ants stay asleep the whole time they are in the gloves.",
            options: tf,
            answer: 1,
            why: "False: in less than an hour they wake up, angry.",
          },
          {
            q: "Ted is wearing the gloves for the 20th time.",
            options: tf,
            answer: 1,
            why: "False: it is his first time.",
          },
          {
            q: "Ted says his body feels like a motor that’s heating up.",
            options: tf,
            answer: 0,
            why: "True: he says that if you throw water on him, smoke will come out.",
          },
          {
            q: "The venom attacks the nerves and causes paralysis and terrible pain.",
            options: tf,
            answer: 0,
            why: "True: and their hands become swollen.",
          },
        ],
      },
      {
        type: "match",
        title: "Exercise 4. Match the words with their meanings.",
        meanings: [
          "A brave fighter; a respected adult man in the community.",
          "Poison produced by an animal.",
          "A village far away from towns and cities.",
          "Bigger than normal because of an injury or reaction.",
          "A ceremony marking the move into a new stage of life.",
          "The stage of life when someone is considered an adult.",
          "A large group of insects.",
          "To continue doing something painful without giving up.",
        ],
        items: [
          { expr: "remote village", answer: 2 },
          { expr: "initiation ritual", answer: 4 },
          { expr: "warrior", answer: 0 },
          { expr: "swarm", answer: 6 },
          { expr: "venom", answer: 1 },
          { expr: "endure", answer: 7 },
          { expr: "swollen", answer: 3 },
          { expr: "adulthood", answer: 5 },
        ],
      },
    ],
    credits: [
      "Bullet ant: Andrew Quitmeyer, CC0",
      "Bee: Luc Viatour, CC BY-SA 3.0",
      "Butterfly: Thomas Bresson, CC BY 3.0",
      "Rainforest: בן הטבע, CC BY-SA 2.5",
      "Desert: Vyacheslav Argenberg, CC BY 4.0",
      "Arctic: AWeith, CC BY-SA 4.0",
      "All photos via Wikimedia Commons",
    ],
  },
  {
    id: "airbnb",
    icon: "🏠", cover: { art: "house", accent: "#c8434f" },
    kicker: "ENGLISH · BUSINESS CASE STUDY",
    title: "Airbnb",
    subtitle: "From Three Air Mattresses to a $25 Billion Business",
    intro:
      "Big question: can an everyday problem become a billion-dollar business? Start with the warm-up, then watch the video and answer. Try as often as you like.",
    sections: [
      {
        type: "discuss",
        title: "Warm-up. Would you take the risk?",
        questions: [
          "Would you pay €80 to sleep on an air mattress in a stranger’s apartment?",
          "Would you let a stranger stay in your home while you were away?",
          "What would make you trust someone you had never met?",
          "Why might travellers choose someone’s home instead of a hotel?",
          "What could go wrong?",
          "Prediction: the founders once sold special breakfast cereal boxes to save their business. Why do you think they did that?",
        ],
      },
      {
        type: "video",
        title: "Video investigation. From Air Mattresses to a Global Business",
        prompt:
          "Watch the video and take notes. Pay attention to three things: how the idea started, how the founders kept the business alive, and what helped Airbnb become successful. You will use your notes for the exercises and the business investigation afterwards.",
        youtube: "aVi6iMZeRC4",
      },
      {
        type: "choice",
        title: "Exercise 1. How did it start? Choose the right picture.",
        questions: [
          {
            q: "In which city did the idea start?",
            options: [
              { text: "New York", img: "quiz/new-york.jpg" },
              { text: "San Francisco", img: "quiz/san-francisco.jpg" },
              { text: "London", img: "quiz/london.jpg" },
            ],
            answer: 1,
            why: "October 2007: a design conference was coming to San Francisco, where Brian Chesky and Joe Gebbia lived.",
          },
          {
            q: "What did the first guests sleep on?",
            options: [
              { text: "A hotel bed", img: "quiz/hotel-bed.jpg" },
              { text: "A tent", img: "quiz/tent.jpg" },
              { text: "An air mattress", img: "quiz/air-mattress.jpg" },
            ],
            answer: 2,
            why: "They had no extra bed, so they gave guests air beds — that’s where the name “AirBed & Breakfast” comes from.",
          },
          {
            q: "What did the founders sell to keep the business alive?",
            options: [
              { text: "Cereal boxes", img: "quiz/cereal.jpg" },
              { text: "Pizza", img: "quiz/pizza.jpg" },
              { text: "T-shirts", img: "quiz/t-shirt.jpg" },
            ],
            answer: 0,
            why: "Presidential cereal: “Obama O’s” and “Cap’n McCain’s”, made for the 2008 US election.",
          },
        ],
      },
      {
        type: "choice",
        title: "Exercise 2. Watch again: the numbers.",
        questions: [
          {
            q: "By how much was the founders’ rent raised?",
            options: abc("10%", "25%", "50%"),
            answer: 1,
            why: "Their rent went up by 25%, and they couldn’t pay it.",
          },
          {
            q: "How much did they make in their first weekend?",
            options: abc("$100", "$1,000", "$30,000"),
            answer: 1,
            why: "Three guests wanted to stay within a day, and they made $1,000 in one weekend.",
          },
          {
            q: "Who joined in January 2008 as the third co-founder?",
            options: abc("Paul Graham", "Barack Obama", "Nathan Blecharczyk"),
            answer: 2,
            why: "Nathan Blecharczyk, the technical architect.",
          },
          {
            q: "Which big event in Denver helped Airbnb grow in August 2008?",
            options: abc("The Olympic Games", "The Democratic National Convention", "A music festival"),
            answer: 1,
            why: "There weren’t enough hotel rooms, and almost 800 people listed their homes within a week.",
          },
          {
            q: "How much did one box of presidential cereal cost?",
            options: abc("$4", "$40", "$400"),
            answer: 1,
            why: "$40 a box — they sold one every three minutes and earned $30,000 in less than a week.",
          },
          {
            q: "How much money did they get from Y Combinator?",
            options: abc("$20,000", "$200,000", "$2 million"),
            answer: 0,
            why: "After a five-minute interview, they raised $20,000 as their first funding.",
          },
          {
            q: "According to the video, how much was Airbnb worth in 2021?",
            options: abc("$13 billion", "$113 billion", "$1 trillion"),
            answer: 1,
            why: "About $113 billion, and 150 million people use it to book accommodation.",
          },
        ],
      },
      {
        type: "choice",
        title: "Exercise 3. Group 1 — The Entrepreneurs: how did they make it happen?",
        questions: [
          {
            q: "What was the original business opportunity?",
            options: abc(
              "Hotels were cheap, so nobody needed a room.",
              "Big events came to town and there weren’t enough hotel rooms.",
              "A friend asked them to open a hotel.",
            ),
            answer: 1,
            why: "First a design conference in San Francisco, then the convention in Denver, where hotel rooms ran out.",
          },
          {
            q: "Why was the timing of the Denver launch important?",
            options: abc(
              "Everyone needed rooms for the convention, so many people listed their homes and the press noticed.",
              "It was winter, so the hotels were closed.",
              "There were no other events that year.",
            ),
            answer: 0,
            why: "They launched two weeks before the event, and CNN picked up the story.",
          },
          {
            q: "Why was selling presidential cereal a clever marketing strategy?",
            options: abc(
              "Cereal was the founders’ favourite food.",
              "Everyone was talking about the election, so the boxes got attention — and raised money.",
              "The government paid them to do it.",
            ),
            answer: 1,
            why: "They sent 100 boxes to reporters, were back on CNN within a week and earned $30,000.",
          },
          {
            q: "How did the founders react when investors still said no?",
            options: abc(
              "They gave up and got normal jobs.",
              "They sold the company to a hotel chain.",
              "They nearly gave up, but made one last attempt.",
            ),
            answer: 2,
            why: "They were earning only $200 a week and nearly quit, but they gave it one last try.",
          },
          {
            q: "Which decision was the turning point?",
            options: abc(
              "Applying to Paul Graham’s Y Combinator programme.",
              "Opening their own hotel.",
              "Moving the company to London.",
            ),
            answer: 0,
            why: "Y Combinator gave them their first funding — and the business started to grow.",
          },
        ],
      },
      {
        type: "choice",
        title: "Exercise 4. Group 2 — The Business Strategists: true or false?",
        questions: [
          {
            q: "Airbnb helped travellers find a place to stay when hotels were full or too expensive.",
            img: "🧳",
            options: tf,
            answer: 0,
            why: "True: that was the problem it solved for travellers.",
          },
          {
            q: "Guests on Airbnb can stay in a real home and live like a local.",
            img: "🏡",
            options: tf,
            answer: 0,
            why: "True: a home feels more personal than a hotel room.",
          },
          {
            q: "Trust didn’t matter, because hosts and guests always knew each other.",
            img: "🤝",
            options: tf,
            answer: 1,
            why: "False: they were strangers, so trust was essential — that’s why the founders improved the host profiles.",
          },
          {
            q: "Better photographs of the homes made more people book.",
            img: "📸",
            options: tf,
            answer: 0,
            why: "True: most listings had low-quality photos, so in New York they rented a camera and took clearer ones.",
          },
          {
            q: "Nothing can go wrong when strangers share accommodation.",
            img: "⚠️",
            options: tf,
            answer: 1,
            why: "False: damage, noise, safety and cleanliness can all be problems.",
          },
        ],
      },
      {
        type: "match",
        title: "Exercise 5. Match the business words with their meanings.",
        meanings: [
          "Someone who gives money to a company, hoping to earn more later.",
          "A person who starts their own business and takes risks.",
          "Having no money left to pay your debts.",
          "A place to stay or sleep, e.g. a room or a flat.",
          "The moment when a situation starts to change completely.",
          "A person who welcomes guests into their home.",
          "Continuing to try even when things are difficult.",
          "Being told “no”; an idea or offer is refused.",
        ],
        items: [
          { expr: "entrepreneur", answer: 1 },
          { expr: "investor", answer: 0 },
          { expr: "bankrupt", answer: 2 },
          { expr: "accommodation", answer: 3 },
          { expr: "host", answer: 5 },
          { expr: "turning point", answer: 4 },
          { expr: "rejection", answer: 7 },
          { expr: "persistence", answer: 6 },
        ],
      },
      {
        type: "discuss",
        title: "Business investigation. Your group task",
        prompt:
          "Each group has two minutes to present. The other group listens and finds one idea they agree with and one point they would challenge.",
        questions: [
          "Group 1 (The Entrepreneurs): choose the three smartest decisions the founders made. Rank them and explain your choices.",
          "Group 2 (The Business Strategists): identify three reasons why customers might choose Airbnb instead of a hotel.",
        ],
      },
      {
        type: "dialogue",
        title: "Exercise 6 (optional). You are the Airbnb founders!",
        prompt:
          "It is 2008. Your company is almost bankrupt and investors don’t believe in you. Write a short pitch (4–5 lines): how will you get customers with only €500, build trust and beat the hotels? Use at least two of these:",
        phrases: [
          "Trust us",
          "Unlike hotels",
          "Reviews",
          "Live like a local",
          "Cheaper than",
          "We will never give up",
        ],
        example:
          "We spend our €500 on great photos of every home. / Hosts and guests have profiles and reviews, so you can trust us. / Payment is safe and goes through our website. / Unlike hotels, you can live like a local. / And it’s cheaper than a hotel!",
        placeholder: "We will spend our €500 on…\nTo build trust, we…\n…",
      },
      {
        type: "discuss",
        title: "Final question for everyone",
        questions: [
          "Was Airbnb successful because its founders had a brilliant idea, or because they refused to give up when everyone else thought it wouldn’t work?",
        ],
      },
    ],
    credits: [
      "San Francisco: Frank Schulenburg, CC BY-SA 4.0",
      "New York: Percival Kestreltail, CC BY-SA 3.0",
      "London: Julian Herzog, CC BY 4.0",
      "Air mattress: W.carter, CC BY-SA 4.0",
      "Hotel bed: Kurt Kaiser, CC0",
      "Tent: Eden Aviv, CC0",
      "Cereal: Infrogmation, CC BY-SA 4.0",
      "Pizza: Valerio Capello, CC BY-SA 3.0",
      "T-shirt: David Ring, CC0",
      "All photos via Wikimedia Commons",
    ],
  },
  {
    id: "kikoriki",
    icon: "🐰", cover: { art: "screen", prop: "ears", accent: "#0b7285" },
    kicker: "ENGLISH · CARTOON QUIZ",
    title: "Kikoriki",
    subtitle: "Who’s who?",
    intro: "Do you know the Kikoriki friends? Tap the right picture.",
    sections: [
      {
        type: "choice",
        title: "Choose the right animal.",
        questions: [
          {
            q: "Krash is a …",
            options: [
              { text: "rabbit", img: "🐰" },
              { text: "hedgehog", img: "🦔" },
              { text: "pig", img: "🐷" },
            ],
            answer: 0,
            why: "Krash is a cheerful blue rabbit.",
          },
          {
            q: "Chiko is a …",
            options: [
              { text: "penguin", img: "🐧" },
              { text: "hedgehog", img: "🦔" },
              { text: "owl", img: "🦉" },
            ],
            answer: 1,
            why: "Chiko is a shy little hedgehog and Krash’s best friend.",
          },
          {
            q: "Rosa is a …",
            options: [
              { text: "sheep", img: "🐑" },
              { text: "bear", img: "🐻" },
              { text: "pig", img: "🐷" },
            ],
            answer: 2,
            why: "Rosa is a pink pig.",
          },
        ],
      },
    ],
  },
];
