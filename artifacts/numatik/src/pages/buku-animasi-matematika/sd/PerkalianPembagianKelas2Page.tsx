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
  SD_GRADE_2_MULTIPLICATION_DIVISION_TRANSLATIONS,
  type Grade2MultiplicationDivisionLessonId,
} from "@/data/sdPerkalianPembagianKelas2";

type Props = { lessonId: Grade2MultiplicationDivisionLessonId };
type Feedback = "correct" | "incorrect" | null;
type Example = (typeof SD_GRADE_2_MULTIPLICATION_DIVISION_TRANSLATIONS)["id"]["lessons"][Grade2MultiplicationDivisionLessonId]["examples"][number];
type Model = Example["model"];
type CommonText = (typeof SD_GRADE_2_MULTIPLICATION_DIVISION_TRANSLATIONS)["id"]["common"];
type PlaygroundSettings = (typeof SD_GRADE_2_MULTIPLICATION_DIVISION_TRANSLATIONS)["id"]["lessons"][Grade2MultiplicationDivisionLessonId]["playground"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const accessibleMathText = (text: string) => text.replace(/\$/g, "");

const AppleToken = ({ delay = 0 }: { delay?: number }) => (
  <svg
    viewBox="0 0 34 38"
    className="math-apple h-7 w-7 shrink-0 sm:h-8 sm:w-8"
    style={{ animationDelay: `${delay}ms` }}
    aria-hidden="true"
  >
    <path d="M17 9c-8-7-13 1-12 11 1 11 7 15 12 13 5 2 11-2 12-13C30 10 25 2 17 9Z" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
    <path d="M17 9c0-5 3-7 7-7-1 4-3 7-7 7Z" fill="#4ade80" stroke="#15803d" strokeWidth="1.5" />
    <path d="M12 19h.5m9 0h.5" stroke="#7f1d1d" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M14 24q3 3 6 0" fill="none" stroke="#7f1d1d" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="9" cy="23" rx="2.5" ry="1.5" fill="#fecdd3" />
    <ellipse cx="25" cy="23" rx="2.5" ry="1.5" fill="#fecdd3" />
    <path d="M8 13q3-4 6-2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8" />
  </svg>
);

const PikoBuddy = () => (
  <svg viewBox="0 0 100 90" className="piko-math-buddy h-20 w-20 shrink-0" aria-hidden="true">
    <path d="m23 28-7-17 23 10m35 7 8-17-23 10" fill="#fdba74" stroke="#c2410c" strokeWidth="3" strokeLinejoin="round" />
    <rect x="19" y="24" width="62" height="55" rx="22" fill="#fb923c" stroke="#c2410c" strokeWidth="3" />
    <rect x="29" y="42" width="42" height="25" rx="11" fill="#fff7ed" />
    <circle cx="37" cy="38" r="4" fill="#431407" />
    <circle cx="63" cy="38" r="4" fill="#431407" />
    <circle cx="27" cy="51" r="4" fill="#fb7185" />
    <circle cx="73" cy="51" r="4" fill="#fb7185" />
    <path d="M44 54h12m-6-6v12" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
    <path d="M35 78v7m30-7v7" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
    <path d="m85 49 4 8 8 3-8 3-4 8-3-8-8-3 8-3z" fill="#facc15" />
  </svg>
);

const ObjectGroupsIllustration = ({
  model,
  common,
  label,
  animated = false,
}: {
  model: Model;
  common: CommonText;
  label: string;
  animated?: boolean;
}) => {
  const groups = model.kind === "sharing" ? model.groups : model.kind === "fact-family" ? model.groups : model.groups;
  const itemsPerGroup = model.kind === "sharing"
    ? model.total / model.groups
    : model.kind === "fact-family"
      ? model.itemsPerGroup
      : model.itemsPerGroup;
  const equation = model.kind === "sharing"
    ? `${model.total} ÷ ${model.groups} = ?`
    : `${groups} × ${itemsPerGroup} = ?`;

  return (
    <figure className="mx-auto w-full max-w-4xl rounded-3xl border-2 border-sky-100 bg-gradient-to-br from-sky-50 via-white to-amber-50 p-3 sm:p-5">
      <figcaption className="sr-only">{label}</figcaption>
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2 text-base font-black text-sky-900 sm:text-xl">
        <span className="rounded-full bg-white px-4 py-2 shadow-sm">{equation}</span>
        {model.kind === "sharing" && <span className="text-sm font-bold text-slate-500">{common.totalLabel}: {model.total}</span>}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: groups }, (_, groupIndex) => (
          <div
            key={`group-${groupIndex}`}
            className={`number-group-card min-h-24 rounded-2xl border border-white bg-white/90 p-2 text-center shadow-sm ${animated ? "number-group-enter" : ""}`}
            style={{ animationDelay: `${groupIndex * 75}ms` }}
            aria-label={`${common.groupLabel} ${groupIndex + 1}`}
          >
            <p className="mb-1 text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
              {common.groupLabel} {groupIndex + 1}
            </p>
            <div className="flex min-h-9 flex-wrap items-center justify-center gap-0.5">
              {Array.from({ length: itemsPerGroup }, (_, itemIndex) => (
                <AppleToken key={`item-${itemIndex}`} delay={itemIndex * 55 + groupIndex * 30} />
              ))}
            </div>
            <p className="mt-1 text-xs font-extrabold text-rose-700">
              {itemsPerGroup} {common.itemLabel}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
};

const InteractivePlayground = ({
  settings,
  common,
  isDark,
}: {
  settings: PlaygroundSettings;
  common: CommonText;
  isDark: boolean;
}) => {
  const [groups, setGroups] = useState(settings.groups);
  const [itemsPerGroup, setItemsPerGroup] = useState(
    settings.kind === "sharing" ? 1 : settings.itemsPerGroup,
  );
  const [distributed, setDistributed] = useState(0);
  const [familyMode, setFamilyMode] = useState(0);
  const surface = isDark ? "border-white/10 bg-white/5" : "border-sky-100 bg-white/85";
  const secondaryText = isDark ? "text-white/70" : "text-slate-600";
  const buttonClass = isDark
    ? "border-white/15 bg-slate-900 text-white hover:bg-slate-800"
    : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50";

  const adjustGroups = (change: number) => {
    playPopSound();
    setGroups((previous) => Math.min(10, Math.max(1, previous + change)));
  };
  const adjustItems = (change: number) => {
    playPopSound();
    setItemsPerGroup((previous) => Math.min(10, Math.max(1, previous + change)));
  };

  return (
    <section className={`mb-7 overflow-hidden rounded-3xl border p-5 shadow-lg md:p-7 ${isDark ? "border-amber-300/20 bg-slate-950/75 text-white" : "border-amber-200 bg-gradient-to-br from-amber-50 via-white to-cyan-50 text-slate-800"}`}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <PikoBuddy />
        <div className="max-w-2xl">
          <h2 className={`text-xl font-extrabold ${isDark ? "text-amber-200" : "text-amber-900"}`}>{settings.title}</h2>
          <p className={`mt-1 text-sm leading-relaxed ${secondaryText}`}>{settings.description}</p>
        </div>
      </div>

      <div className={`mt-4 rounded-3xl border p-3 sm:p-5 ${surface}`}>
        {(settings.kind === "groups" || settings.kind === "fact-family") && (
          <>
            <ObjectGroupsIllustration
              model={settings.kind === "fact-family"
                ? { kind: "fact-family", groups, itemsPerGroup }
                : { kind: "groups", groups, itemsPerGroup }}
              common={common}
              label={settings.title}
              animated
            />
            {settings.kind === "groups" && (
              <>
                <p className={`mt-3 text-center text-sm font-bold ${secondaryText}`}>{common.groupsTotal}</p>
                <p className="mt-1 text-center text-2xl font-black text-emerald-700 dark:text-emerald-200" aria-live="polite">
                  {groups} × {itemsPerGroup} = {groups * itemsPerGroup}
                  <span className={`ml-2 text-sm font-semibold ${secondaryText}`}>({common.totalLabel})</span>
                </p>
              </>
            )}
            {settings.kind === "fact-family" && (
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {[common.factMultiply, common.factDivideByGroups, common.factDivideByItems].map((label, index) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={familyMode === index}
                    onClick={() => {
                      playPopSound();
                      setFamilyMode(index);
                    }}
                    className={`min-h-10 rounded-xl border-2 px-3 py-2 text-xs font-extrabold transition active:scale-95 sm:text-sm ${
                      familyMode === index
                        ? "border-violet-500 bg-violet-100 text-violet-900 ring-2 ring-violet-300 dark:bg-violet-400/20 dark:text-violet-100"
                        : buttonClass
                    }`}
                  >
                    {label}
                  </button>
                ))}
                <p className="basis-full text-center text-2xl font-black text-violet-700 dark:text-violet-200" aria-live="polite">
                  {familyMode === 0
                    ? `${groups} × ${itemsPerGroup} = ${groups * itemsPerGroup}`
                    : familyMode === 1
                      ? `${groups * itemsPerGroup} ÷ ${groups} = ${itemsPerGroup}`
                      : `${groups * itemsPerGroup} ÷ ${itemsPerGroup} = ${groups}`}
                </p>
              </div>
            )}
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button type="button" onClick={() => adjustGroups(-1)} disabled={groups <= 1} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold disabled:opacity-40 ${buttonClass}`}>{common.removeGroup}</button>
                <span className="min-w-10 text-center font-black">{groups}</span>
                <button type="button" onClick={() => adjustGroups(1)} disabled={groups >= 10} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold disabled:opacity-40 ${buttonClass}`}>{common.addGroup}</button>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button type="button" onClick={() => adjustItems(-1)} disabled={itemsPerGroup <= 1} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold disabled:opacity-40 ${buttonClass}`}>{common.removeItem}</button>
                <span className="min-w-10 text-center font-black">{itemsPerGroup}</span>
                <button type="button" onClick={() => adjustItems(1)} disabled={itemsPerGroup >= 10} className={`min-h-10 rounded-xl border px-3 py-2 text-xs font-bold disabled:opacity-40 ${buttonClass}`}>{common.addItem}</button>
              </div>
            </div>
          </>
        )}

        {settings.kind === "sharing" && (
          <>
            <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
              {Array.from({ length: settings.groups }, (_, groupIndex) => {
                const inBasket = Math.max(0, Math.floor((distributed - 1 - groupIndex) / settings.groups) + 1);
                return (
                  <div key={`basket-${groupIndex}`} className="share-basket rounded-2xl border-2 border-amber-200 bg-amber-50/90 p-3 text-center dark:border-amber-300/20 dark:bg-amber-400/10">
                    <svg viewBox="0 0 100 70" className="mx-auto h-12 w-20" aria-hidden="true">
                      <path d="M17 25h66l-8 36H25z" fill="#fcd34d" stroke="#b45309" strokeWidth="4" strokeLinejoin="round" />
                      <path d="M13 25h74" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
                      <path d="M30 33v18m20-18v18m20-18v18" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <p className="text-xs font-extrabold text-amber-900 dark:text-amber-100">{common.groupLabel} {groupIndex + 1}</p>
                    <div className="mt-2 flex min-h-9 flex-wrap justify-center">
                      {Array.from({ length: inBasket }, (_, itemIndex) => (
                        <AppleToken key={itemIndex} delay={itemIndex * 45 + groupIndex * 35} />
                      ))}
                    </div>
                    <p className="mt-1 text-xs font-bold text-amber-800 dark:text-amber-100">{inBasket} {common.itemLabel}</p>
                  </div>
                );
              })}
            </div>
            <p className={`mt-3 text-center text-sm font-bold ${secondaryText}`} aria-live="polite">
              {common.shareProgress}: {distributed} / {settings.total}
            </p>
            {distributed >= settings.total && <p className="mt-1 text-center font-extrabold text-emerald-700 dark:text-emerald-200">{common.shareComplete}</p>}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                disabled={distributed >= settings.total}
                onClick={() => {
                  playPopSound();
                  setDistributed((previous) => Math.min(settings.total, previous + settings.groups));
                }}
                className="min-h-11 rounded-xl bg-sky-600 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-sky-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {common.shareRound}
              </button>
              <button
                type="button"
                disabled={distributed === 0}
                onClick={() => {
                  playPopSound();
                  setDistributed(0);
                }}
                className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-extrabold transition disabled:opacity-40 ${buttonClass}`}
              >
                {common.resetShare}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

const MultiplicationDivisionPage = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_GRADE_2_MULTIPLICATION_DIVISION_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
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
        @keyframes multiplicationBob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-6px) rotate(2deg); }
        }
        @keyframes applePop {
          0% { opacity: 0; transform: translateY(8px) scale(.5) rotate(-12deg); }
          75% { opacity: 1; transform: translateY(-2px) scale(1.12) rotate(4deg); }
          100% { opacity: 1; transform: translateY(0) scale(1) rotate(0); }
        }
        @keyframes groupEnter {
          from { opacity: 0; transform: translateY(12px) scale(.94); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .math-apple { transform-box: fill-box; transform-origin: center; animation: applePop .45s cubic-bezier(.2,.75,.3,1) both; }
        .number-group-enter { animation: groupEnter .45s cubic-bezier(.2,.75,.3,1) both; }
        .piko-math-buddy { transform-box: fill-box; transform-origin: center; animation: multiplicationBob 1.8s ease-in-out infinite; }
        .share-basket { animation: groupEnter .4s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .math-apple, .number-group-enter, .piko-math-buddy, .share-basket { animation: none !important; }
          .number-group-enter, .share-basket { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {content.common.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(lesson.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${muted}`}>{lesson.subtitle}</p>
        </header>

        <section className={`mb-6 rounded-3xl border p-5 shadow-md md:p-7 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            {content.common.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base">
            <strong>{lesson.highlightTerm}</strong> {renderMath(lesson.summary)}
          </p>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.common.tipLabel}</strong>{renderMath(lesson.quote)}
          </blockquote>
          <div className={`mt-5 rounded-2xl border p-3 md:p-4 ${isDark ? "border-white/10 bg-white/5" : "border-cyan-100 bg-white/75"}`}>
            <p className={`mb-3 text-center text-sm font-bold ${muted}`}>{lesson.visualLabel}</p>
            <ObjectGroupsIllustration model={lesson.examples[0].model} common={content.common} label={lesson.visualLabel} animated />
          </div>
        </section>

        <InteractivePlayground
          key={lessonId}
          settings={lesson.playground}
          common={content.common}
          isDark={isDark}
        />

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

        <section className="mb-8" aria-labelledby="multiplication-division-examples-title">
          <h2 id="multiplication-division-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>
            {content.common.exampleTitle}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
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
                <ObjectGroupsIllustration model={example.model} common={content.common} label={`${example.title}: ${lesson.visualLabel}`} />
                <p className={`mt-3 text-sm leading-relaxed ${muted}`}>
                  <strong>{content.common.questionLabel}:</strong> {renderMath(example.question)}
                </p>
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

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="multiplication-division-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="multiplication-division-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div key={roundIndex}>
              <ObjectGroupsIllustration model={challenge.model} common={content.common} label={lesson.visualLabel} animated />
            </div>
            <p className={`mt-4 text-center text-sm font-bold ${muted}`}>{lesson.activityPrompt}</p>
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

export default MultiplicationDivisionPage;
