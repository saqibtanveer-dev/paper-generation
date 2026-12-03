import { Paragraph, TextRun } from "docx";
import type { PaperQuestion } from "../../context/paper.context";
import type { Direction } from "../render-my-doc";

export default function LongQuestion({
  q,
  idx,
  direction
}: {
  q: PaperQuestion;
  idx: number;
  direction: Direction;
}) {
  const hasAlternatives = (q.alternatives?.length ?? 0) > 0;

  return [
    new Paragraph({
      ...direction,
      // alignment: "left",
      children: [
        new TextRun({
          text: `${idx + 1}. ${hasAlternatives ? "(a) " : ""}${q.statement}`,
          bold: true,
        }),
      ],
      spacing: { before: 200, after: 100 },
    }),
    ...(q.alternatives ?? []).flatMap((alternateQuestion, index) => [
        new Paragraph({
          alignment: direction.bidirectional ? "right" : "left",
          children: [new TextRun({ text: direction.bidirectional ? "یا" : "OR", bold: true })],
          spacing: { before: 200, after: 100 },
          indent: direction.bidirectional ? {end: 1300} : {start: 1300}
        }),
        new Paragraph({
          ...direction,
          // alignment: "left",
          children: [
            new TextRun({
              text: `${idx + 1}. (${String.fromCharCode(98 + index)}) ${alternateQuestion}`,
              bold: true,
            }),
          ],
          spacing: { before: 200, after: 100 },
        }),
      ]),
  ];
}
