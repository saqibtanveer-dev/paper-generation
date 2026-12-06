import { Paragraph, TextRun } from "docx";
import type { PassageBasedQuestions } from "../../context/paper.context";
import type { Direction } from "../render-my-doc";

const PassageQuestion = ({
  q,
  idx,
  direction
}: {
  q: PassageBasedQuestions;
  idx: number;
  direction: Direction
}) => [
  ...(q.statement ? [new Paragraph({
    children: [new TextRun({ text: q.statement })],
    indent: { start: 360 },
    // alignment: "left",
    ...direction,
    spacing: { after: 100 },
  })] : []),
  ...q.subQuestions.map(
    (subQuestion, questionIndex) =>
      new Paragraph({
        children: [
          new TextRun({ rightToLeft: true, text: `${questionIndex + 1}) ${subQuestion}` }),
        ],
        indent: { start: 720 },
        bidirectional: true,
        alignment: "end",
        spacing: { after: 80 },
      }),
  ),
];

export default PassageQuestion