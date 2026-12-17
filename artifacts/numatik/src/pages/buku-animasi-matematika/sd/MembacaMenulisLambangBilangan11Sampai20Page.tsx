import { useState, type FormEvent } from "react";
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
import { SD_NUMBER_SYMBOLS_11_TO_20_TRANSLATIONS } from "@/data/sdBacaTulisLambangBilangan11Sampai20";

const CARD_COLORS = ["#fee2e2", "#ffedd5", "#fef3c7", "#dcfce7", "#dbeafe", "#e0e7ff", "#f3e8ff", "#fce7f3", "#cffafe", "#e2e8f0"];
const STAR_COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#0ea5e9", "#6366f1", "#a855f7", "#ec4899", "#14b8a6", "#64748b"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const getStarPositions = (count: number) =>
  Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / 5);
    const column = index % 5;
    const rowCount = Math.min(5, count - row * 5);
    const gap = Math.min(112, 560 / Math.max(1, rowCount - 1));
    return {
      x: (640 - (rowCount - 1) * gap) / 2 + column * gap,
      y: 66 + row * 74,
    };
  });

const CuteStar = ({ x, y, index, animated = false }: { x: number; y: number; index: number; animated?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <g
      className={animated ? "number-star-pop" : undefined}
      style={animated ? { animationDelay: `${index * 0.045}s` } : undefined}
      aria-hidden="true"
    >
      <path
        d="M0-29L8-10 29-9 13 5 18 26 0 15-18 26-13 5-29-9-8-10Z"
        fill={STAR_COLORS[index % STAR_COLORS.length]}
        stroke="#334155"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="-5" cy="-2" rx="2.4" ry="3.2" fill="#172554" />
      <ellipse cx="5" cy="-2" rx="2.4" ry="3.2" fill="#172554" />
      <path d="M-4 5Q0 10 4 5" fill="none" stroke="#172554" strokeWidth="2" strokeLinecap="round" />
      <circle cx="-10" cy="4" r="2.5" fill="#fff" opacity=".8" />
      <circle cx="10" cy="4" r="2.5" fill="#fff" opacity=".8" />
    </g>
  </g>
);

const NumberMap = ({
  numberWords,
  tenDotLabel,
  extraDotLabel,
  label,
}: {
  numberWords: string[];
  tenDotLabel: string;
  extraDotLabel: string;
  label: string;
}) => (
  <figure className="mt-4">
    <svg viewBox="0 0 640 316" role="img" aria-label={label} className="mx-auto w-full max-w-3xl">
      <title>{label}</title>
      <rect x="4" y="4" width="632" height="308" rx="22" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="3" />
      {Array.from({ length: 10 }, (_, index) => {
        const x = 10 + (index % 5) * 124;
        const y = 10 + Math.floor(index / 5) * 132;
        const number = index + 11;
        return (
          <g key={number}>
            <rect x={x} y={y} width="116" height="124" rx="16" fill={CARD_COLORS[index]} stroke="#64748b" strokeWidth="2" />
            <text x={x + 58} y={y + 39} textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900">{number}</text>
            <text x={x + 58} y={y + 58} textAnchor="middle" fill="#334155" fontSize="9" fontWeight="700">{numberWords[index]}</text>
            {Array.from({ length: number }, (_, dotIndex) => (
              <circle
                key={dotIndex}
                cx={x + 22 + (dotIndex % 5) * 18}
                cy={y + 76 + Math.floor(dotIndex / 5) * 10}
                r="3.2"
                fill={dotIndex < 10 ? "#0ea5e9" : "#f59e0b"}
                stroke="#334155"
                strokeWidth=".7"
              />
            ))}
          </g>
        );
      })}
      <circle cx="155" cy="286" r="5" fill="#0ea5e9" />
      <text x="168" y="290" fill="#334155" fontSize="12" fontWeight="700">{tenDotLabel}</text>
      <circle cx="350" cy="286" r="5" fill="#f59e0b" />
      <text x="363" y="290" fill="#334155" fontSize="12" fontWeight="700">{extraDotLabel}</text>
    </svg>
  </figure>
);

const StarsIllustration = ({ count, label, animated = false }: { count: number; label: string; animated?: boolean }) => (
  <figure className="my-3 overflow-hidden rounded-xl border border-amber-200 bg-amber-50 p-2 dark:border-white/10 dark:bg-slate-800">
    <svg viewBox="0 0 640 370" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
      <title>{label}</title>
      <rect x="5" y="5" width="630" height="360" rx="24" fill="#fefce8" stroke="#fde68a" strokeWidth="3" />
      <path d="M20 333Q105 320 190 333T360 333T530 333T620 333" fill="none" stroke="#bae6fd" strokeWidth="5" strokeLinecap="round" />
      {getStarPositions(count).map(({ x, y }, index) => (
        <CuteStar key={index} x={x} y={y} index={index} animated={animated} />
      ))}
    </svg>
  </figure>
);

const difficultyStyles = {
  easy: { light: "border-emerald-200 bg-emerald-50", dark: "border-emerald-400/25 bg-emerald-950/35" },
  medium: { light: "border-amber-200 bg-amber-50", dark: "border-amber-400/25 bg-amber-950/30" },
  hard: { light: "border-rose-200 bg-rose-50", dark: "border-rose-400/25 bg-rose-950/30" },
};

const MembacaMenulisLambangBilangan11Sampai20Page = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_NUMBER_SYMBOLS_11_TO_20_TRANSLATIONS, language);
  const [targetNumber, setTargetNumber] = useState(11);
  const [entry, setEntry] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const isWordPrompt = targetNumber % 2 === 0;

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

  const checkAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!entry || feedback === "correct") return;
    playPopSound();
    if (Number(entry) === targetNumber) {
      setFeedback("correct");
      setCompletedRounds((previous) => previous + 1);
    } else {
      setFeedback("incorrect");
    }
  };

  const setDigit = (value: string) => {
    if (feedback === "correct") return;
    setEntry(value);
    setFeedback(null);
    playPopSound();
  };

  const retry = () => {
    setEntry("");
    setFeedback(null);
  };

  const nextRound = () => {
    playPopSound();
    setTargetNumber((previous) => (previous === 20 ? 11 : previous + 1));
    setEntry("");
    setFeedback(null);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes numberStarPop {
          0% { opacity: 0; transform: translateY(-20px) scale(.6) rotate(-12deg); }
          72% { opacity: 1; transform: translateY(3px) scale(1.08) rotate(4deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }
        .number-star-pop { transform-box: fill-box; transform-origin: center; animation: numberStarPop .48s cubic-bezier(.2,.75,.3,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .number-star-pop { animation: none; opacity: 1; }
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
          <NumberMap
            numberWords={content.numberWords}
            tenDotLabel={content.tenDotLabel}
            extraDotLabel={content.extraDotLabel}
            label={content.visualLabel}
          />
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

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="number-symbol-11-20-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="number-symbol-11-20-game-title" className="text-lg font-extrabold md:text-xl">{content.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-white/60" : "text-slate-600"}`}>{content.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.roundProgress}: {completedRounds}
            </div>
          </div>

          <div className="p-4 md:p-6">
            <div className="rounded-2xl border-4 border-amber-700/15 bg-amber-50 p-2 dark:border-amber-200/20 dark:bg-slate-800 sm:p-4">
              {isWordPrompt ? (
                <div
                  role="img"
                  aria-label={`${content.wordPrompt} ${content.numberWords[targetNumber - 11]}`}
                  className="mx-auto flex min-h-56 max-w-2xl flex-col items-center justify-center rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-white to-violet-50 px-4 py-8 dark:border-white/15 dark:from-slate-700 dark:via-slate-800 dark:to-violet-950"
                >
                  <span className="text-sm font-bold text-slate-600 dark:text-white/70">{content.wordPrompt}</span>
                  <strong className="mt-2 text-4xl font-black tracking-wide text-violet-700 dark:text-violet-200 sm:text-5xl">
                    {content.numberWords[targetNumber - 11]}
                  </strong>
                </div>
              ) : (
                <StarsIllustration
                  count={targetNumber}
                  label={`${content.activityLabel}: ${targetNumber}`}
                  animated
                />
              )}
            </div>

            <p className={`mb-3 mt-5 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>
              {isWordPrompt ? content.inputLabel : content.objectPrompt}
            </p>
            <form onSubmit={checkAnswer} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                aria-label={content.inputLabel}
                placeholder={content.inputPlaceholder}
                value={entry}
                disabled={feedback === "correct"}
                onChange={(event) => {
                  setEntry(event.target.value.replace(/\D/g, "").slice(0, 2));
                  setFeedback(null);
                }}
                className={`min-h-12 min-w-0 flex-1 rounded-xl border-2 px-4 text-center text-xl font-extrabold outline-none focus:border-cyan-500 ${
                  isDark
                    ? "border-white/15 bg-white/5 text-white placeholder:text-white/35"
                    : "border-sky-200 bg-white text-slate-900 placeholder:text-slate-400"
                }`}
              />
              <button
                type="submit"
                disabled={!entry || feedback === "correct"}
                className="min-h-12 rounded-xl bg-cyan-600 px-5 text-sm font-bold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {content.checkAnswer}
              </button>
            </form>

            <div className="mx-auto mt-3 grid max-w-md grid-cols-5 gap-2" role="group" aria-label={content.keypadLabel}>
              {Array.from({ length: 10 }, (_, index) => index + 11).map((number) => (
                <button
                  key={number}
                  type="button"
                  aria-label={`${content.inputLabel} ${number}`}
                  aria-pressed={entry === String(number)}
                  disabled={feedback === "correct"}
                  onClick={() => setDigit(String(number))}
                  className={`min-h-11 rounded-lg border font-bold transition active:scale-95 disabled:cursor-default ${
                    entry === String(number)
                      ? "border-cyan-500 bg-cyan-100 text-cyan-900 dark:bg-cyan-900/50 dark:text-cyan-100"
                      : isDark
                        ? "border-white/10 bg-white/5 text-white/80 hover:border-cyan-300"
                        : "border-slate-200 bg-white text-slate-700 hover:border-cyan-400"
                  }`}
                >
                  {number}
                </button>
              ))}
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

        <section aria-labelledby="number-symbol-11-20-examples-title" className="space-y-4">
          <h2 id="number-symbol-11-20-examples-title" className={`mb-1 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>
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
                    <StarsIllustration
                      count={example.count}
                      label={`${example.title}: ${example.count}`}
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

export default MembacaMenulisLambangBilangan11Sampai20Page;
