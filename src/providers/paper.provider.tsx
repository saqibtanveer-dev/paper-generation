import PaperContext, { type Paper } from "../context/paper.context";
import { useLocalStorage } from "../hooks/useLocalStorage";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPaperQuestion(value: unknown): boolean {
  if (
    !isRecord(value) ||
    typeof value.statement !== "string" ||
    ("id" in value && typeof value.id !== "string")
  ) {
    return false;
  }

  const validOptions =
    !("options" in value) ||
    (Array.isArray(value.options) &&
      value.options.every((option) => typeof option === "string"));
  const validAlternatives =
    !("alternatives" in value) ||
    (Array.isArray(value.alternatives) &&
      value.alternatives.every(
        (alternative) => typeof alternative === "string",
      ));

  return validOptions && validAlternatives;
}

function isParaphraseStanzaQuestion(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.statement === "string" &&
    (!("id" in value) || typeof value.id === "string") &&
    Array.isArray(value.stanzas) &&
    value.stanzas.every((stanza) => typeof stanza === "string")
  );
}

function isPassageBasedQuestion(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.statement === "string" &&
    (!("id" in value) || typeof value.id === "string") &&
    Array.isArray(value.subQuestions) &&
    value.subQuestions.every(
      (subQuestion) => typeof subQuestion === "string",
    )
  );
}

function isPaperBlock(value: unknown): boolean {
  if (
    !isRecord(value) ||
    ("id" in value && typeof value.id !== "string") ||
    typeof value.marks !== "string" ||
    typeof value.instruction !== "string" ||
    !Array.isArray(value.questions)
  ) {
    return false;
  }

  if (value.type === "stanza-questons") {
    return value.questions.every(isParaphraseStanzaQuestion);
  }

  if (value.type === "passage-based-questions") {
    return value.questions.every(isPassageBasedQuestion);
  }

  return (
    (value.type === "mcq-questions" ||
      value.type === "short-questions" ||
      value.type === "long-questions") &&
    value.questions.every(isPaperQuestion)
  );
}

function isPaper(value: unknown): value is Paper {
  return (
    isRecord(value) &&
    typeof value.title === "string" &&
    typeof value.marks === "string" &&
    typeof value.time === "string" &&
    Array.isArray(value.sections) &&
    value.sections.every(
      (section) =>
        isRecord(section) &&
        (!("id" in section) || typeof section.id === "string") &&
        typeof section.title === "string" &&
        (!("marks" in section) || typeof section.marks === "string") &&
        Array.isArray(section.blocks) &&
        section.blocks.every(isPaperBlock),
    )
  );
}

export default function PaperProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [paper, setPaper] = useLocalStorage<Paper>({
    key: "paper:v1",
    validate: isPaper,
    initialValue: {
      title: "Class 9 Physics - Sample Paper",
      sections: [
        // {
        //   title: "SECTION A",
        //   blocks: [
        //     {
        //       type: "mcq-questions",
        //       marks: "3",
        //       instruction: "Attempt all questions. Each question carries 1 mark.",
        //       questions: [
        //         {
        //           statement: "What is the SI unit of force?",
        //           options: ["Joule", "Newton", "Watt", "Pascal"],
        //         },
        //         {
        //           statement: "Which instrument measures electric current?",
        //           options: ["Voltmeter", "Ammeter", "Barometer", "Thermometer"],
        //         },
        //         {
        //           statement: "What type of image is formed by a plane mirror?",
        //           options: ["Real", "Virtual", "Inverted", "Magnified"],
        //         },
        //       ],
        //     },
        //   ],
        // },
        // {
        //   title: "SECTION B",
        //   blocks: [
        //     {
        //       type: "short-questions",
        //       marks: "4",
        //       instruction: "Attempt any two questions. Each carries 2 marks.",
        //       questions: [
        //         {
        //           statement: "Define speed and write its SI unit.",
        //         },
        //         {
        //           statement: "State one difference between mass and weight.",
        //         },
        //         {
        //           statement: "What is reflection of light?",
        //         },
        //       ],
        //     },
        //   ],
        // },
        // {
        //   title: "SECTION C",
        //   blocks: [
        //     {
        //       type: "long-questions",
        //       marks: "5",
        //       instruction: "Attempt any one question. It carries 5 marks.",
        //       questions: [
        //         {
        //           statement: "Explain the laws of reflection of light with a labelled diagram.",
        //         },
        //         {
        //           statement: "Describe how an electromagnet is made and give two uses.",
        //         },
        //       ],
        //     },
        //   ],
        // },
      ],
      marks: "12",
      time: "1 hour",
      waterMark: "FAITH HORIZON",
    },
  });
  return (
    <PaperContext.Provider value={{ paper, setPaper }}>
      {children}
    </PaperContext.Provider>
  );
}
