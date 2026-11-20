import type { GapExercise, Question } from "./lesson";
import { acceptsWord } from "./practice";

export function gradeSession(bank: GapExercise, questions: Question[], words: Record<number, string>, choices: Record<string, number>) {
  const scored = questions.filter((q) => q.type === "choice");
  const bankCorrect = bank.items.filter((q, i) => acceptsWord(words[i] || "", q.answers)).length;
  const choiceCorrect = scored.filter((q) => q.type === "choice" && choices[q.id] === q.answer).length;
  const answered = bank.items.filter((_, i) => words[i]?.trim()).length + scored.filter((q) => choices[q.id] !== undefined).length;
  const total = bank.items.length + scored.length;
  return { bankCorrect, choiceCorrect, answered, total, perfect: total > 0 && bankCorrect + choiceCorrect === total };
}
