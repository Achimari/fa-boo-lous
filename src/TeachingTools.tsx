import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Mic, Smartphone, Wrench } from "lucide-react";
import { load, save } from "./lesson";
import { voiceMemes } from "./voice-words";

/**
 * Classroom tools (split-screen video, voice memes) live behind one "Tools" button in the lesson
 * header instead of floating over the page. Open tools dock beside or below the lesson and the
 * page makes room for them (split-screen.css, voice-memes.css), so they never cover the task.
 */
export const SPLIT_KEY = "faboolous-split-v1";
type Tools = { split: boolean; voice: boolean };
let state: Tools = { split: load(SPLIT_KEY, { on: false }).on === true, voice: false };
const subs = new Set<() => void>();

export function setTools(patch: Partial<Tools>) {
  // Split screen remembers whether it was on; saved only when the teacher changes it.
  if (patch.split !== undefined && patch.split !== state.split) save(SPLIT_KEY, { ...load(SPLIT_KEY, {}), on: patch.split });
  state = { ...state, ...patch };
  subs.forEach((f) => f());
}
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};
export const useTools = () => useSyncExternalStore(subscribe, () => state);
/** After a tool closes, keyboard focus goes back to the button that opened it. */
export const focusToolsTrigger = () => requestAnimationFrame(() => document.querySelector<HTMLElement>("[data-tools-trigger]")?.focus());

export function ToolsMenu({ lessonId }: { lessonId: string }) {
  const tools = useTools();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const voice = !!voiceMemes[lessonId];
  const on = [tools.split && "split screen", voice && tools.voice && "voice memes"].filter(Boolean);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    addEventListener("pointerdown", away);
    return () => removeEventListener("pointerdown", away);
  }, [open]);
  const pick = (patch: Partial<Tools>, focusPanel?: string[]) => {
    flushSync(() => {
      setTools(patch);
      setOpen(false);
    });
    // The voice panel's next step is the microphone switch, so focus moves there; otherwise back to Tools.
    // Selectors are tried in order (a selector list would pick whichever comes first in the page).
    const target = focusPanel?.map((s) => document.querySelector<HTMLElement>(s)).find(Boolean);
    (target ?? trigger.current)?.focus();
  };
  return (
    <div
      className="cp-tools lx-noprint"
      ref={wrap}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        e.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <button ref={trigger} type="button" className="lx-tool cp-tools-trigger" data-tools-trigger aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} aria-label={on.length ? `Tools (${on.join(" and ")} on)` : "Tools"} title="Classroom tools">
        <Wrench size={18} aria-hidden="true" />
        <span>Tools</span>
        {on.length > 0 && <i className="cp-tools-dot" aria-hidden="true" />}
      </button>
      {open && (
        <div className="cp-tools-pop" id={id}>
          <p className="cp-tools-title">Classroom tools</p>
          <button type="button" aria-pressed={tools.split} onClick={() => pick({ split: !tools.split })}>
            <Smartphone size={18} aria-hidden="true" />
            <span>
              <b>Split screen</b>
              <small>{tools.split ? "On: a looping clip beside the lesson" : "A looping clip beside the lesson"}</small>
            </span>
          </button>
          {voice && (
            <button type="button" aria-pressed={tools.voice} onClick={() => pick({ voice: !tools.voice }, tools.voice ? undefined : [".vm-panel .vm-mic", ".vm-panel .vm-words button"])}>
              <Mic size={18} aria-hidden="true" />
              <span>
                <b>Voice memes</b>
                <small>The microphone stays off until you switch it on</small>
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
