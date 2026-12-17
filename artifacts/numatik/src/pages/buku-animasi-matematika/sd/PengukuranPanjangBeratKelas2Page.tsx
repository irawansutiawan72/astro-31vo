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
  SD_GRADE_2_MEASUREMENT_TRANSLATIONS,
  type Grade2MeasurementLessonId,
} from "@/data/sdPengukuranPanjangBeratKelas2";

type Props = { lessonId: Grade2MeasurementLessonId };
type Feedback = "correct" | "incorrect" | null;
type Lesson = (typeof SD_GRADE_2_MEASUREMENT_TRANSLATIONS)["id"]["lessons"][Grade2MeasurementLessonId];
type Example = Lesson["examples"][number];
type Model = Example["model"];
type CommonText = (typeof SD_GRADE_2_MEASUREMENT_TRANSLATIONS)["id"]["common"];
type PlaygroundSettings = Lesson["playground"];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const objectShape = (label: string) => {
  const lower = label.toLowerCase();
  if (lower.includes("pencil") || lower.includes("pensil") || lower.includes("えんぴつ") || lower.includes("铅笔") || lower.includes("карандаш")) {
    return { fill: "#facc15", stroke: "#a16207" };
  }
  if (lower.includes("book") || lower.includes("buku") || lower.includes("本") || lower.includes("书") || lower.includes("книг")) {
    return { fill: "#60a5fa", stroke: "#1d4ed8" };
  }
  if (lower.includes("ribbon") || lower.includes("pita") || lower.includes("reben") || lower.includes("リボン") || lower.includes("丝带") || lower.includes("лент")) {
    return { fill: "#fb7185", stroke: "#be123c" };
  }
  return { fill: "#a78bfa", stroke: "#6d28d9" };
};

const RulerIllustration = ({
  lengthCm,
  objectLabel,
  common,
  label,
  animated = false,
}: {
  lengthCm: number;
  objectLabel: string;
  common: CommonText;
  label: string;
  animated?: boolean;
}) => {
  const maxCm = lengthCm > 100
    ? Math.ceil(lengthCm / 100) * 100
    : lengthCm > 30
      ? Math.ceil(lengthCm / 10) * 10
      : Math.max(10, Math.ceil(lengthCm / 5) * 5);
  const tickStep = maxCm > 100 ? 100 : maxCm > 30 ? 10 : 1;
  const tickCount = Math.floor(maxCm / tickStep);
  const barWidth = (lengthCm / maxCm) * 330;
  const color = objectShape(objectLabel);

  return (
    <figure className="mx-auto w-full max-w-3xl rounded-3xl border-2 border-sky-100 bg-gradient-to-br from-sky-50 via-white to-amber-50 p-3 sm:p-5">
      <figcaption className="sr-only">{label}</figcaption>
      <svg viewBox="0 0 390 150" role="img" aria-label={`${label}: ${objectLabel}`} className="mx-auto w-full">
        <title>{label}</title>
        <text x="26" y="23" fill="#334155" fontSize="13" fontWeight="700">{objectLabel}</text>
        <rect x="26" y="33" width={barWidth} height="20" rx="8" fill={color.fill} stroke={color.stroke} strokeWidth="2" className={animated ? "measurement-object-pop" : undefined} />
        <path d="M26 92h340v35H26z" fill="#fcd34d" stroke="#b45309" strokeWidth="2" />
        {Array.from({ length: tickCount + 1 }, (_, index) => {
          const x = 26 + (index / tickCount) * 340;
          const value = index * tickStep;
          const major = maxCm <= 30 ? value % 5 === 0 : true;
          const labelText = maxCm > 100
            ? `${value / 100}${common.mLabel}`
            : `${value}`;
          return (
            <g key={`tick-${value}`}>
              <line x1={x} y1="92" x2={x} y2={major ? 115 : 103} stroke="#78350f" strokeWidth={major ? 2 : 1} />
              {major && <text x={x} y="122" textAnchor="middle" fill="#78350f" fontSize="10" fontWeight="700">{labelText}</text>}
            </g>
          );
        })}
        <text x="365" y="143" textAnchor="end" fill="#475569" fontSize="10" fontWeight="700">
          {maxCm > 100 ? common.mLabel : common.cmLabel}
        </text>
      </svg>
      <p className="mt-1 text-center text-sm font-bold text-sky-900">
        {objectLabel}: {lengthCm >= 100 && lengthCm % 100 === 0
          ? `${lengthCm / 100} ${common.mLabel}`
          : `${lengthCm} ${common.cmLabel}`}
      </p>
    </figure>
  );
};

const LengthCompareIllustration = ({
  objects,
  common,
  label,
  showMeasurements = true,
}: {
  objects: { label: string; lengthCm: number }[];
  common: CommonText;
  label: string;
  showMeasurements?: boolean;
}) => {
  const maxLength = Math.max(...objects.map((object) => object.lengthCm), 1);
  const colors = ["#fb7185", "#38bdf8", "#a3e635", "#c084fc"];

  return (
    <figure className="mx-auto w-full max-w-3xl rounded-3xl border-2 border-violet-100 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-4 sm:p-6">
      <figcaption className="sr-only">{label}</figcaption>
      <div role="img" aria-label={label} className="space-y-4">
        {objects.map((object, index) => (
          <div key={`${object.label}-${index}`}>
            <div className="mb-1 flex items-center justify-between gap-2 text-sm font-extrabold text-slate-700">
              <span>{object.label}</span>
              {showMeasurements && <span className="rounded-full bg-white px-2 py-0.5 text-xs text-violet-800">{object.lengthCm} {common.cmLabel}</span>}
            </div>
            <div className="h-7 overflow-hidden rounded-full bg-white/80 shadow-inner">
              <div
                className="measurement-bar h-full rounded-full shadow-sm"
                style={{ width: `${Math.max(7, (object.lengthCm / maxLength) * 100)}%`, backgroundColor: colors[index % colors.length] }}
              />
            </div>
          </div>
        ))}
      </div>
      {!showMeasurements && <p className="mt-3 text-center text-xs font-semibold text-slate-500">{common.comparePrompt}</p>}
    </figure>
  );
};

const BalanceIllustration = ({
  objectLabel,
  unitLabel,
  unitCount,
  label,
  animated = false,
}: {
  objectLabel: string;
  unitLabel: string;
  unitCount: number;
  label: string;
  animated?: boolean;
}) => (
  <figure className="mx-auto w-full max-w-3xl rounded-3xl border-2 border-amber-100 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-3 sm:p-5">
    <figcaption className="sr-only">{label}</figcaption>
    <svg viewBox="0 0 380 205" role="img" aria-label={`${label}: ${objectLabel}, ${unitCount} ${unitLabel}`} className="mx-auto w-full">
      <title>{label}</title>
      <path d="M70 76H310" stroke="#92400e" strokeWidth="9" strokeLinecap="round" />
      <circle cx="190" cy="76" r="11" fill="#f59e0b" stroke="#92400e" strokeWidth="3" />
      <path d="M190 87 155 150h70z" fill="#fbbf24" stroke="#92400e" strokeWidth="3" strokeLinejoin="round" />
      <path d="M76 78v32m-31 0h62l-8 25H53z" fill="#fde68a" stroke="#92400e" strokeWidth="3" strokeLinejoin="round" />
      <path d="M304 78v32m-31 0h62l-8 25h-46z" fill="#fde68a" stroke="#92400e" strokeWidth="3" strokeLinejoin="round" />
      <rect x="55" y="43" width="42" height="32" rx="8" fill="#fb923c" stroke="#c2410c" strokeWidth="3" className={animated ? "measurement-object-pop" : undefined} />
      <circle cx="68" cy="55" r="3" fill="#7c2d12" />
      <circle cx="83" cy="55" r="3" fill="#7c2d12" />
      <path d="M68 64q7 6 14 0" fill="none" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" />
      <text x="76" y="171" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="700">{objectLabel}</text>
      {Array.from({ length: unitCount }, (_, index) => {
        const row = Math.floor(index / 4);
        const column = index % 4;
        const perRow = Math.min(4, unitCount - row * 4);
        const startX = 304 - ((perRow - 1) * 18) / 2;
        return (
          <rect
            key={`weight-unit-${index}`}
            x={startX + column * 18 - 7}
            y={91 - row * 17}
            width="14"
            height="14"
            rx="3"
            fill="#a3e635"
            stroke="#4d7c0f"
            strokeWidth="2"
            className={animated ? "measurement-unit-pop" : undefined}
            style={{ animationDelay: `${index * 45}ms` }}
          />
        );
      })}
      <text x="304" y="171" textAnchor="middle" fill="#78350f" fontSize="12" fontWeight="700">{unitCount} {unitLabel}</text>
      <path d="M42 138q34 24 68 0m202 0q34 24 68 0" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="5 6" />
    </svg>
  </figure>
);

const StandardScaleIllustration = ({
  grams,
  objectLabel,
  common,
  inKilograms,
  label,
}: {
  grams: number;
  objectLabel: string;
  common: CommonText;
  inKilograms: boolean;
  label: string;
}) => {
  const remainder = grams % 1000;
  const reading = inKilograms
    ? `${Math.floor(grams / 1000)} ${common.kgLabel}${remainder ? ` ${remainder} ${common.gLabel}` : ""}`
    : `${grams} ${common.gLabel}`;

  return (
    <figure className="mx-auto w-full max-w-3xl rounded-3xl border-2 border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-lime-50 p-4 sm:p-6">
      <figcaption className="sr-only">{label}</figcaption>
      <svg viewBox="0 0 360 205" role="img" aria-label={`${label}: ${objectLabel}, ${reading}`} className="mx-auto w-full">
        <title>{label}</title>
        <path d="M120 59h120l-13 30h-94z" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="148" cy="65" r="8" fill="#4ade80" />
        <circle cx="174" cy="55" r="11" fill="#22c55e" />
        <circle cx="202" cy="66" r="9" fill="#86efac" />
        <path d="M180 47v-9" stroke="#166534" strokeWidth="4" strokeLinecap="round" />
        <rect x="61" y="88" width="238" height="92" rx="22" fill="#475569" stroke="#1e293b" strokeWidth="4" />
        <rect x="85" y="104" width="190" height="50" rx="10" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
        <text x="180" y="136" textAnchor="middle" fill="#14532d" fontSize="24" fontWeight="800">{reading}</text>
        <circle cx="113" cy="166" r="5" fill="#4ade80" />
        <circle cx="247" cy="166" r="5" fill="#4ade80" />
      </svg>
      <p className="text-center text-sm font-extrabold text-emerald-900">{objectLabel}</p>
    </figure>
  );
};

const MeasurementIllustration = ({
  model,
  common,
  label,
  animated = false,
  showMeasurements = true,
  inKilograms = false,
}: {
  model: Model;
  common: CommonText;
  label: string;
  animated?: boolean;
  showMeasurements?: boolean;
  inKilograms?: boolean;
}) => {
  if (model.kind === "ruler") {
    return <RulerIllustration lengthCm={model.lengthCm} objectLabel={model.objectLabel} common={common} label={label} animated={animated} />;
  }
  if (model.kind === "length-compare") {
    return <LengthCompareIllustration objects={model.objects} common={common} label={label} showMeasurements={showMeasurements} />;
  }
  if (model.kind === "nonstandard-weight") {
    return <BalanceIllustration objectLabel={model.objectLabel} unitLabel={model.unitLabel} unitCount={model.unitCount} label={label} animated={animated} />;
  }
  return <StandardScaleIllustration grams={model.grams} objectLabel={model.objectLabel} common={common} inKilograms={inKilograms} label={label} />;
};

const PikoBuddy = () => (
  <svg viewBox="0 0 100 90" className="piko-measure-buddy h-20 w-20 shrink-0" aria-hidden="true">
    <path d="m23 28-7-17 23 10m35 7 8-17-23 10" fill="#bbf7d0" stroke="#15803d" strokeWidth="3" strokeLinejoin="round" />
    <rect x="19" y="24" width="62" height="55" rx="22" fill="#4ade80" stroke="#15803d" strokeWidth="3" />
    <rect x="29" y="42" width="42" height="25" rx="11" fill="#f0fdf4" />
    <circle cx="37" cy="38" r="4" fill="#14532d" />
    <circle cx="63" cy="38" r="4" fill="#14532d" />
    <circle cx="27" cy="51" r="4" fill="#f472b6" />
    <circle cx="73" cy="51" r="4" fill="#f472b6" />
    <path d="M44 55h12" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
    <path d="M35 78v7m30-7v7" stroke="#166534" strokeWidth="5" strokeLinecap="round" />
    <path d="m85 49 4 8 8 3-8 3-4 8-3-8-8-3 8-3z" fill="#facc15" />
  </svg>
);

const InteractivePlayground = ({
  settings,
  common,
  isDark,
}: {
  settings: PlaygroundSettings;
  common: CommonText;
  isDark: boolean;
}) => {
  const [lengthCm, setLengthCm] = useState(settings.kind === "ruler" ? settings.lengthCm : 12);
  const [selectedCompareIndex, setSelectedCompareIndex] = useState<number | null>(null);
  const [measurementsShown, setMeasurementsShown] = useState(false);
  const [compareFeedback, setCompareFeedback] = useState<boolean | null>(null);
  const [unitCount, setUnitCount] = useState(settings.kind === "nonstandard-weight" ? settings.unitCount : 6);
  const [grams, setGrams] = useState(settings.kind === "standard-weight" ? settings.grams : 1000);
  const [inKilograms, setInKilograms] = useState(false);
  const surface = isDark ? "border-white/10 bg-white/5" : "border-sky-100 bg-white/85";
  const secondaryText = isDark ? "text-white/70" : "text-slate-600";
  const buttonClass = isDark
    ? "border-white/15 bg-slate-900 text-white hover:bg-slate-800"
    : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50";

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
        {settings.kind === "ruler" && (
          <>
            <MeasurementIllustration
              model={{ kind: "ruler", lengthCm, objectLabel: settings.objectLabel }}
              common={common}
              label={settings.title}
              animated
            />
            <p className={`mt-3 text-center text-sm font-bold ${secondaryText}`} aria-live="polite">
              {common.currentLength}: {lengthCm} {common.cmLabel}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              <button type="button" disabled={lengthCm <= 1} onClick={() => { playPopSound(); setLengthCm((value) => Math.max(1, value - 1)); }} className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold disabled:opacity-40 ${buttonClass}`}>{common.adjustLengthDown}</button>
              <button type="button" disabled={lengthCm >= 30} onClick={() => { playPopSound(); setLengthCm((value) => Math.min(30, value + 1)); }} className="min-h-11 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-700 disabled:opacity-40">{common.adjustLengthUp}</button>
            </div>
          </>
        )}
        {settings.kind === "compare" && (
          <>
            <MeasurementIllustration
              model={{ kind: "length-compare", objects: settings.objects }}
              common={common}
              label={settings.title}
              showMeasurements={measurementsShown}
            />
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {settings.objects.map((object, index) => (
                <button
                  key={`${object.label}-${index}`}
                  type="button"
                  aria-pressed={selectedCompareIndex === index}
                  onClick={() => {
                    playPopSound();
                    setSelectedCompareIndex(index);
                    setCompareFeedback(null);
                    setMeasurementsShown(false);
                  }}
                  className={`min-h-10 rounded-xl border-2 px-3 py-2 text-sm font-bold transition active:scale-95 ${
                    selectedCompareIndex === index
                      ? "border-violet-500 bg-violet-100 text-violet-900 dark:bg-violet-400/20 dark:text-violet-100"
                      : buttonClass
                  }`}
                >
                  {object.label}
                </button>
              ))}
            </div>
            {selectedCompareIndex !== null && (
              <p className={`mt-2 text-center text-sm font-bold ${secondaryText}`}>
                {common.selectedObject}: {settings.objects[selectedCompareIndex]?.label}
              </p>
            )}
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                disabled={selectedCompareIndex === null}
                onClick={() => {
                  playPopSound();
                  setMeasurementsShown(true);
                  const longestIndex = settings.objects.reduce(
                    (best, item, index, list) => item.lengthCm > list[best].lengthCm ? index : best,
                    0,
                  );
                  setCompareFeedback(selectedCompareIndex === longestIndex);
                }}
                className="min-h-11 rounded-xl bg-sky-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-sky-700 disabled:opacity-40"
              >
                {common.showMeasurements}
              </button>
            </div>
            {compareFeedback !== null && (
              <p className={`mt-3 text-center text-sm font-bold ${compareFeedback ? "text-emerald-700 dark:text-emerald-200" : "text-rose-700 dark:text-rose-200"}`} role="status">
                {compareFeedback ? common.compareCorrect : common.compareIncorrect}
              </p>
            )}
          </>
        )}
        {settings.kind === "nonstandard-weight" && (
          <>
            <MeasurementIllustration
              model={{ kind: "nonstandard-weight", objectLabel: settings.objectLabel, unitLabel: settings.unitLabel, unitCount }}
              common={common}
              label={settings.title}
              animated
            />
            <p className={`mt-3 text-center text-sm font-bold ${secondaryText}`} aria-live="polite">
              {common.balanceCount}: {unitCount} {settings.unitLabel}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              <button type="button" disabled={unitCount <= 1} onClick={() => { playPopSound(); setUnitCount((value) => Math.max(1, value - 1)); }} className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold disabled:opacity-40 ${buttonClass}`}>{common.adjustUnitsDown}</button>
              <button type="button" disabled={unitCount >= 10} onClick={() => { playPopSound(); setUnitCount((value) => Math.min(10, value + 1)); }} className="min-h-11 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-amber-600 disabled:opacity-40">{common.adjustUnitsUp}</button>
            </div>
          </>
        )}
        {settings.kind === "standard-weight" && (
          <>
            <MeasurementIllustration
              model={{ kind: "standard-weight", grams, objectLabel: settings.objectLabel }}
              common={common}
              label={settings.title}
              inKilograms={inKilograms}
            />
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              <button type="button" disabled={grams <= 0} onClick={() => { playPopSound(); setGrams((value) => Math.max(0, value - 250)); }} className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold disabled:opacity-40 ${buttonClass}`}>{common.scaleDown}</button>
              <button type="button" disabled={grams >= 5000} onClick={() => { playPopSound(); setGrams((value) => Math.min(5000, value + 250)); }} className="min-h-11 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-40">{common.scaleUp}</button>
              <button type="button" aria-pressed={inKilograms} onClick={() => { playPopSound(); setInKilograms((value) => !value); }} className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold ${buttonClass}`}>
                {inKilograms ? common.switchToGrams : common.switchToKilograms}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

const MeasurementPage = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_GRADE_2_MEASUREMENT_TRANSLATIONS, language);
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
        @keyframes measurementBob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-6px) rotate(2deg); }
        }
        @keyframes measurementPop {
          0% { opacity: 0; transform: translateY(7px) scale(.8); }
          75% { opacity: 1; transform: translateY(-2px) scale(1.08); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .measurement-object-pop { transform-box: fill-box; transform-origin: center; animation: measurementPop .5s ease-out both; }
        .measurement-unit-pop { transform-box: fill-box; transform-origin: center; animation: measurementPop .4s ease-out both; }
        .measurement-bar { animation: measurementPop .5s cubic-bezier(.2,.75,.3,1) both; transition: width .45s ease; }
        .piko-measure-buddy { transform-box: fill-box; transform-origin: center; animation: measurementBob 1.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .measurement-object-pop, .measurement-unit-pop, .measurement-bar, .piko-measure-buddy { animation: none !important; }
          .measurement-bar { transition: none; }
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
            <MeasurementIllustration model={lesson.examples[0].model} common={content.common} label={lesson.visualLabel} animated />
          </div>
        </section>

        <InteractivePlayground key={lessonId} settings={lesson.playground} common={content.common} isDark={isDark} />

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

        <section className="mb-8" aria-labelledby="measurement-examples-title">
          <h2 id="measurement-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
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
                <MeasurementIllustration model={example.model} common={content.common} label={`${example.title}: ${lesson.visualLabel}`} />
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

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="measurement-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="measurement-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div key={roundIndex}>
              <MeasurementIllustration model={challenge.model} common={content.common} label={lesson.visualLabel} animated />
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
                    aria-label={`${content.common.activityPrompt} ${choice.replace(/\$/g, "")}`}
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

export default MeasurementPage;
