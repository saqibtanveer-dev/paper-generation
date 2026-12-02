import { BorderStyle, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import type { ParaphraseStanzaQuestion } from "../../context/paper.context";

const StanzaQuestion = ({
  q,
  idx,
}: {
  q: ParaphraseStanzaQuestion;
  idx: number;
}) => {
  const rows = [];
  for (let i = 0; i < q.stanzas.length; i += 2) {
    rows.push(
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({
                indent: { start: 300 },
                alignment: "left",
                text: String.fromCharCode(0x2170 + i) + ".) " + q.stanzas[i]
              }),
            ],
          }),
          new TableCell({
            children: [
              new Paragraph({
                indent: { start: 300 },
                alignment: "left",
                text: String.fromCharCode(0x2170 + i + 1) + ".) " + q.stanzas[i + 1]
              }),
            ],
          }),
        ],
      }),
    );
  }
  return [
    new Paragraph({
      alignment: "left",
      children: [
        new TextRun({ text: `${idx + 1}. ${q.statement}`, bold: true }),
      ],
      spacing: { before: 200, after: 100 },
    }),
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
      rows: rows,
    }),
  ];
};

export default StanzaQuestion