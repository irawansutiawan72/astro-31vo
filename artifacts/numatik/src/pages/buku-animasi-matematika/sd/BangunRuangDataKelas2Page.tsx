import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BarChart3, BookOpen, CheckCircle2, Minus, Plus, RotateCcw, RotateCw, Sparkles } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import {
  SD_GRADE_2_SOLID_DATA_TRANSLATIONS,
  type Grade2SolidDataLessonId,
  type SolidShapeKey,
} from "@/data/sdBangunRuangDataKelas2";

type Props = { lessonId: Grade2SolidDataLessonId };
type Feedback = "correct" | "incorrect" | null;
type Lesson = (typeof SD_GRADE_2_SOLID_DATA_TRANSLATIONS)["id"]["lessons"][Grade2SolidDataLessonId];
type Example = Lesson["examples"][number];
type Model = Example["model"];
type CommonText = (typeof SD_GRADE_2_SOLID_DATA_TRANSLATIONS)["id"]["common"];
type PlaygroundSettings = Lesson["playground"];

const SOLID_KEYS: SolidShapeKey[] = ["cube", "cuboid", "cylinder", "sphere", "cone"];
const SOLID_FACTS: Record<SolidShapeKey, {
  flatFaces: number;
  curvedSurfaces: number;
  straightEdges: number;
  curvedEdges: number;
  corners: number;
  roll: boolean;
  slide: boolean;
}> = {
  cube: { flatFaces: 6, curvedSurfaces: 0, straightEdges: 12, curvedEdges: 0, corners: 8, roll: false, slide: true },
  cuboid: { flatFaces: 6, curvedSurfaces: 0, straightEdges: 12, curvedEdges: 0, corners: 8, roll: false, slide: true },
  cylinder: { flatFaces: 2, curvedSurfaces: 1, straightEdges: 0, curvedEdges: 2, corners: 0, roll: true, slide: true },
  sphere: { flatFaces: 0, curvedSurfaces: 1, straightEdges: 0, curvedEdges: 0, corners: 0, roll: true, slide: false },
  cone: { flatFaces: 1, curvedSurfaces: 1, straightEdges: 0, curvedEdges: 1, corners: 1, roll: true, slide: true },
};

const SHAPE_COLORS: Record<SolidShapeKey, { main: string; light: string; stroke: string }> = {
  cube: { main: "#8b5cf6", light: "#ddd6fe", stroke: "#5b21b6" },
  cuboid: { main: "#3b82f6", light: "#bfdbfe", stroke: "#1d4ed8" },
  cylinder: { main: "#14b8a6", light: "#99f6e4", stroke: "#0f766e" },
  sphere: { main: "#ec4899", light: "#fbcfe8", stroke: "#be185d" },
  cone: { main: "#f97316", light: "#fed7aa", stroke: "#c2410c" },
};

const LESSON_ROUTES: Record<Grade2SolidDataLessonId, string> = {
  "k2-solid-shapes": "/buku-animasi-matematika/sd/kelas-2-mengenal-bangun-ruang",
  "k2-solid-features": "/buku-animasi-matematika/sd/kelas-2-ciri-bangun-ruang",
  "k2-collect-display-data": "/buku-animasi-matematika/sd/kelas-2-mengumpulkan-menyajikan-data",
  "k2-read-data": "/buku-animasi-matematika/sd/kelas-2-membaca-data-latihan",
};

const LESSON_ORDER: Grade2SolidDataLessonId[] = [
  "k2-solid-shapes",
  "k2-solid-features",
  "k2-collect-display-data",
  "k2-read-data",
];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const SolidArtwork = ({
  shape,
  label,
  animated = false,
  turned = false,
}: {
  shape: SolidShapeKey;
  label: string;
  animated?: boolean;
  turned?: boolean;
}) => {
  const colors = SHAPE_COLORS[shape];
  const animationClass = animated ? shape === "sphere" || shape === "cylinder" ? "solid-spin" : "solid-float" : "";

  return (
    <figure className="mx-auto w-full max-w-[280px]">
      <svg viewBox="0 0 240 210" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <circle cx="120" cy="104" r="82" fill={colors.light} fillOpacity=".28" className={animated ? "solid-aura" : undefined} />
        <ellipse cx="120" cy="174" rx="65" ry="12" fill="#0f172a" fillOpacity=".1" />
        <g transform={turned ? "rotate(30 120 105)" : undefined}>
          <g className={animationClass} stroke={colors.stroke} strokeWidth="4" strokeLinejoin="round">
            {shape === "cube" && (
              <>
                <polygon points="120,34 178,65 120,96 62,65" fill={colors.light} />
                <polygon points="62,65 120,96 120,166 62,135" fill={colors.main} />
                <polygon points="120,96 178,65 178,135 120,166" fill={colors.main} fillOpacity=".82" />
              </>
            )}
            {shape === "cuboid" && (
              <>
                <polygon points="120,42 194,70 120,101 46,70" fill={colors.light} />
                <polygon points="46,70 120,101 120,157 46,126" fill={colors.main} />
                <polygon points="120,101 194,70 194,126 120,157" fill={colors.main} fillOpacity=".82" />
              </>
            )}
            {shape === "cylinder" && (
              <>
                <path d="M66 65v75c0 18 108 18 108 0V65" fill={colors.main} />
                <ellipse cx="120" cy="65" rx="54" ry="20" fill={colors.light} />
                <path d="M66 140c0 18 108 18 108 0" fill="none" />
              </>
            )}
            {shape === "sphere" && (
              <>
                <circle cx="120" cy="105" r="57" fill={colors.main} />
                <ellipse cx="102" cy="82" rx="17" ry="10" fill="white" fillOpacity=".55" stroke="none" transform="rotate(-32 102 82)" />
                <path d="M78 109c19 22 65 26 84 0" fill="none" stroke="white" strokeOpacity=".56" strokeWidth="5" />
              </>
            )}
            {shape === "cone" && (
              <>
                <path d="M120 34 62 148c0 19 116 19 116 0L120 34Z" fill={colors.main} />
                <ellipse cx="120" cy="148" rx="58" ry="19" fill={colors.light} />
              </>
            )}
            <g aria-hidden="true" fill="#172554" stroke="none">
              <circle cx="108" cy="108" r="4" />
              <circle cx="132" cy="108" r="4" />
              <path d="M108 121q12 12 24 0" fill="none" stroke="#172554" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </g>
        <path d="m43 52 4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z" fill="#facc15" className={animated ? "solid-sparkle" : undefined} />
        <path d="m194 42 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fb7185" className={animated ? "solid-sparkle-delay" : undefined} />
      </svg>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
};

const ChartVisual = ({
  title,
  labels,
  values,
  symbol,
  keyDescription,
  common,
  isDark,
}: {
  title: string;
  labels: string[];
  values: number[];
  symbol: string;
  keyDescription?: string;
  common: CommonText;
  isDark: boolean;
}) => (
  <div className={`mx-auto w-full max-w-2xl rounded-2xl border p-3 sm:p-5 ${isDark ? "border-white/10 bg-slate-950/60" : "border-violet-100 bg-white/90"}`}>
    <h3 className={`mb-3 text-center font-extrabold ${isDark ? "text-violet-200" : "text-violet-900"}`}>{title}</h3>
    <div className="grid gap-4 md:grid-cols-2">
      <div className="overflow-x-auto rounded-xl border border-sky-100 bg-white text-slate-800">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-sky-100 text-sky-950">
            <tr>
              <th scope="col" className="px-3 py-2 text-left">{common.categoryLabel}</th>
              <th scope="col" className="px-3 py-2 text-right">{common.countLabel}</th>
            </tr>
          </thead>
          <tbody>
            {labels.map((label, index) => (
              <tr key={`${label}-${index}`} className="border-t border-sky-100">
                <th scope="row" className="px-3 py-2 text-left font-semibold">{label}</th>
                <td className="px-3 py-2 text-right font-extrabold">{values[index] ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="rounded-xl border border-amber-100 bg-amber-50/80 p-3 text-slate-800">
        <p className="mb-2 text-center text-xs font-extrabold uppercase tracking-wide text-amber-900">{common.pictogramLabel}</p>
        <p className="mb-3 text-center text-xs text-slate-600">{keyDescription ?? common.eachSymbol}</p>
        <div className="space-y-2">
          {labels.map((label, index) => {
            const count = values[index] ?? 0;
            const visibleCount = Math.min(count, 20);
            return (
              <div key={`${label}-picture-${index}`} className="grid grid-cols-[minmax(5rem,1fr)_2fr_auto] items-center gap-2 text-sm">
                <span className="truncate font-semibold" title={label}>{label}</span>
                <span className="flex min-h-7 flex-wrap items-center gap-0.5" aria-label={`${label}: ${count}`}>
                  {Array.from({ length: visibleCount }, (_, iconIndex) => (
                    <span key={`${index}-symbol-${iconIndex}`} className="data-symbol-pop" aria-hidden="true">{symbol}</span>
                  ))}
                  {count > visibleCount && <span className="text-xs font-bold">+{count - visibleCount}</span>}
                </span>
                <span className="font-extrabold">{count}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </div>
);

const ShapeFacts = ({ shape, common, isDark }: { shape: SolidShapeKey; common: CommonText; isDark: boolean }) => {
  const facts = SOLID_FACTS[shape];
  const labelClass = isDark ? "text-white/70" : "text-slate-600";
  const factClass = isDark ? "border-white/10 bg-white/5 text-white" : "border-sky-100 bg-white text-slate-800";
  const rows = [
    { label: common.flatFaces, count: facts.flatFaces },
    { label: common.curvedSurfaces, count: facts.curvedSurfaces },
    { label: common.straightEdges, count: facts.straightEdges },
    { label: common.curvedEdges, count: facts.curvedEdges },
    { label: common.corners, count: facts.corners },
  ];
  return (
    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
      {rows.map(({ label, count }) => (
        <div key={label} className={`rounded-xl border p-2 text-center text-xs ${factClass}`}>
          <p className={labelClass}>{label}</p>
          <p className="mt-1 text-lg font-extrabold">{count}</p>
        </div>
      ))}
      <div className={`col-span-2 flex flex-wrap items-center justify-center gap-2 rounded-xl border p-2 text-xs font-bold sm:col-span-1 ${factClass}`}>
        {facts.roll && <span className="rounded-full bg-amber-100 px-2 py-1 text-amber-900">{common.canRoll}</span>}
        {facts.slide && <span className="rounded-full bg-cyan-100 px-2 py-1 text-cyan-900">{common.canSlide}</span>}
      </div>
    </div>
  );
};

const SolidGallery = ({
  selectedShape,
  setSelectedShape,
  common,
  isDark,
  showFacts,
  turned,
}: {
  selectedShape: SolidShapeKey;
  setSelectedShape: (shape: SolidShapeKey) => void;
  common: CommonText;
  isDark: boolean;
  showFacts: boolean;
  turned: boolean;
}) => (
  <div className="mx-auto max-w-4xl">
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {SOLID_KEYS.map((shape) => (
        <button
          key={shape}
          type="button"
          aria-pressed={selectedShape === shape}
          onClick={() => {
            playPopSound();
            setSelectedShape(shape);
          }}
          className={`rounded-2xl border-2 p-2 transition hover:-translate-y-1 ${
            selectedShape === shape
              ? "border-amber-400 bg-amber-100/70 shadow-md dark:bg-amber-400/10"
              : isDark
                ? "border-white/10 bg-white/5 hover:border-cyan-300/50"
                : "border-sky-100 bg-white/80 hover:border-sky-300"
          }`}
        >
          <SolidArtwork shape={shape} label={common.shapeNames[shape]} animated turned={turned && selectedShape === shape} />
          <span className={`block text-center text-sm font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{common.shapeNames[shape]}</span>
        </button>
      ))}
    </div>
    {showFacts && (
      <div className={`mx-auto mt-4 max-w-xl rounded-2xl border p-3 ${isDark ? "border-white/10 bg-white/5" : "border-sky-100 bg-sky-50"}`}>
        <div className="flex items-center justify-center gap-2">
          <div className="w-24 shrink-0">
            <SolidArtwork shape={selectedShape} label={common.shapeNames[selectedShape]} animated turned={turned} />
          </div>
          <div className="min-w-0">
            <h3 className={`text-center text-lg font-extrabold ${isDark ? "text-cyan-100" : "text-cyan-900"}`}>{common.shapeNames[selectedShape]}</h3>
          </div>
        </div>
        <ShapeFacts shape={selectedShape} common={common} isDark={isDark} />
      </div>
    )}
  </div>
);

const ModelVisual = ({ model, common, isDark }: { model: Model; common: CommonText; isDark: boolean }) =>
  model.kind === "solid"
    ? <SolidArtwork shape={model.shape} label={common.shapeNames[model.shape]} animated />
    : <ChartVisual title={model.title} labels={model.labels} values={model.values} symbol={model.symbol} keyDescription={model.keyDescription} common={common} isDark={isDark} />;

const InteractivePlayground = ({
  settings,
  common,
  isDark,
  showFacts,
}: {
  settings: PlaygroundSettings;
  common: CommonText;
  isDark: boolean;
  showFacts: boolean;
}) => {
  const [selectedShape, setSelectedShape] = useState<SolidShapeKey>("cube");
  const [turned, setTurned] = useState(false);
  const [votes, setVotes] = useState<number[]>(common.items.map(() => 0));
  const [chartValues, setChartValues] = useState(settings.kind === "chart" ? settings.values : []);
  const surface = isDark ? "border-white/10 bg-white/5" : "border-violet-100 bg-white/90";
  const buttonClass = isDark
    ? "border-white/15 bg-slate-900 text-white hover:bg-slate-800"
    : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50";

  const updateCount = (index: number, amount: number) => {
    playPopSound();
    setChartValues((previous) => previous.map((value, valueIndex) => (
      valueIndex === index ? Math.max(0, value + amount) : value
    )));
  };
  const updateVote = (index: number, amount: number) => {
    playPopSound();
    setVotes((previous) => previous.map((value, valueIndex) => (
      valueIndex === index ? Math.max(0, value + amount) : value
    )));
  };

  return (
    <section className={`mb-7 overflow-hidden rounded-3xl border p-5 shadow-lg md:p-7 ${isDark ? "border-amber-300/20 bg-slate-950/75 text-white" : "border-amber-200 bg-gradient-to-br from-amber-50 via-white to-cyan-50 text-slate-800"}`}>
      <div className="mx-auto flex max-w-3xl items-center justify-center gap-3">
        <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${isDark ? "bg-amber-400/15 text-amber-200" : "bg-amber-100 text-amber-700"}`}>
          {settings.kind === "solid" ? <Sparkles className="h-8 w-8" aria-hidden="true" /> : <BarChart3 className="h-8 w-8" aria-hidden="true" />}
        </div>
        <div>
          <h2 className={`text-xl font-extrabold ${isDark ? "text-amber-200" : "text-amber-900"}`}>{settings.title}</h2>
          <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-white/70" : "text-slate-600"}`}>{settings.description}</p>
        </div>
      </div>
      <div className={`mx-auto mt-5 max-w-4xl rounded-3xl border p-3 sm:p-5 ${surface}`}>
        {settings.kind === "solid" && (
          <>
            <SolidGallery
              selectedShape={selectedShape}
              setSelectedShape={setSelectedShape}
              common={common}
              isDark={isDark}
              showFacts={showFacts}
              turned={turned}
            />
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                aria-pressed={turned}
                onClick={() => {
                  playPopSound();
                  setTurned((value) => !value);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-violet-700"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                {turned ? common.reset : common.rotateLabel}
              </button>
            </div>
          </>
        )}
        {settings.kind === "collect" && (
          <>
            <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {common.items.map((item, index) => (
                <div key={item.label} className={`rounded-2xl border p-2 text-center ${isDark ? "border-white/10 bg-white/5" : "border-rose-100 bg-white"}`}>
                  <span className="block text-3xl" aria-hidden="true">{item.emoji}</span>
                  <span className={`block truncate text-sm font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{item.label}</span>
                  <span className={`block text-xs ${isDark ? "text-white/60" : "text-slate-500"}`} aria-live="polite">{common.voteCount}: {votes[index]}</span>
                  <div className="mt-2 flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateVote(index, 1)}
                      aria-label={`${common.addVote}: ${item.label}`}
                      className="inline-flex min-h-10 items-center gap-1 rounded-lg bg-emerald-600 px-2 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />{common.addVote}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateVote(index, -1)}
                      aria-label={`${common.removeVote}: ${item.label}`}
                      disabled={votes[index] === 0}
                      className={`inline-flex min-h-10 items-center justify-center rounded-lg border px-2 text-xs font-bold disabled:opacity-40 ${buttonClass}`}
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" /><span className="sr-only">{common.removeVote}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <ChartVisual
              title={settings.title}
              labels={common.items.map((item) => item.label)}
              values={votes}
              symbol="⭐"
              common={common}
              isDark={isDark}
            />
            <p className={`mt-3 text-center text-sm font-bold ${isDark ? "text-emerald-200" : "text-emerald-800"}`} aria-live="polite">
              {common.voteCount}: {votes.reduce((total, value) => total + value, 0)}
            </p>
            <div className="mt-3 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  playPopSound();
                  setVotes(common.items.map(() => 0));
                }}
                className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold ${buttonClass}`}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />{common.reset}
              </button>
            </div>
          </>
        )}
        {settings.kind === "chart" && (
          <>
            <ChartVisual
              title={settings.title}
              labels={settings.labels}
              values={chartValues}
              symbol={settings.symbol}
              common={common}
              isDark={isDark}
            />
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {settings.labels.map((label, index) => (
                <div key={`${label}-${index}`} className={`flex items-center justify-between gap-2 rounded-xl border p-2 ${isDark ? "border-white/10 bg-white/5" : "border-sky-100 bg-white"}`}>
                  <span className={`truncate text-sm font-bold ${isDark ? "text-white" : "text-slate-700"}`}>{label}</span>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => updateCount(index, -1)}
                      aria-label={`${common.chartDecrease}: ${label}`}
                      disabled={chartValues[index] === 0}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border disabled:opacity-40 ${buttonClass}`}
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateCount(index, 1)}
                      aria-label={`${common.chartIncrease}: ${label}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-600 text-white hover:bg-violet-700"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

const BangunRuangDataKelas2Page = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_GRADE_2_SOLID_DATA_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [completedRounds, setCompletedRounds] = useState(0);
  const challenge = lesson.examples[roundIndex % lesson.examples.length];
  const currentIndex = LESSON_ORDER.indexOf(lessonId);
  const nextLessonId = LESSON_ORDER[(currentIndex + 1) % LESSON_ORDER.length];
  const previousLessonId = LESSON_ORDER[(currentIndex - 1 + LESSON_ORDER.length) % LESSON_ORDER.length];

  const outerBg = isDark
    ? "gradient-space"
    : theme === "pastel"
      ? "bg-gradient-to-br from-purple-50 via-white to-pink-50"
      : theme === "forest"
        ? "bg-gradient-to-br from-green-50 via-white to-emerald-50"
        : theme === "sunset"
          ? "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"
          : "bg-gradient-to-br from-blue-50 via-white to-sky-50";
  const card = isDark ? "border-white/10 bg-slate-950/75 text-white" : "border-sky-200 bg-white/90 text-slate-800";
  const muted = isDark ? "text-white/65" : "text-slate-600";

  const chooseAnswer = (answer: string) => {
    if (feedback === "correct") return;
    playPopSound();
    setSelectedAnswer(answer);
    const isCorrect = answer === challenge.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCompletedRounds((previous) => previous + 1);
  };
  const retryChallenge = () => {
    setSelectedAnswer(null);
    setFeedback(null);
  };
  const nextChallenge = () => {
    playPopSound();
    setRoundIndex((previous) => (previous + 1) % lesson.examples.length);
    setSelectedAnswer(null);
    setFeedback(null);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" nextPath={LESSON_ROUTES[nextLessonId]} />
      <style>{`
        @keyframes solidFloat {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-7px) rotate(1deg); }
        }
        @keyframes solidSpin {
          0%, 100% { transform: rotate(-4deg) scale(1); }
          50% { transform: rotate(4deg) scale(1.035); }
        }
        @keyframes solidAura {
          0%, 100% { opacity: .35; transform: scale(.94); }
          50% { opacity: .8; transform: scale(1.04); }
        }
        @keyframes solidSparkle {
          0%, 100% { opacity: .5; transform: scale(.8); }
          50% { opacity: 1; transform: scale(1.18); }
        }
        @keyframes dataSymbolPop {
          0% { transform: scale(.7); }
          70% { transform: scale(1.18); }
          100% { transform: scale(1); }
        }
        .solid-float { transform-box: fill-box; transform-origin: center; animation: solidFloat 2.4s ease-in-out infinite; }
        .solid-spin { transform-box: fill-box; transform-origin: center; animation: solidSpin 2.8s ease-in-out infinite; }
        .solid-aura { transform-box: fill-box; transform-origin: center; animation: solidAura 2s ease-in-out infinite; }
        .solid-sparkle { transform-box: fill-box; transform-origin: center; animation: solidSparkle 1.4s ease-in-out infinite; }
        .solid-sparkle-delay { transform-box: fill-box; transform-origin: center; animation: solidSparkle 1.4s ease-in-out .7s infinite; }
        .data-symbol-pop { display: inline-block; animation: dataSymbolPop .3s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .solid-float, .solid-spin, .solid-aura, .solid-sparkle, .solid-sparkle-delay, .data-symbol-pop { animation: none !important; }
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
            {lessonId === "k2-solid-shapes" || lessonId === "k2-solid-features" ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {SOLID_KEYS.map((shape) => (
                  <div key={shape} className={`rounded-2xl p-2 text-center ${isDark ? "bg-white/5" : "bg-sky-50"}`}>
                    <SolidArtwork shape={shape} label={content.common.shapeNames[shape]} animated />
                    <span className={`text-sm font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.shapeNames[shape]}</span>
                  </div>
                ))}
              </div>
            ) : (
              <ModelVisual model={lesson.examples[0].model} common={content.common} isDark={isDark} />
            )}
          </div>
        </section>

        <InteractivePlayground
          key={lessonId}
          settings={lesson.playground}
          common={content.common}
          isDark={isDark}
          showFacts={lessonId === "k2-solid-features"}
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

        <section className="mb-8" aria-labelledby="solid-data-examples-title">
          <h2 id="solid-data-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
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
                <ModelVisual model={example.model} common={content.common} isDark={isDark} />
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

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="solid-data-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="solid-data-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div key={roundIndex}>
              <ModelVisual model={challenge.model} common={content.common} isDark={isDark} />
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
                    aria-label={`${lesson.activityPrompt} ${choice}`}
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
                <button type="button" onClick={nextChallenge} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700">
                  {content.common.nextChallenge}<ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>

        <nav className="flex flex-wrap justify-between gap-3" aria-label={lesson.title}>
          <button
            type="button"
            onClick={() => navigate(LESSON_ROUTES[previousLessonId])}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold ${isDark ? "border-white/15 bg-white/5 text-white hover:bg-white/10" : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"}`}
          >
            <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />{content.lessons[previousLessonId].title}
          </button>
          <button
            type="button"
            onClick={() => navigate(LESSON_ROUTES[nextLessonId])}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-cyan-800"
          >
            {content.lessons[nextLessonId].title}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </main>
  );
};

export default BangunRuangDataKelas2Page;
