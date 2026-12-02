import type { Source } from "../lesson";
import { FORMAT_INFO } from "./MemeFrame";
import type { Studio } from "./types";

/** Honest credit record: the template page each redrawn format is based on, and how it is used. */
export function memeSources(studio: Studio): Source[] {
  return studio.activities.filter((a) => a.meme).map((a) => {
    const m = a.meme!, f = FORMAT_INFO[m.format];
    return {
      label: `Meme format: ${f.name} · activity ${a.tag} (${a.title})`, url: f.source,
      supports: `${m.role}. ${m.challenge ? "Students write the captions." : `Original caption: “${m.panels.join(" / ")}”.`} Original HTML/emoji redraw of the layout; the template image and its characters are not reused (rights not established by the template listing). Reference checked 21 November 2026.`,
    };
  });
}
