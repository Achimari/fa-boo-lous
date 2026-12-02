import type { Media, Meme } from "../lesson";
import { memes as shared } from "./beauty";
import { giphy } from "./giphy";

const photo = (file: string, alt: string, credit: string, title: string, licence = "Public domain"): Media => ({
  src: `lessons/inventors/${file}.jpg`, alt, credit, licence,
  source: `https://commons.wikimedia.org/wiki/File:${title}`,
});
export const inventionPhotos = {
  telephone: photo("telephone", "A rotary telephone with a handset and a circular dial.", "Maksym Kozlenko", "Rotary_dial_telephone.jpg", "CC BY-SA 4.0"),
  bulb: photo("light-bulb", "A glass light bulb with a screw base.", "KMJ", "Gluehlampe_01_KMJ.jpg", "CC BY-SA 3.0"),
  airplane: photo("airplane", "An early airplane lifting off above the sand, with a person beside it.", "John T. Daniels", "First_flight2.jpg"),
  computer: photo("computer", "An open laptop computer with a keyboard and screen.", "Elizabeth K. Joseph", "ThinkPad_T480.jpg", "CC BY 2.0"),
  bell: photo("bell", "A black-and-white portrait of Alexander Graham Bell.", "Moffett Studio", "Alexander_Graham_Bell.jpg"),
  edison: photo("edison", "A black-and-white portrait of Thomas Edison.", "Louis Bachrach; restoration by Michel Vuijlsteke", "Thomas_Edison2.jpg"),
  knight: photo("knight", "A newspaper portrait of Margaret Knight.", "Boston Sunday Post", "Margaret_knight_boston_sunday_post_march_31_1912_p.45.jpg"),
};
const caption = (image: Meme, text: string): Meme => ({ ...image, caption: text });
const w = (file: string, id: string, user: string, alt: string, caption: string) => giphy("words", file, id, user, alt, caption);
/** Word memes: one G-rated GIPHY GIF per vocabulary word (public/lessons/words/). Other moments reuse the shared reactions. */
export const inventionMemes = {
  inventor: w("inventor", "1iW2g0lzwdRqNu3m", "nickelodeon", "Lisa Loud from The Loud House works in a lab full of bubbling tubes.", "INVENTOR • Me thinking: a robot that finds my socks!"),
  invent: w("invent", "3o7WIMXk4MgSgWF1xC", "", "A scientist in a lab coat jumps with joy: I got it!", "INVENT • Me with a NEW idea: a flying school bag!"),
  invention: w("invention", "iWSKAbdZ6O1Fu", "", "Inspector Gadget dances with his gadgets.", "INVENTION • Go-go-gadget… snack finder!"),
  telephone: w("telephone", "5xtDarxurku3BqgIbjq", "philipparice", "An old orange telephone with a dial rings and shakes.", "TELEPHONE • Ring ring! Who is it? Grandma. Again."),
  bulb: w("light-bulb", "ZOGt68Yq1fGHKHQN8f", "Zearn", "A happy cartoon brain with a glowing light bulb. Text: AHA!", "LIGHT BULB • That was a BRIGHT idea!"),
  airplane: w("airplane", "VOB5oPny5tHjUtOAxF", "Vongolando", "A cartoon cat in goggles flies a little red airplane.", "AIRPLANE • Me: I can fly! Teacher: please sit down."),
  computer: w("computer", "7NoNw4pMNTvgc", "", "A cat types very fast on a laptop.", "COMPUTER • Me: just one game. Also me: twelve tabs."),
  famous: w("famous", "l0ExcWbvGygOYZX20", "oscars", "Lots of photographers with cameras flash at the red carpet.", "FAMOUS • Everyone knows my face. Still no snacks."),
  hook: caption(shared.mirror, "No phone? No games? This cat needs a minute."),
  grammar: caption(shared.wrong, "Yesterday: invented. After DID: invent. My brain: ohhh!"),
  done: caption(shared.party, "We invented it. We named it. We deserve a dance!"),
};
