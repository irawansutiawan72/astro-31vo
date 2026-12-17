import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import { SD_COMPARE_ORDER_NUMBERS_TO_20_TRANSLATIONS } from "@/data/sdMembandingkanMengurutkanBilanganSampai20";

type Relation = "less" | "equal" | "greater";
type Feedback = "correct" | "incorrect" | null;
type Direction = "ascending" | "descending";

type Challenge =
  | { kind: "compare"; left: number; right: number }
  | { kind: "order"; numbers: number[]; direction: Direction };

const CHALLENGES: Challenge[] = [
  { kind: "compare", left: 14, right: 18 },
  { kind: "order", numbers: [17, 12, 15], direction: "ascending" },
  { kind: "compare", left: 16, right: 16 },
  { kind: "order", numbers: [13, 19, 16, 12], direction: "descending" },
  { kind: "compare", left: 20, right: 18 },
];

const RELATION_SYMBOLS: Record<Relation, string> = {
  less: "<",
  equal: "=",
  greater: ">",
};

const GUIDE_RELATIONS: { expression: string; labelKey: Relation }[] = [
  { expression: "14 < 18", labelKey: "less" },
  { expression: "16 = 16", labelKey: "equal" },
  { expression: "20 > 18", labelKey: "greater" },
];

const CARD_COLORS = ["#bae6fd", "#bbf7d0", "#fde68a", "#ddd6fe", "#fecdd3"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const relationFor = (left: number, right: number): Relation =>
  left < right ? "less" : left > right ? "greater" : "equal";

const ComparisonGuide = ({
  title,
  relations,
}: {
  title: string;
  relations: { less: string; equal: string; greater: string };
}) => (
  <figure className="mt-4">
    <svg viewBox="0 0 640 164" role="img" aria-label={title} className="mx-auto w-full max-w-3xl">
      <title>{title}</title>
      <rect x="4" y="4" width="632" height="156" rx="22" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="3" />
      {GUIDE_RELATIONS.map(({ expression, labelKey }, index) => {
        const x = 16 + index * 208;
        const labels = { less: relations.less, equal: relations.equal, greater: relations.greater };
        const colors = [
          { fill: "#dbeafe", stroke: "#7dd3fc", text: "#075985" },
          { fill: "#dcfce7", stroke: "#86efac", text: "#166534" },
          { fill: "#ffedd5", stroke: "#fdba74", text: "#9a3412" },
        ][index];
        return (
          <g key={labelKey}>
            <rect x={x} y="22" width="192" height="120" rx="18" fill={colors.fill} stroke={colors.stroke} strokeWidth="2" />
            <text x={x + 96} y="79" textAnchor="middle" fill="#1e293b" fontSize="24" fontWeight="900">{expression}</text>
            <text x={x + 96} y="116" textAnchor="middle" fill={colors.text} fontSize="13" fontWeight="800">{labels[labelKey]}</text>
          </g>
        );
      })}
    </svg>
  </figure>
);

const NumberLineGuide = ({
  ascendingLabel,
  descendingLabel,
  visualLabel,
}: {
  ascendingLabel: string;
  descendingLabel: string;
  visualLabel: string;
}) => (
  <figure className="mt-4">
    <svg viewBox="0 0 640 246" role="img" aria-label={visualLabel} className="mx-auto w-full max-w-3xl">
      <title>{visualLabel}</title>
      <rect x="4" y="4" width="632" height="238" rx="22" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
      <text x="20" y="27" fill="#075985" fontSize="13" fontWeight="800">{ascendingLabel}</text>
      <path d="M66 99H574l-11-7m11 7-11 7" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="20" y="130" fill="#9a3412" fontSize="13" fontWeight="800">{descendingLabel}</text>
      <path d="M574 224H66l11-7m-11 7 11 7" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {Array.from({ length: 10 }, (_, index) => {
        const x = 20 + index * 60;
        const ascending = index + 11;
        const descending = 20 - index;
        return (
          <g key={ascending}>
            <rect x={x} y="42" width="46" height="44" rx="11" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" />
            <text x={x + 23} y="71" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="900">{ascending}</text>
            <rect x={x} y="145" width="46" height="44" rx="11" fill="#fed7aa" stroke="#fb923c" strokeWidth="2" />
            <text x={x + 23} y="174" textAnchor="middle" fill="#7c2d12" fontSize="17" fontWeight="900">{descending}</text>
          </g>
        );
      })}
    </svg>
  </figure>
);

const NumberExerciseIllustration = ({
  numbers,
  kind,
  directionLabel,
  label,
}: {
  numbers: number[];
  kind: "compare" | Direction;
  directionLabel: string;
  label: string;
}) => {
  const cardWidth = kind === "compare" ? 112 : 70;
  const gap = numbers.length > 1 ? (kind === "compare" ? 168 : (540 - cardWidth * numbers.length) / (numbers.length - 1)) : 0;
  const totalWidth = cardWidth * numbers.length + gap * (numbers.length - 1);
  const firstX = (640 - totalWidth) / 2;

  return (
    <figure className="mt-3">
      <svg viewBox="0 0 640 132" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
        <title>{label}</title>
        <rect x="4" y="4" width="632" height="124" rx="18" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" />
        {kind === "compare" ? (
          <>
            <text x="320" y="84" textAnchor="middle" fill="#64748b" fontSize="31" fontWeight="900">?</text>
            {numbers.map((number, index) => {
              const x = firstX + index * (cardWidth + gap);
              return (
                <g key={`${number}-${index}`} className="number-card-pop" style={{ animationDelay: `${index * 0.1}s` }}>
                  <rect x={x} y="30" width={cardWidth} height="72" rx="16" fill={CARD_COLORS[index]} stroke="#64748b" strokeOpacity=".35" strokeWidth="2" />
                  <text x={x + cardWidth / 2} y="78" textAnchor="middle" fill="#1e293b" fontSize="30" fontWeight="900">{number}</text>
                </g>
              );
            })}
          </>
        ) : (
          <>
            <text x="320" y="25" textAnchor="middle" fill="#075985" fontSize="13" fontWeight="800">{directionLabel}</text>
            {numbers.map((number, index) => {
              const x = firstX + index * (cardWidth + gap);
              return (
                <g key={`${number}-${index}`} className="number-card-pop" style={{ animationDelay: `${index * 0.1}s` }}>
                  <rect x={x} y="39" width={cardWidth} height="67" rx="14" fill={CARD_COLORS[index % CARD_COLORS.length]} stroke="#64748b" strokeOpacity=".35" strokeWidth="2" />
                  <text x={x + cardWidth / 2} y="82" textAnchor="middle" fill="#1e293b" fontSize="26" fontWeight="900">{number}</text>
                </g>
              );
            })}
          </>
        )}
      </svg>
    </figure>
  );
};

const difficultyStyles = {
  easy: { light: "border-emerald-200 bg-emerald-50", dark: "border-emerald-400/25 bg-emerald-950/35" },
  medium: { light: "border-amber-200 bg-amber-50", dark: "border-amber-400/25 bg-amber-950/30" },
  hard: { light: "border-rose-200 bg-rose-50", dark: "border-rose-400/25 bg-rose-950/30" },
};

const MembandingkanMengurutkanBilanganSampai20Page = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_COMPARE_ORDER_NUMBERS_TO_20_TRANSLATIONS, language);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedRelation, setSelectedRelation] = useState<Relation | null>(null);
  const [sequence, setSequence] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const challenge = CHALLENGES[roundIndex];
  const expectedSequence = challenge.kind === "order"
    ? [...challenge.numbers].sort((a, b) => challenge.direction === "ascending" ? a - b : b - a)
    : [];
  const relationOptions: { key: Relation; symbol: string; label: string }[] = [
    { key: "less", symbol: RELATION_SYMBOLS.less, label: content.lessLabel },
    { key: "equal", symbol: RELATION_SYMBOLS.equal, label: content.equalLabel },
    { key: "greater", symbol: RELATION_SYMBOLS.greater, label: content.greaterLabel },
  ];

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

  const completeAnswer = (isCorrect: boolean) => {
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCompletedRounds((previous) => previous + 1);
  };

  const chooseRelation = (relation: Relation) => {
    if (challenge.kind !== "compare" || feedback === "correct") return;
    playPopSound();
    setSelectedRelation(relation);
    completeAnswer(relation === relationFor(challenge.left, challenge.right));
  };

  const chooseNumber = (number: number) => {
    if (challenge.kind !== "order" || feedback || sequence.includes(number)) return;
    playPopSound();
    setSequence((previous) => [...previous, number]);
  };

  const checkSequence = () => {
    if (challenge.kind !== "order" || sequence.length !== expectedSequence.length || feedback) return;
    completeAnswer(sequence.every((number, index) => number === expectedSequence[index]));
  };

  const retry = () => {
    setSelectedRelation(null);
    setSequence([]);
    setFeedback(null);
  };

  const nextChallenge = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % CHALLENGES.length);
    setSelectedRelation(null);
    setSequence([]);
    setFeedback(null);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes numberCardPop {
          0% { opacity: 0; transform: translateY(10px) scale(.86); }
          75% { opacity: 1; transform: translateY(-2px) scale(1.04); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .number-card-pop { transform-box: fill-box; transform-origin: center; animation: numberCardPop .42s cubic-bezier(.2,.75,.3,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .number-card-pop { animation: none; opacity: 1; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {content.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(content.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${isDark ? "text-white/65" : "text-slate-600"}`}>
            {content.subtitle}
          </p>
        </header>

        <section className={`mb-5 rounded-2xl border p-5 md:p-6 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            {content.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base">
            <strong>{content.highlightTerm}</strong> {renderMath(content.summary)}
          </p>
          <div role="group" aria-label={content.visualLabel} className="space-y-4">
            <ComparisonGuide title={content.comparisonVisualTitle} relations={content.relationships} />
            <NumberLineGuide
              ascendingLabel={content.ascendingLabel}
              descendingLabel={content.descendingLabel}
              visualLabel={content.orderVisualTitle}
            />
          </div>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.tipLabel}</strong>
            {renderMath(content.quote)}
          </blockquote>
        </section>

        <section className={`mb-7 rounded-2xl border p-5 md:p-6 ${isDark ? "border-violet-400/20 bg-violet-950/35" : "border-violet-200 bg-violet-50/80"}`}>
          <h2 className={`mb-4 text-lg font-extrabold ${isDark ? "text-violet-200" : "text-violet-900"}`}>{content.stepsTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-2">
            {content.steps.map((step, index) => (
              <li key={step} className={`flex items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed ${isDark ? "border-white/10 bg-white/5 text-white/80" : "border-violet-100 bg-white text-slate-700"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-bold text-violet-600 dark:text-violet-200">
                  {index + 1}
                </span>
                {renderMath(step)}
              </li>
            ))}
          </ol>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="compare-order-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="compare-order-game-title" className="text-lg font-extrabold md:text-xl">{content.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-white/60" : "text-slate-600"}`}>{content.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.roundProgress}: {roundIndex + 1} / {CHALLENGES.length}
            </div>
          </div>

          <div className="p-4 md:p-6">
            {challenge.kind === "compare" ? (
              <>
                <p className={`mb-5 text-center text-sm font-bold ${isDark ? "text-white/85" : "text-slate-700"}`}>{content.comparePrompt}</p>
                <div className="mx-auto flex max-w-lg items-center justify-center gap-4">
                  <div className={`flex h-24 w-28 items-center justify-center rounded-2xl border-2 text-3xl font-black shadow-sm ${isDark ? "border-sky-300/30 bg-sky-400/10 text-sky-100" : "border-sky-200 bg-sky-50 text-sky-900"}`}>
                    {challenge.left}
                  </div>
                  <span className={`text-3xl font-black ${isDark ? "text-white/75" : "text-slate-500"}`} aria-hidden="true">?</span>
                  <div className={`flex h-24 w-28 items-center justify-center rounded-2xl border-2 text-3xl font-black shadow-sm ${isDark ? "border-orange-300/30 bg-orange-400/10 text-orange-100" : "border-orange-200 bg-orange-50 text-orange-900"}`}>
                    {challenge.right}
                  </div>
                </div>
                <div className="mx-auto grid max-w-xl grid-cols-3 gap-2" role="group" aria-label={content.comparePrompt}>
                  {relationOptions.map(({ key, symbol, label }) => {
                    const isSelected = selectedRelation === key;
                    const isCorrectAnswer = feedback === "correct" && isSelected;
                    const isWrongAnswer = feedback === "incorrect" && isSelected;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-label={`${label} (${symbol})`}
                        aria-pressed={isSelected}
                        disabled={feedback === "correct"}
                        onClick={() => chooseRelation(key)}
                        className={`flex min-h-14 flex-col items-center justify-center rounded-xl border-2 transition disabled:cursor-default ${
                          isCorrectAnswer
                            ? "border-emerald-500 bg-emerald-100 text-emerald-800"
                            : isWrongAnswer
                              ? "border-rose-400 bg-rose-100 text-rose-800"
                              : isDark
                                ? "border-white/15 bg-white/5 text-white/80 hover:border-cyan-300 hover:bg-cyan-400/10"
                                : "border-sky-200 bg-white text-slate-700 hover:border-cyan-400 hover:bg-cyan-50"
                        }`}
                      >
                        <span className="text-2xl font-black">{symbol}</span>
                        <span className="text-[11px] font-bold">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className={`mx-auto max-w-2xl rounded-2xl border p-4 text-center ${isDark ? "border-cyan-400/20 bg-cyan-950/30" : "border-cyan-100 bg-cyan-50"}`}>
                  <p className={`text-sm font-extrabold ${isDark ? "text-cyan-100" : "text-cyan-900"}`}>
                    {challenge.direction === "ascending" ? content.ascendingLabel : content.descendingLabel}
                  </p>
                  <p className={`mt-1 text-sm ${isDark ? "text-white/75" : "text-slate-700"}`}>
                    {challenge.direction === "ascending" ? content.ascendingPrompt : content.descendingPrompt}
                  </p>
                </div>
                <div className="mx-auto mt-5 max-w-2xl" role="group" aria-label={content.sequenceLabel}>
                  <h3 className={`mb-2 text-center text-sm font-bold ${isDark ? "text-white/85" : "text-slate-700"}`}>{content.sequenceLabel}</h3>
                  <div className="flex flex-wrap justify-center gap-2">
                    {challenge.numbers.map((_, index) => (
                      <div
                        key={index}
                        aria-label={`${content.positionLabel} ${index + 1}: ${sequence[index] ?? content.emptySlot}`}
                        className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 text-xl font-extrabold ${
                          sequence[index] !== undefined
                            ? "border-cyan-400 bg-cyan-100 text-cyan-900"
                            : isDark
                              ? "border-dashed border-white/25 bg-white/5 text-white/40"
                              : "border-dashed border-slate-300 bg-white text-slate-400"
                        }`}
                      >
                        {sequence[index] ?? "·"}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mx-auto mt-5 max-w-2xl" role="group" aria-label={content.availableNumbersLabel}>
                  <h3 className={`mb-2 text-center text-sm font-bold ${isDark ? "text-white/85" : "text-slate-700"}`}>{content.availableNumbersLabel}</h3>
                  <div className="flex flex-wrap justify-center gap-2">
                    {challenge.numbers.map((number, index) => {
                      const isSelected = sequence.includes(number);
                      return (
                        <button
                          key={`${number}-${index}`}
                          type="button"
                          aria-pressed={isSelected}
                          disabled={isSelected || feedback !== null}
                          onClick={() => chooseNumber(number)}
                          className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 text-xl font-extrabold transition active:scale-95 disabled:cursor-default ${
                            isSelected
                              ? isDark ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200/50" : "border-emerald-200 bg-emerald-50 text-emerald-700/50"
                              : isDark
                                ? "border-violet-300/30 bg-violet-400/10 text-violet-100 hover:border-violet-300 hover:bg-violet-400/20"
                                : "border-violet-200 bg-violet-50 text-violet-900 hover:border-violet-400 hover:bg-violet-100"
                          }`}
                        >
                          {number}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {feedback && (
              <div
                role="status"
                className={`mx-auto mt-4 flex max-w-xl items-start gap-2 rounded-xl border p-3 text-sm leading-relaxed ${
                  feedback === "correct"
                    ? isDark ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100" : "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : isDark ? "border-rose-400/30 bg-rose-400/10 text-rose-100" : "border-rose-200 bg-rose-50 text-rose-800"
                }`}
              >
                {feedback === "correct" ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" /> : <Lightbulb className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />}
                <span>{feedback === "correct" ? content.correct : content.incorrect}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {!feedback && challenge.kind === "order" && (
                <>
                  <button
                    type="button"
                    onClick={() => setSequence((previous) => previous.slice(0, -1))}
                    disabled={sequence.length === 0}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${isDark ? "border-white/15 bg-white/5 text-white/75 hover:bg-white/10" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" /> {content.undo}
                  </button>
                  <button
                    type="button"
                    onClick={checkSequence}
                    disabled={sequence.length !== challenge.numbers.length}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {content.checkOrder}
                  </button>
                </>
              )}
              {feedback === "correct" ? (
                <button
                  type="button"
                  onClick={nextChallenge}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-cyan-500"
                >
                  {content.nextChallenge}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : feedback === "incorrect" ? (
                <button
                  type="button"
                  onClick={retry}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition ${isDark ? "border-white/15 bg-white/5 text-white/75 hover:bg-white/10" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> {content.retry}
                </button>
              ) : null}
            </div>
          </div>
        </section>

        <section aria-labelledby="compare-order-examples-title" className="space-y-4">
          <h2 id="compare-order-examples-title" className={`mb-1 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>
            {content.exampleTitle}
          </h2>
          {content.examples.map((example, index) => {
            const difficultyTone = index < 2
              ? difficultyStyles.easy
              : index < 4
                ? difficultyStyles.medium
                : difficultyStyles.hard;
            const directionLabel = example.kind === "ascending"
              ? content.ascendingLabel
              : example.kind === "descending"
                ? content.descendingLabel
                : "";
            return (
              <article key={example.title} className={`overflow-hidden rounded-2xl border ${card}`}>
                <div className={`flex flex-wrap items-center justify-between gap-2 border-b p-4 ${isDark ? difficultyTone.dark : difficultyTone.light}`}>
                  <h3 className="font-bold">{index + 1}. {example.title}</h3>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${isDark ? "bg-white/10 text-white/80" : "bg-white/80 text-slate-700"}`}>
                    {example.difficulty}
                  </span>
                </div>
                <div className="space-y-3 p-4 md:p-5">
                  <section className={`rounded-xl border p-4 ${isDark ? "border-sky-400/20 bg-sky-950/30" : "border-sky-100 bg-sky-50"}`}>
                    <h4 className={`mb-1 text-xs font-extrabold uppercase tracking-wide ${isDark ? "text-sky-200" : "text-sky-800"}`}>{content.questionLabel}</h4>
                    <p className="text-sm leading-relaxed">{renderMath(example.question)}</p>
                    <NumberExerciseIllustration
                      numbers={example.numbers}
                      kind={example.kind}
                      directionLabel={directionLabel}
                      label={`${content.questionLabel}: ${example.title}`}
                    />
                  </section>
                  <section className={`rounded-xl border p-4 ${isDark ? "border-violet-400/20 bg-violet-950/25" : "border-violet-100 bg-violet-50/70"}`}>
                    <h4 className={`mb-2 text-xs font-extrabold uppercase tracking-wide ${isDark ? "text-violet-200" : "text-violet-800"}`}>{content.explanationLabel}</h4>
                    <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
                      {example.steps.map((step) => <li key={step}>{renderMath(step)}</li>)}
                    </ol>
                  </section>
                  <section className={`rounded-xl border p-4 ${isDark ? "border-emerald-400/20 bg-emerald-950/30" : "border-emerald-100 bg-emerald-50"}`}>
                    <h4 className={`mb-1 text-xs font-extrabold uppercase tracking-wide ${isDark ? "text-emerald-200" : "text-emerald-800"}`}>{content.answerLabel}</h4>
                    <p className="text-sm font-bold leading-relaxed">{renderMath(example.answer)}</p>
                  </section>
                </div>
              </article>
            );
          })}
        </section>

        <button
          type="button"
          onClick={() => navigate("/buku-animasi-matematika")}
          className={`mt-8 w-full rounded-xl border px-4 py-3 text-sm font-semibold transition ${card} hover:border-cyan-400`}
        >
          {content.back}
        </button>
      </div>
    </main>
  );
};

export default MembandingkanMengurutkanBilanganSampai20Page;
