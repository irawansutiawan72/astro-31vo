import ExamBrowserTryOutBasePage, {
  type TryOutQuestion,
} from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut1Questions } from "@/data/tka/tryOut1Questions";
import {
  tryOut1Explanations,
  tryOut1Supplements,
} from "@/data/tka/tryOut1Explanations";

const optionLabel = (index: number) => `${String.fromCharCode(65 + index)}. `;

const QUESTIONS: TryOutQuestion[] = tryOut1Questions.map((question) => {
  const supplement = tryOut1Supplements[question.number];
  const shared = {
    number: question.number,
    prompt: supplement
      ? `${question.prompt} ${supplement.note}`
      : question.prompt,
    images: question.images,
    optionImages: question.optionImages,
    imageLayout: question.imageLayout,
    table: supplement?.table ?? question.table,
    explanation: question.explanation,
    discussion: tryOut1Explanations[question.number],
  };

  if (question.kind === "single") {
    return {
      ...shared,
      options: question.options.map((option, index) =>
        question.optionImages
          ? optionLabel(index)
          : `${optionLabel(index)}${option}`,
      ),
      correct: question.answer,
    };
  }

  if (question.kind === "multiple") {
    return {
      ...shared,
      kind: "multiple",
      statements: question.options.map((option, index) =>
        `${optionLabel(index)}${option}`,
      ),
      correct: question.answers.reduce((mask, index) => mask | (1 << index), 0),
    };
  }

  return {
    ...shared,
    kind: "true-false",
    statements: question.statements,
    correct: question.answers.reduce(
      (value, answer, index) => value + (answer ? 2 : 1) * 3 ** index,
      0,
    ),
  };
});

const TKATryOut1Page = () => (
  <ExamBrowserTryOutBasePage packageNumber={1} questions={QUESTIONS} contexts={[]} />
);

export default TKATryOut1Page;
