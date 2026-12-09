import { useState, type FormEvent } from "react";
import { type BlockType, type EditableQuestion } from "../insert-form";
import { createId, isPassageBasedQuestion } from "../../lib/utility-functions";

function QuestionForm({
  blockType,
  initialQuestion,
  onSave,
  onCancel,
}: {
  blockType: BlockType;
  initialQuestion?: EditableQuestion;
  onSave: (question: EditableQuestion) => void;
  onCancel: () => void;
}) {
  const [statement, setStatement] = useState(initialQuestion?.statement ?? "");
  const [options, setOptions] = useState(
    blockType === "mcq-questions" &&
      initialQuestion &&
      "options" in initialQuestion
      ? [...(initialQuestion.options ?? []), "", "", "", ""].slice(0, 4)
      : ["", "", "", ""],
  );
  const [error, setError] = useState("");
  const [stanzas, setStanzas] = useState<string[]>(
    initialQuestion && "stanzas" in initialQuestion
      ? [...initialQuestion.stanzas]
      : ["", ""],
  );
  const [subQuestions, setSubQuestions] = useState<string[]>(
    initialQuestion &&
      "subQuestions" in initialQuestion &&
      Array.isArray(initialQuestion.subQuestions) &&
      initialQuestion.subQuestions.every(
        (subQuestion) => typeof subQuestion === "string",
      )
      ? [...initialQuestion.subQuestions]
      : [""],
  );

  const [alternativeQuestions, setAlternativeQuestions] = useState<string[]>(
    initialQuestion?.parts ? [...initialQuestion.parts] : [],
  );
  const [choiceBetween, setChoiceBetween] = useState(
    initialQuestion?.choiceBwParts ?? false,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedStatement = statement.trim();
    if (!trimmedStatement && !isPassageBasedQuestion({statement: statement, subQuestions: subQuestions})) {
      setError(
        blockType === "passage-based-questions"
          ? "Enter the passage text."
          : "Enter the question statement.",
      );
      return;
    }

    if (blockType === "long-questions") {
      const trimmedAlternativeQuestions = alternativeQuestions.map((question) =>
        question.trim(),
      );
      if (trimmedAlternativeQuestions.some((question) => !question)) {
        setError("Fill in each alternative question or remove it.");
        return;
      }

      onSave({
        id: initialQuestion?.id ?? createId(),
        statement: trimmedStatement,
        choiceBwParts: choiceBetween,
        ...(trimmedAlternativeQuestions.length > 0
          ? { parts: trimmedAlternativeQuestions }
          : {}),
      });
      return;
    }

    if (blockType === "mcq-questions") {
      const trimmedOptions = options.map((option) => option.trim());
      if (trimmedOptions.some((option) => !option)) {
        setError("Fill in all four answer options.");
        return;
      }
      onSave({
        id: initialQuestion?.id ?? createId(),
        statement: trimmedStatement,
        options: trimmedOptions,
      });
      return;
    }

    if (blockType === "stanza-questons") {
      const trimmedStanzas = stanzas.map((stanza) => stanza.trim());
      if (trimmedStanzas.some((stanza) => !stanza)) {
        setError("Fill in every stanza.");
        return;
      }
      onSave({
        id: initialQuestion?.id ?? createId(),
        statement: trimmedStatement,
        stanzas: trimmedStanzas,
      });
      return;
    }

    if (blockType === "passage-based-questions") {
      const trimmedSubQuestions = subQuestions.map((question) =>
        question.trim(),
      );
      if (
        trimmedSubQuestions.length === 0 ||
        trimmedSubQuestions.some((question) => !question)
      ) {
        setError("Add at least one passage question and fill in each one.");
        return;
      }

      onSave({
        id: initialQuestion?.id ?? createId(),
        statement: trimmedStatement,
        subQuestions: trimmedSubQuestions,
      });
      return;
    }

    onSave({
      id: initialQuestion?.id ?? createId(),
      statement: trimmedStatement,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 space-y-3 rounded-lg border border-indigo-200 bg-indigo-50/50 p-4"
    >
      <label className="block text-sm font-medium text-slate-700">
        {blockType === "passage-based-questions"
          ? "Passage text"
          : blockType === "long-questions"
            ? "Question / first choice"
            : "Question"}
        <textarea
          autoFocus
          rows={blockType === "passage-based-questions" ? 6 : 2}
          value={statement}
          onChange={(event) => {
            setStatement(event.currentTarget.value);
            setError("");
          }}
          placeholder={
            blockType === "passage-based-questions"
              ? "Paste or write the passage students will read"
              : blockType === "long-questions"
                ? "Write the question; add another choice below to show OR"
                : "Write the question"
          }
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100"
        />
      </label>

      {blockType === "passage-based-questions" && (
        <p className="-mt-2 text-sm text-slate-500">
          This passage is shown once, followed by its related questions.
        </p>
      )}

      {blockType === "mcq-questions" && (
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-2 text-sm font-medium text-slate-700">
            Answer options (all four required)
          </legend>
          {options.map((option, index) => (
            <label
              key={index}
              className="flex items-center gap-2 text-sm text-slate-600"
            >
              <span className="font-semibold">
                {String.fromCharCode(65 + index)}.
              </span>
              <input
                required
                value={option}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  setError("");
                  setOptions((currentOptions) =>
                    currentOptions.map((currentOption, optionIndex) =>
                      optionIndex === index ? value : currentOption,
                    ),
                  );
                }}
                placeholder={`Option ${index + 1}`}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100"
              />
            </label>
          ))}
        </fieldset>
      )}

      {blockType === "stanza-questons" && (
        <fieldset className="grid gap-3">
          <legend className="mb-2 text-sm font-medium text-slate-700">
            Stanzas
          </legend>
          <div className="grid grid-cols-2 gap-3">
            {stanzas.map((stanza, stanzaIndex) => (
              <div
                key={stanzaIndex}
                className="col-span-1 rounded-lg border border-slate-200 bg-white p-3"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor={`stanza-${stanzaIndex}`}
                    className="text-sm font-semibold text-slate-700"
                  >
                    Stanza {stanzaIndex + 1}
                  </label>
                  {stanzas.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setStanzas((currentStanzas) =>
                          currentStanzas.filter(
                            (_, index) => index !== stanzaIndex,
                          ),
                        )
                      }
                      className="text-xs font-semibold text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <textarea
                  id={`stanza-${stanzaIndex}`}
                  required
                  rows={3}
                  value={stanza}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    setError("");
                    setStanzas((currentStanzas) =>
                      currentStanzas.map((currentStanza, index) =>
                        index === stanzaIndex ? value : currentStanza,
                      ),
                    );
                  }}
                  placeholder={`Enter stanza ${stanzaIndex + 1}`}
                  className="w-full resize-y rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setStanzas((currentStanzas) => [...currentStanzas, ""])
            }
            className="justify-self-start rounded-lg border border-indigo-200 px-3 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
          >
            + Add stanza
          </button>
        </fieldset>
      )}

      {blockType === "passage-based-questions" && (
        <fieldset className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <legend className="text-sm font-semibold text-slate-800">
                Questions about this passage
              </legend>
              <p className="mt-1 text-sm text-slate-500">
                Add the questions students should answer after reading.
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {subQuestions.length}{" "}
              {subQuestions.length === 1 ? "question" : "questions"}
            </span>
          </div>

          <div className="space-y-3">
            {subQuestions.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-sm text-slate-500">
                No questions added yet.
              </p>
            ) : (
              subQuestions.map((question, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 sm:p-4"
                >
                  <span className="mt-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor={`passage-question-${index}`}
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
                    >
                      Question {index + 1}
                    </label>
                    <input
                      id={`passage-question-${index}`}
                      type="text"
                      required
                      value={question}
                      onChange={(event) => {
                        const value = event.currentTarget.value;
                        setError("");
                        setSubQuestions((currentQuestions) =>
                          currentQuestions.map(
                            (currentQuestion, currentIndex) =>
                              currentIndex === index ? value : currentQuestion,
                          ),
                        );
                      }}
                      placeholder="Enter a question about the passage"
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setSubQuestions((questions) =>
                        questions.filter(
                          (_, currentIndex) => currentIndex !== index,
                        ),
                      );
                    }}
                    aria-label={`Remove question ${index + 1}`}
                    className="mt-6 shrink-0 rounded-lg px-2.5 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-200"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setError("");
              setSubQuestions((questions) => [...questions, ""]);
            }}
            className="rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            + Add question
          </button>
        </fieldset>
      )}

      {blockType === "long-questions" && (
        <fieldset className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
          <legend className="px-1 text-sm font-semibold text-slate-800">
            Alternative choices (optional)
          </legend>
          <p className="text-sm text-slate-500">
            The question above is the first part. Add another choice to show
            another part and check choice between to have OR option in the paper.
          </p>
          {alternativeQuestions.map((question, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <label
                htmlFor={`long-question-${index}`}
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Part {index + 2}
              </label>
              <button
                type="button"
                onClick={() => {
                  setAlternativeQuestions((questions) =>
                    questions.filter((_, cIdx) => index !== cIdx),
                  );
                }}
                className="mb-2 inline-flex items-center rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-200"
              >
                Remove
              </button>
              <textarea
                id={`long-question-${index}`}
                rows={3}
                value={question}
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  setError("");
                  setAlternativeQuestions((questions) =>
                    questions.map((currentQuestion, questionIndex) =>
                      questionIndex === index ? value : currentQuestion,
                    ),
                  );
                }}
                placeholder="Write the alternative question"
                className="w-full resize-y rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => {
              setError("");
              setAlternativeQuestions((questions) => [...questions, ""]);
            }}
            className="rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            + Add Part
          </button>
          <label
            htmlFor="choiceBetween"
            className="flex items-center gap-2 text-sm text-slate-700"
          >
            <input
              type="checkbox"
              name="choiceBetween"
              id="choiceBetween"
              checked={choiceBetween}
              onChange={(event) =>
                setChoiceBetween(event.currentTarget.checked)
              }
            />
            Show OR between parts
          </label>
        </fieldset>
      )}

      <div className="flex justify-end gap-2">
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
          Save question
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}

export default QuestionForm;