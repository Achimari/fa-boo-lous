import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Box as BlockIcon,
  ChevronDown,
  Eye,
  EyeOff,
  LifeBuoy,
  RotateCcw,
  Rocket,
  Smile,
  Users,
  X,
  Presentation as PresentIcon,
} from "lucide-react";
import type { Lesson } from "../lesson";
import { href, load, save, storageKey } from "../lesson";
import { LessonBar } from "../LessonViews";
import { COPY } from "../brand";
import { record, strings } from "./logic";
import type { Activity, Block } from "./types";
import MemeFrame from "./MemeFrame";
import { BlockView } from "./blocks";
import GameWorld from "./GameWorld";
import {
  loadPrefs,
  newRewards,
  playChime,
  savePrefs,
  type Prefs,
} from "./game";
import "./studio.css";
import { activityFrames, frameAddress, type ActivityFrame } from "./frames";
import "./focus.css";

/** Studio progress lives under its own key: it never touches quiz scores, worksheets or maths progress. */
export const studioKey = (lessonId: string) =>
  `${storageKey(lessonId)}:studio-v1`;
type Saved = {
  mode: "class" | "pair";
  blocks: Record<string, unknown>;
  solved: string[];
  rewarded: string[];
  captions: Record<string, string[]>;
};
const fresh = (): Saved => ({
  mode: "class",
  blocks: {},
  solved: [],
  rewarded: [],
  captions: {},
});
function readSaved(key: string): Saved {
  const d = load(key, fresh());
  const captions = Object.fromEntries(
    Object.entries(record(d.captions)).map(([k, v]) => [k, strings(v)]),
  );
  const solved = strings(d.solved);
  // Older saves have no "rewarded" list: treat what is already solved as celebrated.
  return {
    mode: d.mode === "pair" ? "pair" : "class",
    blocks: record(d.blocks),
    solved,
    rewarded: Array.isArray(d.rewarded) ? strings(d.rewarded) : solved,
    captions,
  };
}

type Ctx = {
  lesson: Lesson;
  mode: "class" | "pair";
  teacher: boolean;
  memes: boolean;
  activity: Activity;
  get: (blockId: string) => unknown;
  set: (blockId: string, value: unknown) => void;
  solve: () => void;
  block: (blockId: string) => Block | undefined;
};
const StudioCtx = createContext<Ctx | null>(null);
export const useStudio = () => useContext(StudioCtx)!;
/** Per-block saved state, validated by the block's own parser every time it is read. */
export function useBlock<T>(
  id: string,
  parse: (raw: unknown) => T,
): [T, (next: T) => void] {
  const ctx = useStudio();
  const value = useMemo(() => parse(ctx.get(id)), [ctx, id, parse]);
  return [value, (next: T) => ctx.set(id, next)];
}

export default function Studio({ lesson, item }: { lesson: Lesson; item?: string }) {
  const studio = lesson.studio!;
  const key = studioKey(lesson.id);
  const [saved, setSaved] = useState(() => readSaved(key));
  const [prefs, setPrefsState] = useState(loadPrefs);
  const setPrefs = (p: Prefs) => {
    setPrefsState(p);
    savePrefs(p);
  };
  const [teacher, setTeacher] = useState(false),
    [stored, setStored] = useState(true),
    [confirm, setConfirm] = useState<"" | "activity" | "lesson">("");
  const [hidden, setHidden] = useState<string[]>([]),
    [reward, setReward] = useState<string | null>(null);
  // No activity in the link: classic view opens the first core activity; the game world shows its mission board.
  const requestedActivity = item?.split("~")[0];
  const found = studio.activities.findIndex((a) => a.id === requestedActivity);
  const index =
    found >= 0
      ? found
      : Math.max(
          0,
          studio.activities.findIndex((a) => !a.optional),
        );
  const activity = studio.activities[index];
  const frames = activityFrames(activity, lesson);
  const requestedFrame = item?.split("~").slice(1).join("~");
  const frameIndex = Math.max(
    0,
    frames.findIndex((f) => f.id === requestedFrame),
  );
  const open = prefs.game ? (found >= 0 ? activity : null) : activity;
  const top = useRef<HTMLElement>(null);
  const rail = useRef<HTMLElement>(null);
  // The activity rail scrolls sideways on narrow screens: keep the current activity in view (without moving the page).
  useEffect(() => {
    const r = rail.current, a = r?.querySelector<HTMLElement>('[aria-current="step"]');
    if (r && a && r.scrollWidth > r.clientWidth) r.scrollLeft = a.offsetLeft - (r.clientWidth - a.offsetWidth) / 2;
  }, [index]);
  useEffect(() => {
    setStored(save(key, saved));
  }, [key, saved]);
  useEffect(() => {
    if (!prefs.game) top.current?.scrollIntoView({ block: "nearest" });
    setConfirm("");
  }, [activity.id, prefs.game]);
  // Celebrate each completed activity once, ever: repeated checks, resets and mode switches add nothing.
  useEffect(() => {
    const fresh = newRewards(saved.solved, saved.rewarded);
    if (!fresh.length) return;
    setSaved((s) => ({ ...s, rewarded: [...s.rewarded, ...fresh] }));
    setReward(fresh[fresh.length - 1]);
    if (prefs.sound && prefs.game) playChime();
  }, [saved.solved, saved.rewarded, prefs.sound, prefs.game]);
  const dismissReward = useCallback(() => setReward(null), []);
  const go = (i: number) => {
    location.hash = href(lesson.id, "lesson", studio.activities[i].id);
  };
  const goFrame = (n: number) => {
    if (n < 0 && index > 0) {
      const prev = studio.activities[index - 1];
      const fs = activityFrames(prev, lesson);
      location.hash = href(
        lesson.id,
        "lesson",
        frameAddress(prev, fs[fs.length - 1]),
      );
    } else if (n >= frames.length && index + 1 < studio.activities.length)
      go(index + 1);
    else if (n >= 0 && n < frames.length)
      location.hash = href(
        lesson.id,
        "lesson",
        frameAddress(activity, frames[n]),
      );
  };
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (
        (e.target as HTMLElement).closest(
          "input,textarea,select,button,a,.gw-world",
        ) ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      )
        return;
      if (e.key === "PageDown" || e.key === "ArrowRight") {
        e.preventDefault();
        goFrame(frameIndex + 1);
      }
      if (e.key === "PageUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        goFrame(frameIndex - 1);
      }
    };
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  });
  const ctx: Ctx = useMemo(
    () => ({
      lesson,
      mode: saved.mode,
      teacher,
      memes: prefs.memes,
      activity,
      get: (id) => saved.blocks[id],
      set: (id, value) =>
        setSaved((s) => ({ ...s, blocks: { ...s.blocks, [id]: value } })),
      solve: () =>
        setSaved((s) =>
          s.solved.includes(activity.id)
            ? s
            : { ...s, solved: [...s.solved, activity.id] },
        ),
      block: (id) =>
        studio.activities.flatMap((a) => a.blocks).find((b) => b.id === id),
    }),
    [lesson, saved, teacher, activity, studio, prefs.memes],
  );
  const resetActivity = () =>
    setSaved((s) => {
      const blocks = { ...s.blocks };
      activity.blocks.forEach((b) => delete blocks[b.id]);
      const captions = { ...s.captions };
      delete captions[activity.id];
      return {
        ...s,
        blocks,
        captions,
        solved: s.solved.filter((id) => id !== activity.id),
      };
    });
  const toggleGame = () => {
    // Keep the activity on screen: entering the game world opens the same activity, leaving it shows it again.
    if (!prefs.game && found < 0)
      location.hash = href(lesson.id, "lesson", activity.id);
    setPrefs({ ...prefs, game: !prefs.game });
  };
  const body = (
    <ActivityView
      activity={activity}
      index={index}
      total={studio.activities.length}
      next={studio.activities[index + 1]}
      game={prefs.game}
      frames={frames}
      frameIndex={frameIndex}
      goFrame={goFrame}
      saved={saved}
      setSaved={setSaved}
      teacher={teacher}
      extras={
        index === 0 || activity.id === studio.activities[0].id
          ? studio.teacherExtras
          : undefined
      }
      memes={prefs.memes}
      hidden={hidden.includes(activity.id)}
      hide={() => setHidden([...hidden, activity.id])}
      confirm={confirm === "activity"}
      askReset={() => setConfirm("activity")}
      cancel={() => setConfirm("")}
      reset={() => {
        resetActivity();
        setConfirm("");
      }}
    />
  );
  return (
    <StudioCtx.Provider value={ctx}>
      <section
        ref={top}
        className={`st st--${studio.look}${saved.mode === "pair" ? " is-pair" : " is-class"}${prefs.game ? " is-game" : ""}`}
        aria-label={`${studio.name}: interactive lesson`}
      >
        <LessonBar lesson={lesson} />
        {requestedActivity && found < 0 && (
          <p className="lx-stage-warn st-missing" role="status">
            “{requestedActivity}” isn’t an activity in this lesson. Choose one below.
          </p>
        )}
        <div className="st-bar">
          <div className="st-brand">
            <b>{studio.name}</b>
            <h1>{lesson.title}</h1>
          </div>
          <span className="st-label">{studio.label}</span>
          <button
            className="st-gameswitch"
            role="switch"
            aria-checked={prefs.game}
            onClick={toggleGame}
            title="Optional game world: the same activities as locations on a mission board"
          >
            <BlockIcon size={15} /> Block World{" "}
            <i>{prefs.game ? "On" : "Off"}</i>
          </button>
          <div
            className="st-switch"
            role="group"
            aria-label="How the class is working"
          >
            <button
              aria-pressed={saved.mode === "class"}
              onClick={() => setSaved({ ...saved, mode: "class" })}
            >
              <PresentIcon size={15} /> Class
            </button>
            <button
              aria-pressed={saved.mode === "pair"}
              onClick={() => setSaved({ ...saved, mode: "pair" })}
            >
              <Users size={15} /> Pairs
            </button>
          </div>
          <button
            className="st-iconbtn"
            aria-pressed={prefs.memes}
            aria-label={
              prefs.memes ? "Hide meme reactions" : "Show meme reactions"
            }
            onClick={() => setPrefs({ ...prefs, memes: !prefs.memes })}
          >
            <Smile size={15} />
          </button>
          <button
            className="st-teacher"
            aria-pressed={teacher}
            onClick={() => setTeacher(!teacher)}
          >
            {teacher ? <Eye size={15} /> : <EyeOff size={15} />} Teacher
          </button>
        </div>
        {prefs.game ? (
          <GameWorld
            lesson={lesson}
            studio={studio}
            open={open}
            solved={saved.solved}
            prefs={prefs}
            setPrefs={setPrefs}
            reward={reward}
            onDismissReward={dismissReward}
          >
            {body}
          </GameWorld>
        ) : (
          <>
            <nav className="st-rail" aria-label="Activities" ref={rail}>
              {studio.activities.map((a, i) => (
                <a
                  key={a.id}
                  href={href(lesson.id, "lesson", a.id)}
                  aria-current={i === index ? "step" : undefined}
                  className={`${a.optional ? "is-optional" : ""}${saved.solved.includes(a.id) ? " is-done" : ""}`}
                >
                  <b>{a.tag}</b>
                  <span>{a.title}</span>
                  <small>
                    {a.minutes}′{a.optional ? " · optional" : ""}
                  </small>
                </a>
              ))}
            </nav>
            {body}
          </>
        )}
        <div className="st-tools">
          {confirm === "lesson" ? (
            <span className="st-confirm">
              Clear every activity in this lesson (quiz scores and worksheets
              stay)?{" "}
              <button
                onClick={() => {
                  setSaved({
                    ...fresh(),
                    mode: saved.mode,
                    rewarded: saved.rewarded,
                  });
                  setConfirm("");
                }}
              >
                Yes, start again
              </button>
              <button onClick={() => setConfirm("")}>Cancel</button>
            </span>
          ) : (
            <button className="st-quiet" onClick={() => setConfirm("lesson")}>
              <RotateCcw size={14} /> Start the whole lesson again
            </button>
          )}
          {!stored && (
            <p role="status">
              {COPY.saveFailed}
            </p>
          )}
        </div>
      </section>
    </StudioCtx.Provider>
  );
}

type AV = {
  activity: Activity;
  index: number;
  total: number;
  next?: Activity;
  game: boolean;
  frames: ActivityFrame[];
  frameIndex: number;
  goFrame: (n: number) => void;
  saved: Saved;
  setSaved: (s: Saved) => void;
  teacher: boolean;
  extras?: { title: string; text: string[] }[];
  memes: boolean;
  hidden: boolean;
  hide: () => void;
  confirm: boolean;
  askReset: () => void;
  cancel: () => void;
  reset: () => void;
};
/** One activity: the same content and controls in the classic layout and inside the game world. */
function ActivityView({
  activity,
  index,
  total,
  next,
  game,
  frames,
  frameIndex,
  goFrame,
  saved,
  setSaved,
  teacher,
  extras,
  memes,
  hidden,
  hide,
  confirm,
  askReset,
  cancel,
  reset,
}: AV) {
  const [overview, setOverview] = useState(false);
  const current = frames[frameIndex];
  const blockbar = useRef<HTMLDivElement>(null),
    lastFrame = useRef(current.id);
  useEffect(() => {
    if (lastFrame.current !== current.id) {
      blockbar.current?.scrollIntoView({ block: "nearest" });
      lastFrame.current = current.id;
    }
  }, [current.id]);
  const memeReady =
    activity.meme &&
    (activity.meme.role !== "reveal" || saved.solved.includes(activity.id));
  return (
    <article className={`st-stage${game ? " is-game" : ""}`} key={activity.id}>
      <div className="st-head">
        <b className="st-tag">{activity.tag}</b>
        <div>
          <h2>{activity.title}</h2>
          <p>{activity.doing}</p>
        </div>
        <span className="st-meta">
          ⏱ {activity.minutes} min · {activity.grouping}
          {activity.optional ? " · optional" : ""}
          {saved.solved.includes(activity.id) ? " · ✓ complete" : ""}
        </span>
      </div>
      <div className="st-body">
        <div className="st-work">
          <div className="st-blockbar" ref={blockbar}>
            <span>{current.title}</span>
            <button
              aria-expanded={overview}
              onClick={() => setOverview(!overview)}
            >
              Blocks · {frameIndex + 1}/{frames.length}
            </button>
          </div>
          {overview && (
            <nav aria-label="Activity blocks" className="st-block-overview">
              {frames.map((f, i) => (
                <button
                  key={f.id}
                  aria-current={i === frameIndex ? "step" : undefined}
                  onClick={() => {
                    goFrame(i);
                    setOverview(false);
                  }}
                >
                  {i + 1}. {f.title}
                </button>
              ))}
            </nav>
          )}
          <div className="st-single-block" key={current.id}>
            <BlockView block={current.block} page={current.part} />
          </div>
        </div>
        <details className="st-optional" open={teacher || undefined}>
          <summary>Talk, reactions & help</summary>
          <aside className="st-side" aria-label="Talk, words and help">
            {current.block.kind === "lesson-step" &&
              current.block.step.meme &&
              memes && (
                <figure className="lx-meme">
                  <img
                    src={current.block.step.meme.src}
                    alt={current.block.step.meme.alt}
                  />
                  <figcaption>{current.block.step.meme.caption}</figcaption>
                </figure>
              )}
            {activity.meme &&
              memes &&
              !hidden &&
              (memeReady ? (
                <div className="st-memebox">
                  <button
                    className="st-quiet st-memeclose"
                    aria-label="Dismiss this reaction"
                    onClick={hide}
                  >
                    <X size={13} />
                  </button>
                  <MemeFrame
                    meme={activity.meme}
                    values={saved.captions[activity.id]}
                    onChange={(panels) =>
                      setSaved({
                        ...saved,
                        captions: { ...saved.captions, [activity.id]: panels },
                      })
                    }
                  />
                  <p className="st-meme-action">
                    <b>
                      {activity.meme.challenge
                        ? "Caption challenge"
                        : "Your turn"}
                      :
                    </b>{" "}
                    {activity.meme.action}
                  </p>
                </div>
              ) : (
                <p className="st-locked">
                  🎭 A reaction unlocks when you solve this.
                </p>
              ))}
            {activity.discuss && (
              <p className="st-discuss">
                <b>Talk</b>
                {activity.discuss}
              </p>
            )}
            {activity.vocab && (
              <p className="st-vocab" aria-label="Words to use">
                {activity.vocab.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </p>
            )}
            {activity.support && (
              <Fold icon={<LifeBuoy size={15} />} label="Help me start">
                {
                  <ul>
                    {activity.support.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                }
              </Fold>
            )}
            {activity.stretch && (
              <Fold icon={<Rocket size={15} />} label="Harder version">
                <p>{activity.stretch}</p>
              </Fold>
            )}
            {teacher && (
              <div className="st-notes">
                <b>Teacher</b>
                <p>{activity.teacher}</p>
                {extras?.map((x) => (
                  <Fold key={x.title} label={x.title}>
                    {x.text.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </Fold>
                ))}
              </div>
            )}
          </aside>
        </details>
      </div>
      <div className="st-foot">
        <button
          onClick={() => goFrame(frameIndex - 1)}
          disabled={index === 0 && frameIndex === 0}
        >
          <ArrowLeft size={16} /> Previous block
        </button>
        {confirm ? (
          <span className="st-confirm">
            Clear this activity? <button onClick={reset}>Yes, clear it</button>
            <button onClick={cancel}>Keep</button>
          </span>
        ) : (
          <button className="st-quiet" onClick={askReset}>
            <RotateCcw size={14} /> Reset activity
          </button>
        )}
        <span className="st-count">
          Activity {index + 1}/{total} · Block {frameIndex + 1}/{frames.length}
        </span>
        <button
          className="st-next"
          onClick={() => goFrame(frameIndex + 1)}
          disabled={!next && frameIndex === frames.length - 1}
        >
          {frameIndex < frames.length - 1
            ? "Next block"
            : next
              ? "Next activity: " + next.title
              : "Lesson complete"}{" "}
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  );
}

export function Fold({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <details className="st-fold">
      <summary>
        {icon}
        {label}
        <ChevronDown size={14} />
      </summary>
      <div>{children}</div>
    </details>
  );
}
