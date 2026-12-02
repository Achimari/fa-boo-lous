import type { ReactNode } from "react";
import type { Lesson } from "../lesson";
import { PrintShell, Slide, answerText } from "../LessonViews";
import { StoryScene } from "./StoryQuiz";
import { GapExercise } from "../LessonActivities";
import { budgetState, cueLines, SKY_ICON } from "./logic";
import type { Activity, Block } from "./types";

const Lines = ({ n = 1, label }: { n?: number; label?: string }) => (
  <p className="sp-lines">
    {label && <b>{label} </b>}
    {Array.from({ length: n }, (_, i) => (
      <span key={i} />
    ))}
  </p>
);

/** Printable pack: cut-out role cards, student sheets for every activity and a teacher key. */
export default function StudioPrint({ lesson }: { lesson: Lesson }) {
  const studio = lesson.studio!;
  const roles = studio.activities.flatMap((a) =>
    a.blocks
      .filter((b): b is Extract<Block, { kind: "roles" }> => b.kind === "roles")
      .map((b) => ({ a, b })),
  );
  return (
    <PrintShell
      lesson={lesson}
      title={
        studio.activities.some((a) =>
          a.blocks.some((b) => b.kind === "story-quiz"),
        )
          ? "Story quiz pack and teacher key"
          : "Printable pack: role cards, student sheets and teacher key"
      }
      wide
    >
      <div className={`sp sp--${studio.look}`}>
        {roles.length > 0 && (
          <section className="sp-page">
            <h2>Role cards · cut along the lines</h2>
            {roles.map(({ a, b }) => (
              <div key={b.id}>
                <h3>
                  {a.tag}. {a.title}
                </h3>
                <div className="sp-cards">
                  {b.cards.map((c) => (
                    <article key={c.id} className="sp-card">
                      <div className="sp-card-head">
                        <span>{c.icon}</span>
                        <b>{c.name}</b>
                        <small>{c.job}</small>
                      </div>
                      <ul>
                        {c.info.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                      <small>
                        Read privately. Don’t show your card — talk.
                      </small>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}
        <section className="sp-page">
          <h2>Student sheets</h2>
          <Lines label="Names:" />
          <p className="sp-label">{studio.label}</p>
          {studio.activities.map((a) => (
            <Sheet key={a.id} a={a} lesson={lesson} />
          ))}
        </section>
        <section className="sp-page sp-key">
          <h2>Teacher key and notes</h2>
          {studio.teacherExtras?.map((x) => (
            <details key={x.title} open>
              <summary>{x.title}</summary>
              {x.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </details>
          ))}
          {studio.activities.map((a) => (
            <Key key={a.id} a={a} />
          ))}
        </section>
      </div>
    </PrintShell>
  );
}

function Head({ a }: { a: Activity }) {
  return (
    <h3>
      {a.tag}. {a.title}{" "}
      <small>
        · {a.minutes} min · {a.grouping}
        {a.optional ? " · optional" : ""}
      </small>
    </h3>
  );
}

function Sheet({ a, lesson }: { a: Activity; lesson: Lesson }) {
  const parts: ReactNode[] = a.blocks.map((b) => {
    switch (b.kind) {
      case "story-quiz":
        return (
          <div key={b.id}>
            <StoryScene block={b} />
            <b>{b.question.q}</b>
            <ol type="A">
              {b.question.options.map((o) => (
                <li key={o.text}>☐ {o.text}</li>
              ))}
            </ol>
          </div>
        );
      case "lesson-step":
        return (
          <div key={b.id} className="lx-sv">
            <Slide step={b.step} print />
          </div>
        );
      case "branch":
        return (
          <div key={b.id}>
            <p>{b.prompt}</p>
            <ol type="A">
              {b.options.map((o) => (
                <li key={o.id}>☐ {o.label}</li>
              ))}
            </ol>
            <Lines label="Why:" />
          </div>
        );
      case "check":
        return (
          <ol key={b.id}>
            {b.questions.map((q) => (
              <li key={q.id}>
                {q.q}{" "}
                <span className="sp-opts">
                  {q.options.map((o) => (
                    <span key={o}>○ {o}</span>
                  ))}
                </span>
              </li>
            ))}
          </ol>
        );
      case "budget":
        return (
          <div key={b.id}>
            <p>
              {b.intro} Budget:{" "}
              <b>
                {b.budget} {b.unit}
              </b>{" "}
              · choose {b.picks}.
            </p>
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Choice</th>
                  <th>{b.unit}</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {b.items.map((i) => (
                  <tr key={i.id}>
                    <td>☐ {i.label}</td>
                    <td>{i.cost}</td>
                    <td>
                      {i.note}
                      {i.excludes
                        ? ` Not with: ${i.excludes.map((x) => b.items.find((y) => y.id === x)?.label).join(", ")}.`
                        : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {b.limits?.map((l) => (
              <p key={l.tag} className="sp-small">
                ⚠ {l.warning}
              </p>
            ))}
            <Lines label={`Total ${b.unit}:`} />
            <Lines label="We gave up:" />
            <Lines label="Because:" />
            {b.twist && <Lines label="After the update we changed:" />}
          </div>
        );
      case "evidence":
        return (
          <div key={b.id}>
            <p className="sp-small">{b.fiction}</p>
            <p>{b.claim}</p>
            <table className="sp-table">
              <thead>
                <tr>
                  <th>When</th>
                  {b.verdicts.map((v) => (
                    <th key={v}>{v}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  "Start",
                  ...b.cards.map((_, i) => `After evidence ${i + 1}`),
                ].map((w) => (
                  <tr key={w}>
                    <td>{w}</td>
                    {b.verdicts.map((v) => (
                      <td key={v}>☐</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <Lines label="The evidence that changed our mind:" />
          </div>
        );
      case "sort":
        return (
          <table key={b.id} className="sp-table">
            <thead>
              <tr>
                <th>Statement</th>
                {b.bins.map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.items.map((it) => (
                <tr key={it.text}>
                  <td>{it.text}</td>
                  {b.bins.map((x) => (
                    <td key={x}>☐</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        );
      case "negotiate":
        return (
          <div key={b.id}>
            {b.scenarios.map((sc) => (
              <div key={sc.id} className="sp-box">
                <b>{sc.title}</b> ({sc.roles.join(" vs ")}): {sc.situation}
                <ol type="a">
                  {sc.responses.map((r) => (
                    <li key={r.text}>☐ {r.text}</li>
                  ))}
                </ol>
                <Lines label="Our deal:" />
              </div>
            ))}
            <p>
              Expressions we used:{" "}
              {b.phrases.map((p) => (
                <span key={p} className="sp-chip">
                  ☐ {p}
                </span>
              ))}
            </p>
          </div>
        );
      case "make":
        return (
          <div key={b.id}>
            <p>{b.intro}</p>
            {b.fields.map((f) =>
              f.options ? (
                <p key={f.id}>
                  <b>{f.label}:</b>{" "}
                  {f.options.map((o) => (
                    <span key={o} className="sp-chip">
                      ☐ {o}
                    </span>
                  ))}
                </p>
              ) : (
                <Lines key={f.id} n={f.lines ?? 1} label={`${f.label}:`} />
              ),
            )}
            <p>
              {b.checklist.map((c) => (
                <span key={c} className="sp-chip">
                  ☐ {c}
                </span>
              ))}
            </p>
            {b.surprises && (
              <Lines n={2} label="Surprise card + our response:" />
            )}
          </div>
        );
      case "order":
        return (
          <div key={b.id}>
            <p>
              {b.intro} Number the lines 1–{b.strips.length}.
            </p>
            <ul>
              {b.strips.map((s) => (
                <li key={s.id}>
                  ☐ ({s.from}) {s.text}
                </li>
              ))}
            </ul>
          </div>
        );
      case "surprise":
        return (
          <div key={b.id}>
            <p>{b.intro}</p>
            <Lines label="Our card:" />
            <Lines label="Updated sentence 1:" />
            <Lines label="Updated sentence 2:" />
            <Lines label="Recommendation:" />
          </div>
        );
      case "clock":
      case "peer":
        return (
          <div key={b.id}>
            <p>{b.intro}</p>
            {b.kind === "peer" && (
              <>
                <Lines label="1 · A factual detail:" />
                <Lines label="2 · A tense example + form:" />
                <Lines label="3 · Our forecast question:" />
              </>
            )}
            <p>
              {b.checklist.map((c) => (
                <span key={c} className="sp-chip">
                  ☐ {c}
                </span>
              ))}
            </p>
          </div>
        );
      case "bluff":
        return (
          <div key={b.id}>
            <table className="sp-table">
              <caption>Practice map (invented data)</caption>
              <thead>
                <tr>
                  <th>Place</th>
                  <th>Sky</th>
                  <th>°C</th>
                  <th>Wind from</th>
                  <th>Warning</th>
                </tr>
              </thead>
              <tbody>
                {b.places.map((p) => {
                  const w = b.data[p.id];
                  return (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>
                        {SKY_ICON[w.sky]} {w.sky}
                      </td>
                      <td>{w.temp}</td>
                      <td>{w.wind}</td>
                      <td>{w.warning ? "⚠ yes" : ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {b.rounds.map((r) => (
              <div key={r.id} className="sp-box">
                <b>{r.title}</b>
                {r.reports.map((rep) => (
                  <p key={rep.id}>
                    ☐ <i>{rep.anchor}:</i>{" "}
                    {rep.sentences.map((x) => x.text).join(" ")}
                  </p>
                ))}
                <Lines label="Wrong sentence → repair:" />
              </div>
            ))}
          </div>
        );
      case "desk":
        return (
          <table key={b.id} className="sp-table">
            <caption>{b.label}</caption>
            <thead>
              <tr>
                <th>Place</th>
                <th>Sky</th>
                <th>°C</th>
                <th>Wind from</th>
                <th>Warning?</th>
                <th>Cue line</th>
              </tr>
            </thead>
            <tbody>
              {b.places.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.name} <small>({p.area})</small>
                  </td>
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>
        );
      case "broadcast":
        return (
          <div key={b.id}>
            {b.roles.map((r) => (
              <Lines key={r} n={3} label={`${r} cue card:`} />
            ))}
            <Lines label="Channel name + sign-off:" />
          </div>
        );
      case "feed":
        return (
          <div key={b.id}>
            <p className="sp-small">
              Digital simulation. Record what you noticed:
            </p>
            <Lines label="After our likes, the feed showed … different styles:" />
            <Lines label="A fairer rule would be:" />
          </div>
        );
      case "video":
        return (
          <ul key={b.id}>
            {b.clips.map((c) => (
              <li key={c.name}>
                {c.name}: {Math.floor(c.start / 60)}:
                {String(c.start % 60).padStart(2, "0")}–{Math.floor(c.end / 60)}
                :{String(c.end % 60).padStart(2, "0")}
              </li>
            ))}
          </ul>
        );
      case "retrieval":
        return lesson.review ? (
          <GapExercise key={b.id} exercise={lesson.review} print />
        ) : null;
      case "roles":
        return (
          <p key={b.id} className="sp-small">
            {b.intro} (Role cards are on the first page.)
          </p>
        );
      case "avatar":
        return (
          <div key={b.id}>
            <p>{b.intro}</p>
            <Lines label="Top / colours:" />
            <Lines label="Head + accessory:" />
            <p>
              Why?{" "}
              {b.reasons.map((r) => (
                <span key={r} className="sp-chip">
                  ☐ {r}
                </span>
              ))}
            </p>
            <Lines label="My sentence:" />
          </div>
        );
      case "film":
      case "reveal":
        return null;
    }
  });
  return (
    <div className="sp-activity">
      <Head a={a} />
      <p className="sp-doing">{a.doing}</p>
      {parts}
      {a.discuss && (
        <p className="sp-talk">
          <b>Talk:</b> {a.discuss}
        </p>
      )}
    </div>
  );
}

function Key({ a }: { a: Activity }) {
  return (
    <div className="sp-activity">
      <Head a={a} />
      <p>{a.teacher}</p>
      {a.blocks.map((b) => {
        switch (b.kind) {
          case "story-quiz":
            return (
              <div key={b.id}>
                <b>{b.question.q}</b>
                <p>
                  {answerText(b.question)} · {b.question.why}
                </p>
              </div>
            );
          case "lesson-step":
            return (
              <div key={b.id}>
                <b>
                  {b.step.kind === "question"
                    ? b.step.question.q
                    : b.step.title}
                </b>
                <p>
                  {b.step.kind === "question"
                    ? answerText(b.step.question)
                    : b.step.notes}
                </p>
              </div>
            );
          case "branch":
            return (
              <ul key={b.id}>
                {b.options.map((o) => (
                  <li key={o.id}>
                    <b>{o.label}</b> → {o.consequence}
                  </li>
                ))}
              </ul>
            );
          case "check":
            return (
              <ol key={b.id}>
                {b.questions.map((q) => (
                  <li key={q.id}>
                    {q.q}{" "}
                    <b>
                      {q.answer
                        .map((k) => q.options[k])
                        .join(" + ")
                        .replace(/[.!?]$/, "")}
                    </b>
                    . {q.why} <i>Needs: {q.needs.join(" + ")}.</i>
                  </li>
                ))}
              </ol>
            );
          case "budget":
            return (
              <ul key={b.id}>
                {b.strategies.map((x) => {
                  const st = budgetState(b, x.items);
                  return (
                    <li key={x.name}>
                      <b>{x.name}</b> ({st.used} {b.unit}):{" "}
                      {x.items
                        .map((id) => b.items.find((i) => i.id === id)!.label)
                        .join(" + ")}
                      . {x.why}
                    </li>
                  );
                })}
                {b.stretch && <li>Harder version: {b.stretch.text}</li>}
                {b.twist && (
                  <li>
                    Update: {b.twist.title} — {b.twist.text}
                  </li>
                )}
              </ul>
            );
          case "evidence":
            return (
              <ol key={b.id}>
                {b.cards.map((c) => (
                  <li key={c.id} className="sp-cut">
                    {c.text} <i>({c.points})</i>
                  </li>
                ))}
              </ol>
            );
          case "sort":
            return (
              <ol key={b.id}>
                {b.items.map((it) => (
                  <li key={it.text}>
                    {it.text} → <b>{b.bins[it.bin]}</b>. {it.why}
                  </li>
                ))}
              </ol>
            );
          case "negotiate":
            return (
              <ul key={b.id}>
                {b.scenarios.map((sc) => (
                  <li key={sc.id}>
                    <b>{sc.title}:</b> clearest opening —{" "}
                    {sc.responses.find((r) => r.clear)?.text}
                  </li>
                ))}
              </ul>
            );
          case "order":
            return (
              <p key={b.id}>
                Order:{" "}
                {b.answer
                  .map((id) => b.strips.find((x) => x.id === id)!.text)
                  .join(" → ")}{" "}
                <i>{b.why}</i>
              </p>
            );
          case "surprise":
            return (
              <ol key={b.id}>
                {b.cards.map((c, i) => (
                  <li key={c.id} className="sp-cut">
                    Groups {i + 1}, {i + 1 + b.cards.length}: <b>{c.title}</b> —{" "}
                    {c.text} <i>Advice: {c.advice}</i>
                  </li>
                ))}
              </ol>
            );
          case "make":
            return b.surprises ? (
              <ol key={b.id}>
                {b.surprises.map((c, i) => (
                  <li key={c.id} className="sp-cut">
                    Group {i + 1}: <b>{c.title}</b> — {c.text} {c.task}
                  </li>
                ))}
              </ol>
            ) : null;
          case "reveal":
            return (
              <p key={b.id} className="sp-cut">
                <b>{b.title}:</b> {b.text} {b.then}
              </p>
            );
          case "bluff":
            return (
              <ol key={b.id}>
                {b.rounds.map((r) => {
                  const rep = r.reports.find((x) =>
                    x.sentences.some((s) => s.fix),
                  )!;
                  const s = rep.sentences.find((x) => x.fix)!;
                  return (
                    <li key={r.id}>
                      {rep.anchor}: “{s.text}” →{" "}
                      <b>{s.fix!.options[s.fix!.answer]}</b> {s.fix!.why}
                    </li>
                  );
                })}
              </ol>
            );
          case "desk":
            return (
              <ul key={b.id}>
                {b.places.map((p) => (
                  <li key={p.id}>
                    Model ({p.name}):{" "}
                    {cueLines(p.name, b.start[p.id])
                      .map((l) => l.text)
                      .join(" ")}
                  </li>
                ))}
              </ul>
            );
          case "video":
            return (
              <ul key={b.id}>
                {b.clips.map((c) => (
                  <li key={c.name}>
                    <b>{c.name}:</b> {c.note}
                  </li>
                ))}
              </ul>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
