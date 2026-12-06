import { BorderStyle, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import type { McqPaperQuestion } from "../../context/paper.context";
import type { Direction } from "../render-my-doc";

const McqQuestion = ({
  q,
  idx,
  direction
}: {
  q: McqPaperQuestion;
  idx: number;
  direction: Direction
}) => {
  let options = q.options ?? [];
  const paragraphs: Array<Paragraph | Table> = [
    new Paragraph({
      // alignment: "left",
      ...direction,
      children: [
        new TextRun({ text: `${idx + 1}. ${q.statement}`, bold: true }),
      ],
      spacing: { before: 200, after: 100 },
    }),
  ];

  options = direction.bidirectional ? [...options].reverse() : options;

  if (options.length === 0) {
    return paragraphs;
  }

  paragraphs.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      // alignment: "left",
      ...direction,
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
          
          children: options.map(
            (option, optionIdx) =>
              new TableCell({
                width: {
                  size: 100 / options.length,
                  type: WidthType.PERCENTAGE,
                },
                children: [
                  new Paragraph({
                    ...direction,
                    text: `${direction.bidirectional ? (String.fromCharCode(9427 - optionIdx)) : (String.fromCharCode(9424 + optionIdx))}. ${option}`,
                  }),
                ],
              }),
          ),
        }),
      ],
    }),
  );

  return paragraphs;
};

export default McqQuestion