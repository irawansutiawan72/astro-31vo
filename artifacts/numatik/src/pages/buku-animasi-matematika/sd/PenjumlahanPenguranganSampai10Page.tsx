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
  SD_ADD_SUBTRACT_TO_10_TRANSLATIONS,
  type AdditionSubtractionLessonId,
} from "@/data/sdTambahKurangSampai10";

type Props = { lessonId: AdditionSubtractionLessonId };
type Feedback = "correct" | "incorrect" | null;
type TemplateKey =
  | "addition"
  | "numberLineAdd"
  | "additionFacts"
  | "subtraction"
  | "subtractionFacts"
  | "storyAdd"
  | "storySubtract";

const SOLUTION_TEMPLATE: Record<AdditionSubtractionLessonId, TemplateKey | "story"> = {
  "combine-objects": "addition",
  "addition-number-line": "numberLineAdd",
  "addition-facts": "additionFacts",
  "take-away": "subtraction",
  "subtraction-facts": "subtractionFacts",
  "story-problems": "story",
};

const ITEM_COLORS = ["#fb7185", "#f59e0b", "#22c55e", "#38bdf8", "#a78bfa", "#f472b6"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const fillTemplate = (text: string, a: number, b: number, result: number) =>
  text.replace(/\{\{(a|b|result)\}\}/g, (_, key: "a" | "b" | "result") =>
    String({ a, b, result }[key]),
  );

const ObjectIllustration = ({
  a,
  b,
  operation,
  label,
}: {
  a: number;
  b: number;
  operation: "add" | "subtract";
  label: string;
}) => {
  const isAddition = operation === "add";
  const total = isAddition ? a + b : a;
  const firstX = isAddition ? 138 : 320 - (Math.min(total, 10) - 1) * 25;

  return (
    <figure className="mt-4">
      <svg viewBox="0 0 640 186" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
        <title>{label}</title>
        <rect x="4" y="4" width="632" height="178" rx="22" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
        {Array.from({ length: Math.min(total, 10) }, (_, index) => {
          const removed = !isAddition && index >= Math.max(0, total - b);
          const left = isAddition ? index < a : true;
          const x = isAddition
            ? left
              ? firstX + (index % 5) * 31
              : 406 + ((index - a) % 5) * 31
            : firstX + index * 50;
          const y = isAddition ? 83 + Math.floor((left ? index : index - a) / 5) * 42 : 91;
          return (
            <g
              key={index}
              className={removed ? undefined : "operation-object-pop"}
              style={{ animationDelay: `${index * 45}ms`, opacity: removed ? 0.3 : 1 }}
            >
              <circle
                cx={x}
                cy={y}
                r="14"
                fill={ITEM_COLORS[index % ITEM_COLORS.length]}
                stroke={removed ? "#64748b" : "#ffffff"}
                strokeWidth={removed ? "3" : "2"}
                strokeDasharray={removed ? "4 3" : undefined}
              />
              <circle cx={x} cy={y} r="4" fill="#ffffff" fillOpacity=".75" />
            </g>
          );
        })}
        {isAddition ? (
          <>
            <text x="215" y="161" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="800">{a}</text>
            <text x="451" y="161" textAnchor="middle" fill="#6d28d9" fontSize="17" fontWeight="800">{b}</text>
            <text x="320" y="99" textAnchor="middle" fill="#64748b" fontSize="30" fontWeight="900">+</text>
          </>
        ) : (
          <>
            <text x="320" y="157" textAnchor="middle" fill="#0c4a6e" fontSize="17" fontWeight="800">
              {a} − {b}
            </text>
          </>
        )}
      </svg>
    </figure>
  );
};

const NumberLineIllustration = ({
  a,
  b,
  label,
}: {
  a: number;
  b: number;
  label: string;
}) => (
  <figure className="mt-4">
    <svg viewBox="0 0 640 124" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
      <title>{label}</title>
      <rect x="4" y="4" width="632" height="116" rx="20" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
      <path d="M48 72H592" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, index) => {
        const x = 48 + index * 54.4;
        const active = index >= a && index <= a + b;
        return (
          <g key={index}>
            <circle cx={x} cy="72" r={active ? "8" : "5"} fill={active ? "#8b5cf6" : "#94a3b8"} />
            <text x={x} y="103" textAnchor="middle" fill={active ? "#5b21b6" : "#475569"} fontSize="14" fontWeight={active ? "900" : "600"}>
              {index}
            </text>
          </g>
        );
      })}
      <path d={`M${48 + a * 54.4} 44 Q${48 + (a + b / 2) * 54.4} 4 ${48 + (a + b) * 54.4} 44`} fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
    </svg>
  </figure>
);

const PenjumlahanPenguranganSampai10Page = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_ADD_SUBTRACT_TO_10_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const common = content.common;
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const challenge = lesson.examples[roundIndex % lesson.examples.length];
  const answer = challenge.operation === "add"
    ? challenge.a + challenge.b
    : challenge.a - challenge.b;
  const options = [...new Set([answer, answer - 1, answer + 1, 0, 10])]
    .filter((value) => value >= 0 && value <= 10)
    .slice(0, 3)
    .sort((left, right) => left - right);
  const templateKey = SOLUTION_TEMPLATE[lessonId] === "story"
    ? challenge.operation === "add" ? "storyAdd" : "storySubtract"
    : SOLUTION_TEMPLATE[lessonId];
  const explanation = common.solutionTemplates[templateKey];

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
    const isCorrect = value === answer;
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
        @keyframes operationObjectPop {
          0% { opacity: 0; transform: translateY(-12px) scale(.65); }
          75% { opacity: 1; transform: translateY(2px) scale(1.08); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .operation-object-pop { transform-box: fill-box; transform-origin: center; animation: operationObjectPop .42s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .operation-object-pop { animation: none; } }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {common.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(lesson.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${muted}`}>{lesson.subtitle}</p>
        </header>

        <section className={`mb-5 rounded-2xl border p-5 md:p-6 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            {common.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base"><strong>{lesson.highlightTerm}</strong> {renderMath(lesson.summary)}</p>
          {lessonId === "addition-number-line" ? (
            <NumberLineIllustration a={4} b={3} label={lesson.visualLabel} />
          ) : (
            <ObjectIllustration a={4} b={3} operation={lessonId === "take-away" || lessonId === "subtraction-facts" ? "subtract" : "add"} label={lesson.visualLabel} />
          )}
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{common.tipLabel}</strong>{renderMath(lesson.quote)}
          </blockquote>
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

        <section className="mb-8" aria-labelledby="addition-subtraction-examples-title">
          <h2 id="addition-subtraction-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{common.exampleTitle}</h2>
          <div className="grid gap-4">
            {lesson.examples.map((example, index) => {
              const result = example.operation === "add" ? example.a + example.b : example.a - example.b;
              const key = lessonId === "story-problems"
                ? example.operation === "add" ? "storyAdd" : "storySubtract"
                : templateKey;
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
                    }`}>{common.difficulty[example.difficulty]}</span>
                  </div>
                  <p className={`text-sm leading-relaxed ${muted}`}><strong>{common.questionLabel}:</strong> {renderMath(example.question)}</p>
                  <h4 className="mt-3 text-sm font-bold">{common.explanationLabel}</h4>
                  <ol className={`mt-2 grid gap-2 text-sm ${muted}`}>
                    {common.solutionTemplates[key].map((step, stepIndex) => (
                      <li key={`${lessonId}-example-${index}-step-${stepIndex}`} className="flex gap-2">
                        <span className="font-bold">{stepIndex + 1}.</span>
                        <span>{renderMath(fillTemplate(step, example.a, example.b, result))}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-3 rounded-xl bg-emerald-500/10 px-3 py-2 text-sm font-bold text-emerald-800 dark:text-emerald-200">
                    {common.answerLabel}: {renderMath(fillTemplate(common.answerTemplates[example.operation], example.a, example.b, result))}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="addition-subtraction-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="addition-subtraction-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            {lessonId === "addition-number-line" ? (
              <NumberLineIllustration a={challenge.a} b={challenge.b} label={lesson.visualLabel} />
            ) : (
              <ObjectIllustration a={challenge.a} b={challenge.b} operation={challenge.operation} label={lesson.visualLabel} />
            )}
            <p className={`mt-4 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>{lesson.activityPrompt}</p>
            <p className="mt-2 text-center text-lg font-extrabold" aria-live="polite">{renderMath(challenge.question)}</p>
            <div className="mx-auto mt-4 grid max-w-sm grid-cols-3 gap-3">
              {options.map((value) => {
                const isSelected = selectedAnswer === value;
                const isCorrectAnswer = feedback === "correct" && value === answer;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-label={`${common.chooseAnswer}: ${value}`}
                    aria-pressed={isSelected}
                    disabled={feedback === "correct"}
                    onClick={() => chooseAnswer(value)}
                    className={`min-h-14 rounded-xl border-2 text-xl font-extrabold transition active:scale-95 disabled:cursor-default ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-100"
                        : isWrongAnswer
                          ? "border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-100"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                            : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
            {feedback && (
              <p className={`mt-4 flex items-center justify-center gap-2 text-center text-sm font-bold ${feedback === "correct" ? "text-emerald-700 dark:text-emerald-200" : "text-rose-700 dark:text-rose-200"}`} role="status">
                {feedback === "correct" && <CheckCircle2 className="h-5 w-5" aria-hidden="true" />}
                {feedback === "correct" ? common.correct : common.incorrect}
              </p>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {feedback === "incorrect" && (
                <button type="button" onClick={retryChallenge} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-300 px-4 py-2 text-sm font-bold text-sky-800 transition hover:bg-sky-50 dark:border-sky-300/30 dark:text-sky-100 dark:hover:bg-white/10">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />{common.retry}
                </button>
              )}
              {feedback === "correct" && (
                <button type="button" onClick={nextChallenge} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-700">
                  {common.nextChallenge}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        <button type="button" onClick={() => navigate("/buku-animasi-matematika")} className={`mx-auto flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${isDark ? "text-white/80 hover:bg-white/10" : "text-slate-700 hover:bg-white/70"}`}>
          <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />{common.back}
        </button>
      </div>
    </main>
  );
};

export default PenjumlahanPenguranganSampai10Page;
