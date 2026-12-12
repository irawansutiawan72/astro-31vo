import type { TkaPredictionQuestion } from "@/data/tka/prediksiMatematika2026";
import type { TryOutQuestion } from "../exam-browser/ExamBrowserTryOutBasePage";

const optionLabel = (index: number) => `${String.fromCharCode(65 + index)}. `;

export const toTryOutQuestions = (
  questions: readonly TkaPredictionQuestion[],
  explanations: Readonly<Record<number, { concept: string; trick: string; steps: string[] }>> = {},
): TryOutQuestion[] =>
  questions.map((question) => {
    const shared = {
      number: question.number,
      prompt: question.prompt,
      images: question.images,
      optionImages: question.optionImages,
      table: question.table,
      passage: question.passage,
      explanation: question.explanation,
      discussion: explanations[question.number],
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
        kind: "multiple" as const,
        statements: question.options.map((option, index) =>
          question.optionImages
            ? optionLabel(index)
            : `${optionLabel(index)}${option}`,
        ),
        correct: question.answers.reduce((mask, index) => mask | (1 << index), 0),
      };
    }

    return {
      ...shared,
      kind: "true-false" as const,
      statements: question.statements,
      correct: question.answers.reduce(
        (value, answer, index) => value + (answer ? 2 : 1) * 3 ** index,
        0,
      ),
    };
  });
