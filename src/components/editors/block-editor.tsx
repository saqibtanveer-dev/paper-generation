import { FaRegEdit, FaRegTrashAlt } from "react-icons/fa";
import { isParaphraseStanzaQuestion, isPassageBasedQuestion } from "../../lib/utility-functions";
import QuestionForm from "../forms/question-form";
import { type EditableQuestion } from "../insert-form";
import type { Paper, PaperBlock, PaperQuestion } from "../../context/paper.context";
import { useState } from "react";
import BlockForm from "../forms/block-form";
import { updateSection } from "../../lib/utility-functions"

function BlockEditor({
  block,
  sectionIndex,
  blockIndex,
  setPaper,
}: {
  block: PaperBlock;
  sectionIndex: number;
  blockIndex: number;
  setPaper: React.Dispatch<React.SetStateAction<Paper>>;
}) {
  const [questionForm, setQuestionForm] = useState<
    { mode: "add" } | { mode: "edit"; index: number } | null
  >(null);
  const [editingBlock, setEditingBlock] = useState(false);

  const blockTitle =
    block.type === "mcq-questions"
      ? "Multiple Choice Questions"
      : block.type === "long-questions"
        ? "Long Answer Questions"
        : block.type === "stanza-questons"
          ? "Stanza Questions"
          : block.type === "passage-based-questions"
            ? "Passage-Based Questions"
            : "Short Answer Questions";

  function saveQuestion(question: EditableQuestion) {
    updateSection(setPaper, sectionIndex, (section) => ({
      ...section,
      blocks: section.blocks.map((currentBlock, index) => {
        if (index !== blockIndex) return currentBlock;

        if (currentBlock.type === "mcq-questions") {
          if (!("options" in question)) return currentBlock;
          const questions = [...currentBlock.questions];
          if (questionForm?.mode === "edit") {
            questions[questionForm.index] = question;
          } else {
            questions.push(question);
          }
          return { ...currentBlock, questions };
        }

        if (currentBlock.type === "stanza-questons") {
          if (!isParaphraseStanzaQuestion(question)) return currentBlock;
          const questions = [...currentBlock.questions];
          if (questionForm?.mode === "edit") {
            questions[questionForm.index] = question;
          } else {
            questions.push(question);
          }

          return { ...currentBlock, questions };
        }

        if (currentBlock.type === "passage-based-questions") {
          if (!isPassageBasedQuestion(question)) return currentBlock;
          const questions = [...currentBlock.questions];
          if (questionForm?.mode === "edit") {
            questions[questionForm.index] = question;
          } else {
            questions.push(question);
          }

          return { ...currentBlock, questions };
        }

        if (currentBlock.type === "long-questions") {
          const questions = [...currentBlock.questions];
          if (questionForm?.mode === "edit") {
            questions[questionForm.index] = question;
          } else {
            questions.push(question);
          }
          return { ...currentBlock, questions };
        }

        const questions = [...currentBlock.questions];
        const nonMcqQuestion: PaperQuestion = {
          id: question.id,
          statement: question.statement,
        };
        if (questionForm?.mode === "edit") {
          questions[questionForm.index] = nonMcqQuestion;
        } else {
          questions.push(nonMcqQuestion);
        }
        return { ...currentBlock, questions };
      }),
    }));
    setQuestionForm(null);
  }

  function removeQuestion(questionIndex: number) {
    updateSection(setPaper, sectionIndex, (section) => ({
      ...section,
      blocks: section.blocks.map((currentBlock, index) => {
        if (index !== blockIndex) return currentBlock;

        switch (currentBlock.type) {
          case "mcq-questions":
            return {
              ...currentBlock,
              questions: currentBlock.questions.filter(
                (_, currentIndex) => currentIndex !== questionIndex,
              ),
            };
          case "short-questions":
            return {
              ...currentBlock,
              questions: currentBlock.questions.filter(
                (_, currentIndex) => currentIndex !== questionIndex,
              ),
            };
          case "long-questions":
            return {
              ...currentBlock,
              questions: currentBlock.questions.filter(
                (_, currentIndex) => currentIndex !== questionIndex,
              ),
            };
          case "stanza-questons":
            return {
              ...currentBlock,
              questions: currentBlock.questions.filter(
                (_, currentIndex) => currentIndex !== questionIndex,
              ),
            };
          case "passage-based-questions":
            return {
              ...currentBlock,
              questions: currentBlock.questions.filter(
                (_, currentIndex) => currentIndex !== questionIndex,
              ),
            };
        }
      }),
    }));
    setQuestionForm((current) =>
      current?.mode === "edit" && current.index === questionIndex
        ? null
        : current,
    );
  }

  function removeBlock() {
    if (!window.confirm("Delete this block and all its questions?")) return;
    updateSection(setPaper, sectionIndex, (section) => ({
      ...section,
      blocks: section.blocks.filter((_, index) => index !== blockIndex),
    }));
  }

  function saveBlock(updatedBlock: PaperBlock) {
    updateSection(setPaper, sectionIndex, (section) => ({
      ...section,
      blocks: section.blocks.map((currentBlock, index) =>
        index === blockIndex ? updatedBlock : currentBlock,
      ),
    }));
    setEditingBlock(false);
  }

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-800">{blockTitle}</h3>
          <p className="mt-1 text-sm text-slate-600">{block.instruction}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {block.marks} marks
          </span>
          <button
            type="button"
            onClick={() => setEditingBlock((editing) => !editing)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            aria-label={`Edit ${blockTitle} details`}
            title="Edit block details"
          >
            <FaRegEdit aria-hidden="true" size={16} />
          </button>
          <button
            type="button"
            onClick={removeBlock}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            aria-label={`Delete ${blockTitle} block`}
            title="Delete block"
          >
            <FaRegTrashAlt aria-hidden="true" size={15} />
          </button>
        </div>
      </div>

      {editingBlock && (
        <BlockForm
          initialBlock={block}
          onSave={saveBlock}
          onCancel={() => setEditingBlock(false)}
        />
      )}

      {block.questions.length > 0 ? (
        <ol className="mt-4 space-y-3">
          {block.questions.map((question, questionIndex) => (
            <li
              key={question.id ?? questionIndex}
              className="rounded-md border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="min-w-0 flex-1 text-left">
                  <span className="mr-2 font-semibold text-slate-400">
                    {questionIndex + 1}.
                  </span>
                  {block.type === "long-questions" &&
                    question.parts &&
                    question.parts.length > 0 &&
                    "(a) "}
                  {block.type === "passage-based-questions" ? (
                    <span className="whitespace-pre-wrap">
                      {question.statement}
                    </span>
                  ) : (
                    question.statement
                  )}
                </p>
                <div className="flex shrink-0 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setQuestionForm({ mode: "edit", index: questionIndex })
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                    aria-label={`Edit question ${questionIndex + 1}`}
                    title="Edit question"
                  >
                    <FaRegEdit aria-hidden="true" size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeQuestion(questionIndex)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                    aria-label={`Delete question ${questionIndex + 1}`}
                    title="Delete question"
                  >
                    <FaRegTrashAlt aria-hidden="true" size={15} />
                  </button>
                </div>
              </div>
              {block.type === "mcq-questions" && "options" in question && (
                <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                  {question.options?.map((option, optionIndex) => (
                    <li
                      key={optionIndex}
                      className="rounded border border-slate-200 bg-white px-3 py-2"
                    >
                      <span className="mr-2 font-semibold text-slate-400">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>
                      {option}
                    </li>
                  ))}
                </ol>
              )}
              {block.type === "stanza-questons" &&
                isParaphraseStanzaQuestion(question) && (
                  <ol className="mt-3 space-y-2 grid grid-cols-2 gap-2">
                    {question.stanzas.map((stanza, stanzaIndex) => (
                      <li
                        key={stanzaIndex}
                        className="whitespace-pre-wrap rounded border border-slate-200 bg-white px-3 py-2 text-left"
                      >
                        <span className="mr-2 font-semibold text-slate-400 block">
                          Stanza {stanzaIndex + 1}:
                        </span>
                        {stanza}
                      </li>
                    ))}
                  </ol>
                )}
              {
                block.type === "passage-based-questions" && 
                  isPassageBasedQuestion(question) && (
                    <ol className="mt-3 space-y-2">
                      {question.subQuestions.map((subQuestion, index) => (
                        <li
                          key={index}
                          className="text-left rounded border border-slate-200 bg-white px-3 py-2"
                        >
                          <span className="mr-2 font-semibold text-slate-400">
                            {index + 1}.
                          </span>
                          {subQuestion}
                        </li>
                      ))}
                    </ol>
                  )
              }
              {block.type === "long-questions" &&
                question.parts &&
                question.parts.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {question.parts.map((part, index) => (
                      <div
                        key={`${question.id ?? questionIndex}-part-${index}`}
                        className="rounded border border-slate-200 bg-white px-3 py-2 text-left"
                      >
                        {question.choiceBwParts && (
                          <span className="mr-2 block text-center font-semibold text-slate-500">
                            OR
                          </span>
                        )}
                        <span className="mr-2 font-semibold text-slate-400">
                          {String.fromCharCode(98 + index)}.
                        </span>
                        {part}
                      </div>
                    ))}
                  </div>
                )}
              {questionForm?.mode === "edit" &&
                questionForm.index === questionIndex && (
                  <QuestionForm
                    blockType={block.type}
                    initialQuestion={question}
                    onSave={saveQuestion}
                    onCancel={() => setQuestionForm(null)}
                  />
                )}

            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-400">
          No questions added yet.
        </p>
      )}

      {questionForm?.mode === "add" && (
        <QuestionForm
          blockType={block.type}
          onSave={saveQuestion}
          onCancel={() => setQuestionForm(null)}
        />
      )}
      {!questionForm && (
        <button
          type="button"
          onClick={() => setQuestionForm({ mode: "add" })}
          className="mt-4 w-full rounded-lg border-2 border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
        >
          + Add question
        </button>
      )}
    </article>
  );
}

export default BlockEditor;