// Question bank schema. The bank is served to signed-in users by the
// `getBank` callable and the open questions' rubrics are read by `gradeAnswer`,
// so this file is the single contract between content, server and client.

import type { Idea } from "./ideas.js";

export type TopicId =
  | "opiskelu"
  | "anatomia"
  | "aarihermosto"
  | "aivot"
  | "kehitys"
  | "hermosolu"
  | "neuromodulaatio"
  | "menetelmat"
  | "nako-radat"
  | "nakoaivokuori"
  | "kuulo-tunto"
  | "havainto"
  | "tarkkaavaisuus"
  | "tyomuisti"
  | "pitkakestoinen-muisti"
  | "muistivirheet"
  | "kasitteet"
  | "kieli"
  | "ongelmanratkaisu"
  | "tunteet"
  | "uni";

export interface Topic {
  id: TopicId;
  name: string;
  /** Short description shown in the topic picker. */
  description: string;
  /** Heading the topic is grouped under in the topic picker; one of `parts` in topics.ts. */
  part: string;
}

interface QuestionBase {
  /** Stable id, `<topic>-<nn>`. Never reuse or renumber: progress is keyed on it. */
  id: string;
  topic: TopicId;
  /** 1 = basic fact, 2 = understanding, 3 = application/comparison. */
  level: 1 | 2 | 3;
  /** The ideas in ideas.ts that the question asks about; what a student needs to answer it, not what its wrong options mention. */
  ideas: Idea[];
  /** The question as shown to the student, in Finnish. */
  prompt: string;
  /** Shown after answering: why the answer is what it is, 1-3 sentences. */
  explanation: string;
  /**
   * Where the content comes from. "Luentomuistiinpanot" for the student's own
   * notes; otherwise a verifiable citation (author, year, title/journal).
   */
  sources: string[];
}

/** Single choice. Options are shuffled at display time. */
export interface McQuestion extends QuestionBase {
  type: "mc";
  options: string[];
  /** Index into `options` of the correct option. */
  correct: number;
}

/**
 * True/false statement; `prompt` is the statement. Don't add new ones: a coin
 * flip gets half of them right, so they say little about what the student knows.
 */
export interface TfQuestion extends QuestionBase {
  type: "tf";
  answer: boolean;
}

/** Put items in order; `items` is the correct order, shuffled at display into any other order. */
export interface OrderQuestion extends QuestionBase {
  type: "order";
  items: string[];
}

/** Match each left term to its right counterpart. 3-5 pairs; both columns are shuffled at display. */
export interface MatchQuestion extends QuestionBase {
  type: "match";
  pairs: [string, string][];
}

/** Free-text answer, graded by the LLM against the rubric. */
export interface OpenQuestion extends QuestionBase {
  type: "open";
  /** A model answer of 1-4 sentences, shown after grading. */
  modelAnswer: string;
  /** 2-4 points a full-credit answer must contain; the grader's rubric. */
  keyPoints: string[];
}

export type Question =
  | McQuestion
  | TfQuestion
  | OrderQuestion
  | MatchQuestion
  | OpenQuestion;
