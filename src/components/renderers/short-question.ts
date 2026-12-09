
import { Paragraph } from "docx";
import type { PaperQuestion } from "../../context/paper.context";
import type { Direction } from "../render-my-doc";

import equationConverter from "../../lib/equation-converter";

const ShortQuestion = ({
  q,
  idx,
  direction,
}: {
  q: PaperQuestion;
  idx: number;
  direction: Direction;
}) => {

  return new Paragraph({
    ...direction,

    children: equationConverter(
      `${idx + 1}. ${q.statement ?? ""}`,
      { bold: true }
    ),

    spacing: {
      before: 200,
      after: 100,
    },
  });
};

export default ShortQuestion;
