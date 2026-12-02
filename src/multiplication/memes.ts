import type { Meme } from "../lesson";
import { memes as shared } from "../lessons/beauty";
import { giphy } from "../lessons/giphy";
const caption = (image: Meme, text: string): Meme => ({ ...image, caption: text });
const w = (file: string, id: string, user: string, alt: string, caption: string) => giphy("words", file, id, user, alt, caption);
export const mathMemes = {
  multiple: w("multiple", "1Va6osgAZJ4ZJdXAS1", "victorypointssocial", "A woman waves both hands. Text: Pick me! Pick me!", "MULTIPLE • 12 hears Whizz and Bang. Main-character moment."),
  factor: w("factor", "Uni2jYCihB3fG", "", "A kitten looks left and right. Text: So many choices…", "FACTOR • Same three cards. Six ways to change your destiny."),
  product: w("product", "gsNJquWNIJ8mKbipk3", "thenopecat", "A cartoon cat drops its popcorn. Text: I did not see that coming.", "PRODUCT • The biggest two-digit number did not make the biggest answer."),
  equation: w("equation", "l1Ku7SwK0dwiJ97pe", "spongebob", "A shovel digs at a big red X. Text: X marks the spot.", "EQUATION • When x stops hiding and turns out to be a fraction."),
  balance: w("balance", "Ry1MOAeAYXvRVQLPw3", "", "Thanos balances a knife. Text: Perfectly balanced, as all things should be.", "BALANCE • You changed one side? The other side has questions."),
  distribute: w("distribute", "26gsiCIKW7ANEmxKE", "", "Oprah points at the audience: You get a car! You get a car!", "DISTRIBUTE • You get a minus! YOU get a minus! Every term gets one."),
  quadratic: w("quadratic", "37zCgyDV7pPos", "", "Jessie and James from Pokémon’s Team Rocket. Text: Prepare for trouble, make it double.", "QUADRATIC • One x? Plot twist: there are two roots."),
  solution: w("solution", "YUrW8ttdE8FdsRrx3p", "fuzzyghost", "Big red letters: CASE CLOSED.", "SOLUTION • We checked the original equation. Victory is official."),
};
