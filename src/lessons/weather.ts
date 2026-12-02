import type { Form, Lesson, Media, Meme, Question, Step } from "../lesson";
import { memes as shared } from "./beauty";
import { weatherDesk } from "./weather-desk";
import { memeSources } from "../studio/sources";

// Every forecast, temperature and warning here is invented classroom practice data.
const choices = (...text: string[]) => text.map((text) => ({ text }));
const forecast: Media = {
  src: "lessons/weather/practice-forecast.svg",
  alt: "Invented practice forecast: Riga 5°C, light rain, west wind; London 12°C, cloudy; Madrid 18°C, sunny; Oslo −2°C, snow and a strong-wind warning. Schematic map, not to scale.",
  credit: "Original classroom forecast diagram; invented data", licence: "CC0", source: "lessons/weather/practice-forecast.svg",
};
const reaction = (image: Meme, caption: string): Meme => ({ ...image, caption });
const memes = {
  predict: reaction(shared.confident, "Me predicting sunshine. My umbrella: are you sure?"),
  grammar: reaction(shared.vocab, "The forecast is changing. My verb needs an -ing."),
  rehearse: reaction(shared.quizTime, "When the camera is imaginary but the nerves are real."),
  done: reaction(shared.party, "Forecast: a 100% chance of applause."),
};
export const reportOpening = [
  "Good morning! Here is today's weather forecast.",
  "In Riga, the temperature is 5°C. It is raining lightly, and the wind is blowing from the west.",
  "Tomorrow, the weather will be warmer.",
];
export const reportClosing = [
  "Winters in Latvia are usually cold, and temperatures often fall below zero.",
  "People in areas affected by heavy rain should be careful because flooding may occur.",
  "That's all for today's weather report!",
];
const tenseCheck: Question = {
  id: "model-tenses", type: "match", q: "Find the verb forms in the model report.",
  meanings: ["Present Simple", "Present Continuous", "Future / modal form"],
  items: [
    { expr: "The temperature is 5°C.", answer: 0, why: "Is describes a state now. Present Simple can describe current weather too." },
    { expr: "It is raining lightly.", answer: 1, why: "Is + raining: an action happening now." },
    { expr: "The wind is blowing from the west.", answer: 1 },
    { expr: "Winters in Latvia are usually cold.", answer: 0 },
    { expr: "Temperatures often fall below zero.", answer: 0 },
    { expr: "Tomorrow, the weather will be warmer.", answer: 2, why: "Will + be is a future form; should and may are modal verbs in the final paragraph." },
  ],
  why: "Check the verb form and meaning together. Not every sentence about today's weather needs the Present Continuous.",
};
const quiz: Question[] = [
  { id: "q1", type: "choice", q: "On our practice map, what is the weather like in Riga?", options: choices("Sunny, 18°C", "Light rain, 5°C", "Snow, −2°C"), answer: 1, why: "Riga has the rain symbol and 5°C. This is an invented forecast, not today's weather." },
  { id: "q2", type: "choice", q: "Which city has a strong-wind warning on our practice map?", options: choices("Madrid", "London", "Oslo"), answer: 2, why: "The warning symbol is next to Oslo. Snow and −2°C are also shown there." },
  { id: "q3", type: "choice", q: "Choose the best form: Right now, the wind ______ from the west.", options: choices("blow", "is blowing", "are blowing"), answer: 1, why: "The wind is singular: is + blowing. We describe an action happening now." },
  { id: "q4", type: "choice", q: "Choose the best form: In this region, it usually ______ in winter.", options: choices("snows", "snowing", "are snowing"), answer: 0, why: "Usually signals a general pattern here. Present Simple with it: snows." },
  { id: "q5", type: "choice", q: "Is “The temperature is 5°C” a correct sentence about the weather now?", options: choices("Yes: is describes a present state", "No: we must always use is being"), answer: 0, why: "Present Simple can describe a current state. Is raining describes an action; is 5°C describes a state." },
  { id: "q6", type: "match", q: "Match the weather language to its meaning.", meanings: ["Less than 0°C", "Rain falling gently", "A notice about possible dangerous weather", "Water covering land that is usually dry"], items: [{ expr: "light rain", answer: 1 }, { expr: "below zero", answer: 0 }, { expr: "flooding", answer: 3 }, { expr: "weather warning", answer: 2 }], why: "Use precise expressions in your report. All four pairs earn one team point together." },
  { id: "q7", type: "choice", q: "Heavy rain has flooded a road. Which recommendation belongs in the report?", options: choices("Walk through to check the depth", "Avoid floodwater and follow local warnings", "Drive faster through the water"), answer: 1, why: "Never walk or drive through floodwater. Follow local official instructions.", note: "National Weather Service, During a Flood: avoid floodwater and obey evacuation orders." },
  { id: "q8", type: "open", q: "Give two sentences: one about an action happening now and one about the region's usual climate.", model: "It is raining heavily now. Winters in this region are usually cold.", accept: ["One correct am/is/are + -ing sentence about current conditions.", "One sensible Present Simple sentence about a general climate pattern. Invented regions are welcome."] },
];

const steps: Step[] = [
  { id: "intro", phase: "Start", kind: "big", title: "Final Project: Weather Report", text: "Your region. Your forecast. Your weather channel.", sub: "Pairs or groups of three · create and present a 1–2 minute weather report", notes: "Assumed B1–B2, following Understanding Climate. Timing: warm-up 5 min, model and language 10, preparation 20, rehearsal 4, presentations 2 min per group, exit 3. Allow 54–62 min for 6–10 groups plus transitions. Optional review quiz: +6–8 min. All forecasts and warning examples are invented; no live weather lookup is needed." },
  { id: "recap", phase: "1 · Forecast quiz", kind: "discuss", title: "From climate expert to weather reporter", prompts: ["What is the difference between weather and climate?"], starters: ["Weather describes…", "Climate describes the usual…"], notes: "Brief recap: weather is short-term conditions; climate is typical patterns over many years. Take one example of each. The lesson home links back to Understanding Climate." },
  { id: "forecast-map", phase: "1 · Forecast quiz", kind: "map", title: "Read the practice forecast", image: forecast, legend: [{ color: "#edb940", label: "Sun", text: "sunny" }, { color: "#71869a", label: "Cloud", text: "cloudy" }, { color: "#2778bb", label: "Raindrops", text: "rainy / raining lightly" }, { color: "#3f8c9c", label: "Snowflake", text: "snowy / snowing" }, { color: "#b74f22", label: "Warning triangle", text: "possible dangerous weather" }], notes: "Give pairs 45 seconds to read all four places. Invented data, not a current or official forecast. Diagram is schematic and not to scale. Weather symbols have text equivalents; north is at the top." },
  { id: "forecast-talk", phase: "1 · Forecast quiz", kind: "discuss", title: "You are on air", prompts: ["What is the weather like, and what is the temperature in one city?", "Is it going to be windy, sunny or rainy? Are there any extreme weather warnings?"], starters: ["In…, the temperature is… degrees Celsius.", "It is… / It is raining…", "The symbols suggest it is going to be…", "There is a… warning in…"], notes: "Keep the map available in a second tab or on paper. Students use its conditions to predict likely weather, not a guaranteed outcome. Expected: Riga light rain 5°C; London cloudy 12°C; Madrid sunny 18°C; Oslo snow −2°C with a strong-wind warning." },
  { id: "map-check", phase: "1 · Forecast quiz", kind: "question", title: "Forecast quiz", question: quiz[0], meme: memes.predict },
  { id: "weather-words", phase: "2 · Model report", kind: "vocab", title: "Words for your weather channel", words: [
    { word: "temperature", meaning: "how hot or cold the air is", example: "The temperature is five degrees Celsius." },
    { word: "light rain / heavy rain", meaning: "a small amount / a large amount of rain", example: "It is raining lightly. Heavy rain is possible later." },
    { word: "wind from the west", meaning: "wind coming from the west", example: "The wind is blowing from the west." },
    { word: "below zero", meaning: "less than 0°C", example: "Temperatures often fall below zero." },
    { word: "sunny / cloudy", meaning: "with sunshine / with many clouds", example: "It is sunny in the south and cloudy in the north." },
    { word: "snowy / freezing", meaning: "with snow / very cold", example: "It is snowy in the mountains and freezing outside." },
    { word: "thunderstorm", meaning: "a storm with thunder and lightning", example: "A thunderstorm may arrive this afternoon." },
    { word: "flooding / weather warning", meaning: "water covering normally dry land / a notice about possible dangerous weather", example: "There is a warning because heavy rain may cause flooding." },
  ], notes: "Quick recall, not a separate vocabulary lesson. Say negative temperatures aloud: minus two degrees Celsius. Teach at least five usable expressions. Heavy goes with rain or snow: heavy rain." },
  { id: "model-now", phase: "2 · Model report", kind: "big", title: "Listen: today's forecast", list: reportOpening, sub: "Model script · invented forecast, not a live report", notes: "Read this and the next slide as one report. Listen first for the place, temperature, current conditions and tomorrow's prediction. The teacher's short model is a scaffold to extend, not the 1–2 minute final script." },
  { id: "model-climate", phase: "2 · Model report", kind: "big", title: "Climate, warning, sign-off", list: reportClosing, sub: "What happens now? What usually happens? What should people do?", notes: "Read to the end. Identify the general climate and possible extreme event. In their own projects, students add specific safety advice, such as avoiding floodwater." },
  { id: "tense-check", phase: "2 · Model report", kind: "question", title: "Spot the tenses", question: tenseCheck, notes: "Sort before revealing. Is 5°C: Present Simple, state now. Is raining and is blowing: Present Continuous. Are usually cold and often fall: Present Simple, climate patterns. Will be: future form. Should be and may occur: modal forms." },
  { id: "grammar", phase: "2 · Model report", kind: "big", title: "Now, usually, next", facts: [{ label: "Action now", text: "Present Continuous: It is raining. The wind is blowing. Form: am / is / are + verb-ing." }, { label: "Usual pattern", text: "Present Simple: Winters are cold. It often snows. Remember: it rains / it snows / it has." }, { label: "State now", text: "Present Simple is also correct: The temperature is 5°C. It is cloudy." }], sub: "Optional extras: Tomorrow it will be warmer. People should avoid floodwater.", notes: "Tense choice is a clue, not a mechanical weather-versus-climate rule. Include both target tenses, but do not force all current-weather sentences into the continuous." },
  { id: "grammar-practice", phase: "2 · Model report", kind: "exercise", title: "Sound like a weather reporter", exercise: { instruction: "Complete each sentence. Use each option once.", bank: ["is raining", "are falling", "snows", "is", "may", "should"], items: [
    { text: "Look outside! It ______ heavily right now.", answers: ["is raining"], why: "An action happening now: is + raining." },
    { text: "The temperatures ______ quickly at the moment.", answers: ["are falling"], why: "Plural temperatures: are + falling." },
    { text: "In this imaginary region, it usually ______ in winter.", answers: ["snows"], why: "A usual pattern: it snows." },
    { text: "At the moment, the temperature ______ 5°C.", answers: ["is"], why: "A current state can use the Present Simple." },
    { text: "Heavy rain means flooding ______ occur later.", answers: ["may"], why: "May expresses a possibility." },
    { text: "People ______ avoid floodwater.", answers: ["should"], why: "Should introduces advice." },
  ] }, meme: memes.grammar },
  { id: "safety", phase: "2 · Model report", kind: "big", title: "A warning needs useful advice", facts: [{ label: "Heavy rain → flooding", text: "Never walk or drive through floodwater. Follow local official warnings." }, { label: "Thunderstorm → lightning", text: "If you hear thunder, go into a substantial building. Stay away from windows." }, { label: "Make it clear", text: "Say what might happen, where it might happen, and what people should do." }], notes: "Based on National Weather Service guidance, linked in Sources. These are classroom examples, not official local alerts. Check advice for other hazards before students present." },
  { id: "project-brief", phase: "3 · Project preparation", kind: "big", title: "Build your weather report", text: "Pairs or groups of three · 1–2 minutes · everyone speaks", list: ["Choose a real or imaginary region and say where it is.", "Include temperature and current weather conditions.", "Use at least five weather expressions and both target tenses.", "Add one possible extreme event and at least one safety recommendation."], sub: "Use a simple map, drawings and symbols, or a news-style presentation.", link: { label: "Open the project planner", href: "#/lessons/final-weather-report/activity" }, notes: "Preparation: 20 min. An invented forecast for a real region is fine if labelled practice. For real climate claims, use previous Climate Experts notes or a reliable weather service and record the source. Imaginary regions need a coherent invented climate. Paper is enough; no accounts or slide software needed." },
  { id: "team-jobs", phase: "3 · Project preparation", kind: "big", title: "Give everyone a voice", facts: [{ label: "Pair", text: "Reporter 1: location and weather now. Reporter 2: climate, warning and advice." }, { label: "Group of three", text: "Anchor: welcome and location. Weather reporter: temperature and conditions. Safety reporter: climate, warning and advice." }, { label: "Everyone", text: "Help make the map, check the verbs and rehearse together." }], notes: "Give each student a spoken part. Jobs are flexible. Keep weather symbols large enough for the audience." },
  { id: "planner", phase: "3 · Project preparation", kind: "big", title: "Plan before you write", list: ["Minutes 0–5: choose your region, jobs and five weather expressions.", "Minutes 5–10: add temperatures, symbols and a possible extreme event.", "Minutes 10–20: write the report and check both tenses and the safety advice."], link: { label: "Open the project planner", href: "#/lessons/final-weather-report/activity" }, notes: "Typing is optional and saves on this device only. The original one-page Twinkl sheet is linked on the next slide; the added planner captures all project requirements." },
  { id: "sentence-starters", phase: "3 · Project preparation", kind: "big", title: "Your report, one sentence at a time", facts: [{ label: "Welcome + place", text: "Good morning! This is… Here is the forecast for…, in…" }, { label: "Weather now", text: "The temperature is…°C. It is… The wind is blowing from…" }, { label: "Climate + warning", text: "This region usually… Today, … may occur. People should…" }, { label: "Sign-off", text: "Thank you for watching. That's all for today's weather report!" }], link: { label: "Open the original My Weather Report sheet", href: "lessons/weather/original-weather-report.pdf" }, notes: "Original Twinkl sheet: word bank and writing space. Added planner: all final-project requirements. Student instructions in the source worksheet are lesson content, not app instructions." },
  { id: "peer-check", phase: "3 · Project preparation", kind: "discuss", title: "Swap, check, improve", prompts: ["Can another group find your two tenses, five weather expressions and useful safety advice?"], starters: ["Your Present Continuous example is…", "Your climate sentence says…", "One thing to make clearer is…"], followUps: ["Does the map agree with the report?", "Does everyone have a speaking part?"], notes: "Take 2 minutes within preparation time. Underline continuous phrases; circle a simple-tense climate sentence. Count five distinct weather expressions, not five repetitions." },
  { id: "rehearsal", phase: "3 · Project preparation", kind: "big", title: "Mic check: 1, 2… weather", list: ["Practise once aloud and time it: aim for 1–2 minutes.", "Look up, speak clearly and point to your map or symbols.", "Check place names, negative temperatures and everyone's speaking part."], sub: "Aim for a clear message. Notes are welcome.", meme: memes.rehearse, notes: "Allow 4 min. Around 100–160 words is a starting point; actual spoken timing matters more. Extend the teacher's short model with your own regional details." },
  { id: "weather-channel", phase: "4 · Weather Channel", kind: "big", title: "You're live on the Weather Channel", text: "Each group has 1–2 minutes.", list: ["Speak clearly and confidently.", "Use your weather vocabulary and both tenses.", "Show your map or symbols and make the report interesting.", "Audience: listen for the region, one climate fact and the safety advice."], notes: "Allow up to 2 minutes per group plus transitions. Continue next lesson for a large class. Record useful corrections without interrupting small errors. Applaud every group." },
  { id: "audience", phase: "4 · Weather Channel", kind: "discuss", title: "Listen like a weather editor", prompts: ["Which weather expression did the group use well? What safety advice did you hear?"], starters: ["Their region is…", "I heard the expression…", "They recommend…", "One clear part of the report was…"], notes: "Use the planner's third page for audience notes. Peer comments are supportive and ungraded." },
  { id: "success", phase: "4 · Weather Channel", kind: "big", title: "What makes a successful report?", facts: [{ label: "Content", text: "Region + location; temperature + current conditions; five weather expressions." }, { label: "Language", text: "An action now in the Present Continuous and general climate in the Present Simple." }, { label: "Safety", text: "One possible extreme event and at least one sensible recommendation." }, { label: "Delivery", text: "1–2 minutes; clear speech; everyone participates; a map, symbols or news-style delivery." }], notes: "Formative checklist: mark met / developing and give one next step. Both tenses must fit the meaning. Correct unsafe recommendations. There is no hidden project scoring formula." },
  { id: "review", phase: "Optional review", kind: "big", title: "Forecast quiz: the final check", text: "Eight short rounds about the map, language and safety.", sub: "Optional: use if time remains, or as a starter next lesson.", link: { label: "Open the team quiz", href: "#/lessons/final-weather-report/quiz/q1" }, notes: "6–8 min extra. One point per round; q6 requires all four pairs. Q8 is teacher-judged. Project quality and opinions are not automatically scored." },
  { id: "exit", phase: "Reflection", kind: "discuss", title: "Today's learning forecast", prompts: ["Write one sentence about the weather now, one about a usual climate pattern, and one useful safety recommendation."], starters: ["Right now, it is…", "In our region, it usually…", "If…, people should…"], write: true, notes: "3 min. Check a continuous action, a simple-tense climate pattern and safe advice. It is cloudy is correct, but ask for an extra -ing action to demonstrate the continuous." },
  { id: "sign-off", phase: "Finish", kind: "meme", title: "That's all for today's weather report!", meme: memes.done },
];

const form: Form = {
  title: "Weather Report", subtitle: "Final project · pairs or groups of three · 1–2 minute broadcast",
  mission: "Create a report for a real or imaginary region. Use both target tenses, at least five weather expressions, one possible extreme event and one safety recommendation.",
  footer: "Weather Channel · Final project",
  origin: "An original project supplement to the supplied one-page Twinkl worksheet. All sample forecasts are invented. Draw your map on paper or use your own slide.",
  pages: [
    { title: "Plan", blocks: [
      { title: "1. Our weather team", layout: "table", fields: [
        { id: "members", label: "Team members:" }, { id: "region", label: "Region and location:" },
        { id: "type", label: "Real or imaginary region?" }, { id: "jobs", label: "Speaking parts / jobs:" },
      ] },
      { title: "2. Forecast fact file", layout: "panels", panels: [
        { title: "Weather now", fields: [{ id: "temperature", label: "Temperature (°C):" }, { id: "conditions", label: "Current conditions and wind:" }, { id: "continuous", label: "Present Continuous sentence:" }] },
        { title: "Climate and safety", fields: [{ id: "climate", label: "Present Simple climate sentence:" }, { id: "extreme", label: "Possible extreme weather event:" }, { id: "safety", label: "Safety recommendation:" }] },
      ] },
      { title: "3. Our language and map", layout: "lines", fields: [
        { id: "expressions", label: "Our five weather expressions:" },
        { id: "map-plan", label: "Map plan: places + weather symbols:" },
        { id: "source", label: "Climate source / invented climate:" },
      ], note: "For real climate facts, use your Climate Experts notes or a reliable weather service. Label invented forecasts as practice. Check that your map and spoken report agree." },
    ] },
    { title: "Script + rehearsal", blocks: [
      { title: "4. Write your broadcast", layout: "list", items: [
        "Welcome + region: Good morning! Here is the forecast for…, in…",
        "Weather + climate: It is… The wind is blowing… This region usually…",
        "Warning + advice + sign-off: … may occur. People should… Thank you for watching!",
      ] },
      { layout: "lines", fields: [{ id: "script", label: "Our weather report:", lines: 8 }], note: "Add regional details to make it your own. Rehearse aloud: spoken timing, not word count, decides whether it fits 1–2 minutes." },
      { title: "5. Ready to go on air?", layout: "checklist", fields: [
        { id: "check-place", label: "We name our region and say where it is." },
        { id: "check-now", label: "We include temperature and current weather conditions." },
        { id: "check-words", label: "We use at least five different weather expressions." },
        { id: "check-continuous", label: "We use the Present Continuous for an action happening now." },
        { id: "check-simple", label: "We use the Present Simple for general climate information." },
        { id: "check-safety", label: "We include a possible extreme event and a safety recommendation." },
        { id: "check-delivery", label: "Everyone speaks clearly; we use a map, symbols or news-style delivery." },
        { id: "check-time", label: "We have timed a rehearsal: our report lasts 1–2 minutes." },
      ] },
      { layout: "inline", fields: [{ id: "timing", label: "Rehearsal time" }, { id: "improvement", label: "One thing to improve" }] },
    ] },
    { title: "Audience + reflection", blocks: [
      { title: "6. Listen to the Weather Channel", intro: "Record short notes for three reports. Give specific, kind feedback.", layout: "panels", panels: [1, 2, 3].map((i) => ({ title: `Report ${i}`, fields: [
        { id: `audience-${i}-region`, label: `Report ${i}: region / team` },
        { id: `audience-${i}-word`, label: `Report ${i}: weather expression` },
        { id: `audience-${i}-advice`, label: `Report ${i}: safety advice` },
        { id: `audience-${i}-praise`, label: `Report ${i}: one thing done well` },
      ] })) },
      { title: "7. Today's learning forecast", layout: "lines", fields: [
        { id: "exit-now", label: "An action happening now:" },
        { id: "exit-usually", label: "A usual climate pattern:" },
        { id: "exit-advice", label: "One useful safety recommendation:" },
      ], note: "Use the Present Continuous for the action and the Present Simple for the climate pattern. Opinions and peer feedback are not automatically scored." },
    ] },
  ],
};

const weather: Lesson = {
  id: "final-weather-report", subject: "english", icon: "🌦️", cover: { art: "forecast" }, kicker: "English · Final project", title: "Final Project: Weather Report",
  subtitle: "Live in 60: Weather Desk",
  summary: "Catch a bluffing reporter, build your own forecast map, pack for a changing forecast, combine three secret newsroom cards, survive breaking weather and go live for 1–2 minutes.",
  meta: "B1–B2 · 55–60 min · pairs / threes", steps, quiz, form, studio: weatherDesk,
  related: [{ id: "understanding-climate", label: "Previous lesson: Understanding Climate" }],
  celebration: memes.done, theme: { "--accent": "#287c9a", "--accent-light": "#e4f1f6" },
  credits: ["Teacher-supplied outline and model report; supplied Twinkl worksheet used as a reference. Forecast figures and warnings are invented classroom examples."],
  sources: [
    { label: "British Council: Present tense", url: "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-tense", supports: "Present tense forms; a current state can use the Present Simple." },
    { label: "British Council: Present continuous", url: "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-continuous", supports: "Actions in progress: am/is/are + verb-ing." },
    { label: "National Weather Service: During a Flood", url: "https://www.weather.gov/safety/flood-during", supports: "Avoid floodwater and follow official instructions." },
    { label: "National Weather Service: Lightning Tips", url: "https://www.weather.gov/safety/lightning-tips", supports: "Seek substantial shelter when thunder is heard; stay away from windows." },
    { label: "Supplied My Weather Report worksheet (Twinkl)", url: "lessons/weather/original-weather-report.pdf", supports: "Original one-page word bank and writing space; added project planner is an original supplement." },
    { label: "Teacher's Google Drive worksheet link", url: "https://drive.google.com/file/d/1ahXJg1L8lrA0nLan4TV-oFlwkEkbMM4A/view?usp=sharing", supports: "Downloaded and checked: same worksheet text as the attachment." },
    { label: "Teacher's Pinterest reference", url: "https://uk.pinterest.com/pin/380554237246605988/", supports: "Image could not be retrieved; lesson uses an original local practice diagram instead." },
    { label: "Northbay Isle map and forecast data", url: "#/lessons/final-weather-report/lesson/desk", supports: "Original drawing; every place, temperature, warning and scenario is invented classroom data, not a live forecast." },
    ...memeSources(weatherDesk),
  ],
};
export default weather;
