import { Paragraph, TextRun } from "docx";
import type { PaperQuestion } from "../../context/paper.context";
import type { Direction } from "../render-my-doc";

const ShortQuestion = ({ q, idx, direction }: { q: PaperQuestion; idx: number, direction: Direction }) =>
  new Paragraph({
    // alignment: "left",
    ...direction,
    children: [new TextRun({ text: `${idx + 1}. ${q.statement}`, bold: true })],
    spacing: { before: 200, after: 100 },
  });

export default ShortQuestion;