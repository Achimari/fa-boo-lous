import type { Lesson, Step } from "../lesson";
import type { Activity, Block } from "./types";
export type ActivityFrame = {
  id: string;
  block: Block;
  part?: number;
  title: string;
};
const names: Record<Block["kind"], string> = {
  branch: "Choose and discover",
  roles: "Read your role",
  check: "Check the evidence",
  budget: "Make your choices",
  evidence: "Reveal the evidence",
  sort: "Sort the ideas",
  negotiate: "Try the conversation",
  make: "Create your response",
  reveal: "Make a discovery",
  order: "Put it in order",
  surprise: "Respond to the surprise",
  clock: "Practise aloud",
  retrieval: "Practise the words",
  video: "Watch and notice",
  film: "Watch the scene",
  bluff: "Find the mismatch",
  desk: "Build the forecast",
  broadcast: "Go live",
  feed: "Explore the feed",
  avatar: "Style your avatar",
  peer: "Listen and respond",
  "lesson-step": "Your next step",
  "story-quiz": "Read the story · choose an answer",
};
export function activityFrames(
  activity: Activity,
  lesson: Lesson,
): ActivityFrame[] {
  return activity.blocks.flatMap((block) => {
    const n =
      block.kind === "check"
        ? block.questions.length
        : block.kind === "sort"
          ? Math.ceil(block.items.length / 3)
          : block.kind === "make"
            ? Math.ceil(block.fields.length / 3)
            : block.kind === "retrieval"
              ? Math.ceil((lesson.review?.items.length ?? 1) / 3)
              : 1;
    return Array.from({ length: Math.max(1, n) }, (_, i) => ({
      id: block.id + "~" + i,
      block,
      part: n > 1 ? i : undefined,
      title:
        block.kind === "lesson-step"
          ? block.step.title
          : n > 1
            ? `${names[block.kind]} · ${i + 1} of ${n}`
            : names[block.kind],
    }));
  });
}
export const frameAddress = (activity: Activity, frame: ActivityFrame) =>
  `${activity.id}~${frame.id}`;

/** A presentation's story/episode step opens the matching focused block. */
export function blockMatchesStep(block: Block, step: Step): boolean {
  if (block.kind === "story-quiz")
    return step.id === block.question.id || step.id === block.id + "-scene";
  return (
    block.kind === "lesson-step" &&
    block.step.id === step.id &&
    (step.kind !== "discuss" ||
      block.step.kind !== "discuss" ||
      block.step.prompts[0] === step.prompts[0])
  );
}
