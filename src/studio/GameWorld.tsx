import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Footprints,
  Smile,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { Lesson } from "../lesson";
import { href } from "../lesson";
import {
  feedOf,
  parseForecast,
  record,
  SKY_ICON,
  surpriseFor,
  text,
  variety,
  windRotation,
  type PlaceWeather,
  type StyleId,
} from "./logic";
import {
  Avatar,
  Box,
  IsoScene,
  lookOf,
  project,
  Roof,
  Shadow,
  TH,
  TW,
} from "./iso";
import {
  islandPlaces,
  progressOf,
  WORLDS,
  type Prefs,
  type Spot,
} from "./game";
import { surpriseState } from "./blocks";
import { useStudio } from "./Studio";
import type { Activity, Block, Studio } from "./types";
import "./game.css";

type B<K extends Block["kind"]> = Extract<Block, { kind: K }>;
type Props = {
  lesson: Lesson;
  studio: Studio;
  open: Activity | null;
  solved: string[];
  prefs: Prefs;
  setPrefs: (p: Prefs) => void;
  reward: string | null;
  onDismissReward: () => void;
  children: ReactNode;
};

const SKY_TILE: Record<PlaceWeather["sky"], string> = {
  sunny: "#ffd166",
  cloudy: "#cfd8dc",
  fog: "#e6e6e6",
  rain: "#7fb7e6",
  snow: "#ffffff",
  storm: "#5c677d",
};
const front = (s: Spot): [number, number] => [s.x + s.w / 2, s.y + s.d + 0.75];

/** Everything the world shows comes from the same saved lesson state as the activities. */
function useWorldData(studio: Studio) {
  const ctx = useStudio();
  const blocks = studio.activities.flatMap((a) => a.blocks);
  const find = <K extends Block["kind"]>(kind: K) =>
    blocks.find((b) => b.kind === kind) as B<K> | undefined;
  const desk = find("desk"),
    breaking = find("surprise");
  let forecast: Record<string, PlaceWeather> | null = null,
    flash: string | undefined;
  if (desk) {
    forecast = parseForecast(record(ctx.get(desk.id)).data, desk.start);
    const s = breaking ? surpriseState(ctx.get(breaking.id)) : null;
    const card =
      s?.open && breaking ? surpriseFor(breaking.cards, s.group) : undefined;
    if (card?.apply && forecast[card.apply.place]) {
      forecast[card.apply.place] = {
        ...forecast[card.apply.place],
        ...card.apply.set,
      };
      flash = card.apply.place;
    }
  }
  const poster = blocks.find(
    (b) => b.kind === "make" && b.preview === "gig-poster",
  );
  const band = poster
    ? text(record(record(ctx.get(poster.id)).values).band)
    : "";
  const feed = find("feed");
  const likes = feed
    ? (record(record(ctx.get(feed.id)).likes) as Partial<
        Record<StyleId, number>
      >)
    : {};
  const styles = feed
    ? variety(
        feedOf(
          Object.fromEntries(
            Object.entries(likes).map(([k, v]) => [
              k,
              typeof v === "number" ? v : 0,
            ]),
          ),
          "same",
        ),
      )
    : 0;
  const avatarBlock = find("avatar");
  const look = avatarBlock ? lookOf(ctx.get(avatarBlock.id)) : null;
  const ads = blocks.find(
    (b) => b.kind === "branch" && b.options.some((o) => o.art),
  ) as B<"branch"> | undefined;
  const adPick = ads
    ? ads.options.find((o) => o.id === record(ctx.get(ads.id)).pick)
    : undefined;
  return { forecast, flash, band, styles, look, ad: adPick?.art?.headline };
}

export default function GameWorld({
  lesson,
  studio,
  open,
  solved,
  prefs,
  setPrefs,
  reward,
  onDismissReward,
  children,
}: Props) {
  const world = WORLDS[studio.look];
  const data = useWorldData(studio);
  const progress = progressOf(studio, solved);
  const episode = ["pancakes", "spider", "butterfly"].includes(studio.look);
  const spots = episode
    ? studio.activities.map((a, i) => ({
        ...world.spots[i % world.spots.length],
        id: a.id,
      }))
    : world.spots.filter((s) => studio.activities.some((a) => a.id === s.id));
  const [sel, setSel] = useState(() =>
    Math.max(
      0,
      spots.findIndex((s) => s.id === open?.id),
    ),
  );
  const [line, setLine] = useState(0),
    [guideOpen, setGuideOpen] = useState(true),
    [mapOpen, setMapOpen] = useState(false);
  useEffect(() => {
    setLine(0);
    setGuideOpen(true);
    const i = spots.findIndex((s) => s.id === open?.id);
    if (i >= 0) setSel(i);
  }, [open?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!reward) return;
    const t = window.setTimeout(onDismissReward, 4000);
    return () => window.clearTimeout(t);
  }, [reward, onDismissReward]);
  const activityOf = (id: string) =>
    studio.activities.find((a) => a.id === id)!;
  const lines = open
    ? [
        open.doing,
        open.support?.[0]
          ? `Tip: ${open.support[0]}`
          : "Talk first, then try it.",
      ]
    : world.guide.intro;
  const target = open ? spots.find((s) => s.id === open.id) : spots[sel];
  const [px, py] = target ? front(target) : world.start;
  const playerLook = data.look ?? world.player;

  const view = useMemo(() => {
    const [W, H] = world.size,
      a = project(0, H),
      b = project(W, 0),
      c = project(0, 0, 3.4),
      d = project(W, H);
    return [a.x - 16, c.y - 16, b.x - a.x + 32, d.y - c.y + 30] as [
      number,
      number,
      number,
      number,
    ];
  }, [world]);

  // Painter's algorithm: ground first, then everything else from back to front.
  const ground: ReactNode[] = [];
  for (let y = 0; y < world.size[1]; y++)
    for (let x = 0; x < world.size[0]; x++) {
      const g = world.ground(x, y);
      ground.push(
        g ? (
          <Box
            key={`g${x}-${y}`}
            x={x}
            y={y}
            z={-0.3}
            w={1}
            d={1}
            h={0.3}
            c={g}
          />
        ) : (
          <Box
            key={`g${x}-${y}`}
            x={x}
            y={y}
            z={-0.5}
            w={1}
            d={1}
            h={0.15}
            c={(x + y) % 2 ? "#3a8dc9" : "#3484be"}
          />
        ),
      );
    }
  const items: { depth: number; node: ReactNode }[] = [],
    overlays: ReactNode[] = [];
  world.props.forEach((p, i) =>
    items.push({
      depth: p.x + p.w / 2 + p.y + p.d / 2,
      node: <Box key={`p${i}`} {...p} />,
    }),
  );
  if (data.forecast)
    Object.entries(islandPlaces).forEach(([id, [x, y]]) => {
      const w = data.forecast![id],
        name =
          id === "portamber"
            ? "Port Amber"
            : id === "sandybay"
              ? "Sandy Bay"
              : id[0].toUpperCase() + id.slice(1);
      const top = project(x + 0.5, y + 0.5, 1.2),
        arrow = windRotation(w.wind);
      items.push({
        depth: x + y + 0.9,
        node: (
          <Box
            key={`t${id}`}
            x={x}
            y={y}
            z={0}
            w={1}
            d={1}
            h={0.35}
            c={SKY_TILE[w.sky]}
          />
        ),
      });
      overlays.push(
        <g
          key={`w${id}`}
          className={`gw-place${data.flash === id ? " is-flash" : ""}`}
          role="img"
          aria-label={`${name}: ${w.sky}, ${w.temp}°C, wind from ${w.wind}${w.warning ? ", warning" : ""}`}
        >
          <text x={top.x} y={top.y - 6} textAnchor="middle" fontSize={20}>
            {SKY_ICON[w.sky]}
          </text>
          <text
            x={top.x}
            y={top.y + 10}
            textAnchor="middle"
            className="gw-temp"
          >
            {w.temp}°C
          </text>
          <text
            x={top.x + 22}
            y={top.y - 4}
            textAnchor="middle"
            fontSize={13}
            transform={`rotate(${arrow} ${top.x + 22} ${top.y - 8})`}
            className="gw-wind"
          >
            ➜
          </text>
          {w.warning && (
            <text x={top.x - 22} y={top.y - 2} fontSize={13}>
              ⚠️
            </text>
          )}
          <text
            x={top.x}
            y={top.y + 24}
            textAnchor="middle"
            className="gw-name"
          >
            {name}
          </text>
        </g>,
      );
    });
  spots.forEach((s, i) => {
    const a = activityOf(s.id),
      done = solved.includes(s.id),
      here = open?.id === s.id || (!open && sel === i);
    const top = project(
      s.x + s.w / 2,
      s.y + s.d / 2,
      s.h + (s.kind === "stage" ? 0.4 : 1.1),
    );
    const roof = !s.kind || s.kind === "tower";
    items.push({
      depth: s.x + s.w / 2 + s.y + s.d / 2,
      node: (
        <a
          key={s.id}
          href={href(lesson.id, "lesson", s.id)}
          className={`gw-spot${done ? " is-done" : ""}${here ? " is-here" : ""}`}
          aria-label={`${s.label}: ${a.tag}. ${a.title}${done ? " (completed)" : ""}`}
          onFocus={() => setSel(i)}
        >
          {done && (
            <ellipse
              cx={project(s.x + s.w / 2, s.y + s.d / 2).x}
              cy={project(s.x + s.w / 2, s.y + s.d / 2).y}
              rx={((s.w + s.d) * TW) / 3}
              ry={((s.w + s.d) * TH) / 3}
              fill="url(#iso-glow)"
            />
          )}
          <Shadow
            x={s.x + s.w / 2 + 0.3}
            y={s.y + s.d / 2 + 0.3}
            rx={(s.w + s.d) / 2}
            ry={(s.w + s.d) / 4}
          />
          <Box
            x={s.x}
            y={s.y}
            w={s.w}
            d={s.d}
            h={s.h}
            c={done && s.kind !== "stage" ? s.c : s.c}
          />
          {roof && (
            <Roof
              x={s.x}
              y={s.y}
              z={s.h}
              w={s.w}
              d={s.d}
              h={s.kind === "tower" ? 0.9 : 0.6}
              c={done ? "#ffd166" : "#3d405b"}
            />
          )}
          {s.kind === "stage" && (
            <SpotStage
              s={s}
              lit={done}
              band={studio.look === "rock" ? data.band : ""}
            />
          )}
          {s.kind === "screen" && (
            <ScreenText
              s={s}
              text={studio.look === "beauty" ? "Trending shoes" : ""}
            />
          )}
          {s.kind === "board" && !episode && (
            <ScreenText
              s={s}
              text={
                studio.look === "beauty"
                  ? "MirrorMix"
                  : (data.ad ?? "Your ad here")
              }
              dark
            />
          )}
          {s.id === "broadcast" && done && (
            <ScreenText s={s} text="● ON AIR" red />
          )}
          {done && (
            <Flag
              x={s.x + s.w - 0.2}
              y={s.y + 0.2}
              z={s.h + (roof ? 0.4 : 0)}
            />
          )}
          <text
            x={top.x}
            y={top.y - 4}
            textAnchor="middle"
            fontSize={18}
            className="gw-icon"
          >
            {s.icon}
          </text>
          <text
            x={top.x}
            y={top.y + 12}
            textAnchor="middle"
            className="gw-label"
          >
            {episode ? a.tag : `${a.tag}. ${s.label}`}
            {done ? " ✓" : ""}
          </text>
        </a>
      ),
    });
  });
  const gp = project(world.start[0] + 1.5, world.start[1] - 0.5),
    pp = project(px, py);
  items.push({
    depth: world.start[0] + world.start[1] + 1,
    node: (
      <g key="guide" transform={`translate(${gp.x} ${gp.y})`}>
        <Avatar
          x={0}
          y={0}
          look={world.guide.look}
          label={`${world.guide.name}, ${world.guide.role} (guide)`}
          wave={!open}
        />
      </g>
    ),
  });
  items.push({
    depth: px + py,
    node: (
      <g
        key="player"
        className={`gw-player${prefs.walk ? " is-walking" : ""}`}
        style={{ transform: `translate(${pp.x}px, ${pp.y}px)` }}
      >
        <Avatar x={0} y={0} look={playerLook} label="Your avatar" />
      </g>
    ),
  });
  items.sort((a, b) => a.depth - b.depth);

  const step = (dir: number) =>
    setSel((i) => (i + dir + spots.length) % spots.length);
  return (
    <div
      className={`gw gw--${studio.look}${open ? " is-task" : " is-map"}${mapOpen ? " has-map" : ""}`}
    >
      {open && (
        <div className="gw-taskbar">
          <div className="gw-taskidentity">
            <svg
              viewBox="-28 -64 56 74"
              className="gw-taskavatar"
              aria-hidden="true"
            >
              <Avatar x={0} y={0} look={playerLook} />
            </svg>
            <span>
              <b>{world.name}</b>
              <small>
                {progress.done}/{progress.total} objectives · {progress.xp} XP
              </small>
            </span>
          </div>
          <button onClick={() => setMapOpen(!mapOpen)} aria-expanded={mapOpen}>
            {mapOpen ? "Hide world map" : "Show world map"}
          </button>
        </div>
      )}
      {reward && (
        <p className="gw-reward" role="status">
          <b>+100 XP</b> {activityOf(reward)?.title} complete!{" "}
          <button aria-label="Dismiss" onClick={onDismissReward}>
            <X size={13} />
          </button>
        </p>
      )}
      <div className="gw-left" hidden={!!open && !mapOpen}>
        <div
          className="gw-world"
          tabIndex={0}
          aria-label={`${world.name}. Arrow keys move your avatar between locations; Enter opens one.`}
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget) return;
            if (["ArrowRight", "ArrowDown"].includes(e.key)) {
              e.preventDefault();
              step(1);
            }
            if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
              e.preventDefault();
              step(-1);
            }
            if (e.key === "Enter" && spots[sel])
              location.hash = href(lesson.id, "lesson", spots[sel].id);
          }}
        >
          <div className="gw-hud" role="group" aria-label="Quest status">
            <p className="gw-quest">
              <small>Quest</small>
              <b>{open ? `${open.tag}. ${open.title}` : "Choose a location"}</b>
            </p>
            <div
              className="gw-xp"
              role="progressbar"
              aria-label="Completed objectives"
              aria-valuemin={0}
              aria-valuemax={progress.total}
              aria-valuenow={progress.done}
            >
              <span
                style={{ width: `${(progress.done / progress.total) * 100}%` }}
              />
            </div>
            <p className="gw-score">
              <b>
                {progress.done}/{progress.total}
              </b>{" "}
              objectives · <b>{progress.xp}</b> XP
            </p>
            <div className="gw-toggles">
              <button
                aria-pressed={prefs.sound}
                aria-label={prefs.sound ? "Mute sound" : "Turn sound on"}
                onClick={() => setPrefs({ ...prefs, sound: !prefs.sound })}
              >
                {prefs.sound ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>
              <button
                aria-pressed={prefs.walk}
                aria-label={
                  prefs.walk ? "Stop avatar walking" : "Let the avatar walk"
                }
                onClick={() => setPrefs({ ...prefs, walk: !prefs.walk })}
              >
                <Footprints size={14} />
              </button>
              <button
                aria-pressed={prefs.memes}
                aria-label={
                  prefs.memes ? "Hide meme reactions" : "Show meme reactions"
                }
                onClick={() => setPrefs({ ...prefs, memes: !prefs.memes })}
              >
                <Smile size={14} />
              </button>
            </div>
          </div>
          <IsoScene
            view={view}
            label={`${world.name}: ${progress.done} of ${progress.total} locations completed`}
            className="gw-scene"
          >
            {ground}
            {items.map((i) => i.node)}
            {overlays}
          </IsoScene>
        </div>
        {guideOpen && (
          <div
            className="gw-guide"
            role="note"
            aria-label={`${world.guide.name} says`}
          >
            <svg viewBox="-28 -64 56 74" aria-hidden="true">
              <Avatar x={0} y={0} look={world.guide.look} />
            </svg>
            <p>
              <b>
                {world.guide.name} · {world.guide.role}
              </b>
              {lines[line]}
            </p>
            <span>
              {lines.length > 1 && (
                <button onClick={() => setLine((line + 1) % lines.length)}>
                  {line < lines.length - 1 ? "Next ▸" : "Again ↺"}
                </button>
              )}
              <button
                aria-label="Close guide"
                onClick={() => setGuideOpen(false)}
              >
                <X size={13} />
              </button>
            </span>
          </div>
        )}
      </div>
      <div className="gw-right">
        {open ? (
          <>
            <a className="gw-boardlink" href={href(lesson.id, "lesson")}>
              <ArrowLeft size={15} /> Mission board
            </a>
            {children}
          </>
        ) : (
          <nav className="gw-board" aria-label="Mission board">
            <h2>Mission board</h2>
            <ol>
              {spots.map((s) => {
                const a = activityOf(s.id),
                  done = solved.includes(s.id);
                return (
                  <li key={s.id} className={done ? "is-done" : ""}>
                    <a href={href(lesson.id, "lesson", s.id)}>
                      <span className="gw-pin" aria-hidden="true">
                        {s.icon}
                      </span>
                      <span>
                        <b>
                          {a.tag}. {a.title}
                        </b>
                        <small>
                          {s.label} · {a.minutes} min · {a.grouping}
                          {a.optional ? " · optional" : ""}
                        </small>
                        <em>
                          {episode
                            ? `${a.blocks.length} small ${a.blocks.length === 1 ? "task" : "tasks"}`
                            : a.doing}
                        </em>
                      </span>
                      <i>{done ? "✓ Done" : "Enter ▸"}</i>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
      </div>
    </div>
  );
}

function Flag({ x, y, z }: { x: number; y: number; z: number }) {
  const base = project(x, y, z),
    tip = project(x, y, z + 1.1);
  return (
    <g aria-hidden="true">
      <line
        x1={base.x}
        y1={base.y}
        x2={tip.x}
        y2={tip.y}
        stroke="#333"
        strokeWidth={2}
      />
      <polygon
        points={`${tip.x},${tip.y} ${tip.x + 16},${tip.y + 5} ${tip.x},${tip.y + 10}`}
        fill="#ffd166"
        stroke="#b8860b"
      />
    </g>
  );
}
function SpotStage({ s, lit, band }: { s: Spot; lit: boolean; band: string }) {
  const f = project(s.x + s.w / 2, s.y + s.d, s.h + 0.15);
  return (
    <g aria-hidden="true">
      {lit &&
        [0.25, 0.75].map((k) => {
          const l = project(s.x + s.w * k, s.y + s.d / 2, s.h);
          const t = project(s.x + s.w * k, s.y - 0.5, s.h + 4);
          return (
            <polygon
              key={k}
              points={`${t.x - 4},${t.y} ${t.x + 4},${t.y} ${l.x + 26},${l.y} ${l.x - 26},${l.y}`}
              fill="#fff3b0"
              opacity={0.35}
            />
          );
        })}
      {band && (
        <g>
          <rect
            x={f.x - 70}
            y={f.y - 58}
            width={140}
            height={20}
            rx={4}
            fill="#111"
            stroke="#ffd166"
          />
          <text x={f.x} y={f.y - 44} textAnchor="middle" className="gw-marquee">
            {band.slice(0, 24)}
          </text>
        </g>
      )}
    </g>
  );
}
function ScreenText({
  s,
  text,
  dark,
  red,
}: {
  s: Spot;
  text: string;
  dark?: boolean;
  red?: boolean;
}) {
  if (!text) return null;
  const p = project(s.x + s.w / 2, s.y + s.d, s.h * 0.55);
  return (
    <text
      x={p.x - 8}
      y={p.y}
      textAnchor="middle"
      className={`gw-screen${dark ? " is-dark" : ""}${red ? " is-red" : ""}`}
    >
      {text.slice(0, 18)}
    </text>
  );
}
