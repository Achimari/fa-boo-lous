import type { Form } from "./lesson";
import type { Quiz } from "./quizzes";

/** Printable companion for episode quizzes: choices, true/false, one vocabulary set. */
export function quizForm(quiz: Quiz, { title, reflection }: { title: string; reflection: string }): Form {
  const questions = quiz.sections.flatMap((s) => s.type === "choice" ? s.questions : []);
  const isTF = (q: (typeof questions)[number]) => q.options.map((o) => o.text).join() === "True,False";
  const choices = questions.filter((q) => !isTF(q));
  const trueFalse = questions.filter(isTF);
  const matching = quiz.sections.find((s) => s.type === "match");
  if (!matching) throw new Error(`Printable episode quiz ${quiz.id} needs a vocabulary matching set.`);
  const letters = "ABCDEFGH";
  const total = questions.length + matching.items.length;
  return {
    title, subtitle: "Watch, think and answer", mission: `Watch the named episode. Choose answers and match the words. Each correct answer or pair earns 1 point: ${total} points total.`, footer: `${quiz.title} · Student quiz`,
    pages: [
      { title: "1. Choose the answer", blocks: [
        { layout: "inline", fields: [{ id: "name", label: "Name" }, { id: "date", label: "Date" }] },
        { layout: "lines", fields: choices.map((q, i) => ({ id: `choice-${i}`, label: `${i + 1}. ${q.q}   ${q.options.map((o, k) => `${letters[k]}) ${o.text}`).join("   ")}`, hint: "Write A, B or C", lines: 1 })) },
      ] },
      { title: "2. True or false?", blocks: [
        { layout: "lines", fields: trueFalse.map((q, i) => ({ id: `tf-${i}`, label: `${i + choices.length + 1}. ${q.q}`, hint: "True / False", lines: 1 })) },
        { title: "3. Match the words and meanings", layout: "list", items: matching.meanings.map((meaning, i) => `${letters[i]}. ${meaning}`) },
        { layout: "inline", fields: matching.items.map((item, i) => ({ id: `match-${i}`, label: item.expr, hint: "A–F" })) },
        { title: "One more thought · not scored", layout: "lines", fields: [{ id: "reflection", label: reflection, lines: 2 }] },
      ] },
    ],
  };
}
