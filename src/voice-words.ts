/**
 * Voice memes: a heard lesson word shows a saved reaction GIF or captioned still image.
 * `gif` is the GIPHY search; `image` supplies a credited still; `also` lists other forms people say.
 * Endings -s/-es/-ed/-d/-ing are matched automatically.
 */
import type { Meme } from "./lesson";
import { inventionMemes } from "./lessons/inventors-media";
import { lawMemes } from "./lessons/weird-laws-media";
import { mathMemes } from "./multiplication/memes";
import { wordMemes as luckMemes } from "./lessons/luck";
export type VoiceMeme = { word: string; gif?: string; image?: Meme; emoji: string; also?: string[] };

export const voiceMemes: Record<string, VoiceMeme[]> = {
  "luck-and-success": [
    { word: "luck", image: luckMemes.luck, emoji: "🎲", also: ["lucky", "luckily", "unlucky"] },
    { word: "effort", image: luckMemes.effort, emoji: "💪" },
    { word: "opportunity", image: luckMemes.opportunity, emoji: "🚪", also: ["opportunities"] },
    { word: "advantage", image: luckMemes.advantage, emoji: "🏁" },
    { word: "bias", image: luckMemes.bias, emoji: "🪞", also: ["biased", "biases"] },
    { word: "outcome", image: luckMemes.outcome, emoji: "📊" },
    { word: "perseverance", image: luckMemes.perseverance, emoji: "🔁", also: ["persevere", "persevering"] },
    { word: "grateful", image: luckMemes.grateful, emoji: "🙏", also: ["gratitude"] },
  ],
  "multiplication-heist": [
    { word: "multiple", image: mathMemes.multiple, emoji: "🔢" },
    { word: "factor", image: mathMemes.factor, emoji: "🃏" },
    { word: "product", image: mathMemes.product, emoji: "✖️" },
    { word: "equation", image: mathMemes.equation, emoji: "⚖️" },
    { word: "balance", image: mathMemes.balance, emoji: "🟰" },
    { word: "distribute", image: mathMemes.distribute, emoji: "📦", also: ["distribution", "distributive"] },
    { word: "quadratic", image: mathMemes.quadratic, emoji: "📈" },
    { word: "solution", image: mathMemes.solution, emoji: "🔓" },
  ],
  "weird-american-laws": [
    { word: "illegal", image: lawMemes.illegal, emoji: "🚫" },
    { word: "ban", image: lawMemes.ban, emoji: "⛔", also: ["banned", "banning"] },
    { word: "permit", image: lawMemes.permit, emoji: "📄" },
    { word: "fine", image: lawMemes.fine, emoji: "💸" },
    { word: "enforce", image: lawMemes.enforce, emoji: "⚖️" },
    { word: "repeal", image: lawMemes.repeal, emoji: "🗑️" },
    { word: "claim", image: lawMemes.claim, emoji: "🧐" },
    { word: "evidence", image: lawMemes.evidence, emoji: "🔎" },
  ],
  "inventors-and-inventions": [
    { word: "inventor", image: inventionMemes.inventor, emoji: "🧑‍🔬" },
    { word: "invent", image: inventionMemes.invent, emoji: "🛠️" },
    { word: "invention", image: inventionMemes.invention, emoji: "🎁" },
    { word: "telephone", image: inventionMemes.telephone, emoji: "☎️", also: ["phone"] },
    { word: "light bulb", image: inventionMemes.bulb, emoji: "💡", also: ["lightbulb"] },
    { word: "airplane", image: inventionMemes.airplane, emoji: "✈️", also: ["aeroplane", "plane"] },
    { word: "computer", image: inventionMemes.computer, emoji: "💻" },
    { word: "famous", image: inventionMemes.famous, emoji: "🌟" },
  ],
  "school-of-rock-3": [
    { word: "influence", gif: "influencer", emoji: "📣" },
    { word: "substitute teacher", gif: "substitute teacher", emoji: "👨‍🏫", also: ["substitute"] },
    { word: "permanent record", gif: "writing it down", emoji: "📝" },
    { word: "prestigious", gif: "fancy", emoji: "🎩" },
    { word: "fooling around", gif: "silly dance", emoji: "🤪", also: ["fool around", "fooled around"] },
    { word: "dedicated", gif: "working hard", emoji: "💪" },
    { word: "give up", gif: "never give up", emoji: "🏳️", also: ["gave up", "giving up", "gives up"] },
    { word: "fraud", gif: "fake mustache", emoji: "🥸" },
    { word: "desperate", gif: "please please please", emoji: "🙏" },
    { word: "mission", gif: "mission accomplished", emoji: "🎯" },
    { word: "selfish", gif: "mine all mine", emoji: "🙅" },
    { word: "breach", gif: "alarm", emoji: "🚨" },
    { word: "punk rock", gif: "punk rock", emoji: "🎸", also: ["punk"] },
    { word: "stick up for yourself", gif: "stand up for yourself", emoji: "🦸", also: ["stick up for"] },
    { word: "impostor", gif: "impostor", emoji: "🕵️", also: ["imposter"] },
    { word: "in jeopardy", gif: "danger", emoji: "⚠️", also: ["jeopardy"] },
    { word: "secure", gif: "safe and secure", emoji: "🔒" },
    { word: "obsessed", gif: "obsessed", emoji: "😍" },
    { word: "confidentiality", gif: "shh secret", emoji: "🤫", also: ["confidential"] },
    { word: "pushover", gif: "pushover", emoji: "😅" },
  ],
  "peppa-mister-skinnylegs": [
    { word: "spider", gif: "cute spider", emoji: "🕷️" },
    { word: "scared", gif: "scared", emoji: "😱", also: ["afraid", "frightened", "scary"] },
    { word: "brave", gif: "brave", emoji: "💪" },
    { word: "tea party", gif: "tea party", emoji: "🫖", also: ["teapot"] },
    { word: "doll's house", gif: "dollhouse", emoji: "🏠", also: ["dollhouse"] },
    { word: "sink", gif: "washing hands", emoji: "🚰" },
    { word: "cake", gif: "cake", emoji: "🍰" },
    { word: "night night", gif: "goodnight", emoji: "😴" },
    { word: "help", gif: "help me", emoji: "🆘" },
  ],
  "peppa-pancakes": [
    { word: "pancake", gif: "pancake", emoji: "🥞" },
    { word: "flour", gif: "flour explosion", emoji: "🌾" },
    { word: "egg", gif: "egg crack", emoji: "🥚" },
    { word: "milk", gif: "milk", emoji: "🥛" },
    { word: "stir", gif: "stirring", emoji: "🥄", also: ["stirring", "stirred"] },
    { word: "bowl", gif: "mixing bowl", emoji: "🥣" },
    { word: "flip", gif: "pancake flip", emoji: "🔄", also: ["flipping", "flipped"] },
    { word: "syrup", gif: "syrup", emoji: "🍯" },
    { word: "delicious", gif: "delicious", emoji: "😋" },
    { word: "expert", gif: "i am the expert", emoji: "😎" },
    { word: "jump", gif: "jumping", emoji: "🦘", also: ["jumping"] },
    { word: "silly", gif: "silly", emoji: "🤪" },
  ],
  "kikoriki-the-butterfly": [
    { word: "butterfly", gif: "butterfly flying", emoji: "🦋", also: ["butterflies"] },
    { word: "wings", gif: "wings flapping", emoji: "🪽", also: ["wing"] },
    { word: "elk", gif: "moose", emoji: "🦌", also: ["moose"] },
    { word: "nectar", gif: "bee flower", emoji: "🌸" },
    { word: "past life", gif: "past life", emoji: "⏳" },
    { word: "pretend", gif: "pretend", emoji: "🎭" },
    { word: "radio", gif: "radio dj", emoji: "📻" },
    { word: "pesticide", gif: "bug spray", emoji: "🧴" },
    { word: "fly", gif: "i believe i can fly", emoji: "✈️", also: ["flying", "flies"] },
    { word: "tiger", gif: "tiger roar", emoji: "🐯" },
    { word: "waffles", gif: "waffles", emoji: "🧇", also: ["waffle"] },
  ],
  "final-weather-report": [
    { word: "temperature", gif: "thermometer", emoji: "🌡️" },
    { word: "rain", gif: "rain", emoji: "🌧️", also: ["raining", "rainy"] },
    { word: "wind", gif: "windy", emoji: "💨", also: ["windy"] },
    { word: "below zero", gif: "brr cold", emoji: "🥶" },
    { word: "sunny", gif: "sunny day", emoji: "☀️", also: ["sunshine", "sun"] },
    { word: "cloudy", gif: "clouds", emoji: "☁️", also: ["cloud", "clouds"] },
    { word: "snow", gif: "snow", emoji: "❄️", also: ["snowy", "snowing"] },
    { word: "freezing", gif: "so cold", emoji: "🥶", also: ["cold"] },
    { word: "forecast", gif: "weather forecast", emoji: "📺", also: ["weather report"] },
    { word: "storm", gif: "thunderstorm", emoji: "⛈️", also: ["stormy", "thunder", "lightning"] },
    { word: "hot", gif: "so hot", emoji: "🥵", also: ["heatwave"] },
    { word: "umbrella", gif: "umbrella", emoji: "☂️" },
  ],
  "beauty-beyond-appearances": [
    { word: "beauty", gif: "beautiful", emoji: "✨", also: ["beautiful"] },
    { word: "subjective", gif: "agree to disagree", emoji: "🤷" },
    { word: "identity", gif: "who am i", emoji: "🪪" },
    { word: "self-expression", gif: "be yourself", emoji: "🎨", also: ["express yourself"] },
    { word: "belonging", gif: "group hug", emoji: "🤗", also: ["belong"] },
    { word: "conformity", gif: "copycat", emoji: "🐑", also: ["conform"] },
    { word: "stereotype", gif: "dont judge", emoji: "🏷️" },
    { word: "authenticity", gif: "keeping it real", emoji: "💯", also: ["authentic"] },
    { word: "counterargument", gif: "objection", emoji: "🗣️", also: ["counter argument"] },
    { word: "mirror", gif: "mirror selfie", emoji: "🪞" },
    { word: "filter", gif: "selfie filter", emoji: "📸" },
    { word: "trend", gif: "trend alert", emoji: "📈", also: ["trendy"] },
  ],
};

const norm = (t: string) => ` ${t.toLowerCase().replace(/[’']/g, "").replace(/[-–]/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim()} `;
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const patterns = new Map<VoiceMeme, RegExp[]>();

/** Which lesson words appear in what the microphone heard (whole words, simple endings allowed). */
export function heardWords(text: string, list: VoiceMeme[]): VoiceMeme[] {
  const heard = norm(text);
  return list.filter((m) => {
    if (!patterns.has(m)) patterns.set(m, [m.word, ...(m.also || [])].map((p) => new RegExp(` ${escape(norm(p).trim())}(s|es|ed|d|ing)? `)));
    return patterns.get(m)!.some((re) => re.test(heard));
  });
}
