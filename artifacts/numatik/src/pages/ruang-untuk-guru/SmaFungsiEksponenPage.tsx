import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDot,
  Lightbulb,
  Sparkles,
  Target,
  TrendingDown,
} from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

type Tone = "cyan" | "emerald" | "amber" | "violet" | "rose" | "blue";

const baseCases = [
  { id: "growth", title: "a > 1", description: "Pertumbuhan", initial: 2, min: 2, max: 10 },
  { id: "decay", title: "0 < a < 1", description: "Peluruhan", initial: 0.5, min: 2, max: 10 },
] as const;
type BaseCaseId = (typeof baseCases)[number]["id"];

const formatBaseMath = (base: number) =>
  base < 1 ? `\\frac{1}{${Math.round(1 / base)}}` : String(base);

const formatBaseText = (base: number) =>
  base < 1 ? `1/${Math.round(1 / base)}` : String(base);

const toneClasses: Record<Tone, string> = {
  cyan: "border-cyan-300/35 bg-cyan-400/10",
  emerald: "border-emerald-300/35 bg-emerald-400/10",
  amber: "border-amber-300/35 bg-amber-400/10",
  violet: "border-violet-300/35 bg-violet-400/10",
  rose: "border-rose-300/35 bg-rose-400/10",
  blue: "border-blue-300/35 bg-blue-400/10",
};

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={math} />;

const Formula = ({ children, tone = "cyan" }: { children: string; tone?: Tone }) => (
  <div className={`function-exponent-color-surface function-exponent-tone-${tone} my-3 overflow-x-auto rounded-xl border px-4 py-3 text-center text-cyan-100 ${toneClasses[tone]}`}>
    <BlockMath math={children} />
  </div>
);

const ColorCard = ({
  tone = "cyan",
  children,
  className = "",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) => (
  <div className={`function-exponent-color-surface function-exponent-tone-${tone} rounded-2xl border p-4 shadow-lg shadow-black/10 ${toneClasses[tone]} ${className}`}>
    {children}
  </div>
);

const Accordion = ({
  title,
  eyebrow,
  icon,
  tone,
  children,
  allowOverflowContent = false,
}: {
  title: string;
  eyebrow: string;
  icon: ReactNode;
  tone: Tone;
  children: ReactNode;
  allowOverflowContent?: boolean;
}) => (
  <section className={`function-exponent-color-surface function-exponent-tone-${tone} ${allowOverflowContent ? "overflow-visible" : "overflow-hidden"} rounded-3xl border shadow-xl shadow-black/15 ${toneClasses[tone]}`}>
    <div className="flex items-center gap-4 px-5 py-5 text-left">
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-xl bg-white/10 p-2 text-white">{icon}</span>
        <span>
          <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>
          <h2 className="font-display text-base font-bold text-white md:text-lg">{title}</h2>
        </span>
      </span>
    </div>
    <div className="space-y-4 px-5 pb-6">{children}</div>
  </section>
);

const ChainIllustration = () => (
  <div className="overflow-hidden rounded-2xl border border-cyan-300/20 bg-slate-950/40 p-4">
    <svg viewBox="0 0 720 260" role="img" aria-label="Ilustrasi pertumbuhan rantai perbuatan baik" className="block h-auto w-full">
      <defs>
        <linearGradient id="chainLine" x1="0" x2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#facc15" />
        </linearGradient>
        <filter id="chainGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g>
        <path d="M72 188 C120 179 165 158 215 150 S310 119 358 115 S456 85 501 78 S603 48 644 42" fill="none" stroke="#22d3ee" strokeOpacity=".22" strokeWidth="20" />
        <path d="M72 188 C120 179 165 158 215 150 S310 119 358 115 S456 85 501 78 S603 48 644 42" fill="none" stroke="url(#chainLine)" strokeWidth="5" strokeDasharray="8 8" />
        {[
          { x: 72, y: 188, label: "1", week: "Minggu 0", color: "#67e8f9" },
          { x: 215, y: 150, label: "2", week: "Minggu 1", color: "#a7f3d0" },
          { x: 358, y: 115, label: "4", week: "Minggu 2", color: "#fde68a" },
          { x: 501, y: 78, label: "8", week: "Minggu 3", color: "#fdba74" },
          { x: 644, y: 42, label: "2ⁿ", week: "Minggu n", color: "#f9a8d4" },
        ].map((node) => (
          <g key={node.week} filter="url(#chainGlow)">
            <circle className="function-exponent-chain-node" cx={node.x} cy={node.y} r="32" fill="#07152d" stroke={node.color} strokeWidth="4" />
            <text className="function-exponent-chain-value" x={node.x} y={node.y + 10} textAnchor="middle" fill={node.color} fontSize="30" fontWeight="800">{node.label}</text>
            <text className="function-exponent-chain-week" x={node.x} y={node.y + 61} textAnchor="middle" fill="#e2e8f0" fontSize="20" fontWeight="600">{node.week}</text>
          </g>
        ))}
      </g>
    </svg>
  </div>
);

const BounceIllustration = () => (
  <div className="overflow-hidden rounded-2xl border border-amber-300/20 bg-gradient-to-b from-indigo-950/70 to-slate-950/60 p-4">
    <svg viewBox="0 0 540 250" role="img" aria-label="Ilustrasi tinggi pantulan bola yang menyusut" className="block h-auto w-full">
      <defs>
        <linearGradient id="bounceSky" x1="0" x2="0" y1="0" y2="1">
          <stop className="function-exponent-bounce-sky-stop" offset="0%" stopColor="#312e81" stopOpacity=".8" />
          <stop className="function-exponent-bounce-sky-stop" offset="100%" stopColor="#020617" stopOpacity=".2" />
        </linearGradient>
        <radialGradient id="ballGlow">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="70%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#ea580c" />
        </radialGradient>
      </defs>
      <rect width="540" height="235" rx="16" fill="url(#bounceSky)" />
      <path d="M44 196 H500" stroke="#fbbf24" strokeOpacity=".55" strokeWidth="3" />
      <path className="function-exponent-bounce-guides" d="M82 44 V196 M202 92 V196 M322 126 V196 M442 151 V196" stroke="#f8fafc" strokeOpacity=".13" strokeDasharray="4 5" />
      <path d="M82 61 Q140 180 202 110 Q260 174 322 143 Q382 183 442 162" fill="none" stroke="#fb923c" strokeWidth="3" strokeDasharray="7 5" />
      {[{ x: 82, y: 52, r: 14, label: "8 m", step: "t = 0" }, { x: 202, y: 102, r: 11, label: "4 m", step: "pantulan 1" }, { x: 322, y: 136, r: 9, label: "2 m", step: "pantulan 2" }, { x: 442, y: 153, r: 7, label: "2(½)ˣ", step: "pantulan x" }].map((ball) => (
        <g key={ball.step}>
          <circle cx={ball.x} cy={ball.y} r={ball.r + 8} fill="#fb923c" fillOpacity=".12" />
          <circle cx={ball.x} cy={ball.y} r={ball.r} fill="url(#ballGlow)" stroke="#fef3c7" strokeWidth="2" />
          <text className="function-exponent-bounce-label" x={ball.x} y="230" textAnchor="middle" fill="#fef3c7" fontSize="16" fontWeight="700">{ball.label}</text>
          <text className="function-exponent-bounce-step" x={ball.x} y="27" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="600">{ball.step}</text>
        </g>
      ))}
    </svg>
  </div>
);

const ExponentialGraph = ({
  base,
  horizontalShift,
  verticalShift,
}: {
  base: number;
  horizontalShift: number;
  verticalShift: number;
}) => {
  const exponentMin = -4;
  const exponentMax = 4;
  const xMin = -8;
  const xMax = 8;
  const plotLeft = 68;
  const plotTop = 24;
  const plotWidth = 474;
  const plotHeight = 288;
  const plotBottom = plotTop + plotHeight;
  const exponents = Array.from({ length: 161 }, (_, index) => exponentMin + ((exponentMax - exponentMin) * index) / 160);
  const yMin = -30;
  const yMax = 30;
  const toSvgX = (x: number) => plotLeft + ((x - xMin) / (xMax - xMin)) * plotWidth;
  const toSvgY = (y: number) => plotTop + ((yMax - y) / (yMax - yMin)) * plotHeight;
  const points = exponents
    .map((exponent) => `${toSvgX(exponent + horizontalShift).toFixed(1)},${toSvgY(Math.pow(base, exponent) + verticalShift).toFixed(1)}`)
    .join(" ");
  const exponentExpression =
    horizontalShift > 0 ? `x-${horizontalShift}` : horizontalShift < 0 ? `x+${Math.abs(horizontalShift)}` : "x";
  const verticalExpression = verticalShift > 0 ? `+${verticalShift}` : verticalShift < 0 ? `-${Math.abs(verticalShift)}` : "";
  const baseText = formatBaseText(base);
  const formatTick = (value: number) =>
    Number.isInteger(value) ? String(value) : Number(value.toPrecision(2)).toString();

  return (
    <div className="function-exponent-graph-panel rounded-2xl border border-cyan-300/20 bg-slate-950/50 p-3 shadow-lg">
      <svg viewBox="0 0 560 360" role="img" aria-label={`Grafik fungsi y = ${baseText} pangkat x - ${horizontalShift} + ${verticalShift}`} className="h-auto max-h-[34vh] w-full">
        <defs>
          <linearGradient id="curveGradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
          <filter id="curveGlow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <clipPath id="plotAreaClip">
            <rect x={plotLeft} y={plotTop} width={plotWidth} height={plotHeight} />
          </clipPath>
        </defs>
        <rect width="560" height="360" rx="14" fill="#020617" fillOpacity=".45" />
        {Array.from({ length: 17 }, (_, index) => {
          const value = yMin + (index / 16) * (yMax - yMin);
          const y = toSvgY(value);
          return (
            <g key={index}>
              <line x1={plotLeft} x2={plotLeft + plotWidth} y1={y} y2={y} stroke="#94a3b8" strokeOpacity=".2" />
              {index % 4 === 0 && <text x={plotLeft - 8} y={y + 4} textAnchor="end" fill="#94a3b8" fontSize="10">{formatTick(value)}</text>}
            </g>
          );
        })}
        {Array.from({ length: 17 }, (_, index) => {
          const tick = xMin + index;
          const x = toSvgX(tick);
          return (
            <g key={tick}>
              <line x1={x} x2={x} y1={plotTop} y2={plotBottom} stroke="#94a3b8" strokeOpacity=".14" />
              <text x={x} y={plotBottom + 18} textAnchor="middle" fill="#94a3b8" fontSize="10">{tick}</text>
            </g>
          );
        })}
        <line x1={plotLeft} x2={plotLeft + plotWidth} y1={toSvgY(0)} y2={toSvgY(0)} stroke="#cbd5e1" strokeOpacity=".65" />
        <line x1={toSvgX(0)} x2={toSvgX(0)} y1={plotTop} y2={plotBottom} stroke="#cbd5e1" strokeOpacity=".55" />
        <line x1={plotLeft} x2={plotLeft + plotWidth} y1={toSvgY(verticalShift)} y2={toSvgY(verticalShift)} stroke="#facc15" strokeOpacity=".55" strokeDasharray="5 5" />
        <g clipPath="url(#plotAreaClip)">
          <polyline points={points} fill="none" stroke="url(#curveGradient)" strokeWidth="4" strokeLinecap="round" filter="url(#curveGlow)" />
          <circle cx={toSvgX(horizontalShift)} cy={toSvgY(1 + verticalShift)} r="5" fill="#fef08a" />
          <text x={toSvgX(horizontalShift) + 8} y={toSvgY(1 + verticalShift) - 7} fill="#fef08a" fontSize="11">(h, 1 + k)</text>
        </g>
        <text x="548" y={plotBottom + 38} textAnchor="end" fill="#cbd5e1" fontSize="11">x</text>
        <text x="30" y={plotTop + 4} fill="#cbd5e1" fontSize="11">y</text>
        <text x={plotLeft + plotWidth - 4} y={toSvgY(verticalShift) - 6} textAnchor="end" fill="#facc15" fontSize="10">y = k</text>
      </svg>
      <div className="mt-2 rounded-xl px-3 py-2 text-center font-display text-sm font-bold">
        <InlineMath math={`f(x) = (${formatBaseMath(base)})^{${exponentExpression}}${verticalExpression}`} /> · {base > 1 ? "kurva naik" : "kurva turun"}
      </div>
      <p className="text-center text-[10px] text-slate-400">Skala y tetap −30 sampai 30 agar sumbu x tidak bergeser.</p>
    </div>
  );
};

const ChallengeCard = ({
  number,
  tone,
  question,
  answer,
}: {
  number: string;
  tone: Tone;
  question: ReactNode;
  answer: ReactNode;
}) => {
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div className={`function-exponent-color-surface function-exponent-tone-${tone} rounded-2xl border p-4 ${toneClasses[tone]}`}>
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white">Tantangan {number}</span>
      </div>
      <div className="min-h-16 rounded-xl bg-slate-950/45 p-3 font-body text-sm leading-relaxed text-white">{question}</div>
      <button
        type="button"
        onClick={() => { playPopSound(); setShowAnswer((value) => !value); }}
        className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 font-body text-xs font-bold text-white transition hover:border-white/35 hover:bg-white/15"
      >
        {showAnswer ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        {showAnswer ? "Sembunyikan pembahasan" : "Lihat pembahasan"}
      </button>
      {showAnswer && <div className="mt-3 border-l-2 border-white/25 pl-3 font-body text-sm leading-relaxed text-white/80">{answer}</div>}
    </div>
  );
};

const SmaFungsiEksponenPage = () => {
  const [base, setBase] = useState(2);
  const [baseCaseId, setBaseCaseId] = useState<BaseCaseId>("growth");
  const [horizontalShift, setHorizontalShift] = useState(0);
  const [verticalShift, setVerticalShift] = useState(0);
  const activeBaseCase = baseCases.find(({ id }) => id === baseCaseId) ?? baseCases[0];

  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route sma-function-exponent-page relative min-h-screen overflow-x-clip gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 pt-12 md:px-6">
        <header className="relative mb-8 overflow-hidden rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-cyan-950/90 via-indigo-950/80 to-fuchsia-950/70 p-6 shadow-[0_0_60px_rgba(34,211,238,0.14)] md:p-10">
          <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="function-exponent-color-surface function-exponent-tone-cyan mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-300/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-cyan-100">
                <BookOpen className="h-4 w-4" />
                Buku Animasi Matematika SMA
              </div>
              <p className="mb-2 font-body text-xs font-bold uppercase tracking-[0.22em] text-cyan-200/70">Bab · Fungsi dan Pemodelan</p>
              <h1 className="font-display text-3xl font-black leading-tight text-white md:text-5xl">
                Fungsi <span className="text-cyan-300 text-glow-cyan">Eksponen</span>
              </h1>
              <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-white/75 md:text-base">
                Membaca perubahan yang berlipat ganda: dari rantai perbuatan baik, pantulan bola, bunga majemuk, hingga peluruhan radioaktif.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 font-body text-xs text-white/70">
                {["Konsep inti", "Visualisasi kurva", "Contoh kontekstual", "Latihan reflektif"].map((label) => (
                  <span key={label} className="function-exponent-color-surface function-exponent-tone-blue rounded-full border border-white/15 bg-white/10 px-3 py-2">{label}</span>
                ))}
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <svg viewBox="0 0 330 220" role="img" aria-label="Ilustrasi kurva fungsi eksponen yang tumbuh" className="w-full">
                <defs>
                  <linearGradient id="heroCurve" x1="0" x2="1">
                    <stop offset="0%" stopColor="#67e8f9" />
                    <stop offset="100%" stopColor="#f9a8d4" />
                  </linearGradient>
                  <filter id="heroGlow"><feGaussianBlur stdDeviation="6" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>
                <path d="M25 190 H305 M45 205 V25" stroke="#e0f2fe" strokeOpacity=".3" />
                <path d="M48 183 C92 179 122 171 149 151 C180 128 203 98 220 67 C235 40 254 25 298 14" fill="none" stroke="#67e8f9" strokeOpacity=".15" strokeWidth="20" />
                <path d="M48 183 C92 179 122 171 149 151 C180 128 203 98 220 67 C235 40 254 25 298 14" fill="none" stroke="url(#heroCurve)" strokeWidth="5" filter="url(#heroGlow)" />
                <circle cx="149" cy="151" r="6" fill="#fde68a" />
                <circle cx="220" cy="67" r="6" fill="#f9a8d4" />
                <text x="164" y="147" fill="#fef3c7" fontSize="12">berlipat</text>
                <text x="270" y="207" fill="#bae6fd" fontSize="12">waktu</text>
                <text x="24" y="29" fill="#bae6fd" fontSize="12">nilai</text>
              </svg>
              <div className="function-exponent-color-surface function-exponent-tone-cyan absolute bottom-1 left-1/2 -translate-x-1/2 rounded-xl border border-white/15 bg-slate-950/50 px-4 py-2 font-display text-sm font-bold text-cyan-100 backdrop-blur">
                <InlineMath math="f(x)=b\cdot a^x" />
              </div>
            </div>
          </div>
        </header>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex items-center gap-2 font-body text-xs text-white/50">
            <Sparkles className="h-4 w-4 text-yellow-300" />
            Materi visual · siap dipakai mengajar
          </div>
        </div>

        <div className="space-y-4">
          <Accordion title="Saat perubahan kecil menjadi besar" eyebrow="Fenomena pembuka · amati polanya" icon={<Sparkles className="h-5 w-5" />} tone="amber">
            <ColorCard tone="amber">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-200" />
                <p className="font-body text-sm leading-relaxed text-amber-50/90">
                  Banyak fenomena tidak bertambah dengan selisih tetap. Nilainya justru <strong className="text-yellow-200">dikalikan oleh faktor yang sama</strong> pada setiap langkah. Pola inilah yang menjadi pintu masuk fungsi eksponen.
                </p>
              </div>
            </ColorCard>
            <div className="grid gap-4">
              <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <CircleDot className="h-5 w-5 text-cyan-200" />
                  <h2 className="font-display text-base font-bold text-cyan-100">Fenomena A · rantai perbuatan baik</h2>
                </div>
                <p className="font-body text-sm leading-relaxed text-white/75">Anda mengajak 2 orang melakukan kebaikan. Minggu berikutnya, masing-masing mengajak 2 orang baru.</p>
                <ChainIllustration />
                <Formula tone="cyan">N(n)=2^n</Formula>
                <p className="font-body text-xs leading-relaxed text-white/60">Basis tetap <InlineMath math="2" />, sedangkan waktu <InlineMath math="n" /> menjadi pangkat. Pada minggu ke-<InlineMath math="n" />, ada <InlineMath math="2^n" /> perbuatan baik.</p>
              </div>
              <div className="rounded-2xl border border-amber-300/20 bg-amber-400/5 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Activity className="h-5 w-5 text-amber-200" />
                  <h2 className="font-display text-base font-bold text-amber-100">Fenomena B · pantulan bola</h2>
                </div>
                <p className="font-body text-sm leading-relaxed text-white/75">Bola dijatuhkan dari ketinggian 8 m. Setiap pantulan mencapai setengah tinggi sebelumnya.</p>
                <BounceIllustration />
                <Formula tone="amber">h(x)=8\left(\frac12\right)^x</Formula>
                <p className="font-body text-xs leading-relaxed text-white/60">Karena faktor pengali <InlineMath math="\frac12" /> lebih kecil dari 1, tinggi bola semakin mendekati nol.</p>
              </div>
            </div>
          </Accordion>

          <Accordion title="Apa yang dimaksud fungsi eksponen?" eyebrow="Bagian 1 · definisi dan syarat" icon={<Target className="h-5 w-5" />} tone="cyan">
            <ColorCard tone="cyan">
              <p className="font-body text-sm leading-relaxed text-cyan-50/85">
                Fungsi eksponen adalah fungsi yang <strong className="text-cyan-100">variabel bebasnya berada pada posisi pangkat</strong>. Bentuk umumnya:
              </p>
              <Formula>{"f(x)=b\\cdot a^x\\qquad\\text{atau}\\qquad y=b\\cdot a^x"}</Formula>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["a", "basis", "a > 0 dan a \\ne 1"],
                  ["x", "eksponen", "variabel bebas"],
                  ["b", "faktor awal", "b \\ne 0"],
                ].map(([symbol, label, note]) => (
                  <div key={symbol} className="rounded-xl bg-slate-950/35 p-3 text-center">
                    <p className="font-display text-2xl font-black text-cyan-200">{symbol}</p>
                    <p className="text-xs font-bold text-white">{label}</p>
                    <p className="mt-1 text-xs text-white/55"><InlineMath math={note} /></p>
                  </div>
                ))}
              </div>
            </ColorCard>
            <div className="grid gap-4 md:grid-cols-2">
              <ColorCard tone="violet">
                <h2 className="mb-2 font-display text-base font-bold text-violet-100">Bedakan posisi variabelnya</h2>
                <div className="space-y-2 font-body text-sm leading-relaxed text-white/75">
                  <p><InlineMath math="f(x)=x^2" /> adalah fungsi kuadrat: <InlineMath math="x" /> menjadi basis.</p>
                  <p><InlineMath math="f(x)=2^x" /> adalah fungsi eksponen: <InlineMath math="x" /> menjadi pangkat.</p>
                </div>
              </ColorCard>
              <ColorCard tone="rose">
                <h2 className="mb-2 font-display text-base font-bold text-rose-100">Tiga syarat penting</h2>
                <ul className="space-y-2 font-body text-sm leading-relaxed text-white/75">
                  <li><CheckCircle2 className="mr-2 inline h-4 w-4 text-rose-200" /><InlineMath math="a>0" /> agar pangkat pecahan tetap real.</li>
                  <li><CheckCircle2 className="mr-2 inline h-4 w-4 text-rose-200" /><InlineMath math="a\ne1" /> agar fungsi tidak konstan.</li>
                  <li><CheckCircle2 className="mr-2 inline h-4 w-4 text-rose-200" /><InlineMath math="b\ne0" /> agar nilai awal tidak selalu nol.</li>
                </ul>
              </ColorCard>
            </div>
          </Accordion>

          <Accordion title="Laboratorium grafik: ubah basisnya!" eyebrow="Bagian 2 · visualisasi interaktif" icon={<BarChart3 className="h-5 w-5" />} tone="blue" allowOverflowContent>
            <div className="function-exponent-lab-frame">
              <ExponentialGraph base={base} horizontalShift={horizontalShift} verticalShift={verticalShift} />
              <div className="function-exponent-lab-scroll" role="region" aria-label="Kontrol laboratorium grafik" tabIndex={0}>
                <div className="space-y-4">
                  <div className="rounded-2xl border border-blue-300/20 bg-blue-400/5 p-4">
                    <ColorCard tone="blue" className="shadow-none">
                      <h3 className="font-display text-sm font-bold">Rumus umum dan pergeseran grafik</h3>
                      <div className="my-3 text-center text-lg"><InlineMath math="f(x)=a^{x-h}+k" /></div>
                      <div className="grid gap-2 font-body text-sm sm:grid-cols-2">
                        <p><strong>h &gt; 0</strong>: geser ke kanan; <strong>h &lt; 0</strong>: geser ke kiri.</p>
                        <p><strong>k &gt; 0</strong>: geser ke atas; <strong>k &lt; 0</strong>: geser ke bawah.</p>
                      </div>
                    </ColorCard>

                    <fieldset className="mt-5">
                      <legend className="mb-2 font-display text-sm font-bold">Pilih kasus basis a</legend>
                      <div className="grid grid-cols-2 gap-2">
                        {baseCases.map((baseCase) => (
                          <button
                            key={baseCase.id}
                            type="button"
                            aria-pressed={baseCase.id === baseCaseId}
                            onClick={() => {
                              setBaseCaseId(baseCase.id);
                              setBase(baseCase.initial);
                            }}
                            className={`rounded-xl border p-3 text-left transition ${baseCase.id === baseCaseId ? "border-blue-500 bg-blue-100" : "border-slate-200 bg-white hover:bg-blue-50"}`}
                          >
                            <span className="block font-display font-bold">{baseCase.title}</span>
                            <span className="mt-1 block text-xs">{baseCase.description}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <label htmlFor="basis-range" className="mt-5 block font-display text-sm font-bold">
                      Basis a <span className="text-2xl text-blue-700"><InlineMath math={formatBaseMath(base)} /></span>
                    </label>
                    <input
                      id="basis-range"
                      type="range"
                      min={activeBaseCase.min}
                      max={activeBaseCase.max}
                      step="1"
                      value={baseCaseId === "decay" ? Math.round(1 / base) : base}
                      onChange={(event) => {
                        const value = Number(event.currentTarget.value);
                        setBase(baseCaseId === "decay" ? 1 / value : value);
                      }}
                      className="mt-3 w-full accent-cyan-500"
                    />
                    <div className="mt-2 flex justify-between text-xs">
                      <span>{baseCaseId === "decay" ? "1/2" : activeBaseCase.min}</span>
                      <span>{baseCaseId === "decay" ? "penyebut n" : "bilangan bulat"}</span>
                      <span>{baseCaseId === "decay" ? `1/${activeBaseCase.max}` : activeBaseCase.max}</span>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="horizontal-shift" className="block font-display text-sm font-bold">
                          Geser kiri / kanan (h): <span className="text-blue-700">{horizontalShift > 0 ? `+${horizontalShift}` : horizontalShift}</span>
                        </label>
                        <input id="horizontal-shift" type="range" min="-4" max="4" step="1" value={horizontalShift} onChange={(event) => setHorizontalShift(Number(event.currentTarget.value))} className="mt-3 w-full accent-cyan-500" />
                        <div className="flex justify-between text-xs"><span>−4 kiri</span><span>0</span><span>+4 kanan</span></div>
                      </div>
                      <div>
                        <label htmlFor="vertical-shift" className="block font-display text-sm font-bold">
                          Geser atas / bawah (k): <span className="text-blue-700">{verticalShift > 0 ? `+${verticalShift}` : verticalShift}</span>
                        </label>
                        <input id="vertical-shift" type="range" min="-5" max="5" step="1" value={verticalShift} onChange={(event) => setVerticalShift(Number(event.currentTarget.value))} className="mt-3 w-full accent-cyan-500" />
                        <div className="flex justify-between text-xs"><span>−5 bawah</span><span>0</span><span>+5 atas</span></div>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
                    {[
                      ["Titik acuan", "(h,1+k)", "Saat x=h, nilai fungsi adalah 1+k."],
                      ["Asimtot horizontal", "y=k", "Grafik mendekati garis y=k."],
                      ["Domain", "\\mathbb{R}", "Semua bilangan real."],
                    ].map(([title, formula, description]) => (
                      <div key={title} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                        <p className="text-xs font-bold text-white/55">{title}</p>
                        <p className="my-2 font-display text-xl font-black text-cyan-100"><InlineMath math={formula} /></p>
                        <p className="text-xs leading-relaxed text-white/55">{description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Accordion>

          <Accordion title="Aplikasi 1 · pertumbuhan eksponensial" eyebrow="Bagian 3 · faktor lebih besar dari satu" icon={<ArrowUpRight className="h-5 w-5" />} tone="emerald">
            <ColorCard tone="emerald">
              <p className="font-body text-sm leading-relaxed text-emerald-50/85">Gunakan model ini ketika kuantitas bertambah dengan persentase tetap dari nilai sebelumnya: populasi, pembiakan sel, atau bunga majemuk.</p>
              <Formula tone="emerald">y=b\cdot(1+r)^t</Formula>
              <div className="grid gap-3 sm:grid-cols-3 font-body text-xs text-white/70">
                <span><strong className="text-emerald-100">b</strong> = jumlah awal</span>
                <span><strong className="text-emerald-100">r</strong> = laju pertumbuhan</span>
                <span><strong className="text-emerald-100">t</strong> = banyak periode</span>
              </div>
            </ColorCard>
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/5 p-5">
              <div className="mb-3 flex items-center gap-2"><CircleDot className="h-5 w-5 text-emerald-200" /><h2 className="font-display text-lg font-bold text-emerald-100">Contoh · bunga majemuk</h2></div>
              <p className="font-body text-sm leading-relaxed text-white/80">Tabungan awal <strong className="text-white">Rp1.000.000.000,00</strong> mendapat bunga majemuk 6% per tahun. Berapa saldo setelah 10 tahun?</p>
              <Formula tone="emerald">{"y=1.000.000.000\\cdot(1+0{,}06)^{10}=1.000.000.000\\cdot1{,}06^{10}"}</Formula>
              <div className="flex flex-wrap items-center gap-3 font-body text-sm text-white/75"><ArrowUpRight className="h-5 w-5 text-emerald-200" /><span><InlineMath math="1{,}06^{10}\approx1{,}7908477" />, sehingga saldo akhir ≈</span><strong className="rounded-xl bg-emerald-300/15 px-3 py-2 text-emerald-100">Rp1.790.847.700,00</strong></div>
            </div>
          </Accordion>

          <Accordion title="Aplikasi 2 · peluruhan eksponensial" eyebrow="Bagian 4 · faktor antara nol dan satu" icon={<ArrowDownRight className="h-5 w-5" />} tone="violet">
            <ColorCard tone="violet">
              <p className="font-body text-sm leading-relaxed text-violet-50/85">Gunakan model ini ketika kuantitas berkurang secara proporsional: depresiasi kendaraan, efektivitas obat, atau peluruhan radioaktif.</p>
              <Formula tone="violet">{"y=b\\cdot(1-r)^t\\qquad\\text{atau}\\qquad m=m_0\\left(\\frac12\\right)^n"}</Formula>
              <p className="font-body text-xs leading-relaxed text-white/60"><InlineMath math="n=\frac{t}{T}" /> adalah banyaknya waktu paruh. Setiap satu waktu paruh, massa atau aktivitas menjadi setengahnya.</p>
            </ColorCard>
            <div className="rounded-2xl border border-violet-300/20 bg-violet-400/5 p-5">
              <div className="mb-3 flex items-center gap-2"><TrendingDown className="h-5 w-5 text-violet-200" /><h2 className="font-display text-lg font-bold text-violet-100">Contoh · depresiasi mobil</h2></div>
              <p className="font-body text-sm leading-relaxed text-white/80">Harga mobil Rp400.000.000,00 menyusut 12% per tahun. Estimasi harga lima tahun mendatang:</p>
              <Formula tone="violet">{"y=400.000.000\\cdot(1-0{,}12)^5=400.000.000\\cdot0{,}88^5"}</Formula>
              <p className="font-body text-sm text-white/75"><InlineMath math="0{,}88^5\approx0{,}52773" />, sehingga harga ≈ <strong className="text-violet-100">Rp211.092.000,00</strong> atau sekitar <strong className="text-violet-100">Rp211,09 juta</strong>.</p>
            </div>
          </Accordion>

          <Accordion title="Ruang uji pemahaman" eyebrow="Bagian 5 · coba jelaskan dengan kata-katamu" icon={<CheckCircle2 className="h-5 w-5" />} tone="rose">
            <div className="grid gap-4 desktop:grid-cols-3 phone-land:grid-cols-2">
              <ChallengeCard number="1" tone="cyan" question={<><p>Diketahui kurva <InlineMath math="y=b\cdot a^x" /> melalui titik <InlineMath math="(0,5)" /> dan <InlineMath math="(3,40)" />. Tentukan <InlineMath math="b" />, <InlineMath math="a" />, dan persamaannya.</p></>} answer={<><p>Dari <InlineMath math="x=0" />, diperoleh <InlineMath math="b=5" />. Lalu <InlineMath math="40=5a^3" />, sehingga <InlineMath math="a^3=8" /> dan <InlineMath math="a=2" />.</p><Formula>y=5\cdot2^x</Formula></>} />
              <ChallengeCard number="2" tone="violet" question={<p>Aktivitas Iodium-131 adalah 16 mCi. Waktu paruhnya 8 hari. Berapa sisa aktivitas setelah 32 hari?</p>} answer={<><p>Empat waktu paruh berlalu: <InlineMath math="n=\frac{32}{8}=4" />.</p><Formula>{"m=16\\left(\\frac12\\right)^4=1\\text{ mCi}"}</Formula></>} />
              <ChallengeCard number="3" tone="amber" question={<p>Mengapa kurva <InlineMath math="y=2^x" /> tidak pernah memotong garis <InlineMath math="y=0" />? Jelaskan berdasarkan definisi pemangkatan.</p>} answer={<p>Untuk setiap bilangan real <InlineMath math="x" />, <InlineMath math="2^x" /> selalu positif. Nilainya dapat mendekati nol ketika <InlineMath math="x" /> semakin negatif, tetapi tidak pernah sama dengan nol.</p>} />
            </div>
            <ColorCard tone="rose">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-rose-200" />
                <p className="font-body text-sm leading-relaxed text-rose-50/85"><strong className="text-rose-100">Pesan untuk guru:</strong> minta siswa menyebutkan faktor pengali sebelum menulis rumus. Jika faktornya lebih dari 1, pikirkan pertumbuhan; jika di antara 0 dan 1, pikirkan peluruhan.</p>
              </div>
            </ColorCard>
          </Accordion>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-center font-body text-xs text-white/45">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Fungsi kontinu: a &gt; 0, a ≠ 1</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Basis negatif: x − h bilangan bulat</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">h menggeser mendatar · k menggeser vertikal</span>
        </div>
      </main>
    </div>
  );
};

export default SmaFungsiEksponenPage;