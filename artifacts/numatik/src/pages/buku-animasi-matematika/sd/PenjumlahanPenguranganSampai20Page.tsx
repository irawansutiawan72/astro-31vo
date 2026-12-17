import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, RotateCcw, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import {
  SD_ADD_SUBTRACT_TO_20_TRANSLATIONS,
  type AdditionSubtractionTo20LessonId,
} from "@/data/sdTambahKurangSampai20";
import type { AdditionSubtractionTo100LessonId } from "@/data/sdTambahKurangSampai100Kelas2";

type Props = { lessonId: AdditionSubtractionTo20LessonId };
type Feedback = "correct" | "incorrect" | null;
type CommonText = (typeof SD_ADD_SUBTRACT_TO_20_TRANSLATIONS)["id"]["common"];
type Example = (typeof SD_ADD_SUBTRACT_TO_20_TRANSLATIONS)["id"]["lessons"][AdditionSubtractionTo20LessonId]["examples"][number];
type SolutionKey = keyof CommonText["solutionTemplates"];
type OriginalLessonId = Exclude<AdditionSubtractionTo20LessonId, AdditionSubtractionTo100LessonId>;

const SOLUTION_KEYS: Record<Exclude<OriginalLessonId, "story-problems">, SolutionKey> = {
  "addition-no-carry": "addNoCarry",
  "addition-strategies": "addStrategy",
  "subtraction-no-borrow": "subtractNoBorrow",
  "subtraction-strategies": "subtractStrategy",
};

const isGrade2Lesson = (
  lessonId: AdditionSubtractionTo20LessonId,
): lessonId is AdditionSubtractionTo100LessonId => lessonId.startsWith("k2-");

const ITEM_COLORS = ["#fb7185", "#f59e0b", "#22c55e", "#38bdf8", "#a78bfa", "#f472b6"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const getResult = (example: Example) =>
  example.operation === "add" ? example.a + example.b : example.a - example.b;

const getSolutionKey = (
  lessonId: AdditionSubtractionTo20LessonId,
  operation: "add" | "subtract",
): SolutionKey => {
  if (lessonId === "story-problems") {
    return operation === "add" ? "storyAdd" : "storySubtract";
  }
  switch (lessonId) {
    case "k2-add-no-carry":
      return "addNoCarry";
    case "k2-add-with-carry":
      return "addWithCarry";
    case "k2-subtract-no-borrow":
      return "subtractNoBorrow";
    case "k2-subtract-with-borrow":
      return "subtractWithBorrow";
    case "k2-operation-family":
      return operation === "add" ? "factAdd" : "factSubtract";
    default:
      return SOLUTION_KEYS[lessonId];
  }
};

const fillSolution = (text: string, a: number, b: number, operation: "add" | "subtract") => {
  const result = operation === "add" ? a + b : a - b;
  const tensA = Math.floor(a / 10) * 10;
  const onesA = a % 10;
  const tensB = Math.floor(b / 10) * 10;
  const onesB = b % 10;
  const bridge = operation === "add" ? Math.min(b, 10 - a) : a - 10;
  const remainder = b - bridge;
  const values: Record<string, number> = {
    a,
    b,
    result,
    tensA,
    onesA,
    tensB,
    onesB,
    onesResult: operation === "add" ? onesA + onesB : onesA - onesB,
    onesTotal: onesA + onesB,
    onesRemainder: (onesA + onesB) % 10,
    onesAfterBorrow: onesA + 10,
    tensAfterBorrow: tensA - 10,
    tensWithCarry: tensA + tensB + (onesA + onesB >= 10 ? 10 : 0),
    bridge,
    remainder,
  };
  return text.replace(/\{\{([a-zA-Z]+)\}\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match,
  );
};

const CounterGroupsVisual = ({
  a,
  b,
  operation,
  label,
  animated = false,
}: {
  a: number;
  b: number;
  operation: "add" | "subtract";
  label: string;
  animated?: boolean;
}) => {
  const total = operation === "add" ? a + b : a;
  const columns = 6;

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 226" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="220" rx="24" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
        <circle className={animated ? "math-scene-aura" : undefined} cx="380" cy="111" r="95" fill="#c4b5fd" fillOpacity=".15" />
        {operation === "add" ? (
          <>
            <rect x="68" y="42" width="236" height="138" rx="20" fill="#dbeafe" fillOpacity=".7" stroke="#93c5fd" strokeWidth="2" />
            <rect x="456" y="42" width="236" height="138" rx="20" fill="#f3e8ff" fillOpacity=".7" stroke="#c4b5fd" strokeWidth="2" />
            <text x="186" y="201" textAnchor="middle" fill="#075985" fontSize="18" fontWeight="900">{a}</text>
            <text x="574" y="201" textAnchor="middle" fill="#6d28d9" fontSize="18" fontWeight="900">{b}</text>
            <text x="380" y="121" textAnchor="middle" fill="#64748b" fontSize="38" fontWeight="900">+</text>
            {Array.from({ length: total }, (_, index) => {
              const isSecondGroup = index >= a;
              const groupIndex = isSecondGroup ? index - a : index;
              const xStart = isSecondGroup ? 500 : 112;
              const x = xStart + (groupIndex % columns) * 31;
              const y = 81 + Math.floor(groupIndex / columns) * 38;
              return (
                <g
                  key={`add-counter-${index}`}
                  className={animated ? isSecondGroup ? "math-item-slide-in" : "math-item-pop" : undefined}
                  style={{ animationDelay: `${index * 65}ms` }}
                >
                  <circle cx={x} cy={y} r="12" fill={ITEM_COLORS[index % ITEM_COLORS.length]} stroke="#ffffff" strokeWidth="2" />
                  <circle cx={x - 3} cy={y - 4} r="3" fill="#ffffff" fillOpacity=".7" />
                </g>
              );
            })}
          </>
        ) : (
          <>
            <rect x="220" y="39" width="320" height="143" rx="22" fill="#fff7ed" stroke="#fdba74" strokeWidth="2" />
            <text x="380" y="207" textAnchor="middle" fill="#9a3412" fontSize="18" fontWeight="900">{a} − {b}</text>
            {Array.from({ length: total }, (_, index) => {
              const removed = index >= a - b;
              const x = 274 + (index % columns) * 31;
              const y = 67 + Math.floor(index / columns) * 32;
              return (
                <g
                  key={`subtract-counter-${index}`}
                  className={animated && !removed ? "math-item-pop" : undefined}
                  style={{ animationDelay: `${index * 55}ms`, opacity: removed ? 0.3 : 1 }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill={ITEM_COLORS[index % ITEM_COLORS.length]}
                    stroke={removed ? "#64748b" : "#ffffff"}
                    strokeWidth={removed ? "3" : "2"}
                    strokeDasharray={removed ? "4 3" : undefined}
                  />
                  <circle cx={x - 3} cy={y - 4} r="3" fill="#ffffff" fillOpacity=".7" />
                </g>
              );
            })}
            {animated && Array.from({ length: 5 }, (_, index) => (
              <path
                key={`subtract-spark-${index}`}
                className="math-twinkle"
                d={`m${250 + index * 64} 47 3 7 7 3-7 3-3 7-3-7-7-3 7-3z`}
                fill={ITEM_COLORS[index]}
                style={{ animationDelay: `${index * 140}ms` }}
              />
            ))}
          </>
        )}
      </svg>
    </figure>
  );
};

const NumberLineVisual = ({
  a,
  b,
  operation,
  label,
  animated = false,
}: {
  a: number;
  b: number;
  operation: "add" | "subtract";
  label: string;
  animated?: boolean;
}) => {
  const direction = operation === "add" ? 1 : -1;
  const result = a + direction * b;
  const xFor = (number: number) => 42 + number * 33.8;
  const hops = Array.from({ length: b }, (_, index) => {
    const from = a + direction * index;
    const to = from + direction;
    const x1 = xFor(from);
    const x2 = xFor(to);
    const peak = index % 2 === 0 ? 70 : 81;
    return { from, to, x1, x2, peak, index };
  });

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 212" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="206" rx="24" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="3" />
        <path d="M42 145H718" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        {Array.from({ length: 21 }, (_, number) => (
          <g key={`number-${number}`}>
            <path d={`M${xFor(number)} 137v16`} stroke={number === 10 ? "#f97316" : "#94a3b8"} strokeWidth={number === 10 ? "3" : "2"} />
            {(number % 2 === 0 || number === a || number === result) && (
              <text x={xFor(number)} y="178" textAnchor="middle" fill={number === 10 ? "#c2410c" : "#475569"} fontSize={number === a || number === result ? "15" : "12"} fontWeight={number === a || number === result ? "900" : "600"}>
                {number}
              </text>
            )}
          </g>
        ))}
        <path d={`M${xFor(10)} 111v39`} stroke="#f97316" strokeWidth="3" strokeDasharray="4 4" />
        {hops.map(({ from, to, x1, x2, peak, index }) => (
          <g key={`hop-${index}`}>
            <path
              d={`M${x1} 135 Q${(x1 + x2) / 2} ${peak} ${x2} 135`}
              fill="none"
              stroke={operation === "add" ? "#8b5cf6" : "#f97316"}
              strokeWidth="3"
              strokeLinecap="round"
              className={animated ? "math-hop-path" : undefined}
              style={{ animationDelay: `${index * 120}ms` }}
            />
            {animated && (
              <circle
                cx={(x1 + x2) / 2}
                cy={peak}
                r="5"
                fill={operation === "add" ? "#a78bfa" : "#fb923c"}
                className="math-hop-dot"
                style={{ animationDelay: `${index * 120}ms` }}
              />
            )}
            <title>{`${from} → ${to}`}</title>
          </g>
        ))}
        <circle cx={xFor(a)} cy="145" r="10" fill="#f59e0b" stroke="#ffffff" strokeWidth="3" />
        <circle cx={xFor(result)} cy="145" r="13" fill="none" stroke="#22c55e" strokeWidth="4" className={animated ? "math-finish-pulse" : undefined} />
        {animated && lessonMascot(operation, xFor(a), xFor(result))}
        <g className={animated ? "math-operation-badge" : undefined}>
          <rect x="310" y="17" width="140" height="39" rx="18" fill={operation === "add" ? "#ede9fe" : "#ffedd5"} />
          <text x="380" y="43" textAnchor="middle" fill={operation === "add" ? "#6d28d9" : "#c2410c"} fontSize="16" fontWeight="900">
            {a} {operation === "add" ? "+" : "−"} {b}
          </text>
        </g>
      </svg>
    </figure>
  );
};

const lessonMascot = (operation: "add" | "subtract", xStart: number, xEnd: number) =>
  operation === "add" ? (
    <g className="math-frog-hop" style={{ transform: `translateX(${Math.min(490, Math.max(-180, xEnd - xStart))}px)` }}>
      <ellipse cx={xStart} cy="91" rx="17" ry="12" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
      <circle cx={xStart - 7} cy="82" r="6" fill="#86efac" stroke="#15803d" strokeWidth="2" />
      <circle cx={xStart + 7} cy="82" r="6" fill="#86efac" stroke="#15803d" strokeWidth="2" />
      <circle cx={xStart - 7} cy="82" r="2" fill="#0f172a" />
      <circle cx={xStart + 7} cy="82" r="2" fill="#0f172a" />
      <path d={`M${xStart - 5} 96q5 5 10 0`} fill="none" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
    </g>
  ) : (
    <g className="math-plane-fly" style={{ transform: `translateX(${Math.min(490, Math.max(-180, xEnd - xStart))}px)` }}>
      <path d={`M${xStart - 19} 88l38 8-38 8 8-8z`} fill="#38bdf8" stroke="#0369a1" strokeWidth="2" strokeLinejoin="round" />
      <circle cx={xStart + 3} cy="96" r="3" fill="#fff" />
    </g>
  );

const TensOnesVisual = ({
  a,
  b,
  operation,
  label,
  animated = false,
}: {
  a: number;
  b: number;
  operation: "add" | "subtract";
  label: string;
  animated?: boolean;
}) => {
  const renderBlocks = (number: number, x: number, color: string, key: string) => (
    <g key={key}>
      <rect x={x} y="18" width="298" height="184" rx="20" fill="#ffffff" fillOpacity=".76" stroke={color} strokeOpacity=".5" strokeWidth="2" />
      <text x={x + 149} y="46" textAnchor="middle" fill="#334155" fontSize="27" fontWeight="900">{number}</text>
      <text x={x + 42} y="67" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">×10</text>
      <text x={x + 149} y="176" textAnchor="middle" fill="#64748b" fontSize="12" fontWeight="800">×1</text>
      {Array.from({ length: Math.floor(number / 10) }, (_, index) => (
        <g key={`${key}-ten-${index}`} className={animated ? "math-item-pop" : undefined} style={{ animationDelay: `${index * 65}ms` }}>
          <rect x={x + 31 + index * 25} y="77" width="18" height="76" rx="5" fill={color} stroke="#ffffff" strokeWidth="2" />
          <path d={`M${x + 33 + index * 25} 94h14m-14 16h14m-14 16h14m-14 16h14`} stroke="#ffffff" strokeOpacity=".75" strokeWidth="2" />
        </g>
      ))}
      {Array.from({ length: number % 10 }, (_, index) => (
        <circle
          key={`${key}-one-${index}`}
          className={animated ? "math-item-slide-in" : undefined}
          style={{ animationDelay: `${(Math.floor(number / 10) + index) * 70}ms` }}
          cx={x + 64 + index * 21}
          cy="160"
          r="8"
          fill={ITEM_COLORS[index % ITEM_COLORS.length]}
          stroke="#ffffff"
          strokeWidth="2"
        />
      ))}
    </g>
  );

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 220" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="214" rx="24" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
        {renderBlocks(a, 32, "#38bdf8", "first")}
        {renderBlocks(b, 430, "#a78bfa", "second")}
        <circle cx="380" cy="111" r="31" fill={operation === "add" ? "#ede9fe" : "#ffedd5"} />
        <text x="380" y="124" textAnchor="middle" fill={operation === "add" ? "#6d28d9" : "#c2410c"} fontSize="38" fontWeight="900">
          {operation === "add" ? "+" : "−"}
        </text>
        {animated && <path className="math-twinkle" d="m380 56 4 9 10 1-8 6 3 10-9-5-8 5 3-10-8-6 10-1z" fill="#facc15" />}
      </svg>
    </figure>
  );
};

const ColumnMethodVisual = ({
  a,
  b,
  operation,
  label,
  animated = false,
}: {
  a: number;
  b: number;
  operation: "add" | "subtract";
  label: string;
  animated?: boolean;
}) => {
  const isAddition = operation === "add";
  const result = isAddition ? a + b : a - b;
  const carry = isAddition && (a % 10) + (b % 10) >= 10;
  const borrow = !isAddition && a % 10 < b % 10;
  const tensA = Math.floor(a / 10);
  const onesA = a % 10;
  const tensB = Math.floor(b / 10);
  const onesB = b % 10;

  return (
    <figure className="mx-auto w-full max-w-2xl">
      <svg viewBox="0 0 620 280" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="614" height="274" rx="24" fill={isAddition ? "#f5f3ff" : "#fff7ed"} stroke={isAddition ? "#c4b5fd" : "#fdba74"} strokeWidth="3" />
        <text x="310" y="39" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="800">10</text>
        <text x="411" y="39" textAnchor="middle" fill="#64748b" fontSize="14" fontWeight="800">1</text>
        {carry && <text className={animated ? "math-twinkle" : undefined} x="310" y="66" textAnchor="middle" fill="#ea580c" fontSize="19" fontWeight="900">1</text>}
        {borrow && (
          <>
            <text className={animated ? "math-twinkle" : undefined} x="310" y="66" textAnchor="middle" fill="#ea580c" fontSize="16" fontWeight="900">{tensA - 1}</text>
            <text className={animated ? "math-twinkle" : undefined} x="411" y="66" textAnchor="middle" fill="#ea580c" fontSize="16" fontWeight="900">{onesA + 10}</text>
          </>
        )}
        <g className={animated ? "math-item-pop" : undefined}>
          <text x="310" y="111" textAnchor="middle" fill="#1e293b" fontSize="31" fontWeight="900">{tensA}</text>
          <text x="411" y="111" textAnchor="middle" fill="#1e293b" fontSize="31" fontWeight="900">{onesA}</text>
        </g>
        <text x="235" y="158" textAnchor="middle" fill={isAddition ? "#6d28d9" : "#c2410c"} fontSize="30" fontWeight="900">{isAddition ? "+" : "−"}</text>
        <g className={animated ? "math-item-slide-in" : undefined}>
          <text x="310" y="158" textAnchor="middle" fill="#334155" fontSize="31" fontWeight="900">{tensB}</text>
          <text x="411" y="158" textAnchor="middle" fill="#334155" fontSize="31" fontWeight="900">{onesB}</text>
        </g>
        <path d="M265 174h195" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <g className={animated ? "math-operation-badge" : undefined}>
          <rect x="267" y="190" width="191" height="58" rx="17" fill={isAddition ? "#dcfce7" : "#dbeafe"} />
          <text x="310" y="230" textAnchor="middle" fill="#166534" fontSize="31" fontWeight="900">{Math.floor(result / 10)}</text>
          <text x="411" y="230" textAnchor="middle" fill="#166534" fontSize="31" fontWeight="900">{result % 10}</text>
        </g>
        {animated && <circle className="math-finish-pulse" cx="487" cy="218" r="9" fill="#facc15" />}
      </svg>
    </figure>
  );
};

const FactFamilyVisual = ({
  a,
  b,
  operation,
  label,
  animated = false,
}: {
  a: number;
  b: number;
  operation: "add" | "subtract";
  label: string;
  animated?: boolean;
}) => {
  const whole = operation === "add" ? a + b : a;
  const firstPart = operation === "add" ? a : a - b;
  const secondPart = b;
  const check = operation === "add" ? `${whole} − ${b} = ${a}` : `${a - b} + ${b} = ${a}`;

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 300" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="294" rx="24" fill="#fdf2f8" stroke="#fbcfe8" strokeWidth="3" />
        <path d="M240 91 380 205 520 91" fill="none" stroke="#c084fc" strokeWidth="5" strokeDasharray="9 8" className={animated ? "math-hop-path" : undefined} />
        <g className={animated ? "math-item-pop" : undefined}>
          <rect x="154" y="47" width="172" height="78" rx="23" fill="#dbeafe" stroke="#38bdf8" strokeWidth="3" />
          <text x="240" y="96" textAnchor="middle" fill="#075985" fontSize="31" fontWeight="900">{firstPart}</text>
        </g>
        <g className={animated ? "math-item-slide-in" : undefined}>
          <rect x="434" y="47" width="172" height="78" rx="23" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="3" />
          <text x="520" y="96" textAnchor="middle" fill="#5b21b6" fontSize="31" fontWeight="900">{secondPart}</text>
        </g>
        <g className={animated ? "math-operation-badge" : undefined}>
          <rect x="294" y="175" width="172" height="72" rx="22" fill="#dcfce7" stroke="#22c55e" strokeWidth="3" />
          <text x="380" y="221" textAnchor="middle" fill="#166534" fontSize="31" fontWeight="900">{whole}</text>
        </g>
        <text x="380" y="274" textAnchor="middle" fill="#475569" fontSize="19" fontWeight="800">
          {operation === "add" ? `${a} + ${b} = ${whole}` : `${a} − ${b} = ${whole - b}`}
        </text>
        {animated && <path className="math-twinkle" d="m675 49 5 11 12 1-9 7 3 12-11-6-10 6 3-12-9-7 12-1z" fill="#facc15" />}
      </svg>
      <p className="sr-only">{check}</p>
    </figure>
  );
};

const Grade2Visual = ({
  lessonId,
  example,
  label,
  animated = false,
}: {
  lessonId: AdditionSubtractionTo100LessonId;
  example: Example;
  label: string;
  animated?: boolean;
}) => {
  if (lessonId === "k2-add-no-carry" || lessonId === "k2-subtract-no-borrow") {
    return <TensOnesVisual a={example.a} b={example.b} operation={example.operation} label={label} animated={animated} />;
  }
  if (lessonId === "k2-add-with-carry" || lessonId === "k2-subtract-with-borrow") {
    return <ColumnMethodVisual a={example.a} b={example.b} operation={example.operation} label={label} animated={animated} />;
  }
  return <FactFamilyVisual a={example.a} b={example.b} operation={example.operation} label={label} animated={animated} />;
};

const ExampleVisual = ({
  lessonId,
  example,
  label,
}: {
  lessonId: AdditionSubtractionTo20LessonId;
  example: Example;
  label: string;
}) =>
  isGrade2Lesson(lessonId) ? (
    <Grade2Visual lessonId={lessonId} example={example} label={label} />
  ) : lessonId === "addition-strategies" || lessonId === "subtraction-strategies" ? (
    <NumberLineVisual a={example.a} b={example.b} operation={example.operation} label={label} />
  ) : (
    <CounterGroupsVisual a={example.a} b={example.b} operation={example.operation} label={label} />
  );

const ChallengeVisual = ({
  lessonId,
  example,
  label,
  replayKey,
}: {
  lessonId: AdditionSubtractionTo20LessonId;
  example: Example;
  label: string;
  replayKey: number;
}) => (
  <div key={replayKey}>
    {isGrade2Lesson(lessonId) ? (
      <Grade2Visual lessonId={lessonId} example={example} label={label} animated />
    ) : lessonId === "addition-strategies" || lessonId === "subtraction-strategies" ? (
      <NumberLineVisual a={example.a} b={example.b} operation={example.operation} label={label} animated />
    ) : (
      <CounterGroupsVisual a={example.a} b={example.b} operation={example.operation} label={label} animated />
    )}
  </div>
);

const celebrate = (index: number) => (
  <svg viewBox="0 0 180 56" className="mx-auto h-12 w-36" aria-hidden="true">
    {[24, 58, 91, 124, 157].map((x, starIndex) => (
      <path
        key={x}
        className="math-win-star"
        style={{ animationDelay: `${starIndex * 90 + index * 10}ms` }}
        d={`m${x} 8 5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z`}
        fill={["#fbbf24", "#fb7185", "#38bdf8", "#a78bfa", "#4ade80"][starIndex]}
      />
    ))}
  </svg>
);

const getChoices = (result: number, maxValue = 20) =>
  [result, result - 1, result + 1, result + 2, result - 2, 0, 20]
    .filter((choice, index, options) => choice >= 0 && choice <= maxValue && options.indexOf(choice) === index)
    .slice(0, 3);

const PenjumlahanPenguranganSampai20Page = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_ADD_SUBTRACT_TO_20_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const grade2Lesson = isGrade2Lesson(lessonId);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const challenge = lesson.examples[roundIndex % lesson.examples.length];
  const result = getResult(challenge);
  const choices = getChoices(result, grade2Lesson ? 100 : 20);
  const outerBg = isDark
    ? "gradient-space"
    : theme === "pastel"
      ? "bg-gradient-to-br from-purple-50 via-white to-pink-50"
      : theme === "forest"
        ? "bg-gradient-to-br from-green-50 via-white to-emerald-50"
        : theme === "sunset"
          ? "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"
          : "bg-gradient-to-br from-blue-50 via-white to-sky-50";
  const card = isDark
    ? "border-white/10 bg-slate-950/75 text-white"
    : "border-sky-200 bg-white/90 text-slate-800";
  const muted = isDark ? "text-white/65" : "text-slate-600";

  const chooseAnswer = (value: number) => {
    if (feedback === "correct") return;
    playPopSound();
    setSelectedAnswer(value);
    const isCorrect = value === result;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCompletedRounds((previous) => previous + 1);
  };
  const nextChallenge = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % lesson.examples.length);
    setSelectedAnswer(null);
    setFeedback(null);
    setReplayKey((previous) => previous + 1);
  };
  const retryChallenge = () => {
    setSelectedAnswer(null);
    setFeedback(null);
    setReplayKey((previous) => previous + 1);
  };
  const replayAnimation = () => {
    playPopSound();
    setReplayKey((previous) => previous + 1);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes counterPop {
          0% { opacity: 0; transform: translateY(20px) scale(.5) rotate(-12deg); }
          70% { opacity: 1; transform: translateY(-4px) scale(1.13) rotate(5deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }
        @keyframes counterFlyIn {
          0% { opacity: 0; transform: translateX(90px) scale(.55) rotate(25deg); }
          65% { opacity: 1; transform: translateX(-6px) scale(1.12) rotate(-4deg); }
          100% { opacity: 1; transform: translateX(0) scale(1) rotate(0); }
        }
        @keyframes hopDraw {
          from { stroke-dasharray: 1 90; stroke-dashoffset: 90; opacity: .25; }
          to { stroke-dasharray: 90 0; stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes hopDot {
          0%, 100% { transform: translateY(0) scale(.75); opacity: .4; }
          50% { transform: translateY(-13px) scale(1.3); opacity: 1; }
        }
        @keyframes frogJump {
          0%, 100% { transform: translateY(0) rotate(0); }
          45% { transform: translateY(-23px) rotate(-8deg); }
          70% { transform: translateY(2px) rotate(5deg); }
        }
        @keyframes planeGlide {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-13px) rotate(-5deg); }
        }
        @keyframes sceneAura {
          0%, 100% { transform: scale(.85); opacity: .25; }
          50% { transform: scale(1.12); opacity: .8; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: .25; transform: scale(.6) rotate(0); }
          50% { opacity: 1; transform: scale(1.25) rotate(35deg); }
        }
        @keyframes finishPulse {
          0%, 100% { transform: scale(.82); opacity: .5; }
          50% { transform: scale(1.35); opacity: 1; }
        }
        @keyframes operationBadgePop {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-5px) rotate(1deg); }
        }
        @keyframes winStar {
          0% { opacity: 0; transform: scale(.2) rotate(-90deg); }
          65% { opacity: 1; transform: scale(1.3) rotate(18deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes answerNudge {
          0%, 100% { transform: translateX(0); }
          30% { transform: translateX(-4px); }
          60% { transform: translateX(4px); }
        }
        .math-item-pop { transform-box: fill-box; transform-origin: center; animation: counterPop .5s cubic-bezier(.2,.75,.3,1) both; }
        .math-item-slide-in { transform-box: fill-box; transform-origin: center; animation: counterFlyIn .58s cubic-bezier(.2,.75,.3,1) both; }
        .math-hop-path { animation: hopDraw .4s ease-out both; }
        .math-hop-dot { transform-box: fill-box; transform-origin: center; animation: hopDot .72s ease-in-out infinite; }
        .math-frog-hop { transform-box: fill-box; transform-origin: center; animation: frogJump .78s ease-in-out infinite; }
        .math-plane-fly { transform-box: fill-box; transform-origin: center; animation: planeGlide 1.15s ease-in-out infinite; }
        .math-scene-aura { transform-box: fill-box; transform-origin: center; animation: sceneAura 2s ease-in-out infinite; }
        .math-twinkle { transform-box: fill-box; transform-origin: center; animation: twinkle 1.3s ease-in-out infinite; }
        .math-finish-pulse { transform-box: fill-box; transform-origin: center; animation: finishPulse .8s ease-in-out infinite; }
        .math-operation-badge { transform-box: fill-box; transform-origin: center; animation: operationBadgePop 1.5s ease-in-out infinite; }
        .math-win-star { transform-box: fill-box; transform-origin: center; animation: winStar .55s cubic-bezier(.2,.75,.3,1) both; }
        .math-wrong-answer { animation: answerNudge .3s ease-in-out; }
        @media (prefers-reduced-motion: reduce) {
          .math-item-pop, .math-item-slide-in, .math-hop-path, .math-hop-dot, .math-frog-hop,
          .math-plane-fly, .math-scene-aura, .math-twinkle, .math-finish-pulse,
          .math-operation-badge, .math-win-star, .math-wrong-answer {
            animation: none !important;
          }
          .math-item-pop, .math-item-slide-in, .math-win-star { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {grade2Lesson ? content.common.grade2Label : content.common.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(lesson.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${muted}`}>{lesson.subtitle}</p>
        </header>

        <section className={`mb-5 rounded-2xl border p-5 md:p-6 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            {content.common.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base"><strong>{lesson.highlightTerm}</strong> {renderMath(lesson.summary)}</p>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.common.tipLabel}</strong>{renderMath(lesson.quote)}
          </blockquote>
          <div className={`mt-5 rounded-2xl border p-3 md:p-4 ${isDark ? "border-white/10 bg-white/5" : "border-cyan-100 bg-white/75"}`}>
            <p className={`mb-3 text-center text-sm font-bold ${muted}`}>{lesson.visualLabel}</p>
            {grade2Lesson ? (
              <Grade2Visual
                lessonId={lessonId}
                example={lesson.examples[0]}
                label={lesson.visualLabel}
                animated
              />
            ) : lessonId === "addition-strategies" || lessonId === "subtraction-strategies" ? (
              <NumberLineVisual
                a={lesson.examples[0].a}
                b={lesson.examples[0].b}
                operation={lesson.examples[0].operation}
                label={lesson.visualLabel}
                animated
              />
            ) : (
              <CounterGroupsVisual
                a={lesson.examples[0].a}
                b={lesson.examples[0].b}
                operation={lesson.examples[0].operation}
                label={lesson.visualLabel}
                animated
              />
            )}
          </div>
        </section>

        <section className={`mb-7 rounded-2xl border p-5 md:p-6 ${isDark ? "border-violet-400/20 bg-violet-950/35" : "border-violet-200 bg-violet-50/80"}`}>
          <h2 className={`mb-4 text-lg font-extrabold ${isDark ? "text-violet-200" : "text-violet-900"}`}>{lesson.stepsTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-2">
            {lesson.steps.map((step, index) => (
              <li key={`${lessonId}-step-${index}`} className={`flex items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed ${isDark ? "border-white/10 bg-white/5 text-white/80" : "border-violet-100 bg-white text-slate-700"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-bold text-violet-600 dark:text-violet-200">{index + 1}</span>
                {renderMath(step)}
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-8" aria-labelledby="addition-subtraction-20-examples-title">
          <h2 id="addition-subtraction-20-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
          <div className="grid gap-4">
            {lesson.examples.map((example, index) => {
              const exampleResult = getResult(example);
              const exampleSolutionKey = getSolutionKey(lessonId, example.operation);
              return (
                <article key={`${lessonId}-example-${index}`} className={`rounded-2xl border p-4 md:p-5 ${card}`}>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-extrabold">{index + 1}. {example.title}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      example.difficulty === "easy"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200"
                        : example.difficulty === "medium"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200"
                          : "bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-200"
                    }`}>{content.common.difficulty[example.difficulty]}</span>
                  </div>
                  <ExampleVisual lessonId={lessonId} example={example} label={lesson.visualLabel} />
                  <p className={`mt-3 text-sm leading-relaxed ${muted}`}><strong>{content.common.questionLabel}:</strong> {renderMath(example.question)}</p>
                  <h4 className={`mt-3 text-sm font-bold ${isDark ? "text-violet-200" : "text-violet-800"}`}>{content.common.explanationLabel}</h4>
                  <ol className={`mt-2 grid gap-2 text-sm ${muted}`}>
                    {content.common.solutionTemplates[exampleSolutionKey].map((step, stepIndex) => (
                      <li key={`${lessonId}-example-${index}-step-${stepIndex}`} className="flex gap-2">
                        <span className="font-bold">{stepIndex + 1}.</span>
                        <span>{renderMath(fillSolution(step, example.a, example.b, example.operation))}</span>
                      </li>
                    ))}
                  </ol>
                  <p className={`mt-3 rounded-xl px-3 py-2 text-sm font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-50 text-emerald-800"}`}>
                    {content.common.answerLabel}: {renderMath(`$${exampleResult}$`)}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="addition-subtraction-20-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="addition-subtraction-20-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div className="flex justify-end">
              <button type="button" onClick={replayAnimation} className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition hover:scale-105 ${isDark ? "bg-white/10 text-white hover:bg-white/15" : "bg-violet-100 text-violet-800 hover:bg-violet-200"}`}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />{content.common.replay}
              </button>
            </div>
            <div className="mt-2">
              <ChallengeVisual lessonId={lessonId} example={challenge} label={lesson.visualLabel} replayKey={replayKey} />
            </div>
            <p className={`mt-4 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.activityPrompt}</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-lg font-extrabold leading-relaxed" aria-live="polite">
              {renderMath(challenge.question)}
            </p>
            <div className="mx-auto mt-4 grid max-w-md grid-cols-3 gap-3">
              {choices.map((value, index) => {
                const isSelected = selectedAnswer === value;
                const isCorrectAnswer = feedback === "correct" && value === result;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={`${roundIndex}-${value}`}
                    type="button"
                    aria-label={`${content.common.activityPrompt} ${value}`}
                    aria-pressed={isSelected}
                    disabled={feedback === "correct"}
                    onClick={() => chooseAnswer(value)}
                    className={`math-answer-choice min-h-14 rounded-xl border-2 px-3 py-2 text-xl font-extrabold transition active:scale-95 disabled:cursor-default ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-100"
                        : isWrongAnswer
                          ? "border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-100"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                            : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
                    }`}
                    style={{ animationDelay: `${index * 110}ms` }}
                  >
                    {renderMath(`$${value}$`)}
                  </button>
                );
              })}
            </div>
            {feedback && (
              <div className={`mt-4 text-center text-sm font-bold ${feedback === "correct" ? "text-emerald-700 dark:text-emerald-200" : "text-rose-700 dark:text-rose-200"}`} role="status">
                {feedback === "correct" && celebrate(roundIndex)}
                <p className={feedback === "incorrect" ? "math-wrong-answer" : ""}>
                  {feedback === "correct" ? content.common.correct : content.common.incorrect}
                  {feedback === "correct" && <> {renderMath(`$${challenge.a}${challenge.operation === "add" ? "+" : "-"}${challenge.b}=${result}$`)}</>}
                </p>
              </div>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {feedback === "incorrect" && (
                <button type="button" onClick={retryChallenge} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-300 px-4 py-2 text-sm font-bold text-sky-800 transition hover:bg-sky-50 dark:border-sky-300/30 dark:text-sky-100 dark:hover:bg-white/10">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />{content.common.retry}
                </button>
              )}
              {feedback === "correct" && (
                <button type="button" onClick={nextChallenge} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-700">
                  {content.common.nextChallenge}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        <button type="button" onClick={() => navigate("/buku-animasi-matematika")} className={`mx-auto flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${isDark ? "text-white/80 hover:bg-white/10" : "text-slate-700 hover:bg-white/70"}`}>
          <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />{content.common.back}
        </button>
      </div>
    </main>
  );
};

export default PenjumlahanPenguranganSampai20Page;
