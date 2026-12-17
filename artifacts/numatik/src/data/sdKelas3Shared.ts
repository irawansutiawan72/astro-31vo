import type { Language } from "@/contexts/LanguageContext";

export const GRADE_3_LESSON_ID_GROUPS = [
  [
    "g3-read-write-1000",
    "g3-numbers-10000",
    "g3-place-value-10000",
    "g3-compare-order",
    "g3-rounding",
  ],
  [
    "g3-add-no-regroup-1000",
    "g3-add-regroup",
    "g3-subtract-no-borrow",
    "g3-subtract-borrow",
    "g3-add-subtract-10000",
  ],
  [
    "g3-multiplication-repeated-addition",
    "g3-multiplication-facts-10",
    "g3-multiplication-commutative",
    "g3-multiplication-two-digit",
    "g3-multiplication-three-digit",
  ],
  [
    "g3-division-sharing-repeated-subtraction",
    "g3-division-multiplication-link",
    "g3-division-no-remainder",
    "g3-division-remainder",
  ],
  [
    "g3-fractions-halves-thirds-quarters",
    "g3-fractions-numerator-denominator",
    "g3-fractions-read-write-draw",
    "g3-fractions-same-denominator",
    "g3-fractions-same-numerator",
    "g3-fractions-equivalent",
  ],
  [
    "g3-length-units",
    "g3-length-conversion",
    "g3-weight-units",
    "g3-weight-conversion",
    "g3-time-units",
    "g3-time-duration",
  ],
  [
    "g3-plane-shape-features",
    "g3-plane-shape-compose-split",
    "g3-perimeter-concept",
    "g3-perimeter-square-rectangle",
    "g3-perimeter-triangles-other-shapes",
  ],
  [
    "g3-data-collect",
    "g3-data-table-pictogram",
    "g3-data-bar-chart",
  ],
] as const;

export type Grade3LessonId = (typeof GRADE_3_LESSON_ID_GROUPS)[number][number];
export type Grade3NumberOperationLessonId = (typeof GRADE_3_LESSON_ID_GROUPS)[0 | 1][number];
export type Grade3MultiplicationDivisionFractionLessonId = (typeof GRADE_3_LESSON_ID_GROUPS)[2 | 3 | 4][number];
export type Grade3MeasurementGeometryDataLessonId = (typeof GRADE_3_LESSON_ID_GROUPS)[5 | 6 | 7][number];

export type Grade3VisualKind =
  | "number"
  | "place-value"
  | "compare"
  | "rounding"
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "fraction"
  | "length"
  | "weight"
  | "time"
  | "shape"
  | "perimeter"
  | "data";

export type Grade3Visual = {
  kind: Grade3VisualKind;
  values: number[];
  labels: string[];
  unit: string;
};

export type Grade3Example = {
  difficulty: "easy" | "medium" | "hard";
  title: string;
  question: string;
  explanation: string;
  answer: string;
  choices: string[];
  visual: Grade3Visual;
};

export type Grade3Lesson = {
  title: string;
  subtitle: string;
  highlightTerm: string;
  summary: string;
  stepsTitle: string;
  steps: string[];
  quote: string;
  visualLabel: string;
  activityTitle: string;
  activityDescription: string;
  activityPrompt: string;
  visual: Grade3Visual;
  game: Grade3Visual & {
    targetValues: number[];
    increment: number;
  };
  examples: Grade3Example[];
};

export type Grade3LessonMap<Ids extends Grade3LessonId> = Record<Ids, Grade3Lesson>;
export type Grade3LocalizedLessonMap<Ids extends Grade3LessonId> = Record<
  Language,
  Grade3LessonMap<Ids>
>;
