import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import {
  SD_COUNTING_TO_100_TRANSLATIONS,
  type CountingTo100LessonId,
} from "@/data/sdMembilangSampai100";

type Props = { lessonId: CountingTo100LessonId };
type Feedback = "correct" | "incorrect" | null;
type Example = (typeof SD_COUNTING_TO_100_TRANSLATIONS)["id"]["lessons"][CountingTo100LessonId]["examples"][number];
type CommonText = (typeof SD_COUNTING_TO_100_TRANSLATIONS)["id"]["common"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const accessibleMathText = (text: string) => text.replace(/\$/g, "");

const PlaceValueVisual = ({
  number,
  labels,
  label,
  animated = false,
}: {
  number: number;
  labels: Pick<CommonText, "hundredsLabel" | "tensLabel" | "onesLabel">;
  label: string;
  animated?: boolean;
}) => {
  if (number > 100) {
    return (
      <PlaceValueThousandsVisual
        number={number}
        labels={labels}
        label={label}
        animated={animated}
      />
    );
  }

  const tens = Math.floor(number / 10);
  const ones = number % 10;

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 680 232" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="674" height="226" rx="24" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
        <text x="20" y="30" fill="#075985" fontSize="15" fontWeight="800">{labels.tensLabel}</text>
        {Array.from({ length: tens }, (_, index) => {
          const x = 43 + index * 60;
          return (
            <g key={`ten-${index}`} className={animated ? "hundred-ten-rod" : undefined} style={{ animationDelay: `${index * 65}ms` }}>
              <rect x={x} y="47" width="38" height="83" rx="9" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
              {Array.from({ length: 9 }, (_, part) => (
                <path key={part} d={`M${x + 3} ${56 + part * 8}h32`} stroke="#e0f2fe" strokeWidth="2" opacity=".9" />
              ))}
              <circle cx={x + 19} cy="38" r="5" fill="#fbbf24" className={animated ? "hundred-sparkle" : undefined} />
            </g>
          );
        })}
        <text x="20" y="164" fill="#7c2d12" fontSize="15" fontWeight="800">{labels.onesLabel}</text>
        {Array.from({ length: ones }, (_, index) => {
          const gap = 30;
          const startX = 340 - ((ones - 1) * gap) / 2;
          const x = startX + index * gap;
          return (
            <g key={`one-${index}`} className={animated ? "hundred-one-bounce" : undefined} style={{ animationDelay: `${index * 75}ms` }}>
              <circle cx={x} cy="178" r="11" fill={["#fb7185", "#f59e0b", "#22c55e", "#8b5cf6", "#06b6d4"][index % 5]} stroke="#ffffff" strokeWidth="2" />
              <circle cx={x - 3} cy="174" r="3" fill="#ffffff" fillOpacity=".75" />
            </g>
          );
        })}
        <g className={animated ? "hundred-number-bob" : undefined}>
          <rect x="565" y="151" width="91" height="53" rx="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
          <text x="610" y="186" textAnchor="middle" fill="#92400e" fontSize="24" fontWeight="900">{number}</text>
        </g>
      </svg>
    </figure>
  );
};

const PlaceValueThousandsVisual = ({
  number,
  labels,
  label,
  animated = false,
}: {
  number: number;
  labels: Pick<CommonText, "hundredsLabel" | "tensLabel" | "onesLabel">;
  label: string;
  animated?: boolean;
}) => {
  const counts = number === 1000
    ? [10, 0, 0]
    : [Math.floor(number / 100), Math.floor(number / 10) % 10, number % 10];
  const placeLabels = [labels.hundredsLabel, labels.tensLabel, labels.onesLabel];
  const colors = [
    { fill: "#fbbf24", stroke: "#b45309" },
    { fill: "#38bdf8", stroke: "#0369a1" },
    { fill: "#fb7185", stroke: "#be123c" },
  ];

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 680 258" role="img" aria-label={`${label}: ${number}`} className="mx-auto w-full">
        <title>{label}: {number}</title>
        <rect x="3" y="3" width="674" height="252" rx="24" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
        {counts.map((count, placeIndex) => {
          const x = 14 + placeIndex * 221;
          const color = colors[placeIndex];
          return (
            <g key={placeLabels[placeIndex]}>
              <rect x={x} y="14" width="210" height="228" rx="19" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
              <text x={x + 105} y="43" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="800">
                {placeLabels[placeIndex]}
              </text>
              {count === 0 ? (
                <text x={x + 105} y="143" textAnchor="middle" fill="#94a3b8" fontSize="35" fontWeight="900">0</text>
              ) : Array.from({ length: count }, (_, index) => {
                const itemX = x + 36 + (index % 5) * 34;
                const itemY = 76 + Math.floor(index / 5) * 36;
                const className = animated ? "hundred-sequence-card" : undefined;
                if (placeIndex === 2) {
                  return (
                    <circle
                      key={index}
                      className={className}
                      cx={itemX + 10}
                      cy={itemY + 10}
                      r="10"
                      fill={color.fill}
                      stroke={color.stroke}
                      strokeWidth="2"
                      style={{ animationDelay: `${index * 70}ms` }}
                    />
                  );
                }
                return (
                  <rect
                    key={index}
                    className={className}
                    x={itemX}
                    y={itemY}
                    width={placeIndex === 0 ? "24" : "17"}
                    height={placeIndex === 0 ? "24" : "28"}
                    rx={placeIndex === 0 ? "5" : "7"}
                    fill={color.fill}
                    stroke={color.stroke}
                    strokeWidth="2"
                    style={{ animationDelay: `${index * 70}ms` }}
                  />
                );
              })}
              <text x={x + 105} y="222" textAnchor="middle" fill={color.stroke} fontSize="16" fontWeight="900">
                {count} {placeLabels[placeIndex].toLocaleLowerCase()}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
};

const SequenceVisual = ({
  numbers,
  answer,
  label,
  animated = false,
}: {
  numbers: number[];
  answer: number;
  label: string;
  animated?: boolean;
}) => {
  const visibleNumbers = [...new Set([...numbers, answer])].sort((a, b) => a - b);
  const start = visibleNumbers[0] ?? answer;
  const end = visibleNumbers[visibleNumbers.length - 1] ?? answer;
  const distance = Math.max(1, end - start);

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 680 174" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="674" height="168" rx="24" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="3" />
        <path d="M56 126H624l-12-8m12 8-12 8" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 11 }, (_, index) => (
          <g key={`tick-${index}`}>
            <path d={`M${56 + index * 56.8} 119v14`} stroke="#94a3b8" strokeWidth="2" />
            {index % 2 === 0 && <text x={56 + index * 56.8} y="153" textAnchor="middle" fill="#64748b" fontSize="11">{Math.round(index * 10)}</text>}
          </g>
        ))}
        {visibleNumbers.map((number, index) => {
          const x = visibleNumbers.length === 1
            ? 340
            : 68 + ((number - start) / distance) * 544;
          const isMissing = number === answer;
          return (
            <g key={`${number}-${index}`} className={animated ? "hundred-sequence-card" : undefined} style={{ animationDelay: `${index * 110}ms` }}>
              <rect x={x - 29} y={isMissing ? 27 : 39} width="58" height="49" rx="14" fill={isMissing ? "#fef3c7" : ["#bae6fd", "#bbf7d0", "#ddd6fe"][index % 3]} stroke={isMissing ? "#f59e0b" : "#38bdf8"} strokeWidth={isMissing ? "3" : "2"} strokeDasharray={isMissing ? "5 4" : undefined} />
              <text x={x} y="71" textAnchor="middle" fill={isMissing ? "#92400e" : "#0c4a6e"} fontSize={isMissing ? "25" : "21"} fontWeight="900">{isMissing ? "?" : number}</text>
              {animated && <circle className="hundred-trail-spark" cx={x} cy="22" r="4" fill="#fb7185" style={{ animationDelay: `${index * 150}ms` }} />}
            </g>
          );
        })}
      </svg>
    </figure>
  );
};

const NameNumberVisual = ({
  number,
  word,
  labels,
  label,
  animated = false,
}: {
  number: number;
  word: string;
  labels: Pick<CommonText, "hundredsLabel" | "tensLabel" | "onesLabel">;
  label: string;
  animated?: boolean;
}) => (
  <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
    <PlaceValueVisual number={number} labels={labels} label={label} animated={animated} />
    <div className={`number-name-card rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50 px-4 py-4 text-center text-lg font-extrabold text-violet-900 dark:border-violet-300/30 dark:bg-violet-400/10 dark:text-violet-100 ${animated ? "number-name-wiggle" : ""}`}>
      <span className="block text-xs font-bold uppercase tracking-wider opacity-70">{number}</span>
      <span className="mt-1 block">{word}</span>
    </div>
  </div>
);

const WordPromptVisual = ({
  word,
  label,
  animated = false,
}: {
  word: string;
  label: string;
  animated?: boolean;
}) => (
  <figure className="mx-auto w-full max-w-2xl">
    <div
      role="img"
      aria-label={`${label}: ${word}`}
      className={`number-name-card flex min-h-28 items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-violet-300 bg-violet-50 px-5 py-5 text-center text-xl font-extrabold text-violet-900 shadow-sm dark:border-violet-300/30 dark:bg-violet-400/10 dark:text-violet-100 sm:text-2xl ${animated ? "number-name-wiggle" : ""}`}
    >
      <Sparkles className="h-6 w-6 shrink-0 text-amber-500" aria-hidden="true" />
      <span>{word}</span>
      <Sparkles className="h-6 w-6 shrink-0 text-cyan-500" aria-hidden="true" />
    </div>
  </figure>
);

const CompareVisual = ({
  numbers,
  label,
  animated = false,
}: {
  numbers: number[];
  label: string;
  animated?: boolean;
}) => {
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const scale = max > 100 ? 1000 : 100;
  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 680 196" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="674" height="190" rx="24" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="3" />
        {numbers.map((number, index) => (
          <g key={`card-${number}-${index}`} className={animated ? "hundred-race-card" : undefined} style={{ animationDelay: `${index * 130}ms` }}>
            <rect x={100 + index * (480 / Math.max(1, numbers.length))} y="19" width="90" height="49" rx="15" fill={["#bae6fd", "#fde68a", "#ddd6fe"][index % 3]} stroke="#64748b" strokeOpacity=".3" strokeWidth="2" />
            <text x={145 + index * (480 / Math.max(1, numbers.length))} y="51" textAnchor="middle" fill="#1e293b" fontSize="23" fontWeight="900">{number}</text>
          </g>
        ))}
        <path d="M64 132H616l-12-8m12 8-12 8" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 11 }, (_, index) => (
          <g key={`major-${index}`}>
            <path d={`M${64 + index * 55.2} 123v18`} stroke="#94a3b8" strokeWidth="2" />
            {index % 2 === 0 && <text x={64 + index * 55.2} y="164" textAnchor="middle" fill="#64748b" fontSize="11">{index * (scale / 10)}</text>}
          </g>
        ))}
        {numbers.map((number, index) => {
          const x = 64 + (number / scale) * 552;
          const y = 110 - index * 13;
          return (
            <g key={`marker-${number}-${index}`} className={animated ? "hundred-race-marker" : undefined} style={{ animationDelay: `${index * 180}ms` }}>
              <circle cx={x} cy={y} r="9" fill={["#f43f5e", "#f59e0b", "#8b5cf6"][index % 3]} stroke="#fff" strokeWidth="2" />
              <text x={x} y={y - 14} textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">{number}</text>
            </g>
          );
        })}
        <text x="20" y="187" fill="#64748b" fontSize="10">0</text>
        <text x="638" y="187" fill="#64748b" fontSize="10">{scale}</text>
        {animated && <path className="hundred-race-flash" d={`M${64 + ((min + max) / (scale * 2)) * 552} 95h26l-8-7m8 7-8 7`} fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
    </figure>
  );
};

const OperationVisual = ({
  example,
  labels,
  animated = false,
  showAnswer = true,
}: {
  example: Example;
  labels: Pick<CommonText, "hundredsLabel" | "tensLabel" | "onesLabel">;
  animated?: boolean;
  showAnswer?: boolean;
}) => {
  const [first = 0, second = 0] = example.visualNumbers;
  const placeValues = (value: number) => value === 1000
    ? [1000, 0, 0]
    : [Math.floor(value / 100) * 100, Math.floor(value / 10) % 10 * 10, value % 10];
  const placeLabels = [labels.hundredsLabel, labels.tensLabel, labels.onesLabel];
  const breakdowns = [first, second, example.number].map(placeValues);
  const operation = "operation" in example && example.operation === "subtract" ? "−" : "+";

  return (
    <figure className="mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-white to-cyan-50 p-4 shadow-sm">
      <div className={`flex flex-wrap items-center justify-center gap-3 text-2xl font-black text-slate-800 sm:text-3xl ${animated ? "hundred-number-bob" : ""}`}>
        <span className="rounded-2xl bg-sky-100 px-4 py-3">{first}</span>
        <span className="text-amber-600">{operation}</span>
        <span className="rounded-2xl bg-violet-100 px-4 py-3">{second}</span>
        <span className="text-emerald-600">=</span>
        <span className="rounded-2xl bg-emerald-100 px-4 py-3">{showAnswer ? example.number : "?"}</span>
      </div>
      <div className="mt-4 grid gap-2 text-center sm:grid-cols-3">
        {breakdowns.slice(0, showAnswer ? 3 : 2).map((parts, index) => (
          <div
            key={`breakdown-${index}`}
            className={`rounded-xl border border-white bg-white/80 p-2 text-sm text-slate-700 shadow-sm ${animated ? "hundred-sequence-card" : ""}`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="font-bold text-slate-500">{index === 0 ? "A" : index === 1 ? "B" : "="}</div>
            <div className="mt-1 font-extrabold">{index < 2 && `${index === 0 ? first : second} = `}{parts.join(" + ")}</div>
            <div className="mt-1 text-xs text-slate-500">{placeLabels.join(" · ")}</div>
          </div>
        ))}
      </div>
    </figure>
  );
};

const ExampleVisual = ({
  lessonId,
  example,
  common,
  label,
}: {
  lessonId: CountingTo100LessonId;
  example: Example;
  common: CommonText;
  label: string;
}) => {
  if ("visualType" in example) {
    switch (example.visualType) {
      case "number-name":
        return "writtenNumber" in example && example.writtenNumber
          ? <NameNumberVisual number={example.number} word={example.writtenNumber} labels={common} label={label} />
          : <PlaceValueVisual number={example.number} labels={common} label={label} />;
      case "compare":
      case "order":
        return <CompareVisual numbers={example.visualNumbers} label={label} />;
      case "sequence":
        return <SequenceVisual numbers={example.visualNumbers} answer={example.number} label={label} />;
      case "place-value":
        return <PlaceValueVisual number={example.number} labels={common} label={label} />;
      case "operation":
        return <OperationVisual example={example} labels={common} />;
    }
  }
  if (lessonId === "compare-order-100") {
    return <CompareVisual numbers={example.visualNumbers} label={label} />;
  }
  if ((lessonId === "read-write-100" || lessonId === "k2-read-write-100") && "writtenNumber" in example && example.writtenNumber) {
    return <NameNumberVisual number={example.number} word={example.writtenNumber} labels={common} label={label} />;
  }
  if (lessonId === "count-21-50" || lessonId === "count-51-100") {
    return <SequenceVisual numbers={example.visualNumbers} answer={example.number} label={label} />;
  }
  return <PlaceValueVisual number={example.number} labels={common} label={label} />;
};

const ActivityVisual = ({
  lessonId,
  example,
  common,
  label,
  showAnswer = false,
}: {
  lessonId: CountingTo100LessonId;
  example: Example;
  common: CommonText;
  label: string;
  showAnswer?: boolean;
}) => {
  if ("visualType" in example) {
    switch (example.visualType) {
      case "number-name":
        return "writtenNumber" in example && example.writtenNumber
          ? <WordPromptVisual word={example.writtenNumber} label={label} animated />
          : <PlaceValueVisual number={example.number} labels={common} label={label} animated />;
      case "compare":
      case "order":
        return <CompareVisual numbers={example.visualNumbers} label={label} animated />;
      case "sequence":
        return <SequenceVisual numbers={example.visualNumbers} answer={example.number} label={label} animated />;
      case "place-value":
        return <PlaceValueVisual number={example.number} labels={common} label={label} animated />;
      case "operation":
        return <OperationVisual example={example} labels={common} animated showAnswer={showAnswer} />;
    }
  }
  if (lessonId === "compare-order-100") {
    return <CompareVisual numbers={example.visualNumbers} label={label} animated />;
  }
  if ((lessonId === "read-write-100" || lessonId === "k2-read-write-100") && "writtenNumber" in example && example.writtenNumber) {
    return <WordPromptVisual word={example.writtenNumber} label={label} animated />;
  }
  if (lessonId === "count-21-50" || lessonId === "count-51-100") {
    return <SequenceVisual numbers={example.visualNumbers} answer={example.number} label={label} animated />;
  }
  return <PlaceValueVisual number={example.number} labels={common} label={label} animated />;
};

const NumberBuddy = () => (
  <svg viewBox="0 0 120 96" className="h-20 w-24" aria-hidden="true">
    <path d="m31 29-8-16 23 7m43 9 8-16-23 7" fill="#fdba74" stroke="#c2410c" strokeWidth="3" strokeLinejoin="round" />
    <g className="k2-number-buddy">
      <rect x="27" y="24" width="66" height="59" rx="23" fill="#fb923c" stroke="#c2410c" strokeWidth="3" />
      <rect x="39" y="43" width="42" height="25" rx="10" fill="#fff7ed" />
      <circle cx="47" cy="38" r="4" fill="#422006" />
      <circle cx="73" cy="38" r="4" fill="#422006" />
      <circle cx="37" cy="52" r="4" fill="#fb7185" />
      <circle cx="83" cy="52" r="4" fill="#fb7185" />
      <path d="M53 54h14m-7-7v14" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 77v8m20-8v8" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
      <path className="k2-number-buddy-wave" d="M91 48q15-9 16-21" fill="none" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
      <circle cx="106" cy="23" r="4" fill="#facc15" />
    </g>
    <path className="k2-buddy-sparkle" d="m15 43 3 7 7 2-7 3-3 7-3-7-7-3 7-2z" fill="#facc15" />
    <path className="k2-buddy-sparkle" d="m102 72 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#a78bfa" />
  </svg>
);

const MembilangSampai100Page = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_COUNTING_TO_100_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const isGrade2Lesson = lessonId.startsWith("k2-");
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const challenge = lesson.examples[roundIndex % lesson.examples.length];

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
  const summaryExample = lesson.examples[0];

  const chooseAnswer = (answer: string) => {
    if (feedback === "correct") return;
    playPopSound();
    setSelectedAnswer(answer);
    const isCorrect = answer === challenge.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCompletedRounds((previous) => previous + 1);
  };
  const nextChallenge = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % lesson.examples.length);
    setSelectedAnswer(null);
    setFeedback(null);
  };
  const retryChallenge = () => {
    setSelectedAnswer(null);
    setFeedback(null);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes tenRodBuild {
          0% { opacity: 0; transform: translateY(28px) scaleY(.2); }
          70% { opacity: 1; transform: translateY(-4px) scaleY(1.05); }
          100% { opacity: 1; transform: translateY(0) scaleY(1); }
        }
        @keyframes oneBounce {
          0%, 100% { transform: translateY(0) scale(1); }
          45% { transform: translateY(-13px) scale(1.12); }
          65% { transform: translateY(2px) scale(.96); }
        }
        @keyframes numberBob {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-7px) rotate(2deg); }
        }
        @keyframes numberCardPop {
          0% { opacity: 0; transform: translateY(-16px) rotate(-5deg) scale(.75); }
          75% { opacity: 1; transform: translateY(3px) rotate(2deg) scale(1.06); }
          100% { opacity: 1; transform: translateY(0) rotate(0) scale(1); }
        }
        @keyframes trailSparkle {
          0%, 100% { opacity: .25; transform: scale(.65) rotate(0); }
          50% { opacity: 1; transform: scale(1.3) rotate(35deg); }
        }
        @keyframes numberNameWiggle {
          0%, 100% { transform: rotate(-1deg) translateY(0); }
          50% { transform: rotate(1deg) translateY(-5px); }
        }
        @keyframes raceMarkerPulse {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0 #facc15); }
          50% { transform: scale(1.35); filter: drop-shadow(0 0 7px #facc15); }
        }
        @keyframes raceFlash {
          0%, 100% { opacity: .25; transform: translateX(-8px); }
          50% { opacity: 1; transform: translateX(9px); }
        }
        .hundred-ten-rod { transform-box: fill-box; transform-origin: center bottom; animation: tenRodBuild .65s cubic-bezier(.2,.75,.3,1) both; }
        .hundred-one-bounce { transform-box: fill-box; transform-origin: center; animation: oneBounce 1.4s ease-in-out infinite; }
        .hundred-number-bob { transform-box: fill-box; transform-origin: center; animation: numberBob 2s ease-in-out infinite; }
        .hundred-sequence-card { transform-box: fill-box; transform-origin: center; animation: numberCardPop .5s cubic-bezier(.2,.75,.3,1) both; }
        .hundred-trail-spark { transform-box: fill-box; transform-origin: center; animation: trailSparkle 1.3s ease-in-out infinite; }
        .number-name-wiggle { animation: numberNameWiggle 2.2s ease-in-out infinite; }
        .hundred-race-card { transform-box: fill-box; transform-origin: center; animation: numberCardPop .55s cubic-bezier(.2,.75,.3,1) both; }
        .hundred-race-marker circle { transform-box: fill-box; transform-origin: center; animation: raceMarkerPulse 1.5s ease-in-out infinite; }
        .hundred-race-flash { transform-box: fill-box; transform-origin: center; animation: raceFlash 1s ease-in-out infinite; }
        .hundred-sparkle { transform-box: fill-box; transform-origin: center; animation: trailSparkle 1.5s ease-in-out infinite; }
        @keyframes numberBuddyBob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-7px) rotate(2deg); }
        }
        @keyframes numberBuddyWave {
          0%, 100% { transform: rotate(0); }
          50% { transform: rotate(-24deg); }
        }
        .k2-number-buddy { transform-box: fill-box; transform-origin: center; animation: numberBuddyBob 1.8s ease-in-out infinite; }
        .k2-number-buddy-wave { transform-box: fill-box; transform-origin: 0 100%; animation: numberBuddyWave .8s ease-in-out infinite; }
        .k2-buddy-sparkle { transform-box: fill-box; transform-origin: center; animation: trailSparkle 1.15s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hundred-ten-rod, .hundred-one-bounce, .hundred-number-bob, .hundred-sequence-card,
          .hundred-trail-spark, .number-name-wiggle, .hundred-race-card,
          .hundred-race-marker circle, .hundred-race-flash, .hundred-sparkle,
          .k2-number-buddy, .k2-number-buddy-wave, .k2-buddy-sparkle {
            animation: none !important;
          }
          .hundred-ten-rod, .hundred-sequence-card, .hundred-race-card { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {isGrade2Lesson ? content.common.grade2Label : content.common.gradeLabel}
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
            <ActivityVisual lessonId={lessonId} example={summaryExample} common={content.common} label={lesson.visualLabel} showAnswer />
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

        <section className="mb-8" aria-labelledby="counting-100-examples-title">
          <h2 id="counting-100-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
          <div className="grid gap-4">
            {lesson.examples.map((example, index) => (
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
                <ExampleVisual lessonId={lessonId} example={example} common={content.common} label={lesson.visualLabel} />
                <p className={`mt-3 text-sm leading-relaxed ${muted}`}><strong>{content.common.questionLabel}:</strong> {renderMath(example.question)}</p>
                <div className={`mt-3 rounded-xl p-3 ${isDark ? "bg-violet-400/10" : "bg-violet-50"}`}>
                  <p className={`text-xs font-bold uppercase tracking-wide ${isDark ? "text-violet-200" : "text-violet-800"}`}>{content.common.explanationLabel}</p>
                  <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{renderMath(example.explanation)}</p>
                  <p className={`mt-2 text-sm font-bold ${isDark ? "text-emerald-200" : "text-emerald-800"}`}>
                    {content.common.answerLabel}: {renderMath(example.answer)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="counting-100-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="counting-100-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div key={roundIndex} className="hundred-activity-stage">
              <ActivityVisual lessonId={lessonId} example={challenge} common={content.common} label={lesson.visualLabel} showAnswer={feedback !== null} />
              {isGrade2Lesson && (
                <div className="flex justify-center" aria-hidden="true">
                  <NumberBuddy />
                </div>
              )}
            </div>
            <p className={`mt-4 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>{lesson.activityPrompt}</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-lg font-extrabold leading-relaxed" aria-live="polite">
              {renderMath(challenge.question)}
            </p>
            <div className="mx-auto mt-4 grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-3">
              {challenge.choices.map((choice, index) => {
                const isSelected = selectedAnswer === choice;
                const isCorrectAnswer = feedback === "correct" && choice === challenge.answer;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={`${roundIndex}-${choice}-${index}`}
                    type="button"
                    aria-label={`${content.common.activityPrompt} ${accessibleMathText(choice)}`}
                    aria-pressed={isSelected}
                    disabled={feedback === "correct"}
                    onClick={() => chooseAnswer(choice)}
                    className={`min-h-12 rounded-xl border-2 px-3 py-2 text-base font-extrabold transition active:scale-95 disabled:cursor-default ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-100"
                        : isWrongAnswer
                          ? "border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-100"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                            : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
                    }`}
                  >
                    {renderMath(choice)}
                  </button>
                );
              })}
            </div>
            {feedback && (
              <p className={`mt-4 flex items-center justify-center gap-2 text-center text-sm font-bold ${feedback === "correct" ? "text-emerald-700 dark:text-emerald-200" : "text-rose-700 dark:text-rose-200"}`} role="status">
                {feedback === "correct" && <CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
                {feedback === "correct" ? content.common.correct : content.common.incorrect}
              </p>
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

export default MembilangSampai100Page;
