import type { Media, Meme } from "../lesson";
import { memes as shared } from "./beauty";
import { giphy } from "./giphy";

export const lawPhotos = {
  "moose": {
    "src": "lessons/weird-laws/moose.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Moose_superior.jpg",
    "credit": "USDA Forest Service",
    "licence": "Public domain",
    "alt": "A moose standing beside water."
  },
  "donkey": {
    "src": "lessons/weird-laws/donkey.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Donkey_in_Clovelly,_North_Devon,_England.jpg",
    "credit": "Adrian Pingstone",
    "licence": "Public domain",
    "alt": "A donkey outdoors."
  },
  "cactus": {
    "src": "lessons/weird-laws/cactus.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Saguaro_forest,_Ironwood_Forest_National_Monument.jpg",
    "credit": "Photo by Bob Wick, BLM.",
    "licence": "Public domain",
    "alt": "Tall branching cacti in a desert landscape."
  },
  "ducklings": {
    "src": "lessons/weird-laws/ducklings.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ducklings.jpg",
    "credit": "Fir0002",
    "licence": "CC BY-SA 3.0",
    "alt": "A group of naturally coloured ducklings."
  },
  "sheep": {
    "src": "lessons/weird-laws/sheep.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Flock_of_sheep.jpg",
    "credit": "Keith Weller",
    "licence": "Public domain",
    "alt": "A flock of sheep in a field."
  },
  "camel": {
    "src": "lessons/weird-laws/camel.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Decorated_one-humped_Camel,_Camelus_dromedarius,_at_Puri_Sea_Beach,_Odisha,_India.jpg",
    "credit": "Joydeep Chakraborty",
    "licence": "CC BY-SA 4.0",
    "alt": "A camel wearing colourful equipment on a beach."
  },
  "pickle": {
    "src": "lessons/weird-laws/pickle.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pickled_cucumber.jpg",
    "credit": "Mariuszjbie",
    "licence": "CC BY 3.0",
    "alt": "Pickled cucumbers."
  },
  "soup": {
    "src": "lessons/weird-laws/soup.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tomato_soup.jpg",
    "credit": "Stu Spivack",
    "licence": "CC BY-SA 2.0",
    "alt": "A bowl of tomato soup."
  },
  "icecream": {
    "src": "lessons/weird-laws/icecream.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Ice_cream_cone.jpg",
    "credit": "D. Sharon Pruitt from Hill Air Force Base, Utah, USA",
    "licence": "CC BY 2.0",
    "alt": "An ice-cream cone."
  },
  "pie": {
    "src": "lessons/weird-laws/pie.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Apple_pie.jpg",
    "credit": "Dan Parsons",
    "licence": "CC BY-SA 2.0",
    "alt": "An apple pie."
  }
} satisfies Record<string, Media>;

const caption = (image: Meme, text: string): Meme => ({ ...image, caption: text });
const w = (file: string, id: string, user: string, alt: string, caption: string) => giphy("words", file, id, user, alt, caption);
export const lawMemes = {
  hook: caption(shared.mirror, "Me: surely that is made up. The narrator: still on the books."),
  illegal: w("illegal", "fVpGP1qMPEkDFMHS9a", "cbs", "Two people stare at each other. Text: I’m definitely sure that’s super illegal.", "ILLEGAL • Me checking whether my snack has a criminal record."),
  ban: w("ban", "YkfhemFXalh7O", "", "Gandalf raises his staff: You shall not pass!", "BAN • My phone after I say: just one more video."),
  permit: w("permit", "2siBCzFMNsySRMJfuM", "thosewhocant", "A judge bangs his gavel. Text: I’ll allow it.", "PERMIT • Rabbit photos? With the right paperwork… I’ll allow it."),
  fine: w("fine", "Zl8rba0dlhlqU", "", "Principal Skinner from The Simpsons holds out his hand for money.", "FINE • Me: I am fine. My wallet: I am not."),
  enforce: w("enforce", "26FeXd1wiG3EAJdxS", "heyarnold", "A grown-up in Hey Arnold! folds his arms. Text: Rules are rules.", "ENFORCE • The group-chat admin when someone breaks rule one."),
  repeal: w("repeal", "86jXpp2SeEvEt2bvNg", "hoojafun", "A cartoon character slams a big red DELETE button.", "REPEAL • When the class votes to remove the surprise-test rule."),
  evidence: w("evidence", "wfOe7SdZ3XyHm", "", "Scooby-Doo and the gang search the ground for clues.", "EVIDENCE • Us looking for a source that isn’t “trust me, bro”."),
  claim: w("claim", "zMi1U2B6zOY1VoQgVG", "Chrisbelost", "A man smiles and nods. Text: Trust me bro.", "CLAIM • A very confident voice is doing a lot of work here."),
  predict: caption(shared.confident, "Me explaining the law I invented three seconds ago."),
  pickle: caption(shared.wrong, "The pickle bounced. My trust in the video did not."),
  debate: caption(shared.decision, "Our council defending a law about snacks with total seriousness."),
  done: caption(shared.party, "Fifteen claims. Ten guesses. Several reasons to check the source."),
};
