import { createContext } from "react";

export interface PaperQuestion {
  id?: string;
  statement?: string;
  parts?: string[];
  choiceBwParts?: boolean;
  waterMark?: string;
}

export interface ParaphraseStanzaQuestion extends PaperQuestion {
  stanzas: string[];
}

export interface PassageBasedQuestions extends PaperQuestion {
  subQuestions: string[];
}

export interface McqPaperQuestion extends PaperQuestion {
  options?: string[];
}

interface BaseQuestionBlock {
  id?: string;
  marks: string;
  instruction: string;
}

export interface McqQuestionBlock extends BaseQuestionBlock {
  type: "mcq-questions";
  questions: McqPaperQuestion[];
}

export interface ShortQuestionBlock extends BaseQuestionBlock {
  type: "short-questions";
  questions: PaperQuestion[];
}

export interface LongQuestionBlock extends BaseQuestionBlock {
  type: "long-questions";
  questions: PaperQuestion[];
}

export interface StanzaQuestionBlock extends BaseQuestionBlock {
  type: "stanza-questons";
  questions: ParaphraseStanzaQuestion[];
}

export interface PassageBasedQuestionsBlock extends BaseQuestionBlock {
  type: "passage-based-questions";
  questions: PassageBasedQuestions[];
}

export type PaperBlock =
  | McqQuestionBlock
  | ShortQuestionBlock
  | LongQuestionBlock
  | StanzaQuestionBlock
  | PassageBasedQuestionsBlock

export interface PaperSection {
  id?: string;
  title: string;
  marks?: string;
  blocks: PaperBlock[];
}

export interface Paper {
  title: string;
  marks: string;
  time: string;
  isUrdu?: boolean;
  sections: PaperSection[];
  waterMark: string;
}

export interface PaperContextType {
  paper: Paper;
  setPaper: React.Dispatch<React.SetStateAction<Paper>>;
}

const PaperContext = createContext<PaperContextType | null>(null);

export default PaperContext;