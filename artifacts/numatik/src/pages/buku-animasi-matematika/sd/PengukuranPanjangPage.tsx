import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, MoveHorizontal, RotateCcw, Ruler, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import {
  SD_LENGTH_MEASUREMENT_TRANSLATIONS,
  type LengthLessonId,
} from "@/data/sdPengukuranPanjang";

type Props = { lessonId: LengthLessonId };
type Feedback = "correct" | "incorrect" | null;
type Example = (typeof SD_LENGTH_MEASUREMENT_TRANSLATIONS)["id"]["lessons"][LengthLessonId]["examples"][number];
type Scene = Example["scene"];
type CompareScene = Extract<Scene, { type: "compare" }>;
type MeasureScene = Extract<Scene, { type: "measure" }>;
type UnitType = MeasureScene["unitType"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const accessibleText = (text: string) => text.replace(/\$/g, "");

const UnitGlyph = ({
  type,
  x,
  y,
  scale = 1,
  animated = false,
  delay = 0,
}: {
  type: UnitType;
  x: number;
  y: number;
  scale?: number;
  animated?: boolean;
  delay?: number;
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
    <g
      className={animated ? "length-unit-drop" : undefined}
      style={{ animationDelay: `${delay}ms` }}
    >
      {type === "handspan" && (
        <>
          <path d="M-19 18V2a3.5 3.5 0 0 1 7 0v5-17a3.5 3.5 0 0 1 7 0V5v-18a3.5 3.5 0 0 1 7 0V5v-13a3.5 3.5 0 0 1 7 0v20l-5 10h-17z" fill="#fbbf87" stroke="#9a3412" strokeWidth="2" strokeLinejoin="round" />
          <path d="M-16 17h24" stroke="#fff7ed" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {type === "cubit" && (
        <>
          <rect x="-24" y="-10" width="48" height="20" rx="10" fill="#fdba74" stroke="#c2410c" strokeWidth="2" />
          <path d="M-15-9v7m10-7v4M5-9v7m10-7v4" stroke="#fff7ed" strokeWidth="2" strokeLinecap="round" />
          <circle cx="-24" cy="0" r="4" fill="#fb7185" />
          <circle cx="24" cy="0" r="4" fill="#fb7185" />
        </>
      )}
      {type === "footstep" && (
        <>
          <path d="M-15 12c-5-3-7-10-4-18 2-5 6-7 9-4 3 3 3 9 5 13 2 4 1 9-3 11-2 1-5 0-7-2z" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" />
          <circle cx="-15" cy="-14" r="3" fill="#6d28d9" /><circle cx="-8" cy="-16" r="3" fill="#6d28d9" /><circle cx="-1" cy="-13" r="2.5" fill="#6d28d9" />
        </>
      )}
      {type === "pencil" && (
        <>
          <path d="M-23-8h36v16h-36z" fill="#facc15" stroke="#a16207" strokeWidth="2" />
          <path d="m13-8 13 8-13 8z" fill="#f5d0a9" stroke="#a16207" strokeWidth="2" strokeLinejoin="round" />
          <path d="m22-2 4 2-4 2z" fill="#334155" />
          <path d="M-23-8h6v16h-6z" fill="#fb7185" stroke="#a16207" strokeWidth="2" />
          <path d="M-14-6v12m5-12v12m5-12v12" stroke="#fef3c7" strokeWidth="2" />
        </>
      )}
      {type === "paperclip" && (
        <path d="M-5-17v25a9 9 0 0 0 18 0v-28a6 6 0 0 0-12 0V7a3 3 0 0 0 6 0v-20" fill="none" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  </g>
);

const CompareVisual = ({
  scene,
  label,
  aligned = true,
  animated = false,
}: {
  scene: CompareScene;
  label: string;
  aligned?: boolean;
  animated?: boolean;
}) => {
  const firstX = 174;
  const secondX = aligned ? firstX : firstX + 28;
  const unitWidth = 54;
  const firstEnd = firstX + scene.firstLength * unitWidth;
  const secondEnd = secondX + scene.secondLength * unitWidth;

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 244" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="238" rx="24" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
        <path d="M166 72H680M166 195H680" stroke="#dbeafe" strokeWidth="2" strokeDasharray="5 8" />
        <text x="20" y="111" fill="#075985" fontSize="15" fontWeight="800">{scene.firstLabel}</text>
        <text x="20" y="175" fill="#6d28d9" fontSize="15" fontWeight="800">{scene.secondLabel}</text>
        <g className={animated ? "length-bar-reveal" : undefined}>
          <rect x={firstX} y="86" width={scene.firstLength * unitWidth} height="32" rx="15" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
          {Array.from({ length: scene.firstLength - 1 }, (_, index) => (
            <path key={`first-mark-${index}`} d={`M${firstX + (index + 1) * unitWidth} 91v22`} stroke="#e0f2fe" strokeWidth="2" opacity=".8" />
          ))}
          <circle cx={firstX + 15} cy="102" r="5" fill="#ffffff" fillOpacity=".85" />
          <circle cx={firstX + 28} cy="102" r="3" fill="#ffffff" fillOpacity=".7" />
        </g>
        <g className={animated ? "length-align-slide" : undefined} style={{ transform: `translateX(${aligned ? 0 : 28}px)` }}>
          <g className={animated ? "length-bar-reveal" : undefined} style={{ animationDelay: "160ms" }}>
            <rect x={firstX} y="150" width={scene.secondLength * unitWidth} height="32" rx="15" fill="#a78bfa" stroke="#6d28d9" strokeWidth="2" />
            {Array.from({ length: scene.secondLength - 1 }, (_, index) => (
              <path key={`second-mark-${index}`} d={`M${firstX + (index + 1) * unitWidth} 155v22`} stroke="#f5f3ff" strokeWidth="2" opacity=".9" />
            ))}
            <circle cx={firstX + 15} cy="166" r="5" fill="#ffffff" fillOpacity=".85" />
            <circle cx={firstX + 28} cy="166" r="3" fill="#ffffff" fillOpacity=".7" />
          </g>
        </g>
        <path d={`M${firstX} 77v116`} stroke="#f97316" strokeWidth="3" strokeDasharray="5 5" />
        <circle cx={firstEnd} cy="102" r="7" fill="#fbbf24" stroke="#ffffff" strokeWidth="3" className={animated ? "length-end-pulse" : undefined} />
        <circle cx={secondEnd} cy="166" r="7" fill="#fb7185" stroke="#ffffff" strokeWidth="3" className={animated ? "length-end-pulse" : undefined} style={{ animationDelay: "300ms" }} />
        <path d={`M${firstEnd} 80v-12m0 0-6 7m6-7 6 7`} stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={animated ? "length-end-wiggle" : undefined} />
        <path d={`M${secondEnd} 188v12m0 0-6-7m6 7 6-7`} stroke="#ec4899" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={animated ? "length-end-wiggle" : undefined} style={{ animationDelay: "350ms" }} />
        {animated && (
          <g className="length-measure-mascot" aria-hidden="true">
            <circle cx="704" cy="40" r="16" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <circle cx="699" cy="38" r="2" fill="#713f12" /><circle cx="709" cy="38" r="2" fill="#713f12" />
            <path d="M699 45q5 5 10 0" fill="none" stroke="#713f12" strokeWidth="2" strokeLinecap="round" />
            <path d="M681 42h-15m7-7-7 7 7 7" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </figure>
  );
};

const MeasureVisual = ({
  scene,
  label,
  unitsPlaced = scene.unitCount,
  animated = false,
}: {
  scene: MeasureScene;
  label: string;
  unitsPlaced?: number;
  animated?: boolean;
}) => {
  const startX = 94;
  const slotWidth = 74;
  const objectWidth = scene.unitCount * slotWidth;
  const safeUnitsPlaced = Math.min(unitsPlaced, scene.unitCount);

  return (
    <figure className="mx-auto w-full max-w-3xl">
      <svg viewBox="0 0 760 254" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <rect x="3" y="3" width="754" height="248" rx="24" fill="#f0fdf4" stroke="#bbf7d0" strokeWidth="3" />
        <path d={`M${startX} 119H${startX + objectWidth}`} stroke="#94a3b8" strokeWidth="3" strokeDasharray="4 7" className={animated ? "length-measure-sweep" : undefined} />
        <g className={animated ? "length-object-bob" : undefined}>
          <rect x={startX} y="70" width={objectWidth} height="42" rx="15" fill="#fde68a" stroke="#d97706" strokeWidth="3" />
          <path d={`M${startX + 14} 82h${Math.max(14, objectWidth - 28)}`} stroke="#fff7ed" strokeWidth="3" strokeLinecap="round" opacity=".85" />
          <circle cx={startX + objectWidth - 16} cy="91" r="5" fill="#fb923c" />
        </g>
        <text x={startX} y="54" fill="#166534" fontSize="17" fontWeight="900">{scene.objectName}</text>
        <path d={`M${startX} 128v13m${objectWidth} -13v13`} stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        {Array.from({ length: scene.unitCount }, (_, index) => {
          const x = startX + index * slotWidth;
          const placed = index < safeUnitsPlaced;
          return placed ? (
            <g key={`measure-slot-${index}`}>
              <UnitGlyph
                type={scene.unitType}
                x={x + slotWidth / 2}
                y={188}
                scale={scene.unitType === "footstep" ? 1 : 0.88}
                animated={animated}
                delay={index * 100}
              />
              {animated && (
                <path className="length-unit-spark" d={`m${x + 57} 157 3 6 6 2-6 3-3 6-3-6-6-3 6-2z`} fill={["#f59e0b", "#fb7185", "#38bdf8", "#a78bfa"][index % 4]} style={{ animationDelay: `${index * 160}ms` }} />
              )}
            </g>
          ) : null;
        })}
        <g className={animated ? "length-ruler-bob" : undefined}>
          <rect x="621" y="65" width="105" height="47" rx="15" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
          <text x="673" y="94" textAnchor="middle" fill="#075985" fontSize="14" fontWeight="900">{scene.unitLabel}</text>
          <path d="M640 112v10m16-10v7m16-7v10m16-10v7m16-7v10" stroke="#0284c7" strokeWidth="2" />
        </g>
      </svg>
    </figure>
  );
};

const SceneVisual = ({
  scene,
  label,
  aligned = true,
  unitsPlaced,
  animated = false,
}: {
  scene: Scene;
  label: string;
  aligned?: boolean;
  unitsPlaced?: number;
  animated?: boolean;
}) =>
  scene.type === "compare" ? (
    <CompareVisual scene={scene} label={label} aligned={aligned} animated={animated} />
  ) : (
    <MeasureVisual scene={scene} label={label} unitsPlaced={unitsPlaced} animated={animated} />
  );

const celebrate = (index: number) => (
  <svg viewBox="0 0 200 60" className="mx-auto h-12 w-40" aria-hidden="true">
    {[24, 62, 100, 138, 176].map((x, starIndex) => (
      <path
        key={x}
        className="length-win-star"
        style={{ animationDelay: `${starIndex * 90 + index * 10}ms` }}
        d={`m${x} 6 6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z`}
        fill={["#fbbf24", "#fb7185", "#38bdf8", "#a78bfa", "#4ade80"][starIndex]}
      />
    ))}
  </svg>
);

const PengukuranPanjangPage = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_LENGTH_MEASUREMENT_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [aligned, setAligned] = useState(false);
  const [unitsPlaced, setUnitsPlaced] = useState(0);
  const [measureFinished, setMeasureFinished] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const challenge = lesson.examples[roundIndex % lesson.examples.length];
  const scene = challenge.scene;
  const canAnswer = scene.type === "compare" ? aligned : measureFinished;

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
    if (!canAnswer || feedback === "correct") return;
    playPopSound();
    setSelectedAnswer(answer);
    const isCorrect = answer === challenge.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCompletedRounds((previous) => previous + 1);
  };
  const resetActivity = () => {
    setSelectedAnswer(null);
    setFeedback(null);
    setAligned(false);
    setUnitsPlaced(0);
    setMeasureFinished(false);
    setReplayKey((previous) => previous + 1);
  };
  const nextChallenge = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % lesson.examples.length);
    resetActivity();
  };
  const retryChallenge = () => {
    playPopSound();
    resetActivity();
  };
  const replayAnimation = () => {
    playPopSound();
    setReplayKey((previous) => previous + 1);
  };
  const alignObjects = () => {
    playPopSound();
    setAligned((previous) => !previous);
    setSelectedAnswer(null);
    setFeedback(null);
  };
  const placeMeasuringUnit = () => {
    if (scene.type !== "measure" || unitsPlaced >= scene.unitCount) return;
    playPopSound();
    setUnitsPlaced((previous) => Math.min(previous + 1, scene.unitCount));
  };
  const finishMeasuring = () => {
    if (unitsPlaced === 0) return;
    playPopSound();
    setMeasureFinished(true);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes lengthBarReveal {
          0% { opacity: 0; transform: scaleX(.04) translateY(10px); }
          72% { opacity: 1; transform: scaleX(1.04) translateY(-2px); }
          100% { opacity: 1; transform: scaleX(1) translateY(0); }
        }
        @keyframes lengthEndPulse {
          0%, 100% { transform: scale(.8); filter: drop-shadow(0 0 0 #facc15); }
          50% { transform: scale(1.45); filter: drop-shadow(0 0 7px #facc15); }
        }
        @keyframes lengthEndWiggle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes lengthMascot {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-8px) rotate(4deg); }
        }
        @keyframes lengthUnitDrop {
          0% { opacity: 0; transform: translateY(-22px) rotate(-15deg) scale(.5); }
          72% { opacity: 1; transform: translateY(4px) rotate(5deg) scale(1.12); }
          100% { opacity: 1; transform: translateY(0) rotate(0) scale(1); }
        }
        @keyframes lengthUnitSpark {
          0%, 100% { opacity: .25; transform: scale(.6) rotate(0); }
          50% { opacity: 1; transform: scale(1.35) rotate(35deg); }
        }
        @keyframes lengthObjectBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes lengthRulerBob {
          0%, 100% { transform: rotate(0); }
          50% { transform: rotate(-4deg); }
        }
        @keyframes lengthMeasureSweep {
          0%, 100% { opacity: .35; stroke-dashoffset: 0; }
          50% { opacity: 1; stroke-dashoffset: 20; }
        }
        @keyframes lengthWinStar {
          0% { opacity: 0; transform: scale(.2) rotate(-90deg); }
          65% { opacity: 1; transform: scale(1.3) rotate(18deg); }
          100% { opacity: 1; transform: scale(1) rotate(0); }
        }
        @keyframes lengthWrongNudge {
          0%, 100% { transform: translateX(0); }
          30% { transform: translateX(-5px); }
          60% { transform: translateX(5px); }
        }
        .length-bar-reveal { transform-box: fill-box; transform-origin: left center; animation: lengthBarReveal .7s cubic-bezier(.2,.75,.3,1) both; }
        .length-align-slide { transition: transform .65s cubic-bezier(.2,.75,.3,1); }
        .length-end-pulse { transform-box: fill-box; transform-origin: center; animation: lengthEndPulse 1.15s ease-in-out infinite; }
        .length-end-wiggle { transform-box: fill-box; transform-origin: center; animation: lengthEndWiggle 1s ease-in-out infinite; }
        .length-measure-mascot { transform-box: fill-box; transform-origin: center; animation: lengthMascot 1.6s ease-in-out infinite; }
        .length-unit-drop { transform-box: fill-box; transform-origin: center; animation: lengthUnitDrop .55s cubic-bezier(.2,.75,.3,1) both; }
        .length-unit-spark { transform-box: fill-box; transform-origin: center; animation: lengthUnitSpark 1.2s ease-in-out infinite; }
        .length-object-bob { transform-box: fill-box; transform-origin: center; animation: lengthObjectBob 1.8s ease-in-out infinite; }
        .length-ruler-bob { transform-box: fill-box; transform-origin: center; animation: lengthRulerBob 2s ease-in-out infinite; }
        .length-measure-sweep { animation: lengthMeasureSweep 2s ease-in-out infinite; }
        .length-win-star { transform-box: fill-box; transform-origin: center; animation: lengthWinStar .55s cubic-bezier(.2,.75,.3,1) both; }
        .length-wrong-nudge { animation: lengthWrongNudge .3s ease-in-out; }
        @media (prefers-reduced-motion: reduce) {
          .length-bar-reveal, .length-end-pulse, .length-end-wiggle, .length-measure-mascot,
          .length-unit-drop, .length-unit-spark, .length-object-bob, .length-ruler-bob,
          .length-measure-sweep, .length-win-star, .length-wrong-nudge {
            animation: none !important;
          }
          .length-bar-reveal, .length-unit-drop, .length-win-star { opacity: 1; transform: none; }
          .length-align-slide { transition: none; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {content.common.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(lesson.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${muted}`}>{lesson.subtitle}</p>
        </header>

        <section className={`mb-5 rounded-2xl border p-5 md:p-6 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />{content.common.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base"><strong>{lesson.highlightTerm}</strong> {renderMath(lesson.summary)}</p>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.common.tipLabel}</strong>{renderMath(lesson.quote)}
          </blockquote>
          <div className={`mt-5 rounded-2xl border p-3 md:p-4 ${isDark ? "border-white/10 bg-white/5" : "border-cyan-100 bg-white/75"}`}>
            <p className={`mb-3 text-center text-sm font-bold ${muted}`}>{lesson.visualLabel}</p>
            <SceneVisual scene={lesson.examples[0].scene} label={lesson.visualLabel} animated />
          </div>
        </section>

        <section className={`mb-7 rounded-2xl border p-5 md:p-6 ${isDark ? "border-violet-400/20 bg-violet-950/35" : "border-violet-200 bg-violet-50/80"}`}>
          <h2 className={`mb-4 text-lg font-extrabold ${isDark ? "text-violet-200" : "text-violet-900"}`}>{lesson.stepsTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-2">
            {lesson.steps.map((step, index) => (
              <li key={`${lessonId}-step-${index}`} className={`flex items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed ${isDark ? "border-white/10 bg-white/5 text-white/80" : "border-violet-100 bg-white text-slate-700"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-bold text-violet-600 dark:text-violet-200">{index + 1}</span>
                <span>{renderMath(step)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-8" aria-labelledby="length-measurement-examples-title">
          <h2 id="length-measurement-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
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
                <SceneVisual scene={example.scene} label={lesson.visualLabel} />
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

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="length-measurement-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="length-measurement-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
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
            <div key={replayKey} className="length-activity-stage mt-2">
              <SceneVisual
                scene={scene}
                label={lesson.visualLabel}
                aligned={aligned}
                unitsPlaced={scene.type === "measure" ? unitsPlaced : undefined}
                animated
              />
            </div>
            <p className={`mt-4 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>{lesson.activityPrompt}</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-lg font-extrabold leading-relaxed" aria-live="polite">
              {renderMath(challenge.question)}
            </p>
            {scene.type === "compare" ? (
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={alignObjects} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-700 active:scale-95">
                  <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
                  {aligned ? content.common.resetCompare : content.common.alignBases}
                </button>
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={placeMeasuringUnit}
                  disabled={unitsPlaced >= scene.unitCount || measureFinished}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Ruler className="h-4 w-4" aria-hidden="true" />{content.common.placeUnit}: {scene.unitLabel}
                </button>
                {!measureFinished ? (
                  <button
                    type="button"
                    onClick={finishMeasuring}
                    disabled={unitsPlaced === 0}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-45 ${isDark ? "border border-emerald-300/40 text-emerald-100 hover:bg-white/10" : "border border-emerald-300 text-emerald-800 hover:bg-emerald-50"}`}
                  >
                    {content.common.finishMeasure}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" onClick={resetActivity} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition ${isDark ? "border-white/15 text-white/80 hover:bg-white/10" : "border-slate-300 text-slate-700 hover:bg-slate-50"}`}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />{content.common.restartMeasure}
                  </button>
                )}
              </div>
            )}
            {canAnswer && (
              <p className={`mt-3 text-center text-xs font-bold ${isDark ? "text-emerald-200" : "text-emerald-800"}`} role="status">
                {scene.type === "compare" ? content.common.compareReady : content.common.measurementReady}
              </p>
            )}
            <div className="mx-auto mt-4 grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-3">
              {challenge.choices.map((choice, index) => {
                const isSelected = selectedAnswer === choice;
                const isCorrectAnswer = feedback === "correct" && choice === challenge.answer;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={`${roundIndex}-${choice}-${index}`}
                    type="button"
                    aria-label={`${accessibleText(lesson.activityPrompt)} ${accessibleText(choice)}`}
                    aria-pressed={isSelected}
                    disabled={!canAnswer || feedback === "correct"}
                    onClick={() => chooseAnswer(choice)}
                    className={`min-h-12 rounded-xl border-2 px-3 py-2 text-sm font-extrabold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-55 ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-100"
                        : isWrongAnswer
                          ? "border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-100"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                            : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
                    }`}
                    style={{ animationDelay: `${index * 120}ms` }}
                  >
                    {renderMath(choice)}
                  </button>
                );
              })}
            </div>
            {feedback && (
              <div className={`mt-4 text-center text-sm font-bold ${feedback === "correct" ? "text-emerald-700 dark:text-emerald-200" : "text-rose-700 dark:text-rose-200"}`} role="status">
                {feedback === "correct" && celebrate(roundIndex)}
                <p className={feedback === "incorrect" ? "length-wrong-nudge" : ""}>
                  {feedback === "correct" ? <><CheckCircle2 className="mr-1 inline h-5 w-5" aria-hidden="true" />{content.common.correct}</> : content.common.incorrect}
                </p>
              </div>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {feedback === "incorrect" && (
                <button type="button" onClick={retryChallenge} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold transition ${isDark ? "border-sky-300/30 text-sky-100 hover:bg-white/10" : "border-sky-300 text-sky-800 hover:bg-sky-50"}`}>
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

export default PengukuranPanjangPage;
