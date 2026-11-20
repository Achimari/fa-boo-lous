import { type CSSProperties, type DragEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Lightbulb, Minus, Plus, RotateCcw, ShoppingBasket, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { href, load, save, storageKey, type Lesson, type Meme } from "./lesson";
import { reward } from "./game";
import { playMlgSound } from "./MemeCelebration";
import { PrintShell } from "./LessonViews";
import ProductArt from "./ProductArt";
import {
  BUDGET,
  COINS,
  MISSIONS,
  PRODUCTS,
  SHOPS,
  type Basket,
  type ProductId,
  type ShopKey,
  add,
  basketFeedback,
  budgetCheck,
  changeFeedback,
  cheaperShop,
  cleanBasket,
  coinLabel,
  euro,
  isProduct,
  itemCount,
  lines,
  parseCount,
  parseMoney,
  product,
  setQty,
  sum,
  topLine,
  topUnit,
  total,
  totalFeedback,
} from "./shop";
import { type Ask, type Case, answerOf, compareChecks, compareWorking, coreItems, explainPrompts, hintsOf, hunts, questionOf, workingOf } from "./lessons/supermarket";
import "./supermarket.css";

/* ───────── Progress: one key per lesson, separate from the maths game and every other lesson ───────── */

type Done = { stars: number; shown?: boolean };
type Saved = { done: Record<string, Done>; missions: string[]; basket: Basket; notes: Record<string, string>; name: string; date: string; celebrated: boolean };
const fresh = (): Saved => ({ done: {}, missions: [], basket: {}, notes: {}, name: "", date: "", celebrated: false });
const text = (v: unknown) => (typeof v === "string" ? v.slice(0, 4000) : "");
/** Saved browser data is optional and untrusted: keep only well-formed entries. */
function readSaved(key: string): Saved {
  const d = load<Record<string, unknown>>(key, {});
  const obj = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
  const done: Record<string, Done> = {};
  for (const [k, v] of Object.entries(obj(d.done))) {
    const s = obj(v).stars;
    if (typeof s === "number" && Number.isInteger(s)) done[k] = { stars: Math.max(0, Math.min(3, s)), shown: obj(v).shown === true };
  }
  return {
    done,
    missions: Array.isArray(d.missions) ? d.missions.filter((m) => MISSIONS.some((x) => x.id === m)) : [],
    basket: cleanBasket(d.basket),
    notes: Object.fromEntries(Object.entries(obj(d.notes)).map(([k, v]) => [k, text(v)])),
    name: text(d.name),
    date: text(d.date),
    celebrated: d.celebrated === true,
  };
}
const perfect = (s: Saved) => coreItems.every((id) => s.done[id] && !s.done[id].shown);
/** Reset touches only this lesson's keys. */
function clearLesson(id: string) {
  const base = storageKey(id);
  try {
    Object.keys(localStorage).filter((k) => k === base || k.startsWith(`${base}:`)).forEach((k) => localStorage.removeItem(k));
  } catch {}
}

const STAGES = [
  { id: "prices", n: "1", title: "Learn the prices", short: "Prices", min: 5, intro: "Every price buys something different. A pack of eggs is six eggs; a bag of potatoes is one kilogram." },
  { id: "scan", n: "2", title: "Scan and calculate", short: "Baskets", min: 8, intro: "Tap or drag products into the basket. Then predict the total and check it." },
  { id: "stories", n: "3", title: "Shopping stories", short: "Stories", min: 12, intro: "Build baskets, count change, work backwards and repair a receipt." },
  { id: "shops", n: "4", title: "Which shop is cheaper?", short: "Two shops", min: 8, intro: "Two shops, four products. Totals are for one of each product." },
  { id: "budget", n: "5", title: "The €20 challenge", short: "€20", min: 8, intro: "Build any basket up to €20. Here you can see the running total." },
  { id: "explain", n: "6", title: "Explain your thinking", short: "Explain", min: 5, intro: "Talk about your choices. There is no single right sentence." },
  { id: "bonus", n: "★", title: "Bonus: offers and value", short: "Bonus", min: 0, intro: "Optional. Each offer is a separate scenario; the normal price list stays the same." },
] as const;
type StageId = (typeof STAGES)[number]["id"];

export default function Supermarket({ lesson, item }: { lesson: Lesson; item?: string }) {
  const shop = lesson.shop!;
  const key = `${storageKey(lesson.id)}:shop`;
  const [saved, setSaved] = useState(() => readSaved(key));
  const [settings, setSettings] = useState(() => {
    const s = load(`${key}:settings`, { sound: true, still: false });
    return { sound: s.sound !== false, still: s.still === true };
  });
  const [stored, setStored] = useState(true);
  const [party, setParty] = useState(false);
  const stopSound = useRef<() => void>(undefined);
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const still = settings.still || reduced;
  useEffect(() => {
    setStored(save(key, saved));
  }, [key, saved]);
  useEffect(() => {
    save(`${key}:settings`, settings);
    if (!settings.sound) stopSound.current?.();
  }, [key, settings]);
  useEffect(() => () => stopSound.current?.(), []);
  // Each step starts at the top, even when reached from a link at the bottom of the previous one.
  useEffect(() => {
    scrollTo({ top: 0 });
  }, [item]);

  function celebrate() {
    stopSound.current?.();
    if (settings.sound) stopSound.current = playMlgSound();
    setParty(true);
  }
  /** Progress is awarded once per item: repeat clicks never add points or re-trigger the celebration. */
  function finish(id: string, d: Done) {
    if (saved.done[id]) return;
    const next = { ...saved, done: { ...saved.done, [id]: d } };
    if (!next.celebrated && perfect(next)) {
      next.celebrated = true;
      celebrate();
    }
    setSaved(next);
  }
  const update = (patch: Partial<Saved>) => setSaved((s) => ({ ...s, ...patch }));
  const note = (k: string) => ({ value: saved.notes[k] ?? "", set: (v: string) => setSaved((s) => ({ ...s, notes: { ...s.notes, [k]: v } })) });
  const ctx: Ctx = { lesson, saved, finish, update, note, still };
  const stage = STAGES.find((s) => s.id === item);
  const nextStage = stage && STAGES[STAGES.indexOf(stage) + 1];

  return (
    <section className={`sm${still ? " sm-still" : ""}`} style={lesson.theme as CSSProperties}>
      <div className="sm-bar">
        <a href={stage ? href(lesson.id) : href()}>
          <ArrowLeft size={17} /> {stage ? "Journey" : "All lessons"}
        </a>
        <div className="sm-bar-tools">
          <button onClick={() => setSettings({ ...settings, sound: !settings.sound })} aria-pressed={settings.sound} aria-label={settings.sound ? "Mute celebration sound" : "Turn celebration sound on"}>
            {settings.sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
            <span>Sound {settings.sound ? "on" : "off"}</span>
          </button>
          <button onClick={() => setSettings({ ...settings, still: !settings.still })} aria-pressed={still} disabled={reduced} title={reduced ? "Your device already asks for reduced motion" : undefined}>
            <Sparkles size={17} />
            <span>Reduce motion</span>
          </button>
        </div>
      </div>
      {!stored && <p className="sm-msg warn" role="status">Browser storage is unavailable: progress works for this visit but won't survive a refresh.</p>}
      {!item ? (
        <Intro ctx={ctx} onReplay={celebrate} onReset={() => { clearLesson(lesson.id); setSaved(fresh()); }} />
      ) : !stage ? (
        <div className="sm-empty">
          <h1>That step doesn't exist</h1>
          <p>“{item}” isn't part of this lesson.</p>
          <a className="sm-primary" href={href(lesson.id)}>See the whole journey</a>
        </div>
      ) : (
        <>
          <Journey lesson={lesson} current={stage.id} saved={saved} />
          <div className="sm-head">
            <p className="sm-kicker">{stage.id === "bonus" ? "Optional bonus" : `Step ${stage.n} of 6`}</p>
            <h1>{stage.title}</h1>
            <p>{stage.intro}</p>
          </div>
          {stage.id === "prices" && <PricesStage ctx={ctx} meme={shop.memes.price} />}
          {stage.id === "scan" && <CasesStage ctx={ctx} cases={shop.scan} />}
          {stage.id === "stories" && <CasesStage ctx={ctx} cases={shop.stories} />}
          {stage.id === "shops" && <ShopsStage ctx={ctx} />}
          {stage.id === "budget" && <BudgetStage ctx={ctx} />}
          {stage.id === "explain" && <ExplainStage ctx={ctx} />}
          {stage.id === "bonus" && <BonusStage ctx={ctx} />}
          <nav className="sm-next" aria-label="Next step">
            {nextStage ? (
              <a href={href(lesson.id, "lesson", nextStage.id)}>
                Next step: {nextStage.title} <ArrowRight size={17} />
              </a>
            ) : (
              <a href={href(lesson.id)}>
                Back to the journey <ArrowRight size={17} />
              </a>
            )}
          </nav>
        </>
      )}
      {party && <Celebration meme={shop.memes.party} still={still} onClose={() => { setParty(false); stopSound.current?.(); }} />}
    </section>
  );
}

type Ctx = {
  lesson: Lesson;
  saved: Saved;
  finish: (id: string, d: Done) => void;
  update: (patch: Partial<Saved>) => void;
  note: (k: string) => { value: string; set: (v: string) => void };
  still: boolean;
};
const stageItems = (id: StageId, l: Lesson): string[] =>
  id === "prices" ? hunts.map((h) => h.id)
  : id === "scan" ? l.shop!.scan.map((c) => c.id)
  : id === "stories" ? l.shop!.stories.filter((c) => !c.optional).map((c) => c.id)
  : id === "shops" ? ["t3-sort", "t3-totals", "t3-choose"]
  : id === "budget" ? ["t4-budget"]
  : id === "explain" ? ["t5-unit", "t5-line", "t5-talk"]
  : l.shop!.offers.map((c) => c.id);
const starsOf = (s: Saved, ids: string[]) => sum(ids.map((id) => s.done[id]?.stars ?? 0));

function Journey({ lesson: l, current, saved }: { lesson: Lesson; current?: StageId; saved: Saved }) {
  return (
    <nav className="sm-journey" aria-label="Lesson journey">
      <ol>
        {STAGES.map((s) => {
          const ids = stageItems(s.id, l);
          const done = ids.every((id) => saved.done[id]);
          return (
            <li key={s.id}>
              <a href={href(l.id, "lesson", s.id)} aria-current={s.id === current ? "step" : undefined} className={done ? "done" : ""}>
                <b>{done ? <Check size={15} aria-label="done" /> : s.n}</b>
                <span>{s.short}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ───────── Intro: the journey, progress, pupil details and teacher tools ───────── */

function Intro({ ctx, onReplay, onReset }: { ctx: Ctx; onReplay: () => void; onReset: () => void }) {
  const { lesson, saved, update } = ctx;
  const [confirm, setConfirm] = useState(false);
  const solved = coreItems.filter((id) => saved.done[id]).length;
  const stars = sum(Object.values(saved.done).map((d) => d.stars));
  const resume = STAGES.find((s) => s.id !== "bonus" && !stageItems(s.id, lesson).every((id) => saved.done[id])) ?? STAGES[0];
  const working = Object.entries(saved.notes).filter(([k, v]) => k.startsWith("work:") && v.trim());
  return (
    <div className="sm-intro">
      <div className="sm-hero">
        <div>
          <p className="sm-kicker">{lesson.kicker} · second maths lesson</p>
          <h1>{lesson.title}</h1>
          <p className="sm-sub">{lesson.subtitle}</p>
          <div className="sm-hero-actions">
            <a className="sm-primary" href={href(lesson.id, "lesson", resume.id)}>
              {solved ? "Continue shopping" : "Start shopping"} <ArrowRight size={18} />
            </a>
            <span className="sm-progress-note">
              {solved} of {coreItems.length} core tasks · {stars} ★
            </span>
          </div>
        </div>
        <div className="sm-hero-art" aria-hidden="true">
          {(["bread", "milk", "apple", "cheese", "banana"] as ProductId[]).map((id) => <ProductArt key={id} id={id} />)}
          <ShoppingBasket className="sm-hero-basket" size={120} strokeWidth={1.4} />
        </div>
      </div>
      <ol className="sm-route">
        {STAGES.map((s) => {
          const ids = stageItems(s.id, lesson);
          const done = ids.every((id) => saved.done[id]);
          return (
            <li key={s.id} className={done ? "done" : ""}>
              <a href={href(lesson.id, "lesson", s.id)}>
                <b>{done ? <Check size={18} aria-label="done" /> : s.n}</b>
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.min ? `${s.min} min` : "Optional"} · {ids.filter((id) => saved.done[id]).length}/{ids.length} done · {starsOf(saved, ids)} ★</small>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      {saved.celebrated && (
        <p className="sm-finished">
          <Check size={18} /> Perfect shop complete!{" "}
          <button className="sm-ghost" onClick={onReplay}>
            Replay the celebration
          </button>
        </p>
      )}
      <div className="sm-pupil">
        <label>
          Name <small>(optional)</small>
          <input value={saved.name} onChange={(e) => update({ name: e.target.value })} autoComplete="off" />
        </label>
        <label>
          Date <small>(optional)</small>
          <input type="date" value={saved.date} onChange={(e) => update({ date: e.target.value })} />
        </label>
        <p>Saved only in this browser. No accounts.</p>
      </div>
      {working.length > 0 && (
        <details className="sm-teacher">
          <summary>Saved working ({working.length})</summary>
          <dl className="sm-working-list">
            {working.map(([k, v]) => (
              <div key={k}>
                <dt>{caseTitle(lesson, k.slice(5))}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      <details className="sm-teacher">
        <summary>Teacher tools</summary>
        <div className="sm-teacher-links">
          <a href={href(lesson.id, "presentation")}>Present slides</a>
          <a href={href(lesson.id, "conversation")}>Conversation prompts</a>
          <a href={href(lesson.id, "worksheet")}>Printable student worksheet</a>
          <a href={href(lesson.id, "key")}>Teacher answer key and pacing</a>
          <a href={href(lesson.id, "handout")}>Slide handout</a>
          <a href={href(lesson.id, "sources")}>Sources and credits</a>
        </div>
        <p>
          Direct link: <code>{location.origin + location.pathname + href(lesson.id)}</code>
        </p>
        {confirm ? (
          <p className="sm-confirm" role="alert">
            Clear this lesson's progress, basket, notes and celebration? Other lessons and the maths adventure are not affected.{" "}
            <button className="sm-danger" onClick={() => { onReset(); setConfirm(false); }}>
              Yes, reset this lesson
            </button>{" "}
            <button className="sm-ghost" onClick={() => setConfirm(false)}>
              Cancel
            </button>
          </p>
        ) : (
          <button className="sm-ghost" onClick={() => setConfirm(true)}>
            <RotateCcw size={16} /> Reset this lesson
          </button>
        )}
      </details>
    </div>
  );
}
const caseTitle = (l: Lesson, id: string) => [...l.shop!.scan, ...l.shop!.stories, l.shop!.mixed, ...l.shop!.offers].find((c) => c.id === id)?.title ?? id;

/* ───────── Shared pieces ───────── */

/** One question at a time, with numbered dots. Starts at the first unsolved core item. */
function Sequence<T extends { id: string; title: string; optional?: boolean }>(p: { items: T[]; saved: Saved; label: string; children: (it: T, k: number, next?: () => void) => ReactNode }) {
  const [k, setK] = useState(() => Math.max(0, p.items.findIndex((x) => !p.saved.done[x.id] && !x.optional)));
  const top = useRef<HTMLElement>(null);
  const go = (i: number) => {
    setK(i);
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start" });
  };
  const it = p.items[k];
  return (
    <>
      <nav ref={top} className="sm-dots" aria-label={p.label}>
        {p.items.map((x, i) => (
          <button key={x.id} onClick={() => go(i)} aria-current={i === k ? "step" : undefined} className={p.saved.done[x.id] ? "done" : x.optional ? "extra" : ""} aria-label={`${i + 1}. ${x.title}${x.optional ? " (extra practice)" : ""}${p.saved.done[x.id] ? ", solved" : ""}`}>
            {p.saved.done[x.id] ? <Check size={14} /> : i + 1}
          </button>
        ))}
      </nav>
      <div key={it.id}>{p.children(it, k, k < p.items.length - 1 ? () => go(k + 1) : undefined)}</div>
    </>
  );
}

function Stars({ d }: { d?: Done }) {
  if (!d) return null;
  return d.shown ? <span className="sm-stars">Worked through together</span> : <span className="sm-stars" aria-label={`${d.stars} of 3 stars`}>{"★".repeat(d.stars)}<span>{"★".repeat(3 - d.stars)}</span></span>;
}
function MemeFig({ meme, small }: { meme: Meme; small?: boolean }) {
  return (
    <figure className={`sm-meme${small ? " sm-meme-small" : ""}`}>
      <img src={meme.src} alt={meme.alt} />
      <figcaption>{meme.caption}</figcaption>
    </figure>
  );
}
function Confetti() {
  return (
    <div className="sm-confetti" aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => (
        <span key={i} style={{ "--x": `${((i * 37) % 100) - 50}vw`, "--y": `${((i * 23) % 70) - 45}vh`, "--r": `${i * 47}deg`, "--d": `${(i % 6) * 40}ms` } as CSSProperties}>
          {["€", "✦", "¢", "★"][i % 4]}
        </span>
      ))}
    </div>
  );
}

function Shelf({ basket, onPick, pick, marked, label }: { basket?: Basket; onPick: (id: ProductId) => void; pick?: boolean; marked?: ProductId; label: string }) {
  return (
    <ul className="sm-shelf" aria-label={label}>
      {PRODUCTS.map((p) => {
        const n = basket?.[p.id] ?? 0;
        return (
          <li key={p.id}>
            <button
              className={`sm-product${marked === p.id ? " marked" : ""}`}
              draggable={!pick}
              onDragStart={(e) => e.dataTransfer.setData("text/plain", p.id)}
              onClick={() => onPick(p.id)}
              aria-label={`${pick ? "" : "Add "}${p.name}, ${p.buys}, ${euro(p.cents)}${n ? `, ${n} in basket` : ""}`}
            >
              <ProductArt id={p.id} className="sm-art" />
              <span className="sm-name">{p.name}</span>
              <span className="sm-buys">{p.buys}</span>
              <span className="sm-tag">{euro(p.cents)}</span>
              {n > 0 && <span className="sm-count">×{n}</span>}
              {!pick && <Plus className="sm-plus" size={18} />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

const dropId = (e: DragEvent) => {
  const id = e.dataTransfer.getData("text/plain");
  return isProduct(id) ? id : null;
};
/** `live` shows line totals and the running total (sandbox only, never during assessed questions). */
function BasketPanel({ basket, onChange, live, budget, children }: { basket: Basket; onChange?: (b: Basket) => void; live?: boolean; budget?: number; children?: ReactNode }) {
  const [over, setOver] = useState(false);
  const t = total(basket);
  return (
    <aside
      className={`sm-basket${over ? " drop" : ""}${budget && t > budget ? " over" : ""}`}
      aria-label="Your basket"
      onDragOver={(e) => { if (onChange) { e.preventDefault(); setOver(true); } }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const id = dropId(e);
        if (id && onChange) onChange(add(basket, id));
      }}
    >
      <h3>
        <ShoppingBasket size={20} /> Your basket <small>{itemCount(basket)} item{itemCount(basket) === 1 ? "" : "s"}</small>
      </h3>
      {!lines(basket).length ? (
        <p className="sm-basket-empty">{onChange ? "Tap a product or drag it here." : "Empty."}</p>
      ) : (
        <ul className="sm-lines">
          {lines(basket).map((l) => (
            <li key={l.p.id}>
              <ProductArt id={l.p.id} className="sm-mini" />
              <span className="sm-line-name">
                <b>{l.p.name}</b>
                <small>
                  {euro(l.p.cents)} {l.p.buys === "each" ? "each" : `per ${l.p.one}`}
                </small>
              </span>
              {onChange ? (
                <span className="sm-qty">
                  <button onClick={() => onChange(setQty(basket, l.p.id, l.qty - 1))} aria-label={`One fewer ${l.p.one}${l.p.of ?? ""}`}>
                    <Minus size={16} />
                  </button>
                  <output aria-label={`${l.p.name} quantity`}>{l.qty}</output>
                  <button onClick={() => onChange(setQty(basket, l.p.id, l.qty + 1))} disabled={l.qty >= 20} aria-label={`One more ${l.p.one}${l.p.of ?? ""}`}>
                    <Plus size={16} />
                  </button>
                  <button className="sm-remove" onClick={() => onChange(setQty(basket, l.p.id, 0))} aria-label={`Remove ${l.p.name}`}>
                    <X size={16} />
                  </button>
                </span>
              ) : (
                <span className="sm-qty-static">× {l.qty}</span>
              )}
              {live && <span className="sm-line-total">{euro(l.cents)}</span>}
            </li>
          ))}
        </ul>
      )}
      {live && (
        <div className="sm-running">
          <p>
            Total <b>{euro(t)}</b>
          </p>
          {budget && <p className={t > budget ? "bad" : ""}>{t > budget ? <>Over by <b>{euro(t - budget)}</b></> : <>Left from {euro(budget)} <b>{euro(budget - t)}</b></>}</p>}
          {budget && <div className="sm-meter" aria-hidden="true"><span style={{ width: `${Math.min(100, (t / budget) * 100)}%` }} /></div>}
        </div>
      )}
      {children}
    </aside>
  );
}

function Receipt({ basket, wrong, paid, pick, onPick, flagged }: { basket: Basket; wrong?: { id: ProductId; cents: number }; paid?: number; pick?: boolean; onPick?: (id: ProductId) => void; flagged?: ProductId[] }) {
  const t = total(basket);
  return (
    <div className="sm-receipt">
      <p className="sm-receipt-head">Receipt</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Quantity × unit price</th>
            <th scope="col">Line total</th>
          </tr>
        </thead>
        <tbody>
          {lines(basket).map((l) => (
            <tr key={l.p.id} className={flagged?.includes(l.p.id) ? "flag" : ""}>
              <th scope="row">{pick ? <button onClick={() => onPick?.(l.p.id)}>{l.p.name}</button> : l.p.name}</th>
              <td>
                {l.qty} × {euro(l.p.cents)}
              </td>
              <td>{euro(wrong?.id === l.p.id ? wrong.cents : l.cents)}</td>
            </tr>
          ))}
        </tbody>
        {!wrong && (
          <tfoot>
            <tr>
              <th scope="row" colSpan={2}>Total</th>
              <td>{euro(t)}</td>
            </tr>
            {paid !== undefined && (
              <>
                <tr>
                  <th scope="row" colSpan={2}>Paid</th>
                  <td>{euro(paid)}</td>
                </tr>
                <tr>
                  <th scope="row" colSpan={2}>Change</th>
                  <td>{euro(paid - t)}</td>
                </tr>
              </>
            )}
          </tfoot>
        )}
      </table>
    </div>
  );
}

/** A euro (or whole-number) answer: parse, check, explain what to revisit, hints, optional working. */
function AnswerBox(p: {
  label: string;
  expected: number;
  count?: boolean;
  coins?: boolean;
  diagnose: (v: number) => string;
  hints: string[];
  onRight: () => void;
  onWrong: () => void;
  onHint: () => void;
  onShow: () => void;
  work?: { value: string; set: (v: string) => void };
}) {
  const [value, setValue] = useState(""), [tray, setTray] = useState<number[]>([]);
  const [msg, setMsg] = useState<{ tone: "bad" | "warn"; text: string } | null>(null);
  const [hint, setHint] = useState(0), [wrong, setWrong] = useState(0);
  const id = useId();
  function judge(v: number) {
    if (v === p.expected) return p.onRight();
    setWrong(wrong + 1);
    p.onWrong();
    setMsg({ tone: "bad", text: p.diagnose(v) });
  }
  function check() {
    const r = (p.count ? parseCount : parseMoney)(value);
    if (!r.ok) setMsg({ tone: "warn", text: r.error });
    else judge(r.value);
  }
  return (
    <div className="sm-answer">
      <label htmlFor={id} className="sm-q">
        {p.label}
      </label>
      {p.coins && (
        <div className="sm-coinbox">
          <p className="sm-how">Make it with coins, or type the amount below. Any combination that makes the right amount is correct.</p>
          <div className="sm-coins" role="group" aria-label="Coins and notes">
            {COINS.map((c) => (
              <button key={c} className={c >= 500 ? "sm-note" : c >= 100 ? "sm-coin gold" : c >= 10 ? "sm-coin brass" : "sm-coin copper"} onClick={() => { setTray([...tray, c].sort((a, b) => b - a)); setMsg(null); }} aria-label={`Add ${coinLabel(c)}`}>
                {coinLabel(c)}
              </button>
            ))}
          </div>
          <div className="sm-tray" aria-live="polite">
            {tray.length ? (
              tray.map((c, i) => (
                <button key={i} className="sm-tray-coin" onClick={() => setTray(tray.filter((_, k) => k !== i))} aria-label={`Remove ${coinLabel(c)}`}>
                  {coinLabel(c)}
                </button>
              ))
            ) : (
              <span className="sm-muted">Your change: no coins yet</span>
            )}
            {tray.length > 0 && <b className="sm-tray-sum">= {euro(sum(tray))}</b>}
          </div>
          <div className="sm-row">
            <button className="sm-primary" onClick={() => (tray.length ? judge(sum(tray)) : setMsg({ tone: "warn", text: "Tap coins to add them first, or type the amount." }))}>
              Check my coins
            </button>
            {tray.length > 0 && (
              <button className="sm-ghost" onClick={() => setTray([])}>
                Clear coins
              </button>
            )}
          </div>
        </div>
      )}
      <div className="sm-entry">
        {!p.count && <span aria-hidden="true">€</span>}
        <input
          id={id}
          inputMode={p.count ? "numeric" : "decimal"}
          autoComplete="off"
          value={value}
          placeholder={p.count ? "0" : "0.00"}
          onChange={(e) => { setValue(e.target.value); setMsg(null); }}
          onKeyDown={(e) => e.key === "Enter" && check()}
        />
        <button className={p.coins ? "sm-secondary" : "sm-primary"} onClick={check}>
          {p.count ? "Check" : p.coins ? "Check typed amount" : "Check my total"}
        </button>
      </div>
      <p className={`sm-msg ${msg?.tone ?? ""}`} role="status">
        {msg?.text}
      </p>
      <div className="sm-row">
        <button className="sm-ghost" disabled={hint >= p.hints.length} onClick={() => { setHint(hint + 1); p.onHint(); }}>
          <Lightbulb size={16} /> {hint >= p.hints.length ? "All hints shown" : hint ? "Another hint" : "Hint"}
        </button>
        {wrong >= 3 && (
          <button className="sm-ghost" onClick={p.onShow}>
            Show me the working
          </button>
        )}
      </div>
      {hint > 0 && (
        <ul className="sm-hints">
          {p.hints.slice(0, hint).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      {p.work && (
        <details className="sm-working">
          <summary>Working area (optional)</summary>
          <textarea aria-label="Working area" rows={3} value={p.work.value} onChange={(e) => p.work!.set(e.target.value)} placeholder="Write your calculation here. It isn't marked." />
        </details>
      )}
    </div>
  );
}

/* ───────── Cases: build a basket, then answer one or more questions ───────── */

function diagnose(c: Case, a: Ask): (v: number) => string {
  const right = answerOf(c, a);
  switch (a.kind) {
    case "total": return (v) => totalFeedback(c.basket, v);
    case "change": return (v) => changeFeedback(a.from, total(c.basket), v);
    case "unit": return (v) => (v === right * a.qty * a.qty ? "You multiplied. Share the total equally instead: divide." : v === right * a.qty ? "That's the price of all of them. Divide by how many cartons there are." : "Not yet. Divide the total by the number of cartons, then check by multiplying.");
    case "count": return (v) => `${v} × ${euro(product(a.id).cents)} = ${euro(v * product(a.id).cents)}. You need ${euro(a.qty * product(a.id).cents)}.`;
    case "fix": return (v) => (v === a.wrong ? "That's what the receipt already says. Work it out yourself: quantity × unit price." : `Not yet. Multiply: ${c.basket[a.id]} × ${euro(product(a.id).cents)}.`);
    case "money": return (v) => (v === right * 100 ? "That looks like cents. Write it in euros, like 1.50." : `Not yet. ${a.hints[0]}`);
  }
}

function CaseRunner({ c, n, of, ctx, next }: { c: Case; n: number; of: number; ctx: Ctx; next?: () => void }) {
  const done = ctx.saved.done[c.id];
  const steps: ("build" | number)[] = [...(c.build ? (["build"] as const) : []), ...c.asks.map((_, k) => k)];
  const [at, setAt] = useState(done ? steps.length : 0);
  const [basket, setBasket] = useState<Basket>({});
  const [msg, setMsg] = useState("");
  const [picked, setPicked] = useState<ProductId | null>(null);
  const tally = useRef({ wrong: 0, hints: 0, shown: false });
  const solved = at >= steps.length;
  const step = steps[at];
  function advance(shown = false) {
    tally.current.shown ||= shown;
    const k = at + 1;
    setAt(k);
    setMsg("");
    if (k >= steps.length) {
      const t = tally.current;
      ctx.finish(c.id, t.shown ? { stars: 0, shown: true } : { stars: reward(1 + t.wrong, t.hints).stars });
    }
  }
  const ask = typeof step === "number" ? c.asks[step] : undefined;
  const fixing = ask?.kind === "fix" && picked !== ask.id;
  const context =
    step === "build" ? (
      <Shelf basket={basket} onPick={(id) => { setBasket(add(basket, id)); setMsg(""); }} label="Supermarket shelf" />
    ) : ask?.kind === "fix" ? (
      <Receipt basket={c.basket} wrong={{ id: ask.id, cents: ask.wrong }} pick={fixing} flagged={picked ? [picked] : []} onPick={(id) => {
        if (id === ask.id) { setPicked(id); setMsg(""); }
        else { tally.current.wrong++; const l = lines(c.basket).find((x) => x.p.id === id)!; setMsg(`Check it: ${l.qty} × ${euro(l.p.cents)} = ${euro(l.cents)}. That line is right.`); }
      }} />
    ) : ask?.kind === "unit" || ask?.kind === "count" ? (
      <Picture id={ask.id} qty={ask.qty} unknown={ask.kind === "count"} />
    ) : ask && c.build ? (
      <BasketPanel basket={c.basket} />
    ) : null;
  return (
    <article className="sm-case">
      <div className="sm-case-head">
        <p className="sm-kicker">{c.optional ? "Extra practice" : `Question ${n} of ${of}`}</p>
        <h2>{c.title}</h2>
        <p className="sm-story">{c.story}</p>
      </div>
      {c.asks.map((a, k) => steps.indexOf(k) < at && (
        <p className="sm-solved-line" key={k}>
          <Check size={18} /> {questionOf(c, a)} <b>{a.kind === "count" ? answerOf(c, a) : euro(answerOf(c, a))}</b>
        </p>
      ))}
      {!solved && (
        <div className={`sm-work${context ? "" : " single"}`}>
          {context && <div className="sm-context">{context}</div>}
          {step === "build" ? (
            <BasketPanel basket={basket} onChange={(b) => { setBasket(b); setMsg(""); }}>
              <button className="sm-primary sm-wide" onClick={() => { const f = basketFeedback(c.basket, basket); if (f) setMsg(f); else advance(); }}>
                Check my basket
              </button>
              <p className="sm-msg bad" role="status">{msg}</p>
            </BasketPanel>
          ) : fixing ? (
            <div className="sm-answer">
              <p className="sm-q">Which line is wrong? Tap its name on the receipt.</p>
              <p className="sm-msg bad" role="status">{msg}</p>
            </div>
          ) : ask && (
            <AnswerBox
              key={at}
              label={questionOf(c, ask)}
              expected={answerOf(c, ask)}
              count={ask.kind === "count"}
              coins={ask.kind === "change"}
              diagnose={diagnose(c, ask)}
              hints={hintsOf(c, ask)}
              onRight={() => advance()}
              onWrong={() => tally.current.wrong++}
              onHint={() => tally.current.hints++}
              onShow={() => advance(true)}
              work={ctx.note(`work:${c.id}`)}
            />
          )}
        </div>
      )}
      {solved && (
        <div className="sm-reveal">
          <div>
            <p className="sm-good">
              <Check size={20} /> {done?.shown ? "Here's the working." : "Correct!"} <Stars d={done} />
            </p>
            {Object.keys(c.basket).length > 0 && c.asks.some((a) => a.kind === "total" || a.kind === "change") ? (
              <Receipt basket={c.basket} paid={c.asks.find((a) => a.kind === "change")?.from} />
            ) : (
              <ul className="sm-workings">{c.asks.flatMap((a) => workingOf(c, a)).map((w) => <li key={w}>{w}</li>)}</ul>
            )}
            {c.asks.some((a) => a.kind === "change") && <p className="sm-muted">{workingOf(c, c.asks.find((a) => a.kind === "change")!)[1]}</p>}
          </div>
          {c.meme && <MemeFig meme={c.meme} small />}
        </div>
      )}
      {solved && next && (
        <button className="sm-primary" onClick={next}>
          Next question <ArrowRight size={17} />
        </button>
      )}
    </article>
  );
}

/** The story's quantity, drawn: four cartons with the shared price, or bananas with a question mark. */
function Picture({ id, qty, unknown }: { id: ProductId; qty: number; unknown?: boolean }) {
  const p = product(id);
  return (
    <figure className="sm-picture">
      <div>
        {Array.from({ length: unknown ? 3 : qty }, (_, i) => <ProductArt key={i} id={id} />)}
        {unknown && <span className="sm-unknown">?</span>}
      </div>
      <figcaption>
        {unknown ? `? ${p.many}` : `${qty} ${p.many}${p.of ?? ""}`} = <b>{euro(qty * p.cents)}</b>
      </figcaption>
    </figure>
  );
}

function CasesStage({ ctx, cases }: { ctx: Ctx; cases: Case[] }) {
  const core = cases.filter((c) => !c.optional);
  return (
    <Sequence items={cases} saved={ctx.saved} label="Questions">
      {(c, _k, next) => <CaseRunner c={c} n={core.indexOf(c) + 1} of={core.length} ctx={ctx} next={next} />}
    </Sequence>
  );
}

/* ───────── 1 · Prices ───────── */

function PricesStage({ ctx, meme }: { ctx: Ctx; meme: Meme }) {
  return (
    <div className="sm-prices">
      <Sequence items={hunts.map((h) => ({ ...h, title: h.q }))} saved={ctx.saved} label="Price hunts">
        {(h, k, next) => <Hunt h={h} n={k + 1} ctx={ctx} next={next} meme={meme} />}
      </Sequence>
    </div>
  );
}
function Hunt({ h, n, ctx, next, meme }: { h: (typeof hunts)[number]; n: number; ctx: Ctx; next?: () => void; meme: Meme }) {
  const done = ctx.saved.done[h.id];
  const [msg, setMsg] = useState(""), [wrong, setWrong] = useState(0), [hint, setHint] = useState(false);
  const p = product(h.answer);
  return (
    <article className="sm-case">
      <div className="sm-case-head sm-hunt-head">
        <div>
          <p className="sm-kicker">Price hunt {n} of {hunts.length}</p>
          <h2>{h.q}</h2>
          {done ? (
            <p className="sm-good">
              <Check size={20} /> {p.name}: {euro(p.cents)} for {p.buys === "each" ? "one" : p.buys}. <Stars d={done} />
            </p>
          ) : (
            <>
              <p className="sm-msg bad" role="status">{msg}</p>
              <button className="sm-ghost" disabled={hint} onClick={() => setHint(true)}>
                <Lightbulb size={16} /> Hint
              </button>
              {hint && <p className="sm-hints">{h.hint}</p>}
            </>
          )}
          {done && next && (
            <button className="sm-primary" onClick={next}>
              Next hunt <ArrowRight size={17} />
            </button>
          )}
        </div>
        {n === 1 && <MemeFig meme={meme} small />}
      </div>
      <Shelf
        pick
        marked={done ? h.answer : undefined}
        label="Price list shelf"
        onPick={(id) => {
          if (done) return;
          if (id === h.answer) ctx.finish(h.id, { stars: reward(1 + wrong, hint ? 1 : 0).stars });
          else {
            setWrong(wrong + 1);
            const q = product(id);
            setMsg(`${q.name}: ${euro(q.cents)} for ${q.buys === "each" ? "one" : q.buys}. ${h.hint}`);
          }
        }}
      />
    </article>
  );
}

/* ───────── 4 · Two shops ───────── */

function ShopTable() {
  return (
    <table className="sm-shop-table">
      <caption>Prices for one item in each shop</caption>
      <thead>
        <tr>
          <th scope="col">Product</th>
          <th scope="col">Shop A</th>
          <th scope="col">Shop B</th>
        </tr>
      </thead>
      <tbody>
        {SHOPS.map((r) => (
          <tr key={r.id}>
            <th scope="row">
              <ProductArt id={r.id} className="sm-mini" /> {product(r.id).name}
            </th>
            <td>{euro(r.a)}</td>
            <td>{euro(r.b)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function ShopsStage({ ctx }: { ctx: Ctx }) {
  const items = [
    { id: "t3-sort", title: "Cheaper where?" },
    { id: "t3-totals", title: "Basket totals" },
    { id: "t3-choose", title: "Best basket" },
    { id: "t3-mixed", title: "Mix and match", optional: true },
  ];
  return (
    <div className="sm-shops">
      <div className="sm-shops-side">
        <ShopTable />
        <p className="sm-muted">These prices are only for this comparison. The standard price list doesn't change.</p>
        <MemeFig meme={ctx.lesson.shop!.memes.compare} small />
      </div>
      <div>
        <Sequence items={items} saved={ctx.saved} label="Shop questions">
          {(it, k, next) =>
            it.id === "t3-sort" ? <SortShops ctx={ctx} next={next} />
            : it.id === "t3-totals" ? <ShopTotals ctx={ctx} next={next} />
            : it.id === "t3-choose" ? <ChooseShop ctx={ctx} next={next} />
            : <CaseRunner c={ctx.lesson.shop!.mixed} n={k + 1} of={3} ctx={ctx} />
          }
        </Sequence>
      </div>
    </div>
  );
}
function SortShops({ ctx, next }: { ctx: Ctx; next?: () => void }) {
  const done = ctx.saved.done["t3-sort"];
  const [place, setPlace] = useState<Partial<Record<ProductId, ShopKey>>>(() => (done ? Object.fromEntries(SHOPS.map((r) => [r.id, cheaperShop(r)])) : {}));
  const [msg, setMsg] = useState(""), [bad, setBad] = useState<ProductId[]>([]), [wrong, setWrong] = useState(0);
  const put = (id: ProductId, s?: ShopKey) => { setPlace({ ...place, [id]: s }); setBad([]); setMsg(""); };
  const chip = (id: ProductId) => (
    <li key={id} className={`sm-chip${bad.includes(id) ? " bad" : ""}`} draggable={!done} onDragStart={(e) => e.dataTransfer.setData("text/plain", id)}>
      <ProductArt id={id} className="sm-mini" />
      <b>{product(id).name}</b>
      {!done && (
        <span>
          {(["a", "b"] as const).filter((s) => place[id] !== s).map((s) => (
            <button key={s} onClick={() => put(id, s)} aria-label={`Put ${product(id).name} in Shop ${s.toUpperCase()}`}>
              → {s.toUpperCase()}
            </button>
          ))}
          {place[id] && <button onClick={() => put(id, undefined)} aria-label={`Take ${product(id).name} back`}>↺</button>}
        </span>
      )}
    </li>
  );
  const column = (s: ShopKey) => (
    <div className="sm-col" onDragOver={(e) => !done && e.preventDefault()} onDrop={(e) => { e.preventDefault(); const id = dropId(e); if (id && SHOPS.some((r) => r.id === id)) put(id, s); }}>
      <h4>Shop {s.toUpperCase()}</h4>
      <ul>{SHOPS.filter((r) => place[r.id] === s).map((r) => chip(r.id))}</ul>
    </div>
  );
  const waiting = SHOPS.filter((r) => !place[r.id]);
  return (
    <article className="sm-case">
      <div className="sm-case-head">
        <p className="sm-kicker">Question 1 of 3</p>
        <h2>Where is each product cheaper?</h2>
        <p className="sm-story">Put each product in the column of the shop that sells it for less. Drag it, or use the buttons.</p>
      </div>
      {waiting.length > 0 && <ul className="sm-waiting" aria-label="Products to sort">{waiting.map((r) => chip(r.id))}</ul>}
      <div className="sm-cols">{column("a")}{column("b")}</div>
      {done ? (
        <p className="sm-good">
          <Check size={20} /> Every product is in its cheaper shop. <Stars d={done} />
        </p>
      ) : (
        <>
          <button className="sm-primary" onClick={() => {
            if (waiting.length) return setMsg(`Place every product first: ${waiting.map((r) => product(r.id).name.toLowerCase()).join(", ")} still waiting.`);
            const wrongRows = SHOPS.filter((r) => place[r.id] !== cheaperShop(r));
            if (!wrongRows.length) return ctx.finish("t3-sort", { stars: reward(1 + wrong, 0).stars });
            setWrong(wrong + 1);
            setBad(wrongRows.map((r) => r.id));
            setMsg(wrongRows.map((r) => `${product(r.id).name}: compare ${euro(r.a)} and ${euro(r.b)}. Which is less?`).join(" "));
          }}>
            Check my columns
          </button>
          <p className="sm-msg bad" role="status">{msg}</p>
        </>
      )}
      {done && next && <button className="sm-primary" onClick={next}>Next question <ArrowRight size={17} /></button>}
    </article>
  );
}
function ShopTotals({ ctx, next }: { ctx: Ctx; next?: () => void }) {
  const done = ctx.saved.done["t3-totals"];
  const [ok, setOk] = useState<boolean[]>(() => [!!done, !!done]);
  const tally = useRef({ wrong: 0, hints: 0, shown: false });
  const right = (i: number, shown = false) => {
    tally.current.shown ||= shown;
    const n = ok.map((v, k) => v || k === i);
    setOk(n);
    if (n.every(Boolean)) ctx.finish("t3-totals", tally.current.shown ? { stars: 0, shown: true } : { stars: reward(1 + tally.current.wrong, tally.current.hints).stars });
  };
  return (
    <article className="sm-case">
      <div className="sm-case-head">
        <p className="sm-kicker">Question 2 of 3</p>
        <h2>What does one of each product cost?</h2>
        <p className="sm-story">One carton of milk, one loaf of bread, one carton of juice and one box of cereal.</p>
      </div>
      <div className="sm-pair">
        {compareChecks.totals.map((t, i) => {
          const s = i ? "b" : "a", other = compareChecks.totals[1 - i].cents;
          return ok[i] ? (
            <p key={t.q} className="sm-solved-line"><Check size={18} /> {t.q}: <b>{euro(t.cents)}</b></p>
          ) : (
            <AnswerBox
              key={t.q}
              label={t.q}
              expected={t.cents}
              diagnose={(v) => (v === other ? "That's the other shop's total." : `Add the four Shop ${s.toUpperCase()} prices: one of each product.`)}
              hints={[`Add the Shop ${s.toUpperCase()} column.`, `${SHOPS.map((r) => euro(r[s])).join(" + ")} = ?`]}
              onRight={() => right(i)}
              onWrong={() => tally.current.wrong++}
              onHint={() => tally.current.hints++}
              onShow={() => right(i, true)}
            />
          );
        })}
      </div>
      {done && <p className="sm-good"><Check size={20} /> Both totals right. <Stars d={done} /></p>}
      {done && next && <button className="sm-primary" onClick={next}>Next question <ArrowRight size={17} /></button>}
    </article>
  );
}
function ChooseShop({ ctx, next }: { ctx: Ctx; next?: () => void }) {
  const done = ctx.saved.done["t3-choose"];
  const [chosen, setChosen] = useState<ShopKey | null>(done ? (compareChecks.cheaper as ShopKey) : null);
  const [msg, setMsg] = useState("");
  const tally = useRef({ wrong: 0, hints: 0 });
  const [A, B] = compareChecks.totals.map((t) => t.cents);
  return (
    <article className="sm-case">
      <div className="sm-case-head">
        <p className="sm-kicker">Question 3 of 3</p>
        <h2>Which complete basket is cheaper?</h2>
        <p className="sm-story">Use your totals for one of each product.</p>
      </div>
      <div className="sm-choice" role="group" aria-label="Cheaper basket">
        {(["a", "b"] as const).map((s) => (
          <button key={s} aria-pressed={chosen === s} disabled={!!done || chosen === compareChecks.cheaper} onClick={() => {
            if (s === compareChecks.cheaper) { setChosen(s); setMsg(""); }
            else { tally.current.wrong++; setMsg("Compare the two totals you found. Which one is smaller?"); }
          }}>
            Shop {s.toUpperCase()}
          </button>
        ))}
      </div>
      <p className="sm-msg bad" role="status">{msg}</p>
      {chosen && !done && (
        <AnswerBox
          label="How much cheaper is it?"
          expected={compareChecks.difference}
          diagnose={(v) => (v === A + B ? "Subtract the totals instead of adding them." : "Bigger total − smaller total.")}
          hints={["Difference = bigger total − smaller total.", "Shop B total − Shop A total = ?"]}
          onRight={() => ctx.finish("t3-choose", { stars: reward(1 + tally.current.wrong, tally.current.hints).stars })}
          onWrong={() => tally.current.wrong++}
          onHint={() => tally.current.hints++}
          onShow={() => ctx.finish("t3-choose", { stars: 0, shown: true })}
        />
      )}
      {done && (
        <>
          <p className="sm-good"><Check size={20} /> Shop {compareChecks.cheaper.toUpperCase()}, by {euro(compareChecks.difference)}. <Stars d={done} /></p>
          <ul className="sm-workings">{compareWorking.map((w) => <li key={w}>{w}</li>)}</ul>
        </>
      )}
      {done && next && <button className="sm-primary" onClick={next}>Optional: mix and match <ArrowRight size={17} /></button>}
    </article>
  );
}

/* ───────── 5 · €20 sandbox and missions ───────── */

/** An over-budget basket for students to repair. */
const REPAIR: Basket = { cheese: 3, juice: 3, cereal: 2, eggs: 1, bread: 1 };
function BudgetStage({ ctx }: { ctx: Ctx }) {
  const { saved, update } = ctx;
  const b = saved.basket;
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [mission, setMission] = useState(MISSIONS.find((m) => !saved.missions.includes(m.id))?.id ?? MISSIONS[0].id);
  const [mmsg, setMmsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [cheer, setCheer] = useState<string | null>(null);
  const setBasket = (nb: Basket) => { update({ basket: nb }); setMsg(null); setMmsg(null); };
  const over = total(b) > BUDGET;
  return (
    <div className="sm-budget">
      <p className={`sm-sticky-total${over ? " bad" : ""}`} aria-hidden="true">
        {itemCount(b)} items · <b>{euro(total(b))}</b> · {over ? `over by ${euro(total(b) - BUDGET)}` : `${euro(BUDGET - total(b))} left`}
      </p>
      <div className="sm-work">
        <div className="sm-context">
          <Shelf basket={b} onPick={(id) => setBasket(add(b, id))} label="Supermarket shelf" />
        </div>
        <BasketPanel basket={b} onChange={setBasket} live budget={BUDGET}>
          <button className="sm-primary sm-wide" onClick={() => {
            const r = budgetCheck(b);
            setMsg({ ok: r.ok, text: r.message });
            if (r.ok) ctx.finish("t4-budget", { stars: 3 });
          }}>
            Submit my basket
          </button>
          <p className={`sm-msg ${msg?.ok ? "ok" : "bad"}`} role="status">{msg?.text}</p>
          {saved.done["t4-budget"] && <p className="sm-good"><Check size={18} /> €20 challenge complete.</p>}
          <div className="sm-row">
            <button className="sm-ghost" onClick={() => setBasket(REPAIR)}>Load a basket to repair</button>
            {lines(b).length > 0 && <button className="sm-ghost" onClick={() => setBasket({})}>Empty basket</button>}
          </div>
          {over && <MemeFig meme={ctx.lesson.shop!.memes.over} small />}
        </BasketPanel>
      </div>
      <section className="sm-missions" aria-labelledby="sm-missions-title">
        <h2 id="sm-missions-title">Mission cards <small>Optional · each mission is checked on its own</small></h2>
        <div className="sm-mission-list" role="radiogroup" aria-label="Choose a mission">
          {MISSIONS.map((m) => (
            <button key={m.id} role="radio" aria-checked={mission === m.id} className={saved.missions.includes(m.id) ? "done" : ""} onClick={() => { setMission(m.id); setMmsg(null); }}>
              <b>{saved.missions.includes(m.id) ? <Check size={16} /> : null} {m.title}</b>
              <span>{m.rule}</span>
            </button>
          ))}
        </div>
        <button className="sm-primary" onClick={() => {
          const m = MISSIONS.find((x) => x.id === mission)!;
          const err = m.check(b);
          if (err) return setMmsg({ ok: false, text: err });
          setMmsg({ ok: true, text: `Mission complete: ${m.title}! ${euro(total(b))} spent.` });
          if (!saved.missions.includes(m.id)) {
            update({ missions: [...saved.missions, m.id] });
            setCheer(m.title);
          }
        }}>
          Check this mission
        </button>
        <p className={`sm-msg ${mmsg?.ok ? "ok" : "bad"}`} role="status">{mmsg?.text}</p>
        {cheer && (
          <div className="sm-cheer">
            {!ctx.still && <Confetti key={cheer} />}
            <MemeFig meme={ctx.lesson.shop!.memes.mission} small />
            <p><b>{cheer}</b> mission complete. {saved.missions.length}/{MISSIONS.length} missions done.</p>
          </div>
        )}
      </section>
    </div>
  );
}

/* ───────── 6 · Explain: unit price vs line total, then talk (not graded) ───────── */

function ExplainStage({ ctx }: { ctx: Ctx }) {
  const b = ctx.saved.basket;
  if (!lines(b).length)
    return (
      <div className="sm-empty">
        <p>This step uses your €20 basket, and it's empty.</p>
        <div className="sm-row">
          <a className="sm-primary" href={href(ctx.lesson.id, "lesson", "budget")}>Build my basket</a>
          <button className="sm-ghost" onClick={() => ctx.update({ basket: MISSIONS[MISSIONS.length - 1].example })}>Use an example basket</button>
        </div>
      </div>
    );
  return (
    <div className="sm-explain">
      <div className="sm-defs">
        <p><b>Unit price</b> = the price of one item (one loaf, one pack, one bottle).</p>
        <p><b>Line total</b> = unit price × quantity.</p>
      </div>
      <div className="sm-pair">
        <PickLine ctx={ctx} id="t5-unit" q="Tap the product with the highest unit price." right={topUnit(b)} why={(l) => `${l.p.name}: one ${l.p.one} costs ${euro(l.p.cents)}. Look for a higher unit price, not a bigger line total.`} />
        <PickLine ctx={ctx} id="t5-line" q="Tap the line that cost the most after multiplying." right={topLine(b)} why={(l) => `${l.p.name}: ${l.qty} × ${euro(l.p.cents)} = ${euro(l.cents)}. Is another line total bigger?`} />
      </div>
      <section className="sm-talk" aria-labelledby="sm-talk-title">
        <h2 id="sm-talk-title">Talk it through <small>Not graded · more than one good answer</small></h2>
        <ol>
          {explainPrompts.map((p) => {
            const n = ctx.note(`talk:${p.id}`);
            return (
              <li key={p.id}>
                <label>
                  <b>{p.q}</b>
                  <span className="sm-starter">Try: “{p.starter}”</span>
                  <textarea rows={2} value={n.value} onChange={(e) => n.set(e.target.value)} />
                </label>
              </li>
            );
          })}
        </ol>
        {ctx.saved.done["t5-talk"] ? (
          <p className="sm-good"><Check size={18} /> Thinking shared.</p>
        ) : (
          <button className="sm-primary" onClick={() => ctx.finish("t5-talk", { stars: 0 })}>We've talked it through</button>
        )}
      </section>
    </div>
  );
}
function PickLine({ ctx, id, q, right, why }: { ctx: Ctx; id: string; q: string; right: ProductId[]; why: (l: ReturnType<typeof lines>[number]) => string }) {
  const done = ctx.saved.done[id];
  const [msg, setMsg] = useState(""), [wrong, setWrong] = useState(0), [flag, setFlag] = useState<ProductId[]>([]);
  const b = ctx.saved.basket;
  return (
    <div className="sm-pick">
      <p className="sm-q">{q}</p>
      <Receipt basket={b} pick={!done} flagged={done ? right : flag} onPick={(pid) => {
        if (right.includes(pid)) { setFlag([pid]); ctx.finish(id, { stars: reward(1 + wrong, 0).stars }); }
        else { setWrong(wrong + 1); setFlag([pid]); setMsg(why(lines(b).find((l) => l.p.id === pid)!)); }
      }} />
      {done ? <p className="sm-good"><Check size={18} /> {right.map((r) => product(r).name).join(" / ")}. <Stars d={done} /></p> : <p className="sm-msg bad" role="status">{msg}</p>}
    </div>
  );
}

/* ───────── Bonus ───────── */

function BonusStage({ ctx }: { ctx: Ctx }) {
  const offers = ctx.lesson.shop!.offers;
  const n = ctx.note("talk:eggs");
  return (
    <>
      <Sequence items={offers} saved={ctx.saved} label="Offers">
        {(c, k, next) => <CaseRunner c={c} n={k + 1} of={offers.length} ctx={ctx} next={next} />}
      </Sequence>
      <label className="sm-talk sm-eggs">
        <b>Which egg pack is better value when you need 12 eggs? Explain.</b>
        <span className="sm-starter">Try: “I chose… because…” You don't need fractions of a cent.</span>
        <textarea rows={2} value={n.value} onChange={(e) => n.set(e.target.value)} />
      </label>
    </>
  );
}

/* ───────── Celebration: once per perfect finish, sound only after the click that finished it ───────── */

function Celebration({ meme, still, onClose }: { meme: Meme; still: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current, previous = document.activeElement as HTMLElement | null;
    d?.showModal();
    return () => { d?.close(); previous?.focus(); };
  }, []);
  return (
    <dialog ref={ref} className="sm-win" aria-labelledby="sm-win-title" onCancel={(e) => { e.preventDefault(); onClose(); }}>
      {!still && <Confetti />}
      <p className="sm-kicker">Perfect shop</p>
      <h2 id="sm-win-title">Every basket scanned. Every receipt checked.</h2>
      <MemeFig meme={meme} />
      <button className="sm-primary" onClick={onClose} autoFocus>
        Back to the shop
      </button>
    </dialog>
  );
}

/* ───────── Printables ───────── */

const blank = "€ ________";
const fixOf = (c: Case) => {
  const a = c.asks.find((x) => x.kind === "fix");
  return a?.kind === "fix" ? { id: a.id, cents: a.wrong } : undefined;
};
export function ShopPrint({ lesson, mode }: { lesson: Lesson; mode: "worksheet" | "key" }) {
  const shop = lesson.shop!;
  const key = mode === "key";
  const answer = (c: Case, a: Ask) => (a.kind === "count" ? String(answerOf(c, a)) : euro(answerOf(c, a)));
  const caseBlock = (c: Case) => (
    <li key={c.id}>
      <b>{c.title}</b>{c.optional ? " (extra practice)" : ""}. {c.story}
      {c.asks.some((a) => a.kind === "fix") && <Receipt basket={c.basket} wrong={fixOf(c)} />}
      {c.asks.map((a, k) =>
        key ? (
          <p key={k}>
            {questionOf(c, a)} <b>{answer(c, a)}</b>
            <small className="sm-print-working">{workingOf(c, a).join(" · ")}</small>
          </p>
        ) : (
          <p key={k}>
            {a.kind === "fix" && "Wrong line: ____________  "}
            {questionOf(c, a)} {a.kind === "count" ? "________" : blank}
          </p>
        ),
      )}
      {!key && c.asks.some((a) => a.kind === "total" || a.kind === "change") && <p className="sm-print-work">Working:</p>}
    </li>
  );
  return (
    <PrintShell lesson={lesson} title={key ? "Teacher answer key with working" : "Student worksheet"}>
      <div className="sm-print">
        {!key && <p className="lx-name">Name (optional): ______________________ Date: __________</p>}
        {key && (
          <div className="lx-print-block">
            <h3>Pacing (core route ≈ 46 minutes)</h3>
            <table className="lx-table">
              <thead><tr><th>Step</th><th>Minutes</th><th>Core</th><th>Optional extension</th></tr></thead>
              <tbody>
                <tr><td>1. Learn the prices</td><td>5</td><td>4 price hunts</td><td>Read the slide price list aloud</td></tr>
                <tr><td>2. Scan and calculate</td><td>8</td><td>5 baskets</td><td></td></tr>
                <tr><td>3. Shopping stories</td><td>12</td><td>Stories 1, 2, 3, 7, 8, 9</td><td>Stories 4, 5, 6 (extra baskets)</td></tr>
                <tr><td>4. Which shop is cheaper?</td><td>8</td><td>Sort, totals, best basket</td><td>Mix and match (travel costs ignored)</td></tr>
                <tr><td>5. The €20 challenge</td><td>8</td><td>Any basket from €0.01 to €20</td><td>Five mission cards; repair an over-budget basket</td></tr>
                <tr><td>6. Explain your thinking</td><td>5</td><td>Unit price vs line total, talk</td><td>Bonus: offers and value (10–15 min)</td></tr>
              </tbody>
            </table>
            <p>Answers are accepted as 1.5, 1.50, 1,50 or €1.50. Blank, non-numeric, negative and three-decimal answers get a message and don't count as an attempt. Quantities are whole items or whole packs. Stars: 3 first try without hints, 2 with hints, 1 after retries. “Show me the working” appears after three tries; that item then doesn't count towards the perfect finish.</p>
          </div>
        )}
        <div className="lx-print-block">
          <h3>Price list (fictional teaching prices)</h3>
          <table className="lx-table sm-print-prices">
            <thead><tr><th>Product</th><th>One price buys</th><th>Price</th></tr></thead>
            <tbody>{PRODUCTS.map((p) => <tr key={p.id}><td>{p.name}</td><td>{p.buys}</td><td>{euro(p.cents)}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="lx-print-block">
          <h3>Task 1 · Scan and calculate</h3>
          <ol className="lx-key">{shop.scan.map(caseBlock)}</ol>
        </div>
        <div className="lx-print-block">
          <h3>Task 2 · Shopping stories</h3>
          <ol className="lx-key">{shop.stories.map(caseBlock)}</ol>
          {!key && <p>For change, you can draw the coins you would give.</p>}
        </div>
        <div className="lx-print-block">
          <h3>Task 3 · Which shop is cheaper? (one of each product)</h3>
          <ShopTable />
          <ol className="lx-key">
            {SHOPS.slice(0, 2).map((r) => (
              <li key={r.id}>Where is {product(r.id).name.toLowerCase()} cheaper? {key ? <b>Shop {cheaperShop(r).toUpperCase()} ({euro(Math.min(r.a, r.b))})</b> : "Shop ____"}</li>
            ))}
            {compareChecks.totals.map((t) => <li key={t.q}>{t.q}: {key ? <b>{euro(t.cents)}</b> : blank}</li>)}
            <li>Which complete basket is cheaper? {key ? <b>Shop {compareChecks.cheaper.toUpperCase()}</b> : "Shop ____"} How much cheaper? {key ? <b>{euro(compareChecks.difference)}</b> : blank}</li>
          </ol>
          {key && <p className="sm-print-working">{compareWorking.join(" · ")}</p>}
          <p><b>Optional: mix and match.</b> {shop.mixed.story}</p>
          <ol className="lx-key">{shop.mixed.asks.map((a, k) => <li key={k}>{questionOf(shop.mixed, a)}: {key ? <><b>{euro(answerOf(shop.mixed, a))}</b> <small className="sm-print-working">{workingOf(shop.mixed, a).join(" · ")}</small></> : blank}</li>)}</ol>
        </div>
        <div className="lx-print-block">
          <h3>Task 4 · The €20 challenge</h3>
          {key ? (
            <>
              <p>Any basket with at least one product and a total of €20.00 or less is correct. Don't mark against one fixed basket. The interactive version shows the running total. Check each mission separately; one valid example of each:</p>
              <ul className="lx-key">
                {MISSIONS.map((m) => (
                  <li key={m.id}>
                    <b>{m.title}</b>: {m.rule} Example: {lines(m.example).map((l) => `${l.qty} × ${l.p.name.toLowerCase()}`).join(", ")} = <b>{euro(total(m.example))}</b>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <table className="lx-table lx-table-blank sm-plan">
                <thead><tr><th>Product</th><th>Quantity</th><th>Unit price</th><th>Line total</th></tr></thead>
                <tbody>{Array.from({ length: 7 }, (_, i) => <tr key={i}><td /><td /><td /><td /></tr>)}</tbody>
              </table>
              <p>Total: {blank} Left from €20: {blank}</p>
              <p>Missions (optional, choose any): {MISSIONS.map((m) => <span key={m.id} className="sm-print-box">☐ {m.rule}</span>)}</p>
            </>
          )}
        </div>
        <div className="lx-print-block">
          <h3>Task 5 · Explain your thinking {key && "(not graded)"}</h3>
          {key ? (
            <p>Look for: unit price = the price of one item; line total = unit price × quantity (a cheap item bought many times can have the biggest line total). Accept any sound reasoning, such as checking the running total, removing the biggest line, or swapping to cheaper products. Two shops can be worth it when the saving is bigger than the extra travel cost or time.</p>
          ) : (
            <ol className="lx-key">{explainPrompts.map((p) => <li key={p.id}><p className="lx-lines">{p.q} <small>({p.starter})</small></p></li>)}</ol>
          )}
        </div>
        <div className="lx-print-block">
          <h3>Bonus · Offers and value (optional)</h3>
          <ol className="lx-key">{shop.offers.map(caseBlock)}</ol>
          {!key && <p className="lx-lines">Which egg pack is better value when you need 12 eggs? Why?</p>}
        </div>
        {key && (
          <div className="lx-print-block">
            <h3>Editing prices and adding cases</h3>
            <p>
              Prices live once, in <code>src/shop.ts</code> (<code>PRODUCTS</code>, in cents: €1.50 = 150). The shop comparison uses <code>SHOPS</code>, and offers use <code>OFFERS</code>, in the same file. Cases are in <code>src/lessons/supermarket.ts</code>: add an object with a title, a story, a <code>basket</code> such as <code>{"{ bread: 2, milk: 1 }"}</code>, and asks such as <code>{"{ kind: \"total\" }"}</code> or <code>{"{ kind: \"change\", from: 1000 }"}</code>. Answers, hints, receipts and this key are calculated from the prices, so don't type answers in by hand. Run <code>npm test</code> afterwards. The tests pin the worksheet answers, so update them if you change a price on purpose.
            </p>
          </div>
        )}
      </div>
    </PrintShell>
  );
}
