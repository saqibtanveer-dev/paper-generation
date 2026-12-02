import { useState, type FormEvent } from "react";
import type { PaperSection } from "../../context/paper.context";
import { fieldClassName, createId } from "../../lib/utility-functions";

function SectionForm({
  initialSection,
  onSave,
  onCancel,
}: {
  initialSection?: PaperSection;
  onSave: (section: PaperSection) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initialSection?.title ?? "");
  const [marks, setMarks] = useState(initialSection?.marks ?? "");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Enter a section title.");
      return;
    }

    onSave({
      id: initialSection?.id ?? createId(),
      title: trimmedTitle,
      ...(marks.trim() ? { marks: marks.trim() } : {}),
      blocks: initialSection?.blocks ?? [],
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 sm:grid-cols-[1fr_160px_auto] sm:items-end"
    >
      <label className="block text-sm font-medium text-slate-700">
        Section title
        <input
          autoFocus
          required
          value={title}
          onChange={(event) => {
            setTitle(event.currentTarget.value);
            setError("");
          }}
          placeholder="e.g. Section A"
          className={fieldClassName}
        />
      </label>
      <label className="block text-sm font-medium text-slate-700">
        Section marks (optional)
        <input
          type="number"
          min="0"
          step="1"
          value={marks}
          onChange={(event) => setMarks(event.currentTarget.value)}
          placeholder="e.g. 15"
          className={fieldClassName}
        />
      </label>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-11 rounded-lg bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          {initialSection ? "Save changes" : "Save section"}
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600 sm:col-span-3">
          {error}
        </p>
      )}
    </form>
  );
}

export default SectionForm;