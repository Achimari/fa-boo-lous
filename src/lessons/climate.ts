import type { Fact, Form, Lesson, Media, Meme, Question, ResearchCard, Step } from "../lesson";
import { memes as shared } from "./beauty";

/*
 * Understanding Climate: weather vs climate, five climate groups, Present Simple for typical conditions.
 *
 * Video: "Understanding Climates | Educational videos for kids!" by Twinkl South Africa
 * (YouTube ZautGpisgTo, 3:07, 17 Sep 2025). Every "the video says" line was checked against the
 * video's timed captions and frames (retrieved 13 Nov 2026). The video names FOUR types (tropical,
 * desert, temperate, polar); "continental" appears only on its band map at 2:28.
 *
 * Classification: the five Köppen main groups (Met Office "Climate zones"), mapped from Beck et al.
 * (2023) 1991–2020 data, which uses the 0 °C boundary between C and D. On that map all of Latvia is
 * Dfb (continental). Climate figures are 1991–2020 normals from national weather services, read from
 * the Wikipedia climate tables listed in `sources`.
 */

const VIDEO = "ZautGpisgTo";
const DIR = "lessons/climate/";
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const opts = (...t: string[]) => t.map((text) => ({ text }));
const WC = opts("Weather", "Climate");
const GROUPS = ["Tropical", "Dry", "Temperate", "Continental", "Polar"];

const photo = {
  tropical: {
    src: DIR + "tropical.jpg",
    alt: "Aerial view of thick green rainforest stretching to the horizon, with a wide river.",
    credit: "James Martins",
    licence: "CC BY 3.0",
    source: commons("Amazon_rainforest_manaus_APA_Margem_Esquerda_do_Rio_Negro_-_panoramio.jpg"),
  },
  dry: {
    src: DIR + "dry.jpg",
    alt: "Golden sand dunes under a clear sky in the Sahara, Algeria.",
    credit: "Fiontain",
    licence: "CC BY-SA 4.0",
    source: commons("Algeria_Sahara_Desert_Photo_From_Drone_5.jpg"),
  },
  temperate: {
    src: DIR + "temperate.jpg",
    alt: "A child on a sandy beach with waves; flat-topped Table Mountain behind, Cape Town.",
    credit: "South African Tourism",
    licence: "CC BY 2.0",
    source: commons("Table_Mountain_from_Blouberg,_South_Africa_(4028515275).jpg"),
  },
  continental: {
    src: DIR + "continental.jpg",
    alt: "A snowy park in Riga, Latvia: bare trees, white paths and a frozen canal.",
    credit: "Lee Vilenski",
    licence: "CC BY-SA 4.0",
    source: commons("Snowed_areas_of_Riga,_Latvia.jpg"),
  },
  polar: {
    src: DIR + "polar.jpg",
    alt: "A blue-white iceberg in icy water, with snow-covered mountains behind, Antarctica.",
    credit: "Liam Quinn",
    licence: "CC BY-SA 2.0",
    source: commons("Iceberg_in_Paradise_Harbour,_Antarctica_(6087379161).jpg"),
  },
} satisfies Record<string, Media>;

const map: Media = {
  src: DIR + "koppen-5-groups.png",
  alt: "World map coloured by five climate groups. Labels and the legend name each group.",
  credit:
    "Re-coloured into five main groups from “Köppen-Geiger Map v2 World 1991–2020” by Beck, H.E. et al. (2023), Scientific Data, doi:10.1038/s41597-023-02549-6",
  licence: "CC BY 4.0",
  source: commons("Koppen-Geiger_Map_v2_World_1991–2020.svg"),
};

// Reaction images: public-domain art and openly licensed photos, captioned by us. Never on documentary slides.
const art = (file: string, alt: string, caption: string, credit: string, source: string, licence = "Public domain"): Meme => ({
  src: DIR + file,
  alt,
  caption,
  credit,
  licence,
  source: commons(source),
});
const memes = {
  forecast: art(
    "meme-caillebotte.jpg",
    "Caillebotte's painting of people with umbrellas on a rainy Paris street.",
    "The weather forecast: bring options.",
    "Gustave Caillebotte, Paris Street; Rainy Day (1877)",
    "Gustave_Caillebotte_-_Paris_Street;_Rainy_Day_-_Google_Art_Project.jpg",
  ),
  oneDay: { ...shared.vocab, caption: "One cold day: “Is this the climate now?” Thirty years of data: “No. That's the weather.”" },
  packing: art(
    "meme-suitcase.jpg",
    "An overflowing suitcase stuffed with clothes, shoes and toys.",
    "Me packing for every possible season.",
    "Familydestinationsguide.com Images",
    "Suitcase_Overflowing_When_Packing.jpg",
    "CC BY 2.0",
  ),
  continental: { ...shared.watching, caption: "Me waiting for the video to say “continental”. (Spoiler: it's only on the map.)" },
  parasol: art(
    "meme-monet.jpg",
    "Monet's painting of a woman holding a parasol in a windy, sunny field.",
    "Me bringing sunglasses AND an umbrella. Just in case.",
    "Claude Monet, Woman with a Parasol (1875), National Gallery of Art",
    "Claude_Monet,_Woman_with_a_Parasol_-_Madame_Monet_and_Her_Son,_1875,_NGA_61379.jpg",
    "CC0",
  ),
  source: art(
    "meme-wanderer.jpg",
    "Friedrich's painting of a man standing proudly on a rock above a sea of fog.",
    "Our group after finding ONE reliable source.",
    "Caspar David Friedrich, Wanderer above the Sea of Fog (c. 1818)",
    "Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg",
  ),
  nerves: { ...shared.quizTime, caption: "When it's our group's turn to present." },
  thirdS: { ...shared.confident, caption: "When you remember the third-person “s” before submitting." },
  decision: { ...shared.decision, caption: "Our team choosing an answer. No turning back." },
  party: { ...shared.party, caption: "Every team after the final score. Forecast: 100% celebration." },
};

/** Map pins: equirectangular image cropped to 84°N … 80°S. */
const pin = (lat: number, lon: number, label: string, left = false) => ({
  x: +(((lon + 180) / 360) * 100).toFixed(1),
  y: +(((84 - lat) / 164) * 100).toFixed(1),
  label,
  left,
});

const g = (text: string): Fact => ({ label: "Say it", text });

/* ───────── Scored quiz: 3 weather/climate · 3 video · 2 matching · 4 tense ───────── */
const quiz: Question[] = [
  {
    id: "q1",
    type: "choice",
    q: "Weather or climate? “There is a thunderstorm over Riga this afternoon.”",
    options: WC,
    answer: 0,
    why: "One afternoon is a short period, so this is weather.",
  },
  {
    id: "q2",
    type: "choice",
    q: "Weather or climate? “Singapore gets rain in every month of the year.”",
    options: WC,
    answer: 1,
    why: "A pattern over many years is climate. In the 1991–2020 averages, every month in Singapore has more than 100 mm of rain.",
    note: "Singapore 1991–2020 normals (National Environment Agency): lowest month February 105 mm.",
  },
  {
    id: "q3",
    type: "choice",
    q: "Weather or climate? “This week is unusually warm for November in Riga.”",
    options: WC,
    answer: 0,
    why: "It is about this week, so it is weather. “Unusually warm” compares this week with the climate (what is usual).",
  },
  {
    id: "q4",
    type: "choice",
    q: "According to the video, where is there a temperate climate?",
    options: opts("Antarctica", "The Sahara Desert", "Parts of South Africa"),
    answer: 2,
    why: "The video says temperate climates are “mild with warm summers and cool winters, like parts of our country, South Africa”.",
    note: "1:12–1:22 “temperate climates, mild with warm summers and cool winters, like parts of our country. South Africa” (Twinkl South Africa).",
  },
  {
    id: "q5",
    type: "choice",
    q: "Which animals does the video use to show how animals adapt to climate?",
    options: opts("Penguins and lizards", "Polar bears and camels", "Monkeys and parrots"),
    answer: 1,
    why: "“Think of polar bears with thick furs in cold climates or camels in deserts.”",
    note: "1:57–2:08 “Animals adapt to climates. Think of polar bears with thick furs in cold climates or camels in deserts.”",
  },
  {
    id: "q6",
    type: "choice",
    q: "According to the video, what can humans do that can change the Earth's climate?",
    options: opts("Travel to places with different climates", "Burn fuels and cut down trees", "Watch the weather forecast every day"),
    answer: 1,
    why: "“When we burn fuels or cut down trees, it can change the Earth's climate.”",
    note: "2:13–2:20 “We as humans also affect climates. When we burn fuels or cut down trees, it can change the Earth's climate.”",
    meme: memes.decision,
  },
  {
    id: "q7",
    type: "match",
    q: "Match each place to its climate group on our lesson map.",
    meanings: GROUPS,
    items: [
      { expr: "Cairo", answer: 1 },
      { expr: "Riga", answer: 3 },
      { expr: "Singapore", answer: 0 },
      { expr: "Antarctica", answer: 4 },
      { expr: "London", answer: 2 },
    ],
    why: "All five were taught on the map and climate-group slides. Riga is continental on our map (0 °C rule); some older maps call it temperate.",
    note: "Classes read from the Beck et al. (2023) 1991–2020 grid: Cairo BWh, Riga Dfb, Singapore Af, Antarctica EF, London Cfb.",
  },
  {
    id: "q8",
    type: "match",
    q: "Match each climate group to its typical pattern.",
    meanings: [
      "Very little rain or snow. It can be hot or cold.",
      "Even the warmest month averages below 10 °C.",
      "Warm all year: every month averages 18 °C or more.",
      "Mild: the coldest month averages between 0 °C and 18 °C.",
      "Warm summers and a coldest month below 0 °C.",
    ],
    items: [
      { expr: "Tropical", answer: 2 },
      { expr: "Dry", answer: 0 },
      { expr: "Temperate", answer: 3 },
      { expr: "Continental", answer: 4 },
      { expr: "Polar", answer: 1 },
    ],
    note: "Simplified Köppen–Geiger boundaries (Beck et al.): A coldest month ≥ 18 °C · B dry (precipitation below a threshold) · C coldest 0–18 °C · D coldest ≤ 0 °C, warmest > 10 °C · E warmest < 10 °C.",
  },
  {
    id: "q9",
    type: "choice",
    q: "Choose the best form: “Look out of the window! It ___ in Riga right now, so wear your boots.”",
    options: opts("snows", "is snowing", "snow"),
    answer: 1,
    why: "It is happening now (“Look out of the window!”, “right now”), so we use the Present Continuous.",
  },
  {
    id: "q10",
    type: "choice",
    q: "Choose the best form: “Inland Antarctica ___ very little snow each year. It is a polar desert.”",
    options: opts("gets", "is getting", "get"),
    answer: 0,
    why: "A general fact about its climate → Present Simple. Antarctica = it → gets.",
    note: "National Geographic, “Deserts”: polar deserts of the Antarctic and Arctic are the world's largest deserts.",
  },
  {
    id: "q11",
    type: "choice",
    q: "Choose the best form: “Look at the thermometer! The temperature ___ quickly.”",
    options: opts("rises", "is rising", "rise"),
    answer: 1,
    why: "A change in progress at this moment → Present Continuous.",
  },
  {
    id: "q12",
    type: "choice",
    q: "Choose the best form: “In Latvia, many people ___ warm coats in winter.”",
    options: opts("wear", "wears", "are wearing"),
    answer: 0,
    why: "A habit that is usually true → Present Simple. “People” is plural, so no -s.",
  },
];

/* ───────── Grammar challenge (in the presentation, not scored) ───────── */
const gap = (id: string, q: string, options: string[], answer: number, why: string): Step => ({
  id,
  phase: "Grammar",
  kind: "question",
  title: "Grammar challenge",
  question: { id, type: "choice", q, options: opts(...options), answer, why },
});

/* ───────── Research cards: verified 1991–2020 averages, so groups can work offline ───────── */
const cards: ResearchCard[] = [
  {
    place: "Singapore",
    group: "Tropical",
    region: "Southeast Asia, near the equator",
    facts: [
      { label: "Temperature", text: "Warm all year. Monthly averages are about 27–29 °C." },
      { label: "Rain", text: "Very wet: about 2,100 mm a year, with rain in every month. The wettest months are November to January." },
      { label: "Seasons", text: "No cold season. The temperature hardly changes, but some months are wetter than others." },
    ],
    ideas: ["Light, loose clothes suit the heat; an umbrella is useful in every month.", "Outdoor activities are possible all year, but heavy rain can stop them."],
    sources: [
      { label: "Climate of Singapore: climate table, 1991–2020 (National Environment Agency data)", url: "https://en.wikipedia.org/wiki/Climate_of_Singapore" },
      { label: "Beck et al. (2023) Köppen–Geiger map: Singapore = Af (tropical)", url: "https://doi.org/10.1038/s41597-023-02549-6" },
    ],
  },
  {
    place: "Cairo, Egypt",
    group: "Dry (hot desert)",
    region: "North Africa",
    facts: [
      { label: "Temperature", text: "Mild winters (January average 14 °C) and hot summers (July–August average 29 °C; afternoons about 35 °C)." },
      { label: "Rain", text: "Very dry: about 25 mm of rain a year. Almost no rain in summer." },
      { label: "Seasons", text: "A long, hot summer and a short, mild winter." },
    ],
    ideas: ["Light clothes that cover the skin and a hat give protection from strong sun.", "In summer, outdoor activities are often easier in the morning or evening."],
    sources: [
      { label: "Cairo: climate table, 1991–2020 (NOAA data)", url: "https://en.wikipedia.org/wiki/Cairo#Climate" },
      { label: "National Geographic: Deserts", url: "https://www.nationalgeographic.com/environment/article/deserts" },
    ],
  },
  {
    place: "London, UK",
    group: "Temperate",
    region: "Western Europe",
    facts: [
      { label: "Temperature", text: "Mild: January average 6 °C, July average 19 °C." },
      { label: "Rain", text: "About 615 mm a year, spread through all seasons. It rains on about 110 days a year." },
      { label: "Seasons", text: "Four seasons: mild winters and warm summers." },
    ],
    ideas: ["Layers and a waterproof jacket help, because the weather can change during the day.", "Parks and walking are popular in many seasons."],
    sources: [
      { label: "London: climate table for Heathrow, 1991–2020 (Met Office data)", url: "https://en.wikipedia.org/wiki/London#Climate" },
      { label: "Met Office: Climate zones", url: "https://www.metoffice.gov.uk/weather/climate/climate-explained/climate-zones" },
    ],
  },
  {
    place: "Cape Town, South Africa",
    group: "Temperate (dry summer)",
    region: "Southern Africa",
    facts: [
      { label: "Temperature", text: "January (summer) average 23 °C; July (winter) average 13 °C." },
      { label: "Rain", text: "About 490 mm a year. Most rain falls from May to August (winter). Summers are dry." },
      { label: "Seasons", text: "Southern hemisphere: summer is December–February, winter is June–August." },
    ],
    ideas: ["A raincoat is useful in winter; sun protection in summer.", "Beaches are busiest in the dry, warm summer."],
    sources: [
      { label: "Cape Town: climate table, 1991–2020", url: "https://en.wikipedia.org/wiki/Cape_Town#Climate" },
      { label: "Twinkl South Africa video, 1:12: temperate climates in parts of South Africa", url: "https://www.youtube.com/watch?v=ZautGpisgTo&t=72s" },
    ],
  },
  {
    place: "Riga, Latvia",
    group: "Continental (on our map)",
    region: "Northern Europe, on the Baltic Sea",
    facts: [
      { label: "Temperature", text: "Cold winters (January average −2 °C) and warm summers (July average 19 °C)." },
      { label: "Rain & snow", text: "About 675 mm a year. July and August are the wettest months; snow is common in winter." },
      { label: "Seasons", text: "Four clear seasons. Spring and autumn are cool." },
      { label: "Careful!", text: "Latvia is on a border. Older maps using a −3 °C rule call western Latvia and Riga temperate." },
    ],
    ideas: ["A warm coat, hat and boots are useful in winter.", "In summer, many people go to the beaches on the Gulf of Riga."],
    sources: [
      { label: "Riga: climate table, 1991–2020 (Latvian Environment, Geology and Meteorology Centre data)", url: "https://en.wikipedia.org/wiki/Riga#Climate" },
      {
        label: "Kalvāne, Kalvāns & Briede (2021) Shifts of the air temperature in Latvia 1991–2020, Folia Geographica",
        url: "https://www.foliageographica.lu.lv/fileadmin/user_upload/LU.LV/Apaksvietnes/Fakultates/www.gzzf.lu.lv/F2021olija/FG11_Kalvane_et_al_118-132.pdf",
      },
    ],
  },
  {
    place: "Antarctica",
    group: "Polar",
    region: "Around the South Pole",
    facts: [
      { label: "Temperature", text: "At McMurdo Station on the coast, the warmest month (January) averages about −3 °C and the coldest about −27 °C. Inland is much colder." },
      { label: "Snow", text: "Very little: McMurdo gets about 210 mm a year (measured as water). Inland Antarctica is a polar desert." },
      { label: "Seasons", text: "A short, cold summer (December–February) and a long, very cold winter." },
      { label: "People", text: "No one lives there permanently; scientists and staff live at research stations." },
    ],
    ideas: ["Many warm layers, insulated boots and goggles protect people from cold and wind.", "Most activity is scientific research."],
    sources: [
      { label: "McMurdo Station: climate table (Deutscher Wetterdienst data)", url: "https://en.wikipedia.org/wiki/McMurdo_Station#Climate" },
      { label: "National Geographic: Deserts (polar deserts)", url: "https://www.nationalgeographic.com/environment/article/deserts" },
    ],
  },
];

/* ───────── Climate Experts worksheet (from the supplied 2-page PDF) ───────── */
const form: Form = {
  title: "Climate Experts",
  subtitle: "Group research worksheet • Explore a climate zone or country",
  mission:
    "Work with your team. Investigate your assigned place, complete the fact file, and prepare a short presentation with 2–3 facts in the Present Simple.",
  footer: "Climate Experts • Group worksheet",
  origin:
    "Follows the original two-page “Climate Experts” worksheet (Google Drive PDF). Added for this lesson: a note on clothes and activities, the third-person grammar note, and the updated sentence starters and checklist.",
  pages: [
    {
      blocks: [
        {
          title: "1. Our climate team",
          layout: "table",
          fields: [
            { id: "place", label: "Climate zone or country:" },
            { id: "group", label: "Group name:" },
            { id: "members", label: "Team members:" },
            { id: "continent", label: "Continent / part of the world:" },
          ],
        },
        {
          intro: "Team jobs:",
          layout: "inline",
          fields: [
            { id: "job-researcher", label: "Researcher" },
            { id: "job-notes", label: "Note-taker" },
            { id: "job-reporter", label: "Weather reporter" },
            { id: "job-presenter", label: "Presenter" },
          ],
        },
        {
          title: "2. Climate investigation",
          intro: "Find the answers. Write short notes first.",
          layout: "panels",
          panels: [
            {
              title: "Temperature",
              fields: [
                { id: "temp", label: "What temperatures are typical?", hint: "Typical temperatures:" },
                { id: "temp-word", label: "Is it usually hot, warm, cool or cold?" },
              ],
            },
            {
              title: "Rain & snow",
              fields: [
                { id: "rain", label: "How much rain or snow does it receive?", hint: "Rainfall / snowfall:" },
                { id: "rain-word", label: "Is it wet, dry or snowy?" },
              ],
            },
            {
              title: "Seasons",
              fields: [
                { id: "seasons", label: "What seasons does it have?", hint: "Seasons:" },
                { id: "season-extreme", label: "Which season is hottest / coldest?" },
              ],
            },
            {
              title: "Clothes",
              fields: [
                { id: "clothes", label: "What clothes do people usually wear?", hint: "People usually wear:" },
                { id: "clothes-why", label: "How do these clothes suit the conditions?" },
              ],
            },
          ],
          note: "Clothes and activities: write what is common or useful there. People are different, so these are not rules for everyone.",
        },
        {
          title: "3. Life in this climate",
          intro: "What activities can people enjoy there?",
          layout: "lines",
          fields: [
            { id: "can", label: "People can" },
            { id: "seasonal", label: "In summer / winter, people" },
            { id: "popular", label: "A popular activity is" },
          ],
        },
        {
          intro: "Our sources",
          layout: "inline",
          fields: [
            { id: "source1", label: "Website / book 1" },
            { id: "source2", label: "Website / book 2" },
          ],
        },
      ],
    },
    {
      title: "Presentation planner",
      blocks: [
        {
          title: "4. Our 2–3 climate facts",
          intro: "Prepare 2–3 true facts. Use the Present Simple.",
          layout: "table",
          fields: [
            { id: "fact1", label: "FACT 1", lines: 3 },
            { id: "fact2", label: "FACT 2", lines: 3 },
            { id: "fact3", label: "FACT 3", lines: 3 },
          ],
        },
        {
          title: "5. Useful Present Simple sentences",
          layout: "list",
          items: ["It is usually … in …", "It gets …", "It has …", "People often wear … because …", "People enjoy …"],
          note: "Remember: with he / she / it the verb changes. Most verbs add -s or -es: it rains, it gets, it reaches. Two are irregular: have → it has, be → it is.",
        },
        {
          title: "6. Presentation checklist",
          layout: "checklist",
          fields: [
            { id: "check-name", label: "We name our place." },
            { id: "check-facts", label: "We share 2–3 accurate climate facts." },
            { id: "check-tense", label: "We use the Present Simple." },
            { id: "check-everyone", label: "Everyone contributes." },
            { id: "check-audience", label: "We speak clearly and address the audience." },
          ],
        },
        {
          title: "7. Listening & feedback",
          layout: "lines",
          fields: [
            { id: "other", label: "Another group's place:" },
            { id: "learned", label: "One interesting fact I learned:" },
            { id: "ask", label: "One question I want to ask:" },
          ],
        },
      ],
    },
  ],
};

const groupFacts = (temp: string, rain: string, seasons: string, examples: string, say: string): Fact[] => [
  { label: "Temperature", text: temp },
  { label: "Rain & snow", text: rain },
  { label: "Seasons", text: seasons },
  { label: "Examples", text: examples },
  g(say),
];

const climate: Lesson = {
  id: "understanding-climate",
  icon: "🌦️",
  kicker: "ENGLISH · SCIENCE · VIDEO LESSON",
  title: "Understanding Climate",
  subtitle: "Weather, climate zones and the Present Simple",
  summary:
    "Sort weather from climate, explore five climate groups on a real map, watch a short video, research a place in teams and present it in the Present Simple.",
  meta: "B1–B2 · 60 min (+ presentations) · teams",
  theme: {
    "--ink": "#1b2f4a",
    "--soft": "#4a5b70",
    "--paper": "#eef5fa",
    "--card": "#ffffff",
    "--line": "#c6d8e6",
    "--accent": "#2e7d4f",
    "--teal": "#1d5f8a",
  },
  celebration: memes.party,
  form,
  cards,
  quiz,
  steps: [
    // ── Start
    {
      id: "intro",
      phase: "Start",
      kind: "big",
      title: "Understanding Climate",
      text: "Is it the weather… or the climate?",
      list: [
        "Weather vs climate",
        "Five climate groups",
        "Describe places in the Present Simple",
        "Compare climates",
        "Patterns vs right now",
      ],
      sub: "English · B1–B2",
      notes:
        "Timing (≈60 min): warm-up 7 · climate groups + map 12 · video + checkpoints 10 · Climate Experts research 15 · grammar 7 · comparison talk 4 · quiz 8 · exit ticket 2. Group presentations (1 min each) usually need the start of the next lesson. Press N for notes, F for fullscreen, ← → to move.",
    },
    // ── Warm-up
    {
      id: "warmup",
      phase: "Warm-up",
      kind: "question",
      title: "Weather or climate?",
      question: {
        id: "warmup",
        type: "match",
        q: "Choose A (Weather) or B (Climate) for each sentence. Then reveal.",
        meanings: ["Weather", "Climate"],
        items: [
          { expr: "It is snowing today.", answer: 0, why: "“Today”: conditions over a short time." },
          { expr: "Winters are usually cold in Latvia.", answer: 1, why: "A pattern over many years." },
          { expr: "The temperature is 25 °C right now.", answer: 0, why: "One moment. Present Simple, but still weather!" },
          { expr: "Deserts receive very little rainfall.", answer: 1, why: "A long-term average for a type of place." },
          { expr: "It often rains in tropical regions.", answer: 1, why: "“Often” describes a pattern, not one day." },
        ],
        why: "Ask: is it about a short time (weather) or what is usual over many years (climate)?",
      },
      meme: memes.forecast,
      notes:
        "Teams vote with fingers (1 = weather, 2 = climate) before you reveal. Sentence 3 is the trap: it uses “is” (Present Simple) but describes one moment, so tense is a clue, not the rule.",
    },
    {
      id: "difference",
      phase: "Warm-up",
      kind: "big",
      title: "Weather vs climate",
      facts: [
        { label: "Weather", text: "Conditions now or over a short time: hours or days. It can change quickly." },
        { label: "Climate", text: "The usual weather of a place over a long time. Scientists usually use 30 years of data." },
        { label: "Ask", text: "Weather: What is it like outside today? · Climate: What is it usually like here in January?" },
        { label: "The video", text: "“Climate is like the personality of a place's weather.” (2:38)" },
      ],
      meme: memes.oneDay,
      notes:
        "Met Office: “We usually define a region's climate over a period of 30 years.” One cold day or a warm week never changes or disproves a climate; only long-term averages do. That is the joke in the meme.",
    },
    {
      id: "tense-clue",
      phase: "Warm-up",
      kind: "big",
      title: "Grammar clue, not a rule",
      text: "Tense can help, but meaning decides.",
      facts: [
        { label: "Present Simple, but WEATHER", text: "The temperature is 25 °C right now." },
        { label: "Present Continuous, but CLIMATE", text: "Winters in Latvia are getting warmer. (Since 1961, about +2 °C.)" },
        { label: "Ask yourself", text: "Is it about one moment or day, or the usual pattern over many years?" },
      ],
      notes:
        "Weather vs climate is a science distinction. Example 2 is a long-term change in the climate. Kalvāne et al. (2021, University of Latvia): winter temperatures rose by about 2 °C and annual temperature by 1.2 °C between 1961 and 2020.",
    },
    // ── Climate around the world
    {
      id: "words",
      phase: "Climate groups",
      kind: "vocab",
      title: "Climate words",
      words: [
        { word: "temperature", meaning: "how hot or cold it is, in °C", example: "The average temperature in July is 19 °C." },
        { word: "precipitation", meaning: "rain, snow, sleet or hail", example: "Most precipitation falls in winter." },
        { word: "average", meaning: "the usual value over a period", example: "January's average is −2 °C." },
        { word: "season", meaning: "a part of the year with typical weather", example: "Latvia has four seasons." },
        { word: "mild", meaning: "not very hot and not very cold", example: "London has mild winters." },
        { word: "dry / wet", meaning: "little rain / a lot of rain", example: "Cairo is very dry." },
        { word: "pattern", meaning: "something that usually happens again and again", example: "Rain in every month is a pattern." },
        { word: "equator", meaning: "the imaginary line around the middle of the Earth", example: "Singapore is near the equator." },
      ],
      starters: ["In …, it is usually …", "It gets …", "It has …", "Both places …", "However, …"],
    },
    {
      id: "groups",
      phase: "Climate groups",
      kind: "big",
      title: "Five climate groups",
      list: GROUPS,
      sub: "This is a simplified version of the Köppen–Geiger system. Other systems divide climates differently, and a big country can have several climate types.",
      meme: memes.packing,
      notes:
        "Met Office “Climate zones”: the Köppen system divides climates into five groups: tropical (A), dry (B), temperate (C), continental (D), polar (E). Each has subtypes (e.g. Dfb) that we do not teach today.",
    },
    {
      id: "map",
      phase: "Climate groups",
      kind: "map",
      title: "Climate around the world",
      image: map,
      legend: [
        { color: "#009e73", label: "Tropical", text: "warm all year" },
        { color: "#e69f00", label: "Dry", text: "very little rain" },
        { color: "#f0e442", label: "Temperate", text: "mild winters" },
        { color: "#0072b2", label: "Continental", text: "cold winters, warm summers" },
        { color: "#78808a", label: "Polar", text: "cold all year" },
      ],
      pins: [
        pin(-3.1, -60.0, "Amazon"),
        pin(1.35, 103.8, "Singapore"),
        pin(30.0, 31.2, "Cairo"),
        pin(43.6, 104.4, "Gobi"),
        pin(51.5, -0.1, "London", true),
        pin(56.9, 24.1, "Riga"),
        pin(-33.9, 18.4, "Cape Town"),
        pin(-64.9, -62.9, "Antarctica"),
      ],
      notes:
        "Map made for this lesson from the Beck et al. (2023) Köppen–Geiger 1991–2020 data (CC BY 4.0), grouped into the five main groups. Mountain areas such as the Tibetan Plateau and the Andes show as polar because of altitude. Ask: Which group covers Latvia? Which groups are on the equator? Is the Sahara the only dry area?",
    },
    {
      id: "tropical",
      phase: "Climate groups",
      kind: "big",
      title: "Tropical",
      image: photo.tropical,
      facts: groupFacts(
        "Warm all year: every month averages 18 °C or more. Singapore: 27–29 °C.",
        "A lot of rain, but patterns differ. Singapore: rain in every month (about 2,100 mm a year). Darwin, Australia: a wet season and a dry season.",
        "No cold winter. Many places have wet and dry seasons instead.",
        "Amazon rainforest, Singapore, Darwin",
        "Singapore has warm weather all year.",
      ),
      notes:
        "Video 0:46: “tropical climates are hot and rainy most of the year… like in the Amazon rainforest.” Darwin (1991–2020): about 470 mm in January but under 3 mm a month in June–August. Photo: rainforest near Manaus, Brazil.",
    },
    {
      id: "dry",
      phase: "Climate groups",
      kind: "big",
      title: "Dry",
      image: photo.dry,
      facts: groupFacts(
        "Not always hot! Cairo: 14 °C in January, 29 °C in July. Gobi Desert (Dalanzadgad): about −14 °C in January.",
        "Very little. Deserts usually get less than 250 mm a year; Cairo gets about 25 mm.",
        "Hot deserts have hot summers and mild winters. Cold deserts have freezing winters.",
        "Sahara, Cairo (Egypt), Gobi Desert (Mongolia)",
        "Cairo gets very little rain.",
      ),
      notes:
        "The video (1:00) says “desert climates are very hot and dry”. That is true for the Sahara but not every desert: the Gobi has freezing winters, and Antarctica's interior is a polar desert (National Geographic). Gobi figures: Dalanzadgad climate table (Pogoda.ru.net). Photo: Sahara, Algeria.",
    },
    {
      id: "temperate",
      phase: "Climate groups",
      kind: "big",
      title: "Temperate",
      image: photo.temperate,
      facts: groupFacts(
        "Mild: the coldest month is above 0 °C. London: 6 °C in January, 19 °C in July.",
        "It depends. London: rain in every season (about 615 mm). Cape Town: most rain in winter, dry summers.",
        "Four seasons. In the southern hemisphere, summer is December–February.",
        "London, Cape Town (South Africa)",
        "In Cape Town, it rains mostly in winter.",
      ),
      notes:
        "Video 1:12: temperate climates are “mild with warm summers and cool winters, like parts of… South Africa”. Cape Town 1991–2020: June 92 mm vs January 9 mm. Photo: Table Mountain, Cape Town.",
    },
    {
      id: "continental",
      phase: "Climate groups",
      kind: "big",
      title: "Continental",
      image: photo.continental,
      facts: groupFacts(
        "Warm summers and cold winters: the coldest month is below 0 °C. Riga: −2 °C in January, 19 °C in July.",
        "Rain all year and snow in winter. Riga: about 675 mm a year, wettest in July–August.",
        "Four clear seasons.",
        "Riga (Latvia), Moscow, Toronto",
        "Winters are usually cold in Latvia.",
      ),
      notes:
        "The video does not describe continental climates; its map (2:28) groups “temperate and continental” together. Met Office: continental climates are less influenced by oceans and may have wider extremes. Photo: Riga in winter.",
    },
    {
      id: "polar",
      phase: "Climate groups",
      kind: "big",
      title: "Polar",
      image: photo.polar,
      facts: groupFacts(
        "Cold all year: even the warmest month averages below 10 °C. McMurdo Station: about −3 °C in January, its warmest month.",
        "Little precipitation, mostly snow. Inland Antarctica is a polar desert.",
        "A short cool summer and a long, very cold winter.",
        "Antarctica, Greenland's ice sheet, Svalbard",
        "Antarctica stays very cold all year.",
      ),
      notes:
        "Video 1:23: “polar climates, very cold and icy most of the year… like the Antarctica.” Svalbard (Longyearbyen) is ET and Greenland's ice sheet is EF on the Beck map. Photo: Paradise Harbour, Antarctic Peninsula.",
    },
    {
      id: "latvia",
      phase: "Climate groups",
      kind: "big",
      title: "Where is Latvia?",
      text: "On our map: Continental.",
      facts: [
        { label: "Our map (0 °C rule)", text: "All of Latvia is continental (Dfb): the coldest month averages below 0 °C." },
        { label: "Other maps (−3 °C rule)", text: "Riga and western Latvia count as temperate (Cfb), like London." },
        { label: "Everyday English", text: "“Temperate” often just means mild: not too hot, not too cold. On a climate map, it is one exact group." },
        { label: "Why?", text: "Latvia is on the border, and its winters are getting warmer." },
      ],
      notes:
        "Checked on the Beck et al. 2023 grid: Riga, Liepāja, Ventspils and Daugavpils are all Dfb. Kalvāne et al. (2021) used the original −3 °C rule and found western and central Latvia shifted from Dfb to Cfb in 1991–2020. Riga's January average is −2.1 °C, between the two thresholds. In this lesson's quiz, Riga = continental, matching our map.",
    },
    // ── Video
    {
      id: "before-video",
      phase: "Video",
      kind: "discuss",
      title: "Before watching",
      prompts: ["What makes one place's climate different from another?"],
      starters: ["I think … because …", "Places near the equator …", "Places near the sea …", "High mountains …"],
      followUps: ["Distance from the equator?", "Distance from the sea?", "Height above sea level?"],
      notes:
        "Collect ideas; don't correct yet. The map already shows two of these: the equator band is tropical, and the Andes and Tibetan Plateau are polar because of altitude. The Met Office notes that continental climates are less influenced by oceans.",
    },
    {
      id: "notes-table",
      phase: "Video",
      kind: "table",
      title: "Video notes",
      instructions: ["Copy or use the worksheet", "Watch and pause", "Add an example from our map", "Which group does the video NOT describe?"],
      columns: ["Temperature", "Rain or snow", "Example place"],
      rows: GROUPS,
      meme: memes.continental,
      notes:
        "Answer to the last question: continental. The video describes tropical (Amazon), desert (Sahara), temperate (parts of South Africa) and polar (Antarctica); continental only appears on the map at 2:28.",
    },
    {
      id: "video-1",
      phase: "Video",
      kind: "video",
      title: "Part 1: What is climate?",
      youtube: VIDEO,
      start: 0,
      end: 40,
      prompt: "Listen for how weather and climate are different.",
    },
    {
      id: "check-1",
      phase: "Video",
      kind: "question",
      title: "Pause and check",
      question: {
        id: "check-1",
        type: "choice",
        q: "In the video, climate is the average pattern over…",
        options: opts("one day.", "one week.", "many years."),
        answer: 2,
        why: "0:26–0:38: “While weather can change from day to day, climate is the average pattern over many years.”",
      },
      discuss: "Think of yesterday's weather where you live. Was it typical for this time of year?",
    },
    {
      id: "video-2",
      phase: "Video",
      kind: "video",
      title: "Part 2: Types of climate",
      youtube: VIDEO,
      start: 40,
      end: 95,
      prompt: "Fill in your table: temperature, rain and an example for each type.",
    },
    {
      id: "check-2",
      phase: "Video",
      kind: "question",
      title: "Pause and check",
      question: {
        id: "check-2",
        type: "choice",
        q: "Which climate does the video describe as “very cold and icy most of the year”?",
        options: opts("Polar", "Temperate", "Desert"),
        answer: 0,
        why: "1:23–1:31: “polar climates, very cold and icy most of the year, for example, like the Antarctica.”",
      },
      discuss: "The video says desert climates are “very hot”. Is that true for every desert? Think of the Gobi.",
    },
    {
      id: "video-3",
      phase: "Video",
      kind: "video",
      title: "Part 3: Why climate matters",
      youtube: VIDEO,
      start: 95,
      end: 166,
      prompt: "Listen for plants, animals and people.",
    },
    {
      id: "check-3",
      phase: "Video",
      kind: "question",
      title: "Pause and check",
      question: {
        id: "check-3",
        type: "choice",
        q: "Why does the video say climate matters to farmers?",
        options: opts("They depend on it to grow crops.", "They use it to predict tomorrow's weather.", "It tells them when to sell animals."),
        answer: 0,
        why: "1:40–1:52: “Farmers depend on climate to be able to grow crops and food and plants.”",
      },
      discuss: "The video's map (2:28) shows neat stripes. Look at our map: are real climate zones neat stripes? Why not?",
      notes:
        "Part 3 stops at 2:46, before the channel's advert. The video's band map is a simple diagram; real zones are shaped by oceans, mountains and winds, as our map shows.",
    },
    // ── Climate Experts
    {
      id: "experts",
      phase: "Climate Experts",
      kind: "big",
      title: "Climate Experts: your mission",
      list: ["Get your place from the group list", "Choose team jobs", "Research with your card or 2 sources", "Fill in page 1", "Plan 2–3 facts on page 2"],
      facts: [
        { label: "Researcher", text: "finds the facts" },
        { label: "Note-taker", text: "writes the fact file" },
        { label: "Weather reporter", text: "checks the Present Simple sentences" },
        { label: "Presenter", text: "introduces the place and talks to the audience" },
      ],
      link: { label: "Groups & research cards", href: "#/lessons/understanding-climate/research" },
      meme: memes.source,
      notes:
        "15 minutes. Each group gets one research card (printable from the research view) so no group needs the internet. Groups with devices may also use the Climate Experts form view; typing is optional and saved only on that device.",
    },
    {
      id: "experts-page1",
      phase: "Climate Experts",
      kind: "big",
      title: "Page 1: research",
      facts: [
        { label: "Temperature", text: "What temperatures are typical? Is it usually hot, warm, cool or cold?" },
        { label: "Rain & snow", text: "How much rain or snow does it receive? Is it wet, dry or snowy?" },
        { label: "Seasons", text: "What seasons does it have? Which season is hottest / coldest?" },
        { label: "Clothes & life", text: "What do people often wear, and why? What can people do there?" },
      ],
      sub: "Clothes and activities: describe what is common or useful, not a rule for everyone.",
      link: { label: "Open the Climate Experts worksheet", href: "#/lessons/understanding-climate/activity" },
    },
    {
      id: "experts-page2",
      phase: "Climate Experts",
      kind: "big",
      title: "Page 2: plan your presentation",
      list: ["We name our place.", "We share 2–3 accurate climate facts.", "We use the Present Simple.", "Everyone contributes.", "We speak clearly and address the audience."],
      sub: "Useful: It is usually … in … · It gets … · It has … · People often wear … because … · People enjoy …",
      meme: memes.nerves,
      notes: "Presentations: about 1 minute per group. If time is short, present at the start of the next lesson.",
    },
    {
      id: "listening",
      phase: "Climate Experts",
      kind: "discuss",
      title: "Listening & feedback",
      prompts: ["Another group's place: what is it?", "One interesting fact I learned…", "One question I want to ask…"],
      starters: ["I learned that in …, it …", "Why do people …?", "Does it ever …?"],
    },
    // ── Grammar
    {
      id: "grammar",
      phase: "Grammar",
      kind: "big",
      title: "Usually… or right now?",
      facts: [
        { label: "Present Simple: general facts & routines", text: "It often rains in this region. · Winters are usually cold in Latvia. · Tropical areas have warm temperatures." },
        { label: "Present Continuous: happening now or changing", text: "It is raining heavily at the moment. · The temperature is dropping. · The wind is getting stronger." },
        { label: "He / she / it", text: "it rains · it gets · it reaches (+ -s / -es) · it has (have → has) · it is (be → is)" },
      ],
      sub: "Words like usually or now are helpful clues, but the meaning decides.",
      meme: memes.thirdS,
    },
    gap(
      "g1",
      "Cairo ___ very little rain: about 25 mm in a normal year.",
      ["get", "gets", "is getting"],
      1,
      "A general fact about Cairo's climate → Present Simple. Cairo = it, so get → gets.",
    ),
    gap(
      "g2",
      "Look outside! It ___ heavily, so take an umbrella.",
      ["is raining", "rains", "rain"],
      0,
      "“Look outside!” shows it is happening now → Present Continuous.",
    ),
    gap(
      "g3",
      "In Cape Town, it ___ most in winter, from May to August.",
      ["is raining", "rain", "rains"],
      2,
      "A yearly pattern → Present Simple. It → rains.",
    ),
    gap(
      "g4",
      "The sky is dark and the temperature ___ fast. A storm is coming.",
      ["drops", "is dropping", "drop"],
      1,
      "A change happening at this moment → Present Continuous.",
    ),
    gap(
      "g5",
      "Singapore ___ warm weather all year: every month averages about 27–29 °C.",
      ["has", "have", "is having"],
      0,
      "A permanent pattern → Present Simple. have → has (it has).",
    ),
    gap(
      "g6",
      "Hold on to your hat! The wind ___ stronger every minute.",
      ["get", "gets", "is getting"],
      2,
      "A change in progress now → Present Continuous. “Every minute” can sound like a routine, but here it describes a change happening now, so the meaning decides.",
    ),
    {
      id: "transform",
      phase: "Grammar",
      kind: "question",
      title: "Now you: pattern → right now",
      question: {
        id: "transform",
        type: "open",
        q: "Typical pattern: “It often snows in Riga in January.” Rewrite it to describe conditions right now. Add a clear context.",
        model: "Look out of the window: it is snowing in Riga right now, so the streets are white.",
        accept: ["any correct Present Continuous (it is / it's snowing)", "plus a clear now-context: look, right now, at the moment, today"],
      },
      notes: "Ask 2–3 students to read theirs. Check: is/are + -ing, and a reason we know it's now.",
    },
    // ── Comparison conversation
    {
      id: "compare",
      phase: "Compare",
      kind: "big",
      title: "Riga vs Singapore",
      facts: [
        { label: "Temperature", text: "Riga: −2 °C in January, 19 °C in July · Singapore: about 27–29 °C in every month" },
        { label: "Rain", text: "Riga: about 675 mm a year · Singapore: about 2,100 mm a year" },
        { label: "Snow", text: "Riga: common in winter · Singapore: none" },
        { label: "Seasons", text: "Riga: four seasons · Singapore: no cold season; some months are wetter" },
      ],
      sub: "1991–2020 averages from the national weather services.",
      meme: memes.parasol,
    },
    {
      id: "compare-talk",
      phase: "Compare",
      kind: "discuss",
      title: "Compare two places",
      prompts: [
        "Which place usually receives more rain?",
        "How do their seasons differ?",
        "What clothes would be useful in each place?",
        "Which activities suit each climate?",
        "Where would you prefer to live, and why?",
      ],
      starters: ["In …, it usually …", "Both places …", "However, …", "I prefer … because …"],
      followUps: ["Try another pair from the research cards: Cairo vs London?"],
      notes: "Opinions are not scored. Facts should come from the comparison slide or the research cards.",
    },
    // ── Quiz
    {
      id: "quiz",
      phase: "Quiz",
      kind: "big",
      title: "Team quiz",
      text: "12 questions · 1 point each",
      list: ["3 × weather or climate", "3 × from the video", "2 × matching (all pairs correct = 1 point)", "4 × Present Simple or Continuous"],
      link: { label: "Start the team quiz", href: "#/lessons/understanding-climate/quiz" },
      notes: "Teams agree on one answer, then reveal. Click a team's name to give its point; click again to take it back. A team can get each point only once.",
    },
    // ── Exit
    {
      id: "exit",
      phase: "Exit ticket",
      kind: "discuss",
      title: "Exit ticket",
      prompts: ["One climate fact.", "One difference between weather and climate.", "One Present Simple sentence describing a place."],
      starters: ["In …, it usually …", "Weather is …, but climate is …"],
      write: true,
    },
  ],
  sources: [
    {
      label: "Twinkl South Africa (2025). Understanding Climates | Educational videos for kids! YouTube, 3:07",
      url: "https://www.youtube.com/watch?v=ZautGpisgTo",
      supports: "All “the video says” facts, video quiz questions and pause timestamps (captions and frames checked 13 Nov 2026).",
    },
    {
      label: "Met Office: What is climate?",
      url: "https://www.metoffice.gov.uk/weather/climate/climate-explained/what-is-climate",
      supports: "Climate = the general weather over a long period, usually 30 years.",
    },
    {
      label: "Met Office: Climate zones",
      url: "https://www.metoffice.gov.uk/weather/climate/climate-explained/climate-zones",
      supports: "The five Köppen groups (tropical, dry, temperate, continental, polar); continental climates are less influenced by oceans.",
    },
    {
      label: "Beck, H.E. et al. (2023). High-resolution (1 km) Köppen-Geiger maps for 1901–2099. Scientific Data 10, 724",
      url: "https://doi.org/10.1038/s41597-023-02549-6",
      supports: "The lesson map (1991–2020) and the climate group of every example place, including Latvia = Dfb.",
    },
    {
      label: "Kalvāne, G., Kalvāns, A. & Briede, A. (2021). Shifts of the air temperature in Latvia from 1991 to 2020. Folia Geographica XIX",
      url: "https://www.foliageographica.lu.lv/fileadmin/user_upload/LU.LV/Apaksvietnes/Fakultates/www.gzzf.lu.lv/F2021olija/FG11_Kalvane_et_al_118-132.pdf",
      supports: "Latvia's warming, 1961–2020 (annual average +1.2 °C, winters about +2 °C) and the shift of western Latvia from Dfb to Cfb under the −3 °C rule.",
    },
    {
      label: "National Geographic: Deserts",
      url: "https://www.nationalgeographic.com/environment/article/deserts",
      supports: "Deserts get less than 25 cm of rain a year; cold deserts exist (Gobi, polar deserts).",
    },
    {
      label: "Climate tables, 1991–2020 normals: Riga (LVĢMC), Singapore (NEA), Cairo (NOAA), London Heathrow (Met Office), Cape Town",
      url: "https://en.wikipedia.org/wiki/Riga#Climate",
      supports: "Temperatures and rainfall on the climate-group slides, comparison slide and research cards (see each card's sources).",
    },
    {
      label: "Climate tables: Darwin (Bureau of Meteorology), McMurdo Station (Deutscher Wetterdienst), Dalanzadgad (Pogoda.ru.net)",
      url: "https://en.wikipedia.org/wiki/Darwin,_Northern_Territory#Climate",
      supports: "Darwin's wet and dry seasons; McMurdo temperatures and snow; Gobi winter temperature.",
    },
    {
      label: "Original “Climate Experts” group worksheet (Google Drive PDF, 2 pages)",
      url: "https://drive.google.com/file/d/1D3tZmZ0bbpbKI72GGBe8IpujeMoAslyJ/view",
      supports: "Structure and wording of the printable Climate Experts worksheet.",
    },
  ],
};

export default climate;
