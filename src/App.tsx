import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Coins,
  FlaskConical,
  GraduationCap,
  Lock,
  Map,
  Presentation,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PartyScene, Hamish } from "./Scene";
import Activity, { Stepper } from "./Activity";
import EnglishQuiz from "./EnglishQuiz";
import Lessons from "./LessonViews";
import {
  levels,
  icons,
  objectives,
  load,
  initial,
  parameters,
  reward,
  budgetPlan,
  Difficulty,
  Progress,
  RecordResult,
} from "./game";
type Screen =
  | "home"
  | "game"
  | "complete"
  | "finale"
  | "teacher"
  | "budget"
  | "english"
  | "lessons";
/** Lessons own their URL (#/lessons/...), so links, refresh and Back/Forward work. */
const inLessons = () => location.hash.startsWith("#/lessons");
function DifficultySelect({
  value,
  onChange,
}: {
  value: Difficulty;
  onChange: (v: Difficulty) => void;
}) {
  return (
    <div className="difficulty" aria-label="Difficulty">
      {(["easy", "medium", "hard"] as const).map((d, i) => (
        <button
          key={d}
          onClick={() => onChange(d)}
          aria-pressed={value === d}
          className={value === d ? "active" : ""}
        >
          <span>{["🌱", "⚡", "🔥"][i]}</span>
          {d}
          <small>
            {["A little guidance", "A good adventure", "An extra challenge"][i]}
          </small>
        </button>
      ))}
    </div>
  );
}
export default function App() {
  const [progress, setProgress] = useState<Progress>(load),
    [screen, setScreen] = useState<Screen>(inLessons() ? "lessons" : "home"),
    [level, setLevel] = useState(0),
    [practice, setPractice] = useState(false),
    [n, setN] = useState(32),
    [run, setRun] = useState(0),
    [modal, setModal] = useState<"help" | "reset" | null>(null),
    [completion, setCompletion] = useState<{
      steps: string[];
      result: RecordResult;
    } | null>(null),
    [storageError, setStorageError] = useState(false);
  const completeCount = Object.keys(progress.results).length;
  const score = Object.values(progress.results).reduce(
      (s, r) => s + r.points,
      0,
    ),
    stars = Object.values(progress.results).reduce((s, r) => s + r.stars, 0);
  const next = levels.findIndex((_, i) => !progress.results[i]);
  useEffect(() => {
    try {
      localStorage.setItem("faboolous-v1", JSON.stringify(progress));
    } catch {
      setStorageError(true);
    }
  }, [progress]);
  useEffect(() => {
    const f = () => setScreen((s) => (inLessons() ? "lessons" : s === "lessons" ? "home" : s));
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    // Leaving the lessons screen drops its hash, so Back returns to the lesson.
    if (screen !== "lessons" && inLessons()) history.pushState(null, "", location.pathname + location.search);
  }, [screen]);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector<HTMLElement>("main")?.focus();
  }, [screen, run]);
  function sound() {
    if (!progress.sound) return;
    try {
      const ctx = new AudioContext();
      [523, 659, 784].forEach((f, i) => {
        const o = ctx.createOscillator(),
          g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.frequency.value = f;
        g.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.1);
        g.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + i * 0.1 + 0.3,
        );
        o.start(ctx.currentTime + i * 0.1);
        o.stop(ctx.currentTime + i * 0.1 + 0.3);
      });
      setTimeout(() => ctx.close(), 1000);
    } catch {}
  }
  function start(i: number, p = false) {
    setLevel(i);
    setPractice(p);
    setN(parameters(i, p));
    setRun((r) => r + 1);
    setScreen("game");
  }
  function finish(
    attempts: number,
    hints: number,
    steps: string[],
    firstTry: boolean,
  ) {
    const result = { ...reward(firstTry ? 1 : 2, hints), attempts, hints };
    setCompletion({ steps, result });
    if (!practice)
      setProgress((p) => ({
        ...p,
        results: {
          ...p.results,
          [level]:
            p.results[level]?.points >= result.points
              ? p.results[level]
              : result,
        },
      }));
    sound();
    setScreen("complete");
  }
  function reset() {
    setProgress({ ...initial, prices: [3, 2, 5] });
    setCompletion(null);
    setModal(null);
    setScreen("home");
  }
  const badges = [
    { name: "First bite", icon: "🧁", done: completeCount > 0 },
    { name: "Party planner", icon: "🎃", done: completeCount >= 4 },
    { name: "Maths magician", icon: "🪄", done: completeCount === 8 },
    { name: "Budget boss", icon: "💰", done: progress.budgetWon },
  ];
  return (
    <MotionConfig reducedMotion="user">
      <div className={`app${screen === "lessons" ? " app-learning" : ""}`}>
        <header>
          <button
            className="brand"
            onClick={() => screen === "lessons" ? (location.hash = "#/lessons") : setScreen("home")}
            aria-label={screen === "lessons" ? "Classroom lesson library" : "Fa-Boo-Lous home"}
          >
            <span className="brand-monster">{screen === "lessons" ? <BookOpen size={21} /> : "👾"}</span>
            <span>
              {screen === "lessons" ? "classroom" : "fa-boo-lous"}<span className="brand-dot">.</span>
              <small>{screen === "lessons" ? "A LITTLE CURIOUS. A LOT OF LEARNING." : "A MONSTER MATHS ADVENTURE"}</small>
            </span>
          </button>
          <nav aria-label="Main navigation">
            <button
              aria-label="My adventure"
              className={screen === "home" ? "nav-active" : ""}
              onClick={() => setScreen("home")}
            >
              <Map size={17} />
              <span>My adventure</span>
            </button>
            <button
              aria-label="English quiz"
              className={screen === "english" ? "nav-active" : ""}
              onClick={() => setScreen("english")}
            >
              <BookOpen size={17} />
              <span>English quiz</span>
            </button>
            <button
              aria-label="Lessons"
              className={screen === "lessons" ? "nav-active" : ""}
              onClick={() => (location.hash = "#/lessons")}
            >
              <Presentation size={17} />
              <span>Lessons</span>
            </button>
            <button
              aria-label="For teachers"
              className={screen === "teacher" ? "nav-active" : ""}
              onClick={() => setScreen("teacher")}
            >
              <GraduationCap size={18} />
              <span>For teachers</span>
            </button>
          </nav>
          <div className="header-right">
            <span className="coin-pill">
              <Coins size={17} />
              {score}
              <span>coins</span>
            </span>
            <button
              className="icon-button"
              aria-label={progress.sound ? "Mute sound" : "Enable sound"}
              onClick={() =>
                setProgress({ ...progress, sound: !progress.sound })
              }
            >
              {progress.sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
            </button>
            <button
              className="icon-button help-button"
              aria-label="How to play"
              onClick={() => setModal("help")}
            >
              ?
            </button>
          </div>
        </header>
        {storageError && (
          <div role="status" className="storage-notice">
            Browser storage is unavailable. You can still play, but this
            session’s progress won’t be saved.
          </div>
        )}
        <main tabIndex={-1}>
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {screen === "home" && (
                <>
                  <section className="hero">
                    <div className="hero-copy">
                      <div className="eyebrow">
                        <span /> BIG PARTY. LITTLE MONSTERS. BRILLIANT MATHS.
                      </div>
                      <h1>
                        A little spooky.
                        <br />A lot of <span>fa-boo-lous.</span>
                        <svg viewBox="0 0 340 18" aria-hidden="true">
                          <path
                            d="M3 11 Q120 1 330 10M8 16Q140 6 315 14"
                            stroke="#b6de77"
                            strokeWidth="3"
                            fill="none"
                          />
                        </svg>
                      </h1>
                      <p>
                        Hamish is throwing a Halloween party.
                        <br />
                        There’s just one thing missing… <b>your maths magic!</b>
                      </p>
                      <p className="hero-detail">
                        Fill the table. Feed the monsters. Make it a night to
                        remember.
                      </p>
                      <div className="hero-actions">
                        <button
                          className="primary"
                          onClick={() =>
                            completeCount === 8
                              ? setScreen("budget")
                              : start(Math.max(0, next))
                          }
                        >
                          {completeCount === 8
                            ? "Plan the final party"
                            : completeCount
                              ? "Continue adventure"
                              : "Let’s get this party started"}{" "}
                          <ArrowRight size={19} />
                        </button>
                        <button
                          className="text-button"
                          onClick={() => setModal("help")}
                        >
                          <span className="play-icon">▷</span> How to play
                        </button>
                      </div>
                      <div className="hero-notes">
                        <span>
                          <Check size={14} />8 hands-on challenges
                        </span>
                        <span>
                          <Check size={14} />
                          No timers, just fun
                        </span>
                        <span>
                          <Check size={14} />
                          Ages 8–16
                        </span>
                      </div>
                    </div>
                    <div className="hero-art">
                      <div className="speech-bubble">
                        “A party without snacks?
                        <br />
                        <b>Now that’s scary!”</b>
                        <span>— Hamish</span>
                      </div>
                      <PartyScene hero count={completeCount} />
                      <span className="hamish-label">
                        MEET YOUR PARTY PARTNER ↗
                      </span>
                    </div>
                  </section>
                  <section className="adventure-heading">
                    <div>
                      <div className="eyebrow muted">
                        YOUR PARTY PREP STARTS HERE
                      </div>
                      <h2>
                        Small challenges. <span>Monster-sized wins.</span>
                      </h2>
                      <p>
                        One delicious mission at a time. Let’s build something
                        boo-tiful.
                      </p>
                    </div>
                    <div className="difficulty-mini">
                      <span>Choose your challenge</span>
                      <DifficultySelect
                        value={progress.difficulty}
                        onChange={(difficulty) =>
                          setProgress({ ...progress, difficulty })
                        }
                      />
                    </div>
                  </section>
                  <div className="adventure-layout">
                    <section
                      className="level-grid"
                      aria-label="Adventure levels"
                    >
                      {levels.map((l, i) => {
                        const done = !!progress.results[i],
                          locked = i > 0 && !progress.results[i - 1];
                        return (
                          <button
                            key={l.id}
                            className={
                              "level-card " +
                              (done
                                ? "completed"
                                : locked
                                  ? "locked"
                                  : "available")
                            }
                            disabled={locked}
                            onClick={() => start(i)}
                          >
                            <div className="level-card-top">
                              <span className="level-number">
                                LEVEL {l.id.toString().padStart(2, "0")}
                              </span>
                              {done ? (
                                <span className="done-label">
                                  <Check size={12} /> COMPLETE
                                </span>
                              ) : locked ? (
                                <Lock size={14} />
                              ) : (
                                <span className="ready-label">LET’S GO</span>
                              )}
                            </div>
                            <div className={"food-icon food-" + i}>
                              {icons[i]}
                            </div>
                            <h3>{l.title}</h3>
                            <p>
                              {
                                [
                                  "A little cake goes a long way.",
                                  "Slice, dice, party-sized bites.",
                                  "Big block. Little cubes.",
                                  "Crunch the numbers.",
                                  "The ultimate lunch plan.",
                                  "A perfect pairing.",
                                  "Nobody gets left out.",
                                  "A slice for every monster.",
                                ][i]
                              }
                            </p>
                            <div className="level-card-bottom">
                              <span className="card-stars">
                                {[1, 2, 3].map((s) => (
                                  <Star
                                    key={s}
                                    size={15}
                                    fill={
                                      s <= (progress.results[i]?.stars || 0)
                                        ? "currentColor"
                                        : "none"
                                    }
                                  />
                                ))}
                              </span>
                              <span>
                                {done
                                  ? "Play again"
                                  : locked
                                    ? "Coming up"
                                    : "Start mission"}{" "}
                                {!locked && <ArrowRight size={14} />}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </section>
                    <aside className="party-panel">
                      <div className="panel-heading">
                        <Sparkles size={17} />
                        <h3>Your party, coming to life</h3>
                      </div>
                      <PartyScene count={completeCount} />
                      <div className="party-status">
                        <span>Party preparations</span>
                        <b>{completeCount} / 8</b>
                      </div>
                      <div className="progress-track">
                        <div
                          style={{ width: `${(completeCount / 8) * 100}%` }}
                        />
                      </div>
                      <p>
                        Every mission adds a little more magic to Hamish’s
                        party.
                      </p>
                      <div className="aside-reward">
                        <span>🏆</span>
                        <div>
                          <b>{stars} stars collected</b>
                          <small>Keep going. You’re doing great!</small>
                        </div>
                      </div>
                      <button
                        className="text-button practice-link"
                        onClick={() => start(Math.max(0, next), true)}
                      >
                        <FlaskConical size={16} /> Fancy a little practice?{" "}
                        <ArrowRight size={15} />
                      </button>
                      {completeCount === 8 && (
                        <button
                          className="primary"
                          onClick={() => setScreen("budget")}
                        >
                          Final party challenge <ArrowRight size={16} />
                        </button>
                      )}
                    </aside>
                  </div>
                  <div className="learning-strip">
                    <span>✧</span>
                    <div>
                      <b>A safe space to get it wrong. And get it right.</b>
                      <p>
                        Helpful hints, unlimited retries, and a little
                        encouragement from Hamish.
                      </p>
                    </div>
                    <span className="strip-badge">
                      <ShieldCheck size={18} /> No sign-ups. Just learning.
                    </span>
                  </div>
                </>
              )}
              {screen === "game" && (
                <div className="game-layout">
                  <section className="game-main">
                    <button
                      className="back-link"
                      onClick={() => setScreen("home")}
                    >
                      ← Back to adventure
                    </button>
                    <div className="game-kicker">
                      <span>
                        MISSION {String(level + 1).padStart(2, "0")} / 08
                      </span>
                      <span>
                        {practice
                          ? "PRACTICE · NEW NUMBERS"
                          : `${progress.difficulty.toUpperCase()} ADVENTURE`}
                      </span>
                    </div>
                    <h1>
                      {icons[level]} {levels[level].title}
                    </h1>
                    <p className="game-question">
                      {practice
                        ? [
                            "How many packs of cakes are needed for " +
                              n +
                              " guests?",
                            "How many large rolls make " + n + " small pieces?",
                            "How many 15g cubes can you make from " +
                              n +
                              "g of cheese?",
                            "How many crisp packs serve " + n + " guests?",
                            "Plan " + n + " sandwiches and 35 rolls.",
                            "How much cheese pairs with " +
                              n +
                              " pineapple chunks?",
                            "Are four carrot packs enough for " +
                              n +
                              " guests?",
                            "Give " + n + " guests two slices each.",
                          ][level]
                        : levels[level].question}
                    </p>
                    <Activity
                      key={run}
                      index={level}
                      n={n}
                      difficulty={progress.difficulty}
                      practice={practice}
                      onComplete={finish}
                    />
                  </section>
                  <aside className="game-aside">
                    <Hamish />
                    <div className="hamish-tip">
                      <b>You’ve got this!</b>
                      <p>{levels[level].hint}</p>
                    </div>
                    <div className="learning-objective">
                      <BookOpen size={19} />
                      <div>
                        <small>YOUR MATHS MAGIC</small>
                        <p>{objectives[level]}</p>
                      </div>
                    </div>
                    <p className="gentle-note">
                      A tricky moment is just your brain growing. Hints are
                      always here.
                    </p>
                  </aside>
                </div>
              )}
              {screen === "complete" && completion && (
                <section className="completion-page">
                  <div className="confetti" aria-hidden="true">
                    {Array.from({ length: 24 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          left: `${(i * 43) % 100}%`,
                          background: ["#b6de77", "#b49de1", "#efaa6e"][i % 3],
                          animationDelay: `${i * 0.09}s`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="success-eyebrow">
                    {practice ? "PRACTICE COMPLETE" : "MISSION COMPLETE"}
                  </span>
                  <div className="completion-stars">
                    {[1, 2, 3].map((i) => (
                      <Star
                        key={i}
                        size={48}
                        fill={
                          i <= completion.result.stars ? "currentColor" : "none"
                        }
                      />
                    ))}
                  </div>
                  <h1>
                    Now that’s <span>maths magic!</span>
                  </h1>
                  <p>Hamish is one happy monster. You made it happen.</p>
                  <div className="completion-reward">
                    <span>{icons[level]}</span>
                    <div>
                      <h3>{levels[level].title}</h3>
                      <p>
                        +{completion.result.points} Monster Coins{" "}
                        {practice
                          ? "· Practice reward preview"
                          : "· Party food unlocked"}
                      </p>
                    </div>
                    <Check />
                  </div>
                  <div className="solution">
                    <h3>
                      <BookOpen size={19} /> Let’s see the maths
                    </h3>
                    <ol>
                      {completion.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                    <p>
                      {completion.result.attempts} attempt
                      {completion.result.attempts === 1 ? "" : "s"} ·{" "}
                      {completion.result.hints} hints used · Your persistence
                      matters.
                    </p>
                  </div>
                  <div className="center-actions">
                    <button
                      className="secondary"
                      onClick={() => start(level, practice)}
                    >
                      <RotateCcw size={17} /> Try again
                    </button>
                    <button
                      className="primary"
                      onClick={() =>
                        practice
                          ? start(level, true)
                          : level === 7
                            ? setScreen("budget")
                            : start(level + 1)
                      }
                    >
                      {practice
                        ? "New practice numbers"
                        : level === 7
                          ? "The final party challenge"
                          : "Next mission"}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setScreen("home")}
                  >
                    Back to my adventure
                  </button>
                </section>
              )}
              {screen === "budget" && (
                <Budget
                  prices={progress.prices}
                  difficulty={progress.difficulty}
                  onWin={() => {
                    setProgress({ ...progress, budgetWon: true });
                    sound();
                    setScreen("finale");
                  }}
                  onBack={() => setScreen("home")}
                />
              )}
              {screen === "lessons" && <Lessons />}
              {screen === "english" && (
                <EnglishQuiz onBack={() => setScreen("home")} onWin={sound} />
              )}
              {screen === "finale" && (
                <section className="finale">
                  <div className="eyebrow">
                    EVERYONE’S FED. THE MAGIC IS YOURS.
                  </div>
                  <h1>
                    The party is <span>fa-boo-lous!</span>
                  </h1>
                  <p>
                    Eight missions. A brilliant budget. One unforgettable
                    monster party.
                  </p>
                  <PartyScene count={8} />
                  <div className="final-stats">
                    <div>
                      <Coins />
                      <b>{score}</b>
                      <span>Monster Coins</span>
                    </div>
                    <div>
                      <Star />
                      <b>{stars} / 24</b>
                      <span>Adventure stars</span>
                    </div>
                    <div>
                      <Trophy />
                      <b>{badges.filter((b) => b.done).length}</b>
                      <span>Badges earned</span>
                    </div>
                  </div>
                  <div className="badges">
                    {badges.map((b) => (
                      <div key={b.name} className={b.done ? "earned" : ""}>
                        <span>{b.icon}</span>
                        <b>{b.name}</b>
                        <small>{b.done ? "Unlocked!" : "Keep exploring"}</small>
                      </div>
                    ))}
                  </div>
                  <div className="center-actions">
                    <button className="primary" onClick={() => start(0, true)}>
                      Keep the maths magic going <ArrowRight size={18} />
                    </button>
                    <button
                      className="secondary"
                      onClick={() => setModal("reset")}
                    >
                      Start a fresh adventure
                    </button>
                  </div>
                </section>
              )}
              {screen === "teacher" && (
                <section className="teacher">
                  <div className="teacher-heading">
                    <div>
                      <div className="eyebrow">BEHIND THE MATHS MAGIC</div>
                      <h1>Teacher’s corner</h1>
                      <p>
                        Real learning, a little differently. All results stay in
                        this browser.
                      </p>
                    </div>
                    <button
                      className="secondary"
                      onClick={() => window.print()}
                    >
                      <Printer size={17} /> Print results
                    </button>
                  </div>
                  <div className="teacher-settings">
                    <div>
                      <h3>Choose the level of support</h3>
                      <DifficultySelect
                        value={progress.difficulty}
                        onChange={(difficulty) =>
                          setProgress({ ...progress, difficulty })
                        }
                      />
                      <p>
                        Easy shows a starting hint. Medium encourages
                        independent reasoning. Hard adds leftover calculations.
                        Core worksheet numbers stay the same.
                      </p>
                    </div>
                    <div>
                      <h3>Final challenge · fictional prices</h3>
                      <p>
                        Prices are in imaginary Monster Coins, per whole item.
                      </p>
                      <div className="price-inputs">
                        {["Cake pack", "Crisp pack", "Whole pizza"].map(
                          (label, i) => (
                            <label key={label}>
                              {label}
                              <input
                                type="number"
                                min="1"
                                max="20"
                                step="1"
                                value={progress.prices[i]}
                                onChange={(e) => {
                                  const v = Number(e.target.value);
                                  if (Number.isInteger(v) && v >= 1 && v <= 20)
                                    setProgress({
                                      ...progress,
                                      prices: progress.prices.map((p, k) =>
                                        k === i ? v : p,
                                      ),
                                    });
                                }}
                              />
                            </label>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="results-summary">
                    <span>
                      <b>{completeCount}/8</b> levels complete
                    </span>
                    <span>
                      <b>{score}</b> coins
                    </span>
                    <span>
                      <b>{stars}/24</b> stars
                    </span>
                    <span>
                      <b>
                        {Object.values(progress.results).reduce(
                          (s, r) => s + r.hints,
                          0,
                        )}
                      </b>{" "}
                      hints in saved results
                    </span>
                  </div>
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>Mission & learning objective</th>
                          <th>Expected answer</th>
                          <th>Result</th>
                          <th>Attempts / hints</th>
                          <th>Practice</th>
                        </tr>
                      </thead>
                      <tbody>
                        {levels.map((l, i) => (
                          <tr key={l.id}>
                            <td>
                              <b>
                                {icons[i]} {l.title}
                              </b>
                              <small>{objectives[i]}</small>
                            </td>
                            <td>
                              {
                                [
                                  "3 packs; 4 spare cakes",
                                  "9 large rolls",
                                  "20 cubes",
                                  "3 packs",
                                  "3 loaves; 6 roll packs; 1 spare roll",
                                  "360g",
                                  "No; 28 served; 5 packs",
                                  "5→2, 8→2, 13→4, 21→6 pizzas",
                                ][i]
                              }
                            </td>
                            <td>
                              {progress.results[i]
                                ? `${progress.results[i].points} coins · ${progress.results[i].stars}★`
                                : "Not completed"}
                            </td>
                            <td>
                              {progress.results[i]
                                ? `${progress.results[i].attempts} / ${progress.results[i].hints}`
                                : "—"}
                            </td>
                            <td>
                              <button
                                className="text-button"
                                onClick={() => start(i, true)}
                              >
                                Practise <ChevronRight size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Results show the best completed run per mission. Practice
                    does not overwrite adventure results. No names or personal
                    information are collected.
                  </p>
                  <div className="center-actions">
                    <button
                      className="secondary"
                      onClick={() => setModal("reset")}
                    >
                      <RotateCcw size={16} /> Reset all progress
                    </button>
                    <button
                      className="secondary"
                      disabled={completeCount < 8}
                      onClick={() => setScreen("budget")}
                    >
                      Open final challenge
                    </button>
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
        <footer>
          <span className="footer-brand">
            {screen === "lessons" ? "classroom. Keep being curious." : "👾 A little spooky. A lot of learning."}
          </span>
          <span>Made for curious minds. No personal data collected.</span>
          <button onClick={() => setScreen("teacher")}>
            Teacher’s corner <ArrowRight size={13} />
          </button>
        </footer>
        {modal && (
          <div className="modal-backdrop" onClick={() => setModal(null)}>
            <div
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                if (e.key === "Escape") setModal(null);
                if (e.key === "Tab") {
                  const buttons =
                    e.currentTarget.querySelectorAll<HTMLElement>("button");
                  const first = buttons[0],
                    last = buttons[buttons.length - 1];
                  if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                  } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                  }
                }
              }}
            >
              <button
                autoFocus
                className="modal-close icon-button"
                aria-label="Close dialog"
                onClick={() => setModal(null)}
              >
                <X size={20} />
              </button>
              <span className="modal-emoji">
                {modal === "help" ? "👋" : "🌱"}
              </span>
              <h2 id="modal-title">
                {modal === "help"
                  ? "A party needs a little maths magic."
                  : "A fresh adventure?"}
              </h2>
              {modal === "help" ? (
                <>
                  <p>
                    Help Hamish feed his friends by completing eight food
                    missions in order.
                  </p>
                  <ol>
                    <li>Pick Easy, Medium or Hard.</li>
                    <li>
                      Move, cut, match and share the food. Every drag activity
                      also works with a tap or keyboard.
                    </li>
                    <li>
                      Check your plan. Try as often as you like, or ask for a
                      hint.
                    </li>
                    <li>
                      Collect stars and coins, then shop within a fictional
                      budget!
                    </li>
                  </ol>
                  <p>
                    Use Tab to move between controls, Enter or Space to activate
                    buttons, and the arrow keys in number fields. Sound starts
                    muted. Progress saves on this device.
                  </p>
                  <button className="primary" onClick={() => setModal(null)}>
                    I’m ready <ArrowRight size={17} />
                  </button>
                </>
              ) : (
                <>
                  <p>
                    This clears all eight mission results, coins, stars,
                    achievements and teacher price settings from this browser.
                  </p>
                  <div className="center-actions">
                    <button
                      className="secondary"
                      onClick={() => setModal(null)}
                    >
                      Keep my progress
                    </button>
                    <button className="primary" onClick={reset}>
                      Reset and restart
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
function Budget({
  prices,
  difficulty,
  onWin,
  onBack,
}: {
  prices: number[];
  difficulty: Difficulty;
  onWin: () => void;
  onBack: () => void;
}) {
  const guests = difficulty === "easy" ? 12 : difficulty === "medium" ? 20 : 28;
  const plan = budgetPlan(guests, prices),
    budget = plan.cost + 5;
  const [qty, setQty] = useState([0, 0, 0]),
    [message, setMessage] = useState("");
  const cost = qty.reduce((s, v, i) => s + v * prices[i], 0);
  return (
    <section className="budget-page">
      <button className="back-link" onClick={onBack}>
        ← Back to adventure
      </button>
      <div className="eyebrow">THE ULTIMATE MONSTER PARTY</div>
      <h1>
        Big party. <span>Smart shopping.</span>
      </h1>
      <p>
        Feed {guests} guests: one cake, one crisp serving and two pizza slices
        each.
        <br />
        Buy the minimum whole packs so nothing unnecessary goes to waste.
      </p>
      <div className="budget-banner">
        <span>
          👾 <b>{guests}</b> hungry guests
        </span>
        <span>
          <Coins size={20} /> Budget: <b>{budget} coins</b>
        </span>
        <span className={cost > budget ? "over-budget" : ""}>
          Your total: <b>{cost} coins</b>
        </span>
      </div>
      <div className="budget-products">
        {["Cake packs", "Crisp packs", "Whole pizzas"].map((label, i) => (
          <div key={label}>
            <span className="big-food">{["🧁", "🍿", "🍕"][i]}</span>
            <h3>{label}</h3>
            <p>
              {[12, 8, 8][i]} {i === 2 ? "slices" : "servings"} · {prices[i]}{" "}
              fictional coins each
            </p>
            <Stepper
              label={label}
              value={qty[i]}
              max={20}
              onChange={(v) => setQty(qty.map((q, k) => (k === i ? v : q)))}
            />
            <small>
              {qty[i] * [12, 8, 8][i]} {i === 2 ? "slices" : "servings"} in your
              basket
            </small>
          </div>
        ))}
      </div>
      <p className="feedback" role="status">
        {message}
      </p>
      <button
        className="primary"
        onClick={() => {
          if (qty.every((q, i) => q === plan.quantities[i]) && cost <= budget)
            onWin();
          else
            setMessage(
              cost > budget
                ? "Over budget! Check for packs you don’t need."
                : qty.some((q, i) => q < plan.quantities[i])
                  ? "Some guests are still hungry. Check each food’s servings."
                  : "Everyone is fed! Now remove unnecessary whole packs to minimise waste.",
            );
        }}
      >
        Let’s throw this party! <Sparkles size={18} />
      </button>
      <details className="budget-help">
        <summary>Need a shopping strategy?</summary>
        <p>
          Divide {guests} by 12 for cake packs, by 8 for crisp packs, and
          multiply {guests} by 2 then divide by 8 for pizzas. Round each result
          up. Multiply each whole-pack quantity by its price and add the three
          costs.
        </p>
        <details>
          <summary>See the worked plan</summary>
          <p>
            {plan.quantities[0]} cake packs + {plan.quantities[1]} crisp packs +{" "}
            {plan.quantities[2]} pizzas cost {plan.cost} coins, leaving{" "}
            {budget - plan.cost}. Spare food: {plan.quantities[0] * 12 - guests}{" "}
            cakes, {plan.quantities[1] * 8 - guests} crisp servings,{" "}
            {plan.quantities[2] * 8 - guests * 2} slices.
          </p>
        </details>
      </details>
    </section>
  );
}
