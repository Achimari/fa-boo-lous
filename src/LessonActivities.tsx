import { useId, useState } from "react";
import type { DialogueTask, GapExercise as Exercise } from "./lesson";
import { load, save } from "./lesson";
import { acceptsWord, checkConversation, youtubeId } from "./practice";

export function GapExercise({ exercise, print = false }: { exercise: Exercise; print?: boolean }) {
  const [values, setValues] = useState<string[]>(exercise.items.map(() => ""));
  const [checked, setChecked] = useState(false), [revealed, setRevealed] = useState(false);
  const id = useId();
  const score = exercise.items.filter((q, i) => acceptsWord(values[i], q.answers)).length;
  return <div className="lx-practice">
    <p>{exercise.instruction}</p>
    {exercise.evidence && <p className="lx-warn">{exercise.evidence}</p>}
    <p className="lx-bank"><b>Word bank:</b> {exercise.bank.join(" · ")}</p>
    {!print && <datalist id={id}>{exercise.bank.map((word) => <option key={word} value={word} />)}</datalist>}
    <ol className="lx-gap-list">{exercise.items.map((q, i) => {
      const [before, after] = q.text.split("______");
      return <li key={i}><label>{before}{print ? <span className="lx-blank">________________</span> :
        <input aria-label={`Answer ${i + 1}`} autoComplete="off" list={id} value={values[i]} onChange={(e) => { setValues(values.map((v, k) => k === i ? e.target.value : v)); setChecked(false); }} />}{after}</label>
        {!print && checked && <span className="lx-practice-feedback">{acceptsWord(values[i], q.answers) ? "✓ Correct" : "↻ Try again"}</span>}
        {!print && revealed && <small className="lx-why">Answer: {q.answers.join(" / ")}{q.why && ` — ${q.why}`}</small>}
      </li>;
    })}</ol>
    {!print && <><div className="lx-practice-actions">
      <button className="lx-reveal" onClick={() => setChecked(true)}>Check this exercise</button>
      <button className="lx-reveal" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>{revealed ? "Hide answers" : "Reveal exercise answers"}</button>
      <button onClick={() => { setValues(exercise.items.map(() => "")); setChecked(false); setRevealed(false); }}>Clear this exercise</button>
    </div><p role="status">{checked ? `Exercise score: ${score} / ${exercise.items.length}. ` : ""}Practice only · separate from the vocabulary team quiz.</p></>}
  </div>;
}

export function DialoguePractice({ task, print = false }: { task: DialogueTask; print?: boolean }) {
  const [text, setText] = useState("");
  const result = checkConversation(text, task.phrases);
  return <div className="lx-practice">
    <p>{task.prompt}</p><p><b>Roles:</b> {task.roles.join(" · ")}</p>
    <ul className="lx-starters">{task.phrases.map((phrase) => <li key={phrase}>{phrase}</li>)}</ul>
    {print ? <div className="lx-dialogue-lines">{Array.from({ length: 6 }, (_, i) => <p key={i}>________________________________________________________________</p>)}</div> :
      <><textarea aria-label="Your band conversation" rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder="Band leader: …&#10;Musician: …&#10;Costume designer: …" />
        <p role="status">{result.lines} / 4–6 lines · {result.used.length} / at least 3 expressions. {result.ok ? "✓ Length and expression requirements met." : "Keep writing or include more expressions."}</p></>}
    <p className="lx-sub">Teacher feedback: Is the meaning clear? Does everyone contribute? Does the band find a solution? Creativity and opinions are not automatically graded.</p>
  </div>;
}

/** Configurable video uses the same safe YouTube embed as other lessons. */
export function ConfigurableVideo({ configKey, title, prompt, print = false }: { configKey: string; title: string; prompt: string; print?: boolean }) {
  const [video, setVideo] = useState(() => {
    const stored = load(configKey, { id: "" }).id;
    return typeof stored === "string" ? youtubeId(stored) || "" : "";
  });
  const [input, setInput] = useState(video), [error, setError] = useState(""), [stored, setStored] = useState(true);
  if (print) return <><p>{prompt}</p><p>Teacher supplies the correct “Finding Their Sound” clip. Listening answers are worksheet-derived and await clip verification.</p></>;
  return <div className="lx-config-video"><p>{prompt}</p>
    <p className="lx-warn">{video ? "Teacher-selected clip. Check it against the worksheet before teaching; adding a link does not verify the answers." : "Correct scene video missing. Add the Finding Their Sound clip below; the previous lesson’s clip has not been reused."}</p>
    {video && <><iframe className="lx-video" src={`https://www.youtube-nocookie.com/embed/${video}?rel=0`} title={title} allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
      <a className="lx-link" href={`https://www.youtube.com/watch?v=${video}`} target="_blank" rel="noreferrer">Video not playing? Open on YouTube ↗</a></>}
    <form className="lx-video-form" onSubmit={(e) => {
      e.preventDefault(); const id = youtubeId(input);
      if (!id) { setError("Enter a valid HTTPS YouTube link or 11-character video ID."); return; }
      setVideo(id); setStored(save(configKey, { id })); setError("");
    }}><label>Teacher: correct scene video<input value={input} onChange={(e) => setInput(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" /></label>
      <button type="submit" className="lx-reveal">Save clip</button>
      {video && <button type="button" onClick={() => { setVideo(""); setInput(""); setError(""); setStored(save(configKey, { id: "" })); }}>Remove clip</button>}
    </form>{error && <p role="alert">{error}</p>}{!stored && <p role="status">Storage unavailable: the clip works for this visit but will not survive a refresh.</p>}
  </div>;
}
