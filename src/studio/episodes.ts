import type { Lesson, Step } from "../lesson";
import type { Studio, Activity } from "./types";
export type EpisodeLook = "pancakes" | "spider" | "butterfly";
const settings: Record<EpisodeLook, { name: string; tagline: string }> = {
  pancakes: {
    name: "Pancake Kitchen",
    tagline: "Watch, mix the story and explain.",
  },
  spider: {
    name: "Spider Garden",
    tagline: "Look carefully, ask questions and be kind.",
  },
  butterfly: {
    name: "Butterfly Meadow",
    tagline: "Follow the story and share your ideas.",
  },
};
/** Reuse the verified source steps and questions, rather than author a second answer key. */
export function episodeStudio(lesson: Lesson, look: EpisodeLook): Studio {
  const activities: Activity[] = [];
  for (const original of lesson.steps) {
    let activity = activities.at(-1);
    if (!activity || activity.title !== original.phase) {
      activity = {
        id: "story-" + original.id,
        tag: String(activities.length + 1),
        title: original.phase,
        doing: "One step at a time. Say what you notice, then try the task.",
        minutes: original.kind === "video" ? 5 : 3,
        grouping: "class / pairs",
        blocks: [],
        teacher:
          "Use the verified episode questions. Let children talk before revealing. Discussion and creative responses are ungraded.",
      };
      activities.push(activity);
    }
    const steps: Step[] =
      original.kind === "discuss" && original.prompts.length > 1
        ? original.prompts.map((prompt) => ({ ...original, prompts: [prompt] }))
        : [original];
    steps.forEach((step, i) => {
      const clean = { ...step };
      if (original.id === "intro") clean.title = "Your story mission";
      if (clean.kind === "video" && look === "pancakes") clean.end = 285;
      activity!.blocks.push({
        id: "episode-" + original.id + "-" + i,
        kind: "lesson-step",
        step: clean,
      });
    });
  }
  return {
    look,
    ...settings[look],
    label: "Story explorers · one task at a time",
    activities,
  };
}
