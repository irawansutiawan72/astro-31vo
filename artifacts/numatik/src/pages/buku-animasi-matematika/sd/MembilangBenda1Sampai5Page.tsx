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
import { SD_COUNTING_1_TO_5_TRANSLATIONS } from "@/data/sdBilangBenda1Sampai5";

const APPLE_POSITIONS = [
  { x: 104, y: 121, rotate: -8 },
  { x: 181, y: 104, rotate: 5 },
  { x: 258, y: 124, rotate: -4 },
  { x: 335, y: 103, rotate: 7 },
  { x: 412, y: 121, rotate: -6 },
];

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const Apple = ({
  x,
  y,
  rotate,
  index,
  falling = false,
}: (typeof APPLE_POSITIONS)[number] & { index: number; falling?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    <g
      className={falling ? "falling-apple" : undefined}
      style={falling ? { animationDelay: `${index * 0.75}s` } : undefined}
    >
      <path d="M0 -21 C-5 -31 -3 -38 2 -42" fill="none" stroke="#704214" strokeWidth="5" strokeLinecap="round" />
      <path d="M3 -36 C13 -47 26 -41 23 -31 C17 -27 8 -29 3 -36Z" fill="#42b883" stroke="#23734e" strokeWidth="2" />
      <path d="M0 -20 C-15 -28 -32 -19 -31 -2 C-30 18 -15 32 0 29 C15 32 30 18 31 -2 C32 -19 15 -28 0 -20Z" fill="#f04452" stroke="#b91c3a" strokeWidth="3" />
      <ellipse cx="-20" cy="-8" rx="4" ry="8" fill="#ffabb0" opacity=".7" />
      <circle cx="-9" cy="-7" r="4.3" fill="#fff" />
      <circle cx="9" cy="-7" r="4.3" fill="#fff" />
      <circle cx="-8" cy="-6" r="2.2" fill="#3f1720" />
      <circle cx="10" cy="-6" r="2.2" fill="#3f1720" />
      <circle cx="-8.7" cy="-7" r=".8" fill="#fff" />
      <circle cx="9.3" cy="-7" r=".8" fill="#fff" />
      <ellipse cx="-17" cy="5" rx="5" ry="3" fill="#ff9aa2" opacity=".8" />
      <ellipse cx="17" cy="5" rx="5" ry="3" fill="#ff9aa2" opacity=".8" />
      <path d="M-9 7 Q0 17 10 7" fill="none" stroke="#7f1d35" strokeWidth="2.8" strokeLinecap="round" />
    </g>
  </g>
);

const Bird = ({ x, y, color = "#7c3aed" }: { x: number; y: number; color?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="0" rx="17" ry="12" fill={color} stroke="#4c1d95" strokeWidth="2" />
    <circle cx="12" cy="-10" r="9" fill={color} stroke="#4c1d95" strokeWidth="2" />
    <path d="M20 -10 L31 -6 L20 -3Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
    <circle cx="14" cy="-12" r="2" fill="#1e293b" />
    <path d="M-6 0 Q1 -12 8 0 Q0 8 -6 0Z" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="1.5" />
    <path d="M-15 0 L-23 -7 L-20 3Z" fill={color} stroke="#4c1d95" strokeWidth="1.5" />
    <path d="M-3 11 L-5 17 M7 11 L8 17" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
  </g>
);

const CountingMethodIllustration = ({ label }: { label: string }) => (
  <figure className="mt-5">
    <svg viewBox="0 0 560 130" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
      <title>{label}</title>
      <rect x="4" y="4" width="552" height="122" rx="20" fill="#e0f2fe" />
      <path d="M28 103 Q280 113 532 103" fill="none" stroke="#7dd3fc" strokeWidth="3" strokeDasharray="6 8" />
      {[70, 175, 280, 385, 490].map((x, index) => (
        <g key={x}>
          <path d={`M${x} 69 L${x} 91`} stroke="#64748b" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx={x} cy="101" r="17" fill={["#fecaca", "#fde68a", "#bbf7d0", "#bfdbfe", "#ddd6fe"][index]} stroke="#475569" strokeWidth="2" />
          <text x={x} y="107" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="800">{index + 1}</text>
          <g transform={`translate(${x} 42) scale(.38)`}>
            <path d="M0 -21 C-5 -31 -3 -38 2 -42" fill="none" stroke="#704214" strokeWidth="5" strokeLinecap="round" />
            <path d="M3 -36 C13 -47 26 -41 23 -31 C17 -27 8 -29 3 -36Z" fill="#42b883" stroke="#23734e" strokeWidth="2" />
            <path d="M0 -20 C-15 -28 -32 -19 -31 -2 C-30 18 -15 32 0 29 C15 32 30 18 31 -2 C32 -19 15 -28 0 -20Z" fill="#f04452" stroke="#b91c3a" strokeWidth="3" />
            <circle cx="-8" cy="-8" r="2.5" fill="#fff" />
          </g>
        </g>
      ))}
    </svg>
  </figure>
);

const StepIllustration = ({ step }: { step: number }) => (
  <svg viewBox="0 0 220 62" aria-hidden="true" className="mt-2 h-14 w-full">
    <rect x="1" y="1" width="218" height="60" rx="14" fill="#f8fafc" />
    {step === 0 && (
      <>
        <circle cx="70" cy="31" r="17" fill="#fb7185" stroke="#be123c" strokeWidth="3" />
        <path d="M127 12 L157 31 L142 32 L136 49Z" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        <path d="M91 31 L111 31" stroke="#475569" strokeWidth="3" strokeDasharray="4 4" />
      </>
    )}
    {step === 1 && (
      <>
        {[47, 110, 173].map((x, index) => (
          <g key={x}>
            <circle cx={x} cy="25" r="12" fill={["#fb7185", "#fbbf24", "#34d399"][index]} stroke="#334155" strokeWidth="2" />
            <text x={x} y="54" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">{index + 1}</text>
          </g>
        ))}
        <path d="M47 25 L110 25 L173 25" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" />
      </>
    )}
    {step === 2 && (
      <>
        {[50, 95, 140, 185].map((x, index) => (
          <g key={x}>
            <circle cx={x} cy="31" r="13" fill={index < 3 ? "#86efac" : "#e2e8f0"} stroke={index < 3 ? "#15803d" : "#64748b"} strokeWidth="2" />
            {index < 3 && <text x={x} y="36" textAnchor="middle" fill="#14532d" fontSize="12" fontWeight="800">{index + 1}</text>}
          </g>
        ))}
        <path d="M50 10 L140 10" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 4" />
      </>
    )}
    {step >= 3 && (
      <>
        {[38, 74, 110, 146, 182].map((x, index) => (
          <g key={x}>
            <circle cx={x} cy="26" r="11" fill={["#fb7185", "#fbbf24", "#34d399", "#60a5fa", "#a78bfa"][index]} stroke="#334155" strokeWidth="2" />
            <text x={x} y="52" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="800">{index + 1}</text>
          </g>
        ))}
      </>
    )}
  </svg>
);

const ExampleIllustration = ({ exampleIndex, label }: { exampleIndex: number; label: string }) => (
  <figure className="my-3 overflow-hidden rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 to-white p-2 dark:border-white/10 dark:from-slate-800 dark:to-slate-900">
    <svg viewBox="0 0 600 160" role="img" aria-label={label} className="mx-auto w-full max-w-2xl">
      <title>{label}</title>
      {exampleIndex === 0 && (
        <>
          <ellipse cx="300" cy="131" rx="215" ry="17" fill="#cbd5e1" />
          <ellipse cx="300" cy="119" rx="205" ry="28" fill="#fff" stroke="#94a3b8" strokeWidth="5" />
          {[
            { x: 190, y: 92, rotate: -7 },
            { x: 300, y: 81, rotate: 5 },
            { x: 410, y: 92, rotate: -3 },
          ].map((position, index) => <Apple key={index} {...position} index={index} />)}
        </>
      )}
      {exampleIndex === 1 && (
        <>
          <rect x="54" y="20" width="492" height="120" rx="28" fill="#fef3c7" stroke="#d97706" strokeWidth="4" />
          {[
            { x: 150, y: 63, color: "#fb7185" },
            { x: 250, y: 63, color: "#60a5fa" },
            { x: 350, y: 63, color: "#a78bfa" },
            { x: 450, y: 63, color: "#34d399" },
          ].map(({ x, y, color }) => (
            <g key={x}>
              <circle cx={x} cy={y} r="23" fill={color} stroke="#334155" strokeWidth="3" />
              <circle cx={x} cy={y} r="5" fill="#fff" stroke="#334155" strokeWidth="2" />
              <circle cx={x + 10} cy={y + 10} r="3" fill="#fff" stroke="#334155" strokeWidth="1.5" />
            </g>
          ))}
          <path d="M143 111 Q300 140 457 111" fill="none" stroke="#b45309" strokeWidth="4" strokeDasharray="7 7" />
        </>
      )}
      {exampleIndex === 2 && (
        <>
          <path d="M68 72 Q300 30 532 71" fill="none" stroke="#8b5a2b" strokeWidth="12" strokeLinecap="round" />
          <path d="M88 130 Q300 93 512 130" fill="none" stroke="#a16207" strokeWidth="11" strokeLinecap="round" />
          <path d="M100 72 Q90 107 94 130 M500 72 Q510 104 506 130" fill="none" stroke="#7c4a20" strokeWidth="7" />
          <Bird x={225} y={57} color="#7c3aed" />
          <Bird x={365} y={47} color="#2563eb" />
          <Bird x={155} y={119} color="#db2777" />
          <Bird x={300} y={109} color="#059669" />
          <Bird x={445} y={119} color="#ea580c" />
        </>
      )}
      {exampleIndex === 3 && (
        <>
          <rect x="45" y="22" width="510" height="116" rx="25" fill="#fff7ed" stroke="#fdba74" strokeWidth="4" />
          {[
            { x: 145, color: "#ef4444" },
            { x: 255, color: "#f43f5e" },
            { x: 365, color: "#dc2626" },
            { x: 455, color: "#facc15" },
            { x: 520, color: "#fde047" },
          ].map(({ x, color }) => (
            <g key={x}>
              <circle cx={x} cy="79" r="27" fill={color} stroke="#7c2d12" strokeWidth="3" />
              <path d={`M${x - 14} 63 Q${x} 79 ${x - 14} 95 M${x + 14} 63 Q${x} 79 ${x + 14} 95`} fill="none" stroke="#fff" strokeWidth="3" opacity=".75" />
              <ellipse cx={x - 9} cy="68" rx="5" ry="9" fill="#fff" opacity=".65" />
            </g>
          ))}
          <circle cx="142" cy="124" r="5" fill="#ef4444" />
          <circle cx="163" cy="124" r="5" fill="#facc15" />
        </>
      )}
      {exampleIndex === 4 && (
        <>
          <path d="M32 132 Q300 145 568 132" fill="none" stroke="#c4b5a5" strokeWidth="5" strokeLinecap="round" />
          <g transform="translate(82 82)">
            <rect x="-25" y="-25" width="50" height="50" rx="7" fill="#f97316" stroke="#9a3412" strokeWidth="3" />
            <path d="M-25 -5 L25 -5 M-5 -25 L-5 25" stroke="#fed7aa" strokeWidth="3" />
          </g>
          <g transform="translate(190 91)">
            <circle r="25" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
            <path d="M-23 -8 Q0 -25 23 -8 M-20 12 Q0 -2 20 12" fill="none" stroke="#e0f2fe" strokeWidth="4" />
          </g>
          <g transform="translate(300 95)">
            <path d="M-39 13 L-29 -7 L-9 -7 L4 -22 L22 -22 L36 0 L40 13Z" fill="#facc15" stroke="#a16207" strokeWidth="3" />
            <circle cx="-20" cy="15" r="9" fill="#334155" /><circle cx="23" cy="15" r="9" fill="#334155" />
            <circle cx="-20" cy="15" r="4" fill="#e2e8f0" /><circle cx="23" cy="15" r="4" fill="#e2e8f0" />
          </g>
          <g transform="translate(418 86)">
            <circle cx="-13" cy="-18" r="12" fill="#a78bfa" stroke="#5b21b6" strokeWidth="3" />
            <circle cx="13" cy="-18" r="12" fill="#a78bfa" stroke="#5b21b6" strokeWidth="3" />
            <ellipse cy="4" rx="25" ry="28" fill="#c4b5fd" stroke="#5b21b6" strokeWidth="3" />
            <circle cx="-8" cy="0" r="2.5" fill="#312e81" /><circle cx="8" cy="0" r="2.5" fill="#312e81" />
            <ellipse cy="10" rx="8" ry="6" fill="#fda4af" />
          </g>
          <g transform="translate(525 82)">
            <path d="M-23 23 Q0 2 23 23Z" fill="#34d399" stroke="#047857" strokeWidth="3" />
            <path d="M-18 7 Q0 -8 18 7 M-14 -5 Q0 -19 14 -5" fill="none" stroke="#fef3c7" strokeWidth="7" strokeLinecap="round" />
            <circle cy="-23" r="7" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
          </g>
        </>
      )}
    </svg>
  </figure>
);

const MembilangBenda1Sampai5Page = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark, theme } = useTheme();
  const content = pickLang(SD_COUNTING_1_TO_5_TRANSLATIONS, language);
  const [targetCount, setTargetCount] = useState(3);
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
    if (count === targetCount) {
      setFeedback("correct");
      setCompletedRounds((previous) => previous + 1);
    } else {
      setFeedback("incorrect");
    }
  };

  const nextRound = () => {
    playPopSound();
    setTargetCount((previous) => (previous === 5 ? 1 : previous + 1));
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
        @keyframes appleDropIntoBoat {
          0% { opacity: 0; transform: translateY(-170px) rotate(-24deg) scale(.65); }
          58% { opacity: 1; transform: translateY(12px) rotate(13deg) scale(1.08); }
          73% { transform: translateY(-7px) rotate(-7deg) scale(.96); }
          87% { transform: translateY(3px) rotate(4deg) scale(1.02); }
          100% { opacity: 1; transform: translateY(0) rotate(0) scale(1); }
        }
        @keyframes boatRock {
          0%, 100% { transform: rotate(-1deg) translateY(0); }
          50% { transform: rotate(1deg) translateY(2px); }
        }
        .falling-apple { transform-box: fill-box; transform-origin: center; animation: appleDropIntoBoat .8s cubic-bezier(.2,.75,.3,1) both; }
        .counting-boat { transform-box: fill-box; transform-origin: center bottom; animation: boatRock 2.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .falling-apple { animation: none; opacity: 1; }
          .counting-boat { animation: none; }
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
            <strong>{renderMath(content.title)}</strong> — {content.summary}
          </p>
          <CountingMethodIllustration label={content.conceptVisualLabel} />
          <div className={`mt-4 rounded-xl border-l-4 px-4 py-3 text-sm leading-relaxed ${isDark ? "border-amber-300 bg-amber-400/10 text-amber-100" : "border-amber-400 bg-amber-100/70 text-amber-950"}`}>
            <strong className="mr-1">{content.tipLabel}</strong>
            {content.quote}
          </div>
        </section>

        <section className={`mb-7 rounded-2xl border p-5 md:p-6 ${isDark ? "border-violet-400/20 bg-violet-950/35" : "border-violet-200 bg-violet-50/80"}`}>
          <h2 className={`mb-4 text-lg font-extrabold ${isDark ? "text-violet-200" : "text-violet-900"}`}>{content.stepsTitle}</h2>
          <ol className="grid gap-3 sm:grid-cols-2">
            {content.steps.map((step, index) => (
              <li key={step} className={`flex items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed ${isDark ? "border-white/10 bg-white/5 text-white/80" : "border-violet-100 bg-white text-slate-700"}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/15 font-bold text-violet-600 dark:text-violet-200">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  {renderMath(step)}
                  <StepIllustration step={index} />
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className={`mb-8 overflow-hidden rounded-3xl border shadow-lg ${card}`} aria-labelledby="counting-game-title">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/5 p-5 dark:border-white/10 md:p-6">
            <div>
              <h2 id="counting-game-title" className="text-lg font-extrabold md:text-xl">{content.activityTitle}</h2>
              <p className={`mt-1 text-sm leading-relaxed ${isDark ? "text-white/60" : "text-slate-600"}`}>{content.activityDescription}</p>
            </div>
            <div className={`rounded-full px-3 py-1.5 text-xs font-bold ${isDark ? "bg-emerald-400/10 text-emerald-200" : "bg-emerald-100 text-emerald-800"}`}>
              {content.roundProgress}: {completedRounds}
            </div>
          </div>

          <div className="p-4 md:p-6">
            <div className="overflow-hidden rounded-2xl border-4 border-amber-700/15 bg-gradient-to-b from-sky-100 via-amber-50 to-amber-100 p-2 dark:border-amber-200/20 dark:from-slate-800 dark:via-slate-700 dark:to-amber-950/70 sm:p-4">
              <svg
                viewBox="0 0 520 245"
                role="img"
                aria-label={`${content.activityLabel}: ${targetCount}`}
                className="mx-auto w-full max-w-2xl"
              >
                <title>{content.activityLabel}</title>
                <desc>{content.activityDescription}</desc>
                <path d="M22 215 Q60 202 98 215 T174 215 T250 215 T326 215 T402 215 T498 215" fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
                <path d="M48 229 Q88 216 128 229 T208 229 T288 229 T368 229 T448 229 T520 229" fill="none" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
                <ellipse cx="260" cy="217" rx="205" ry="12" fill="#1e3a5f" opacity=".2" />
                <g className="counting-boat">
                  <path d="M37 158 Q260 173 483 158 L430 204 Q260 233 90 204Z" fill="#2581b8" stroke="#174c70" strokeWidth="5" />
                  <path d="M43 158 Q260 176 477 158" fill="none" stroke="#f7c65f" strokeWidth="11" strokeLinecap="round" />
                  <path d="M78 184 Q260 203 442 184" fill="none" stroke="#a8dff5" strokeWidth="4" opacity=".9" />
                  <path d="M119 202 Q260 218 401 202" fill="none" stroke="#145375" strokeWidth="3" opacity=".8" />
                  <path d="M66 166 L47 184 M454 166 L473 184" fill="none" stroke="#8b4b2b" strokeWidth="6" strokeLinecap="round" />
                </g>
                {APPLE_POSITIONS.slice(0, targetCount).map((position, index) => (
                  <Apple key={`${targetCount}-${index}`} {...position} index={index} falling />
                ))}
                <g transform="translate(38 43)">
                  <path d="M0 26 C0 12 13 3 28 3 C43 3 55 12 55 25 C55 39 42 46 27 46 L13 54 L16 43 C6 39 0 34 0 26Z" fill="#fff" stroke="#6b7280" strokeWidth="2" />
                  <circle cx="20" cy="23" r="2.5" fill="#334155" />
                  <circle cx="35" cy="23" r="2.5" fill="#334155" />
                  <path d="M21 32 Q28 38 35 32" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
                  <path d="M62 7 L65 0 M73 14 L81 10 M62 39 L68 45" stroke="#f5a623" strokeWidth="3" strokeLinecap="round" />
                </g>
                <text x="260" y="33" textAnchor="middle" fill="#31506d" fontSize="16" fontWeight="700">
                  {content.svgTagline}
                </text>
              </svg>
            </div>

            <p className={`mb-3 mt-5 text-center text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>{content.chooseCount}</p>
            <div className="mx-auto grid max-w-md grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((count) => {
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
                {feedback === "correct" ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> : <Lightbulb className="mt-0.5 h-5 w-5 shrink-0" />}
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
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  {content.retry}
                </button>
              ) : null}
            </div>
          </div>
        </section>

        <section aria-labelledby="worked-examples-title" className="space-y-4">
          <h2 id="worked-examples-title" className={`mb-1 text-xl font-extrabold ${isDark ? "text-white" : "text-slate-800"}`}>
            {content.exampleTitle}
          </h2>
          {content.examples.map((example, index) => {
            const difficultyTone = example.difficulty === content.difficulty.easy
              ? isDark ? "border-emerald-400/25 bg-emerald-950/35" : "border-emerald-200 bg-emerald-50"
              : example.difficulty === content.difficulty.medium
                ? isDark ? "border-amber-400/25 bg-amber-950/30" : "border-amber-200 bg-amber-50"
                : isDark ? "border-rose-400/25 bg-rose-950/30" : "border-rose-200 bg-rose-50";
            return (
              <article key={example.title} className={`overflow-hidden rounded-2xl border ${card}`}>
                <div className={`flex flex-wrap items-center justify-between gap-2 border-b p-4 ${difficultyTone}`}>
                  <h3 className="font-bold">{index + 1}. {example.title}</h3>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${isDark ? "bg-white/10 text-white/80" : "bg-white/80 text-slate-700"}`}>
                    {example.difficulty}
                  </span>
                </div>
                <div className="space-y-3 p-4 md:p-5">
                  <section className={`rounded-xl border p-4 ${isDark ? "border-sky-400/20 bg-sky-950/30" : "border-sky-100 bg-sky-50"}`}>
                    <h4 className={`mb-1 text-xs font-extrabold uppercase tracking-wide ${isDark ? "text-sky-200" : "text-sky-800"}`}>{content.questionLabel}</h4>
                    <p className="text-sm leading-relaxed">{renderMath(example.question)}</p>
                    <ExampleIllustration exampleIndex={index} label={example.title} />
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

export default MembilangBenda1Sampai5Page;
