import type { Step, Question } from "../lesson";
import type { PlaceWeather } from "./logic";

/**
 * Studio lessons: an activity-based lesson made of small, typed blocks.
 * Content, scenarios and answer keys live in lesson data; components only render and check them.
 */

/** Original meme layouts. They recreate a well-known format with our own drawing; no template image is reused. */
export type MemeFormat =
  | "chart"
  | "pointing"
  | "plan"
  | "choice"
  | "buttons"
  | "surprised"
  | "fine"
  | "distracted"
  | "brain";
export type MemeMoment = {
  format: MemeFormat;
  /** Caption text per panel (HTML text, so it stays readable and translatable). */
  panels: string[];
  /** What students do with it. */
  action: string;
  /** Students write their own panels instead of reading ours. */
  challenge?: boolean;
  /** Where it appears, for the manifest. */
  role: "hook" | "reveal" | "transition" | "caption challenge";
};

export type Option = {
  id: string;
  label: string;
  consequence: string;
  tone: "good" | "risky" | "mixed";
  words?: string[];
  art?: { emoji: string; headline: string; lines: string[]; look: string };
};
export type RoleCard = {
  id: string;
  name: string;
  icon: string;
  job: string;
  info: string[];
};
export type CheckQ = {
  id: string;
  q: string;
  options: string[];
  answer: number[];
  why: string;
  needs: string[];
};
export type BudgetItem = {
  id: string;
  label: string;
  cost: number;
  tags: string[];
  note: string;
  excludes?: string[];
  discounts?: Record<string, number>;
  flag?: string;
};
export type EvidenceCard = { id: string; text: string; points: string };
export type SortItem = { text: string; bin: number; why: string };
export type Scenario = {
  id: string;
  title: string;
  situation: string;
  responses: { text: string; feedback: string; clear: boolean }[];
  roles: [string, string];
};
export type Field = {
  id: string;
  label: string;
  hint?: string;
  lines?: number;
  options?: string[];
};
export type Surprise = {
  id: string;
  title: string;
  text: string;
  task: string;
  advice?: string;
  apply?: { place: string; set: Partial<PlaceWeather> };
};
export type Place = {
  id: string;
  name: string;
  x: number;
  y: number;
  area: string;
};
export type BluffSentence = {
  text: string;
  fix?: { options: string[]; answer: number; why: string };
};
export type BluffRound = {
  id: string;
  title: string;
  skill: string;
  reports: { id: string; anchor: string; sentences: BluffSentence[] }[];
};

export type Block = { id: string } & (
  | { kind: "branch"; prompt: string; options: Option[]; fiction?: string }
  | { kind: "roles"; intro: string; cards: RoleCard[] }
  | { kind: "check"; intro: string; questions: CheckQ[] }
  | {
      kind: "budget";
      intro: string;
      unit: string;
      budget: number;
      picks: number;
      items: BudgetItem[];
      locked?: string[];
      limits?: { tag: string; max: number; warning: string }[];
      stretch?: { budget: number; text: string };
      strategies: { name: string; items: string[]; why: string }[];
      twist?: { title: string; text: string; changes: Record<string, string> };
    }
  | {
      kind: "evidence";
      claim: string;
      verdicts: string[];
      cards: EvidenceCard[];
      fiction: string;
    }
  | { kind: "sort"; intro: string; bins: string[]; items: SortItem[] }
  | { kind: "negotiate"; scenarios: Scenario[]; phrases: string[] }
  | {
      kind: "make";
      intro: string;
      fields: Field[];
      preview?: "gig-poster" | "campaign" | "speech";
      vocab?: string[];
      checklist: string[];
      clock?: number[];
      surprises?: Surprise[];
      from?: string;
    }
  | {
      kind: "reveal";
      label: string;
      title: string;
      text: string;
      then?: string;
    }
  | {
      kind: "order";
      intro: string;
      strips: { id: string; text: string; from: string }[];
      answer: string[];
      why: string;
    }
  | { kind: "surprise"; intro: string; cards: Surprise[] }
  | { kind: "clock"; intro: string; options: number[]; checklist: string[] }
  | { kind: "retrieval" }
  | { kind: "lesson-step"; step: Step }
  | {
      kind: "story-quiz";
      title: string;
      setting: string;
      lines: { speaker: string; text: string }[];
      question: Extract<Question, { type: "choice" }>;
      ending?: string;
    }

  | {
      kind: "video";
      clips: {
        name: string;
        youtube: string;
        start: number;
        end: number;
        note: string;
      }[];
      prompt: string;
    }
  | { kind: "film"; configKey: string; prompt: string }
  | {
      kind: "bluff";
      places: Place[];
      data: Record<string, PlaceWeather>;
      rounds: BluffRound[];
    }
  | {
      kind: "desk";
      places: Place[];
      start: Record<string, PlaceWeather>;
      label: string;
    }
  | {
      kind: "broadcast";
      desk: string;
      breaking: string;
      options: number[];
      roles: string[];
    }
  | { kind: "feed" }
  | { kind: "avatar"; intro: string; reasons: string[] }
  | { kind: "peer"; intro: string; checklist: string[] }
);

export type Activity = {
  id: string;
  /** Letter or short tag on the rail, e.g. "A". */
  tag: string;
  title: string;
  /** One line: what students do. */
  doing: string;
  minutes: number;
  grouping: string;
  optional?: boolean;
  blocks: Block[];
  discuss?: string;
  vocab?: string[];
  support?: string[];
  stretch?: string;
  teacher: string;
  meme?: MemeMoment;
};

export type Studio = {
  look: "rock" | "weather" | "beauty" | "pancakes" | "spider" | "butterfly";
  name: string;
  tagline: string;
  /** Short safety/fiction label shown in the top bar. */
  label: string;
  activities: Activity[];
  /** Optional teacher material that must never delay student work (e.g. an opening speech). */
  teacherExtras?: { title: string; text: string[] }[];
};
