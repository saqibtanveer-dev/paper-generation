import type { Paper } from "../../context/paper.context";
import { fieldClassName } from "../../lib/utility-functions";

function PaperDetailsForm({
  paper,
  setPaper,
}: {
  paper: Paper;
  setPaper: React.Dispatch<React.SetStateAction<Paper>>;
}) {
  function updateField(field: "title" | "time" | "marks", value: string) {
    setPaper((currentPaper) => ({ ...currentPaper, [field]: value }));
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h1 className="mb-4 text-xl font-bold text-slate-900">Paper details</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-medium text-slate-700 sm:col-span-3">
          Paper title
          <input
            value={paper.title}
            onChange={(event) =>
              updateField("title", event.currentTarget.value)
            }
            placeholder="Enter paper title"
            className={fieldClassName}
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Time
          <input
            value={paper.time}
            onChange={(event) => updateField("time", event.currentTarget.value)}
            placeholder="e.g. 1 hour"
            className={fieldClassName}
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Total marks
          <input
            type="number"
            min="0"
            step="1"
            value={paper.marks}
            onChange={(event) =>
              updateField("marks", event.currentTarget.value)
            }
            placeholder="e.g. 50"
            className={fieldClassName}
          />
        </label>
      </div>
    </section>
  );
}

export default PaperDetailsForm