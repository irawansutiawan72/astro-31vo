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
import { SD_COMPARE_OBJECTS_TRANSLATIONS } from "@/data/sdMembandingkanBanyakBenda";

type Relation = "leftMore" | "rightMore" | "same";

const CHALLENGES = [
  { leftCount: 6, rightCount: 4 },
  { leftCount: 3, rightCount: 7 },
  { leftCount: 8, rightCount: 8 },
  { leftCount: 9, rightCount: 6 },
  { leftCount: 7, rightCount: 10 },
];

const TOKEN_COLORS = ["#f43f5e", "#f97316", "#eab308", "#22c55e", "#0ea5e9", "#6366f1", "#a855f7", "#ec4899", "#14b8a6", "#64748b"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const relationFor = (leftCount: number, rightCount: number): Relation =>
  leftCount > rightCount ? "leftMore" : leftCount < rightCount ? "rightMore" : "same";

const getTokenPositions = (count: number) =>
  Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / 5);
    const column = index % 5;
    const rowCount = Math.min(5, count - row * 5);
    const gap = Math.min(61, 260 / Math.max(1, rowCount - 1));
    return {
      x: (340 - (rowCount - 1) * gap) / 2 + column * gap,
      y: 76 + row * 78,
    };
  });

const ComparisonToken = ({
  x,
  y,
  index,
  colorOffset = 0,
  animated = false,
}: {
  x: number;
  y: number;
  index: number;
  colorOffset?: number;
  animated?: boolean;
}) => (
  <g transform={`translate(${x} ${y})`}>
    <g
      className={animated ? "comparison-token-pop" : undefined}
      style={animated ? { animationDelay: `${index * 0.06}s` } : undefined}
      aria-hidden="true"
    >
      <circle r="22" fill={TOKEN_COLORS[(index + colorOffset) % TOKEN_COLORS.length]} stroke="#334155" strokeWidth="3" />
      <ellipse cx="-8" cy="-8" rx="5" ry="3" fill="#fff" opacity=".65" />
      <circle cx="-6" cy="-1" r="2.1" fill="#0f172a" />
      <circle cx="6" cy="-1" r="2.1" fill="#0f172a" />
      <path d="M-5 7Q0 12 5 7" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    </g>
  </g>
);

const GroupCard = ({
  label,
  count,
  colorOffset,
  animated = false,
}: {
  label: string;
  count: number;
  colorOffset: number;
  animated?: boolean;
}) => (
  <div className={`overflow-hidden rounded-2xl border p-3 ${colorOffset === 0 ? "border-sky-200 bg-sky-50" : "border-orange-200 bg-orange-50"}`}>
    <h3 className="mb-1 text-center text-sm font-extrabold text-slate-800">{label}</h3>
    <svg viewBox="0 0 340 190" role="img" aria-label={`${label}: ${count}`} className="mx-auto w-full max-w-sm">
      <title>{label}</title>
      <rect x="3" y="3" width="334" height="184" rx="18" fill={colorOffset === 0 ? "#e0f2fe" : "#ffedd5"} stroke={colorOffset === 0 ? "#7dd3fc" : "#fdba74"} strokeWidth="2" />
      <path d="M12 157Q84 146 156 157T300 157T328 157" fill="none" stroke={colorOffset === 0 ? "#7dd3fc" : "#fb923c"} strokeWidth="3" strokeDasharray="5 7" />
      {getTokenPositions(count).map(({ x, y }, index) => (
        <ComparisonToken
          key={index}
          x={x}
          y={y}
          index={index}
          colorOffset={colorOffset}
          animated={animated}
        />
      ))}
    </svg>
  </div>
);

const ComparisonPair = ({
  leftCount,
  rightCount,
  groupA,
  groupB,
  animated = false,
}: {
  leftCount: number;
  rightCount: number;
  groupA: string;
  groupB: string;
  animated?: boolean;
}) => (
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
    <GroupCard label={groupA} count={leftCount} colorOffset={0} animated={animated} />
    <GroupCard label={groupB} count={rightCount} colorOffset={4} animated={animated} />
  </div>
);

const ComparisonDiagram = ({ label }: { label: string }) => (
  <figure className="mt-4">
    <svg viewBox="0 0 640 190" role="img" aria-label={label} className="mx-auto w-full max-w-3xl">
      <title>{label}</title>
      <rect x="4" y="4" width="632" height="182" rx="22" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="3" />
      <text x="54" y="76" textAnchor="middle" fill="#075985" fontSize="20" fontWeight="900">A</text>
      <text x="54" y="151" textAnchor="middle" fill="#9a3412" fontSize="20" fontWeight="900">B</text>
      {[155, 260, 365].map((x) => (
        <path key={x} d={`M${x} 93V128`} fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="4 5" />
      ))}
      {[155, 260, 365, 470].map((x, index) => (
        <ComparisonToken key={x} x={x} y={65} index={index} colorOffset={0} />
      ))}
      {[155, 260, 365].map((x, index) => (
        <ComparisonToken key={x} x={x} y={140} index={index} colorOffset={4} />
      ))}
    </svg>
  </figure>
);

const difficultyStyles = {
  easy: { light: "border-emerald-200 bg-emerald-50", dark: "border-emerald-400/25 bg-emerald-950/35" },
  medium: { light: "border-amber-200 bg-amber-50", dark: "border-amber-400/25 bg-amber-950/30" },
  hard: { light: "border-rose-200 bg-rose-50", dark: "border-rose-400/25 bg-rose-950/30" },
};

const MembandingkanBanyakBendaPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_COMPARE_OBJECTS_TRANSLATIONS, language);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedRelation, setSelectedRelation] = useState<Relation | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const challenge = CHALLENGES[roundIndex];
  const correctRelation = relationFor(challenge.leftCount, challenge.rightCount);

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

  const chooseRelation = (relation: Relation) => {
    if (feedback === "correct") return;
    playPopSound();
    setSelectedRelation(relation);
    if (relation === correctRelation) {
      setFeedback("correct");
      setCompletedRounds((previous) => previous + 1);
    } else {
      setFeedback("incorrect");
    }
  };

  const retry = () => {
    setSelectedRelation(null);
    setFeedback(null);
  };

  const nextRound = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % CHALLENGES.length);
    setSelectedRelation(null);
    setFeedback(null);
  };

  const relationOptions: { key: Relation; label: string }[] = [
    { key: "leftMore", label: content.relationships.leftMore },
    { key: "rightMore", label: content.relationships.rightMore },
    { key: "same", label: content.relationships.same },
  ];

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes comparisonTokenPop {
          0% { opacity: 0; transform: translateY(-18px) scale(.65) rotate(-8deg); }
          72% { opacity: 1; transform: translateY(3px) scale(1.08) rotate(3deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }
        .comparison-token-pop { transform-box: fill-box; transform-origin: center; animation: comparisonTokenPop .45s cubic-bezier(.2,.75,.3,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .comparison-token-pop { animation: none; opacity: 1; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {content.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{content.title}</h1>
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
          <ComparisonDiagram label={content.visualLabel} />
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-100">{content.relationships.more}</span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-400/15 dark:text-amber-100">{content.relationships.less}</span>
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-400/15 dark:text-sky-100">{content.relationships.same}</span>
          </div>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.tipLabel}</strong>
            {content.quote}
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

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="comparison-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="comparison-game-title" className="text-lg font-extrabold md:text-xl">{content.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-white/60" : "text-slate-600"}`}>{content.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.roundProgress}: {completedRounds}
            </div>
          </div>

          <div className="p-4 md:p-6">
            <ComparisonPair
              leftCount={challenge.leftCount}
              rightCount={challenge.rightCount}
              groupA={content.groupA}
              groupB={content.groupB}
              animated
            />
            <p className={`mb-3 mt-5 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>
              {content.comparePrompt}
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {relationOptions.map(({ key, label }) => {
                const isSelected = selectedRelation === key;
                const isCorrectAnswer = feedback === "correct" && key === correctRelation && isSelected;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={feedback === "correct"}
                    onClick={() => chooseRelation(key)}
                    className={`min-h-12 rounded-xl border-2 px-3 py-2 text-sm font-bold transition active:scale-[.99] disabled:cursor-default ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800"
                        : isWrongAnswer
                          ? "border-rose-400 bg-rose-100 text-rose-800"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white/80 hover:border-cyan-300 hover:bg-cyan-400/10"
                            : "border-sky-200 bg-white text-slate-700 hover:border-cyan-400 hover:bg-cyan-50"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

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

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {feedback === "correct" ? (
                <button
                  type="button"
                  onClick={nextRound}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-cyan-500"
                >
                  {content.nextRound}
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

        <section aria-labelledby="comparison-examples-title" className="space-y-4">
          <h2 id="comparison-examples-title" className={`mb-1 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>
            {content.exampleTitle}
          </h2>
          {content.examples.map((example, index) => {
            const difficultyTone = index < 2
              ? difficultyStyles.easy
              : index < 4
                ? difficultyStyles.medium
                : difficultyStyles.hard;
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
                    <div className="mt-3">
                      <ComparisonPair
                        leftCount={example.leftCount}
                        rightCount={example.rightCount}
                        groupA={content.groupA}
                        groupB={content.groupB}
                      />
                    </div>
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

export default MembandingkanBanyakBendaPage;
