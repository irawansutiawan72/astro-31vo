import { getSmaGameSubmaterial } from "@/data/smaGameQuestions";

type SourceQuestion = NonNullable<ReturnType<typeof getSmaGameSubmaterial>>["questions"]["meteor"][number];

type QuestionBase = {
  id: string;
  prompt: string;
  explanation: string[];
};

export type SmaLkpdQuestion =
  | (QuestionBase & {
      kind: "choice";
      options: string[];
      correctIndex: number;
    })
  | (QuestionBase & {
      kind: "multiple";
      options: string[];
      correctIndices: number[];
    })
  | (QuestionBase & {
      kind: "true-false";
      statements: { text: string; correct: boolean }[];
    })
  | (QuestionBase & {
      kind: "matching";
      pairs: { left: string; right: string }[];
      choices: string[];
    })
  | (QuestionBase & {
      kind: "short";
      answer: string;
    });

const answerFor = (question: SourceQuestion) => question.options[question.correctIndex];

const wrongAnswersFor = (question: SourceQuestion) =>
  question.options.filter((_, index) => index !== question.correctIndex);

const explanationFor = (subtopic: string, question: SourceQuestion): string[] => [
  `Perhatikan informasi dan operasi pada soal: ${question.question}`,
  `Gunakan konsep ${subtopic} untuk menentukan hasilnya.`,
  `Hasil perhitungan yang sesuai adalah ${answerFor(question)}.`,
];

const buildMultipleQuestion = (
  id: string,
  subtopic: string,
  source: SourceQuestion,
): SmaLkpdQuestion => {
  const answer = answerFor(source);
  const [wrongOne, wrongTwo] = wrongAnswersFor(source);
  return {
    id,
    kind: "multiple",
    prompt: `Pilih semua pernyataan yang benar berdasarkan soal: ${source.question}`,
    options: [
      `Hasil soal tersebut adalah ${answer}.`,
      `Hasil soal tersebut bukan ${wrongOne}.`,
      `Hasil soal tersebut adalah ${wrongTwo}.`,
      `Hasil soal tersebut bukan ${answer}.`,
    ],
    correctIndices: [0, 1],
    explanation: [
      `Nilai yang benar untuk soal pokok adalah ${answer}.`,
      `Karena hasilnya ${answer}, pernyataan bahwa hasilnya bukan ${wrongOne} juga benar.`,
      `Pernyataan yang menyamakan hasil dengan ${wrongTwo} atau menyangkal hasil ${answer} tidak benar.`,
      `Konsep yang digunakan: ${subtopic}.`,
    ],
  };
};

const buildTrueFalseQuestion = (
  id: string,
  subtopic: string,
  source: SourceQuestion,
): SmaLkpdQuestion => {
  const answer = answerFor(source);
  const [wrongOne, wrongTwo] = wrongAnswersFor(source);
  return {
    id,
    kind: "true-false",
    prompt: `Tentukan benar atau salah untuk setiap pernyataan berdasarkan soal: ${source.question}`,
    statements: [
      { text: `Hasil soal tersebut adalah ${answer}.`, correct: true },
      { text: `Hasil soal tersebut bukan ${wrongOne}.`, correct: true },
      { text: `Hasil soal tersebut adalah ${wrongTwo}.`, correct: false },
      { text: `Hasil soal tersebut bukan ${answer}.`, correct: false },
    ],
    explanation: [
      `Hasil perhitungan soal pokok adalah ${answer}.`,
      `Karena itu, dua pernyataan pertama benar dan dua pernyataan terakhir salah.`,
      `Gunakan konsep ${subtopic} untuk memeriksa nilai pada setiap pernyataan.`,
    ],
  };
};

const makeMatchingPairs = (sources: SourceQuestion[]) => {
  const unique = new Map<string, SourceQuestion>();
  for (const source of sources) {
    const answer = answerFor(source);
    if (!unique.has(answer)) unique.set(answer, source);
  }
  return Array.from(unique, ([right, source]) => ({
    left: source.question,
    right,
  })).slice(0, 4);
};

const rotate = <T,>(items: T[], offset: number): T[] => {
  if (items.length < 2) return items;
  const shift = offset % items.length;
  return [...items.slice(shift), ...items.slice(0, shift)];
};

const buildMatchingQuestion = (
  id: string,
  subtopic: string,
  sources: SourceQuestion[],
  offset: number,
): SmaLkpdQuestion => {
  const pairs = makeMatchingPairs(sources);
  return {
    id,
    kind: "matching",
    prompt: "Pasangkan setiap soal dengan hasil yang tepat.",
    pairs,
    choices: rotate(pairs.map((pair) => pair.right), offset),
    explanation: [
      ...pairs.map((pair) => `${pair.left} → ${pair.right}.`),
      `Setiap pasangan menggunakan konsep ${subtopic}.`,
    ],
  };
};

export const buildSmaLkpdQuestions = (
  topicSlug: string,
  subtopicSlug: string,
  subtopicTitle: string,
): SmaLkpdQuestion[] | null => {
  const source = getSmaGameSubmaterial(topicSlug, subtopicSlug)?.questions.meteor;
  if (!source || source.length < 5) return null;

  const offset = [...`${topicSlug}/${subtopicSlug}`].reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );
  const matchingOne = makeMatchingPairs(source.slice(0, 4));
  const matchingTwo = makeMatchingPairs(source.slice(1));
  if (matchingOne.length < 2 || matchingTwo.length < 2) return null;

  const questions: SmaLkpdQuestion[] = [
    {
      id: "choice-1",
      kind: "choice",
      prompt: source[0].question,
      options: source[0].options,
      correctIndex: source[0].correctIndex,
      explanation: explanationFor(subtopicTitle, source[0]),
    },
    {
      id: "choice-2",
      kind: "choice",
      prompt: source[1].question,
      options: source[1].options,
      correctIndex: source[1].correctIndex,
      explanation: explanationFor(subtopicTitle, source[1]),
    },
    buildMultipleQuestion("multiple-1", subtopicTitle, source[2]),
    buildMultipleQuestion("multiple-2", subtopicTitle, source[3]),
    buildTrueFalseQuestion("true-false-1", subtopicTitle, source[4]),
    buildTrueFalseQuestion("true-false-2", subtopicTitle, source[0]),
    buildMatchingQuestion("matching-1", subtopicTitle, source.slice(0, 4), offset),
    buildMatchingQuestion("matching-2", subtopicTitle, source.slice(1), offset + 1),
    {
      id: "short-1",
      kind: "short",
      prompt: source[2].question,
      answer: answerFor(source[2]),
      explanation: explanationFor(subtopicTitle, source[2]),
    },
    {
      id: "short-2",
      kind: "short",
      prompt: source[4].question,
      answer: answerFor(source[4]),
      explanation: explanationFor(subtopicTitle, source[4]),
    },
  ];

  return questions;
};
