import { useState, type FormEvent } from "react";
import type {
  McqPaperQuestion,
  ParaphraseStanzaQuestion,
  Paper,
  PaperBlock,
  PaperQuestion,
  PaperSection,
  PassageBasedQuestions,
} from "../context/paper.context";
import usePaperContext from "../context/use-paper-context";
import SectionForm from "./forms/section-form";
import PaperDetailsForm from "./forms/paper-details-form";
import SectionEditor from "./editors/section-editor";

export type BlockType = PaperBlock["type"];
export type EditableQuestion =
  | PaperQuestion
  | McqPaperQuestion
  | ParaphraseStanzaQuestion
  | PassageBasedQuestions;


function InsertForm() {
  const { paper, setPaper } = usePaperContext();
  const [addingSection, setAddingSection] = useState(false);

  function addSection(section: PaperSection) {
    setPaper((currentPaper) => ({
      ...currentPaper,
      sections: [...currentPaper.sections, section],
    }));
    setAddingSection(false);
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-5 px-4 pb-10 pt-20 sm:px-6">
      <PaperDetailsForm paper={paper} setPaper={setPaper} />

      <div className="space-y-4">
        {paper.sections.map((section, sectionIndex) => (
          <SectionEditor
            key={section.id ?? sectionIndex}
            section={section}
            sectionIndex={sectionIndex}
            setPaper={setPaper}
          />
        ))}
      </div>

      {addingSection ? (
        <SectionForm
          onSave={addSection}
          onCancel={() => setAddingSection(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setAddingSection(true)}
          className="w-full rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
        >
          + Add section
        </button>
      )}
    </div>
  );
}

export default InsertForm;
