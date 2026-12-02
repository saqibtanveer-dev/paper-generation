import type { BlockType, EditableQuestion } from "../components/insert-form";
import type { Paper, PaperSection, ParaphraseStanzaQuestion, PassageBasedQuestions } from "../context/paper.context";

export function isParaphraseStanzaQuestion(
  question: EditableQuestion,
): question is ParaphraseStanzaQuestion {
  return (
    "stanzas" in question &&
    Array.isArray(question.stanzas) &&
    question.stanzas.every((stanza) => typeof stanza === "string")
  );
}

export function isPassageBasedQuestion(
  question: EditableQuestion,
): question is PassageBasedQuestions {
  return (
    "subQuestions" in question &&
    Array.isArray(question.subQuestions) &&
    question.subQuestions.every(
      (subQuestion) => typeof subQuestion === "string",
    )
  );
}

export function createId() {
  return globalThis.crypto.randomUUID();
}

export function isBlockType(value: string): value is BlockType {
  return (
    value === "mcq-questions" ||
    value === "short-questions" ||
    value === "long-questions" ||
    value === "stanza-questons" ||
    value === "passage-based-questions"
  );
}


export function updateSection(
  setPaper: React.Dispatch<React.SetStateAction<Paper>>,
  sectionIndex: number,
  update: (section: PaperSection) => PaperSection,
) {
  setPaper((currentPaper) => ({
    ...currentPaper,
    sections: currentPaper.sections.map((section, index) =>
      index === sectionIndex ? update(section) : section,
    ),
  }));
}

export const fieldClassName =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100";