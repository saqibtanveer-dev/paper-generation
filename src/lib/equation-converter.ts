
import katex from "katex";
import { mml2omml } from "mathml2omml";
import {
  TextRun,
  ImportedXmlComponent,
  type ParagraphChild,
  type IRunOptions,
} from "docx";

// Convert LaTeX into native Word equation
export function convertEquation(
  latex: string
): ParagraphChild {

  const rendered = katex.renderToString(latex, {
    output: "mathml",
    displayMode: false,
    throwOnError: true,
    trust: false,
  });

  const parsed = new DOMParser().parseFromString(
    rendered,
    "text/html"
  );

  const math = parsed.querySelector("math");

  if (!math) {
    throw new Error("MathML generation failed");
  }

  math.querySelectorAll("annotation").forEach(
    (node) => node.remove()
  );

  const mathml = new XMLSerializer()
    .serializeToString(math);

  const omml = mml2omml(mathml);

  return ImportedXmlComponent.fromXmlString(
    omml
  ) as unknown as ParagraphChild;
}

// Convert complete question statement
export function equationConverter(
  statement: string = "",
  options: IRunOptions = {}
): ParagraphChild[] {

  const parts = statement.split(/(\$[^$\r\n]+\$)/g);

  return parts.filter(Boolean).map((part) => {

    if (part.startsWith("$") && part.endsWith("$")) {
      const latex = part.slice(1, -1);

      try {
        return convertEquation(latex);
      } catch (error) {
        console.error("Equation conversion failed:", error);

        throw new Error(`Invalid equation: ${latex}`, { cause: error });
      }
    }

    return new TextRun({
      ...options,
      text: part,
    });

  });
}

export default equationConverter;
