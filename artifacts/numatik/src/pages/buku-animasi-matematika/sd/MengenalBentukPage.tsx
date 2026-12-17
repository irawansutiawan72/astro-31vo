import { useId, useState } from "react";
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
import { SD_SHAPES_TRANSLATIONS, type ShapeKey, type ShapeLessonId } from "@/data/sdMengenalBentuk";

type Props = { lessonId: ShapeLessonId };
type Feedback = "correct" | "incorrect" | null;

const PALETTE: Record<ShapeKey, { fill: string; accent: string; stroke: string }> = {
  circle: { fill: "#fda4af", accent: "#fb7185", stroke: "#be123c" },
  triangle: { fill: "#fde68a", accent: "#fbbf24", stroke: "#b45309" },
  square: { fill: "#86efac", accent: "#4ade80", stroke: "#15803d" },
  rectangle: { fill: "#7dd3fc", accent: "#38bdf8", stroke: "#0369a1" },
  quadrilateral: { fill: "#c4b5fd", accent: "#a78bfa", stroke: "#6d28d9" },
  cube: { fill: "#c4b5fd", accent: "#a78bfa", stroke: "#6d28d9" },
  cuboid: { fill: "#93c5fd", accent: "#60a5fa", stroke: "#1d4ed8" },
  sphere: { fill: "#f9a8d4", accent: "#f472b6", stroke: "#be185d" },
  cylinder: { fill: "#99f6e4", accent: "#2dd4bf", stroke: "#0f766e" },
  cone: { fill: "#fdba74", accent: "#fb923c", stroke: "#c2410c" },
};

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const ShapeArtwork = ({
  shape,
  label,
  animated = false,
  showFeatures = false,
}: {
  shape: ShapeKey;
  label: string;
  animated?: boolean;
  showFeatures?: boolean;
}) => {
  const gradientId = `shape-fill-${useId().replace(/:/g, "")}`;
  const colors = PALETTE[shape];
  const flat = shape === "circle" || shape === "triangle" || shape === "square" || shape === "rectangle" || shape === "quadrilateral";

  return (
    <figure className="mx-auto w-full max-w-[360px]">
      <svg viewBox="0 0 320 210" role="img" aria-label={label} className="mx-auto w-full">
        <title>{label}</title>
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={colors.fill} />
            <stop offset="100%" stopColor={colors.accent} />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="314" height="204" rx="26" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="3" />
        <circle className={animated ? "shape-aura" : undefined} cx="160" cy="104" r="68" fill={colors.fill} fillOpacity=".13" />
        <ellipse className={animated ? "shape-orbit" : undefined} cx="160" cy="105" rx="102" ry="48" fill="none" stroke={colors.accent} strokeOpacity=".35" strokeWidth="2" strokeDasharray="5 8" />
        <g className={animated ? shape === "cube" || shape === "cuboid" || shape === "cylinder" || shape === "cone" ? "shape-turn" : "shape-float" : undefined}>
          {shape === "circle" && (
            <circle cx="160" cy="101" r="49" fill={`url(#${gradientId})`} stroke={colors.stroke} strokeWidth="4" />
          )}
          {shape === "triangle" && (
            <polygon points="160,45 217,151 103,151" fill={`url(#${gradientId})`} stroke={colors.stroke} strokeWidth="4" strokeLinejoin="round" />
          )}
          {shape === "square" && (
            <rect x="111" y="52" width="98" height="98" rx="8" fill={`url(#${gradientId})`} stroke={colors.stroke} strokeWidth="4" />
          )}
          {shape === "rectangle" && (
            <rect x="98" y="65" width="124" height="77" rx="8" fill={`url(#${gradientId})`} stroke={colors.stroke} strokeWidth="4" />
          )}
          {shape === "quadrilateral" && (
            <polygon points="119,58 220,58 201,148 100,148" fill={`url(#${gradientId})`} stroke={colors.stroke} strokeWidth="4" strokeLinejoin="round" />
          )}
          {shape === "cube" && (
            <g stroke={colors.stroke} strokeWidth="3" strokeLinejoin="round">
              <polygon points="160,43 211,70 160,98 109,70" fill="#ddd6fe" />
              <polygon points="109,70 160,98 160,158 109,130" fill="#a78bfa" />
              <polygon points="160,98 211,70 211,130 160,158" fill="#8b5cf6" />
            </g>
          )}
          {shape === "cuboid" && (
            <g stroke={colors.stroke} strokeWidth="3" strokeLinejoin="round">
              <polygon points="160,47 229,76 160,105 91,76" fill="#bfdbfe" />
              <polygon points="91,76 160,105 160,153 91,124" fill="#60a5fa" />
              <polygon points="160,105 229,76 229,124 160,153" fill="#3b82f6" />
            </g>
          )}
          {shape === "sphere" && (
            <g>
              <circle cx="160" cy="103" r="51" fill={`url(#${gradientId})`} stroke={colors.stroke} strokeWidth="4" />
              <ellipse cx="145" cy="82" rx="15" ry="8" fill="#fff" fillOpacity=".55" transform="rotate(-32 145 82)" />
              <path d="M119 108c19 20 62 25 83 0" fill="none" stroke="#fff" strokeOpacity=".52" strokeWidth="4" strokeLinecap="round" />
            </g>
          )}
          {shape === "cylinder" && (
            <g stroke={colors.stroke} strokeWidth="4">
              <path d="M111 73v61c0 16 98 16 98 0V73" fill={colors.fill} />
              <ellipse cx="160" cy="73" rx="49" ry="18" fill={colors.accent} />
              <path d="M111 134c0 16 98 16 98 0" fill="none" />
            </g>
          )}
          {shape === "cone" && (
            <g stroke={colors.stroke} strokeWidth="4" strokeLinejoin="round">
              <path d="M160 45 108 143c0 17 104 17 104 0L160 45Z" fill={`url(#${gradientId})`} />
              <ellipse cx="160" cy="143" rx="52" ry="17" fill={colors.accent} />
            </g>
          )}
        </g>
        {showFeatures && flat && (
          <g
            className={animated ? "shape-feature-pulse" : undefined}
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
            strokeDasharray="8 5"
            strokeLinejoin="round"
          >
            {shape === "triangle" && <path d="M160 45 217 151 103 151Z" />}
            {shape === "square" && <rect x="111" y="52" width="98" height="98" rx="8" />}
            {shape === "rectangle" && <rect x="98" y="65" width="124" height="77" rx="8" />}
            {shape === "quadrilateral" && <polygon points="119,58 220,58 201,148 100,148" />}
            {shape === "circle" && <circle cx="160" cy="101" r="49" />}
          </g>
        )}
        {showFeatures && flat && shape !== "circle" && (
          <g className={animated ? "shape-feature-pulse" : undefined} fill="#ffffff" stroke="#7c3aed" strokeWidth="3">
            {shape === "triangle" && <><circle cx="160" cy="45" r="6" /><circle cx="217" cy="151" r="6" /><circle cx="103" cy="151" r="6" /></>}
            {shape === "square" && <><circle cx="111" cy="52" r="6" /><circle cx="209" cy="52" r="6" /><circle cx="111" cy="150" r="6" /><circle cx="209" cy="150" r="6" /></>}
            {shape === "rectangle" && <><circle cx="98" cy="65" r="6" /><circle cx="222" cy="65" r="6" /><circle cx="98" cy="142" r="6" /><circle cx="222" cy="142" r="6" /></>}
            {shape === "quadrilateral" && <><circle cx="119" cy="58" r="6" /><circle cx="220" cy="58" r="6" /><circle cx="201" cy="148" r="6" /><circle cx="100" cy="148" r="6" /></>}
          </g>
        )}
        <g className={animated ? "shape-sparkles" : undefined} fill="#f59e0b">
          <path d="m67 53 4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
          <path d="m249 124 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
          <circle cx="235" cy="52" r="4" fill="#38bdf8" />
          <circle cx="83" cy="147" r="4" fill="#a78bfa" />
        </g>
      </svg>
    </figure>
  );
};

const ShapeGallery = ({
  shapes,
  selected,
  onSelect,
  labels,
}: {
  shapes: ShapeKey[];
  selected: ShapeKey;
  onSelect: (shape: ShapeKey) => void;
  labels: Record<ShapeKey, string>;
}) => (
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    {shapes.map((shape, index) => (
      <button
        key={shape}
        type="button"
        aria-pressed={selected === shape}
        onClick={() => onSelect(shape)}
        className={`shape-gallery-card rounded-2xl border p-3 text-center transition hover:-translate-y-1 hover:shadow-lg ${
          selected === shape
            ? "border-violet-500 bg-violet-100 shadow-md ring-2 ring-violet-300 dark:bg-violet-400/20 dark:ring-violet-300/40"
            : "border-sky-200 bg-white/80 dark:border-white/10 dark:bg-white/5"
        }`}
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <ShapeArtwork shape={shape} label={labels[shape]} animated />
        <span className="mt-1 block text-xs font-extrabold sm:text-sm">{labels[shape]}</span>
      </button>
    ))}
  </div>
);

type ShapePlaygroundText = {
  title: string;
  description: string;
  combineLabel: string;
  splitLabel: string;
  combinedStatus: string;
  splitStatus: string;
};

const ShapeWorkshop = ({
  copy,
  isDark,
}: {
  copy: ShapePlaygroundText;
  isDark: boolean;
}) => {
  const [isSplit, setIsSplit] = useState(false);

  const setPuzzleState = (split: boolean) => {
    if (split === isSplit) return;
    playPopSound();
    setIsSplit(split);
  };

  return (
    <section className={`mb-7 overflow-hidden rounded-3xl border p-5 shadow-lg md:p-7 ${isDark ? "border-amber-300/20 bg-slate-950/75 text-white" : "border-amber-200 bg-gradient-to-br from-amber-50 via-white to-cyan-50 text-slate-800"}`}>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className={`text-xl font-extrabold ${isDark ? "text-amber-200" : "text-amber-900"}`}>{copy.title}</h2>
        <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-white/70" : "text-slate-600"}`}>{copy.description}</p>
      </div>
      <svg viewBox="0 0 640 300" role="img" aria-label={isSplit ? copy.splitStatus : copy.combinedStatus} className="mx-auto mt-3 w-full max-w-2xl">
        <defs>
          <linearGradient id="shape-puzzle-left" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#fcd34d" />
            <stop offset="100%" stopColor="#fb923c" />
          </linearGradient>
          <linearGradient id="shape-puzzle-right" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="634" height="294" rx="30" fill={isDark ? "#0f172a" : "#ffffff"} stroke={isDark ? "#334155" : "#bae6fd"} strokeWidth="3" />
        <circle cx="278" cy="146" r="120" fill="#fef3c7" fillOpacity={isDark ? ".1" : ".55"} />
        <g className={isSplit ? "shape-puzzle-split" : "shape-puzzle-whole"}>
          <g className="shape-puzzle-piece shape-puzzle-first">
            <polygon points="180,46 380,46 380,246" fill="url(#shape-puzzle-left)" stroke="#b45309" strokeWidth="4" strokeLinejoin="round" />
            <circle cx="342" cy="88" r="5" fill="#422006" />
            <circle cx="366" cy="112" r="5" fill="#422006" />
            <path d="M344 121q11 13 22 0" fill="none" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
          </g>
          <g className="shape-puzzle-piece shape-puzzle-second">
            <polygon points="180,46 180,246 380,246" fill="url(#shape-puzzle-right)" stroke="#0369a1" strokeWidth="4" strokeLinejoin="round" />
            <circle cx="216" cy="174" r="5" fill="#0c4a6e" />
            <circle cx="240" cy="198" r="5" fill="#0c4a6e" />
            <path d="M218 207q11 13 22 0" fill="none" stroke="#075985" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
        <path className="shape-workshop-sparkle" d="m93 73 6 13 13 6-13 6-6 13-6-13-13-6 13-6z" fill="#facc15" />
        <path className="shape-workshop-sparkle" d="m451 202 4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#c084fc" />
        <g className="shape-workshop-buddy">
          <path d="m508 109-8-20 23 10m35 10 8-20-23 10" fill="#fdba74" stroke="#c2410c" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="535" cy="145" r="37" fill="#fb923c" stroke="#c2410c" strokeWidth="3" />
          <ellipse cx="535" cy="153" rx="24" ry="17" fill="#fff7ed" />
          <circle cx="523" cy="137" r="4" fill="#431407" />
          <circle cx="547" cy="137" r="4" fill="#431407" />
          <circle cx="510" cy="151" r="5" fill="#fb7185" />
          <circle cx="560" cy="151" r="5" fill="#fb7185" />
          <path d="M528 158q7 8 14 0" fill="none" stroke="#9a3412" strokeWidth="3" strokeLinecap="round" />
          <path d="M512 179v10m30-10v10" stroke="#9a3412" strokeWidth="5" strokeLinecap="round" />
          <text x="535" y="216" textAnchor="middle" fill={isDark ? "#fff" : "#7c2d12"} fontSize="13" fontWeight="900">Piko</text>
        </g>
      </svg>
      <p className={`mt-1 text-center text-sm font-bold ${isDark ? "text-cyan-100" : "text-cyan-900"}`} aria-live="polite">
        {isSplit ? copy.splitStatus : copy.combinedStatus}
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          aria-pressed={!isSplit}
          onClick={() => setPuzzleState(false)}
          className={`min-h-11 rounded-xl border-2 px-4 py-2 text-sm font-extrabold transition active:scale-95 ${!isSplit ? "border-emerald-500 bg-emerald-100 text-emerald-900 ring-2 ring-emerald-300" : "border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50"}`}
        >
          {copy.combineLabel}
        </button>
        <button
          type="button"
          aria-pressed={isSplit}
          onClick={() => setPuzzleState(true)}
          className={`min-h-11 rounded-xl border-2 px-4 py-2 text-sm font-extrabold transition active:scale-95 ${isSplit ? "border-violet-500 bg-violet-100 text-violet-900 ring-2 ring-violet-300" : "border-violet-300 bg-white text-violet-800 hover:bg-violet-50"}`}
        >
          {copy.splitLabel}
        </button>
      </div>
    </section>
  );
};

const MengenalBentukPage = ({ lessonId }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_SHAPES_TRANSLATIONS, language);
  const lesson = content.lessons[lessonId];
  const isGrade2Lesson = lessonId.startsWith("k2-");
  const isFeatureLesson = lessonId === "plane-features" || lessonId === "k2-plane-features";
  const [selectedShape, setSelectedShape] = useState<ShapeKey>(lesson.examples[0].shape);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<ShapeKey | null>(null);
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
  const selectedFact = content.common.facts[selectedShape];

  const chooseShape = (shape: ShapeKey) => {
    if (feedback === "correct") return;
    playPopSound();
    setSelectedAnswer(shape);
    const isCorrect = shape === challenge.shape;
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
  const chooseGuideShape = (shape: ShapeKey) => {
    playPopSound();
    setSelectedShape(shape);
  };

  return (
    <main className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <style>{`
        @keyframes shapeFloat {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-9px) rotate(2deg); }
        }
        @keyframes shapeTurn {
          0%, 100% { transform: translateY(0) rotate(-3deg) scale(1); }
          50% { transform: translateY(-7px) rotate(3deg) scale(1.04); }
        }
        @keyframes shapeOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes shapeAura {
          0%, 100% { transform: scale(.88); opacity: .35; }
          50% { transform: scale(1.12); opacity: .8; }
        }
        @keyframes shapeSparkle {
          0%, 100% { opacity: .35; transform: scale(.7) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(22deg); }
        }
        @keyframes featurePulse {
          0%, 100% { opacity: .45; transform: scale(.8); }
          50% { opacity: 1; transform: scale(1.18); }
        }
        @keyframes galleryEntrance {
          from { opacity: 0; transform: translateY(14px) scale(.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes workshopBuddy {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-7px) rotate(2deg); }
        }
        @keyframes workshopSparkle {
          0%, 100% { opacity: .35; transform: scale(.7) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(25deg); }
        }
        .shape-float { transform-box: fill-box; transform-origin: center; animation: shapeFloat 2.5s ease-in-out infinite; }
        .shape-turn { transform-box: fill-box; transform-origin: center; animation: shapeTurn 2.8s ease-in-out infinite; }
        .shape-orbit { transform-box: fill-box; transform-origin: center; animation: shapeOrbit 13s linear infinite; }
        .shape-aura { transform-box: fill-box; transform-origin: center; animation: shapeAura 2.2s ease-in-out infinite; }
        .shape-sparkles path, .shape-sparkles circle { transform-box: fill-box; transform-origin: center; animation: shapeSparkle 1.8s ease-in-out infinite; }
        .shape-sparkles path:nth-child(2) { animation-delay: .35s; }
        .shape-sparkles circle:nth-child(3) { animation-delay: .7s; }
        .shape-sparkles circle:nth-child(4) { animation-delay: 1s; }
        .shape-feature-pulse circle { transform-box: fill-box; transform-origin: center; animation: featurePulse 1s ease-in-out infinite; }
        .shape-feature-pulse circle:nth-child(2) { animation-delay: .18s; }
        .shape-feature-pulse circle:nth-child(3) { animation-delay: .36s; }
        .shape-feature-pulse circle:nth-child(4) { animation-delay: .54s; }
        .shape-gallery-card { animation: galleryEntrance .55s cubic-bezier(.2,.75,.3,1) both; }
        .shape-puzzle-piece { transform-box: fill-box; transform-origin: center; transition: transform .75s cubic-bezier(.2,.75,.3,1); }
        .shape-puzzle-split .shape-puzzle-first { transform: translate(37px, -15px) rotate(5deg); }
        .shape-puzzle-split .shape-puzzle-second { transform: translate(-37px, 15px) rotate(-5deg); }
        .shape-workshop-buddy { transform-box: fill-box; transform-origin: center; animation: workshopBuddy 1.8s ease-in-out infinite; }
        .shape-workshop-sparkle { transform-box: fill-box; transform-origin: center; animation: workshopSparkle 1.2s ease-in-out infinite; }
        .shape-workshop-sparkle:nth-of-type(2) { animation-delay: .45s; }
        .shape-feature-pulse path, .shape-feature-pulse circle { transform-box: fill-box; transform-origin: center; animation: featurePulse 1s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .shape-float, .shape-turn, .shape-orbit, .shape-aura, .shape-sparkles path, .shape-sparkles circle, .shape-feature-pulse, .shape-gallery-card, .shape-workshop-buddy, .shape-workshop-sparkle {
            animation: none !important;
          }
          .shape-puzzle-piece { transition: none !important; }
          .shape-gallery-card { opacity: 1; transform: none; }
        }
      `}</style>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 pb-24">
        <header className={`mb-6 rounded-3xl border p-5 shadow-lg shadow-cyan-950/10 md:p-8 ${card}`}>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-600 dark:text-cyan-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            {isGrade2Lesson ? content.common.grade2Label : content.common.gradeLabel}
          </div>
          <h1 className="font-display text-2xl font-extrabold leading-tight md:text-4xl">{renderMath(lesson.title)}</h1>
          <p className={`mt-2 text-sm leading-relaxed md:text-base ${muted}`}>{lesson.subtitle}</p>
        </header>

        <section className={`mb-6 rounded-3xl border p-5 shadow-md md:p-7 ${isDark ? "border-cyan-400/25 bg-cyan-950/45 text-white" : "border-cyan-200 bg-cyan-50 text-slate-800"}`}>
          <h2 className={`mb-2 flex items-center gap-2 text-lg font-extrabold ${isDark ? "text-cyan-200" : "text-cyan-800"}`}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            {content.common.summaryTitle}
          </h2>
          <p className="text-sm leading-relaxed md:text-base"><strong>{lesson.highlightTerm}</strong> {renderMath(lesson.summary)}</p>
          <blockquote className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.common.tipLabel}</strong>{renderMath(lesson.quote)}
          </blockquote>
          <div className="mt-5">
            <p className={`mb-3 text-center text-sm font-bold ${muted}`}>{lesson.visualLabel}</p>
            <ShapeGallery
              shapes={lesson.choices}
              selected={selectedShape}
              onSelect={chooseGuideShape}
              labels={content.common.shapes}
            />
            <div className={`mx-auto mt-4 grid max-w-3xl items-center gap-3 rounded-2xl border p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:p-4 ${isDark ? "border-white/10 bg-white/5" : "border-cyan-100 bg-white/75"}`}>
              <ShapeArtwork
                key={selectedShape}
                shape={selectedShape}
                label={content.common.shapes[selectedShape]}
                animated
                showFeatures={isFeatureLesson}
              />
              <div>
                <h3 className={`text-lg font-extrabold ${isDark ? "text-cyan-100" : "text-cyan-900"}`}>{content.common.shapes[selectedShape]}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{renderMath(selectedFact)}</p>
              </div>
            </div>
          </div>
        </section>

        {"playground" in lesson && lesson.playground && (
          <ShapeWorkshop copy={lesson.playground} isDark={isDark} />
        )}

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

        <section className="mb-8" aria-labelledby="shapes-examples-title">
          <h2 id="shapes-examples-title" className={`mb-4 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>{content.common.exampleTitle}</h2>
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
                <ShapeArtwork shape={example.shape} label={`${example.title}: ${content.common.shapes[example.shape]}`} />
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}><strong>{content.common.questionLabel}:</strong> {renderMath(example.question)}</p>
                <div className={`mt-3 rounded-xl p-3 ${isDark ? "bg-violet-400/10" : "bg-violet-50"}`}>
                  <p className={`text-xs font-bold uppercase tracking-wide ${isDark ? "text-violet-200" : "text-violet-800"}`}>{content.common.explanationLabel}</p>
                  <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{renderMath(example.explanation)}</p>
                  <p className={`mt-2 text-sm font-bold ${isDark ? "text-emerald-200" : "text-emerald-800"}`}>
                    {content.common.answerLabel}: {content.common.shapes[example.shape]} — {renderMath(content.common.facts[example.shape])}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="shapes-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="shapes-game-title" className="text-lg font-extrabold md:text-xl">{lesson.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{lesson.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.common.progressLabel}: {completedRounds}
            </div>
          </div>
          <div className="p-4 md:p-6">
            <div key={roundIndex} className="shape-game-stage">
              <ShapeArtwork shape={challenge.shape} label={content.common.shapes[challenge.shape]} animated showFeatures={isFeatureLesson} />
            </div>
            <p className={`mt-3 text-center text-sm font-bold ${muted}`}>{content.common.activityPrompt}</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-base font-semibold leading-relaxed md:text-lg" aria-live="polite">
              {renderMath(challenge.question)}
            </p>
            <div className="mx-auto mt-4 grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {lesson.choices.map((shape) => {
                const isSelected = selectedAnswer === shape;
                const isCorrectAnswer = feedback === "correct" && shape === challenge.shape;
                const isWrongAnswer = feedback === "incorrect" && isSelected;
                return (
                  <button
                    key={shape}
                    type="button"
                    aria-label={`${content.common.activityPrompt} ${content.common.shapes[shape]}`}
                    aria-pressed={isSelected}
                    disabled={feedback === "correct"}
                    onClick={() => chooseShape(shape)}
                    className={`min-h-12 rounded-xl border-2 px-3 py-2 text-sm font-extrabold transition active:scale-95 disabled:cursor-default ${
                      isCorrectAnswer
                        ? "border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-100"
                        : isWrongAnswer
                          ? "border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-100"
                          : isDark
                            ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                            : "border-sky-200 bg-white text-slate-800 hover:bg-sky-50"
                    }`}
                  >
                    {content.common.shapes[shape]}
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

export default MengenalBentukPage;
