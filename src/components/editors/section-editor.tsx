import { FaRegEdit, FaRegTrashAlt } from "react-icons/fa";
import BlockForm from "../forms/block-form";
import SectionForm from "../forms/section-form";
import type { Paper, PaperBlock, PaperSection } from "../../context/paper.context";
import { useState } from "react";
import BlockEditor from "./block-editor";
import { updateSection } from "../../lib/utility-functions"


function SectionEditor({
  section,
  sectionIndex,
  setPaper,
}: {
  section: PaperSection;
  sectionIndex: number;
  setPaper: React.Dispatch<React.SetStateAction<Paper>>;
}) {
  const [addingBlock, setAddingBlock] = useState(false);
  const [editingSection, setEditingSection] = useState(false);

  function removeSection() {
    if (
      !window.confirm("Delete this section and all its blocks and questions?")
    ) {
      return;
    }
    setPaper((currentPaper) => ({
      ...currentPaper,
      sections: currentPaper.sections.filter(
        (_, index) => index !== sectionIndex,
      ),
    }));
  }

  function addBlock(block: PaperBlock) {
    updateSection(setPaper, sectionIndex, (currentSection) => ({
      ...currentSection,
      blocks: [...currentSection.blocks, block],
    }));
    setAddingBlock(false);
  }

  function saveSection(updatedSection: PaperSection) {
    updateSection(setPaper, sectionIndex, () => updatedSection);
    setEditingSection(false);
  }

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <div className="flex items-center gap-3">
          {!editingSection && (
            <>
              <h2 className="text-lg font-semibold text-slate-800">
                {section.title}
              </h2>
              {section.marks && (
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
                  {section.marks} marks
                </span>
              )}
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEditingSection((editing) => !editing)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            aria-label={`Edit ${section.title}`}
            title="Edit section details"
          >
            <FaRegEdit aria-hidden="true" size={16} />
          </button>
          <button
            type="button"
            onClick={removeSection}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            aria-label={`Delete ${section.title}`}
            title="Delete section"
          >
            <FaRegTrashAlt aria-hidden="true" size={15} />
          </button>
        </div>
      </header>

      <div className="space-y-4 p-4 sm:p-5">
        {editingSection && (
          <SectionForm
            initialSection={section}
            onSave={saveSection}
            onCancel={() => setEditingSection(false)}
          />
        )}
        {section.blocks.map((block, blockIndex) => (
          <BlockEditor
            key={block.id ?? blockIndex}
            block={block}
            sectionIndex={sectionIndex}
            blockIndex={blockIndex}
            setPaper={setPaper}
          />
        ))}
        {section.blocks.length === 0 && (
          <p className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-7 text-center text-sm text-slate-500">
            No blocks yet. Add a block to start adding questions.
          </p>
        )}

        {addingBlock ? (
          <BlockForm onSave={addBlock} onCancel={() => setAddingBlock(false)} />
        ) : (
          <button
            type="button"
            onClick={() => setAddingBlock(true)}
            className="w-full rounded-lg border-2 border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
          >
            + Add block
          </button>
        )}
      </div>
    </section>
  );
}

export default SectionEditor