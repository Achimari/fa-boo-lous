import { useEffect, useState } from "react";
import { Check, Heart, RotateCcw, X } from "lucide-react";
import { cueLines, DIRS, editorNotes, parseForecast, feedOf, FEED_SIZE, int, record, SKIES, SKY_ICON, STYLES, strings, surpriseFor, text, variety, windRotation, type Dir, type FeedRule, type PlaceWeather, type Sky, type StyleId } from "./logic";
import type { Block, Place } from "./types";
import { useBlock, useStudio } from "./Studio";
import { Clock, Stepper, surpriseState } from "./blocks";
import { Avatar, AVATAR_OPTIONS, DEFAULT_LOOK, IsoScene, lookOf, type Look } from "./iso";

type B<K extends Block["kind"]> = Extract<Block, { kind: K }>;

/* ───────── Shared island map: HTML markers over an original drawing ───────── */
function WeatherMap({ places, data, selected, onPick, onDropSky, flash, label }: { places: Place[]; data: Record<string, PlaceWeather>; selected?: string; onPick?: (id: string) => void; onDropSky?: (id: string, sky: Sky) => void; flash?: string; label: string }) {
  return <div className="wx-map" role="group" aria-label={label}>
    <svg viewBox="0 0 100 70" aria-hidden="true" preserveAspectRatio="none">
      <path className="wx-land" d="M14 22 C18 9 36 6 47 10 C57 4 74 6 83 15 C93 22 92 37 86 46 C82 58 66 64 54 61 C44 66 27 64 19 55 C9 47 7 32 14 22 Z" />
      <path className="wx-hills" d="M40 18 L46 10 L51 18 Z M47 19 L54 9 L60 19 Z M53 20 L58 13 L63 20 Z" />
      <path className="wx-lake" d="M44 36 C47 32 55 33 56 37 C56 42 48 43 45 40 Z" />
    </svg>
    {places.map((p) => {
      const w = data[p.id];
      const inner = <><span className="wx-icon" aria-hidden="true">{SKY_ICON[w.sky]}</span><b>{p.name}</b><span className="wx-temp">{w.temp}°C</span>
        <span className="wx-wind" aria-hidden="true" style={{ transform: `rotate(${windRotation(w.wind)}deg)` }}>➜</span>{w.warning && <span className="wx-warn" aria-hidden="true">⚠️</span>}</>;
      const desc = `${p.name}: ${w.sky}, ${w.temp}°C, wind from ${w.wind}${w.warning ? ", warning" : ""}`;
      const style = { left: `${p.x}%`, top: `${p.y}%` };
      return onPick
        ? <button key={p.id} className={`wx-place${selected === p.id ? " is-selected" : ""}${flash === p.id ? " is-flash" : ""}`} style={style} aria-pressed={selected === p.id} aria-label={desc} onClick={() => onPick(p.id)}
          onDragOver={(e) => onDropSky && e.preventDefault()} onDrop={(e) => { const sky = e.dataTransfer.getData("text/sky") as Sky; if (onDropSky && SKIES.includes(sky)) { e.preventDefault(); onDropSky(p.id, sky); } }}>{inner}</button>
        : <div key={p.id} className={`wx-place${flash === p.id ? " is-flash" : ""}`} style={style} role="img" aria-label={desc}>{inner}</div>;
    })}
  </div>;
}
const pWeather = parseForecast;

/* ───────── Forecast bluff: locate the mismatch, then repair it ───────── */
const pBluff = (r: unknown) => { const d = record(r); const n = (v: unknown) => Object.fromEntries(Object.entries(record(v)).filter(([, x]) => typeof x === "number" || typeof x === "string")); return { round: int(d.round, 0, 10, 0), pick: n(d.pick) as Record<string, string>, phrase: n(d.phrase) as Record<string, number>, fix: n(d.fix) as Record<string, number> }; };
export function Bluff({ b }: { b: B<"bluff"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pBluff);
  const round = b.rounds[s.round] ?? b.rounds[0];
  const bluff = round.reports.find((r) => r.sentences.some((x) => x.fix))!;
  const wrongAt = bluff.sentences.findIndex((x) => x.fix);
  const fix = bluff.sentences[wrongAt].fix!;
  const pick = s.pick[round.id], phrase = s.phrase[round.id], chosen = s.fix[round.id];
  const found = pick === bluff.id, located = found && phrase === wrongAt, repaired = located && chosen === fix.answer;
  useEffect(() => { if (repaired) ctx.solve(); });
  const put = (k: "pick" | "phrase" | "fix", v: string | number) => set({ ...s, [k]: { ...s[k], [round.id]: v } });
  return <section className="st-block wx-bluff">
    <div className="st-tabs" role="tablist" aria-label="Rounds">{b.rounds.map((r, i) => <button key={r.id} role="tab" aria-selected={i === s.round} onClick={() => set({ ...s, round: i })}>{r.title}{s.fix[r.id] === r.reports.flatMap((x) => x.sentences).find((x) => x.fix)!.fix!.answer ? " ✓" : ""}</button>)}</div>
    <div className="wx-bluff-grid">
      <WeatherMap places={b.places} data={b.data} label="Practice map: invented classroom data" />
      <div className="wx-reports">
        <p className="st-prompt">{!found ? "Three reporters. One doesn’t match the map. Who?" : !located ? "Which sentence is wrong? Tap it." : !repaired ? "Repair it: choose the best replacement." : "Fixed. Now say your evidence: “The map shows…, so…”"}</p>
        {round.reports.map((r) => <article key={r.id} className={`wx-report${pick === r.id ? (r.id === bluff.id ? " is-right" : " is-wrong") : ""}`}>
          <header><b>{r.anchor}</b>{!found && <button onClick={() => put("pick", r.id)}>This one doesn’t match</button>}</header>
          {r.sentences.map((x, i) => found && r.id === bluff.id && !located
            ? <button key={i} className={`wx-sentence${phrase === i ? " is-wrong" : ""}`} onClick={() => put("phrase", i)}>{x.text}</button>
            : <p key={i} className={`wx-sentence${located && r.id === bluff.id && i === wrongAt ? (repaired ? " is-fixed" : " is-wrong") : ""}`}>{located && r.id === bluff.id && i === wrongAt && repaired ? fix.options[fix.answer] : x.text}</p>)}
        </article>)}
        {pick && !found && <p className="st-no" role="status">That report matches the map. Check temperatures, symbols and wind arrows again.</p>}
        {found && phrase !== undefined && !located && <p className="st-no" role="status">That sentence agrees with the map. Look again.</p>}
        {located && <div className="st-options" role="group" aria-label="Choose a repair">{fix.options.map((o, i) => <button key={o} aria-pressed={chosen === i} onClick={() => put("fix", i)}>{o}</button>)}</div>}
        {chosen !== undefined && located && <p className={repaired ? "st-ok" : "st-no"} role="status">{repaired ? `✓ ${fix.why}` : "Closer — but check it against the map and the tense."}</p>}
        <p className="st-small">Skill: {round.skill}</p>
      </div>
    </div>
  </section>;
}

/* ───────── Interactive forecast desk: map and table stay in sync ───────── */
export function Desk({ b }: { b: B<"desk"> }) {
  const parse = (r: unknown) => ({ data: pWeather(record(r).data, b.start), sel: typeof record(r).sel === "string" ? record(r).sel as string : b.places[0].id });
  const [s, set] = useBlock(b.id, parse);
  const place = b.places.find((p) => p.id === s.sel) ?? b.places[0];
  const w = s.data[place.id];
  const put = (id: string, patch: Partial<PlaceWeather>) => set({ sel: id, data: { ...s.data, [id]: { ...s.data[id], ...patch } } });
  const notes = b.places.flatMap((p) => editorNotes(p.name, s.data[p.id]));
  return <section className="st-block wx-desk">
    <p className="st-fiction">{b.label}</p>
    <div className="wx-desk-grid">
      <WeatherMap places={b.places} data={s.data} selected={place.id} onPick={(id) => set({ ...s, sel: id })} onDropSky={(id, sky) => put(id, { sky })} label="Forecast desk map: choose a place" />
      <div className="wx-controls" aria-label={`Weather for ${place.name}`}>
        <b className="wx-now">{place.name} <small>{place.area}</small></b>
        <div className="wx-palette" role="group" aria-label="Sky (tap, or drag onto the map)">{SKIES.map((k) => <button key={k} draggable aria-pressed={w.sky === k} onDragStart={(e) => e.dataTransfer.setData("text/sky", k)} onClick={() => put(place.id, { sky: k })}><span aria-hidden="true">{SKY_ICON[k]}</span>{k}</button>)}</div>
        <Stepper label="Temperature" unit="°C" value={w.temp} min={-20} max={45} onChange={(temp) => put(place.id, { temp })} />
        <div className="wx-compass" role="group" aria-label="Wind comes from">{DIRS.map((d) => <button key={d} aria-pressed={w.wind === d} onClick={() => put(place.id, { wind: d })}>{d}</button>)}</div>
        <label className="st-toggle"><input type="checkbox" checked={w.warning} onChange={() => put(place.id, { warning: !w.warning })} /> Weather warning</label>
        <ul className="wx-cues" aria-label="Cue lines">{cueLines(place.name, w).map((l) => <li key={l.text}>{l.text}<small>{l.form}</small></li>)}</ul>
      </div>
    </div>
    <table className="wx-table"><caption>Forecast data (edit here or on the map)</caption>
      <thead><tr><th>Place</th><th>Sky</th><th>°C</th><th>Wind from</th><th>Warning</th></tr></thead>
      <tbody>{b.places.map((p) => { const x = s.data[p.id]; return <tr key={p.id} className={p.id === place.id ? "is-selected" : ""}>
        <th><button className="st-quiet" onClick={() => set({ ...s, sel: p.id })}>{p.name}</button></th>
        <td><select aria-label={`${p.name} sky`} value={x.sky} onChange={(e) => put(p.id, { sky: e.target.value as Sky })}>{SKIES.map((k) => <option key={k} value={k}>{SKY_ICON[k]} {k}</option>)}</select></td>
        <td><input aria-label={`${p.name} temperature`} type="number" min={-20} max={45} value={x.temp} onChange={(e) => { const n = Math.round(Number(e.target.value)); if (Number.isFinite(n)) put(p.id, { temp: Math.max(-20, Math.min(45, n)) }); }} /></td>
        <td><select aria-label={`${p.name} wind`} value={x.wind} onChange={(e) => put(p.id, { wind: e.target.value as Dir })}>{DIRS.map((d) => <option key={d}>{d}</option>)}</select></td>
        <td><input aria-label={`${p.name} warning`} type="checkbox" checked={x.warning} onChange={() => put(p.id, { warning: !x.warning })} /></td></tr>; })}</tbody></table>
    <div className="wx-notes" role="status" aria-live="polite">{notes.length ? notes.map((n) => <p key={n}>📝 Editor: {n}</p>) : <p>✓ Editor: your data makes sense together.</p>}</div>
  </section>;
}

/* ───────── Broadcast: the group's own map, cue cards and a rehearsal clock ───────── */
const pBroadcast = (r: unknown) => { const d = record(r); return { channel: text(d.channel), climate: text(d.climate), signoff: text(d.signoff), names: text(d.names), turn: int(d.turn, 0, 20, 0), live: d.live === true }; };
export function Broadcast({ b }: { b: B<"broadcast"> }) {
  const ctx = useStudio();
  const desk = ctx.block(b.desk) as B<"desk">;
  const breaking = ctx.block(b.breaking) as B<"surprise"> | undefined;
  const [s, set] = useBlock(b.id, pBroadcast);
  useEffect(() => { if (s.live && s.channel.trim()) ctx.solve(); });
  const data = pWeather(record(ctx.get(b.desk)).data, desk.start);
  const surprise = breaking ? surpriseState(ctx.get(breaking.id)) : null;
  const card = surprise?.open && breaking ? surpriseFor(breaking.cards, surprise.group) : undefined;
  if (card?.apply && data[card.apply.place]) data[card.apply.place] = { ...data[card.apply.place], ...card.apply.set };
  const first = desk.places.find((p) => p.id === card?.apply?.place) ?? desk.places[0];
  const names = s.names.split(",").map((x) => x.trim()).filter(Boolean);
  const who = (i: number) => names.length ? names[(i + s.turn) % names.length] : b.roles[i];
  const cards = [
    { role: b.roles[0], lines: [`Good evening! This is ${s.channel || "our weather channel"}.`, ...cueLines(first.name, data[first.id]).map((l) => l.text)] },
    { role: b.roles[1], lines: [s.climate || "Usually, in our region… (Present Simple)", ...desk.places.filter((p) => p.id !== first.id).slice(0, 2).map((p) => cueLines(p.name, data[p.id])[0].text)] },
    { role: b.roles[2] ?? b.roles[1], lines: [...(surprise?.lines.filter(Boolean) ?? []), card ? `Breaking: ${card.title}.` : "Any warning? Add advice.", s.signoff || "That's all for tonight's weather!"] },
  ];
  return <section className={`st-block wx-broadcast${s.live ? " is-live" : ""}`}>
    <div className="wx-onair"><span className="wx-badge">{s.live ? "● ON AIR" : "○ REHEARSAL"}</span><b>{s.channel || "Your channel name"}</b><small>Invented classroom forecast</small>
      <button className="st-quiet" aria-pressed={s.live} onClick={() => set({ ...s, live: !s.live })}>{s.live ? "Back to rehearsal" : "Go live"}</button></div>
    <div className="wx-broadcast-grid">
      <WeatherMap places={desk.places} data={data} flash={card?.apply?.place} label="Your broadcast map" />
      <div className="wx-cuecards">{cards.map((c, i) => <article key={c.role}><header><b>{c.role}</b><small>{who(i)}</small></header><ul>{c.lines.map((l) => <li key={l}>{l}</li>)}</ul></article>)}</div>
    </div>
    <div className="wx-setup">
      <label>Channel name<input value={s.channel} onChange={(e) => set({ ...s, channel: e.target.value })} placeholder="Northbay Weather Now" /></label>
      <label>Climate sentence (Present Simple)<input value={s.climate} onChange={(e) => set({ ...s, climate: e.target.value })} placeholder="Winters here are usually…" /></label>
      <label>Sign-off<input value={s.signoff} onChange={(e) => set({ ...s, signoff: e.target.value })} placeholder="That's all from the weather desk!" /></label>
      <label>Team names (comma separated)<input value={s.names} onChange={(e) => set({ ...s, names: e.target.value })} placeholder="Ana, Ben, Chloe" /></label>
      <button onClick={() => set({ ...s, turn: s.turn + 1 })}>🔁 Rotate roles</button>
    </div>
    <Clock options={b.options} id={`${b.id}-clock`} />
  </section>;
}

/* ───────── You versus the algorithm ───────── */
const ICON: Record<StyleId, string> = { neon: "🛹", thrift: "🧥", sport: "👟", minimal: "🖤", craft: "🧶", pastel: "🫧" };
const pFeed = (r: unknown) => { const d = record(r); const l = record(d.likes); return { likes: Object.fromEntries(STYLES.map((st) => [st.id, int(l[st.id], 0, 20, 0)])) as Record<StyleId, number>, rule: (d.rule === "diverse" ? "diverse" : "same") as FeedRule, skips: int(d.skips, 0, 500, 0), log: strings(d.log).slice(-6) }; };
export function Feed({ b }: { b: B<"feed"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pFeed);
  const feed = feedOf(s.likes, s.rule);
  const same = feedOf(s.likes, "same"), diverse = feedOf(s.likes, "diverse");
  const total = Object.values(s.likes).reduce((a, b) => a + b, 0);
  useEffect(() => { if (variety(same) <= 2) ctx.solve(); });
  const name = (id: StyleId) => STYLES.find((x) => x.id === id)!.name;
  const seen: Partial<Record<StyleId, number>> = {};
  const [open, setOpen] = useState(false);
  return <section className="st-block bx-feed">
    <p className="st-fiction">Classroom simulation with one visible rule. It does not show how any real app works, and it says nothing about you.</p>
    <div className="bx-feed-grid">
      <div className="bx-phone" aria-label="Simulated feed">
        <header><b>forYou</b><small>{s.rule === "same" ? "Rule A: more of the same" : "Rule B: variety cap"}</small></header>
        <ul>{feed.map((id, i) => { const k = (seen[id] = (seen[id] ?? -1) + 1); const st = STYLES.find((x) => x.id === id)!; const title = st.posts[(k + s.likes[id]) % st.posts.length];
          return <li key={`${id}-${i}`} className="bx-post" style={{ "--c": st.color } as React.CSSProperties}>
            <span className="bx-art" aria-hidden="true">{ICON[id]}</span><div><b>{title}</b><small>{st.name}</small></div>
            <span className="bx-acts"><button aria-label={`Like ${title} (${st.name})`} onClick={() => set({ ...s, likes: { ...s.likes, [id]: s.likes[id] + 1 }, log: [...s.log, `❤️ ${st.name}`] })}><Heart size={15} /></button>
              <button aria-label={`Skip ${title}`} onClick={() => set({ ...s, skips: s.skips + 1, log: [...s.log, `skip ${st.name}`] })}><X size={15} /></button></span></li>; })}</ul>
      </div>
      <div className="bx-inspect">
        <div className="bx-meter" role="status" aria-live="polite"><b>{variety(feed)} / {FEED_SIZE}</b> different styles in this feed{total > 0 && variety(same) <= 2 && s.rule === "same" ? <em> — it’s the same few looks now.</em> : null}</div>
        <div className="bx-rule"><b>Inspect the rule</b>
          <p>{s.rule === "same" ? "Rule A: each ❤️ doubles that style’s chance of appearing. Skips change nothing." : "Rule B: same likes, but no style may fill more than 2 of the 6 slots."}</p>
          <div className="st-switch" role="group" aria-label="Feed rule"><button aria-pressed={s.rule === "same"} onClick={() => set({ ...s, rule: "same" })}>Rule A</button><button aria-pressed={s.rule === "diverse"} onClick={() => set({ ...s, rule: "diverse" })}>Rule B</button></div></div>
        <ul className="bx-bars" aria-label="Likes per style">{STYLES.map((st) => <li key={st.id}><span>{ICON[st.id]} {st.name}</span><i style={{ width: `${Math.min(100, s.likes[st.id] * 20)}%`, background: st.color }} /><b>{s.likes[st.id]}</b></li>)}</ul>
        <button className="st-quiet" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide" : "Compare"} both rules side by side</button>
        {open && <div className="bx-compare">{[["Rule A", same], ["Rule B", diverse]].map(([label, f]) => <div key={label as string}><b>{label as string} · {variety(f as StyleId[])} styles</b><p>{(f as StyleId[]).map((id, i) => <span key={i} title={name(id)} style={{ background: STYLES.find((x) => x.id === id)!.color }} aria-label={name(id)} />)}</p></div>)}</div>}
        <p className="st-small">{s.log.length ? `Last actions: ${s.log.join(" · ")}` : "Like a few posts you really like. Watch what happens."}</p>
        <button className="st-quiet" onClick={() => set({ likes: Object.fromEntries(STYLES.map((x) => [x.id, 0])) as Record<StyleId, number>, rule: "same", skips: 0, log: [] })}><RotateCcw size={14} /> Reset the feed</button>
        {variety(same) <= 2 && <p className="st-ok"><Check size={14} /> You made the feed repetitive. Who chose that: you, or the rule?</p>}
      </div>
    </div>
  </section>;
}

/* ───────── Avatar wardrobe (Beauty): choices are personal and never scored ───────── */
const LABELS: Record<keyof Look, string> = { tone: "Skin (or plastic!)", top: "Top colour", style: "Top", hat: "Head", acc: "Accessory", pattern: "Pattern", shoes: "Shoes" };
const pAvatar = (r: unknown) => { const d = record(r); return { look: lookOf(r) ?? DEFAULT_LOOK, changed: strings(d.changed, Object.keys(LABELS)), reasons: strings(d.reasons), why: text(d.why) }; };
export function AvatarBlock({ b }: { b: B<"avatar"> }) {
  const ctx = useStudio();
  const [s, set] = useBlock(b.id, pAvatar);
  useEffect(() => { if (s.changed.length >= 2 && (s.reasons.length || s.why.trim())) ctx.solve(); });
  const put = (k: keyof Look, v: string) => set({ ...s, look: { ...s.look, [k]: v } as Look, changed: s.changed.includes(k) ? s.changed : [...s.changed, k] });
  return <section className="st-block bx-avatar">
    <p className="st-fiction">Fictional avatar. Style choices are never scored — your reasons are what we talk about.</p>
    <p className="st-prompt">{b.intro}</p>
    <div className="bx-avatar-grid">
      <IsoScene view={[-60, -100, 120, 120]} label="Your fictional avatar" className="bx-avatar-view"><Avatar x={0} y={0} look={s.look} /></IsoScene>
      <div className="bx-wardrobe">{(Object.keys(LABELS) as (keyof Look)[]).map((k) => <div key={k} role="radiogroup" aria-label={LABELS[k]}><small>{LABELS[k]}</small>
        <span>{(AVATAR_OPTIONS[k] as readonly string[]).map((v) => <button key={v} role="radio" aria-checked={s.look[k] === v} aria-label={`${LABELS[k]}: ${v.startsWith("#") ? `colour ${v}` : v}`} onClick={() => put(k, v)} className={v.startsWith("#") ? "is-swatch" : ""} style={v.startsWith("#") ? { background: v } : undefined}>{v.startsWith("#") ? "" : v}</button>)}</span></div>)}</div>
    </div>
    <p className="st-small"><b>Why did you choose this look?</b> Pick any that are true, or write your own.</p>
    <div className="st-phrases">{b.reasons.map((r) => <label key={r} className={s.reasons.includes(r) ? "is-on" : ""}><input type="checkbox" checked={s.reasons.includes(r)} onChange={() => set({ ...s, reasons: s.reasons.includes(r) ? s.reasons.filter((x) => x !== r) : [...s.reasons, r] })} />{r}</label>)}</div>
    <label className="st-say">In one sentence (optional)<input value={s.why} onChange={(e) => set({ ...s, why: e.target.value })} placeholder="I chose… because it shows my identity / it’s trending / my friends…" /></label>
  </section>;
}
