import type { PlaceWeather } from "../studio/logic";
import type { Place, Studio } from "../studio/types";

/**
 * Final Project: Weather Report — "Live in 60: Weather Desk".
 * Northbay Isle and every number on it are invented classroom data, never a live forecast.
 * Safety wording follows the National Weather Service pages already cited in the lesson (flood, lightning).
 */
const INVENTED = "Invented classroom data for the imaginary Northbay Isle — not a real or live forecast.";
export const places: Place[] = [
  { id: "portamber", name: "Port Amber", x: 21, y: 46, area: "west coast" },
  { id: "hilltop", name: "Hilltop", x: 51, y: 22, area: "mountains" },
  { id: "lakeside", name: "Lakeside", x: 63, y: 55, area: "by the lake" },
  { id: "eastcliff", name: "Eastcliff", x: 83, y: 38, area: "east coast" },
  { id: "sandybay", name: "Sandy Bay", x: 42, y: 81, area: "south coast" },
];
export const reference: Record<string, PlaceWeather> = {
  portamber: { sky: "rain", temp: 9, wind: "W", warning: false },
  hilltop: { sky: "snow", temp: -3, wind: "NW", warning: false },
  lakeside: { sky: "cloudy", temp: 6, wind: "W", warning: false },
  eastcliff: { sky: "sunny", temp: 11, wind: "SW", warning: false },
  sandybay: { sky: "storm", temp: 14, wind: "S", warning: true },
};
const FLOOD = "Never walk or drive through floodwater. Follow local official warnings (National Weather Service: During a Flood).";
const LIGHTNING = "When thunder roars, go indoors: shelter in a building and stay away from windows (National Weather Service: Lightning Tips).";

export const weatherDesk: Studio = {
  look: "weather", name: "Live in 60: Weather Desk", tagline: "Check the data. Build the map. Survive the breaking news.",
  label: "Invented classroom forecast · not live data",
  activities: [
    {
      id: "bluff", tag: "A", title: "Forecast bluff", doing: "Three reporters, one map. One report is wrong — find it, point to the sentence and repair it.", minutes: 7, grouping: "pairs",
      meme: { format: "surprised", role: "reveal", panels: ["Predicts sunshine. Forgets to check the map. Gets rain."], action: "Repair the report using the current weather and a careful forecast. What evidence did you use?" },
      blocks: [{ id: "bluff-rounds", kind: "bluff", places, data: reference, rounds: [
        { id: "r1", title: "Round 1", skill: "read symbols and say temperatures below zero", reports: [
          { id: "mia", anchor: "Mia · Port Amber", sentences: [{ text: "Good evening from Port Amber." }, { text: "It is raining, and the temperature is 9°C." }, { text: "The wind is blowing from the west." }] },
          { id: "tom", anchor: "Tom · Hilltop", sentences: [{ text: "Here is the mountain forecast." }, { text: "In Hilltop, it is raining and the temperature is 3°C.", fix: { options: ["In Hilltop, it is snowing and the temperature is minus three degrees: below zero.", "In Hilltop, it snows and the temperature is three degrees.", "In Hilltop, it is snowing and the temperature is three degrees, so it is warm."], answer: 0, why: "The map shows snow and −3°C: an action now (is snowing) and a temperature below zero (minus three degrees)." } }, { text: "Take care on the roads." }] },
          { id: "zoe", anchor: "Zoe · Lakeside", sentences: [{ text: "In Lakeside, it is cloudy and 6°C." }, { text: "A light wind is blowing from the west." }] },
        ] },
        { id: "r2", title: "Round 2", skill: "spot an unsupported warning; forecasts are not certain", reports: [
          { id: "ana", anchor: "Ana · Sandy Bay", sentences: [{ text: "There is a thunderstorm warning for Sandy Bay." }, { text: "There will definitely be a flood tomorrow and everyone must leave their homes.", fix: { options: ["Heavy rain may cause flooding near the coast, so please follow local warnings.", "There is definitely a flood right now.", "Floods never happen during storms."], answer: 0, why: "The map shows a storm warning, not a flood. Use may for a possibility and give useful advice instead of inventing certainty." } }, { text: "If you hear thunder, go indoors." }] },
          { id: "mia2", anchor: "Mia · Eastcliff", sentences: [{ text: "In Eastcliff, it is sunny and the temperature is 11°C." }, { text: "The wind is blowing from the south-west." }] },
          { id: "tom2", anchor: "Tom · Port Amber", sentences: [{ text: "It is raining in Port Amber." }, { text: "Take a waterproof jacket." }] },
        ] },
        { id: "r3", title: "Round 3", skill: "wind direction names where the wind comes FROM", reports: [
          { id: "zoe3", anchor: "Zoe · Lakeside", sentences: [{ text: "In Lakeside, it is cloudy this evening." }, { text: "The wind is blowing from the east.", fix: { options: ["The wind is blowing from the west.", "The wind blows to the west now.", "The wind is blowing from the north."], answer: 0, why: "The arrow points east because the wind comes FROM the west. Is cloudy is fine: it describes a state, not an action." } }] },
          { id: "ana3", anchor: "Ana · Hilltop", sentences: [{ text: "In Hilltop, it is snowing." }, { text: "Temperatures are below zero." }] },
          { id: "tom3", anchor: "Tom · Eastcliff", sentences: [{ text: "In Eastcliff, it is sunny." }, { text: "The wind is blowing from the south-west." }] },
        ] },
      ] }],
      discuss: "Which clue on the map proved the report wrong?",
      vocab: ["below zero", "is snowing", "from the west", "may"],
      support: ["The map shows…, but the report says…", "It should say… because…"],
      stretch: "Write one more bluff sentence for another pair to catch. It must be wrong in only one detail.",
      teacher: "Pairs complete one round each, then explain their evidence aloud. Round 2 targets unsupported warnings; round 3 targets wind direction and ‘is cloudy’ as a state. The reaction unlocks after a repair.",
    },
    {
      id: "editor", tag: "B", title: "Editor’s desk", doing: "Sort ten broadcast lines: action now, state/usual, possibility — or overclaiming.", minutes: 4, grouping: "pairs",
      meme: { format: "buttons", role: "hook", panels: ["Trust the weather app", "Look out of the window", "the weather reporter"], action: "What is an observation, what is a prediction, and which evidence do you need?" },
      blocks: [{ id: "tense-sort", kind: "sort", intro: "Tap a group for each line. “Is cloudy” is a trap — think about it.", bins: ["Action now", "State / usual", "Possibility", "Overclaiming ✗"], items: [
        { text: "It is snowing in Hilltop.", bin: 0, why: "is + -ing: something happening now." },
        { text: "It is cloudy in Lakeside.", bin: 1, why: "is + adjective: a state now (Present Simple), not an action." },
        { text: "The temperature is below zero.", bin: 1, why: "The temperature is…: a state now. Below zero = less than 0°C." },
        { text: "The wind is blowing from the west.", bin: 0, why: "is + blowing: an action now." },
        { text: "Winters here are usually mild.", bin: 1, why: "usually + Present Simple: a general climate pattern." },
        { text: "Flooding may occur on the coast road.", bin: 2, why: "may: possible, not certain." },
        { text: "It might rain later.", bin: 2, why: "might: a possibility." },
        { text: "There will definitely be a storm tomorrow.", bin: 3, why: "Forecasts give likelihood; ‘definitely’ claims more than the data shows." },
        { text: "Temperatures are falling this evening.", bin: 0, why: "are + falling: a change happening now." },
        { text: "A thunderstorm is likely in Sandy Bay.", bin: 2, why: "likely: probable, not certain." },
      ] }],
      discuss: "Why is “It is cloudy” not the Present Continuous?",
      support: ["It’s an action because…", "It’s a state because there is no -ing.", "It’s only possible, so…"],
      stretch: "Rewrite the overclaiming line in two ways: once with may, once with likely.",
      teacher: "Key point preserved from the original lesson: “The temperature is 5°C” and “It is cloudy” are Present Simple describing a current state. Reveal reasons only after pairs have checked.",
    },
    {
      id: "desk", tag: "C", title: "Forecast desk", doing: "Build your forecast: place symbols, temperatures and wind for five places. Map and table stay in sync.", minutes: 10, grouping: "groups of 3",
      blocks: [{ id: "desk-map", kind: "desk", places, start: reference, label: INVENTED }],
      discuss: "Read your cue lines aloud. Which ones use the Present Continuous, and which use the Present Simple?",
      vocab: ["sunny", "cloudy", "raining", "snowing", "below zero", "thunderstorm", "weather warning"],
      support: ["Tap a place, then tap a symbol (or drag the symbol onto the map).", "Use − and + for the temperature.", "Wind letters show where the wind comes FROM."],
      stretch: "Make your map tell a story: one place must have a possible extreme event, and the other four must make sense with it (wind direction, temperatures).",
      teacher: "This becomes each group’s own invented forecast; it feeds the broadcast. Editor notes flag combinations that don’t make sense (e.g. snow at 12°C) without scoring. Keyboard: every control is a button, select or number box; dragging is optional.",
    },
    {
      id: "pack", tag: "D", title: "Pack the bag", doing: "Six bag slots for a hike to Hilltop. Choose, defend — then the forecast changes.", minutes: 6, grouping: "pairs",
      meme: { format: "plan", role: "hook", panels: ["Plan a picnic", "Read the forecast", "Pack only sunglasses", "Pack only sunglasses"], action: "Choose a limited set of useful items and justify a revised plan." },
      blocks: [{ id: "bag", kind: "budget", unit: "slots", budget: 6, picks: 5, intro: "Tomorrow: hike from Lakeside (cloudy, 6°C) up to Hilltop (snow, −3°C). Choose up to five things. Big items take two slots.", items: [
        { id: "jacket", label: "Waterproof jacket", cost: 2, tags: ["wet", "wind"], note: "Big but keeps you dry." },
        { id: "hat", label: "Warm hat and gloves", cost: 1, tags: ["cold"], note: "Hilltop is below zero." },
        { id: "umbrella", label: "Umbrella", cost: 1, tags: ["wet"], note: "Light and quick." },
        { id: "sunglasses", label: "Sunglasses", cost: 1, tags: ["sun"], note: "Snow can be bright." },
        { id: "thermos", label: "Hot drink (flask)", cost: 1, tags: ["cold", "energy"], note: "Warm from the inside." },
        { id: "torch", label: "Torch", cost: 1, tags: ["dark"], note: "Just in case." },
        { id: "phone", label: "Charged phone + map", cost: 1, tags: ["safety"], note: "Check updates, call for help." },
        { id: "socks", label: "Extra socks", cost: 1, tags: ["wet", "cold"], note: "Wet feet are cold feet." },
        { id: "swim", label: "Swimsuit", cost: 1, tags: ["beach"], note: "The lake looks nice…" },
      ], twist: { title: "10:00 update (classroom scenario)", text: "Strong north-west wind and heavy rain this afternoon. Thick cloud means it gets dark earlier.", changes: { umbrella: "Strong wind: umbrellas break or blow away. Much less useful now.", torch: "It gets dark earlier: now important.", jacket: "Even more important now.", sunglasses: "Unlikely to be needed now.", swim: "Not a swimming day." } },
      strategies: [
        { name: "Warm and dry", items: ["jacket", "hat", "thermos", "socks"], why: "5 slots; covers cold, wet and wind; one slot spare for a phone or torch." },
        { name: "Safety first", items: ["jacket", "hat", "phone", "torch", "socks"], why: "6 slots; covers cold, wet, wind, dark and emergencies; after the update it needs no changes." },
      ] }],
      discuss: "What did the update change? What did you swap, and why?",
      support: ["We packed… because the forecast says…", "After the update we swapped… for…"],
      stretch: "Only four slots now. Which item would you remove first, and what risk do you accept?",
      teacher: "Several bags are sensible. Ask pairs to defend choices using forecast language (it is going to be…, it may…). The ‘update’ records what changed so pairs can explain their revision.",
    },
    {
      id: "newsroom", tag: "E", title: "Newsroom", doing: "Anchor, climate expert, safety reporter: combine three secret cards into one report.", minutes: 8, grouping: "groups of 3",
      blocks: [
        { id: "news-roles", kind: "roles", intro: "Each person reads one card. Rotate roles after the report.", cards: [
          { id: "anchor", name: "Anchor", icon: "🎙️", job: "Weather now", info: ["Port Amber right now: light rain, 9°C.", "The wind is blowing from the west.", "You open and close the report."] },
          { id: "climate", name: "Climate expert", icon: "📊", job: "Usual patterns", info: ["Port Amber usually has mild, wet winters.", "At the coast, temperatures rarely fall below zero.", "Snow is unusual in Port Amber."] },
          { id: "safety", name: "Safety reporter", icon: "🦺", job: "Alerts and advice", info: ["Classroom scenario: a yellow warning for heavy rain this evening on the coast road.", "Flooding is possible.", "Advice: avoid floodwater; follow local warnings."] },
        ] },
        { id: "news-check", kind: "check", intro: "Answer together — each answer needs someone else’s card.", questions: [
          { id: "now", q: "Which sentence about now is correct?", options: ["It rains lightly in Port Amber now.", "It is raining lightly in Port Amber.", "It is rain in Port Amber."], answer: [1], why: "An action happening now: is + raining.", needs: ["Anchor"] },
          { id: "snow", q: "Is snow likely in Port Amber tonight?", options: ["Yes, it often snows here", "No — it’s 9°C and the coast rarely falls below zero", "Yes, because there is a warning"], answer: [1], why: "Combine the current temperature with the usual pattern.", needs: ["Anchor", "Climate expert"] },
          { id: "maybe", q: "Which word shows the flooding is a possibility, not a certainty?", options: ["heavy", "possible", "evening"], answer: [1], why: "Possible / may: not certain.", needs: ["Safety reporter"] },
          { id: "advice", q: "What should listeners do?", options: ["Drive through the water carefully", "Avoid floodwater and follow local warnings", "Go to the coast road to watch the waves"], answer: [1], why: FLOOD, needs: ["Safety reporter"] },
        ] },
        { id: "news-order", kind: "order", intro: "Build the report: put six lines in a logical order.", strips: [
          { id: "s2", text: "Please avoid floodwater and follow local warnings.", from: "Safety" },
          { id: "a2", text: "Right now, it is raining lightly and the temperature is 9°C.", from: "Anchor" },
          { id: "c1", text: "Winters here are usually mild and wet.", from: "Climate" },
          { id: "a3", text: "That’s all from the weather desk. Stay safe!", from: "Anchor" },
          { id: "a1", text: "Good evening from Port Amber!", from: "Anchor" },
          { id: "s1", text: "Tonight, heavy rain may cause flooding on the coast road.", from: "Safety" },
        ], answer: ["a1", "a2", "c1", "s1", "s2", "a3"], why: "Welcome → weather now → usual pattern → possible event → advice → sign-off." },
      ],
      discuss: "Perform the report in 60 seconds, then rotate roles and do it again.",
      vocab: ["usually", "rarely", "is raining", "may", "possible", "avoid"],
      teacher: "The three cards hold genuinely different information; questions 2–4 cannot be answered from one card. Rotate roles so each student practises a different tense focus.",
    },
    {
      id: "breaking", tag: "F", title: "Breaking weather", doing: "Mid-rehearsal surprise! Update two sentences and give safe advice.", minutes: 5, grouping: "groups of 3",
      meme: { format: "fine", role: "reveal", panels: ["Our reporter reading the sunny script while the storm warning appears."], action: "Pause and replace the false information with a coherent update and useful advice." },
      blocks: [{ id: "breaking-card", kind: "surprise", intro: "Each group gets a different card by group number (your teacher knows which). The card changes your map.", cards: [
        { id: "wind", title: "Wind change at Eastcliff", text: "The wind turns: a strong north wind with gusts reaches Eastcliff this evening.", task: "Update two Eastcliff sentences and give one recommendation.", advice: "In strong wind, secure loose objects outside, keep away from cliff edges and the sea front, and follow local warnings.", apply: { place: "eastcliff", set: { wind: "N", sky: "cloudy", warning: true } } },
        { id: "rain", title: "Heavy rain in Port Amber", text: "Heavy rain is falling in Port Amber, and the coast road is starting to flood.", task: "Update two Port Amber sentences and give one recommendation.", advice: FLOOD, apply: { place: "portamber", set: { sky: "rain", warning: true } } },
        { id: "fog", title: "Thick fog at Lakeside", text: "Thick fog is rolling over Lakeside. People can see only a few metres.", task: "Update two Lakeside sentences and give one recommendation.", advice: "In thick fog, drivers should slow down and use dipped headlights; walkers should wear something bright and stay on paths.", apply: { place: "lakeside", set: { sky: "fog", warning: true } } },
        { id: "storm", title: "Thunderstorm moving north", text: "The thunderstorm from Sandy Bay is moving north towards Port Amber.", task: "Update two Port Amber sentences and give one recommendation.", advice: LIGHTNING, apply: { place: "portamber", set: { sky: "storm", warning: true } } },
        { id: "snow", title: "Snow reaches the coast", text: "Snow showers are reaching Sandy Bay, and the temperature is falling to 0°C.", task: "Update two Sandy Bay sentences and give one recommendation.", advice: "Paths and roads may be icy: walk carefully, wear warm layers and travel only if necessary. Follow local warnings.", apply: { place: "sandybay", set: { sky: "snow", temp: 0, warning: true } } },
      ] }],
      discuss: "The reporter is under pressure, not the people in the story. How do you sound calm and clear?",
      vocab: ["is …ing", "may", "should", "avoid", "weather warning"],
      support: ["Breaking news: right now, it is…", "Later, … may…", "People should…"],
      stretch: "Your update must also correct one sentence from your earlier script that is now wrong.",
      teacher: "Deterministic: group number 1 → wind, 2 → rain, 3 → fog, 4 → thunderstorm, 5 → snow, then repeat. Advice text is official-style safety wording; check pairs do not invent risky advice. The card updates the group’s broadcast map.",
    },
    {
      id: "broadcast", tag: "G", title: "Broadcast", doing: "Your map, your cue cards, a rehearsal clock. Go live.", minutes: 10, grouping: "groups of 3",
      blocks: [{ id: "studio", kind: "broadcast", desk: "desk-map", breaking: "breaking-card", options: [60, 90, 120], roles: ["Anchor", "Weather reporter", "Safety reporter"] }],
      discuss: "Rehearse once with the clock, then perform for one other group (both groups at the same time).",
      support: ["Read your cue card once, then look up and say it.", "Point to the map when you name a place."],
      stretch: "Perform without cue cards: only the map.",
      teacher: "Final-project requirements are all here: region, temperature and current weather, 5+ expressions, Present Continuous for now, Present Simple for climate, a possible extreme event, a safety recommendation, 1–2 minutes, everyone speaks. Run broadcasts group-to-group simultaneously; budget extra time if every group performs to the class. Recording is not required.",
    },
    {
      id: "peer", tag: "H", title: "Peer challenge", doing: "While another group broadcasts: catch one fact, one tense, and ask one forecast question.", minutes: 6, grouping: "listening group",
      meme: { format: "choice", role: "caption challenge", challenge: true, panels: ["A weather report with no data", "A weather report with map, tenses and advice"], action: "Write your own two panels about the broadcast you just heard." },
      blocks: [{ id: "peer-card", kind: "peer", intro: "Listen to another group’s broadcast and fill in your card.", checklist: ["They name the region and say where it is.", "They give the temperature and current weather.", "They use at least five weather expressions.", "They use the Present Continuous for an action now.", "They use the Present Simple for the usual climate.", "They mention a possible extreme event and safe advice.", "Everyone speaks; it lasts 1–2 minutes."] }],
      discuss: "Ask your question. Does the team answer with may, might or likely?",
      teacher: "The checklist is editable in Teacher view. Peer feedback is not auto-graded. The Broadcast page (map + cue cards) is each group’s final report; the printable pack has a paper version.",
    },
  ],
};
