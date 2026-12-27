import { useEffect, useRef, useState } from "react";
import {
  BorderStyle,
  Document,
  Header,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import { TextWatermark } from "docx/watermarks";
import { renderAsync } from "docx-preview";
import { saveAs } from "file-saver";
import { FaDownload } from "react-icons/fa";
import type {
  ParaphraseStanzaQuestion,
  Paper,
  PaperBlock,
  PaperQuestion,
  PassageBasedQuestions,
} from "../context/paper.context";
import usePaperContext from "../context/use-paper-context";
import ShortQuestion from "./renderers/short-question";
import LongQuestion from "./renderers/long-question";
import McqQuestion from "./renderers/mcq-question";
import StanzaQuestion from "./renderers/stanza-question";
import PassageQuestion from "./renderers/passage-based-question";

export type Direction = {
  alignment: "left" | "right";
  bidirectional: boolean;
};

function isStanzaQuestion(
  question: PaperQuestion,
): question is ParaphraseStanzaQuestion {
  return (
    "stanzas" in question &&
    Array.isArray(question.stanzas) &&
    question.stanzas.every((stanza) => typeof stanza === "string")
  );
}

function isPassageBasedQuestion(
  question: PaperQuestion,
): question is PassageBasedQuestions {
  return (
    "subQuestions" in question &&
    Array.isArray(question.subQuestions) &&
    question.subQuestions.every(
      (subQuestion) => typeof subQuestion === "string",
    )
  );
}

function renderBlock(
  block: PaperBlock,
  firstQuestionNumber: number,
  direction: Direction,
) {
  const children: Array<Paragraph | Table> = [
    // new Paragraph({
    //   children: [new TextRun({ text: getBlockTitle(block), bold: true })],
    //   spacing: { before: 200, after: 100 },
    // }),
  ];

  if (block.instruction || block.marks) {
    children.push(
      new Paragraph({
        ...direction,
        children: [
          ...(block.instruction
            ? [new TextRun({ text: block.instruction })]
            : []),
          ...(block.marks
            ? [new TextRun({ text: `  (${block.marks} marks)`, bold: true })]
            : []),
        ],
        spacing: { after: 100 },
      }),
    );
  }

  block.questions.forEach((question, index) => {
    const questionNumber = firstQuestionNumber + index;

    switch (block.type) {
      case "mcq-questions":
        children.push(
          ...McqQuestion({ q: question, idx: questionNumber, direction }),
        );
        break;
      case "short-questions":
        children.push(
          ShortQuestion({ q: question, idx: questionNumber, direction }),
        );
        break;
      case "long-questions":
        children.push(
          ...LongQuestion({ q: question, idx: questionNumber, direction }),
        );
        break;
      case "stanza-questons":
        if (isStanzaQuestion(question)) {
          children.push(
            ...StanzaQuestion({ q: question, idx: questionNumber }),
          );
        }
        break;
      case "passage-based-questions":
        if (isPassageBasedQuestion(question)) {
          children.push(
            ...PassageQuestion({ q: question, idx: questionNumber, direction }),
          );
        }
        break;
    }
  });

  return children;
}

function createPaperDocument(paper: Paper, direction: Direction) {
  const children: Array<Paragraph | Table> = [
    new Paragraph({
      children: [
        new TextRun({
          text: paper.title || "Your Paper Title Here",
          size: 34,
          color: "000000",
          bold: true,
          font: "Times New Roman",
        }),
      ],
      heading: HeadingLevel.HEADING_1,
      ...direction,
      alignment: "center",
    }),
    new Paragraph({ spacing: { after: 200 } }),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      alignment: "left",
      borders: {
        top: { style: BorderStyle.NONE, size: 0, color: "auto" },
        bottom: { style: BorderStyle.NONE, size: 0, color: "auto" },
        left: { style: BorderStyle.NONE, size: 0, color: "auto" },
        right: { style: BorderStyle.NONE, size: 0, color: "auto" },
        insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "auto" },
        insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
      },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              children: [
                new Paragraph({
                  alignment: "left",
                  text: paper.time ? `Time: ${paper.time}` : "",
                }),
              ],
            }),
            new TableCell({
              children: [
                new Paragraph({
                  alignment: "right",
                  text: paper.marks ? `Marks: ${paper.marks}` : "",
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  ];

  let questionNumber = 0;
  let questionNumberInSequece = 0;

  paper.sections.forEach((section, secIdx) => {
    children.push(
      new Paragraph({
        pageBreakBefore: secIdx === 1 ? true : false,
        children: [
          new TextRun({
            text: section.title,
            bold: true,
            underline: {},
          }),
          ...(section.marks
            ? [new TextRun({ text: `  (${section.marks} marks)`, bold: true })]
            : []),
        ],
        ...direction,
        alignment: "center",
        spacing: { before: 300, after: 200 },
      }),
    );

    section.blocks.forEach((block) => {
      if (block.type === "long-questions")
        questionNumber += questionNumberInSequece;
      children.push(...renderBlock(block, questionNumber, direction));
      questionNumberInSequece++;
    });
  });

  if (paper.sections.length === 0) {
    children.push(
      new Paragraph({
        text: "No sections have been added to this paper.",
        alignment: "center",
        spacing: { before: 400 },
      }),
    );
  }

  return new Document({
    styles: {
      default: {
        document: {
          run: { font: "Times New Roman" },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                children: [
                  new TextWatermark({
                    text: "FAITH HORIZON",
                    font: "Arial",
                    color: "D9D9D9",
                    opacity: 0.25,
                    bold: true,
                    layout: "diagonal",
                  }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });
}

const RenderMyDoc = () => {
  const { paper } = usePaperContext();
  const previewRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<{
    paper: Paper;
    doc: Document | null;
    error: string | null;
  } | null>(null);
  const currentPreview = preview?.paper === paper ? preview : null;
  useEffect(() => {
    let cancelled = false;

    async function generatePreview() {
      const direction = paper.isUrdu
        ? { alignment: "left" as const, bidirectional: true }
        : { alignment: "left" as const, bidirectional: false };
      const generatedDoc = createPaperDocument(paper, direction);
      const blob = await Packer.toBlob(generatedDoc);

      if (cancelled || !previewRef.current) return;

      previewRef.current.innerHTML = "";
      await renderAsync(blob, previewRef.current, previewRef.current, {
        className: "docx-preview",
        inWrapper: true,
        breakPages: true,
      });

      if (cancelled || !previewRef.current) return;

      const watermarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123"><text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" transform="rotate(-45 397 561.5)" fill="#D9D9D9" fill-opacity="0.6" font-family="Arial,sans-serif" font-size="68" font-weight="700">FAITH HORIZON</text></svg>`;
      const watermarkBackground = `url("data:image/svg+xml,${encodeURIComponent(watermarkSvg)}")`;

      previewRef.current
        .querySelectorAll<HTMLElement>("section.docx-preview")
        .forEach((page) => {
          page.style.backgroundImage = watermarkBackground;
          page.style.backgroundPosition = "center";
          page.style.backgroundRepeat = "no-repeat";
          page.style.backgroundSize = "100% 100%";
        });

      setPreview({ paper, doc: generatedDoc, error: null });
    }

    generatePreview().catch((error: unknown) => {
      if (cancelled) return;
      console.error("Could not generate the paper preview", error);
      setPreview({
        paper,
        doc: null,
        error: "Could not generate the preview. Please try again.",
      });
    });

    return () => {
      cancelled = true;
    };
  }, [paper]);

  async function saveDoc() {
    const doc = currentPreview?.doc;
    if (!doc) return;

    try {
      const blob = await Packer.toBlob(doc);
      saveAs(blob, "question-paper.docx");
    } catch (error) {
      console.error("Could not download the question paper", error);
      setPreview({
        paper,
        doc,
        error: "Could not download the document. Please try again.",
      });
    }
  }

  return (
    <div>
      <div className="bg-gray-800 absolute top-10 right-10 rounded-lg">
        <button
          onClick={saveDoc}
          className="py-1 px-2 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!currentPreview?.doc}
          aria-label="Download document"
        >
          <FaDownload />
        </button>
      </div>
      <div style={{ marginTop: "70px" }}>
        {currentPreview?.error && (
          <p role="alert" className="mb-3 text-center text-red-600">
            {currentPreview.error}
          </p>
        )}
        {!currentPreview?.doc && !currentPreview?.error && (
          <p role="status" className="mb-3 text-center text-slate-600">
            Generating preview…
          </p>
        )}
        <div style={{ width: "fit-content" }} ref={previewRef} />
      </div>
    </div>
  );
};

export default RenderMyDoc;
