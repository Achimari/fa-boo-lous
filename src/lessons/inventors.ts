import type { Form, Lesson, Question, Step } from "../lesson";
import { inventionMemes as memes, inventionPhotos as photos } from "./inventors-media";

const choice = (id: string, q: string, options: string[], answer: number, why: string): Question => ({
  id, type: "choice", q, options: options.map(text => ({ text })), answer, why,
});
const cards = [
  { word: "telephone", image: photos.telephone }, { word: "light bulb", image: photos.bulb },
  { word: "airplane", image: photos.airplane }, { word: "computer", image: photos.computer },
];
const wordFamily: Question = {
  id: "word-family", type: "match", q: "Person, action or thing?",
  meanings: ["person 👤", "action 🛠️", "thing 🎁"],
  items: [{ expr: "invent", answer: 1 }, { expr: "invention", answer: 2 }, { expr: "inventor", answer: 0 }],
  why: "An inventor is a person. Invent is the action. An invention is the new thing.",
};
const peopleMatch: Question = {
  id: "people-match", type: "match", q: "Match the inventor to the work.",
  meanings: ["a paper-bag machine", "a practical telephone", "a better light bulb"],
  items: [{ expr: "Alexander Graham Bell", answer: 1 }, { expr: "Thomas Edison and his team", answer: 2 }, { expr: "Margaret Knight", answer: 0 }],
  why: "Bell: telephone. Edison and his team: improved the light bulb. Knight: a machine for making paper bags.",
  note: "Smithsonian Bell collection; NPS Edison biography; National Inventors Hall of Fame, Margaret Knight. Avoid saying Edison invented electric light on his own or Knight invented all paper bags.",
};
const didCheck = choice("did-invent", "What did he ______?", ["invented", "invent", "invents"], 1, "Use did + invent. Answer: He invented the telephone. Who invented…? has no did because who is the subject.");
const quiz: Question[] = [
  choice("q-person", "An inventor is…", ["a new thing", "a person with new ideas", "a sandwich"], 1, "An inventor is a person who creates something new."),
  choice("q-phone", "What did Bell invent?", ["a robot cat", "a telephone", "a flying pizza"], 1, "He invented a practical telephone. Many people helped develop telephones."),
  choice("q-was", "Yesterday, she ______ an inventor in our story.", ["is", "was", "invent"], 1, "She was… talks about the past. She is… talks about now."),
  choice("q-invented", "He ______ a robot in our story.", ["invented", "was", "invents yesterday"], 0, "He invented… tells us what he created in the past."),
  { ...didCheck, id: "q-did" },
  choice("q-knight", "What did Margaret Knight invent?", ["the moon", "every paper bag", "a machine for making paper bags"], 2, "She invented a machine that cut, folded and glued flat-bottomed paper bags."),
  choice("q-edison", "Edison worked with a team. They…", ["improved the light bulb", "invented the Sun", "made the first bird"], 0, "They developed a practical light bulb. Earlier inventors also worked on electric light."),
  { id: "q-say", type: "open", q: "Tell us about your silly invention!", model: "I was an inventor. I invented a flying school bag.", accept: ["I was an inventor + I invented a named invention.", "Teacher listens for meaning and both target forms. Accept a drawn invention and supported oral answer."] },
];

const wordSpecs = [
  ["inventor", "a person who makes something new", "He was an inventor.", memes.inventor, "Mime thinking, then shout IDEA! Tap inventor in Voice memes; echo in a robot voice."],
  ["invent", "to make something new", "I invent new things.", memes.invent, "Mime building. Say invent, then invented. Invented has an extra syllable: in-VEN-tid (/ɪnˈventɪd/)."],
  ["invention", "a new thing someone made", "My invention was a robot.", memes.invention, "Point to a pretend new gadget. Learners point to the person for inventor, hands for invent, object for invention."],
  ["telephone", "a thing we use to talk to someone far away", "He invented a telephone.", memes.telephone, "Make a hand telephone. Teacher: Hello? Children: telephone! Accept phone. The warm-up phone is later than Bell's prototype."],
  ["light bulb", "a thing that gives us light", "The light bulb was useful.", memes.bulb, "Open fingers like a light turning on. Say light bulb quietly, loudly, like a robot. Do not touch real bulbs or sockets."],
  ["airplane", "a machine that flies", "The airplane was amazing.", memes.airplane, "Stretch arms; seated arm movements are equally welcome. Accept aeroplane or plane. Photo is the Wright Flyer at its first flight in 1903."],
] as const;

const steps: Step[] = [
  { id: "intro", phase: "Hello, inventors!", kind: "big", title: "Amazing People", text: "Inventors & inventions", sub: "Look. Say. Play. Make something amazing!", meme: memes.hook,
    notes: "Lesson 1. Assumption: ages about 7–10, beginner / A1, teacher-led, 45 minutes. Core plan: hook 4, vocabulary 8, picture/mime games 4, history + optional viewing 6, grammar 6, detective match 4, drawing 8, sharing 3, exit 2 = 45. Optional quiz +6–8 and bonus challenges are outside core time. Materials: A4 paper, pencils, optional paper bag and safe unplugged telephone. No learner accounts." },
  { id: "picture-detective", phase: "1 · Look & play", kind: "picture-game", title: "Picture detectives", cards,
    notes: "2 minutes. Name the four pictures; accept single words. Phone, light bulb, airplane and computer. Show words if needed. Give ten seconds to remember, hide one, ask what is missing; repeat later for retrieval. The old airplane is still an airplane. These images replace outline attachments 4–6, which were not supplied." },
  { id: "no-phone", phase: "1 · Look & play", kind: "discuss", title: "Oh no! No phones!", prompts: ["What do you use every day?"], starters: ["I use a…", "No phone? I can…"], meme: memes.hook,
    notes: "2 minutes. Mime a world without phones, then let pairs speak for 30 seconds. Optional: could you live without a computer? Which invention is most useful? Accept opinions. Transition: People made these things. Today we meet inventors." },
  ...wordSpecs.map(([word, meaning, example, meme, action]): Step => ({ id: `word-${word.replaceAll(" ", "-")}`, phase: "2 · Say the meme", kind: "big", title: word, text: meaning, sub: example, meme,
    notes: `About 1 minute. ${action} Show the picture and read the caption. Children say the target word with the gesture, then a short sentence. Voice memes: enable microphone deliberately, or tap the word. Tap works offline. Recast kindly; no speed penalty.` })),
  { id: "word-family", phase: "2 · Say the meme", kind: "question", title: "Three word cousins", question: wordFamily,
    notes: "2 minutes. Everyone points: person = self; action = building hands; thing = imaginary gadget. Then choose the three matches. Ask why before reveal. Inventor/invention do not both mean invent." },
  { id: "mime-machine", phase: "3 · Move & remember", kind: "big", title: "Mime machine!", text: "No talking. Show an invention!", list: ["One person mimes.", "Friends guess the word.", "Swap!"], sub: "A telephone? A light bulb? An airplane?",
    notes: "2 minutes. In pairs: 20 seconds per mime, swap twice. Everyone can use seated gestures. Learners can show a picture instead if they prefer. Revisit picture-detective for two memory rounds if you have a spare minute." },
  { id: "bell", phase: "4 · Meet amazing people", kind: "big", title: "Meet Alexander Graham Bell", text: "He was an inventor.", sub: "He invented a practical telephone.", image: photos.bell,
    notes: "1 minute. Teacher reads; children echo was and invented. Practical = it worked for people. Bell received a telephone patent in 1876; many inventors contributed to telephone development. He did not invent smartphones. Source: Smithsonian Experimental Telephone. Ask: Who invented a telephone? Bell did / Bell invented a telephone." },
  { id: "edison", phase: "4 · Meet amazing people", kind: "big", title: "Meet Thomas Edison", text: "He was famous.", sub: "He and his team improved the light bulb.", image: photos.edison,
    notes: "1 minute. Famous = many people know your name. Improved = made better. Say: Many people worked on light bulbs. Edison and his team made one that worked well for homes. Do not teach Edison invented the light bulb as a sole-inventor fact. Source: NPS Edison biography. Famous and improved are supported recognition words." },
  { id: "knight", phase: "4 · Meet amazing people", kind: "big", title: "Meet Margaret Knight", text: "She was an inventor.", sub: "She invented a machine for making paper bags.", image: photos.knight,
    notes: "1 minute. Hold up a paper bag or fold a sheet into a pretend bag. Machine = a thing that does a job. Knight's machine cut, folded and glued flat-bottomed paper bags. She did not invent every paper bag. Source: National Inventors Hall of Fame. Ask: Was she an inventor? Yes! What did she invent? A paper-bag machine." },
  { id: "watch", phase: "4 · Watch & spot", kind: "video", title: "Watch & spot: the telephone", youtube: "VNbFLCZ9KEY", start: 0, end: 60,
    prompt: "Watch for one minute. Mime a telephone when you see one!",
    notes: "Optional, 1 minute viewing + 2 minutes to predict and share. Web-found Peekaboo Kidz / Dr Binocs telephone video. Title and topic confirmed by search; playback, transcript and exact opening content could not be verified in this environment. This is a teacher-chosen 60-second watch limit, not a verified story boundary. Preview and choose a suitable one-minute section before class, mute if useful. If it does not load, show the local telephone photo and mime a call. No quiz answer relies on this video. Additional videos and the supplied original URL are on Sources." },
  { id: "video-spot", phase: "4 · Watch & spot", kind: "discuss", title: "Show us what you spotted", prompts: ["What did you see? Point or say one word."], starters: ["A telephone!", "I saw…"],
    notes: "Optional 1 minute within the viewing allocation. Accept any true observed detail, pointing or gesture. Do not require untaught historical facts. If teaching offline, ask what students notice in the telephone photograph instead." },
  { id: "now-past", phase: "5 · Time machine", kind: "big", title: "Now → in the past", text: "He is an inventor. → He was an inventor.", list: ["She is famous. → She was famous.", "He invents things. → He invented things."], meme: memes.grammar,
    notes: "2 minutes. Point forward for now and behind for past. Chant was / invented. Invented = invent + ed; /ɪd/ ending. Keep explanation to one sentence: We use was and invented to talk about the past. Avoid teaching helped as an extra target in the first lesson." },
  { id: "time-machine", phase: "5 · Time machine", kind: "question", title: "One finger NOW • two fingers PAST", question: choice("time-vote", "He was an inventor.", ["NOW ☝️", "PAST ✌️"], 1, "Was tells us about the past."),
    notes: "1 minute. Everyone shows fingers before screen selection. Follow with: She is famous (one); She was famous (two); He invented a robot (two); He invents things (one). No standing or jumping required." },
  { id: "who-what", phase: "5 · Time machine", kind: "big", title: "Who? What?", text: "Who invented a telephone?", list: ["Bell invented a telephone.", "What did he invent?", "He invented a telephone."], sub: "WHO = person 👤 • WHAT = thing 🎁",
    notes: "1 minute. Teacher asks WHO, children point to Bell. Teacher asks WHAT, children mime a phone. Subject question Who invented…? needs no did. What did he invent? uses did + base form. Explain through two chunks, without a long grammar lecture." },
  { id: "did-invent", phase: "5 · Time machine", kind: "question", title: "Catch the grammar gremlin!", question: didCheck, meme: memes.grammar,
    notes: "1 minute. Say all three options in a silly robot voice. Learners vote, then reveal. Do not model did invented as correct. Chant: What did he invent? He invented a telephone." },
  { id: "repair", phase: "5 · Time machine", kind: "exercise", title: "Fix the time machine", exercise: { instruction: "Say it first. Then choose or type the missing word.", bank: ["was", "invented", "invent"], items: [
    { text: "She ______ an inventor.", answers: ["was"] },
    { text: "He ______ a robot yesterday.", answers: ["invented"] },
    { text: "What did she ______?", answers: ["invent"] },
  ] }, notes: "1 minute. Oral first. Teacher can type class answers. Check after three answers; repair together. This is practice, not a team quiz score." },
  { id: "people-match", phase: "6 · Invention detectives", kind: "question", title: "Who worked on what?", question: peopleMatch,
    notes: "2 minutes. Matching replaces the Twinkl activity locally. Read each name; pairs agree. Keep the three portrait slides available from the overview. Edison = improved, Knight = a machine, Bell = a practical telephone." },
  { id: "detective-talk", phase: "6 · Invention detectives", kind: "discuss", title: "Inventor interviews", prompts: ["Ask about Bell. Swap roles. Then try Knight!"], starters: ["Who was he?", "He was an inventor.", "What did he invent?", "He invented…"],
    notes: "2 minutes. A asks, B answers; swap after 30 seconds. Point at a portrait for support. Bell: a practical telephone. Knight: a machine for making paper bags. For Edison use What did he improve? only as a stretch." },
  { id: "silly-invention", phase: "7 · Invent something!", kind: "poll", title: "Pick a silly invention!", options: ["🎒 A flying school bag", "🤖 A sock-finding robot", "🍕 A pizza umbrella", "✨ My own idea!"],
    notes: "1 minute within making time. Vote by hands or taps; students may choose their own idea. Tell a pretend past story: Yesterday, I was an inventor. I invented a pizza umbrella. This is imagination, not history." },
  { id: "make", phase: "7 · Invent something!", kind: "big", title: "Your invention lab", text: "Draw it. Name it. Tell us!", list: ["I was an inventor.", "I invented ______."], sub: "Extra: My invention was funny / clever / useful.", meme: memes.invention,
    notes: "7 minutes plus the previous vote = 8. Use project sheet page 1. Allow drawing for most of the time. Minimum: named drawing + two spoken sentences; copy writing optional. Challenge: It helped people find their socks. Do not insist beginners independently produce helped + object + infinitive. Quiet pair rehearsal before presenting." },
  { id: "share", phase: "8 · Invention show", kind: "discuss", title: "Welcome to the invention show!", prompts: ["Show your drawing. Tell a partner what you invented."], starters: ["I was an inventor.", "I invented…", "My invention was…"], meme: memes.famous,
    notes: "3 minutes. Pairs share simultaneously, then invite two volunteers. Audience mimes their favourite invention; feedback: Great idea! Funny! Useful! Avoid elimination or ranking children's drawings. Use project sheet page 2 for listeners." },
  { id: "exit", phase: "9 · You did it!", kind: "discuss", title: "Your inventor passport", prompts: ["Say one new word and one sentence about the past."], starters: ["inventor / invent / invention", "He was… / She was…", "He invented… / I invented…"], meme: memes.done,
    notes: "2 minutes. Each child says, points to or draws a word, then completes one supported past sentence. Success: distinguishes person/action/thing, recognises an invention, uses was and invented with support. Optional separate quiz: eight rounds, +6–8 minutes; one point per round, last judged by teacher." },
];

const form: Form = {
  title: "My amazing invention", subtitle: "Amazing People · Lesson 1", mission: "Draw something new. Give it a name. Tell your partner!", footer: "English inventor lab · drawing and spoken answers are welcome",
  pages: [
    { title: "Inventor lab", blocks: [
      { layout: "inline", fields: [{ id: "name", label: "My name" }, { id: "invention-name", label: "My invention's name" }] },
      { layout: "drawing", title: "Draw your invention", intro: "Use this space on your printed sheet." },
      { layout: "lines", intro: "I was an inventor.", fields: [{ id: "invented", label: "I invented…", lines: 2 }, { id: "description", label: "Extra: My invention was…", hint: "funny / clever / useful", lines: 1 }, { id: "helped", label: "Challenge: It helped people…", hint: "find their socks / carry a bag / clean a room", lines: 1 }] },
      { layout: "checklist", fields: [{ id: "check-draw", label: "I drew my idea." }, { id: "check-name", label: "I gave it a name." }, { id: "check-was", label: "I said: I was an inventor." }, { id: "check-invented", label: "I said: I invented…" }] },
    ] },
    { title: "Listen, say, remember", blocks: [
      { layout: "table", title: "Whose idea did you like?", fields: [{ id: "friend", label: "My partner's name" }, { id: "friend-invention", label: "My partner invented…" }] },
      { layout: "lines", title: "Word cousins", intro: "Use: inventor • invent • invention", fields: [{ id: "person", label: "A person", lines: 1 }, { id: "action", label: "The action", lines: 1 }, { id: "thing", label: "The thing", lines: 1 }] },
      { layout: "lines", title: "My exit ticket", fields: [{ id: "word", label: "One word I remember", lines: 1 }, { id: "past", label: "One sentence: He / She was… OR I invented…", lines: 2 }] },
    ] },
  ],
};

const lesson: Lesson = {
  id: "inventors-and-inventions", subject: "english", icon: "💡", cover: { art: "bulb" }, kicker: "AMAZING PEOPLE · LESSON 1", title: "Inventors & Inventions",
  subtitle: "Little ideas. Amazing inventions.", summary: "A playful first inventor lesson: picture detectives, say-the-meme vocabulary, mimes, a time machine and your own silly invention.",
  meta: "A1 · ages 7–10 (assumed) · 45 min + optional quiz", steps, quiz, form,
  theme: { "--accent": "#28704b", "--accent-dark": "#19492f", "--paper": "#fffdf2" }, celebration: memes.done,
  sources: [
    { label: "Smithsonian: Bell's Experimental Telephone", url: "https://www.si.edu/es/object/nmah_689864", supports: "Bell's telephone patent, 7 March 1876. Child-facing wording: invented a practical telephone; many people contributed. Supports Bell slide and quiz q-phone. The museum explicitly notes other telephone inventors." },
    { label: "National Park Service: Edison biography", url: "https://www.nps.gov/edis/learn/historyculture/edison-biography.htm", supports: "Edison and his laboratory developed a practical incandescent light and electrical system; earlier experimenters existed. Supports the improved wording on the Edison slide, matching and q-edison." },
    { label: "National Inventors Hall of Fame: Margaret Knight", url: "https://www.invent.org/inductees/margaret-e-knight", supports: "Knight invented an automatic machine to cut, fold and glue flat-bottomed paper bags. Supports Knight slide, matching and q-knight. Not the claim that she invented every paper bag." },
    { label: "National Park Service: Four Powered Flights", url: "https://www.nps.gov/places/3-four-powered-flights.htm", supports: "Wright brothers' controlled, sustained powered flights on 17 December 1903. Context for airplane photograph. Extension only; not a required plural-grammar target." },
    { label: "Who Invented Telephone? · Peekaboo Kidz / Dr Binocs", url: "https://www.youtube.com/watch?v=VNbFLCZ9KEY", supports: "Web-found alternative, topic and title confirmed from indexed YouTube description, 27 November 2026. Opening 60 seconds offered as a short optional viewing limit, not a verified story segment. Full playback and transcript not verified; teacher previews. No assessment depends on it." },
    { label: "Invention of BULB · Peekaboo Kidz / Dr Binocs", url: "https://www.youtube.com/watch?v=XWWgDn0C6DA", supports: "Optional alternative video found on the web. Title/topic verified from indexed creator page; full viewing not verified. Teacher previews and selects up to one minute; keep the Edison teamwork clarification. Do not show all alternatives in the 45-minute lesson." },
    { label: "The Invention of Airplanes · Dr Binocs", url: "https://www.youtube.com/watch?v=NpqU3eSeS1c", supports: "Optional extra for another day: creator's indexed description concerns aviation history. Title/topic verified; playback/transcript not verified. Mime wings while watching a teacher-previewed short section." },
    { label: "Teacher-supplied original video", url: "https://www.youtube.com/watch?v=vjnASx3iyRI", supports: "Preserved from the brief. Retrieval failed and title, content and timing remain unverified. Teacher may use after preview; core lesson works without it." },
    { label: "Teacher-supplied Twinkl matching activity", url: "https://www.twinkl.com/go/resource/inventors-and-inventions-interactive-matching-activity-jp-e-1732618918", supports: "Optional original reference. Page not retrievable for verification; access may require an account. The lesson includes its own local matching exercise with sourced answers." },
    { label: "Baamboozle: Inventions · game 18725", url: "https://www.baamboozle.com/game/18725", supports: "Web-found primary-level game; indexed preview checked 27 November 2026. Use only the telephone and light-bulb picture-naming prompts as optional retrieval. The preview also contains oversimplified inventor/date claims, so do not use the entire deck as a factual answer key. The app's eight-round quiz is aligned with this lesson and works locally." },
    ...Object.entries(photos).map(([key, p]) => ({ label: `Image: ${key} · ${p.credit}`, url: p.source!, supports: `${p.licence}. Downloaded to ${p.src}; unchanged apart from source thumbnail resizing. Full licence links in asset-manifest.json.` })),
    ...Object.entries(memes).map(([key, m]) => ({ label: `Meme: ${key} · ${m.credit}`, url: m.source!, supports: `${m.licence}. Existing local reaction image with original lesson caption: “${m.caption}”. Caption added as separate text; no change to source image. Same images power speech-triggered pop-ups. Licence links in asset-manifest.json.` })),
    { label: "Local image and meme licence manifest", url: "lessons/inventors/asset-manifest.json", supports: "Filenames, source pages, authors, download/reuse status, changes and licence URLs. Checked 27 November 2026. Images work offline; videos and browser speech recognition may need internet." },
  ],
};
export default lesson;
