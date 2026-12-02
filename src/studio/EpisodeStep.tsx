import { useState } from "react";
import { QuestionView, Slide, type QuestionSelection } from "../LessonViews";
import type { Block } from "./types";
import { record } from "./logic";
import { useBlock, useStudio } from "./Studio";
const parse = (raw: unknown) => {
  const d = record(raw);
  return {
    pick: Number.isInteger(d.pick) ? (d.pick as number) : null,
    pairs: Object.fromEntries(
      Object.entries(record(d.pairs)).filter(([, v]) => typeof v === "string"),
    ) as Record<number, string>,
    checked: d.checked === true,
    revealed: d.revealed === true,
    done: d.done === true,
  };
};
export default function EpisodeStep({
  block,
}: {
  block: Extract<Block, { kind: "lesson-step" }>;
}) {
  const ctx = useStudio(),
    step = block.step;
  const [state, set] = useBlock(block.id, parse);
  const [help, setHelp] = useState(false);
  const q = step.kind === "question" ? step.question : null;
  const correct =
    q?.type === "choice"
      ? state.pick === q.answer
      : q?.type === "match"
        ? q.items.every((item, i) => state.pairs[i] === "ABCDEFGH"[item.answer])
        : false;
  const complete = (value: typeof state) => {
    set(value);
    if (
      ctx.activity.blocks.every((b) =>
        b.id === block.id ? value.done : record(ctx.get(b.id)).done === true,
      )
    )
      ctx.solve();
  };
  if (!q)
    return (
      <div className="st-episode lx-sv">
        <Slide step={{ ...step, meme: undefined }} />
        {step.kind === "video" && (
          <p className="st-small">
            Watch the named story, then return to the next block.
          </p>
        )}
        <button
          className="st-next"
          onClick={() => complete({ ...state, done: true })}
        >
          {state.done
            ? "✓ Step complete"
            : step.kind === "video"
              ? "We watched the story"
              : step.kind === "discuss"
                ? "We shared our ideas"
                : "Ready for the next step"}
        </button>
      </div>
    );
  return (
    <section className="st-episode lx-sv">
      <QuestionView
        q={q}
        revealed={state.revealed}
        prominent
        selection={state}
        onSelection={(next: QuestionSelection) =>
          set({ ...state, ...next, checked: false })
        }
      />
      <div className="st-row">
        <button
          onClick={() => complete({ ...state, checked: true, done: correct })}
        >
          Check my answer
        </button>
        <button
          aria-expanded={state.revealed}
          onClick={() => set({ ...state, revealed: !state.revealed })}
        >
          {state.revealed ? "Hide answer" : "Reveal answer"}
        </button>
        <button aria-expanded={help} onClick={() => setHelp(!help)}>
          Sentence starter
        </button>
      </div>
      {state.checked && (
        <p role="status" className={correct ? "st-ok" : "st-no"}>
          {correct
            ? "✓ Correct. Tell your partner how you know."
            : "Try again. Think about what happened in the story."}
        </p>
      )}
      {help && <p className="st-why">“I think the answer is… because…”</p>}
      {ctx.teacher && q.note && <p className="st-notes">{q.note}</p>}
    </section>
  );
}
