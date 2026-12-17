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
import { SD_COUNTING_16_TO_20_TRANSLATIONS } from "@/data/sdMembilang16Sampai20";

type CountingKind = "pencil" | "bird" | "block" | "flower" | "shell";

const ITEM_COLORS = ["#f472b6", "#a78bfa", "#fb923c", "#38bdf8", "#facc15", "#34d399"];
const EXAMPLE_KINDS: CountingKind[] = ["pencil", "bird", "block", "flower", "shell"];
const CHALLENGES = [16, 17, 18, 19, 20];
const COLUMN_POSITIONS = [72, 196, 320, 444, 568];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const ObjectSprite = ({
  kind,
  index,
  x,
  y,
  animated = false,
}: {
  kind: CountingKind;
  index: number;
  x: number;
  y: number;
  animated?: boolean;
}) => {
  const color = ITEM_COLORS[index % ITEM_COLORS.length];

  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className={animated ? "counting-item-pop" : undefined}
        style={animated ? { animationDelay: `${index * 0.04}s` } : undefined}
        aria-hidden="true"
      >
        {kind === "pencil" && (
          <>
            <path d="M-9-28L12-28 15 22 1 36-13 22Z" fill={color} stroke="#7c2d12" strokeWidth="3" strokeLinejoin="round" />
            <path d="M-9-17H13M-11 12H14" stroke="#fff7ed" strokeWidth="3" />
            <path d="M-13 22L1 36 15 22Z" fill="#fde68a" stroke="#7c2d12" strokeWidth="2" />
            <circle cx="-4" cy="-4" r="2" fill="#422006" />
            <circle cx="5" cy="-4" r="2" fill="#422006" />
            <path d="M-3 3Q1 7 5 3" fill="none" stroke="#422006" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {kind === "bird" && (
          <>
            <path d="M-22 8L-39-5-31 16Z" fill="#fb923c" stroke="#7c2d12" strokeWidth="2" strokeLinejoin="round" />
            <ellipse cx="0" cy="3" rx="26" ry="20" fill={color} stroke="#7c3f12" strokeWidth="3" />
            <path d="M-6 2Q5-15 17 2Q8 15-6 2Z" fill="#fff" opacity=".45" />
            <circle cx="11" cy="-5" r="3" fill="#172554" />
            <path d="M24-1L37 4 24 9Z" fill="#f97316" stroke="#7c2d12" strokeWidth="2" strokeLinejoin="round" />
          </>
        )}
        {kind === "block" && (
          <>
            <rect x="-26" y="-26" width="52" height="52" rx="10" fill={color} stroke="#334155" strokeWidth="3" />
            <path d="M-26-5H26M-5-26V26" fill="none" stroke="#fff" strokeWidth="3" opacity=".7" />
            <circle cx="-8" cy="4" r="2.5" fill="#1e293b" />
            <circle cx="8" cy="4" r="2.5" fill="#1e293b" />
            <path d="M-5 12Q0 17 5 12" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {kind === "flower" && (
          <>
            <path d="M0 13V34M0 25Q-12 15-20 23M0 28Q10 17 20 21" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
            <path d="M-4 34H5" stroke="#854d0e" strokeWidth="4" strokeLinecap="round" />
            <circle cx="0" cy="-19" r="12" fill={color} stroke="#9d174d" strokeWidth="2" />
            <circle cx="18" cy="-6" r="12" fill={color} stroke="#9d174d" strokeWidth="2" />
            <circle cx="11" cy="15" r="12" fill={color} stroke="#9d174d" strokeWidth="2" />
            <circle cx="-11" cy="15" r="12" fill={color} stroke="#9d174d" strokeWidth="2" />
            <circle cx="-18" cy="-6" r="12" fill={color} stroke="#9d174d" strokeWidth="2" />
            <circle r="13" fill="#fde047" stroke="#a16207" strokeWidth="2" />
            <circle cx="-4" cy="-2" r="2" fill="#422006" />
            <circle cx="4" cy="-2" r="2" fill="#422006" />
            <path d="M-4 4Q0 8 4 4" fill="none" stroke="#422006" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {kind === "shell" && (
          <>
            <path d="M-28 13C-30-10-15-26 0-19 15-27 30-8 28 13Q0 31-28 13Z" fill={color} stroke="#7c2d12" strokeWidth="3" />
            <path d="M0-17V16M-14-17L-8 18M14-17L8 18M-23-8L-17 19M23-8L17 19" fill="none" stroke="#fff7ed" strokeWidth="3" strokeLinecap="round" />
            <circle cx="-7" cy="3" r="2.3" fill="#422006" />
            <circle cx="7" cy="3" r="2.3" fill="#422006" />
            <path d="M-5 10Q0 15 5 10" fill="none" stroke="#422006" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
};

const TenPlusIllustration = ({
  extraCount,
  kind,
  tenGroupLabel,
  extraGroupLabel,
  tagline,
  label,
  animated = false,
}: {
  extraCount: number;
  kind: CountingKind;
  tenGroupLabel: string;
  extraGroupLabel: string;
  tagline: string;
  label: string;
  animated?: boolean;
}) => (
  <figure className="my-3 overflow-hidden rounded-xl border border-sky-200 bg-sky-50 p-2 dark:border-white/10 dark:bg-slate-800">
    <svg viewBox="0 0 640 440" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
      <title>{label}</title>
      <desc>{tagline}</desc>
      <rect x="4" y="4" width="632" height="432" rx="24" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="3" />
      <rect x="18" y="42" width="604" height="188" rx="18" fill="#dbeafe" stroke="#93c5fd" strokeWidth="2" />
      <rect x="18" y="240" width="604" height="188" rx="18" fill="#fef3c7" stroke="#fcd34d" strokeWidth="2" />
      <text x="320" y="31" textAnchor="middle" fill="#31506d" fontSize="16" fontWeight="800">{tagline}</text>
      <text x="320" y="68" textAnchor="middle" fill="#075985" fontSize="15" fontWeight="800">{tenGroupLabel}</text>
      <text x="320" y="266" textAnchor="middle" fill="#92400e" fontSize="15" fontWeight="800">{extraGroupLabel}</text>
      {Array.from({ length: 10 }, (_, index) => (
        <ObjectSprite
          key={`ten-${index}`}
          kind={kind}
          index={index}
          x={COLUMN_POSITIONS[index % 5]}
          y={128 + Math.floor(index / 5) * 64}
          animated={animated}
        />
      ))}
      {Array.from({ length: extraCount }, (_, index) => (
        <ObjectSprite
          key={`extra-${index}`}
          kind={kind}
          index={index + 10}
          x={COLUMN_POSITIONS[index % 5]}
          y={326 + Math.floor(index / 5) * 64}
          animated={animated}
        />
      ))}
    </svg>
  </figure>
);

const CountingGuide = ({
  label,
  tenGroupLabel,
  extraGroupLabel,
  tagline,
}: {
  label: string;
  tenGroupLabel: string;
  extraGroupLabel: string;
  tagline: string;
}) => (
  <TenPlusIllustration
    extraCount={10}
    kind="flower"
    tenGroupLabel={tenGroupLabel}
    extraGroupLabel={extraGroupLabel}
    tagline={tagline}
    label={label}
  />
);

const difficultyStyles = {
  easy: { light: "border-emerald-200 bg-emerald-50", dark: "border-emerald-400/25 bg-emerald-950/35" },
  medium: { light: "border-amber-200 bg-amber-50", dark: "border-amber-400/25 bg-amber-950/30" },
  hard: { light: "border-rose-200 bg-rose-50", dark: "border-rose-400/25 bg-rose-950/30" },
};

const Membilang16Sampai20Page = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_COUNTING_16_TO_20_TRANSLATIONS, language);
  const [targetCount, setTargetCount] = useState(16);
  const [selectedCount, setSelectedCount] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [completedRounds, setCompletedRounds] = useState(0);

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

  const chooseCount = (count: number) => {
    if (feedback === "correct") return;
    playPopSound();
    setSelectedCount(count);
    setFeedback(count === targetCount ? "correct" : "incorrect");
    if (count === targetCount) setCompletedRounds((previous) => previous + 1);
  };

  const nextRound = () => {
    playPopSound();
    setTargetCount((previous) => (previous === 20 ? 16 : previous + 1));
    setSelectedCount(null);
    setFeedback(null);
  };

  const resetGame = () => {
    setSelectedCount(null);
    setFeedback(null);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes countingItemPop {
          0% { opacity: 0; transform: translateY(-20px) scale(.65) rotate(-8deg); }
          72% { opacity: 1; transform: translateY(3px) scale(1.08) rotate(3deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }
        .counting-item-pop { transform-box: fill-box; transform-origin: center; animation: countingItemPop .48s cubic-bezier(.2,.75,.3,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .counting-item-pop { animation: none; opacity: 1; }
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
          <CountingGuide
            label={content.conceptVisualLabel}
            tenGroupLabel={content.tenGroupLabel}
            extraGroupLabel={content.extraGroupLabel}
            tagline={content.svgTagline}
          />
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

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="counting-16-20-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="counting-16-20-game-title" className="text-lg font-extrabold md:text-xl">{content.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-white/60" : "text-slate-600"}`}>{content.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.roundProgress}: {completedRounds}
            </div>
          </div>

          <div className="p-4 md:p-6">
            <TenPlusIllustration
              extraCount={targetCount - 10}
              kind="flower"
              tenGroupLabel={content.tenGroupLabel}
              extraGroupLabel={content.extraGroupLabel}
              tagline={content.svgTagline}
              label={`${content.activityLabel}: ${targetCount}`}
              animated
            />
            <p className={`mb-3 mt-5 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>
              {content.chooseCount}
            </p>
            <div className="mx-auto grid max-w-md grid-cols-5 gap-2">
              {CHALLENGES.map((count) => {
                const isSelected = selectedCount === count;
                const isCorrectAnswer = feedback === "correct" && count === targetCount;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={count}
                    type="button"
                    disabled={feedback === "correct"}
                    aria-label={`${content.countChoice} ${count}`}
                    aria-pressed={isSelected}
                    onClick={() => chooseCount(count)}
                    className={`flex min-h-12 items-center justify-center rounded-xl border-2 text-lg font-extrabold transition active:scale-95 disabled:cursor-default ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800"
                        : isWrongAnswer
                          ? "border-rose-400 bg-rose-100 text-rose-800"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:border-cyan-300 hover:bg-cyan-400/10"
                            : "border-sky-200 bg-white text-sky-900 hover:border-cyan-400 hover:bg-cyan-50"
                    }`}
                  >
                    {count}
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
                  onClick={resetGame}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition ${isDark ? "border-white/15 bg-white/5 text-white/75 hover:bg-white/10" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" /> {content.retry}
                </button>
              ) : null}
            </div>
          </div>
        </section>

        <section aria-labelledby="counting-16-20-examples-title" className="space-y-4">
          <h2 id="counting-16-20-examples-title" className={`mb-1 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>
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
                    <TenPlusIllustration
                      extraCount={example.count - 10}
                      kind={EXAMPLE_KINDS[index]}
                      tenGroupLabel={content.tenGroupLabel}
                      extraGroupLabel={content.extraGroupLabel}
                      tagline={content.svgTagline}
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

export default Membilang16Sampai20Page;
