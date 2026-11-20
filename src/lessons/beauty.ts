import type { Lesson, Media, Meme, Question } from "../lesson";

/*
 * Beauty Around the World — covers ONLY the first five communities in
 * "10 Tribes With Unusual Beauty Standards | Things Around" (YouTube EBKT8MegMus, 9:47, 2022).
 * Every "video says" fact and quiz answer was checked against the video's timed captions
 * (retrieved 13 Nov 2026). Section starts: Afar 0:29 · Apatani 1:36 · Bodi 2:12 · Dayak 3:29 ·
 * Himba 3:55 · (Kayan, not covered, starts 4:45). Independent sources are listed in `sources`.
 */

const VIDEO = "EBKT8MegMus";
const DIR = "lessons/beauty/";
const SA4 = "CC BY-SA 4.0";
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

// Documentary photos. Alt text is neutral on purpose: it must not give away the community before the reveal.
const photo = {
  afar: {
    src: DIR + "afar.jpg",
    alt: "A young woman with many thin braids, a beaded headband, long beaded earrings and a patterned shawl.",
    credit: "Rod Waddington",
    licence: SA4,
    source: commons("Afar_Girl_(54632934387).jpg"),
  },
  apatani: {
    src: DIR + "apatani.jpg",
    alt: "An older woman with dark plugs in both sides of her nose, wearing many long bead necklaces.",
    credit: "Bullo Doilyang",
    licence: SA4,
    source: commons("Apatani_Tribe.jpg"),
  },
  bodi: {
    src: DIR + "bodi.jpg",
    alt: "A line of men with large bellies, grey-covered skin, feathers and big round earrings, walking together outdoors.",
    credit: "Omobesa",
    licence: SA4,
    source: commons("Bodi_tribe.jpg"),
  },
  dayak: {
    src: DIR + "dayak.jpg",
    alt: "An older woman with very long, stretched earlobes, looking at the camera.",
    credit: "Safriekalilucharles",
    licence: SA4,
    source: commons("Pui_Aya_Telinga_Panjang.jpg"),
  },
  himba: {
    src: DIR + "himba.jpg",
    alt: "A young woman whose skin and long thick braids are coloured red-brown, wearing a headpiece and many necklaces.",
    credit: "Lele0804",
    licence: SA4,
    source: commons("Portrait_of_Himba_woman_in_Namibia.jpg"),
  },
} satisfies Record<string, Media>;

// Reaction images: public-domain artworks and openly licensed photos, captioned by us. Never used on documentary slides.
const PD = "Public domain";
const meme = (file: string, alt: string, caption: string, credit: string, source: string, licence = PD): Meme => ({
  src: DIR + file,
  alt,
  caption,
  credit,
  licence,
  source: commons(source),
});
export const memes = {
  mirror: meme("meme-grumpy.jpg", "An unimpressed-looking Grumpy Cat.", "POV: the front camera opens before you’re ready.", "Gage Skidmore", "Grumpy_Cat_by_Gage_Skidmore.jpg", "CC BY-SA 3.0"),
  algorithm: meme("meme-cardsharps.jpg", "Three card players exchanging suspicious looks.", "Me: I have my own style. My algorithm: we have our own style.", "Caravaggio, The Cardsharps (c. 1594)", "Caravaggio_(Michelangelo_Merisi)_-_The_Cardsharps_-_Google_Art_Project.jpg"),
  oldPhotos: meme("meme-scream.jpg", "The figure in Munch’s The Scream holding their face.", "Finding a photo of the haircut I begged my parents for.", "Edvard Munch, The Scream (1893)", "Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg"),
  outfit: meme("meme-napoleon.jpg", "Napoleon on horseback pointing confidently ahead.", "Me wearing the outfit I like after everyone gives a different opinion.", "Jacques-Louis David, Napoleon Crossing the Alps (1801)", "David_-_Napoleon_crossing_the_Alps_-_Malmaison1.jpg"),
  shoes: meme("meme-athens.jpg", "Raphael's painting The School of Athens: philosophers arguing and pointing.", "Me trying to explain why everyone suddenly wears the same shoes.", "Raphael, The School of Athens (1509–11)", "%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"),
  returning: meme("meme-prodigal.jpg", "Rembrandt's painting of a father hugging his returning son.", "Fashion trends returning after everyone said “never again”.", "Rembrandt, The Return of the Prodigal Son (c. 1669)", "Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg"),
  filter: meme("meme-narcissus.jpg", "Caravaggio's Narcissus staring at his reflection in water.", "Me checking how I look with the new beauty filter. For the 47th time.", "Caravaggio, Narcissus (c. 1597–99)", "Narcissus-Caravaggio_(1594-96)_edited.jpg"),
  vocab: meme("meme-thinker.jpg", "Rodin's bronze statue The Thinker.", "My brain remembering the meme but forgetting the vocabulary.", "Photo: AndrewHorne; sculpture: Auguste Rodin, The Thinker", "The_Thinker,_Rodin.jpg"),
  confident: meme("meme-napoleon.jpg", "Napoleon on a rearing horse, pointing dramatically forward.", "Me making a VERY confident prediction from one photo.", "Jacques-Louis David, Napoleon Crossing the Alps (1801)", "David_-_Napoleon_crossing_the_Alps_-_Malmaison1.jpg"),
  watching: meme("meme-owl.jpg", "A little owl staring sideways with big yellow eyes.", "Me watching the video so I don't miss a single detail.", "Trebol-a (derivative: Stemo)", "Athene_noctua_(cropped).jpg", "CC BY-SA 3.0"),
  wrong: meme("meme-courbet.jpg", "Courbet's self-portrait: a young man holding his head, eyes wide open in shock.", "When your prediction sounded convincing… until the video started.", "Gustave Courbet, The Desperate Man (1843–45)", "Gustave_Courbet_-_Le_D%C3%A9sesp%C3%A9r%C3%A9_(1843).jpg"),
  quizTime: meme("meme-scream.jpg", "Munch's painting The Scream.", "When the teacher says “Quiz time. Get into teams.”", "Edvard Munch, The Scream (1893)", "Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg"),
  suspicious: meme("meme-cardsharps.jpg", "Caravaggio's The Cardsharps: card players exchanging suspicious looks.", "When your team agrees on the answer immediately. Suspicious.", "Caravaggio, The Cardsharps (c. 1594)", "Caravaggio_(Michelangelo_Merisi)_-_The_Cardsharps_-_Google_Art_Project.jpg"),
  decision: meme("meme-washington.jpg", "Washington standing heroically in a boat crossing an icy river.", "Our team going with answer B. No turning back.", "Emanuel Leutze, Washington Crossing the Delaware (1851)", "Washington_Crossing_the_Delaware_by_Emanuel_Leutze,_MMA-NYC,_1851.jpg"),
  lost: meme("meme-grumpy.jpg", "Grumpy Cat, a cat with a famously unimpressed face.", "When the other team gets the point you were SURE was yours.", "Gage Skidmore", "Grumpy_Cat_by_Gage_Skidmore.jpg", "CC BY-SA 3.0"),
  party: meme("meme-bruegel.jpg", "Bruegel's The Peasant Dance: villagers dancing happily.", "Every team after the final score. (Yes, even the last one.)", "Pieter Bruegel the Elder, The Peasant Dance (c. 1567)", "Pieter_Bruegel_the_Elder_-_The_Peasant_Dance_-_WGA3499.jpg"),
};

const opts = (...t: string[]) => t.map((text) => ({ text }));
const TF = opts("True", "False");
const LOOK = [
  "What do you notice?",
  "How might this appearance be achieved?",
  "Clothing, decoration or body modification?",
  "What might it mean in this community?",
];

/** Ten scored questions. `note` = the evidence in the video (teacher only). */
const quiz: Question[] = [
  {
    id: "q1",
    type: "choice",
    q: "According to the video, what is the main symbol of women's beauty among the Afar?",
    options: opts("Long, stretched earlobes", "Sharp, pointed teeth", "Red paste on the skin"),
    answer: 1,
    why: "The video says the main symbol of women's beauty is sharp teeth, made by chiselling.",
    note: "0:37 — “the main symbol of women's beauty in this tribe has sharp teeth which can be done by chiseling”",
    meme: memes.suspicious,
  },
  {
    id: "q2",
    type: "choice",
    q: "Why, according to the video, did Apatani nose plugs and face tattoos begin?",
    options: opts("To show that a woman was married", "To protect the face from the sun", "To make women look less attractive to raiders"),
    answer: 2,
    why: "Apatani women were seen as very beautiful, so the marks were meant to stop raiders kidnapping them.",
    note: "1:54 — “this practice was originally to appear more unattractive so that rival tribal raiders will not kidnap them”",
  },
  {
    id: "q3",
    type: "choice",
    q: "What do young Bodi men drink to grow big bellies?",
    options: opts("Cow's blood and milk", "Honey and water", "Fruit juice and tea"),
    answer: 0,
    why: "The video says they drink cow blood, or a mixture of blood and milk.",
    note: "2:30 — “men in the body tribe drink certain things such as cow blood or a concoction of blood and milk”",
  },
  {
    id: "q4",
    type: "choice",
    q: "How do Dayak women stretch their earlobes, according to the video?",
    options: opts("With one wooden plug they wear from birth", "With clay rings they change every month", "With brass weights, adding more each year"),
    answer: 2,
    why: "They start wearing brass weights young and add more weights each year.",
    note: "3:42 — “women start wearing brass weights from a young age and they also add more weights each year”",
    meme: memes.decision,
  },
  {
    id: "q5",
    type: "choice",
    q: "What is otjize, the Himba paste, made of?",
    options: opts("Ash and clay", "Butterfat and red ochre", "Honey and coconut oil"),
    answer: 1,
    why: "Otjize is a paste of butterfat and red ochre. (Ash and clay are what Bodi men use to decorate their bodies.)",
    note: "4:02 — “apply [otjize] which is a paste of butter fat and red ochre on their hair and skin on a daily basis” (captions spell it “ohgis”)",
  },
  {
    id: "q6",
    type: "match",
    q: "Match each community with the beauty feature from the video.",
    meanings: ["Long earlobes", "A big belly", "Red paste on skin and hair", "Sharp, pointed teeth", "Nose plugs and face tattoos"],
    items: [
      { expr: "Afar", answer: 3 },
      { expr: "Apatani", answer: 4 },
      { expr: "Bodi", answer: 1 },
      { expr: "Dayak", answer: 0 },
      { expr: "Himba", answer: 2 },
    ],
    why: "One point only if all five pairs are correct.",
    note: "Afar 0:37 · Apatani 1:40 · Bodi 2:25 · Dayak 3:37 · Himba 4:02",
    meme: memes.lost,
  },
  {
    id: "q7",
    type: "match",
    q: "Match each detail from the video with the community.",
    meanings: [
      "The practice stopped in the 1970s.",
      "Married men and women cover their heads.",
      "They live in light shelters that are easy to move.",
      "The longer the ears, the more important the woman.",
      "The winner is a hero for life.",
    ],
    items: [
      { expr: "Afar", answer: 2 },
      { expr: "Apatani", answer: 0 },
      { expr: "Bodi", answer: 4 },
      { expr: "Dayak", answer: 3 },
      { expr: "Himba", answer: 1 },
    ],
    why: "One point only if all five pairs are correct.",
    note: "Afar shelters 1:07 · Apatani 1970s 2:03 · Bodi hero 2:48 & 3:22 · Dayak ears 3:37 · Himba turbans 4:37",
  },
  {
    id: "q8",
    type: "choice",
    q: "True or false? Young Apatani women still wear nose plugs today.",
    options: TF,
    answer: 1,
    why: "False. The video says the practice stopped in the 1970s, so young Apatani women don't have it.",
    note: "2:03 — “it is no longer a practice since the 1970s so you will not see young apatani women with this beauty symbol anymore”",
  },
  {
    id: "q9",
    type: "choice",
    q: "True or false? Bodi men prepare for the big-belly competition for six months.",
    options: TF,
    answer: 0,
    why: "True. Young men are fed special drinks and meals for six months.",
    note: "2:36 — “young men will be fed special meals in concoctions for six months”; 2:58 “after six months…”",
  },
  {
    id: "q10",
    type: "open",
    q: "Explain “Beauty is in the eye of the beholder” in your own words.",
    model: "Different people, and different cultures, find different things beautiful. Beauty depends on the person who is looking. There is no single rule.",
    accept: [
      "Beauty depends on the person who is looking.",
      "Beauty is subjective: it is a personal opinion.",
      "Different people or cultures have different ideas of beauty.",
    ],
    note: "Taught on slides 5–6. Teacher judges a reasonable paraphrase.",
  },
];

const beauty: Lesson = {
  id: "beauty-around-the-world",
  icon: "🌍",
  kicker: "ENGLISH · VIDEO LESSON",
  title: "Beauty Around the World",
  subtitle: "Who Decides What's Beautiful?",
  summary:
    "Predict from photos, watch the first five communities in the video, then a team quiz and conversation about identity, status and belonging.",
  meta: "B1–B2 · 45–60 min · teams",
  celebration: memes.party,
  steps: [
    // ── Start (4 min)
    {
      id: "intro",
      phase: "Start",
      kind: "big",
      title: "Beauty Around the World",
      text: "Who decides what's beautiful?",
      sub: "English · B1–B2",
      notes:
        "Timing plan (≈50 min): recall 4 · big idea + vocabulary 8 · photos 7 · video + checkpoints 20–25 · team quiz 8 · reflection 3. Press N for notes, F for fullscreen, ← → to move.",
    },
    {
      id: "recall",
      phase: "Start",
      kind: "big",
      title: "Last lesson",
      text: "The Amazon rainforest and the Sateré-Mawé bullet-ant ritual",
      sub: "What did the ritual test? What did it show about growing up?",
      image: { src: "quiz/rainforest.jpg", alt: "Dense green rainforest.", credit: "בן הטבע", licence: "CC BY-SA 2.5", source: "https://commons.wikimedia.org/" },
      link: { label: "Open the Amazon lesson", href: "#/lessons/amazon-tribes" },
      notes:
        "1–2 min. Quick recall from students: courage, enduring pain, becoming an adult. Keep it brief and non-graphic. Say “some young men take part”, not “all”. Photo reused from the Amazon lesson.",
    },
    {
      id: "transition",
      phase: "Start",
      kind: "big",
      title: "Today",
      text: "Last time, we explored courage and growing up. Today, we explore beauty, identity and belonging.",
    },
    {
      id: "poll",
      phase: "Start",
      kind: "poll",
      title: "What influences our ideas of beauty most?",
      options: ["Family and friends", "Culture and traditions", "Social media", "Celebrities"],
      meme: memes.shoes,
      notes: "Hands up for each option; tap an option to count votes. Ask 2–3 students to explain their choice. No phones needed.",
    },
    // ── Big idea (4 min)
    {
      id: "proverb",
      phase: "Big idea",
      kind: "big",
      title: "The big idea",
      text: "BEAUTY IS IN THE EYE OF THE BEHOLDER.",
      sub: "beholder = the person who is looking",
      meme: memes.mirror,
      notes: "Read it together. Ask: who is the beholder? Then the next slide checks the meaning.",
    },
    {
      id: "proverb-meaning",
      phase: "Big idea",
      kind: "question",
      title: "What does it mean?",
      question: {
        id: "proverb-meaning",
        type: "choice",
        q: "Choose the best meaning.",
        options: opts("Only beautiful people can see beauty.", "Different people find different things beautiful.", "Beauty is mostly about having nice eyes."),
        answer: 1,
        why: "Beauty is subjective: it depends on the person who is looking, and on their culture.",
      },
      notes: "Simple English: what one person finds beautiful, another may not. Students will explain this in their own words in quiz question 10.",
    },
    {
      id: "talk-1",
      phase: "Big idea",
      kind: "discuss",
      title: "Let's talk",
      prompts: [
        "Who decides what is beautiful?",
        "Are beauty standards the same everywhere?",
        "Can something attractive in one culture feel unfamiliar in another?",
      ],
      starters: ["I think… because…", "In my country…", "It depends on…"],
      followUps: ["Can you give an example?", "Do you agree with your partner?"],
      meme: memes.algorithm,
      notes: "Pairs for 1 minute, then take 2–3 answers. Use “unfamiliar”, not “strange” or “weird”.",
    },
    {
      id: "talk-2",
      phase: "Big idea",
      kind: "discuss",
      title: "Trends and time",
      prompts: ["How do beauty standards change over time?", "How do social media and celebrities influence us?"],
      starters: ["When my parents were young…", "Online, people often…"],
      followUps: ["Who makes money from a new trend?", "Is that always a bad thing?"],
      meme: memes.returning,
      notes: "Optional if short of time: skip the second prompt.",
    },
    {
      id: "meme-filter",
      phase: "Big idea",
      kind: "meme",
      title: "Meanwhile, on social media…",
      meme: memes.filter,
      notes: "10-second laugh, then: Do filters change what we think is ‘normal’?",
    },
    // ── Vocabulary (4 min)
    {
      id: "vocab",
      phase: "Vocabulary",
      kind: "vocab",
      title: "Words for today",
      words: [
        { word: "beauty standard", meaning: "a shared idea of what looks attractive", example: "Beauty standards are different in different places." },
        { word: "identity", meaning: "who you are and the groups you feel part of", example: "Language is part of my identity." },
        { word: "tradition", meaning: "a custom passed from older to younger people", example: "It's a family tradition." },
        { word: "belonging", meaning: "the feeling of being accepted in a group", example: "A team shirt gives a sense of belonging." },
        { word: "status", meaning: "your position or importance in a group", example: "Expensive shoes can show status." },
        { word: "decoration", meaning: "something added to look nicer", example: "Beads are a decoration." },
        { word: "body modification", meaning: "a lasting change to the body", example: "A piercing is a body modification." },
        { word: "subjective", meaning: "based on personal opinion, not facts", example: "Beauty is subjective." },
      ],
      notes: "Drill pronunciation: iDENtity, traDItion, beLONGing, STAtus, subJECtive.",
    },
    {
      id: "vocab-match",
      phase: "Vocabulary",
      kind: "question",
      title: "Quick match",
      question: {
        id: "vocab-match",
        type: "match",
        q: "Match the words with their meanings.",
        meanings: [
          "based on personal opinion, not facts",
          "a lasting change to the body",
          "the feeling of being accepted in a group",
          "something added to look nicer",
          "a shared idea of what looks attractive",
          "your position or importance in a group",
          "a custom passed from older to younger people",
          "who you are and the groups you feel part of",
        ],
        items: [
          { expr: "beauty standard", answer: 4 },
          { expr: "identity", answer: 7 },
          { expr: "tradition", answer: 6 },
          { expr: "belonging", answer: 2 },
          { expr: "status", answer: 5 },
          { expr: "decoration", answer: 3 },
          { expr: "body modification", answer: 1 },
          { expr: "subjective", answer: 0 },
        ],
      },
      meme: memes.vocab,
      notes: "Key: beauty standard E · identity H · tradition G · belonging C · status F · decoration D · body modification B · subjective A. Not scored.",
    },
    {
      id: "starters",
      phase: "Vocabulary",
      kind: "big",
      title: "Useful sentence starters",
      list: ["I notice…", "My prediction is…", "This might represent…", "According to the video…"],
      notes: "Point at these during the photos and checkpoints.",
    },
    // ── Picture investigation (7 min)
    {
      id: "investigate",
      phase: "Photos",
      kind: "big",
      title: "Picture investigation",
      text: "Five photos. Five communities. No names yet.",
      list: LOOK,
      sub: "Everything you say now is a PREDICTION.",
      meme: memes.confident,
      notes: "About 80 seconds per photo. Students write predictions in the first column of the worksheet table or just say them.",
    },
    ...(["afar", "apatani", "bodi", "dayak", "himba"] as const).map((k, i) => ({
      id: `photo-${i + 1}`,
      phase: "Photos",
      kind: "photo" as const,
      title: `Photo ${i + 1}`,
      photo: photo[k],
      prompts: LOOK,
      notes: [
        "Teacher only — Afar (Horn of Africa). Braided hair is visible; the teeth practice is not shown. Accept any prediction.",
        "Teacher only — Apatani (Ziro Valley, India). Nose plugs are visible; tattoos are faint. Accept any prediction.",
        "Teacher only — Bodi, at the Ka'el ceremony (Omo Valley, Ethiopia). Bodies are covered in ash and clay.",
        "Teacher only — Dayak Kenyah elder (Borneo). Long earlobes.",
        "Teacher only — Himba (northern Namibia). Red otjize on skin and hair.",
      ][i],
    })),
    // ── Watch and investigate (20–25 min)
    {
      id: "how-to-watch",
      phase: "Video",
      kind: "table",
      title: "Watch and investigate",
      instructions: ["Watch", "Write keywords", "Compare with a partner", "Check together"],
      columns: ["Community", "Beauty feature or practice", "How is it achieved?"],
      rows: ["1", "2", "3", "4", "5"],
      meme: memes.watching,
      notes: "Hand out the worksheet now. We stop after the fifth community (4:44). The other five are for next lesson.",
    },
    ...checkpoints(),
    {
      id: "meme-wrong",
      phase: "Video",
      kind: "meme",
      title: "Prediction check",
      meme: memes.wrong,
      notes: "Ask: Whose prediction was closest? Which one surprised you most?",
    },
    // ── Team quiz (8 min)
    {
      id: "quiz",
      phase: "Quiz",
      kind: "big",
      title: "Team quiz",
      text: "10 questions. Agree as a team. Write your answer.",
      sub: "One point per question. Matching: all pairs correct = 1 point.",
      link: { label: "Open the team quiz", href: "#/lessons/beauty-around-the-world/quiz" },
      meme: memes.quizTime,
      notes: "Teams of 3–4. Rename teams in the quiz view. Reveal each answer, then tap the teams that got it right.",
    },
    // ── Reflection (5 min)
    {
      id: "reflect-1",
      phase: "Reflect",
      kind: "discuss",
      title: "Reflect",
      prompts: ["Which practice challenged your expectations most? Why?", "Which would feel most unfamiliar to experience personally?"],
      starters: ["I was surprised that…", "Before the video I thought… Now I think…", "It would feel unfamiliar because…"],
      followUps: ["What did you expect before the video?", "Does “unfamiliar” mean “wrong”?"],
      meme: memes.oldPhotos,
      notes: "Opinions: not scored. Keep the focus on our expectations, not on judging people.",
    },
    {
      id: "reflect-2",
      phase: "Reflect",
      kind: "discuss",
      title: "Now look at us",
      prompts: ["How might another culture view a beauty trend familiar to you?", "Can beauty practices express belonging as well as personal style?"],
      starters: ["Someone from … might think…", "This shows belonging because…"],
      followUps: ["Think of: long nails, tanning, braces, hair dye, piercings, gym culture.", "Is it a personal choice if everyone around you does it?"],
      meme: memes.outfit,
      notes: "Optional if short of time: take one prompt only.",
    },
    {
      id: "exit",
      phase: "Reflect",
      kind: "discuss",
      title: "Exit ticket",
      prompts: ["One fact I learned.", "One assumption I reconsidered.", "One question I still have."],
      write: true,
      notes: "2–3 minutes on the worksheet. Collect at the door.",
    },
  ],
  quiz,
  sources: [
    { label: "Things Around, “10 Tribes With Unusual Beauty Standards” (YouTube, 2022), timed captions", url: "https://www.youtube.com/watch?v=EBKT8MegMus", supports: "All “video says” facts, timestamps and quiz answers (0:00–4:44)." },
    { label: "Wikipedia, “Afar people”", url: "https://en.wikipedia.org/wiki/Afar_people", supports: "Afar live in Ethiopia, Djibouti and Eritrea; traditionally nomadic herders of camels, goats, sheep and cattle." },
    { label: "Eric Lafforgue (photojournalist), “Afar girl with sharpened teeth, Danakil” (Flickr)", url: "https://www.flickr.com/photos/mytripsmypics/2175570194", supports: "Documents sharpened teeth among Afar in the Afambo area. No scholarly source found for the video's “main symbol” claim." },
    { label: "M. Ferrarese, “Ugly Beautiful: The Facial Tattoos & Nose Plugs of the Apatani People”, Remote Lands (2022)", url: "https://www.remotelands.com/travelogues/ugly-beautiful/", supports: "Ziro Valley, Arunachal Pradesh; names tippei and yaping hullo; kidnap story is the popular explanation; marks also meant identity; died out from the early 1970s." },
    { label: "S. Bharadwaj, study of Apatani tattooing, Rupkatha Journal 12(5) (2020)", url: "https://rupkatha.com/V12/n5/rioc1s29n1.pdf", supports: "Academic description of Apatani tattoos and wooden nose plugs." },
    { label: "Eric Lafforgue, “(Very) fat is beautiful in Bodi tribe” (photo report, PDF)", url: "https://www.ericlafforgue.com/storage/files/pages/bodis.pdf", supports: "Ka'el at the Bodi new year in June; six months of milk and blood; elders choose the winner; fame for life." },
    { label: "Wikipedia, “Mekan (Me'en) people”", url: "https://en.wikipedia.org/wiki/Mekan_people", supports: "The Bodi are the lowland, cattle-herding Me'en/Mekan; Ka'el festival." },
    { label: "A. M. Ibnu Aqil, “Stretched earlobes: A fading Dayak tradition”, The Jakarta Post (7 Jan 2020)", url: "https://www.thejakartapost.com/news/2020/01/07/stretched-earlobes-a-fading-dayak-tradition", supports: "Telingaan aruuk in East Kalimantan; earrings were silver or iron; sign of status and beauty; young people no longer do it." },
    { label: "WWF, “The Last Long Earlobes”", url: "https://wwf.panda.org/es/?339150/The-Last-Long-Earlobes", supports: "Long earlobes among older Dayak Bahau and Kenyah in Mahakam Ulu." },
    { label: "D. Havenga et al., Scientific Reports 12:2259 (2022), PMC8831563", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8831563/", supports: "Otjize = butterfat + red ochre, often perfumed with omuzumba resin; lab tests show strong UV filtering (supports the video's sunblock claim)." },
  ],
};

/** Video segment + verified reveal for each of the first five communities, in video order. */
function checkpoints(): Lesson["steps"] {
  const c = [
    {
      key: "afar" as const,
      start: 0,
      end: 95,
      reveal: {
        name: "Afar",
        place: "Horn of Africa: Ethiopia, Eritrea and Djibouti",
        facts: [
          { label: "Video says", text: "The main sign of women's beauty is sharp, pointed teeth, made by chiselling." },
          { label: "How and when", text: "Girls have it done at puberty, as a rite of passage into womanhood." },
          { label: "Also in the video", text: "Special hair braids; herding camels, goats, sheep and cattle; light shelters that are easy to move." },
          { label: "Other sources", text: "Photographers have documented sharpened teeth in some Afar areas. Not every Afar person does this." },
        ],
      },
      check: {
        q: "According to the video, when do Afar girls have their teeth chiselled?",
        options: opts("When they reach puberty", "When they are born", "When they get married"),
        why: "0:47 — “when young girls reach puberty they will undergo a … chiseling process as a rite of passage into womanhood”.",
      },
      discuss: "The video calls this a rite of passage into womanhood. How is growing up marked in your culture, or in last lesson's Sateré-Mawé ritual?",
      notes:
        "Play 0:00–1:35 (intro + Afar). The video says “Ethiopia”; the Afar also live in Eritrea and Djibouti. Independent support for tooth sharpening is photojournalism (Afambo area), not scholarship, so present it as what the video says. The video calls it painful; don't dwell on it. Themes: identity, growing up.",
    },
    {
      key: "apatani" as const,
      start: 96,
      end: 131,
      reveal: {
        name: "Apatani",
        place: "Ziro Valley, Arunachal Pradesh, north-east India",
        facts: [
          { label: "Video says", text: "Women had dark face tattoos and a plug in each side of the nose." },
          { label: "Why", text: "Apatani women were seen as very beautiful, so the marks were meant to make them less attractive to raiders. Later, the marks became a beauty standard." },
          { label: "Today", text: "It stopped in the 1970s. Young Apatani women don't have these marks." },
          { label: "Other sources", text: "The tattoos are called tippei and the plugs yaping hullo. Many Apatani women also saw them as signs of identity and womanhood." },
        ],
      },
      check: {
        q: "According to the video, how were Apatani women seen before the practice began?",
        options: opts("As the most beautiful women among neighbouring groups", "As the best farmers in the valley", "As the strongest fighters in the region"),
        why: "1:50 — “women from this tribe were considered to be the most beautiful among the neighboring tribes”.",
      },
      discuss: "A practice can begin for one reason and later mean something else. Can you think of a fashion or tradition that changed its meaning?",
      notes:
        "Play 1:36–2:11. The video doesn't say where the Apatani live: Ziro Valley, India. The raider story is the popular explanation; present it as such. Themes: changing traditions, identity.",
    },
    {
      key: "bodi" as const,
      start: 132,
      end: 208,
      reveal: {
        name: "Bodi (Me'en)",
        place: "Omo Valley, south-west Ethiopia",
        facts: [
          { label: "Video says", text: "A big belly is a sign of male beauty." },
          { label: "How", text: "For six months, young men drink cow's blood and milk to grow bigger." },
          { label: "The ceremony", text: "Men decorate their bodies with ash and clay and walk around a sacred tree. Village elders inspect the winner's stomach." },
          { label: "Meaning", text: "The winner is a hero for life, even when he is no longer big." },
          { label: "Other sources", text: "The ceremony is called Ka'el and happens at the Bodi new year, in June. Elders measure the men to choose the winner." },
        ],
      },
      check: {
        q: "According to the video, who inspects the winner's stomach?",
        options: opts("Village elders", "The women of the village", "Visiting tourists"),
        why: "3:15 — “once the fattest man has been chosen village elders will inspect the stomach to see if he has a bright future”.",
      },
      discuss: "In this tradition, a big belly can make a man a hero. What gives people status in your school, town or online?",
      notes:
        "Play 2:12–3:28. Auto-captions write “body tribe”: the name is Bodi. Do NOT repeat the internet joke the video quotes at 2:20; body size is never the punchline. The video mentions alcohol at 3:10; not needed for the lesson. The video says “every generation”; other sources say it is yearly. Themes: status, attractiveness.",
    },
    {
      key: "dayak" as const,
      start: 209,
      end: 234,
      reveal: {
        name: "Dayak",
        place: "Borneo: Kalimantan (Indonesia) and Sarawak and Sabah (Malaysia)",
        facts: [
          { label: "Video says", text: "Long earlobes are beautiful." },
          { label: "How", text: "Women wear brass weights from a young age and add more each year." },
          { label: "Meaning", text: "The longer the ears, the more important the woman." },
          { label: "Other sources", text: "“Dayak” covers many groups; long earlobes belong to some, e.g. Kenyah. Earrings were also silver or iron. Today mostly older women have them; young people choose not to." },
        ],
      },
      check: {
        q: "According to the video, when do Dayak women start wearing the weights?",
        options: opts("From a young age", "After they get married", "When they become grandmothers"),
        why: "3:42 — “women start wearing brass weights from a young age”.",
      },
      discuss: "Long ears once showed importance. What objects or styles show importance or status today?",
      notes:
        "Play 3:29–3:54 (short!). The video doesn't say where: Borneo. The photo shows a Dayak Kenyah elder. Themes: status, choice, everyday life.",
    },
    {
      key: "himba" as const,
      start: 235,
      end: 284,
      reveal: {
        name: "Himba",
        place: "Kunene region, northern Namibia (and southern Angola)",
        facts: [
          { label: "Video says", text: "Women put a red paste called otjize on their skin and hair every day." },
          { label: "How", text: "Otjize is butterfat mixed with red ochre, a red earth colour." },
          { label: "Meaning", text: "It gives a red colour and works like a sunblock. Hair shows life stages: a girl's braids hang over her eyes; a young woman ready for marriage ties them back." },
          { label: "Other sources", text: "A 2022 lab study found the red ochre in otjize blocks UV light strongly." },
        ],
      },
      check: {
        q: "According to the video, what does a young Himba woman ready for marriage do with her dreadlocks?",
        options: opts("She ties them back", "She cuts them short", "She hides them under a hat"),
        why: "4:31 — “a teenage girl can have her dreads hanging above her eyes but young lady who is ready for marriage ties them”.",
      },
      discuss: "Otjize is beauty, protection and identity at the same time. Can one thing you wear have several meanings?",
      notes:
        "Play 3:55–4:44, then STOP before Kayan (4:45). Captions write “ohgis”: the word is otjize. The sunblock claim has lab support (Havenga et al. 2022) — don't go further than that. Themes: belonging, everyday life.",
    },
  ];
  return c.flatMap((x, i) => {
    // Correct option is written first; rotate so the answer isn't always A.
    const o = x.check.options, r = (i + 1) % 3;
    const options = [...o.slice(o.length - r), ...o.slice(0, o.length - r)];
    return [
    {
      id: `video-${i + 1}`,
      phase: "Video",
      kind: "video" as const,
      title: `Community ${i + 1}`,
      youtube: VIDEO,
      start: x.start,
      end: x.end,
      prompt: "Watch. Write keywords: the feature, and how it is achieved.",
      notes: x.notes,
    },
    {
      id: `check-${i + 1}`,
      phase: "Video",
      kind: "checkpoint" as const,
      title: `Checkpoint ${i + 1}`,
      photo: photo[x.key],
      reveal: x.reveal,
      check: { id: `check-${i + 1}`, type: "choice" as const, ...x.check, options, answer: r },
      discuss: x.discuss,
      notes: "Ask for predictions first, then reveal. Compare: whose prediction was closest? The quick check is not scored.",
    },
  ];
  });
}

export default beauty;
