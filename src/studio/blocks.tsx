import { useEffect, useRef, useState } from "react";
import {
  Check,
  Eye,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Shuffle,
  X,
} from "lucide-react";
import { ConfigurableVideo } from "../LessonActivities";
import {
  budgetState,
  formsIn,
  int,
  orderScore,
  record,
  sameSet,
  strings,
  surpriseFor,
  text,
  wordsUsed,
} from "./logic";
import type { Block, Surprise } from "./types";
import { useBlock, useStudio } from "./Studio";
import StoryQuiz from "./StoryQuiz";
import EpisodeStep from "./EpisodeStep";
import { acceptsWord } from "../practice";
import { AvatarBlock, Bluff, Broadcast, Desk, Feed } from "./signature";

type B<K extends Block["kind"]> = Extract<Block, { kind: K }>;

export function BlockView({ block, page }: { block: Block; page?: number }) {
  switch (block.kind) {
    case "branch":
      return <Branch b={block} />;
    case "roles":
      return <Roles b={block} />;
    case "check":
      return <CheckBlock b={block} page={page} />;
    case "budget":
      return <Budget b={block} />;
    case "evidence":
      return <Evidence b={block} />;
    case "sort":
      return <Sort b={block} page={page} />;
    case "negotiate":
      return <Negotiate b={block} />;
    case "make":
      return <Make b={block} page={page} />;
    case "reveal":
      return <Reveal b={block} />;
    case "order":
      return <Order b={block} />;
    case "surprise":
      return <SurpriseBlock b={block} />;
    case "clock":
      return <ClockBlock b={block} />;
    case "peer":
      return <Peer b={block} />;
    case "retrieval":
      return <Retrieval b={block} page={page} />;
    case "story-quiz":
      return <StoryQuiz block={block} />;
    case "lesson-step":
      return <EpisodeStep block={block} />;
    case "video":
      return <Video b={block} />;
    case "film":
      return (
        <ConfigurableVideo
          configKey={block.configKey}
          title="Teacher-selected scene"
          prompt={block.prompt}
          scene="School of Rock scene"
        />
      );
    case "bluff":
      return <Bluff b={block} />;
    case "desk":
      return <Desk b={block} />;
    case "broadcast":
      return <Broadcast b={block} />;
    case "feed":
      return <Feed b={block} />;
    case "avatar":
      return <AvatarBlock b={block} />;
  }
}

/* ───────── A choice with a consequence ───────── */
const pBranch = (r: unknown) => {
  const d = record(r);
  return {
    pick: typeof d.pick === "string" ? d.pick : "",
    tried: strings(d.tried),
  };
};
function Branch({ b }: { b: B<"branch"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pBranch);
  const picked = b.options.find((o) => o.id === s.pick);
  return (
    <section className="st-block st-branch">
      {b.fiction && <p className="st-fiction">{b.fiction}</p>}
      <p className="st-prompt">{b.prompt}</p>
      <div
        className={`st-options${b.options.some((o) => o.art) ? " has-art" : ""}`}
        role="group"
        aria-label="Choose one"
      >
        {b.options.map((o, i) => (
          <button
            key={o.id}
            aria-pressed={s.pick === o.id}
            className={
              s.tried.includes(o.id) && s.pick !== o.id ? "is-tried" : ""
            }
            disabled={!!s.pick && s.pick !== o.id}
            onClick={() => {
              set({
                pick: o.id,
                tried: s.tried.includes(o.id) ? s.tried : [...s.tried, o.id],
              });
              ctx.solve();
            }}
          >
            {o.art ? (
              <span className={`st-ad st-ad--${o.art.look}`}>
                <span className="st-ad-emoji" aria-hidden="true">
                  {o.art.emoji}
                </span>
                <b>{o.art.headline}</b>
                {o.art.lines.map((l) => (
                  <small key={l}>{l}</small>
                ))}
              </span>
            ) : (
              <b className="st-letter">{"ABCD"[i]}</b>
            )}
            <span>{o.label}</span>
          </button>
        ))}
      </div>
      {picked && (
        <div className={`st-outcome is-${picked.tone}`} role="status">
          <b>
            {picked.tone === "good"
              ? "It works… mostly."
              : picked.tone === "risky"
                ? "Uh-oh."
                : "It works, but…"}
          </b>
          <p>{picked.consequence}</p>
          {picked.words && (
            <p className="st-chips">
              {picked.words.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </p>
          )}
          <button className="st-quiet" onClick={() => set({ ...s, pick: "" })}>
            <RotateCcw size={14} /> Rewind and try another choice
          </button>
        </div>
      )}
      {s.tried.length > 1 && (
        <p className="st-small">
          You have tried {s.tried.length} of {b.options.length} choices. Which
          one would you defend?
        </p>
      )}
    </section>
  );
}

/* ───────── Private role cards (information gap) ───────── */
const pRoles = (r: unknown) => {
  const d = record(r);
  return {
    open: typeof d.open === "string" ? d.open : "",
    seen: strings(d.seen),
  };
};
function Roles({ b }: { b: B<"roles"> }) {
  const { mode, teacher } = useStudio();
  const [s, set] = useBlock(b.id, pRoles);
  const [all, setAll] = useState(false);
  return (
    <section className="st-block st-roles">
      <p className="st-prompt">{b.intro}</p>
      {mode === "class" && (
        <p className="st-small">
          Class mode: give each student a printed card from the{" "}
          <a href={location.hash.replace(/\/lesson.*$/, "/pack")}>
            printable pack
          </a>
          , or switch to <b>Pairs</b> to pass the device. Cards stay hidden
          here.
        </p>
      )}
      <div className="st-cards">
        {b.cards.map((c) => {
          const open = (mode === "pair" && s.open === c.id) || (teacher && all);
          return (
            <article
              key={c.id}
              className={`st-role${open ? " is-open" : ""}${s.seen.includes(c.id) ? " is-seen" : ""}`}
              aria-label={`${c.name} card`}
            >
              <header>
                <span aria-hidden="true">{c.icon}</span>
                <div>
                  <b>{c.name}</b>
                  <small>{c.job}</small>
                </div>
              </header>
              {open ? (
                <>
                  <ul>
                    {c.info.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  {mode === "pair" && (
                    <button onClick={() => set({ ...s, open: "" })}>
                      <EyeOff /> Hide my card
                    </button>
                  )}
                </>
              ) : mode === "pair" ? (
                <button
                  onClick={() =>
                    set({
                      open: c.id,
                      seen: s.seen.includes(c.id) ? s.seen : [...s.seen, c.id],
                    })
                  }
                >
                  <Eye size={15} /> Read privately
                </button>
              ) : (
                <p className="st-small">Face down</p>
              )}
            </article>
          );
        })}
      </div>
      {teacher && (
        <button
          className="st-quiet"
          aria-pressed={all}
          onClick={() => setAll(!all)}
        >
          {all ? "Hide all cards" : "Teacher: show all cards"}
        </button>
      )}
    </section>
  );
}
const EyeOff = () => <X size={14} />;

/* ───────── Questions that need combined information ───────── */
const pCheck = (r: unknown) => {
  const d = record(r);
  return {
    answers: Object.fromEntries(
      Object.entries(record(d.answers)).map(([k, v]) => [
        k,
        Array.isArray(v)
          ? (v.filter((x) => Number.isInteger(x)) as number[])
          : [],
      ]),
    ),
    checked: strings(d.checked),
    revealed: strings(d.revealed),
  };
};
function CheckBlock({ b, page }: { b: B<"check">; page?: number }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pCheck);
  const ok = (id: string) =>
    sameSet(s.answers[id] ?? [], b.questions.find((q) => q.id === id)!.answer);
  useEffect(() => {
    if (b.questions.every((q) => s.checked.includes(q.id) && ok(q.id)))
      ctx.solve();
  });
  return (
    <section className="st-block st-check">
      <p className="st-prompt">{b.intro}</p>
      <ol>
        {b.questions
          .filter((_, i) => page === undefined || i === page)
          .map((q) => {
            const multi = q.answer.length > 1,
              mine = s.answers[q.id] ?? [];
            const toggle = (k: number) =>
              set({
                ...s,
                checked: s.checked.filter((x) => x !== q.id),
                answers: {
                  ...s.answers,
                  [q.id]: multi
                    ? mine.includes(k)
                      ? mine.filter((x) => x !== k)
                      : [...mine, k]
                    : [k],
                },
              });
            return (
              <li key={q.id}>
                <fieldset>
                  <legend>
                    {q.q}
                    {multi && <small> Choose all that are true.</small>}
                  </legend>
                  <div className="st-opts">
                    {q.options.map((o, k) => (
                      <label
                        key={k}
                        className={mine.includes(k) ? "is-on" : ""}
                      >
                        <input
                          type={multi ? "checkbox" : "radio"}
                          name={`${b.id}-${q.id}`}
                          checked={mine.includes(k)}
                          onChange={() => toggle(k)}
                        />
                        {o}
                      </label>
                    ))}
                  </div>
                  <div className="st-row">
                    <button
                      disabled={!mine.length}
                      onClick={() =>
                        set({
                          ...s,
                          checked: [
                            ...s.checked.filter((x) => x !== q.id),
                            q.id,
                          ],
                        })
                      }
                    >
                      <Check size={15} /> Check
                    </button>
                    {s.checked.includes(q.id) && (
                      <span
                        role="status"
                        className={ok(q.id) ? "st-ok" : "st-no"}
                      >
                        {ok(q.id)
                          ? "✓ Yes — your cards agree."
                          : "Not yet. Compare your cards again."}
                      </span>
                    )}
                    <button
                      className="st-quiet"
                      aria-expanded={s.revealed.includes(q.id)}
                      onClick={() =>
                        set({
                          ...s,
                          revealed: s.revealed.includes(q.id)
                            ? s.revealed.filter((x) => x !== q.id)
                            : [...s.revealed, q.id],
                        })
                      }
                    >
                      {s.revealed.includes(q.id)
                        ? "Hide answer"
                        : "Reveal answer"}
                    </button>
                  </div>
                  {s.revealed.includes(q.id) && (
                    <p className="st-why">
                      <b>{q.answer.map((k) => q.options[k]).join(" + ")}</b> —{" "}
                      {q.why} <small>Needs: {q.needs.join(" + ")}</small>
                    </p>
                  )}
                </fieldset>
              </li>
            );
          })}
      </ol>
    </section>
  );
}

/* ───────── Limited budget with trade-offs (and an optional twist) ───────── */
const pBudget = (r: unknown) => {
  const d = record(r);
  return {
    picked: strings(d.picked),
    stretch: d.stretch === true,
    twist: d.twist === true,
    before: strings(d.before),
    why: text(d.why),
    said: d.said === true,
  };
};
function Budget({ b }: { b: B<"budget"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pBudget);
  const st = budgetState(b, s.picked, s.stretch);
  const [keyOpen, setKeyOpen] = useState(false);
  useEffect(() => {
    if (st.full && !st.over) ctx.solve();
  });
  const changed = s.twist
    ? {
        added: s.picked.filter((x) => !s.before.includes(x)),
        removed: s.before.filter((x) => !s.picked.includes(x)),
      }
    : null;
  const name = (id: string) => b.items.find((i) => i.id === id)?.label ?? id;
  return (
    <section className="st-block st-budget">
      <p className="st-prompt">{b.intro}</p>
      <div className="st-meter" role="status" aria-live="polite">
        <div className="st-meter-bar">
          <span
            style={{ width: `${Math.min(100, (st.used / st.budget) * 100)}%` }}
            className={st.over ? "is-over" : ""}
          />
        </div>
        <b>
          {st.used} / {st.budget} {b.unit}
        </b>
        <span>
          {st.picked.length} / {b.picks} chosen
        </span>
        {st.over && <em>Over budget: remove something.</em>}
      </div>
      {st.warnings.map((w) => (
        <p key={w} className="st-warn" role="alert">
          ⚠️ {w}
        </p>
      ))}
      <div className="st-items">
        {b.items.map((item) => {
          const on = st.picked.includes(item.id),
            why = st.reason(item),
            cost = st.cost(item);
          return (
            <button
              key={item.id}
              aria-pressed={on}
              aria-disabled={!on && !!why}
              className={!on && why ? "is-blocked" : ""}
              onClick={() => {
                if (on)
                  set({ ...s, picked: s.picked.filter((x) => x !== item.id) });
                else if (!why) set({ ...s, picked: [...st.picked, item.id] });
              }}
            >
              <span className="st-cost">
                {cost !== item.cost && <s>{item.cost}</s>}
                {cost}
                <small>{b.unit}</small>
              </span>
              <b>{item.label}</b>
              <small>{item.note}</small>
              {s.twist && b.twist?.changes[item.id] && (
                <em className="st-twist-note">{b.twist.changes[item.id]}</em>
              )}
              <span className="st-tags">
                {item.tags.map((t) => (
                  <i key={t}>{t}</i>
                ))}
              </span>
              {!on && why && <span className="st-reason">{why}</span>}
            </button>
          );
        })}
      </div>
      <div className="st-trade">
        <p>
          <b>You gain:</b> {st.gained.join(", ") || "—"}
        </p>
        <p>
          <b>You give up:</b> {st.sacrificed.join(", ") || "—"}
        </p>
      </div>
      {b.twist &&
        (s.twist ? (
          <div className="st-twist" role="status">
            <b>⚡ {b.twist.title}</b>
            <p>{b.twist.text}</p>
            {changed && (
              <p className="st-small">
                Since the update you added{" "}
                {changed.added.map(name).join(", ") || "nothing"} and removed{" "}
                {changed.removed.map(name).join(", ") || "nothing"}.
              </p>
            )}
          </div>
        ) : (
          <button
            className="st-quiet"
            disabled={!st.picked.length}
            onClick={() => set({ ...s, twist: true, before: st.picked })}
          >
            ⚡ Reveal the update
          </button>
        ))}
      {b.stretch && (
        <label className="st-toggle">
          <input
            type="checkbox"
            checked={s.stretch}
            onChange={() => set({ ...s, stretch: !s.stretch })}
          />{" "}
          Harder: {b.stretch.text}
        </label>
      )}
      <label className="st-say">
        Justify your trade-off (say it, then write it if you like)
        <textarea
          rows={2}
          value={s.why}
          placeholder="We chose… because… We gave up… so…"
          onChange={(e) => set({ ...s, why: e.target.value })}
        />
      </label>
      <div className="st-row">
        <button
          className="st-quiet"
          aria-pressed={s.said}
          onClick={() => set({ ...s, said: !s.said })}
        >
          {s.said ? "✓ We said it aloud" : "We said it aloud"}
        </button>
        <button
          className="st-quiet"
          aria-expanded={keyOpen}
          onClick={() => setKeyOpen(!keyOpen)}
        >
          {keyOpen ? "Hide" : "Show"} two defensible plans
        </button>
      </div>
      {keyOpen && (
        <ul className="st-why">
          {b.strategies.map((x) => (
            <li key={x.name}>
              <b>{x.name}:</b> {x.items.map(name).join(" + ")}. {x.why}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ───────── Evidence one card at a time; judgements can change ───────── */
const pEvidence = (r: unknown) => {
  const d = record(r);
  return {
    shown: int(d.shown, 0, 20, 0),
    votes: Array.isArray(d.votes)
      ? d.votes.map((v) => (Number.isInteger(v) ? (v as number) : -1))
      : [],
  };
};
function Evidence({ b }: { b: B<"evidence"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pEvidence);
  const vote = s.votes[s.shown] ?? -1;
  const changes = s.votes
    .slice(0, s.shown + 1)
    .filter(
      (v, i, a) => i > 0 && v >= 0 && a[i - 1] >= 0 && v !== a[i - 1],
    ).length;
  useEffect(() => {
    if (s.shown === b.cards.length && vote >= 0) ctx.solve();
  });
  return (
    <section className="st-block st-evidence">
      <p className="st-fiction">{b.fiction}</p>
      <p className="st-prompt">{b.claim}</p>
      <div className="st-evcards">
        {b.cards.slice(0, s.shown).map((c, i) => (
          <article key={c.id} className="st-evcard">
            <small>Evidence {i + 1}</small>
            <p>{c.text}</p>
          </article>
        ))}
        {s.shown < b.cards.length && (
          <div className="st-evcard is-back" aria-hidden="true">
            ?
          </div>
        )}
      </div>
      <div
        className="st-verdict"
        role="group"
        aria-label={`Your judgement after ${s.shown} piece${s.shown === 1 ? "" : "s"} of evidence`}
      >
        {b.verdicts.map((v, i) => (
          <button
            key={v}
            aria-pressed={vote === i}
            onClick={() => {
              const votes = [...s.votes];
              votes[s.shown] = i;
              set({ ...s, votes });
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="st-row">
        <button
          className="st-next"
          disabled={vote < 0 || s.shown >= b.cards.length}
          onClick={() => set({ ...s, shown: s.shown + 1 })}
        >
          Reveal evidence {Math.min(s.shown + 1, b.cards.length)} of{" "}
          {b.cards.length}
        </button>
        {vote < 0 && s.shown < b.cards.length && (
          <span className="st-small">Decide first, then reveal.</span>
        )}
      </div>
      <ol className="st-timeline" aria-label="How your judgement changed">
        {s.votes.slice(0, s.shown + 1).map((v, i) => (
          <li key={i} className={v >= 0 ? `v${v}` : ""}>
            <small>{i === 0 ? "Start" : `After ${i}`}</small>
            {v >= 0 ? b.verdicts[v] : "—"}
          </li>
        ))}
      </ol>
      {s.shown === b.cards.length && vote >= 0 && (
        <p className="st-outcome is-mixed" role="status">
          You changed your mind {changes} time{changes === 1 ? "" : "s"}. Which
          piece of evidence mattered most, and why?
        </p>
      )}
      {ctx.teacher && (
        <ul className="st-why">
          {b.cards.map((c, i) => (
            <li key={c.id}>
              <b>Evidence {i + 1}:</b> {c.points}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ───────── Sort statements into bins ───────── */
const pSort = (r: unknown) => {
  const d = record(r);
  return {
    place: Object.fromEntries(
      Object.entries(record(d.place)).filter(([, v]) => Number.isInteger(v)),
    ) as Record<string, number>,
    checked: d.checked === true,
    revealed: d.revealed === true,
  };
};
function Sort({ b, page }: { b: B<"sort">; page?: number }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pSort);
  const right = b.items.filter((it, i) => s.place[i] === it.bin).length;
  useEffect(() => {
    if (s.checked && right === b.items.length) ctx.solve();
  });
  return (
    <section className="st-block st-sort">
      <p className="st-prompt">{b.intro}</p>
      <ul>
        {b.items.map((it, i) =>
          page !== undefined && (i < page * 3 || i >= page * 3 + 3) ? null : (
            <li
              key={i}
              className={
                s.checked && s.place[i] !== undefined
                  ? s.place[i] === it.bin
                    ? "is-right"
                    : "is-wrong"
                  : ""
              }
            >
              <span>“{it.text}”</span>
              <span
                className="st-bins"
                role="group"
                aria-label={`Sort: ${it.text}`}
              >
                {b.bins.map((bin, k) => (
                  <button
                    key={bin}
                    aria-pressed={s.place[i] === k}
                    onClick={() =>
                      set({
                        ...s,
                        checked: false,
                        place: { ...s.place, [i]: k },
                      })
                    }
                  >
                    {bin}
                  </button>
                ))}
              </span>
              {s.revealed && (
                <small className="st-why">
                  {b.bins[it.bin]} — {it.why}
                </small>
              )}
            </li>
          ),
        )}
      </ul>
      <div className="st-row">
        <button
          disabled={!Object.keys(s.place).length}
          onClick={() => set({ ...s, checked: true })}
        >
          <Check size={15} /> Check
        </button>
        {s.checked && (
          <span role="status">
            {right} / {b.items.length} sorted to the expected group.
          </span>
        )}
        <button
          className="st-quiet"
          aria-expanded={s.revealed}
          onClick={() => set({ ...s, revealed: !s.revealed })}
        >
          {s.revealed ? "Hide reasons" : "Reveal reasons"}
        </button>
      </div>
    </section>
  );
}

/* ───────── Negotiation: choose a response, then role-play with target language ───────── */
const pNeg = (r: unknown) => {
  const d = record(r);
  return {
    at: typeof d.at === "string" ? d.at : "",
    pick: Object.fromEntries(
      Object.entries(record(d.pick)).filter(([, v]) => Number.isInteger(v)),
    ) as Record<string, number>,
    used: Object.fromEntries(
      Object.entries(record(d.used)).map(([k, v]) => [k, strings(v)]),
    ),
    deal: Object.fromEntries(
      Object.entries(record(d.deal)).map(([k, v]) => [k, text(v)]),
    ),
    fb: Object.fromEntries(
      Object.entries(record(d.fb)).map(([k, v]) => [k, strings(v)]),
    ),
  };
};
function Negotiate({ b }: { b: B<"negotiate"> }) {
  const ctx = useStudio(),
    { teacher } = ctx;
  const [s, set] = useBlock(b.id, pNeg);
  // Complete = an opening line chosen AND at least two target expressions used in that negotiation.
  useEffect(() => {
    if (
      b.scenarios.some(
        (x) => s.pick[x.id] !== undefined && (s.used[x.id]?.length ?? 0) >= 2,
      )
    )
      ctx.solve();
  });
  const sc = b.scenarios.find((x) => x.id === s.at) ?? b.scenarios[0];
  const pick = s.pick[sc.id],
    used = s.used[sc.id] ?? [],
    fb = s.fb[sc.id] ?? [];
  return (
    <section className="st-block st-negotiate">
      <div className="st-tabs" role="tablist">
        {b.scenarios.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === sc.id}
            onClick={() => set({ ...s, at: x.id })}
          >
            {x.title}
            {s.used[x.id]?.length ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p className="st-prompt">{sc.situation}</p>
      <p className="st-small">
        <b>Role-play:</b> {sc.roles[0]} vs {sc.roles[1]}. Choose the opening
        line first.
      </p>
      <div className="st-options">
        {sc.responses.map((r, i) => (
          <button
            key={i}
            aria-pressed={pick === i}
            onClick={() => set({ ...s, pick: { ...s.pick, [sc.id]: i } })}
          >
            <span>{r.text}</span>
          </button>
        ))}
      </div>
      {pick !== undefined && (
        <p
          className={`st-outcome ${sc.responses[pick].clear ? "is-good" : "is-risky"}`}
          role="status"
        >
          {sc.responses[pick].feedback}
        </p>
      )}
      <p className="st-small">
        <b>Now negotiate for one minute.</b> Tick each expression you really
        used:
      </p>
      <div className="st-phrases">
        {b.phrases.map((p) => (
          <label key={p} className={used.includes(p) ? "is-on" : ""}>
            <input
              type="checkbox"
              checked={used.includes(p)}
              onChange={() =>
                set({
                  ...s,
                  used: {
                    ...s.used,
                    [sc.id]: used.includes(p)
                      ? used.filter((x) => x !== p)
                      : [...used, p],
                  },
                })
              }
            />
            {p}
          </label>
        ))}
      </div>
      <label className="st-say">
        Our deal (optional to write)
        <input
          value={s.deal[sc.id] ?? ""}
          placeholder="We agreed that…"
          onChange={(e) =>
            set({ ...s, deal: { ...s.deal, [sc.id]: e.target.value } })
          }
        />
      </label>
      {teacher && (
        <div
          className="st-row st-teach"
          role="group"
          aria-label="Teacher feedback"
        >
          {[
            "Clear and polite",
            "Used 2+ expressions",
            "Reached a fair deal",
          ].map((f) => (
            <button
              key={f}
              aria-pressed={fb.includes(f)}
              onClick={() =>
                set({
                  ...s,
                  fb: {
                    ...s.fb,
                    [sc.id]: fb.includes(f)
                      ? fb.filter((x) => x !== f)
                      : [...fb, f],
                  },
                })
              }
            >
              {fb.includes(f) ? "✓ " : ""}
              {f}
            </button>
          ))}
        </div>
      )}
      {!teacher && fb.length > 0 && (
        <p className="st-ok">Teacher feedback: {fb.join(" · ")}</p>
      )}
    </section>
  );
}

/* ───────── Make something: fields + a live output ───────── */
const pMake = (r: unknown) => {
  const d = record(r);
  return {
    values: Object.fromEntries(
      Object.entries(record(d.values)).map(([k, v]) => [k, text(v)]),
    ),
    done: strings(d.done),
    group: int(d.group, 1, 12, 1),
    open: d.open === true,
    response: text(d.response),
  };
};
function Make({ b, page }: { b: B<"make">; page?: number }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pMake);
  const v = (id: string) => s.values[id] ?? "";
  const all = Object.values(s.values).join(" ");
  const used = b.vocab ? wordsUsed(all, b.vocab) : [];
  const from = b.from ? ctx.block(b.from) : undefined;
  const fromPicks =
    from?.kind === "budget"
      ? budgetState(from, strings(record(ctx.get(from.id)).picked)).picked.map(
          (id) => from.items.find((i) => i.id === id)!.label,
        )
      : [];
  const card: Surprise | undefined =
    b.surprises && s.open ? surpriseFor(b.surprises, s.group) : undefined;
  // Complete = every checklist point ticked by the group (the content itself is judged by people, not the app).
  useEffect(() => {
    if (b.checklist.length && b.checklist.every((c) => s.done.includes(c)))
      ctx.solve();
  });
  return (
    <section className="st-block st-make">
      <p className="st-prompt">{b.intro}</p>
      <div className={b.preview ? "st-make-grid" : "st-make-solo"}>
        <div className="st-fields">
          {b.fields
            .filter(
              (_, i) =>
                page === undefined || (i >= page * 3 && i < page * 3 + 3),
            )
            .map((f) => (
              <label key={f.id}>
                {f.label}
                {f.options ? (
                  <select
                    aria-label={f.label}
                    value={v(f.id)}
                    onChange={(e) =>
                      set({
                        ...s,
                        values: { ...s.values, [f.id]: e.target.value },
                      })
                    }
                  >
                    <option value="">Choose…</option>
                    {f.options.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (f.lines ?? 1) > 1 ? (
                  <textarea
                    aria-label={f.label}
                    rows={f.lines}
                    value={v(f.id)}
                    placeholder={f.hint}
                    onChange={(e) =>
                      set({
                        ...s,
                        values: { ...s.values, [f.id]: e.target.value },
                      })
                    }
                  />
                ) : (
                  <input
                    aria-label={f.label}
                    value={v(f.id)}
                    placeholder={f.hint}
                    onChange={(e) =>
                      set({
                        ...s,
                        values: { ...s.values, [f.id]: e.target.value },
                      })
                    }
                  />
                )}
              </label>
            ))}
        </div>
        {b.preview && <Preview kind={b.preview} v={v} picks={fromPicks} />}
      </div>
      {b.vocab && (
        <p className="st-chips" aria-label="Lesson words you used">
          {b.vocab.map((w) => (
            <span key={w} className={used.includes(w) ? "is-on" : ""}>
              {used.includes(w) ? "✓ " : ""}
              {w}
            </span>
          ))}
          <small>
            {used.length} lesson word{used.length === 1 ? "" : "s"} used
          </small>
        </p>
      )}
      <div className="st-phrases">
        {b.checklist.map((c) => (
          <label key={c} className={s.done.includes(c) ? "is-on" : ""}>
            <input
              type="checkbox"
              checked={s.done.includes(c)}
              onChange={() =>
                set({
                  ...s,
                  done: s.done.includes(c)
                    ? s.done.filter((x) => x !== c)
                    : [...s.done, c],
                })
              }
            />
            {c}
          </label>
        ))}
      </div>
      {b.clock && <Clock options={b.clock} id={`${b.id}-clock`} />}
      {b.surprises && (
        <div className="st-surprise-test">
          <Stepper
            label="Testing group number"
            value={s.group}
            min={1}
            max={12}
            onChange={(group) => set({ ...s, group, open: false })}
          />
          {!card ? (
            <button
              className="st-next"
              onClick={() => set({ ...s, open: true })}
            >
              <Shuffle size={15} /> Another group tests it: reveal a surprise
            </button>
          ) : (
            <div className="st-twist" role="status">
              <b>⚡ {card.title}</b>
              <p>{card.text}</p>
              <p className="st-small">{card.task}</p>
              <label className="st-say">
                Your response
                <textarea
                  rows={2}
                  value={s.response}
                  onChange={(e) => set({ ...s, response: e.target.value })}
                  placeholder="We would keep / change our rule because…"
                />
              </label>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
function Preview({
  kind,
  v,
  picks,
}: {
  kind: NonNullable<B<"make">["preview"]>;
  v: (id: string) => string;
  picks: string[];
}) {
  if (kind === "gig-poster")
    return (
      <figure className="st-poster" aria-label="Gig poster preview">
        <small>Tonight · Spring Showcase · 7 pm</small>
        <b>{v("band") || "Your band name"}</b>
        <em>{v("tagline") || "Your tagline"}</em>
        <ol>
          {(picks.length ? picks : ["Choose your set list in activity C"]).map(
            (p) => (
              <li key={p}>{p}</li>
            ),
          )}
        </ol>
        <p>
          {v(
            v("format") === "Spoken concert introduction" ? "intro" : "chorus",
          ) || "Your chorus or concert introduction appears here."}
        </p>
        <i className="st-pick" aria-hidden="true" />
      </figure>
    );
  if (kind === "campaign")
    return (
      <figure
        className={`st-campaign st-campaign--${(v("look") || "Bold").split(" ")[0].toLowerCase()}`}
        aria-label="Campaign card preview"
      >
        <small>
          {v("brand") || "Brand"} · for {v("audience") || "your audience"}
        </small>
        <b>{v("headline") || "Your headline"}</b>
        <p>{v("message") || "One line about who this is for."}</p>
        <em>
          Our rule: {v("rule") || "choose an editing or representation rule"}
        </em>
        <span aria-hidden="true">
          {v("look")?.includes("Calm")
            ? "🌿"
            : v("look")?.includes("Playful")
              ? "🎈"
              : "⚡"}
        </span>
      </figure>
    );
  return (
    <figure className="st-speechcard" aria-label="Speech cue card">
      <b>{v("claim") || "My claim / pitch"}</b>
      <ol>
        <li>
          <small>Culture</small>
          {v("culture") || "…"}
        </li>
        <li>
          <small>Everyday</small>
          {v("everyday") || "…"}
        </li>
        <li>
          <small>Counter</small>
          {v("counter") || "…"}
        </li>
        <li>
          <small>Close</small>
          {v("question") || "…?"}
        </li>
      </ol>
    </figure>
  );
}

/* ───────── Small shared controls ───────── */
export function Stepper({
  label,
  value,
  min,
  max,
  onChange,
  unit = "",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  unit?: string;
}) {
  return (
    <span className="st-stepper" role="group" aria-label={label}>
      <small>{label}</small>
      <button
        aria-label={`Lower ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={14} />
      </button>
      <output aria-live="polite">
        {value}
        {unit}
      </output>
      <button
        aria-label={`Raise ${label}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={14} />
      </button>
    </span>
  );
}

/** Rehearsal clock: chosen length or untimed, visible pause and reset. Not stored: a reload stops it. */
export function Clock({ options, id }: { options: number[]; id: string }) {
  const [len, setLen] = useState(options[0] ?? 0),
    [left, setLeft] = useState(options[0] ?? 0),
    [run, setRun] = useState(false),
    [up, setUp] = useState(0);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!run) return;
    t.current = window.setInterval(() => {
      if (len) setLeft((x) => (x <= 1 ? (setRun(false), 0) : x - 1));
      else setUp((x) => x + 1);
    }, 1000);
    return () => window.clearInterval(t.current);
  }, [run, len]);
  const shown = len ? left : up;
  return (
    <div className="st-clock" id={id}>
      <span role="group" aria-label="Rehearsal length">
        {options.map((o) => (
          <button
            key={o}
            aria-pressed={len === o}
            onClick={() => {
              setLen(o);
              setLeft(o);
              setRun(false);
            }}
          >
            {o}s
          </button>
        ))}
        <button
          aria-pressed={len === 0}
          onClick={() => {
            setLen(0);
            setUp(0);
            setRun(false);
          }}
        >
          Untimed
        </button>
      </span>
      <output
        className={len && left <= 10 && left > 0 ? "is-low" : ""}
        aria-label="Time"
      >
        {Math.floor(shown / 60)}:{String(shown % 60).padStart(2, "0")}
      </output>
      <button onClick={() => setRun(!run)}>
        {run ? (
          <>
            <Pause size={15} /> Pause
          </>
        ) : (
          <>
            <Play size={15} /> {shown === (len || 0) ? "Start" : "Resume"}
          </>
        )}
      </button>
      <button
        className="st-quiet"
        onClick={() => {
          setRun(false);
          setLeft(len);
          setUp(0);
        }}
      >
        <RotateCcw size={14} /> Reset
      </button>
      {len > 0 && left === 0 && (
        <span role="status">Time! Finish your sentence.</span>
      )}
    </div>
  );
}

const pOpen = (r: unknown) => ({ open: record(r).open === true });
function Reveal({ b }: { b: B<"reveal"> }) {
  const [s, set] = useBlock(b.id, pOpen);
  return (
    <section className="st-block st-reveal">
      {s.open ? (
        <div className="st-twist" role="status">
          <b>{b.title}</b>
          <p>{b.text}</p>
          {b.then && <p className="st-small">{b.then}</p>}
          <button className="st-quiet" onClick={() => set({ open: false })}>
            Hide
          </button>
        </div>
      ) : (
        <button className="st-next" onClick={() => set({ open: true })}>
          {b.label}
        </button>
      )}
    </section>
  );
}

const pOrder = (r: unknown) => {
  const d = record(r);
  return {
    seq: strings(d.seq),
    checked: d.checked === true,
    revealed: d.revealed === true,
  };
};
function Order({ b }: { b: B<"order"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pOrder);
  const seq = s.seq.filter((id) => b.strips.some((x) => x.id === id));
  const strip = (id: string) => b.strips.find((x) => x.id === id)!;
  const score = orderScore(seq, b.answer);
  useEffect(() => {
    if (s.checked && score === b.answer.length) ctx.solve();
  });
  const move = (i: number, d: number) => {
    const n = [...seq];
    [n[i], n[i + d]] = [n[i + d], n[i]];
    set({ ...s, seq: n, checked: false });
  };
  return (
    <section className="st-block st-order">
      <p className="st-prompt">{b.intro}</p>
      <div className="st-order-grid">
        <div>
          <small>Lines from each card · tap to add</small>
          {b.strips
            .filter((x) => !seq.includes(x.id))
            .map((x) => (
              <button
                key={x.id}
                className="st-strip"
                onClick={() =>
                  set({ ...s, seq: [...seq, x.id], checked: false })
                }
              >
                <i>{x.from}</i>
                {x.text}
              </button>
            ))}
        </div>
        <ol aria-label="Our report">
          {seq.map((id, i) => (
            <li
              key={id}
              className={
                s.checked ? (b.answer[i] === id ? "is-right" : "is-wrong") : ""
              }
            >
              <span>
                <i>{strip(id).from}</i>
                {strip(id).text}
              </span>
              <span className="st-mini">
                <button
                  aria-label="Move up"
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                >
                  ↑
                </button>
                <button
                  aria-label="Move down"
                  disabled={i === seq.length - 1}
                  onClick={() => move(i, 1)}
                >
                  ↓
                </button>
                <button
                  aria-label="Remove"
                  onClick={() =>
                    set({
                      ...s,
                      seq: seq.filter((x) => x !== id),
                      checked: false,
                    })
                  }
                >
                  ×
                </button>
              </span>
            </li>
          ))}
          {!seq.length && <li className="st-small">Your report is empty.</li>}
        </ol>
      </div>
      <div className="st-row">
        <button
          disabled={seq.length < b.answer.length}
          onClick={() => set({ ...s, checked: true })}
        >
          <Check size={15} /> Check the order
        </button>
        {s.checked && (
          <span role="status">
            {score} / {b.answer.length} lines in a logical place.
          </span>
        )}
        <button
          className="st-quiet"
          aria-expanded={s.revealed}
          onClick={() => set({ ...s, revealed: !s.revealed })}
        >
          {s.revealed ? "Hide" : "Reveal"} one logical order
        </button>
      </div>
      {s.revealed && (
        <p className="st-why">
          {b.answer.map((id) => strip(id).text).join(" → ")}
          <br />
          <small>{b.why}</small>
        </p>
      )}
    </section>
  );
}

const pSurprise = (r: unknown) => {
  const d = record(r);
  const l = strings(d.lines);
  return {
    group: int(d.group, 1, 12, 1),
    open: d.open === true,
    lines: [l[0] ?? "", l[1] ?? "", l[2] ?? ""],
    said: d.said === true,
    advice: d.advice === true,
  };
};
export const surpriseState = pSurprise;
function SurpriseBlock({ b }: { b: B<"surprise"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pSurprise);
  const card = surpriseFor(b.cards, s.group);
  const f = formsIn(s.lines.join(" "));
  useEffect(() => {
    if (s.open && (s.said || (f.advice && s.lines.filter(Boolean).length >= 3)))
      ctx.solve();
  });
  return (
    <section className="st-block st-surprise">
      <p className="st-prompt">{b.intro}</p>
      <div className="st-row">
        <Stepper
          label="Group number"
          value={s.group}
          min={1}
          max={12}
          onChange={(group) => set({ ...s, group, open: false })}
        />
        {!s.open && (
          <button
            className="st-next st-breaking-btn"
            onClick={() => set({ ...s, open: true })}
          >
            🔴 Reveal breaking weather
          </button>
        )}
      </div>
      {s.open && (
        <div className="st-breaking" role="alert">
          <small>BREAKING · classroom scenario</small>
          <b>{card.title}</b>
          <p>{card.text}</p>
          <p className="st-small">{card.task}</p>
        </div>
      )}
      {s.open && (
        <>
          {[
            "Updated sentence 1 (what is happening now?)",
            "Updated sentence 2 (what may happen next?)",
            "Recommendation (what should people do?)",
          ].map((l, i) => (
            <label key={l} className="st-say">
              {l}
              <input
                value={s.lines[i]}
                onChange={(e) =>
                  set({
                    ...s,
                    lines: s.lines.map((x, k) =>
                      k === i ? e.target.value : x,
                    ),
                  })
                }
              />
            </label>
          ))}
          <p className="st-chips" aria-label="Language check">
            <span className={f.continuous ? "is-on" : ""}>
              {f.continuous ? "✓" : "○"} action now (is/are + -ing)
            </span>
            <span className={f.possibility ? "is-on" : ""}>
              {f.possibility ? "✓" : "○"} possibility (may / might / likely)
            </span>
            <span className={f.advice ? "is-on" : ""}>
              {f.advice ? "✓" : "○"} advice (should / avoid / stay)
            </span>
            {f.certainty && (
              <span className="is-warn">
                ⚠ “definitely”? Forecasts are not certain.
              </span>
            )}
          </p>
          <div className="st-row">
            <button
              className="st-quiet"
              aria-pressed={s.said}
              onClick={() => set({ ...s, said: !s.said })}
            >
              {s.said
                ? "✓ We said our update aloud"
                : "We said our update aloud"}
            </button>
            {card.advice && (
              <button
                className="st-quiet"
                aria-expanded={s.advice}
                onClick={() => set({ ...s, advice: !s.advice })}
              >
                {s.advice ? "Hide" : "Check"} official-style advice
              </button>
            )}
          </div>
          {s.advice && card.advice && <p className="st-why">{card.advice}</p>}
        </>
      )}
    </section>
  );
}

const pClock = (r: unknown) => {
  const d = record(r);
  return {
    list: Array.isArray(d.list) ? strings(d.list) : null,
    done: strings(d.done),
    draft: text(d.draft),
  };
};
/** Editable success checklist (teacher can add/remove items) + rehearsal clock. */
function EditableChecklist({ id, initial }: { id: string; initial: string[] }) {
  const { teacher } = useStudio();
  const [s, set] = useBlock(id, pClock);
  const list = s.list ?? initial;
  return (
    <div className="st-checklist">
      <b>Success checklist</b>
      <ul>
        {list.map((c) => (
          <li key={c}>
            <label className={s.done.includes(c) ? "is-on" : ""}>
              <input
                type="checkbox"
                checked={s.done.includes(c)}
                onChange={() =>
                  set({
                    ...s,
                    list,
                    done: s.done.includes(c)
                      ? s.done.filter((x) => x !== c)
                      : [...s.done, c],
                  })
                }
              />
              {c}
            </label>
            {teacher && (
              <button
                className="st-quiet"
                aria-label={`Remove ${c}`}
                onClick={() =>
                  set({
                    ...s,
                    list: list.filter((x) => x !== c),
                    done: s.done.filter((x) => x !== c),
                  })
                }
              >
                <X size={13} />
              </button>
            )}
          </li>
        ))}
      </ul>
      {teacher && (
        <form
          className="st-row"
          onSubmit={(e) => {
            e.preventDefault();
            const t = s.draft.trim();
            if (t && !list.includes(t))
              set({ ...s, list: [...list, t], draft: "" });
          }}
        >
          <input
            aria-label="New checklist item"
            value={s.draft}
            onChange={(e) => set({ ...s, list, draft: e.target.value })}
            placeholder="Add a success point"
          />
          <button type="submit">
            <Plus size={14} /> Add
          </button>
          <button
            type="button"
            className="st-quiet"
            onClick={() => set({ list: null, done: [], draft: "" })}
          >
            Restore default
          </button>
        </form>
      )}
    </div>
  );
}
function ClockBlock({ b }: { b: B<"clock"> }) {
  return (
    <section className="st-block st-clockblock">
      <p className="st-prompt">{b.intro}</p>
      <Clock options={b.options} id={`${b.id}-clock`} />
      <EditableChecklist id={`${b.id}-list`} initial={b.checklist} />
    </section>
  );
}

const pPeer = (r: unknown) => {
  const d = record(r);
  return {
    fact: text(d.fact),
    tense: text(d.tense),
    form: text(d.form),
    question: text(d.question),
  };
};
function Peer({ b }: { b: B<"peer"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pPeer);
  useEffect(() => {
    if (s.fact.trim() && s.tense.trim() && s.question.trim()) ctx.solve();
  });
  const f = formsIn(s.tense);
  const formOk =
    s.form && s.tense
      ? s.form === "Present Continuous"
        ? f.continuous
        : !f.continuous
      : null;
  return (
    <section className="st-block st-peer">
      <p className="st-prompt">{b.intro}</p>
      <div className="st-listen">
        <label>
          1 · One factual detail you heard
          <input
            value={s.fact}
            onChange={(e) => set({ ...s, fact: e.target.value })}
            placeholder="In … it is … °C"
          />
        </label>
        <label>
          2 · A tense example you heard
          <input
            value={s.tense}
            onChange={(e) => set({ ...s, tense: e.target.value })}
            placeholder="“The wind is blowing…”"
          />
        </label>
        <label>
          Which form is it?
          <select
            value={s.form}
            onChange={(e) => set({ ...s, form: e.target.value })}
          >
            <option value="">Choose…</option>
            <option>Present Continuous</option>
            <option>Present Simple</option>
          </select>
        </label>
        {formOk !== null && (
          <p role="status" className={formOk ? "st-ok" : "st-no"}>
            {formOk
              ? "✓ That form matches the sentence."
              : s.form === "Present Continuous"
                ? "Look for is/are + -ing."
                : "This has is/are + -ing: that's the Present Continuous."}
          </p>
        )}
        <label>
          3 · Your forecast question for the team
          <input
            value={s.question}
            onChange={(e) => set({ ...s, question: e.target.value })}
            placeholder="Will it…? Is it likely to…?"
          />
        </label>
      </div>
      <EditableChecklist id={`${b.id}-list`} initial={b.checklist} />
    </section>
  );
}

const pRetrieval = (raw: unknown) => {
  const d = record(raw);
  return {
    answers: record(d.answers),
    checked: d.checked === true,
    revealed: d.revealed === true,
  };
};
function Retrieval({ b, page = 0 }: { b: B<"retrieval">; page?: number }) {
  const ctx = useStudio(),
    review = ctx.lesson.review;
  const [s, set] = useBlock(b.id, pRetrieval);
  if (!review) return null;
  const right = review.items.filter((q, i) =>
    acceptsWord(text(s.answers[i]), q.answers),
  ).length;
  const allDone = s.checked && right === review.items.length;
  return (
    <section className="st-block st-retrieval">
      <p>{review.instruction}</p>
      <p className="st-chips">
        <b>Word bank:</b> {review.bank.join(" · ")}
      </p>
      <ol start={page * 3 + 1}>
        {review.items.map((q, i) =>
          i < page * 3 || i >= page * 3 + 3 ? null : (
            <li key={i}>
              <label>
                {q.text.split("______")[0]}
                <input
                  aria-label={`Missing word ${i + 1}`}
                  value={text(s.answers[i])}
                  onChange={(e) =>
                    set({
                      ...s,
                      checked: false,
                      answers: { ...s.answers, [i]: e.target.value },
                    })
                  }
                />
                {q.text.split("______")[1]}
              </label>
              {s.revealed && <p className="st-why">{q.answers.join(" / ")}</p>}
            </li>
          ),
        )}
      </ol>
      <div className="st-row">
        <button
          onClick={() => {
            set({ ...s, checked: true });
            if (right === review.items.length) ctx.solve();
          }}
        >
          Check words
        </button>
        <button onClick={() => set({ ...s, revealed: !s.revealed })}>
          {s.revealed ? "Hide answers" : "Reveal answers"}
        </button>
      </div>
      {s.checked && (
        <p role="status">
          {right} / {review.items.length} words correct.{" "}
          {allDone
            ? "Review complete."
            : "You can return to any block and try again."}
        </p>
      )}
    </section>
  );
}

const pVideo = (r: unknown) => ({ at: int(record(r).at, 0, 20, 0) });
function Video({ b }: { b: B<"video"> }) {
  const [s, set] = useBlock(b.id, pVideo);
  const clip = b.clips[s.at] ?? b.clips[0];
  return (
    <section className="st-block st-video">
      <div className="st-tabs" role="tablist" aria-label="Excerpts">
        {b.clips.map((c, i) => (
          <button
            key={c.name}
            role="tab"
            aria-selected={i === s.at}
            onClick={() => set({ at: i })}
          >
            {c.name}
          </button>
        ))}
      </div>
      <iframe
        className="lx-video"
        src={`https://www.youtube-nocookie.com/embed/${clip.youtube}?start=${clip.start}&end=${clip.end}&rel=0`}
        title={`${clip.name} excerpt`}
        allow="encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
      <p className="st-small">
        {b.prompt}{" "}
        <a
          href={`https://www.youtube.com/watch?v=${clip.youtube}&t=${clip.start}`}
          target="_blank"
          rel="noreferrer"
        >
          Open on YouTube ↗
        </a>{" "}
        · Stop at {Math.floor(clip.end / 60)}:
        {String(clip.end % 60).padStart(2, "0")}.
      </p>
    </section>
  );
}
