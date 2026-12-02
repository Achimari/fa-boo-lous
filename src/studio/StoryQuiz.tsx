import { useEffect } from "react";
import type { Block } from "./types";
import { QuestionView } from "../LessonViews";
import { useBlock, useStudio } from "./Studio";
import { record } from "./logic";
import "./story.css";
type StoryBlock = Extract<Block, { kind: "story-quiz" }>;
const parse = (raw: unknown) => {
  const r = record(raw);
  return {
    pick: Number.isInteger(r.pick) ? (r.pick as number) : null,
    checked: r.checked === true,
    revealed: r.revealed === true,
  };
};
export function StoryScene({ block }: { block: StoryBlock }) {
  return (
    <section className="bs-scene" aria-label="Story scene">
      <p className="bs-setting">{block.setting}</p>
      <div className="bs-dialogue">
        {block.lines.map((line, i) => (
          <p key={i}>
            <b>{line.speaker}</b>
            <span>{line.text}</span>
          </p>
        ))}
      </div>
    </section>
  );
}
export default function StoryQuiz({ block: b }: { block: StoryBlock }) {
  const ctx = useStudio(),
    [s, set] = useBlock(b.id, parse),
    q = b.question;
  const correct = s.checked && s.pick === q.answer;
  const chapterDone = ctx.activity.blocks
    .filter((block): block is StoryBlock => block.kind === "story-quiz")
    .every((block) => {
      const answer = parse(ctx.get(block.id));
      return answer.checked && answer.pick === block.question.answer;
    });
  useEffect(() => {
    if (chapterDone) ctx.solve();
  }, [chapterDone, ctx]);
  return (
    <div className="bs-quiz">
      <StoryScene block={b} />
      <div className="bs-question lx-sv">
        <QuestionView
          q={q}
          prominent
          revealed={s.revealed}
          selection={{ pick: s.pick, pairs: {} }}
          onSelection={(v) => set({ ...s, pick: v.pick, checked: false })}
        />
      </div>
      <div className="st-row bs-actions">
        <button
          className="st-next"
          disabled={s.pick === null}
          onClick={() => set({ ...s, checked: true })}
        >
          Check my answer
        </button>
        <button
          aria-expanded={s.revealed}
          onClick={() => set({ ...s, revealed: !s.revealed })}
        >
          {s.revealed ? "Hide answer" : "Show answer"}
        </button>
      </div>
      {s.checked && (
        <p role="status" className={correct ? "st-ok" : "st-no"}>
          {correct
            ? "✓ " + q.why
            : "Not yet. Read the messages again and try another answer."}
        </p>
      )}
      {s.revealed && !correct && <p className="st-why">{q.why}</p>}
      {correct && q.meme && ctx.memes && (
        <figure className="bs-meme">
          <img src={q.meme.src} alt={q.meme.alt} />
          <figcaption>{q.meme.caption}</figcaption>
        </figure>
      )}
      {correct && chapterDone && b.ending && (
        <div className="bs-ending" role="status">
          <b>Story complete!</b>
          <p>{b.ending}</p>
        </div>
      )}
      {ctx.teacher && (
        <p className="st-notes">
          {q.note ??
            "Read the dialogue aloud together. Check understanding of the story; personal style preferences are ungraded."}
        </p>
      )}
    </div>
  );
}
