import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, ChevronDown, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { ConfigurableVideo } from "./LessonActivities";
import type { Lesson } from "./lesson";
import { href, load, save, storageKey } from "./lesson";
import { acceptsWord } from "./practice";
import { gradeSession } from "./session";
import MemeCelebration, { playMlgSound } from "./MemeCelebration";
import "./lesson-session.css";

type Answers = { words: Record<number, string>; choices: Record<string, number>; celebrated: boolean };
const empty = (): Answers => ({ words: {}, choices: {}, celebrated: false });
function readAnswers(key: string): Answers {
  const data = load(key, empty());
  // Saved browser data is optional, not trusted input to the answer checker.
  return {
    words: Object.fromEntries(Object.entries(data.words || {}).filter(([, v]) => typeof v === "string")),
    choices: Object.fromEntries(Object.entries(data.choices || {}).filter(([, v]) => typeof v === "number" && Number.isInteger(v))),
    celebrated: data.celebrated === true,
  };
}

/** One connected student flow, enabled by lesson data rather than a lesson-ID condition. */
export default function LessonSession({ lesson }: { lesson: Lesson }) {
  const config = lesson.session!;
  const key = `${storageKey(lesson.id)}:session-v2`;
  const [answers, setAnswers] = useState<Answers>(() => readAnswers(key));
  const [checks, setChecks] = useState({ bank: false, choices: false });
  const [stored, setStored] = useState(true), [sound, setSound] = useState(() => load(`${key}:settings`, { sound: true }).sound === true);
  const [confirm, setConfirm] = useState(false), [celebrating, setCelebrating] = useState(false);
  const stopSound = useRef<(() => void) | undefined>(undefined);
  const questions = lesson.quiz.filter((q) => q.type === "choice");
  const result = gradeSession(config.exercise, questions, answers.words, answers.choices);
  useEffect(() => { setStored(save(key, answers)); }, [key, answers]);
  useEffect(() => { save(`${key}:settings`, { sound }); if (!sound) stopSound.current?.(); }, [key, sound]);
  useEffect(() => () => stopSound.current?.(), []);
  const closeCelebration = () => { setCelebrating(false); stopSound.current?.(); };
  function celebrate() {
    stopSound.current?.();
    if (sound) stopSound.current = playMlgSound();
    setCelebrating(true);
  }
  function checkAll() {
    setChecks({ bank: true, choices: true });
    if (result.perfect && !answers.celebrated) {
      setAnswers({ ...answers, celebrated: true });
      celebrate();
    }
  }
  const talks = config.talks;
  const talk = (index: number) => talks[index] && <aside className="rs-talk" aria-label="Conversation break"><span>LET’S TALK <span>↗</span></span><h3>{talks[index].title}</h3><p>{talks[index].prompt}</p><small>Try: “{talks[index].starter}”</small></aside>;
  return <section className="rs-session">
    <div className="rs-topline"><a href={href()}><ArrowLeft size={16} /> All lessons</a><div>
      {lesson.related?.map((r) => <a key={r.id} href={href(r.id)}>{r.label} ↗</a>)}
      <button onClick={() => setSound(!sound)} aria-pressed={sound} aria-label={sound ? "Mute celebration sound" : "Enable celebration sound"}>{sound ? <Volume2 size={17} /> : <VolumeX size={17} />}<span>Sound {sound ? "on" : "off"}</span></button>
    </div></div>
    <div className="rs-heading"><div><span className="rs-label">ENGLISH / WATCH · TALK · PLAY</span><h1>{lesson.title}<span>{lesson.subtitle}</span></h1><p>Two quick tasks. A little conversation. A big finish.</p></div><div className="rs-hero-sticker" aria-label="Six-seven meme">6<span>7</span><small>THE BAND IS BACK.</small></div></div>
    <nav className="rs-task-nav" aria-label="Lesson tasks"><a href="#word-bank" onClick={(e) => { e.preventDefault(); document.getElementById("word-bank")?.scrollIntoView({ behavior: "instant", block: "start" }); }}><b>01</b> Word bank <span>6 questions</span></a><a href="#pick-answer" onClick={(e) => { e.preventDefault(); document.getElementById("pick-answer")?.scrollIntoView({ behavior: "instant", block: "start" }); }}><b>02</b> Pick an answer <span>{questions.length} questions</span></a><span className="rs-time">A2–B1 · 20–25 min</span></nav>
    <div className="rs-layout"><div className="rs-content">
      {config.videoKey && <details className="rs-watch"><summary><span><b>Watch the scene</b><small>Optional · add the teacher’s clip</small></span><ChevronDown size={18} /></summary><ConfigurableVideo configKey={config.videoKey} title={lesson.subtitle} prompt="Watch the band find its sound. Then try the tasks below." /></details>}
      {talk(0)}
      <section className="rs-task" id="word-bank" aria-labelledby="rs-bank-title">
        <div className="rs-task-heading"><span className="rs-task-number">01</span><div><h2 id="rs-bank-title">Find the missing word.</h2><p>Choose from the word bank or type your answer.</p></div><span className="rs-task-score">{checks.bank ? `${result.bankCorrect} / ` : ""}{config.exercise.items.length} words</span></div>
        <div className="rs-wordbank" aria-label="Word bank">{config.exercise.bank.map((word) => <span key={word}>{word}</span>)}</div>
        <datalist id="session-word-bank">{config.exercise.bank.map((word) => <option key={word} value={word} />)}</datalist>
        <ol className="rs-gaps">{config.exercise.items.map((q, i) => {
          const correct = acceptsWord(answers.words[i] || "", q.answers);
          const [before, after] = q.text.split("______");
          return <li key={i}><span className="rs-item-number">{String(i + 1).padStart(2, "0")}</span><div><label>{before}<input list="session-word-bank" aria-label={`Missing word ${i + 1}`} autoComplete="off" value={answers.words[i] || ""} aria-invalid={checks.bank && !correct} onChange={(e) => { setAnswers({ ...answers, words: { ...answers.words, [i]: e.target.value } }); setChecks({ ...checks, bank: false }); }} />{after}</label>{checks.bank && <small className={correct ? "rs-correct" : "rs-retry"}>{correct ? "✓ That’s it" : "Try another word from the bank."}</small>}</div></li>;
        })}</ol>
        <div className="rs-task-footer"><p role="status">{checks.bank ? `${result.bankCorrect} of ${config.exercise.items.length} correct. ${result.bankCorrect === config.exercise.items.length ? "Nice. On to task two." : "Have another go at the marked gaps."}` : "No timer. Take your time."}</p><button className="rs-secondary" onClick={() => setChecks({ ...checks, bank: true })}>Check word bank <Check size={17} /></button></div>
      </section>
      {talk(1)}
      <section className="rs-task" id="pick-answer" aria-labelledby="rs-choice-title">
        <div className="rs-task-heading"><span className="rs-task-number">02</span><div><h2 id="rs-choice-title">Pick the right answer.</h2><p>One answer for each question. You’ve got this.</p></div><span className="rs-task-score">{questions.length} questions</span></div>
        <div className="rs-questions">{questions.map((q, i) => <fieldset key={q.id}><legend><span>{String(i + 1).padStart(2, "0")}</span>{q.q}</legend><div className="rs-options">{q.options.map((o, k) => <label key={k} className={`${answers.choices[q.id] === k ? "is-picked" : ""} ${checks.choices && answers.choices[q.id] === k ? k === q.answer ? "is-correct" : "is-wrong" : ""}`}><input type="radio" name={`session-${q.id}`} checked={answers.choices[q.id] === k} onChange={() => { setAnswers({ ...answers, choices: { ...answers.choices, [q.id]: k } }); setChecks({ ...checks, choices: false }); }} /><b>{"ABC"[k]}</b><span>{o.text}</span>{answers.choices[q.id] === k && <Check size={17} />}</label>)}</div>{checks.choices && <p className={answers.choices[q.id] === q.answer ? "rs-correct" : "rs-retry"}>{answers.choices[q.id] === q.answer ? `✓ ${q.why}` : "Not quite. Try a different answer."}</p>}</fieldset>)}</div>
        <div className="rs-final-check"><div><b>{result.perfect && checks.choices ? "Every answer. Nailed." : "Ready for the sound check?"}</b><p role="status">{checks.choices ? `${result.bankCorrect + result.choiceCorrect} / ${result.total} correct across both tasks.` : "Get both tasks right to unlock the meme drop."}</p></div><button className="rs-primary" onClick={checkAll}>Check all answers <span>↗</span></button></div>
        {result.perfect && answers.celebrated && <button className="rs-replay" onClick={celebrate}>Replay the meme drop ✦</button>}
      </section>
      {talk(2)}
      <div className="rs-resources"><details><summary>Teacher notes & resources <ChevronDown size={15} /></summary><div><a href={href(lesson.id, "key")}>Answer key ↗</a><a href={href(lesson.id, "worksheet")}>Print worksheet ↗</a><a href={href(lesson.id, "sources")}>Media credits ↗</a><a href={href(lesson.id, "presentation")}>Presentation view ↗</a></div></details>{confirm ? <div className="rs-reset-confirm"><span>Clear this lesson’s answers?</span><button onClick={() => { setAnswers(empty()); setChecks({ bank: false, choices: false }); setConfirm(false); }}>Yes, start again</button><button onClick={() => setConfirm(false)}>Cancel</button></div> : <button onClick={() => setConfirm(true)}><RotateCcw size={14} /> Start again</button>}</div>
    </div><aside className="rs-sidebar">
      <div className="rs-progress"><span className="rs-label">YOUR SET LIST</span><h3>Small steps.<br />Big energy.</h3><div className="rs-progress-track"><span style={{ width: `${result.answered / result.total * 100}%` }} /></div><p>{result.answered} / {result.total} answered</p><ol><li><span>01</span> Fill the gaps {checks.bank && result.bankCorrect === config.exercise.items.length && <Check size={16} />}</li><li><span>02</span> Pick your answers {checks.choices && result.choiceCorrect === questions.length && <Check size={16} />}</li><li><span>✦</span> Unlock the meme drop</li></ol></div>
      <figure className="rs-meme"><div><img src={config.meme.src} alt={config.meme.alt} /><span>six<br /><em>seven.</em></span></div><figcaption>{config.meme.caption}</figcaption><small>Correct answers: +aura. Guessing: also allowed.</small></figure>
      <div className="rs-locked"><span>✦</span><b>{result.perfect && answers.celebrated ? "ABSOLUTE CINEMA" : "LOCKED IN."}</b><small>{result.perfect && answers.celebrated ? "Your encore is unlocked." : "One word at a time."}</small></div>
      {!stored && <p role="status" className="rs-retry">Storage unavailable. Your answers work for this visit.</p>}
    </aside></div>
    {celebrating && <MemeCelebration score={result.total} video={config.memeVideo} onClose={closeCelebration} />}
  </section>;
}
