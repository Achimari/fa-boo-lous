import { expect, test } from "vitest";
import { answerKey, checkDialogue } from "./EnglishQuiz";
import { quizzes } from "./quizzes";
const keyOf = (id: string) => answerKey(quizzes.find((q) => q.id === id)!).map(([, v]) => v).join("");
test("answer keys match the worksheets", () => {
  // School of Rock: 1-b 2-c 3-b 4-a, then C D A E B
  expect(keyOf("school-of-rock")).toBe("1210CDAEB");
  // Miss Rabbit's Taxi: rabbit, car, airport, tin opener, Mr Wolf, sand; F T T T F; taxi plane shopping egg truck luggage
  expect(keyOf("miss-rabbits-taxi")).toBe("012012" + "10001" + "CAFBED");
  // checked against the National Geographic video subtitles
  expect(keyOf("amazon-tribes")).toBe("120121" + "1102100" + "011100" + "CEAGBHDF");
  // Airbnb, checked against the video transcript: SF, air mattress, cereal;
  // 25%, $1,000, Nathan, convention, $40, $20,000, $113bn; 1-0-1-2-0; T T F T F; B A C D F E H G
  expect(keyOf("airbnb")).toBe("120" + "1121101" + "10120" + "00101" + "BACDFEHG");
  expect(keyOf("kikoriki")).toBe("012"); // Krash rabbit, Chiko hedgehog, Rosa pig
});
test("dialogue needs 4–5 lines and two expressions", () => {
  const p = ["Give us a chance!", "You won't regret it!"];
  const good = "Dewey: Give us a chance!\nOrganiser: No.\nDewey: You won’t regret it!\nOrganiser: Sorry.";
  expect(checkDialogue(good, p).ok).toBe(true);
  expect(checkDialogue("Give us a chance!\nNo.\nPlease.\nNo.", p).ok).toBe(false);
  expect(checkDialogue(good.split("\n").slice(0, 3).join("\n"), p).ok).toBe(false);
});
