import { useEffect, useState } from "react";
import { BookOpen, Check, Leaf, RotateCcw } from "lucide-react";
import { href, load, save, type Lesson } from "./lesson";
import { LessonBar } from "./LessonViews";
import { COPY } from "./brand";
import {
  answerNumber,
  calculate,
  EXITS,
  jumps,
  LAB_KEY,
  decoy,
  MAZES,
  mazeMove,
  makeTen,
  MODELS,
  STORIES,
  TABS,
  type Tab,
  type Op,
} from "./numberLab";
import "./number-lab.css";
type Complete = (id: string) => void;
const equation = (a: number, b: number, op: Op = "+") => `${a} ${op} ${b}`;
/** Feedback: "ok" = the step is right, "retry" = have another go. Wording and icon differ, not only colour. */
type Say = { text: string; tone?: "ok" | "retry" } | null;
const okSay = (text: string): Say => ({ text, tone: "ok" });
const retry = (text: string): Say => ({ text, tone: "retry" });
const info = (text: string): Say => ({ text });
function Response({ say }: { say: Say }) {
  return (
    <p className={`nl-feedback${say?.tone ? ` is-${say.tone}` : ""}`} role="status">
      {say?.tone === "ok" && <Check size={18} aria-hidden="true" />}
      {say?.tone === "retry" && <RotateCcw size={18} aria-hidden="true" />}
      <span>{say?.text || "Try it, then explain your thinking to a partner."}</span>
    </p>
  );
}
function Answer({
  label,
  onCheck,
}: {
  label: string;
  onCheck: (value: number | null) => void;
}) {
  const [value, setValue] = useState("");
  return (
    <form
      className="nl-answer"
      onSubmit={(e) => {
        e.preventDefault();
        onCheck(answerNumber(value));
      }}
    >
      <label>
        {label}
        <input
          inputMode="numeric"
          autoComplete="off"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </label>
      <button type="submit">Check answer</button>
    </form>
  );
}
function Count({ done, onDone }: { done: string[]; onDone: Complete }) {
  const modes = [
    {
      id: "forward",
      label: "Count to 20",
      numbers: Array.from({ length: 20 }, (_, i) => i + 1),
    },
    {
      id: "backward",
      label: "Back from 20",
      numbers: Array.from({ length: 20 }, (_, i) => 20 - i),
    },
    {
      id: "twos",
      label: "Count in twos",
      numbers: Array.from({ length: 10 }, (_, i) => (i + 1) * 2),
    },
  ];
  const [mode, setMode] = useState(0),
    [index, setIndex] = useState(0),
    [message, setMessage] = useState<Say>(null);
  const task = modes[mode],
    finished = index === task.numbers.length;
  return (
    <>
      <h2>Wake up your number brain.</h2>
      <p>
        Say the next number, then tap its card. Try a clap, a step or a finger
        tap with each number.
      </p>
      <div className="nl-options">
        {modes.map((m, i) => (
          <button
            key={m.id}
            aria-pressed={mode === i}
            onClick={() => {
              setMode(i);
              setIndex(0);
              setMessage(null);
            }}
          >
            {m.label}
            {done.includes("count-" + m.id) && " ✓"}
          </button>
        ))}
      </div>
      <p className="nl-big-number" aria-label="Last number">
        {index ? task.numbers[index - 1] : "Ready?"}
      </p>
      <div className="nl-number-cards">
        {Array.from({ length: 21 }, (_, n) => (
          <button
            key={n}
            disabled={finished}
            onClick={() => {
              if (n === task.numbers[index]) {
                setIndex(index + 1);
                setMessage(okSay(
                  `${n}! ${index + 1 === task.numbers.length ? "Sequence complete. Try another counting pattern." : "Keep going."}`,
                ));
                if (index + 1 === task.numbers.length)
                  onDone("count-" + task.id);
              } else
                setMessage(retry(
                  "Try again. Say the number after the last one. For twos, skip one number.",
                ));
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <Response say={message} />
      <div className="nl-talk">
        <b>Partner challenge</b> Choose any number from 0–19. Ask: “What is one
        more?” Then swap.
      </div>
    </>
  );
}
function Counters({ onDone }: { onDone: Complete }) {
  const [task, setTask] = useState(MODELS[0]),
    [cells, setCells] = useState<number[]>(Array(20).fill(0)),
    [colour, setColour] = useState(1),
    [message, setMessage] = useState<Say>(null);
  const reset = (a: number, b: number) => {
    setTask({ a, b });
    setCells(Array(20).fill(0));
    setMessage(null);
  };
  const a = cells.filter((v) => v === 1).length,
    b = cells.filter((v) => v === 2).length;
  return (
    <>
      <h2>Build it. Join it. Say it.</h2>
      <p>
        Make <b>{task.a} blue counters</b>, then add{" "}
        <b>{task.b} orange counters</b>. Tap a space to place a counter. Tap the
        same colour again to remove it.
      </p>
      <div className="nl-options">
        {MODELS.map((m) => (
          <button
            key={m.a + "-" + m.b}
            aria-pressed={task.a === m.a && task.b === m.b}
            onClick={() => reset(m.a, m.b)}
          >
            {equation(m.a, m.b)}
          </button>
        ))}
        <button
          onClick={() =>
            reset(
              1 + Math.floor(Math.random() * 6),
              1 + Math.floor(Math.random() * 6),
            )
          }
        >
          🎲 Roll two dice
        </button>
      </div>
      <div className="nl-paints">
        <button aria-pressed={colour === 1} onClick={() => setColour(1)}>
          🔵 First group
        </button>
        <button aria-pressed={colour === 2} onClick={() => setColour(2)}>
          🟠 Add more
        </button>
        <button
          onClick={() => {
            setCells(
              Array.from({ length: 20 }, (_, i) => (i < task.a ? 1 : 0)),
            );
            setMessage(info("The first group is ready. Add the orange group."));
          }}
        >
          Build the first group for me
        </button>
      </div>
      <div className="nl-ten-frames">
        {[0, 1].map((frame) => (
          <div
            className="nl-frame"
            key={frame}
            aria-label={`Ten frame ${frame + 1}`}
          >
            {Array.from({ length: 10 }, (_, n) => {
              const i = frame * 10 + n;
              return (
                <button
                  key={i}
                  aria-label={`Space ${i + 1}: ${cells[i] === 1 ? "blue" : cells[i] === 2 ? "orange" : "empty"}`}
                  className={"nl-cell nl-colour-" + cells[i]}
                  onClick={() => {
                    setCells(
                      cells.map((v, k) =>
                        k === i ? (v === colour ? 0 : colour) : v,
                      ),
                    );
                    setMessage(null);
                  }}
                >
                  <span />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <p className="nl-counts">
        First group: {a} · Added group: {b}
      </p>
      <button
        className="nl-primary"
        onClick={() => {
          if (a === task.a && b === task.b) {
            setMessage(okSay(
              `Yes! ${task.a} plus ${task.b} equals ${task.a + task.b}. There are ${task.a + task.b} altogether.`,
            ));
            onDone("counters");
          } else
            setMessage(retry(
              `Not yet. Check your groups: you need ${task.a} blue and ${task.b} orange. You have ${a} blue and ${b} orange.`,
            ));
        }}
      >
        Check my model
      </button>
      <Response say={message} />
      <div className="nl-talk">
        <b>Make ten</b>{" "}
        {makeTen(task.a, task.b)
          ? `${task.a} needs ${makeTen(task.a, task.b)![0]} to make 10. How many orange counters are left?`
          : "Can you spot a full ten frame? How many ones are left?"}{" "}
        Say: “I have… I add… The total is…”
      </div>
    </>
  );
}
function JumpLine({ onDone }: { onDone: Complete }) {
  const tasks = [
    { a: 8, b: 5, op: "+" as Op },
    { a: 15, b: 3, op: "+" as Op },
    { a: 14, b: 6, op: "−" as Op },
  ];
  const [t, setT] = useState(0),
    [step, setStep] = useState(0),
    [message, setMessage] = useState<Say>(null);
  const task = tasks[t],
    path = jumps(task.a, task.b, task.op),
    finished = step === task.b;
  return (
    <>
      <h2>Count the jumps, not the start.</h2>
      <p>
        Start at <b>{task.a}</b>. Jump{" "}
        <b>
          {task.b} steps {task.op === "+" ? "forward" : "backward"}
        </b>
        . Tap the next landing number.
      </p>
      <div className="nl-options">
        {tasks.map((v, i) => (
          <button
            key={i}
            aria-pressed={t === i}
            onClick={() => {
              setT(i);
              setStep(0);
              setMessage(null);
            }}
          >
            {equation(v.a, v.b, v.op)}
          </button>
        ))}
      </div>
      <p className="nl-jump-status">
        🐸 On {path[step]}{" "}
        <span>
          {step} / {task.b} jumps
        </span>
      </p>
      <div className="nl-line-scroll">
        <div
          className="nl-number-line"
          role="group"
          aria-label="Number line from 0 to 20"
        >
          {Array.from({ length: 21 }, (_, n) => (
            <button
              key={n}
              aria-label={`Land on ${n}`}
              disabled={finished}
              className={
                path[step] === n
                  ? "nl-current"
                  : path.slice(0, step).includes(n)
                    ? "nl-visited"
                    : ""
              }
              onClick={() => {
                if (n === path[step + 1]) {
                  setStep(step + 1);
                  setMessage(okSay(
                    step + 1 === task.b
                      ? `You landed on ${n}. ${equation(task.a, task.b, task.op)} = ${n}.`
                      : `Jump ${step + 1} lands on ${n}.`,
                  ));
                  if (step + 1 === task.b) onDone("line");
                } else
                  setMessage(retry(
                    `One step ${task.op === "+" ? "forward" : "backward"} from ${path[step]}. The starting number is not a jump.`,
                  ));
              }}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <p className="nl-jump-trail">
        Start {task.a}
        {path.slice(1, step + 1).map((n, i) => (
          <span key={i}>
            {" "}
            · jump {i + 1}: {n}
          </span>
        ))}
      </p>
      <Response say={message} />
      <div className="nl-talk">
        <b>Move and explain</b> Make a floor number line with number cards. One
        partner is the frog; the other counts jumps. Say “I start at… I jump… I
        land on…”
      </div>
    </>
  );
}
function StoryQuestion({
  q,
  index,
  onCorrect,
}: {
  q: (typeof STORIES)[number]["questions"][number];
  index: number;
  onCorrect: () => void;
}) {
  const [message, setMessage] = useState<Say>(null),
    [hint, setHint] = useState(false),
    [correct, setCorrect] = useState(false);
  return (
    <section className="nl-story-question">
      <Answer
        label={`${index + 1}. ${q.text}`}
        onCheck={(n) => {
          const ok = n === calculate(q.a, q.b, q.op);
          setCorrect(ok);
          setMessage(
            ok
              ? okSay(`Correct. ${equation(q.a, q.b, q.op)} = ${n}. Explain how you know.`)
              : retry(n === null ? "Enter a whole number first." : "Not yet. Try a model or the hint, then check again."),
          );
          if (ok) onCorrect();
        }}
      />
      <button
        className="nl-text-button"
        onClick={() => setHint(!hint)}
        aria-expanded={hint}
      >
        {hint ? "Hide hint" : "Give me a hint"}
      </button>
      {hint && <p className="nl-hint">{q.hint}</p>}
      <Response say={message} />
      {correct && <span className="nl-solved">Solved</span>}
    </section>
  );
}
function Stories({ done, onDone }: { done: string[]; onDone: Complete }) {
  const [level, setLevel] = useState("core"),
    [selected, setSelected] = useState("bottles"),
    [solved, setSolved] = useState<number[]>([]);
  const list = STORIES.filter((s) => s.level === level),
    story = list.find((s) => s.id === selected) ?? list[0];
  return (
    <>
      <h2>Be a story detective.</h2>
      <p>
        Read or listen to your partner. Find what you know and what you need to
        find out.
      </p>
      <div className="nl-options">
        {[
          ["support", "Start small · to 10"],
          ["core", "Explore · to 20"],
          ["stretch", "Challenge · to 100"],
        ].map(([value, label]) => (
          <button
            key={value}
            aria-pressed={level === value}
            onClick={() => {
              setLevel(value);
              setSelected("");
              setSolved([]);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="nl-story-tabs">
        {list.map((s) => (
          <button
            key={s.id}
            aria-pressed={story.id === s.id}
            onClick={() => {
              setSelected(s.id);
              setSolved([]);
            }}
          >
            {s.title}
            {done.includes(s.id) && " ✓"}
          </button>
        ))}
      </div>
      <article key={story.id}>
        <h3>{story.title}</h3>
        <p className="nl-story-text">{story.story}</p>
        {level === "stretch" && (
          <p className="nl-hint">
            Beyond 20: use tens and ones on paper. The classroom number line
            stays at 0–20.
          </p>
        )}
        {story.questions.map((q, i) => (
          <StoryQuestion
            key={i}
            q={q}
            index={i}
            onCorrect={() => {
              const next = [...new Set([...solved, i])];
              setSolved(next);
              if (next.length === story.questions.length) {
                onDone(story.id);
                onDone("stories");
              }
            }}
          />
        ))}
      </article>
      <div className="nl-talk">
        <b>Swap roles</b> One person models. One person explains. “I need to add
        / subtract because…” For the robot story, explain its mistake.
      </div>
    </>
  );
}
function Maze({ done, onDone }: { done: string[]; onDone: Complete }) {
  const [pick, setPick] = useState(0),
    [step, setStep] = useState(0),
    [message, setMessage] = useState<Say>(null);
  const maze = MAZES[pick],
    { cells, route } = maze;
  const finished = step === cells.length,
    current = route[step],
    next = route[step + 1],
    q = cells[step];
  const pos = (n: number) => ({
    x: 12 + (n % 3) * 38,
    y: 14 + Math.floor(n / 3) * 35,
  });
  const edges = Array.from({ length: 9 }, (_, n) => [
    n % 3 < 2 ? [n, n + 1] : null,
    n < 6 ? [n, n + 3] : null,
  ])
    .flat()
    .filter((e): e is number[] => !!e);
  const adjacent = (n: number) =>
    Math.abs((n % 3) - (current % 3)) +
      Math.abs(Math.floor(n / 3) - Math.floor(current / 3)) ===
    1;
  const targets = finished
    ? []
    : Array.from({ length: 9 }, (_, n) => n).filter(
        (n) => adjacent(n) && !route.slice(0, step).includes(n),
      );
  const answer = finished ? 0 : calculate(q.a, q.b, q.op);
  const choose = (i: number) => {
    setPick(i);
    setStep(0);
    setMessage(null);
  };
  return (
    <>
      <h2>
        {maze.icon} {maze.name}
      </h2>
      <div className="nl-maze-pick" role="group" aria-label="Choose a maze">
        {MAZES.map((m, i) => (
          <button
            key={m.id}
            aria-pressed={i === pick}
            onClick={() => choose(i)}
          >
            <span aria-hidden="true">{m.icon}</span> {m.name}
            {done.includes("maze-" + m.id) && (
              <Check size={16} aria-label="finished" />
            )}
          </button>
        ))}
      </div>
      <p>
        <b>{maze.focus}.</b>{" "}
        {finished
          ? "You made it! Explain your favourite calculation, then try another maze."
          : `Solve ${equation(q.a, q.b, q.op)}. Follow the path labelled with your answer.`}
      </p>
      <div
        className="nl-maze"
        style={{ background: maze.bg }}
        aria-label={maze.name + " number maze"}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true">
          {edges.map(([a, b]) => {
            const p = pos(a),
              r = pos(b);
            const visited = route.slice(0, step + 1);
            const active = visited.some(
              (n, i) =>
                (n === a && visited[i + 1] === b) ||
                (n === b && visited[i + 1] === a),
            );
            return (
              <line
                key={`${a}-${b}`}
                x1={p.x}
                y1={p.y}
                x2={r.x}
                y2={r.y}
                className={active ? "nl-path-done" : ""}
              />
            );
          })}
        </svg>
        {Array.from({ length: 9 }, (_, n) => {
          const p = pos(n),
            index = route.indexOf(n);
          return (
            <div
              key={n}
              className={`nl-clearing ${n === current ? "nl-active" : ""} ${index < step ? "nl-passed" : ""}`}
              style={{ left: p.x + "%", top: p.y + "%" }}
            >
              {index === 8 ? (
                maze.finish
              ) : (
                <>
                  <small>
                    {index === 0 ? "Start" : `Clearing ${index + 1}`}
                  </small>
                  <b>
                    {equation(cells[index].a, cells[index].b, cells[index].op)}
                  </b>
                </>
              )}
              {index < step && <span aria-label="Visited">✓</span>}
            </div>
          );
        })}
        {targets.map((n, i) => {
          const a = pos(current),
            b = pos(n);
          const value = n === next ? answer : decoy(answer, i, step);
          return (
            <button
              key={n}
              className="nl-maze-exit"
              style={{
                left: (a.x + b.x) / 2 + "%",
                top: (a.y + b.y) / 2 + "%",
              }}
              aria-label={`Take path ${value}`}
              onClick={() => {
                const s = mazeMove(step, value, cells);
                if (s === step)
                  setMessage(retry(
                    "That path does not match the answer. Count or use a ten frame, then try again.",
                  ));
                else {
                  setStep(s);
                  setMessage(okSay(
                    `${equation(q.a, q.b, q.op)} = ${value}. ${s === cells.length ? "Treasure found!" : "A new clearing! Keep going."}`,
                  ));
                  if (s === cells.length) {
                    onDone("maze");
                    onDone("maze-" + maze.id);
                  }
                }
              }}
            >
              {value}
            </button>
          );
        })}
      </div>
      <p className="nl-maze-progress">
        {step} / {cells.length} clearings solved
      </p>
      <Response say={message} />
      <button className="nl-text-button" onClick={() => choose(pick)}>
        Try this maze again
      </button>
      {finished && pick < MAZES.length - 1 && (
        <button className="nl-text-button" onClick={() => choose(pick + 1)}>
          Next maze: {MAZES[pick + 1].icon} {MAZES[pick + 1].name} →
        </button>
      )}
      <div className="nl-talk">
        <b>Say your choice</b> “I need to add / subtract… The answer is… I
        choose this path because…”
      </div>
    </>
  );
}
function Finish({ onDone }: { onDone: Complete }) {
  const [solved, setSolved] = useState<number[]>([]);
  return (
    <>
      <h2>Your quick maths challenge.</h2>
      <p>
        No timer. Use a model, count on or think of a number fact. Explain one
        answer aloud.
      </p>
      {EXITS.map((q, i) => (
        <StoryQuestion
          key={i}
          index={i}
          q={{
            ...q,
            op: "+",
            text: equation(q.a, q.b) + " = ?",
            hint:
              i === 1
                ? "Make 10: add 2, then add the remaining 3."
                : "Use counters or count on from the larger number.",
          }}
          onCorrect={() => {
            const next = [...new Set([...solved, i])];
            setSolved(next);
            if (next.length === EXITS.length) onDone("finish");
          }}
        />
      ))}
      {solved.length === 4 && (
        <div className="nl-celebrate" role="status">
          🌟 Four solved! Tell a partner how you found one total.
        </div>
      )}
      <div className="nl-talk">
        <b>Exit question</b> What does addition mean? What does equals mean? Can
        you show the same total in a different way?
      </div>
    </>
  );
}
export default function NumberLab({
  lesson,
  item,
}: {
  lesson: Lesson;
  item?: string;
}) {
  const tab = (TABS.some(([id]) => id === item) ? item : "count") as Tab;
  const [done, setDone] = useState<string[]>(() => {
      const d = load<{ done: unknown }>(LAB_KEY, { done: [] }).done;
      return Array.isArray(d)
        ? d.filter((x): x is string => typeof x === "string")
        : [];
    }),
    [stored, setStored] = useState(true),
    [confirm, setConfirm] = useState(false);
  useEffect(() => setStored(save(LAB_KEY, { done })), [done]);
  const onDone: Complete = (id) =>
    setDone((old) => (old.includes(id) ? old : [...old, id]));
  const complete = (id: string) =>
    id === "count"
      ? ["forward", "backward", "twos"].every((m) =>
          done.includes("count-" + m),
        )
      : done.includes(id);
  const n = TABS.filter(([id]) => complete(id)).length;
  return (
    <section className="nl-workshop">
      <LessonBar lesson={lesson} />
      <header className="nl-heading">
        <div>
          <p className="nl-kicker">MATHS PART 3 · EXPLORE TOGETHER</p>
          <h1>
            Little numbers. <em>Big discoveries.</em>
          </h1>
          <p>Add, build, jump and explain. Every route starts with an idea.</p>
        </div>
        <div className="nl-progress">
          <Leaf size={30} />
          <b>{n} / 6</b>
          <span>stations complete</span>
        </div>
      </header>
      <nav className="nl-tabs" aria-label="Number workshop stations">
        {TABS.map(([id, label]) => (
          <a
            key={id}
            className={tab === id ? "nl-selected" : ""}
            href={href(lesson.id, "lesson", id)}
            aria-current={tab === id ? "page" : undefined}
          >
            {complete(id) ? (
              <Check size={18} />
            ) : (
              <span aria-hidden="true">
                {
                  ["👣", "🔵", "🐸", "🔎", "🍂", "⭐"][
                    TABS.findIndex(([x]) => x === id)
                  ]
                }
              </span>
            )}
            {label}
          </a>
        ))}
      </nav>
      {item && !TABS.some(([id]) => id === item) && (
        <p role="alert">That station does not exist. Choose a station above.</p>
      )}
      <div className="nl-station" key={tab}>
        {tab === "count" ? (
          <Count done={done} onDone={onDone} />
        ) : tab === "counters" ? (
          <Counters onDone={onDone} />
        ) : tab === "line" ? (
          <JumpLine onDone={onDone} />
        ) : tab === "stories" ? (
          <Stories done={done} onDone={onDone} />
        ) : tab === "maze" ? (
          <Maze done={done} onDone={onDone} />
        ) : (
          <Finish onDone={onDone} />
        )}
      </div>
      <footer className="nl-footer">
        <p>
          <BookOpen size={18} /> “I need to add… The total is… I know because…”
        </p>
        <details>
          <summary>Teacher resources · printable sheets</summary>
          {lesson.downloads?.map((d) => (
            <a key={d.href} href={d.href} target="_blank" rel="noreferrer">
              {d.label}
            </a>
          ))}
        </details>
        {confirm ? (
          <div>
            <span>Clear this workshop’s station badges?</span>
            <button
              onClick={() => {
                setDone([]);
                setConfirm(false);
              }}
            >
              Yes, clear workshop progress
            </button>
            <button onClick={() => setConfirm(false)}>Cancel</button>
          </div>
        ) : (
          <button onClick={() => setConfirm(true)}>
            <RotateCcw size={16} /> Reset station badges
          </button>
        )}
        {!stored && (
          <p role="status">
            {COPY.saveFailed}
          </p>
        )}
      </footer>
    </section>
  );
}
