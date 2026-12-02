import { useState, type FormEvent } from "react";
import type { PaperBlock } from "../../context/paper.context";
import { type BlockType } from "../insert-form";
import { createId, fieldClassName, isBlockType } from "../../lib/utility-functions"

function BlockForm({
  initialBlock,
  onSave,
  onCancel,
}: {
  initialBlock?: PaperBlock;
  onSave: (block: PaperBlock) => void;
  onCancel: () => void;
}) {
  const [type, setType] = useState<BlockType>(
    initialBlock?.type ?? "short-questions",
  );
  const [instruction, setInstruction] = useState(
    initialBlock?.instruction ?? "",
  );
  const [marks, setMarks] = useState(initialBlock?.marks ?? "");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedInstruction = instruction.trim();
    const trimmedMarks = marks.trim();
    if (!trimmedInstruction || !trimmedMarks) {
      setError("Enter both instructions and block marks.");
      return;
    }

    const baseBlock = {
      id: initialBlock?.id ?? createId(),
      instruction: trimmedInstruction,
      marks: trimmedMarks,
    };

    switch (type) {
      case "mcq-questions":
        onSave({
          ...baseBlock,
          type,
          questions: initialBlock?.type === type ? initialBlock.questions : [],
        });
        break;
      case "short-questions":
        onSave({
          ...baseBlock,
          type,
          questions: initialBlock?.type === type ? initialBlock.questions : [],
        });
        break;
      case "long-questions":
        onSave({
          ...baseBlock,
          type,
          questions: initialBlock?.type === type ? initialBlock.questions : [],
        });
        break;
      case "stanza-questons":
        onSave({
          ...baseBlock,
          type,
          questions: initialBlock?.type === type ? initialBlock.questions : [],
        });
        break;
      case "passage-based-questions":
        onSave({
          ...baseBlock,
          type,
          questions: initialBlock?.type === type ? initialBlock.questions : [],
        });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 grid gap-4 rounded-lg border border-indigo-200 bg-indigo-50/50 p-4 sm:grid-cols-2"
    >
      <label className="block text-sm font-medium text-slate-700">
        Question type
        <select
          value={type}
          disabled={Boolean(initialBlock?.questions.length)}
          onChange={(event) => {
            const value = event.currentTarget.value;
            if (isBlockType(value)) setType(value);
          }}
          className={fieldClassName}
        >
          <option value="mcq-questions">Multiple choice</option>
          <option value="short-questions">Short answer</option>
          <option value="long-questions">Long answer</option>
          <option value="stanza-questons">Stanza questions</option>
          <option value="passage-based-questions">Passage-based questions</option>
        </select>
        {Boolean(initialBlock?.questions.length) && (
          <span className="mt-1 block text-xs font-normal text-slate-500">
            Question type cannot change while this block contains questions.
          </span>
        )}
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Block marks
        <input
          required
          type="number"
          min="0"
          step="1"
          value={marks}
          onChange={(event) => setMarks(event.currentTarget.value)}
          placeholder="e.g. 10"
          className={fieldClassName}
        />
      </label>
      <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
        Instructions
        <input
          required
          value={instruction}
          onChange={(event) => {
            setInstruction(event.currentTarget.value);
            setError("");
          }}
          placeholder="e.g. Attempt any five questions"
          className={fieldClassName}
        />
      </label>
      <div className="flex justify-end gap-2 sm:col-span-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-10 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-10 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          {initialBlock ? "Save changes" : "Save block"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600 sm:col-span-2">
          {error}
        </p>
      )}
    </form>
  );
}

export default BlockForm;