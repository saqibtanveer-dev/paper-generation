import { Paragraph, TextRun } from "docx";
import type { PaperQuestion } from "../../context/paper.context";

const ShortQuestion = ({ q, idx }: { q: PaperQuestion; idx: number }) =>
  new Paragraph({
    alignment: "left",
    children: [new TextRun({ text: `${idx + 1}. ${q.statement}`, bold: true })],
    spacing: { before: 200, after: 100 },
  });

export default ShortQuestion;