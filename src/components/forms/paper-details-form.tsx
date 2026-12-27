import type { Paper } from "../../context/paper.context";
import { fieldClassName } from "../../lib/utility-functions";

function PaperDetailsForm({
  paper,
  setPaper,
}: {
  paper: Paper;
  setPaper: React.Dispatch<React.SetStateAction<Paper>>;
}) {
  function updateField(field: "title" | "time" | "marks" | "waterMark", value: string) {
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
        <label htmlFor="">
          <input type="text" placeholder="FAITH HORIZON" value={paper.waterMark} onChange={e => updateField("waterMark", e.currentTarget.value )} />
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
        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50">
          <input
            type="checkbox"
            name="isUrdu"
            id="isUrdu"
            checked={paper.isUrdu ?? false}
            onChange={(event) => {
              const isUrdu = event.currentTarget.checked;
              setPaper((currentPaper) => ({
                ...currentPaper,
                isUrdu,
              }));
            }}
            className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-indigo-600 focus:ring-2 focus:ring-indigo-500"
          />
          <span>Urdu</span>
        </label>
      </div>
    </section>
  );
}

export default PaperDetailsForm;
