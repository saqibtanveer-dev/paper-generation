import { Paragraph, TextRun } from "docx";
import type { PassageBasedQuestions } from "../../context/paper.context";

const PassageQuestion = ({
  q,
  idx,
}: {
  q: PassageBasedQuestions;
  idx: number;
}) => [
  new Paragraph({
    children: [new TextRun({ text: q.statement })],
    indent: { start: 360 },
    alignment: "left",
    spacing: { after: 100 },
  }),
  ...q.subQuestions.map(
    (subQuestion, questionIndex) =>
      new Paragraph({
        children: [
          new TextRun({ text: `${questionIndex + 1}) ${subQuestion}` }),
        ],
        indent: { start: 720 },
        alignment: "left",
        spacing: { after: 80 },
      }),
  ),
];

export default PassageQuestion