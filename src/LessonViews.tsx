import { type CSSProperties, type ReactNode, type Ref, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Eye,
  LayoutGrid,
  Maximize,
  MessageCircle,
  MoreHorizontal,
  NotebookPen,
  Presentation as PresentIcon,
  Printer,
  RotateCcw,
  Trophy,
  X,
} from "lucide-react";
import { QuizPage } from "./EnglishQuiz";
import { ConfigurableVideo, DialoguePractice, GapExercise } from "./LessonActivities";
import LessonSession from "./LessonSession";
import CaseInvestigation from "./CaseInvestigation";
import Supermarket, { ShopPrint } from "./Supermarket";
import "./lesson-stage.css";
import {
  clock,
  conversationOf,
  Fact,
  Field,
  Form,
  formKey,
  groupsKey,
  load,
  ResearchCard,
  save,
  findLesson,
  href,
  Lesson,
  lessons,
  loadQuiz,
  Media,
  Meme,
  Mode,
  MODES,
  parseRoute,
  Question,
  QuizState,
  saveQuiz,
  Step,
  toggleAward,
  totals,
} from "./lesson";

const L = "ABCDEFGH";
const go = (...parts: (string | undefined)[]) => (location.hash = href(...parts));
/** A lesson's theme is a set of CSS custom properties applied to its decks and printables. */
const themed = (l: Lesson) => l.theme as CSSProperties | undefined;

function useHash() {
  const [h, setH] = useState(location.hash);
  useEffect(() => {
    const f = () => setH(location.hash);
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return h;
}

/** ←/→ (and PageUp/PageDown for clickers) unless the teacher is typing. */
function useArrows(prev: () => void, next: () => void, extra?: (k: string) => void) {
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, select, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") next();
      else if (e.key === "ArrowLeft" || e.key === "PageUp") prev();
      else extra?.(e.key.toLowerCase());
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  });
}

export default function Lessons() {
  const route = parseRoute(useHash());
  const lesson = findLesson(route?.id);
  if (!route?.id) return <Library />;
  if (!lesson) return <NotFound what={`No lesson called “${route.id}”.`} />;
  const mode = route.mode;
  if (mode && !MODES.includes(mode)) return <NotFound what={`“${mode}” is not a lesson view.`} lesson={lesson} />;
  switch (mode) {
    case undefined:
    case "lesson":
      if (lesson.shop) return <Supermarket key={lesson.id} lesson={lesson} item={route.item} />;
      return lesson.session ? <LessonSession key={lesson.id} lesson={lesson} /> : <LessonHome lesson={lesson} />;
    case "presentation":
      return <Presentation lesson={lesson} stepId={route.item} />;
    case "conversation":
      return <Conversation lesson={lesson} item={route.item} />;
    case "quiz":
      return <QuizMode key={lesson.id} lesson={lesson} item={route.item} />;
    case "worksheet":
      return lesson.shop ? <ShopPrint lesson={lesson} mode="worksheet" /> : lesson.legacy ? (
        <QuizPage quiz={lesson.legacy} onBack={() => go(lesson.id)} onWin={() => {}} />
      ) : (
        <Worksheet lesson={lesson} />
      );
    case "activity":
      return lesson.form ? <FormView lesson={lesson} form={lesson.form} /> : <NotFound what="This lesson has no group worksheet." lesson={lesson} />;
    case "research":
      return lesson.cards ? <Research lesson={lesson} cards={lesson.cards} /> : <NotFound what="This lesson has no research cards." lesson={lesson} />;
    case "investigation":
      return lesson.investigation ? <CaseInvestigation key={lesson.id} lesson={lesson} /> : <NotFound what="This lesson has no pair investigation." lesson={lesson} />;
    default:
      return <PrintView lesson={lesson} mode={mode} />;
  }
}

function NotFound({ what, lesson }: { what: string; lesson?: Lesson }) {
  return (
    <section className="english-quiz lx-page">
      <a className="back-link" href={href()}>
        ← All lessons
      </a>
      <h1>Not found</h1>
      <p>{what}</p>
      <p>
        <a className="lx-link" href={lesson ? href(lesson.id) : href()}>
          {lesson ? `Open ${lesson.title}` : "Browse the lesson library"}
        </a>
      </p>
    </section>
  );
}

/** Which views a lesson offers: derived from its content, never configured by hand. */
function viewsOf(l: Lesson): { mode: Mode; label: string; icon: ReactNode }[] {
  const v: { mode: Mode; label: string; icon: ReactNode }[] = [
    { mode: "presentation", label: "Present", icon: <PresentIcon size={16} /> },
  ];
  if (l.session || l.shop) v.unshift({ mode: "lesson", label: "Start lesson", icon: <NotebookPen size={16} /> });
  if (conversationOf(l).length) v.push({ mode: "conversation", label: "Conversation", icon: <MessageCircle size={16} /> });
  if (l.quiz.length) v.push({ mode: "quiz", label: "Team quiz", icon: <Trophy size={16} /> });
  v.push({ mode: "worksheet", label: l.legacy ? "Interactive worksheet" : "Student worksheet", icon: <NotebookPen size={16} /> });
  if (l.form) v.push({ mode: "activity", label: `${l.form.title} worksheet`, icon: <NotebookPen size={16} /> });
  if (l.cards) v.push({ mode: "research", label: "Groups & research cards", icon: <LayoutGrid size={16} /> });
  if (l.investigation) v.push({ mode: "investigation", label: "Pair investigation", icon: <MessageCircle size={16} /> });
  v.push({ mode: "key", label: "Teacher notes & key", icon: <Eye size={16} /> });
  v.push({ mode: "handout", label: "Slide handout", icon: <Printer size={16} /> });
  v.push({ mode: "sources", label: "Sources & credits", icon: <ExternalLink size={16} /> });
  return v;
}

function Library() {
  const [search, setSearch] = useState("");
  const visible = lessons.filter((l) => `${l.title} ${l.subtitle} ${l.summary}`.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <section className="english-quiz lx-page lx-library">
      <div className="eyebrow">LESSONS</div>
      <h1>
        Lesson library <span>Present, talk and play.</span>
      </h1>
      <p>Pick a story. Find something to talk about.</p>
      <label className="rs-library-search">Find your next lesson<input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search lessons, stories or topics…" /></label>
      <div className="lx-cards">
        {visible.map((l) => (
          <article key={l.id} className="eq-card lx-card">
            <a className="lx-card-head" href={href(l.id)}>
              <span className="eq-pick-icon">{l.icon}</span>
              <span>
                <small>{l.kicker}</small>
                <b>{l.title}</b>
                <span>{l.subtitle}</span>
              </span>
            </a>
            {l.meta && <p className="lx-meta">{l.meta}</p>}
            <a className="rs-library-open" href={href(l.id)}>{l.session || l.shop ? "Start lesson" : "Open lesson"} <ArrowRight size={16} /></a>
          </article>
        ))}
      </div>
      {!visible.length && <p role="status">No lessons match “{search}”. Try another title or topic.</p>}
    </section>
  );
}

function LessonHome({ lesson }: { lesson: Lesson }) {
  return (
    <section className="english-quiz lx-page">
      <a className="back-link" href={href()}>
        ← All lessons
      </a>
      <div className="eyebrow">{lesson.kicker}</div>
      <h1>
        {lesson.title} <span>{lesson.subtitle}</span>
      </h1>
      <p>{lesson.summary}</p>
      <div className="lx-modes">
        {lesson.related?.map((related) => <a key={related.id} href={href(related.id)}>{related.label} →</a>)}
        {lessons.filter((l) => l.related?.some((r) => r.id === lesson.id)).map((l) => <a key={l.id} href={href(l.id)}>Continue with {l.title} →</a>)}
      </div>
      {lesson.meta && <p className="lx-meta">{lesson.meta}</p>}
      <div className="lx-modes lx-modes-big">
        {viewsOf(lesson).map((v) => (
          <a key={v.mode} href={href(lesson.id, v.mode)}>
            {v.icon} {v.label}
          </a>
        ))}
      </div>
      <p className="lx-meta">
        Direct link: <code>{location.origin + location.pathname + href(lesson.id, "presentation")}</code>
      </p>
    </section>
  );
}

/* ───────────────────────── Stage: the full-screen shell for presenting ───────────────────────── */

/** While a stage view is open, the site header and footer step aside (see lesson-stage.css). */
function usePresenting() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("lx-presenting");
    return () => root.classList.remove("lx-presenting");
  }, []);
}

function Stage(p: {
  lesson: Lesson;
  label: ReactNode;
  tools?: ReactNode;
  nav: ReactNode;
  children: ReactNode;
  className?: string;
  stageRef?: Ref<HTMLDivElement>;
}) {
  usePresenting();
  return (
    <div className={`lx-stage ${p.className || ""}`} ref={p.stageRef} style={themed(p.lesson)}>
      <div className="lx-topbar">
        <a className="lx-home" href={href(p.lesson.id)}>
          <ArrowLeft size={18} aria-hidden="true" />
          <span>{p.lesson.title}</span>
        </a>
        <span className="lx-where">{p.label}</span>
        <div className="lx-tools">{p.tools}</div>
      </div>
      <div className="lx-canvas lx-sv">{p.children}</div>
      {p.nav}
    </div>
  );
}

function StageNav(p: { i: number; n: number; counter: string; onPrev: () => void; onNext: () => void; noun: string; last?: boolean }) {
  return (
    <div className="lx-nav">
      <div className="lx-progress" aria-hidden="true">
        <i style={{ width: `${(Math.min(p.i + 1, p.n) / p.n) * 100}%` }} />
      </div>
      <button onClick={p.onPrev} disabled={p.i === 0} aria-label={`Previous ${p.noun}`}>
        <ArrowLeft size={22} />
      </button>
      <span aria-live="polite">{p.counter}</span>
      <button onClick={p.onNext} disabled={p.last ?? p.i >= p.n - 1} aria-label={`Next ${p.noun}`}>
        <ArrowRight size={22} />
      </button>
    </div>
  );
}

/** Secondary views live in one small menu instead of the toolbar. */
function MoreMenu({ lesson, current }: { lesson: Lesson; current: Mode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: Event) => ref.current?.open && !ref.current.contains(e.target as Node) && (ref.current.open = false);
    addEventListener("pointerdown", close);
    return () => removeEventListener("pointerdown", close);
  }, []);
  return (
    <details className="lx-more" ref={ref} onKeyDown={(e) => e.key === "Escape" && ref.current && (ref.current.open = false)}>
      <summary className="lx-tool" aria-label="More lesson views" title="More lesson views">
        <MoreHorizontal size={18} />
      </summary>
      <div className="lx-menu">
        {viewsOf(lesson)
          .filter((v) => v.mode !== current)
          .map((v) => (
            <a key={v.mode} href={href(lesson.id, v.mode)}>
              {v.icon} {v.label}
            </a>
          ))}
      </div>
    </details>
  );
}

/** A slide as shown: long discussions and word lists become several focused frames. */
type Frame = { id: string; step: Step; part?: string };
const WORDS_PER_FRAME = 4;
export function framesOf(steps: Step[]): Frame[] {
  return steps.flatMap((s): Frame[] => {
    if (s.kind === "discuss" && !s.write && s.prompts.length > 1)
      return s.prompts.map((prompt, k) => ({
        id: k ? `${s.id}~${k + 1}` : s.id,
        step: { ...s, prompts: [prompt], meme: k ? undefined : s.meme },
        part: `${k + 1} of ${s.prompts.length}`,
      }));
    if (s.kind === "vocab" && s.words.length > WORDS_PER_FRAME + 1) {
      const parts = Math.ceil(s.words.length / WORDS_PER_FRAME);
      return Array.from({ length: parts }, (_, k) => ({
        id: k ? `${s.id}~${k + 1}` : s.id,
        step: { ...s, words: s.words.slice(k * WORDS_PER_FRAME, (k + 1) * WORDS_PER_FRAME), meme: k ? undefined : s.meme },
        part: `${k + 1} of ${parts}`,
      }));
    }
    return [{ id: s.id, step: s }];
  });
}

/* ───────────────────────── Presentation ───────────────────────── */

function Presentation({ lesson, stepId }: { lesson: Lesson; stepId?: string }) {
  const frames = framesOf(lesson.steps);
  const found = frames.findIndex((f) => f.id === stepId);
  const i = Math.max(0, found),
    frame = frames[i],
    step = frame.step,
    n = frames.length;
  const [notes, setNotes] = useState(false),
    [overview, setOverview] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setNotes(false);
    setOverview(false);
  }, [frame.id]);
  const to = (k: number) => k >= 0 && k < n && go(lesson.id, "presentation", frames[k].id);
  const full = () =>
    document.fullscreenElement ? document.exitFullscreen() : deck.current?.requestFullscreen?.().catch(() => {});
  useArrows(
    () => to(i - 1),
    () => to(i + 1),
    (k) => (k === "n" ? setNotes((v) => !v) : k === "f" ? full() : k === "escape" && (setOverview(false), setNotes(false))),
  );
  const phases = [...new Set(frames.map((f) => f.step.phase))];
  return (
    <Stage
      lesson={lesson}
      stageRef={deck}
      label={
        <>
          {step.phase}
          {frame.part && <small> · {frame.part}</small>}
        </>
      }
      tools={
        <>
          <button className="lx-tool" onClick={() => setOverview((v) => !v)} aria-expanded={overview} aria-label="Slides" title="Slide overview">
            <LayoutGrid size={18} />
            <span>Slides</span>
          </button>
          <button className="lx-tool" onClick={() => setNotes((v) => !v)} aria-pressed={notes} disabled={!step.notes} aria-label="Notes" title="Teacher notes (N)">
            <NotebookPen size={18} />
            <span>Notes</span>
          </button>
          <button className="lx-tool" onClick={full} aria-label="Fullscreen" title="Fullscreen (F)">
            <Maximize size={18} />
            <span>Fullscreen</span>
          </button>
          <MoreMenu lesson={lesson} current="presentation" />
        </>
      }
      nav={<StageNav i={i} n={n} counter={`${i + 1} / ${n}`} noun="slide" onPrev={() => to(i - 1)} onNext={() => to(i + 1)} />}
    >
      {stepId && found < 0 && (
        <p className="lx-stage-warn" role="status">
          Slide “{stepId}” doesn't exist; showing the first slide.
        </p>
      )}
      <Slide key={frame.id} step={step} title={i === 0 && step.kind === "big"} />
      {overview && (
        <nav className="lx-overview" aria-label="Slide overview">
          <div className="lx-overview-head">
            <b>All slides</b>
            <button className="lx-tool" onClick={() => setOverview(false)} aria-label="Close overview">
              <X size={18} />
            </button>
          </div>
          <div className="lx-overview-grid">
            {phases.map((ph) => (
              <div key={ph}>
                <b>{ph}</b>
                {frames.map((f, k) =>
                  f.step.phase === ph ? (
                    <a key={f.id} href={href(lesson.id, "presentation", f.id)} aria-current={k === i}>
                      <span>{k + 1}</span> {f.step.title}
                      {f.part && <small> ({f.part})</small>}
                    </a>
                  ) : null,
                )}
              </div>
            ))}
          </div>
        </nav>
      )}
      {notes && step.notes && (
        <aside className="lx-notes" aria-label="Teacher notes">
          <div className="lx-notes-head">
            <b>Teacher notes</b>
            <button className="lx-tool" onClick={() => setNotes(false)} aria-label="Close notes">
              <X size={16} />
            </button>
          </div>
          <p>{step.notes}</p>
        </aside>
      )}
    </Stage>
  );
}

function Pic({ m, className }: { m: Media; className?: string }) {
  const [broken, setBroken] = useState(false);
  return broken ? (
    <div className={`lx-missing ${className || ""}`} role="img" aria-label={m.alt}>
      Image unavailable: {m.src}
    </div>
  ) : (
    <img className={className} src={m.src} alt={m.alt} onError={() => setBroken(true)} />
  );
}

/** Memes support the task: a plain picture and a readable caption, never a decorated card. */
function MemeCard({ meme }: { meme: Meme }) {
  return (
    <figure className="lx-meme">
      <Pic m={meme} />
      <figcaption>{meme.caption}</figcaption>
    </figure>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="lx-label">{children}</p>;
}

/** Old content sometimes packs several starters into one string ("I made… / We can…"). */
const splitStarters = (items: string[]) => items.flatMap((s) => s.split(" / ")).filter(Boolean);

/**
 * One slide. `print` = student handout: no memes, no notes, nothing revealed.
 * `title` = the lesson's opening slide.
 */
export function Slide({ step, print, title }: { step: Step; print?: boolean; title?: boolean }) {
  const [shown, setShown] = useState(false);
  const RevealBtn = ({ label = "Reveal" }: { label?: string }) =>
    print ? null : (
      <button className="lx-reveal" onClick={() => setShown((v) => !v)} aria-expanded={shown}>
        <Eye size={18} /> {shown ? "Hide" : label}
      </button>
    );
  // The heading is the thing students answer; the step title becomes a small label above it.
  let heading: ReactNode = <h2 className="lx-title">{step.title}</h2>;
  let body: ReactNode;
  switch (step.kind) {
    case "big":
      if (title) heading = <h1 className="lx-title lx-title-xl">{step.title}</h1>;
      // With a picture, the title sits beside it so the picture can use the full height.
      const inCopy = step.image ? heading : null;
      if (step.image) heading = null;
      body = (
        <div className={`lx-columns${step.image ? " lx-has-figure" : ""}`}>
          <div className="lx-copy">
            {inCopy}
            {step.text && <p className="lx-lede">{step.text}</p>}
            {step.list && (
              <ul className="lx-points">
                {step.list.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {step.facts && <Facts items={step.facts} />}
            {step.sub && <p className="lx-aside">{step.sub}</p>}
            {step.link && !print && (
              <a className="lx-cta" href={step.link.href}>
                {step.link.label} <ArrowRight size={18} />
              </a>
            )}
          </div>
          {step.image && (
            <figure className="lx-figure">
              <Pic m={step.image} className="lx-img" />
            </figure>
          )}
        </div>
      );
      break;
    case "map":
      body = (
        <div className="lx-map">
          <figure className="lx-map-fig">
            <Pic m={step.image} />
            {step.pins?.map((p) => (
              <span key={p.label} className={`lx-pin${p.left ? " lx-pin-left" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <span>{p.label}</span>
              </span>
            ))}
          </figure>
          <ul className="lx-legend" aria-label="Map legend">
            {step.legend.map((l) => (
              <li key={l.label}>
                <i style={{ background: l.color }} aria-hidden="true" />
                <b>{l.label}</b> <span>{l.text}</span>
              </li>
            ))}
          </ul>
          <p className="lx-credit">
            Map: {step.image.credit}. {step.image.licence}.
          </p>
        </div>
      );
      break;
    case "poll":
      body = <Poll options={step.options} />;
      break;
    case "discuss":
      heading = (
        <>
          <Label>{step.title}</Label>
          {step.prompts.length === 1 ? (
            <h2 className="lx-prompt">{step.prompts[0]}</h2>
          ) : (
            <ol className="lx-prompt-list">
              {step.prompts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          )}
        </>
      );
      body = (
        <>
          {step.starters && (
            <div className="lx-block">
              <Label>Sentence starters</Label>
              <Starters items={splitStarters(step.starters)} />
            </div>
          )}
          {step.followUps && (
            <div className="lx-block">
              <Label>Follow-up</Label>
              <ul className="lx-followups">
                {step.followUps.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      );
      break;
    case "vocab":
      body = (
        <>
          <dl className="lx-words">
            {step.words.map((w) => (
              <div key={w.word}>
                <dt>{w.word}</dt>
                <dd>
                  {w.meaning}
                  {w.example && <span className="lx-eg">“{w.example}”</span>}
                </dd>
              </div>
            ))}
          </dl>
          {step.starters && (
            <div className="lx-block">
              <Label>Sentence starters</Label>
              <Starters items={splitStarters(step.starters)} />
            </div>
          )}
        </>
      );
      break;
    case "question":
      heading = step.title !== step.question.q ? <Label>{step.title}</Label> : null;
      body = (
        <>
          <QuestionView q={step.question} revealed={shown} prominent />
          <div className="lx-actions">
            <RevealBtn label="Reveal answer" />
          </div>
          {step.discuss && (
            <p className="lx-talk">
              <MessageCircle size={20} aria-hidden="true" /> {step.discuss}
            </p>
          )}
        </>
      );
      break;
    case "photo":
      heading = null;
      body = (
        <div className="lx-investigate">
          <figure className="lx-figure lx-figure-lead">
            <Pic m={step.photo} className="lx-img" />
          </figure>
          <div className="lx-copy">
            <h2 className="lx-title">{step.title}</h2>
            <Label>Prediction time</Label>
            <ul className="lx-points">
              {step.prompts.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      );
      break;
    case "table":
      body = (
        <>
          <ol className="lx-steps-inline">
            {step.instructions.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
          <NoteTable columns={step.columns} rows={step.rows} />
        </>
      );
      break;
    case "exercise":
      body = <GapExercise exercise={step.exercise} print={print} />;
      break;
    case "dialogue":
      body = <DialoguePractice task={step.task} print={print} />;
      break;
    case "video":
      if (step.configKey) {
        body = <ConfigurableVideo configKey={step.configKey} title={step.title} prompt={step.prompt} print={print} />;
        break;
      }
      heading = null;
      body = (
        <>
          <div className="lx-video-head">
            <h2 className="lx-title">{step.title}</h2>
            <p className="lx-instruction">
              {step.prompt}
              {step.end !== undefined && <b> Pause at {clock(step.end)}.</b>}
            </p>
          </div>
          {!print && (
            <div className="lx-player">
              <iframe
                className="lx-video"
                src={`https://www.youtube-nocookie.com/embed/${step.youtube}?rel=0${step.start ? `&start=${step.start}` : ""}${step.end ? `&end=${step.end}` : ""}`}
                title={step.title}
                allow="encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          <p className="lx-fallback">
            Video not playing?{" "}
            <a href={`https://www.youtube.com/watch?v=${step.youtube}&t=${step.start || 0}s`} target="_blank" rel="noreferrer">
              Open it on YouTube at {clock(step.start || 0)} <ExternalLink size={13} />
            </a>{" "}
            {step.end !== undefined ? `and pause at ${clock(step.end)}.` : "Play only the named story and pause at its end."}
          </p>
        </>
      );
      break;
    case "checkpoint":
      body = (
        <div className="lx-check">
          <div className="lx-check-media">
            <Pic m={step.photo} className="lx-img" />
            <div>
              {shown && !print ? (
                <div className="lx-reveal-box">
                  <h3>
                    {step.reveal.name} <small>{step.reveal.place}</small>
                  </h3>
                  <dl>
                    {step.reveal.facts.map((f) => (
                      <div key={f.label}>
                        <dt>{f.label}</dt>
                        <dd>{f.text}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="lx-credit">
                    Photo: {step.photo.credit}, {step.photo.licence}
                  </p>
                </div>
              ) : (
                <p className="lx-instruction">Who are they? What did you predict? What did the video show?</p>
              )}
              <RevealBtn label="Reveal the facts" />
            </div>
          </div>
          <div className="lx-check-side">
            <CheckQuestion q={step.check} print={print} />
            <p className="lx-talk">
              <MessageCircle size={20} aria-hidden="true" /> {step.discuss}
            </p>
          </div>
        </div>
      );
      break;
    case "meme":
      body = null;
  }
  const meme = !print && step.meme;
  return (
    <section
      className={`lx-slide lx-kind-${step.kind}${title ? " lx-kind-title" : ""}${meme ? " lx-with-meme" : ""}`}
      aria-label={step.title}
    >
      <div className="lx-main">
        {heading}
        {body}
      </div>
      {meme && <MemeCard meme={meme} />}
    </section>
  );
}

/** The quick check inside a checkpoint has its own, separate reveal. */
function CheckQuestion({ q, print }: { q: Question; print?: boolean }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="lx-quick">
      <Label>Quick check · not scored</Label>
      <QuestionView q={q} revealed={shown} />
      {!print && (
        <button className="lx-reveal" onClick={() => setShown((v) => !v)} aria-expanded={shown}>
          <Eye size={18} /> {shown ? "Hide" : "Reveal answer"}
        </button>
      )}
    </div>
  );
}

function Poll({ options }: { options: string[] }) {
  const [votes, setVotes] = useState(options.map(() => 0));
  const max = Math.max(1, ...votes);
  return (
    <div className="lx-poll">
      {options.map((o, i) => (
        <button
          key={o}
          onClick={() => setVotes(votes.map((v, k) => (k === i ? v + 1 : v)))}
          style={{ ["--w" as string]: `${(votes[i] / max) * 100}%` }}
          aria-label={`${o}: ${votes[i]} votes. Add a vote.`}
        >
          <span>{o}</span> <b>{votes[i]}</b>
        </button>
      ))}
      <button className="lx-text-btn" onClick={() => setVotes(options.map(() => 0))}>
        <RotateCcw size={14} /> Clear votes
      </button>
    </div>
  );
}

function Starters({ items }: { items: string[] }) {
  return (
    <ul className="lx-starters" aria-label="Sentence starters">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function NoteTable({ columns, rows, blank }: { columns: string[]; rows: string[]; blank?: boolean }) {
  return (
    <table className={`lx-table${blank ? " lx-table-blank" : ""}`}>
      <thead>
        <tr>
          <th></th>
          {columns.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r}>
            <th>{r}</th>
            {columns.map((c) => (
              <td key={c}></td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Shared question renderer: choice, matching (keyboard and click via native selects) and open answers.
 * `prominent` = the question is the slide's heading.
 */
export function QuestionView({ q, revealed, prominent }: { q: Question; revealed: boolean; prominent?: boolean }) {
  const [pick, setPick] = useState<number | null>(null),
    [pairs, setPairs] = useState<Record<number, string>>({});
  const text = prominent ? <h2 className="lx-q-text">{q.q}</h2> : <p className="lx-q-text">{q.q}</p>;
  if (q.type === "choice")
    return (
      <div className="lx-q">
        {text}
        <div className={`lx-options${q.options.length > 3 && q.options.every((o) => o.text.length < 28) ? " lx-options-grid" : ""}`}>
          {q.options.map((o, k) => {
            const state = revealed ? (k === q.answer ? "ok" : pick === k ? "bad" : "dim") : pick === k ? "picked" : "";
            return (
              <button key={k} aria-pressed={pick === k} onClick={() => setPick(k)} className={state}>
                <b aria-hidden="true">{L[k]}</b>
                <span className="lx-option-text">
                  {o.img && !o.img.includes("/") && <span className="lx-option-emoji">{o.img} </span>}
                  {o.text}
                </span>
                {state === "ok" && (
                  <span className="lx-state">
                    <Check size={18} aria-hidden="true" /> Correct
                  </span>
                )}
                {state === "bad" && (
                  <span className="lx-state">
                    <X size={18} aria-hidden="true" /> Not this one
                  </span>
                )}
                {state === "picked" && <span className="lx-state">Chosen</span>}
              </button>
            );
          })}
        </div>
        {revealed && (
          <p className="lx-why">
            <b>Why: </b>
            {q.why}
          </p>
        )}
      </div>
    );
  // Short labels (e.g. Weather / Climate) go straight into the dropdown: one column, no A/B legend.
  const short = q.type === "match" && q.meanings.every((m) => m.length <= 14);
  if (q.type === "match")
    return (
      <div className="lx-q">
        {text}
        <div className={`lx-match${short ? " lx-match-short" : ""}${q.pictures ? " lx-match-pictures" : ""}`}>
          <ol className="lx-match-items">
            {q.items.map((m, k) => (
              <li key={k}>
                <span className="lx-term">{m.expr}</span>
                <select aria-label={`Meaning for ${m.expr}`} value={pairs[k] || ""} onChange={(e) => setPairs({ ...pairs, [k]: e.target.value })}>
                  <option value="">?</option>
                  {q.meanings.map((meaning, li) => (
                    <option key={li} value={L[li]}>
                      {short ? `${L[li]} · ${meaning}` : L[li]}
                    </option>
                  ))}
                </select>
                {revealed &&
                  (!pairs[k] ? (
                    <b className="ans">
                      <ArrowRight size={16} aria-hidden="true" />
                      {L[m.answer]}
                      <span className="lx-sr"> is the answer</span>
                    </b>
                  ) : (
                    <b className={pairs[k] === L[m.answer] ? "ok" : "bad"}>
                      {pairs[k] === L[m.answer] ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
                      {L[m.answer]}
                      <span className="lx-sr">{pairs[k] === L[m.answer] ? " correct" : " is the answer; not this one"}</span>
                    </b>
                  ))}
                {revealed && m.why && <small className="lx-item-why">{m.why}</small>}
              </li>
            ))}
          </ol>
          {!short && (
            <ul className="lx-meanings">
              {q.meanings.map((meaning, k) => (
                <li key={k} className={Object.values(pairs).includes(L[k]) ? "used" : ""}>
                  <b>{L[k]}</b> <span>{meaning}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {revealed && q.why && (
          <p className="lx-why">
            <b>Why: </b>
            {q.why}
          </p>
        )}
      </div>
    );
  return (
    <div className="lx-q">
      {text}
      {revealed && (
        <div className="lx-why">
          <b>Model answer:</b> {q.model}
          <br />
          <b>Accept:</b> {q.accept.join(" / ")}
        </div>
      )}
    </div>
  );
}

/** Plain-text answer for keys and tests. */
export function answerText(q: Question) {
  if (q.type === "choice") return `${L[q.answer]}) ${q.options[q.answer].text}`;
  if (q.type === "match") return q.items.map((m) => `${m.expr} → ${L[m.answer]}`).join(" · ");
  return q.model;
}

/* ───────────────────────── Conversation ───────────────────────── */

function Conversation({ lesson, item }: { lesson: Lesson; item?: string }) {
  const cards = conversationOf(lesson),
    n = cards.length;
  const i = Math.min(n - 1, Math.max(0, Number(item) - 1 || 0)),
    c = cards[i];
  const vocab = lesson.steps.find((s) => s.kind === "vocab");
  const to = (k: number) => k >= 0 && k < n && go(lesson.id, "conversation", String(k + 1));
  useArrows(
    () => to(i - 1),
    () => to(i + 1),
  );
  if (!c) return <NotFound what="This lesson has no discussion prompts." lesson={lesson} />;
  return (
    <Stage
      lesson={lesson}
      className="lx-convo"
      label={<>Conversation · {c.phase}</>}
      tools={
        <>
          <span className="lx-tool-note">Opinions: no wrong answers, no scores</span>
          <MoreMenu lesson={lesson} current="conversation" />
        </>
      }
      nav={<StageNav i={i} n={n} counter={`${i + 1} / ${n}`} noun="prompt" onPrev={() => to(i - 1)} onNext={() => to(i + 1)} />}
    >
      <section className={`lx-slide lx-kind-discuss${vocab?.kind === "vocab" ? " lx-with-side" : ""}`} aria-label="Conversation prompt">
        <div className="lx-main">
          <p className="lx-big">{c.prompt}</p>
          {c.starters && (
            <div className="lx-block">
              <Label>Sentence starters</Label>
              <Starters items={splitStarters(c.starters)} />
            </div>
          )}
          {c.followUps && (
            <div className="lx-block">
              <Label>Follow-up</Label>
              <ul className="lx-followups">
                {c.followUps.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {vocab?.kind === "vocab" && (
          <aside className="lx-wordbank" aria-label="Word bank">
            <Label>Word bank</Label>
            <ul>
              {vocab.words.map((w) => (
                <li key={w.word}>{w.word}</li>
              ))}
            </ul>
            {vocab.starters && (
              <>
                <Label>Useful language</Label>
                <Starters items={splitStarters(vocab.starters)} />
              </>
            )}
          </aside>
        )}
      </section>
    </Stage>
  );
}

/* ───────────────────────── Team quiz ───────────────────────── */

function QuizMode({ lesson, item }: { lesson: Lesson; item?: string }) {
  const [s, setS] = useState<QuizState>(() => loadQuiz(lesson.id)),
    [stored, setStored] = useState(true),
    [confirm, setConfirm] = useState(false);
  useEffect(() => setStored(saveQuiz(lesson.id, s)), [lesson.id, s]);
  const qs = lesson.quiz,
    n = qs.length,
    results = item === "results",
    i = results ? n : Math.min(n - 1, Math.max(0, qs.findIndex((q) => q.id === item))),
    q = qs[i];
  const to = (k: number) => k >= 0 && k <= n && go(lesson.id, "quiz", k === n ? "results" : qs[k].id);
  useArrows(
    () => to(i - 1),
    () => to(i + 1),
  );
  const t = totals(s);
  const scoreboard = (
    <aside className="lx-board" aria-label="Scoreboard">
      <Label>Scoreboard</Label>
      {s.teams.map((name, k) => (
        <label key={k}>
          <input
            aria-label={`Team ${k + 1} name`}
            value={name}
            onChange={(e) => setS({ ...s, teams: s.teams.map((x, j) => (j === k ? e.target.value : x)) })}
          />
          <span className="lx-total">{t[k]}</span>
        </label>
      ))}
      <div className="lx-board-tools">
        <button onClick={() => setS({ ...s, teams: [...s.teams, `Team ${L[s.teams.length]}`] })} disabled={s.teams.length >= 6}>
          + Team
        </button>
        <button
          onClick={() => {
            const last = s.teams.length - 1;
            const awards = Object.fromEntries(Object.entries(s.awards).map(([k, a]) => [k, a.filter((x) => x !== last)]));
            setS({ teams: s.teams.slice(0, -1), awards });
          }}
          disabled={s.teams.length <= 2}
        >
          − Team
        </button>
        {confirm ? (
          <>
            <button
              className="lx-danger"
              onClick={() => {
                setS({ ...s, awards: {} });
                setConfirm(false);
              }}
            >
              Yes, clear scores
            </button>
            <button onClick={() => setConfirm(false)}>Cancel</button>
          </>
        ) : (
          <button onClick={() => setConfirm(true)}>
            <RotateCcw size={14} /> Reset scores
          </button>
        )}
      </div>
      {!stored && <small>Storage unavailable: scores won't survive a refresh.</small>}
    </aside>
  );
  return (
    <Stage
      lesson={lesson}
      className="lx-quiz"
      label="Team quiz"
      tools={
        <>
          <nav className="lx-dots" aria-label="Questions">
            {qs.map((x, k) => (
              <a key={x.id} href={href(lesson.id, "quiz", x.id)} aria-current={k === i} className={s.awards[x.id]?.length ? "done" : ""}>
                {k + 1}
              </a>
            ))}
            <a href={href(lesson.id, "quiz", "results")} aria-current={results}>
              <Trophy size={14} aria-label="Results" />
            </a>
          </nav>
          <MoreMenu lesson={lesson} current="quiz" />
        </>
      }
      nav={
        <StageNav i={i} n={n} counter={results ? "Results" : `${i + 1} / ${n}`} noun="question" last={results} onPrev={() => to(i - 1)} onNext={() => to(i + 1)} />
      }
    >
      {results ? (
        <section className={`lx-slide lx-kind-results${lesson.celebration ? " lx-with-meme" : ""}`} aria-label="Final scores">
          <div className="lx-main">
            <h2 className="lx-title">Final scores</h2>
            <ol className="lx-podium">
              {s.teams
                .map((name, k) => ({ name, score: t[k] }))
                .sort((a, b) => b.score - a.score)
                .map((x) => (
                  <li key={x.name}>
                    <span>{x.name}</span> <b>{x.score}</b>
                  </li>
                ))}
            </ol>
            {!lesson.celebration && scoreboard}
          </div>
          {lesson.celebration && <MemeCard meme={lesson.celebration} />}
        </section>
      ) : (
        <QuizQuestion key={q.id} q={q} index={i} state={s} onAward={(team) => setS(toggleAward(s, q.id, team))} scoreboard={scoreboard} />
      )}
    </Stage>
  );
}

function QuizQuestion(p: { q: Question; index: number; state: QuizState; onAward: (t: number) => void; scoreboard: ReactNode }) {
  const [shown, setShown] = useState(false);
  const got = p.state.awards[p.q.id] || [];
  return (
    <section className="lx-slide lx-kind-quiz lx-with-side" aria-label={`Question ${p.index + 1}`}>
      <div className="lx-main">
        <Label>
          Question {p.index + 1} · {p.q.type === "match" ? "all pairs = 1 point" : p.q.type === "open" ? "teacher judges" : "1 point"}
        </Label>
        <QuestionView q={p.q} revealed={shown} prominent />
        <div className="lx-award">
          <button className="lx-reveal" onClick={() => setShown((v) => !v)} aria-expanded={shown}>
            <Eye size={18} /> {shown ? "Hide answer" : "Reveal answer"}
          </button>
          <span>Point to:</span>
          {p.state.teams.map((name, k) => (
            <button key={k} aria-pressed={got.includes(k)} onClick={() => p.onAward(k)}>
              {got.includes(k) && <Check size={16} aria-hidden="true" />} {name}
            </button>
          ))}
        </div>
      </div>
      <div className="lx-side">
        {p.scoreboard}
        {p.q.meme && <MemeCard meme={p.q.meme} />}
      </div>
    </section>
  );
}

/* ───────────────────────── Printables ───────────────────────── */

export function PrintShell({ lesson, title, children, tools, head = true, wide }: { lesson: Lesson; title: string; children: ReactNode; tools?: ReactNode; head?: boolean; wide?: boolean }) {
  return (
    <section className={`lx-print${wide ? " lx-print-wide" : ""}`} style={themed(lesson)}>
      <div className="lx-noprint lx-print-bar">
        <a className="back-link" href={href(lesson.id)}>
          ← {lesson.title}
        </a>
        <span className="lx-print-tools">
          {tools}
          <button className="primary" onClick={() => print()}>
            <Printer size={17} /> Print
          </button>
        </span>
      </div>
      {head && (
        <div className="lx-print-head">
          <small>{lesson.kicker}</small>
          <h1>
            {lesson.title}: {lesson.subtitle}
          </h1>
          <h2>{title}</h2>
        </div>
      )}
      {children}
    </section>
  );
}

function Worksheet({ lesson }: { lesson: Lesson }) {
  if (lesson.session) return <PrintShell lesson={lesson} title="Two tasks + conversation">
    <p className="lx-name">Name: ______________________ Date: __________</p>
    <div className="lx-print-block"><h3>Task 1. Word bank</h3><GapExercise exercise={lesson.session.exercise} print /></div>
    <div className="lx-print-block"><h3>Task 2. Pick an answer</h3><ol className="lx-key">{lesson.quiz.map((q) => q.type === "choice" && <li key={q.id}><b>{q.q}</b><p>{q.options.map((o, k) => `${L[k]}) ${o.text}`).join(" · ")}</p><p>Answer: ______</p></li>)}</ol></div>
    <div className="lx-print-block"><h3>Let’s talk · not scored</h3>{lesson.session.talks.map((t) => <p className="lx-lines" key={t.title}>{t.prompt}</p>)}</div>
  </PrintShell>;
  const match = lesson.steps.find((s) => s.kind === "question" && s.question.type === "match");
  const photos = lesson.steps.filter((s) => s.kind === "photo");
  const tables = lesson.steps.filter((s) => s.kind === "table");
  const writes = lesson.steps.filter((s) => s.kind === "discuss" && s.write);
  let n = 0;
  return (
    <PrintShell lesson={lesson} title="Student worksheet">
      <p className="lx-name">Name: ______________________ Team: ______________ Date: __________</p>
      {lesson.steps.map((s) => s.kind === "exercise" ? (
        <div className="lx-print-block" key={s.id}><h3>{++n}. {s.title}</h3><GapExercise exercise={s.exercise} print /></div>
      ) : s.kind === "dialogue" ? (
        <div className="lx-print-block" key={s.id}><h3>{++n}. {s.title}</h3><DialoguePractice task={s.task} print /></div>
      ) : null)}
      {match?.kind === "question" && match.question.type === "match" && (
        <div className="lx-print-block">
          <h3>
            {++n}. {match.question.q}
          </h3>
          <div className="lx-match lx-match-print">
            <ol>
              {match.question.items.map((m) => (
                <li key={m.expr}>
                  {m.expr} <span className="lx-blank">____</span>
                </li>
              ))}
            </ol>
            <ul className="lx-meanings">
              {match.question.meanings.map((m, k) => (
                <li key={k}>
                  <b>{L[k]}</b> {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {photos.length > 0 && (
        <div className="lx-print-block">
          <h3>{++n}. Picture investigation: my predictions</h3>
          <NoteTable columns={["What I notice", "My prediction"]} rows={photos.map((p) => p.title)} blank />
        </div>
      )}
      {tables.map(
        (t) =>
          t.kind === "table" && (
            <div className="lx-print-block" key={t.id}>
              <h3>
                {++n}. {t.title}
              </h3>
              <p>{t.instructions.join(" → ")}</p>
              <NoteTable columns={t.columns} rows={t.rows} blank />
            </div>
          ),
      )}
      {lesson.quiz.length > 0 && (
        <div className="lx-print-block">
          <h3>{++n}. Team quiz answers</h3>
          <div className="lx-answers">
            {lesson.quiz.map((q, k) => (
              <span key={q.id}>
                {k + 1}. {q.type === "open" ? "________________________________________" : "______"}
              </span>
            ))}
          </div>
        </div>
      )}
      {writes.map(
        (w) =>
          w.kind === "discuss" && (
            <div className="lx-print-block" key={w.id}>
              <h3>
                {++n}. {w.title}
              </h3>
              {w.prompts.map((p) => (
                <p key={p} className="lx-lines">
                  {p}
                </p>
              ))}
            </div>
          ),
      )}
    </PrintShell>
  );
}

function PrintView({ lesson, mode }: { lesson: Lesson; mode: Mode }) {
  if (mode === "handout")
    return (
      <PrintShell lesson={lesson} title="Slide handout (no notes, no answers)">
        <div className="lx-handout">
          {lesson.steps
            .filter((s) => s.kind !== "meme")
            .map((s) => (
              <div className="lx-sv lx-handout-slide" key={s.id} style={themed(lesson)}>
                <Slide step={s} print />
              </div>
            ))}
        </div>
      </PrintShell>
    );
  if (mode === "sources") {
    const media = new Map<string, Media>();
    const add = (m?: Media) => m && media.set(m.src, m);
    lesson.steps.forEach((s) => {
      add(s.meme);
      if (s.kind === "photo" || s.kind === "checkpoint") add(s.photo);
      if (s.kind === "big") add(s.image);
      if (s.kind === "map") add(s.image);
    });
    lesson.quiz.forEach((q) => add(q.meme));
    add(lesson.celebration);
    add(lesson.session?.meme);
    add(lesson.session?.memeVideo);
    Object.values(lesson.shop?.memes ?? {}).forEach(add);
    lesson.shop?.stories.forEach((c) => add(c.meme));
    return (
      <PrintShell lesson={lesson} title="Sources and media credits">
        {lesson.credits && <p>{lesson.credits.join(" · ")}</p>}
        {lesson.sources && (
          <div className="lx-print-block">
            <h3>Factual sources</h3>
            <ol className="lx-sources">
              {lesson.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url}>{s.label}</a>
                  <br />
                  <small>Supports: {s.supports}</small>
                </li>
              ))}
            </ol>
          </div>
        )}
        <div className="lx-print-block">
          <h3>Images</h3>
          {media.size ? (
            <table className="lx-table lx-credits">
              <thead>
                <tr>
                  <th>File</th>
                  <th>Used as</th>
                  <th>Credit</th>
                  <th>Licence</th>
                </tr>
              </thead>
              <tbody>
                {[...media.values()].map((m) => (
                  <tr key={m.src}>
                    <td>
                      <a href={m.source}>{m.src.split("/").pop()}</a>
                    </td>
                    <td>{"caption" in m ? `Meme: “${(m as Meme).caption}”` : m.alt}</td>
                    <td>{m.credit}</td>
                    <td>{m.licence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>{lesson.credits?.join(" · ") || "No images."}</p>
          )}
        </div>
      </PrintShell>
    );
  }
  if (lesson.shop && mode === "key") return <ShopPrint lesson={lesson} mode="key" />;
  // Teacher key: quiz answers + every in-slide check + slide-by-slide notes.
  const checks = lesson.steps.flatMap((s): { s: Step; q: Question }[] => (s.kind === "question" ? [{ s, q: s.question }] : s.kind === "checkpoint" ? [{ s, q: s.check }] : []));
  if (lesson.session) return <PrintShell lesson={lesson} title="Teacher notes and answer key">
    <div className="lx-print-block"><h3>Task 1. Word bank · {lesson.session.exercise.items.length} points</h3><ol className="lx-key">{lesson.session.exercise.items.map((q, i) => <li key={i}>{q.answers.join(" / ")}</li>)}</ol></div>
    <div className="lx-print-block"><h3>Task 2. Pick an answer · {lesson.quiz.length} points</h3><ol className="lx-key">{lesson.quiz.map((q) => <li key={q.id}><b>{q.q}</b><p>{answerText(q)}</p>{q.type === "choice" && <small>{q.why}</small>}</li>)}</ol></div>
    <div className="lx-print-block"><h3>Conversation · no single correct answer</h3>{lesson.session.talks.map((t) => <p key={t.title}><b>{t.title}</b> {t.prompt} Starter: {t.starter}</p>)}</div>
    <p>Two tasks, 12 points. Use the supplied worksheet vocabulary. The scene video is optional and still needs the teacher’s correct link; these vocabulary questions do not assess unverified scene details. An all-correct check unlocks the six-seven celebration. Sound can be muted; reduced motion shows a static result. Answers persist separately from other lessons and maths progress.</p>
  </PrintShell>;
  return (
    <PrintShell lesson={lesson} title="Teacher notes and answer key">
      {lesson.credits && <p>{lesson.credits.join(" · ")}</p>}
      {lesson.steps.map((s) => s.kind === "exercise" ? (
        <div key={s.id} className="lx-print-block"><h3>{s.title} · separate practice score /{s.exercise.items.length}</h3>
          {s.exercise.evidence && <p>{s.exercise.evidence}</p>}
          <ol className="lx-key">{s.exercise.items.map((q, i) => <li key={i}><b>{q.answers.join(" / ")}</b>{q.why && ` — ${q.why}`}</li>)}</ol>
        </div>
      ) : s.kind === "dialogue" ? (
        <div key={s.id} className="lx-print-block"><h3>{s.title} · teacher feedback</h3><p>4–6 non-empty lines and at least three supplied expressions. The tool checks these observable requirements only. Assess clarity, participation, creativity and whether the band finds a solution. No single correct dialogue.</p></div>
      ) : null)}
      {lesson.quiz.length > 0 && (
        <div className="lx-print-block">
          <h3>
            Team quiz ({lesson.quiz.length} questions, 1 point each{lesson.quiz.some((q) => q.type === "match") && "; matching = 1 point when every pair is correct"})
          </h3>
          <ol className="lx-key">
            {lesson.quiz.map((q) => (
              <li key={q.id}>
                <b>{q.q}</b>
                <br />✓ {answerText(q)}
                {q.type === "open" && <> · Accept: {q.accept.join(" / ")}</>}
                {q.type !== "open" && q.why && <small> · {q.why}</small>}
                {q.note && <small className="lx-evidence">Evidence: {q.note}</small>}
              </li>
            ))}
          </ol>
        </div>
      )}
      {!lesson.legacy && checks.length > 0 && (
        <div className="lx-print-block">
          <h3>In-slide checks (not scored)</h3>
          <ul className="lx-key">
            {checks.map(({ s, q }) => (
              <li key={s.id}>
                <b>{s.title}:</b> {q.q} ✓ {answerText(q)}
              </li>
            ))}
          </ul>
        </div>
      )}
      {lesson.investigation && <div className="lx-print-block"><h3>Pair investigation · discussion guide</h3><p>No single correct top three. Assess the explanation, evidence and consideration of alternatives.</p><ol className="lx-key">{lesson.investigation.cases.map((c) => <li key={c.id}><b>{c.title}:</b> {c.teacherNote}</li>)}</ol></div>}
      {lesson.steps.some((s) => s.notes) && (
        <div className="lx-print-block">
          <h3>Slide-by-slide notes</h3>
          <ol className="lx-key">
            {lesson.steps.map((s) => (
              <li key={s.id}>
                <b>
                  {s.title}
                  {s.kind === "video" && s.end !== undefined && ` (play ${clock(s.start || 0)}–${clock(s.end)})`}
                </b>
                {s.kind === "checkpoint" && (
                  <>
                    {" "}
                    — {s.reveal.name}, {s.reveal.place}
                  </>
                )}
                {s.notes && <> — {s.notes}</>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </PrintShell>
  );
}

function Facts({ items }: { items: Fact[] }) {
  return (
    <dl className="lx-facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>{f.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ───────────────────────── Group worksheet (printable, optionally typed in) ───────────────────────── */

function FormView({ lesson, form }: { lesson: Lesson; form: Form }) {
  const key = formKey(lesson.id);
  const [v, setV] = useState<Record<string, string>>(() => load(key, {}));
  const [blank, setBlank] = useState(false),
    [confirm, setConfirm] = useState(false),
    [stored, setStored] = useState(true);
  useEffect(() => setStored(save(key, v)), [key, v]);
  const val = (id: string) => (blank ? "" : v[id] || "");
  const set = (id: string, value: string) => setV((old) => ({ ...old, [id]: value }));
  const input = (f: Field) =>
    f.lines && f.lines > 1 ? (
      <textarea aria-label={f.label} rows={f.lines} value={val(f.id)} onChange={(e) => set(f.id, e.target.value)} />
    ) : (
      <input aria-label={f.label} value={val(f.id)} onChange={(e) => set(f.id, e.target.value)} />
    );
  const printBlank = () => {
    flushSync(() => setBlank(true));
    print();
    setBlank(false);
  };
  const tools = (
    <>
      <button onClick={printBlank}>
        <Printer size={17} /> Print blank copy
      </button>
      {confirm ? (
        <>
          <button
            className="lx-danger"
            onClick={() => {
              setV({});
              setConfirm(false);
            }}
          >
            Yes, clear typed answers
          </button>
          <button onClick={() => setConfirm(false)}>Cancel</button>
        </>
      ) : (
        <button onClick={() => setConfirm(true)}>
          <RotateCcw size={15} /> Clear
        </button>
      )}
    </>
  );
  return (
    <PrintShell lesson={lesson} title={form.title} tools={tools} head={false}>
      <p className="lx-noprint lx-form-help">
        Typing is optional: answers are saved on this device only, separately from quiz scores. {!stored && "Storage is unavailable, so answers won't survive a refresh. "}
        {form.origin}
      </p>
      {form.pages.map((page, pi) => (
        <div className="lx-form-page" key={pi}>
          <div className="lx-form-head">
            <h1>
              {form.title.toUpperCase()}
              {page.title && <span> • {page.title.toUpperCase()}</span>}
            </h1>
            {pi === 0 && (
              <>
                <p className="lx-form-sub">{form.subtitle}</p>
                <p>
                  <b>YOUR MISSION</b> {form.mission}
                </p>
              </>
            )}
          </div>
          {page.blocks.map((b, bi) => (
            <div className={`lx-fblock lx-f-${b.layout}`} key={bi}>
              {b.title && <h2>{b.title.toUpperCase()}</h2>}
              {b.intro && b.layout !== "inline" && <p className="lx-fintro">{b.intro}</p>}
              {b.layout === "table" && (
                <table className="lx-ftable">
                  <tbody>
                    {b.fields!.map((f) => (
                      <tr key={f.id}>
                        <th>{f.label}</th>
                        <td>{input(f)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {b.layout === "inline" && (
                <p className="lx-finline">
                  {b.intro && <b>{b.intro}</b>}
                  {b.fields!.map((f) => (
                    <label key={f.id}>
                      {f.label} {input(f)}
                    </label>
                  ))}
                </p>
              )}
              {b.layout === "panels" && (
                <div className="lx-panels">
                  {b.panels!.map((p) => (
                    <section key={p.title}>
                      <h3>■ {p.title.toUpperCase()}</h3>
                      {p.fields.map((f) => (
                        <label key={f.id}>
                          <span>{f.label}</span>
                          {f.hint && <small>{f.hint}</small>}
                          {input(f)}
                        </label>
                      ))}
                    </section>
                  ))}
                </div>
              )}
              {b.layout === "lines" &&
                b.fields!.map((f) => (
                  <label className="lx-fline" key={f.id}>
                    <span>{f.label}</span> {input(f)}
                  </label>
                ))}
              {b.layout === "list" && (
                <ul className="lx-flist">
                  {b.items!.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              {b.layout === "checklist" && (
                <ul className="lx-fcheck">
                  {b.fields!.map((f) => (
                    <li key={f.id}>
                      <label>
                        <input type="checkbox" checked={val(f.id) === "1"} onChange={(e) => set(f.id, e.target.checked ? "1" : "")} /> {f.label}
                      </label>
                    </li>
                  ))}
                </ul>
              )}
              {b.note && <p className="lx-fnote">{b.note}</p>}
            </div>
          ))}
          <div className="lx-form-foot">
            <span>{form.footer}</span>
            <span>Page {pi + 1}</span>
          </div>
        </div>
      ))}
    </PrintShell>
  );
}

/* ───────────────────────── Group list + offline research cards ───────────────────────── */

type GroupRow = { group: string; place: string; members: string };

function Research({ lesson, cards }: { lesson: Lesson; cards: ResearchCard[] }) {
  const key = groupsKey(lesson.id);
  const defaults = () => ({ rows: cards.map((c, i): GroupRow => ({ group: `Group ${i + 1}`, place: c.place, members: "" })) });
  const [s, setS] = useState(() => load(key, defaults()));
  const [confirm, setConfirm] = useState(false),
    [stored, setStored] = useState(true);
  useEffect(() => setStored(save(key, s)), [key, s]);
  const edit = (i: number, k: keyof GroupRow, value: string) => setS({ rows: s.rows.map((r, j) => (j === i ? { ...r, [k]: value } : r)) });
  return (
    <PrintShell lesson={lesson} title="Groups and research cards" wide>
      <div className="lx-print-block">
        <h3>Group list</h3>
        <p className="lx-noprint lx-form-help">The teacher can edit this list. It is saved on this device only, separately from quiz scores and typed worksheets.</p>
        <table className="lx-table lx-groups">
          <thead>
            <tr>
              <th>Group</th>
              <th>Place</th>
              <th>Members</th>
              <th className="lx-noprint"></th>
            </tr>
          </thead>
          <tbody>
            {s.rows.map((r, i) => (
              <tr key={i}>
                <td>
                  <input aria-label={`Group ${i + 1} name`} value={r.group} onChange={(e) => edit(i, "group", e.target.value)} />
                </td>
                <td>
                  <input aria-label={`Group ${i + 1} place`} list="lx-places" value={r.place} onChange={(e) => edit(i, "place", e.target.value)} />
                </td>
                <td>
                  <input aria-label={`Group ${i + 1} members`} value={r.members} onChange={(e) => edit(i, "members", e.target.value)} />
                </td>
                <td className="lx-noprint">
                  <button aria-label={`Remove group ${i + 1}`} onClick={() => setS({ rows: s.rows.filter((_, j) => j !== i) })}>
                    <X size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <datalist id="lx-places">
          {cards.map((c) => (
            <option key={c.place} value={c.place} />
          ))}
        </datalist>
        <div className="lx-noprint lx-row">
          <button onClick={() => setS({ rows: [...s.rows, { group: `Group ${s.rows.length + 1}`, place: "", members: "" }] })}>+ Group</button>
          {confirm ? (
            <>
              <button
                className="lx-danger"
                onClick={() => {
                  setS(defaults());
                  setConfirm(false);
                }}
              >
                Yes, reset the list
              </button>
              <button onClick={() => setConfirm(false)}>Cancel</button>
            </>
          ) : (
            <button onClick={() => setConfirm(true)}>
              <RotateCcw size={14} /> Reset list
            </button>
          )}
          {!stored && <small>Storage unavailable: changes won't survive a refresh.</small>}
        </div>
      </div>
      <div className="lx-print-block">
        <h3>Research cards</h3>
        <div className="lx-rcards">
          {cards.map((c) => (
            <article className="lx-rcard" key={c.place}>
              <h4>
                {c.place}
                <small>
                  {c.group} · {c.region}
                </small>
              </h4>
              <Facts items={c.facts} />
              <p>
                <b>Ideas to check</b> (common, not rules for everyone):
              </p>
              <ul>
                {c.ideas.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="lx-rsrc">
                <b>Sources</b>
              </p>
              <ol className="lx-rsrc">
                {c.sources.map((x) => (
                  <li key={x.url}>
                    <a href={x.url}>{x.label}</a>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </PrintShell>
  );
}
