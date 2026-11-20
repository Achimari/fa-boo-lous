import { useState } from "react";
import { ArrowRight, BookOpen, Check, RotateCcw, Sparkles, X } from "lucide-react";
import { quizzes, Quiz, Section } from "./quizzes";

const letters = "ABCDEFGH";
const norm = (s: string) =>
  s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();

/** Creative writing: only needs 4–5 lines and at least two of the phrases. */
export function checkDialogue(text: string, phrases: string[]) {
  const lines = text.split("\n").filter((l) => l.trim()).length;
  const t = norm(text);
  const used = phrases.filter((p) => t.includes(norm(p)));
  return { lines, used, ok: lines >= 4 && lines <= 5 && used.length >= 2 };
}

/** Every gradable answer key in a quiz: "section-question" → correct value. */
export function answerKey(quiz: Quiz) {
  return quiz.sections.flatMap((s, si) =>
    s.type === "choice"
      ? s.questions.map((q, i) => [`${si}-${i}`, String(q.answer)] as const)
      : s.type === "match"
        ? s.items.map((m, i) => [`${si}-${i}`, letters[m.answer]] as const)
        : [],
  );
}

export default function EnglishQuizzes({ onBack, onWin }: { onBack: () => void; onWin: () => void }) {
  const [open, setOpen] = useState<Quiz | null>(null);
  if (open) return <QuizPage key={open.id} quiz={open} onBack={() => setOpen(null)} onWin={onWin} />;
  return (
    <section className="english-quiz">
      <button className="back-link" onClick={onBack}>
        ← Back to adventure
      </button>
      <div className="eyebrow">ENGLISH QUIZZES</div>
      <h1>
        Watch, listen <span>and answer.</span>
      </h1>
      <p>Pick a quiz. Watch the video first, then check your answers.</p>
      <div className="eq-list">
        {quizzes.map((q) => (
          <button key={q.id} className="eq-card eq-pick" onClick={() => setOpen(q)}>
            <span className="eq-pick-icon">{q.icon}</span>
            <span>
              <small>{q.kicker}</small>
              <b>{q.title}</b>
              <span>{q.subtitle}</span>
            </span>
            <ArrowRight size={18} />
          </button>
        ))}
      </div>
    </section>
  );
}

export function QuizPage({ quiz, onBack, onWin }: { quiz: Quiz; onBack: () => void; onWin: () => void }) {
  const [answers, setAnswers] = useState<Record<string, string>>({}),
    [texts, setTexts] = useState<Record<number, string>>({}),
    [checked, setChecked] = useState(false),
    [reveal, setReveal] = useState(false);
  const key = answerKey(quiz),
    score = key.filter(([k, v]) => answers[k] === v).length,
    dialogues = quiz.sections.flatMap((s, si) =>
      s.type === "dialogue" ? [checkDialogue(texts[si] || "", s.phrases)] : [],
    ),
    allDone = score === key.length && dialogues.every((d) => d.ok);
  const set = (k: string, v: string) => setAnswers({ ...answers, [k]: v });
  const mark = (ok: boolean) =>
    checked &&
    (ok ? (
      <Check className="eq-ok" size={18} aria-label="Correct" />
    ) : (
      <X className="eq-bad" size={18} aria-label="Not yet" />
    ));
  function check() {
    setChecked(true);
    if (allDone) onWin();
  }
  function restart() {
    setAnswers({});
    setTexts({});
    setChecked(false);
    setReveal(false);
  }
  function renderSection(s: Section, si: number) {
    if (s.type === "choice")
      return s.questions.map((q, i) => {
        const k = `${si}-${i}`,
          pics = q.options.every((o) => o.img);
        return (
          <fieldset key={i} className="eq-question">
            <legend>
              {q.img && <span className="eq-q-img">{q.img}</span>}
              {i + 1}. {q.q} {mark(answers[k] === String(q.answer))}
            </legend>
            <div className={pics ? "eq-tiles" : ""}>
              {q.options.map((o, oi) => (
                <label
                  key={oi}
                  className={(pics ? "eq-tile" : "eq-option") + (answers[k] === String(oi) ? " picked" : "")}
                >
                  <input
                    type="radio"
                    name={`${quiz.id}-${k}`}
                    checked={answers[k] === String(oi)}
                    onChange={() => set(k, String(oi))}
                  />
                  {pics ? (
                    <>
                      {o.img!.includes("/") ? (
                        <img className="eq-tile-photo" src={o.img} alt="" />
                      ) : (
                        <span className="eq-tile-img" aria-hidden="true">
                          {o.img}
                        </span>
                      )}
                      {o.text}
                    </>
                  ) : (
                    <>
                      <b>{"abc"[oi]})</b> {o.text}
                    </>
                  )}
                </label>
              ))}
            </div>
            {reveal && (
              <small className="eq-why">
                ✓ {pics ? q.options[q.answer].text : `${"abc"[q.answer]})`} · {q.why}
              </small>
            )}
          </fieldset>
        );
      });
    if (s.type === "match")
      return (
        <>
          <ol className={s.pictures ? "eq-meanings eq-pictures" : "eq-meanings"}>
            {s.meanings.map((m, i) => (
              <li key={i}>
                <b>{letters[i]}</b> <span>{m}</span>
              </li>
            ))}
          </ol>
          {s.items.map((m, i) => {
            const k = `${si}-${i}`;
            return (
              <label key={i} className="eq-match">
                <span>
                  {i + 1}. {m.expr}
                </span>
                <select aria-label={m.expr} value={answers[k] || ""} onChange={(e) => set(k, e.target.value)}>
                  <option value="">Choose…</option>
                  {s.meanings.map((_, li) => (
                    <option key={li}>{letters[li]}</option>
                  ))}
                </select>
                {mark(answers[k] === letters[m.answer])}
                {reveal && (
                  <small className="eq-why">
                    ✓ {letters[m.answer]} {s.pictures && s.meanings[m.answer]}
                  </small>
                )}
              </label>
            );
          })}
        </>
      );
    if (s.type === "video")
      return (
        <>
          <p>{s.prompt}</p>
          <iframe
            className="eq-video"
            src={`https://www.youtube-nocookie.com/embed/${s.youtube}`}
            title={s.title}
            allow="encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </>
      );
    if (s.type === "discuss")
      return (
        <>
          {s.prompt && <p>{s.prompt}</p>}
          <ol className="eq-discuss">
            {s.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </>
      );
    const d = checkDialogue(texts[si] || "", s.phrases);
    return (
      <>
        <p>{s.prompt}</p>
        <ul className="eq-phrases">
          {s.phrases.map((p) => (
            <li key={p} className={d.used.includes(p) ? "used" : ""}>
              {p}
            </li>
          ))}
        </ul>
        <textarea
          aria-label="Your conversation"
          rows={6}
          value={texts[si] || ""}
          onChange={(e) => setTexts({ ...texts, [si]: e.target.value })}
          placeholder={s.placeholder}
        />
        <small className="eq-why">
          {d.lines} line{d.lines === 1 ? "" : "s"} · {d.used.length} expression
          {d.used.length === 1 ? "" : "s"} used {mark(d.ok)}
        </small>
        {reveal && <div className="eq-why">Example: {s.example}</div>}
      </>
    );
  }
  return (
    <section className="english-quiz">
      <button className="back-link" onClick={onBack}>
        ← All English quizzes
      </button>
      <div className="eyebrow">{quiz.kicker}</div>
      <h1>
        {quiz.title} <span>{quiz.subtitle}</span>
      </h1>
      <p>{quiz.intro}</p>
      {quiz.sections.map((s, si) => (
        <div key={si} className="eq-card">
          <h2>{s.title}</h2>
          {renderSection(s, si)}
        </div>
      ))}
      {quiz.credits && <p className="eq-credits">Photos: {quiz.credits.join(" · ")}</p>}
      <p className="feedback" role="status">
        {checked &&
          (allDone
            ? "Brilliant! Everything is correct. 🎉"
            : `${score} / ${key.length} correct${dialogues.every((d) => d.ok) ? "" : " · The writing task needs 4–5 lines and two expressions"}. Fix the ✗ ones and check again!`)}
      </p>
      <div className="center-actions">
        <button className="secondary" onClick={restart}>
          <RotateCcw size={17} /> Start again
        </button>
        <button className="secondary" onClick={() => setReveal(!reveal)}>
          <BookOpen size={17} /> {reveal ? "Hide answers" : "Show answers"}
        </button>
        <button className="primary" onClick={check}>
          Check my answers <Sparkles size={18} />
        </button>
      </div>
    </section>
  );
}
