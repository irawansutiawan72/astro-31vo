import { useState, type ReactNode } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Tone = "cyan" | "amber" | "emerald" | "violet" | "rose";
type LogBaseCaseId = "growth" | "decay";

const logBaseCases = [
  { id: "growth", title: "a > 1", description: "Kurva naik", initial: 2 },
  { id: "decay", title: "0 < a < 1", description: "Kurva turun", initial: 0.5 },
] as const;

const toneCard: Record<Tone, string> = {
  cyan: "border-cyan-400/50 bg-cyan-950",
  amber: "border-amber-400/50 bg-amber-950",
  emerald: "border-emerald-400/50 bg-emerald-950",
  violet: "border-violet-400/50 bg-violet-950",
  rose: "border-rose-400/50 bg-rose-950",
};

const toTeacherLogNotation = (math: string) => {
  let result = "";
  let cursor = 0;

  while (cursor < math.length) {
    const logIndex = math.indexOf("\\log_", cursor);
    if (logIndex < 0) return result + math.slice(cursor);

    result += math.slice(cursor, logIndex);
    const baseStart = logIndex + "\\log_".length;
    if (math[baseStart] === "{") {
      let depth = 1;
      let baseEnd = baseStart + 1;
      while (baseEnd < math.length && depth > 0) {
        if (math[baseEnd] === "{") depth += 1;
        if (math[baseEnd] === "}") depth -= 1;
        baseEnd += 1;
      }

      if (depth === 0) {
        result += `{}^{${math.slice(baseStart + 1, baseEnd - 1)}}\\log `;
        cursor = baseEnd;
        continue;
      }
    } else if (baseStart < math.length) {
      const baseEnd = math[baseStart] === "\\"
        ? (() => {
            let end = baseStart + 1;
            while (/[A-Za-z]/.test(math[end] ?? "")) end += 1;
            return end;
          })()
        : baseStart + 1;
      result += `{}^{${math.slice(baseStart, baseEnd)}}\\log `;
      cursor = baseEnd;
      continue;
    }

    result += "\\log_";
    cursor = baseStart;
  }

  return result;
};

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={toTeacherLogNotation(math)} />;

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="log-formula-panel overflow-x-auto rounded-2xl border border-cyan-200/30 bg-[#071326] px-4 py-3 text-center text-cyan-50">
    {label && <p className="mb-2 inline-block rounded-lg bg-cyan-950 px-3 py-1 text-left font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100">{label}</p>}
    <BlockMath math={toTeacherLogNotation(math)} />
  </div>
);

const Example = ({ level, tone, question, steps, answer }: {
  level: string;
  tone: Tone;
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
}) => (
  <article className={`space-y-3 rounded-2xl border p-4 ${toneCard[tone]}`}>
    <h3 className="font-display text-lg font-extrabold text-white">Contoh {level}</h3>
    <div className="space-y-1 font-body text-sm leading-relaxed text-white">
      <p className="font-bold text-amber-200">Soal</p>
      <div>{question}</div>
    </div>
    <div className="space-y-1">
      <p className="font-body text-xs font-black uppercase tracking-[.18em] text-cyan-200">Pembahasan langkah demi langkah</p>
      <ol className="list-decimal space-y-1 pl-5 font-body text-sm leading-relaxed text-slate-100">
        {steps.map((step, index) => <li key={index} className="pl-1">{step}</li>)}
      </ol>
    </div>
    <p className="border-t border-white/20 pt-3 font-body text-sm font-bold leading-relaxed text-emerald-100">{answer}</p>
  </article>
);

const SectionHeading = ({ number, title, summary }: { number: string; title: string; summary: string }) => (
  <div className="mb-6 flex gap-4">
    <div className="min-w-0 flex-1 rounded-2xl border border-cyan-300/40 bg-cyan-950 p-4">
      <div className="flex items-start gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan-800 font-display text-sm font-black text-white">{number}</span>
        <div>
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
          <p className="mt-2 font-body text-sm leading-relaxed text-cyan-100">{summary}</p>
        </div>
      </div>
    </div>
  </div>
);

type FunctionGraphKind = "exponential" | "exponential-base-third" | "log-base-3" | "log-base-third";

const FunctionGraph = ({ kind }: { kind: FunctionGraphKind }) => {
  const isExponential = kind === "exponential" || kind === "exponential-base-third";
  const bounds = isExponential
    ? { xMin: -2.2, xMax: 2.2, yMin: -1, yMax: 10 }
    : { xMin: 0, xMax: 10, yMin: -2.5, yMax: 2.5 };
  const plot = { left: 54, top: 18, width: 430, height: 250 };
  const toSvgX = (x: number) => plot.left + ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * plot.width;
  const toSvgY = (y: number) => plot.top + ((bounds.yMax - y) / (bounds.yMax - bounds.yMin)) * plot.height;
  const evaluate = (x: number) => {
    if (isExponential) return kind === "exponential" ? 3 ** x : (1 / 3) ** x;
    const value = Math.log(x) / Math.log(3);
    return kind === "log-base-3" ? value : -value;
  };
  const startX = isExponential ? bounds.xMin : 0.07;
  const curve = Array.from({ length: 241 }, (_, index) => {
    const x = startX + ((bounds.xMax - startX) * index) / 240;
    const y = evaluate(x);
    return y >= bounds.yMin && y <= bounds.yMax ? `${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}` : null;
  }).filter((point): point is string => point !== null);
  const xTicks = isExponential ? [-2, -1, 0, 1, 2] : [0, 1, 3, 9];
  const yTicks = isExponential ? [0, 1, 3, 6, 9] : [-2, -1, 0, 1, 2];
  const markedPoints: [number, number][] = isExponential
    ? kind === "exponential"
      ? [[-2, 1 / 9], [-1, 1 / 3], [0, 1], [1, 3], [2, 9]]
      : [[-2, 9], [-1, 3], [0, 1], [1, 1 / 3], [2, 1 / 9]]
    : kind === "log-base-3"
      ? [[1 / 9, -2], [1 / 3, -1], [1, 0], [3, 1], [9, 2]]
      : [[1 / 9, 2], [1 / 3, 1], [1, 0], [3, -1], [9, -2]];
  const title = kind === "exponential"
    ? <>Grafik fungsi <InlineMath math="y=3^x" /></>
    : kind === "exponential-base-third"
      ? <>Grafik fungsi <InlineMath math="y=\left(\frac{1}{3}\right)^x" /></>
      : kind === "log-base-3"
        ? <>Grafik fungsi <InlineMath math="y=\log_3 x" /></>
        : <>Grafik fungsi <InlineMath math="y=\log_{\frac{1}{3}}x" /></>;
  const ariaLabel = kind === "exponential"
    ? "Grafik fungsi eksponen y sama dengan tiga pangkat x"
    : kind === "exponential-base-third"
      ? "Grafik fungsi eksponen basis sepertiga"
      : kind === "log-base-3"
        ? "Grafik fungsi logaritma basis tiga"
        : "Grafik fungsi logaritma basis sepertiga";

  return (
    <figure className="space-y-2 rounded-2xl border border-cyan-300/40 bg-cyan-950 p-3 sm:p-4">
      <figcaption className="font-display text-sm font-bold text-cyan-100">{title}</figcaption>
      <svg viewBox="0 0 520 300" role="img" aria-label={ariaLabel} className="h-auto w-full rounded-xl bg-white">
        <rect width="520" height="300" fill="#fff" />
        {yTicks.map((value) => (
          <g key={`y-${value}`}>
            <line x1={plot.left} x2={plot.left + plot.width} y1={toSvgY(value)} y2={toSvgY(value)} stroke="#dbe4ee" />
            <text x={plot.left - 10} y={toSvgY(value) + 4} textAnchor="end" fill="#334155" fontSize="12">{value}</text>
          </g>
        ))}
        {xTicks.map((value) => (
          <g key={`x-${value}`}>
            <line x1={toSvgX(value)} x2={toSvgX(value)} y1={plot.top} y2={plot.top + plot.height} stroke="#e2e8f0" />
            <text x={toSvgX(value)} y={plot.top + plot.height + 20} textAnchor="middle" fill="#334155" fontSize="12">{value}</text>
          </g>
        ))}
        <line x1={plot.left} x2={plot.left + plot.width} y1={toSvgY(0)} y2={toSvgY(0)} stroke="#334155" strokeWidth="1.5" />
        <line
          x1={toSvgX(0)}
          x2={toSvgX(0)}
          y1={plot.top}
          y2={plot.top + plot.height}
          stroke={isExponential ? "#334155" : "#e11d48"}
          strokeWidth="1.5"
          strokeDasharray={isExponential ? undefined : "6 5"}
        />
        <polyline points={curve.join(" ")} fill="none" stroke="#0284c7" strokeWidth="3" strokeLinejoin="round" />
        {markedPoints.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={toSvgX(x)} cy={toSvgY(y)} r="4" fill="#e11d48" stroke="#fff" strokeWidth="1.5" />
        ))}
        <text x={plot.left + plot.width - 4} y={plot.top + plot.height + 39} textAnchor="end" fill="#334155" fontSize="12">x</text>
        <text x={plot.left - 28} y={plot.top + 6} fill="#334155" fontSize="12">y</text>
        {!isExponential && <text x={plot.left + 5} y={plot.top + 14} fill="#be123c" fontSize="11">x = 0</text>}
      </svg>
    </figure>
  );
};

type InversePairKind = "growth" | "decay";

const InversePairGraph = ({ kind }: { kind: InversePairKind }) => {
  const bounds = { min: -2.5, max: 9.5 };
  const plot = { left: 54, top: 14, size: 350 };
  const toSvgX = (x: number) => plot.left + ((x - bounds.min) / (bounds.max - bounds.min)) * plot.size;
  const toSvgY = (y: number) => plot.top + ((bounds.max - y) / (bounds.max - bounds.min)) * plot.size;
  const clipId = `inverse-${kind}-plot-clip`;
  const curveDefinitions = kind === "growth"
    ? [
        { id: "exponential", color: "#7c3aed", start: bounds.min, end: 2.15, evaluate: (x: number) => 3 ** x },
        { id: "logarithm", color: "#0891b2", start: 0.05, end: bounds.max, evaluate: (x: number) => Math.log(x) / Math.log(3) },
      ]
    : [
        { id: "exponential", color: "#d97706", start: -2.15, end: bounds.max, evaluate: (x: number) => (1 / 3) ** x },
        { id: "logarithm", color: "#e11d48", start: 0.05, end: bounds.max, evaluate: (x: number) => -Math.log(x) / Math.log(3) },
      ];
  const curvePoints = (start: number, end: number, evaluate: (x: number) => number) =>
    Array.from({ length: 420 }, (_, index) => {
      const x = start + ((end - start) * index) / 419;
      return `${toSvgX(x).toFixed(1)},${toSvgY(evaluate(x)).toFixed(1)}`;
    }).join(" ");
  const ticks = [-2, 0, 2, 4, 6, 8];
  const title = kind === "growth"
    ? <>Basis <InlineMath math="a>1" /></>
    : <>Basis <InlineMath math="0<a<1" /></>;
  const exponentialLabel = kind === "growth"
    ? <InlineMath math="y=3^x" />
    : <InlineMath math="y=\left(\frac{1}{3}\right)^x" />;
  const logarithmLabel = kind === "growth"
    ? <InlineMath math="y=\log_3 x" />
    : <InlineMath math="y=\log_{\frac{1}{3}}x" />;

  return (
    <figure className="space-y-3 rounded-2xl border border-cyan-300/40 bg-cyan-950 p-3 sm:p-4">
      <figcaption className="font-display text-base font-extrabold text-white">{title}</figcaption>
      <svg viewBox="0 0 450 420" role="img" aria-label={kind === "growth" ? "Grafik fungsi eksponen basis tiga dan logaritma basis tiga yang simetris terhadap garis y sama dengan x" : "Grafik fungsi eksponen basis sepertiga dan logaritma basis sepertiga yang simetris terhadap garis y sama dengan x"} className="h-auto w-full rounded-xl bg-white">
        <defs>
          <clipPath id={clipId}>
            <rect x={plot.left} y={plot.top} width={plot.size} height={plot.size} />
          </clipPath>
        </defs>
        <rect width="450" height="420" fill="#fff" />
        {ticks.map((value) => (
          <g key={`grid-${value}`}>
            <line x1={toSvgX(value)} x2={toSvgX(value)} y1={plot.top} y2={plot.top + plot.size} stroke="#e2e8f0" />
            <line x1={plot.left} x2={plot.left + plot.size} y1={toSvgY(value)} y2={toSvgY(value)} stroke="#e2e8f0" />
            <text x={toSvgX(value)} y={plot.top + plot.size + 20} textAnchor="middle" fill="#334155" fontSize="12">{value}</text>
            <text x={plot.left - 10} y={toSvgY(value) + 4} textAnchor="end" fill="#334155" fontSize="12">{value}</text>
          </g>
        ))}
        <line x1={toSvgX(0)} x2={toSvgX(0)} y1={plot.top} y2={plot.top + plot.size} stroke="#334155" strokeWidth="1.5" />
        <line x1={plot.left} x2={plot.left + plot.size} y1={toSvgY(0)} y2={toSvgY(0)} stroke="#334155" strokeWidth="1.5" />
        <line x1={toSvgX(bounds.min)} y1={toSvgY(bounds.min)} x2={toSvgX(bounds.max)} y2={toSvgY(bounds.max)} stroke="#475569" strokeWidth="2" strokeDasharray="7 6" />
        <g clipPath={`url(#${clipId})`}>
          {curveDefinitions.map((curve) => (
            <polyline
              key={curve.id}
              points={curvePoints(curve.start, curve.end, curve.evaluate)}
              fill="none"
              stroke={curve.color}
              strokeWidth="3"
              strokeLinejoin="round"
            />
          ))}
        </g>
        <text x={plot.left + plot.size - 4} y={plot.top + plot.size + 42} textAnchor="end" fill="#334155" fontSize="13">x</text>
        <text x={plot.left - 34} y={plot.top + 6} fill="#334155" fontSize="13">y</text>
        <text x={toSvgX(5.5)} y={toSvgY(5.5) - 8} fill="#475569" fontSize="12">y = x</text>
      </svg>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 font-body text-xs text-cyan-100">
        <li><span className={`mr-2 inline-block h-0.5 w-4 align-middle ${kind === "growth" ? "bg-violet-500" : "bg-amber-500"}`} />{exponentialLabel}</li>
        <li><span className={`mr-2 inline-block h-0.5 w-4 align-middle ${kind === "growth" ? "bg-cyan-500" : "bg-rose-500"}`} />{logarithmLabel}</li>
      </ul>
    </figure>
  );
};

const InverseFunctionsGraph = () => (
  <div className="space-y-3 rounded-2xl border border-cyan-300/40 bg-cyan-950 p-4 sm:p-5">
    <div>
      <h2 className="font-display text-lg font-extrabold text-white">Grafik Fungsi dan Inversnya</h2>
      <p className="mt-1 font-body text-sm leading-relaxed text-cyan-100">
        Kita pisahkan pasangan grafik berdasarkan basisnya. Pada masing-masing gambar, fungsi eksponen dan logaritmanya saling mencerminkan terhadap garis <InlineMath math="y=x" />.
      </p>
    </div>
    <div className="grid gap-4 lg:grid-cols-2">
      <InversePairGraph kind="growth" />
      <InversePairGraph kind="decay" />
    </div>
  </div>
);

const GraphLab = () => {
  const [base, setBase] = useState(2);
  const [baseCaseId, setBaseCaseId] = useState<LogBaseCaseId>("growth");
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const [magnification, setMagnification] = useState(1);
  const xMin = -8;
  const xMax = 8;
  const yMin = -10;
  const yMax = 10;
  const plotLeft = 68;
  const plotTop = 24;
  const plotWidth = 474;
  const plotHeight = 288;
  const plotBottom = plotTop + plotHeight;
  const viewBoxWidth = 560 / magnification;
  const viewBoxHeight = 360 / magnification;
  const viewBoxX = (560 - viewBoxWidth) / 2;
  const viewBoxY = (360 - viewBoxHeight) / 2;
  const toSvgX = (x: number) => plotLeft + ((x - xMin) / (xMax - xMin)) * plotWidth;
  const toSvgY = (y: number) => plotTop + ((yMax - y) / (yMax - yMin)) * plotHeight;
  const points = Array.from({ length: 241 }, (_, index) => {
    const exponent = -6 + (12 * index) / 240;
    const x = h + Math.pow(base, exponent);
    const y = exponent + k;
    return x >= xMin && x <= xMax && y >= yMin && y <= yMax
      ? `${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`
      : null;
  }).filter((point): point is string => point !== null);
  const baseMath = baseCaseId === "decay" ? `\\frac{1}{${Math.round(1 / base)}}` : String(base);
  const baseText = baseCaseId === "decay" ? `1/${Math.round(1 / base)}` : String(base);
  const argument = h > 0 ? `x-${h}` : h < 0 ? `x+${Math.abs(h)}` : "x";
  const verticalExpression = k > 0 ? `+${k}` : k < 0 ? String(k) : "";
  const reset = () => { setBase(2); setBaseCaseId("growth"); setH(0); setK(0); setMagnification(1); };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-300/40 bg-gradient-to-br from-violet-950 via-slate-950 to-indigo-950" aria-labelledby="graph-lab-title">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100/70">Lab grafik logaritma</p>
          <h3 id="graph-lab-title" className="font-display text-lg font-extrabold text-white">Geser basis dan perubahannya, amati asimtot tegak!</h3>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-violet-300/40 bg-slate-900 px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-slate-800 focus:outline-none focus-visible:ring-2"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Atur ulang</button>
      </header>
      <div className="p-3 sm:p-5">
        <div className="function-logarithm-lab-frame">
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-violet-300/30 bg-slate-900 px-3 py-2">
            <span className="font-body text-xs font-semibold text-slate-100">Perbesar grafik</span>
            <button type="button" aria-label="Perkecil grafik" title="Perkecil grafik" disabled={magnification <= 1} onClick={() => setMagnification((value) => Math.max(1, value - 0.5))} className="rounded-lg border border-violet-300/30 bg-slate-800 p-2 text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40">
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <input type="range" min="1" max="4" step="0.5" value={magnification} aria-label="Tingkat perbesaran grafik logaritma" onChange={(event) => setMagnification(Number(event.currentTarget.value))} className="w-28 accent-violet-400" />
            <span className="min-w-16 text-center font-body text-xs text-slate-100">{magnification.toFixed(1)}×</span>
            <button type="button" aria-label="Perbesar grafik" title="Perbesar grafik" disabled={magnification >= 4} onClick={() => setMagnification((value) => Math.min(4, value + 0.5))} className="rounded-lg border border-violet-300/30 bg-slate-800 p-2 text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40">
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Atur ulang perbesaran" title="Atur ulang perbesaran" disabled={magnification === 1} onClick={() => setMagnification(1)} className="rounded-lg border border-violet-300/30 bg-slate-800 p-2 text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <svg viewBox={`${viewBoxX} ${viewBoxY} ${viewBoxWidth} ${viewBoxHeight}`} role="img" aria-label={`Grafik fungsi logaritma basis ${baseText}, asimtot x = ${h}, perbesaran ${magnification.toFixed(1)} kali`} className="h-auto max-h-[34vh] w-full rounded-2xl border border-slate-300 bg-white">
            <defs>
              <linearGradient id="logCurveGradient" x1="0" x2="1">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#0891b2" />
              </linearGradient>
              <clipPath id="logPlotClip">
                <rect x={plotLeft} y={plotTop} width={plotWidth} height={plotHeight} />
              </clipPath>
            </defs>
            <rect width="560" height="360" fill="#fff" />
            {Array.from({ length: 17 }, (_, index) => {
              const value = yMin + (index / 16) * (yMax - yMin);
              const y = toSvgY(value);
              return (
                <g key={`y-${index}`}>
                  <line x1={plotLeft} x2={plotLeft + plotWidth} y1={y} y2={y} stroke="#cbd5e1" strokeOpacity=".8" />
                  {index % 4 === 0 && <text x={plotLeft - 8} y={y + 4} textAnchor="end" fill="#475569" fontSize="10">{value}</text>}
                </g>
              );
            })}
            {Array.from({ length: 17 }, (_, index) => {
              const tick = xMin + index;
              const x = toSvgX(tick);
              return (
                <g key={`x-${tick}`}>
                  <line x1={x} x2={x} y1={plotTop} y2={plotBottom} stroke="#cbd5e1" strokeOpacity=".65" />
                  <text x={x} y={plotBottom + 18} textAnchor="middle" fill="#475569" fontSize="10">{tick}</text>
                </g>
              );
            })}
            <line x1={plotLeft} x2={plotLeft + plotWidth} y1={toSvgY(0)} y2={toSvgY(0)} stroke="#334155" strokeOpacity=".9" />
            <line x1={toSvgX(0)} x2={toSvgX(0)} y1={plotTop} y2={plotBottom} stroke="#334155" strokeOpacity=".75" />
            <line x1={toSvgX(h)} x2={toSvgX(h)} y1={plotTop} y2={plotBottom} stroke="#e11d48" strokeWidth="2" strokeDasharray="6 5" />
            <g clipPath="url(#logPlotClip)">
              {points.length > 1 && <polyline points={points.join(" ")} fill="none" stroke="url(#logCurveGradient)" strokeWidth="4" strokeLinecap="round" />}
              <circle cx={toSvgX(h + 1)} cy={toSvgY(k)} r="5" fill="#e11d48" />
            </g>
            <text x={toSvgX(h) + 7} y={plotTop + 14} fill="#be123c" fontSize="10" fontWeight="700">x = {h}</text>
            <text x="548" y={plotBottom + 38} textAnchor="end" fill="#334155" fontSize="11">x</text>
            <text x="30" y={plotTop + 4} fill="#334155" fontSize="11">y</text>
          </svg>
          <div className="function-logarithm-lab-scroll" role="region" aria-label="Kontrol laboratorium grafik logaritma" tabIndex={0}>
            <div className="space-y-4">
              <div className="rounded-2xl border border-violet-300/40 bg-violet-950 p-4">
                <Formula math={`f(x)=\\log_{${baseMath}}(${argument})${verticalExpression}`} label="Rumus umum dan transformasi" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                  Grafik logaritma adalah invers dari grafik eksponen. Untuk <InlineMath math="a>1" />, kurva naik dan makin landai saat basis membesar; untuk <InlineMath math="0<a<1" />, kurva turun. Titik acuan <InlineMath math="(h+1,k)" /> dan asimtot <InlineMath math={`x=${h}`} />.
                </p>

                <fieldset className="mt-5">
                  <legend className="mb-2 font-display text-sm font-bold text-white">Pilih kasus basis a</legend>
                  <div className="space-y-2">
                    {logBaseCases.map((baseCase) => (
                      <button
                        key={baseCase.id}
                        type="button"
                        aria-pressed={baseCase.id === baseCaseId}
                        onClick={() => {
                          setBaseCaseId(baseCase.id);
                          setBase(baseCase.initial);
                        }}
                        className={`rounded-xl border p-3 text-left transition ${baseCase.id === baseCaseId ? "border-violet-200 bg-violet-800" : "border-slate-500 bg-slate-900 hover:bg-slate-800"}`}
                      >
                        <span className="block font-display font-bold text-white">{baseCase.title}</span>
                        <span className="mt-1 block text-xs text-slate-300">{baseCase.description}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label htmlFor="log-basis-range" className="mt-5 block font-display text-sm font-bold text-white">
                  Basis a <span className="text-xl text-violet-200"><InlineMath math={baseMath} /></span>
                </label>
                <input
                  id="log-basis-range"
                  type="range"
                  min="2"
                  max="10"
                  step="1"
                  value={baseCaseId === "decay" ? Math.round(1 / base) : base}
                  onChange={(event) => {
                    const value = Number(event.currentTarget.value);
                    setBase(baseCaseId === "decay" ? 1 / value : value);
                  }}
                  aria-label="Basis grafik logaritma"
                  className="mt-3 h-2 w-full accent-violet-300"
                />
                <div className="mt-2 flex justify-between text-xs text-slate-300">
                  <span>{baseCaseId === "decay" ? "1/2" : "2"}</span>
                  <span>{baseCaseId === "decay" ? "penyebut n" : "bilangan bulat"}</span>
                  <span>{baseCaseId === "decay" ? "1/10" : "10"}</span>
                </div>

                <div className="mt-5 space-y-4">
                  <label className="block font-display text-sm font-bold text-white">
                    Geser kiri / kanan (h): <span className="text-violet-200">{h > 0 ? `+${h}` : h}</span>
                    <input type="range" min="-4" max="4" step="1" value={h} onChange={(event) => setH(Number(event.currentTarget.value))} aria-label="Pergeseran mendatar h" className="mt-3 h-2 w-full accent-violet-300" />
                    <span className="flex justify-between text-xs font-normal text-slate-300"><span>−4 kiri</span><span>0</span><span>+4 kanan</span></span>
                  </label>
                  <label className="block font-display text-sm font-bold text-white">
                    Geser atas / bawah (k): <span className="text-amber-200">{k > 0 ? `+${k}` : k}</span>
                    <input type="range" min="-5" max="5" step="1" value={k} onChange={(event) => setK(Number(event.currentTarget.value))} aria-label="Pergeseran tegak k" className="mt-3 h-2 w-full accent-amber-300" />
                    <span className="flex justify-between text-xs font-normal text-slate-300"><span>−5 bawah</span><span>0</span><span>+5 atas</span></span>
                  </label>
                </div>
              </div>
              <div className="space-y-2 rounded-xl border border-violet-300/40 bg-violet-950 p-3">
                {[
                  ["Titik acuan", "(h+1,k)", "Saat x=h+1, nilai fungsi adalah k."],
                  ["Asimtot tegak", "x=h", "Grafik mendekati garis x=h."],
                  ["Domain", "(h,\\infty)", "Argumen logaritma harus positif."],
                ].map(([title, formula, description], index) => (
                  <p key={title} className={`font-body text-sm leading-relaxed ${index === 0 ? "text-violet-100" : "text-cyan-100"}`}>
                    <strong>{title}:</strong> <span className="font-display text-lg font-black"><InlineMath math={formula} /></span> — {description}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SmaFungsiLogaritmaPage = ({
  prevPath = "/sma/buku-animasi/fungsi-dan-pemodelannya",
}: {
  prevPath?: string;
}) => (
  <div className="sma-function-logarithm-page relative min-h-screen overflow-x-clip gradient-space text-white">
    <Starfield />
    <style>{`
      @keyframes log-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      .log-enter { animation: log-enter .55s cubic-bezier(.2,.7,.2,1) both; }
      @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; transition-duration: .01ms !important; } }
    `}</style>
    <PageNavigation prevPath={prevPath} />
    <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-16 pt-12 md:px-6">
      <header className="log-enter mb-8 rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-cyan-950 via-slate-950 to-purple-950 px-5 py-5 shadow-2xl shadow-black/25 sm:px-8 sm:py-7">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-2xl border border-cyan-300/30 bg-cyan-950 p-4 sm:p-5">
            <h1 className="font-display text-3xl font-black tracking-tight text-white sm:text-5xl">Fungsi Logaritma</h1>
            <p className="mt-2 font-body text-sm leading-relaxed text-indigo-100 sm:text-base">
              Pelajari hubungan logaritma dan eksponen, sifat serta transformasi grafiknya, dan penerapannya dalam kehidupan nyata.
            </p>
          </div>
        </div>
      </header>

      <div className="log-enter space-y-10" style={{ animationDelay: ".08s" }}>
        <section>
          <SectionHeading number="1" title="Grafik Fungsi Logaritma" summary="Grafik fungsi logaritma dapat dipahami dengan menukar masukan dan keluaran pada grafik fungsi eksponen." />
          <div className="space-y-4 rounded-2xl border border-cyan-300/40 bg-cyan-950 p-4 font-body text-sm leading-relaxed text-white">
            <p>Perhatikan grafik fungsi eksponen <InlineMath math="y=3^x" />. Jika masukan <InlineMath math="x=2" />, keluarannya <InlineMath math="y=9" />. Untuk memperoleh fungsi invers, tukar peran <InlineMath math="x" /> dan <InlineMath math="y" />. Persamaan <InlineMath math="x=3^y" /> dapat ditulis sebagai <InlineMath math="y=\log_3 x" />.</p>
            <Formula math={`y=3^x\\quad\\longrightarrow\\quad x=3^y\\quad\\Longleftrightarrow\\quad y=\\log_3 x`} label="Hubungan fungsi dan inversnya" />
            <p>Karena titik <InlineMath math="(2,9)" /> berada pada grafik <InlineMath math="y=3^x" />, titik pasangannya <InlineMath math="(9,2)" /> berada pada grafik <InlineMath math="y=\log_3 x" />. Kedua grafik saling merupakan pencerminan terhadap garis <InlineMath math="y=x" />.</p>
          </div>
        </section>

        <section>
          <SectionHeading number="2" title="Membuat Grafik Fungsi Eksponen dan Logaritma dengan Basis > 1" summary="Kita susun grafik fungsi eksponen dan fungsi logaritmanya dari pasangan titik pada tabel." />
          <div className="space-y-4 rounded-2xl border border-violet-300/40 bg-violet-950 p-4 font-body text-sm leading-relaxed text-white">
            <p>Kita mulai dengan memplot pasangan titik dari tabel fungsi eksponen <InlineMath math="y=3^x" />. Setelah kurvanya terbentuk, pasangan koordinat pada tabel fungsi logaritma diperoleh dengan menukar posisi <InlineMath math="x" /> dan <InlineMath math="y" />. Dengan begitu, kedua grafik dapat dibandingkan pada bidang koordinat yang sama.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-center">
                <caption className="mb-2 text-left font-bold text-cyan-100">Tabel 1 · Fungsi eksponen <InlineMath math="y=3^x" /></caption>
                <thead><tr className="bg-cyan-800 text-white"><th className="border border-cyan-300/50 px-3 py-2">x</th><th className="border border-cyan-300/50 px-3 py-2"><InlineMath math="y=3^x" /></th><th className="border border-cyan-300/50 px-3 py-2">Titik <InlineMath math="(x,y)" /></th></tr></thead>
                <tbody className="bg-slate-950 text-cyan-100">
                  {[
                    ["−2", "\\frac{1}{9}", "\\left(-2,\\frac{1}{9}\\right)"],
                    ["−1", "\\frac{1}{3}", "\\left(-1,\\frac{1}{3}\\right)"],
                    ["0", "1", "(0,1)"],
                    ["1", "3", "(1,3)"],
                    ["2", "9", "(2,9)"],
                  ].map(([x, y, point]) => <tr key={x}><td className="border border-slate-600 px-3 py-2">{x}</td><td className="border border-slate-600 px-3 py-2"><InlineMath math={y} /></td><td className="border border-slate-600 px-3 py-2"><InlineMath math={point} /></td></tr>)}
                </tbody>
              </table>
            </div>
            <FunctionGraph kind="exponential" />
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-center">
                <caption className="mb-2 text-left font-bold text-violet-100">Tabel 2 · Fungsi logaritma <InlineMath math="y=\log_3 x" /></caption>
                <thead><tr className="bg-violet-800 text-white"><th className="border border-violet-300/50 px-3 py-2">x</th><th className="border border-violet-300/50 px-3 py-2"><InlineMath math="y=\log_3 x" /></th><th className="border border-violet-300/50 px-3 py-2">Titik <InlineMath math="(x,y)" /></th></tr></thead>
                <tbody className="bg-slate-950 text-violet-100">
                  {[
                    ["\\frac{1}{9}", "−2", "\\left(\\frac{1}{9},-2\\right)"],
                    ["\\frac{1}{3}", "−1", "\\left(\\frac{1}{3},-1\\right)"],
                    ["1", "0", "(1,0)"],
                    ["3", "1", "(3,1)"],
                    ["9", "2", "(9,2)"],
                  ].map(([x, y, point]) => <tr key={x}><td className="border border-slate-600 px-3 py-2"><InlineMath math={x} /></td><td className="border border-slate-600 px-3 py-2">{y}</td><td className="border border-slate-600 px-3 py-2"><InlineMath math={point} /></td></tr>)}
                </tbody>
              </table>
            </div>
            <FunctionGraph kind="log-base-3" />
            <ol className="list-decimal space-y-2 pl-5 text-cyan-100">
              <li>Pertama, kita letakkan titik-titik dari tabel <InlineMath math="y=3^x" /> pada bidang koordinat, lalu hubungkan dengan kurva halus.</li>
              <li>Berikutnya, kita tukarkan koordinat setiap titik, <InlineMath math="(x,y)" /> menjadi <InlineMath math="(y,x)" />, untuk memperoleh titik-titik grafik <InlineMath math="y=\log_3 x" />. Kita hubungkan titik-titik itu dengan kurva halus juga.</li>
              <li>Sebagai pembanding, kita bayangkan garis <InlineMath math="y=x" />. Kedua grafik tampak saling mencerminkan terhadap garis tersebut, sesuai hubungan fungsi invers.</li>
              <li>Dari grafik logaritma, kita lihat kurva memotong sumbu-<InlineMath math="X" /> di <InlineMath math="(1,0)" />, tidak memotong sumbu-<InlineMath math="Y" />, dan naik saat <InlineMath math="x" /> bergerak ke kanan. Ketika <InlineMath math="x" /> mendekati nol dari kanan, kurva turun tanpa batas.</li>
            </ol>
          </div>
        </section>

        <section>
          <SectionHeading number="3" title="Membuat Grafik Fungsi Eksponen dan Logaritma dengan 0 < Basis < 1" summary="Kita susun grafik fungsi eksponen dan fungsi logaritmanya untuk basis di antara nol dan satu." />
          <div className="space-y-4 rounded-2xl border border-amber-300/40 bg-amber-950 p-4 font-body text-sm leading-relaxed text-white">
            <div className="space-y-3 rounded-xl border border-amber-300/50 p-4">
              <h3 className="font-display text-base font-extrabold text-white">Proses menggambar fungsi eksponen dengan basis <InlineMath math="\frac{1}{3}" /></h3>
              <p>Kita mulai dari <InlineMath math="y=\left(\frac{1}{3}\right)^x" /> dan memilih beberapa nilai <InlineMath math="x" /> agar titik-titiknya mudah dipetakan.</p>
              <ol className="list-decimal space-y-2 pl-5 text-amber-100">
                <li>Untuk <InlineMath math="x=-2,-1,0,1,2" />, kita peroleh nilai <InlineMath math="y=9,3,1,\frac{1}{3},\frac{1}{9}" />.</li>
                <li>Dengan demikian, titik-titik yang kita plot adalah <InlineMath math="(-2,9),(-1,3),(0,1),(1,\frac{1}{3}),(2,\frac{1}{9})" />.</li>
                <li>Kita hubungkan titik-titik itu dengan kurva halus yang menurun dari kiri ke kanan. Kurva tetap di atas sumbu-<InlineMath math="X" /> dan mendekati asimtot mendatar <InlineMath math="y=0" />.</li>
              </ol>
              <FunctionGraph kind="exponential-base-third" />
            </div>
            <p>Tabel berikut memuat nilai-nilai fungsi <InlineMath math="y=\log_{\frac{1}{3}}x" />. Kita gunakan hubungan <InlineMath math="\left(\frac{1}{3}\right)^y=x" /> untuk memeriksa pasangan nilai, lalu menyusun grafiknya.</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] border-collapse text-center">
                <caption className="mb-2 text-left font-bold text-amber-100">Tabel 3 · Nilai fungsi <InlineMath math="y=\log_{\frac{1}{3}}x" /></caption>
                <thead><tr className="bg-amber-800 text-white"><th className="border border-amber-300/50 px-3 py-2">x</th><th className="border border-amber-300/50 px-3 py-2"><InlineMath math="y=\log_{\frac{1}{3}}x" /></th><th className="border border-amber-300/50 px-3 py-2">Titik <InlineMath math="(x,y)" /></th></tr></thead>
                <tbody className="bg-slate-950 text-amber-100">
                  {[
                    ["1", "0", "(1,0)"],
                    ["\\frac{1}{3}", "1", "\\left(\\frac{1}{3},1\\right)"],
                    ["\\frac{1}{9}", "2", "\\left(\\frac{1}{9},2\\right)"],
                    ["3", "−1", "(3,-1)"],
                    ["9", "−2", "(9,-2)"],
                  ].map(([x, y, point]) => <tr key={x}><td className="border border-slate-600 px-3 py-2"><InlineMath math={x} /></td><td className="border border-slate-600 px-3 py-2">{y}</td><td className="border border-slate-600 px-3 py-2"><InlineMath math={point} /></td></tr>)}
                </tbody>
              </table>
            </div>
            <FunctionGraph kind="log-base-third" />
            <ol className="list-[lower-alpha] space-y-2 pl-5 text-amber-100">
              <li>Gambar grafik berdasarkan tabel. Apakah grafiknya naik atau turun?</li>
              <li>Apakah grafik memotong sumbu-<InlineMath math="X" /> atau sumbu-<InlineMath math="Y" />?</li>
              <li>Tentukan domain, range, dan asimtot tegaknya.</li>
              <li>Bandingkan grafik ini dengan <InlineMath math="y=\log_3 x" />. Apa hubungan kedua grafik tersebut?</li>
            </ol>
          </div>
        </section>

        <section>
          <InverseFunctionsGraph />
        </section>

        <GraphLab />

        <section>
          <SectionHeading number="4" title="Sifat-sifat Grafik Fungsi Logaritma" summary="Sifat dasar berikut dapat digunakan untuk membaca grafik tanpa harus menghitung banyak titik." />
          <div className="rounded-2xl border border-cyan-300/40 bg-cyan-950 p-4">
            <ol className="list-decimal space-y-3 pl-5 font-body text-sm leading-relaxed text-cyan-200 marker:text-cyan-300">
              <li>
                Untuk basis <InlineMath math="a>0" /> dan <InlineMath math="a\ne1" />, numerus harus positif. Jadi domainnya <InlineMath math="D_f=(0,\infty)" />, sedangkan range-nya <InlineMath math="R_f=\mathbb R" />.
              </li>
              <li>
                Grafik memotong sumbu-<InlineMath math="X" /> di <InlineMath math="(1,0)" />, karena <InlineMath math="\log_a1=0" />. Grafik juga melalui <InlineMath math="(a,1)" />, karena <InlineMath math="\log_a a=1" />. Grafik tidak memotong sumbu-<InlineMath math="Y" />.
              </li>
              <li>
                Garis <InlineMath math="x=0" /> adalah asimtot tegak. Saat <InlineMath math="x\to0^+" />, nilai fungsi menuju <InlineMath math="-\infty" /> jika <InlineMath math="a>1" />, dan menuju <InlineMath math="+\infty" /> jika <InlineMath math="0<a<1" />.
              </li>
              <li>
                Fungsi kontinu pada domainnya. Grafik naik jika <InlineMath math="a>1" /> dan turun jika <InlineMath math="0<a<1" />.
              </li>
              <li>
                Fungsi <InlineMath math="y=\log_a x" /> merupakan invers dari <InlineMath math="y=a^x" />. Karena itu, kedua grafik merupakan pencerminan terhadap garis <InlineMath math="y=x" />.
              </li>
              <li>
                Hubungan <InlineMath math="\log_{\frac{1}{a}}x=-\log_a x" /> menunjukkan bahwa grafik <InlineMath math="y=\log_{\frac{1}{a}}x" /> adalah pencerminan grafik <InlineMath math="y=\log_a x" /> terhadap sumbu-<InlineMath math="X" />.
              </li>
            </ol>
          </div>
        </section>

        <section>
          <SectionHeading number="5" title="Aplikasi Fungsi Logaritma" summary="Skala logaritma membantu menyatakan besaran yang rentangnya sangat lebar, misalnya tingkat keasaman, intensitas bunyi, dan kekuatan gempa." />
          <div className="space-y-4 rounded-2xl border border-emerald-300/40 bg-emerald-950 p-4 font-body text-sm leading-relaxed text-emerald-100">
            <p>Dalam pengukuran pH, konsentrasi ion hidrogen dinyatakan dalam mol per liter. Nilai pH dihitung dengan <InlineMath math="pH=-\log_{10}[H^+]" />. Karena konsentrasi sering ditulis sebagai bilangan berpangkat sepuluh, logaritma membuat nilainya lebih mudah dibaca.</p>
            <p>Taraf intensitas bunyi menggunakan perbandingan intensitas bunyi <InlineMath math="I" /> terhadap intensitas acuan <InlineMath math="I_0" />. Salah satu bentuk rumusnya adalah <InlineMath math="TI=10\log_{10}\left(\frac{I}{I_0}\right)\,\mathrm{dB}" />.</p>
            <p>Pada skala magnitudo, perbandingan amplitudo terhadap amplitudo acuan juga dinyatakan secara logaritmik. Selisih satu satuan magnitudo berarti amplitudo berbeda sepuluh kali.</p>
          </div>
          <div className="mt-5 space-y-4">
            <Example tone="cyan" level="pH" question={<>Larutan memiliki konsentrasi <InlineMath math="[H^+]=3{,}4\times10^{-5}" /> mol/L. Tentukan pH-nya. Gunakan <InlineMath math="\log_{10}3{,}4\approx0{,}5315" />.</>}
              steps={[<>Gunakan rumus <InlineMath math="pH=-\log_{10}[H^+]" />.</>, <>Substitusikan konsentrasi: <InlineMath math="pH=-\log_{10}(3{,}4\times10^{-5})" />.</>, <>Pisahkan logaritmanya: <InlineMath math="pH=-(\log_{10}3{,}4+\log_{10}10^{-5})=-(0{,}5315-5)" />.</>]}
              answer={<>Jadi, pH larutan kira-kira <InlineMath math="4{,}47" />.</>} />
            <Example tone="amber" level="2.6 · Intensitas bunyi" question={<>Suatu bunyi memiliki intensitas <InlineMath math="6\,000I_0" />. Hitung taraf intensitasnya. Jika taraf intensitas bunyi lain <InlineMath math="90\,\mathrm{dB}" />, berapa kali intensitasnya dibandingkan <InlineMath math="I_0" />?</>}
              steps={[<>Untuk intensitas <InlineMath math="6\,000I_0" />, gunakan <InlineMath math="TI=10\log_{10}(6\,000)" />.</>, <>Uraikan <InlineMath math="6\,000=6\times10^3" /> sehingga <InlineMath math="TI=10(\log_{10}6+3)" />.</>, <>Dengan <InlineMath math="\log_{10}6\approx0{,}7782" />, diperoleh <InlineMath math="TI\approx37{,}78\,\mathrm{dB}" />.</>, <>Untuk <InlineMath math="90\,\mathrm{dB}" />, <InlineMath math="90=10\log_{10}(I/I_0)" />, jadi <InlineMath math="I/I_0=10^9" />.</>]}
              answer={<>Taraf intensitas pertama sekitar <InlineMath math="37{,}78\,\mathrm{dB}" />. Bunyi <InlineMath math="90\,\mathrm{dB}" /> memiliki intensitas satu miliar kali <InlineMath math="I_0" />.</>} />
            <Example tone="violet" level="2.7 · Skala magnitudo" question={<>Amplitudo suatu gempa adalah <InlineMath math="7\,500\,000A_0" />, dengan <InlineMath math="A_0" /> amplitudo acuan. Hitung magnitudonya menggunakan <InlineMath math="M=\log_{10}(A/A_0)" />.</>}
              steps={[<>Substitusikan perbandingan amplitudo: <InlineMath math="M=\log_{10}(7\,500\,000)" />.</>, <>Tuliskan <InlineMath math="7\,500\,000=7{,}5\times10^6" />.</>, <>Maka <InlineMath math="M=\log_{10}7{,}5+6\approx0{,}8751+6" />.</>]}
              answer={<>Magnitudonya kira-kira <InlineMath math="6{,}88" />.</>} />
          </div>
        </section>

        <section>
          <SectionHeading number="6" title="Rangkuman, Tips & Trik" summary="Ringkas kembali sifat grafik logaritma dan gunakan strategi berikut saat membaca grafik atau menyelesaikan soal aplikasi." />
          <div className="space-y-5 rounded-2xl border border-violet-300/40 bg-violet-950 p-4 font-body text-sm leading-relaxed text-white">
            <div>
              <h3 className="mb-2 font-display text-base font-extrabold text-violet-100">Rangkuman</h3>
              <ul className="list-disc space-y-2 pl-5 text-violet-100">
                <li><InlineMath math="y=\log_a x" /> setara dengan <InlineMath math="a^y=x" />, dengan <InlineMath math="a>0" />, <InlineMath math="a\ne1" />, dan <InlineMath math="x>0" />.</li>
                <li>Grafik melalui <InlineMath math="(1,0)" />, memiliki asimtot tegak <InlineMath math="x=0" />, dan range seluruh bilangan real. Grafik naik jika <InlineMath math="a>1" /> serta turun jika <InlineMath math="0<a<1" />.</li>
                <li>Grafik fungsi eksponen dan logaritmanya saling invers serta simetris terhadap <InlineMath math="y=x" />. Mengganti basis <InlineMath math="a" /> menjadi <InlineMath math="\frac{1}{a}" /> mencerminkan grafik logaritma terhadap sumbu-<InlineMath math="X" />.</li>
              </ul>
            </div>
            <div className="border-t border-white/20 pt-4">
              <h3 className="mb-2 font-display text-base font-extrabold text-cyan-100">Tips & Trik</h3>
              <ul className="list-disc space-y-2 pl-5 text-cyan-100">
                <li>Saat menggambar, pilih nilai pangkat yang mudah, buat tabel pasangan titik, lalu hubungkan dengan kurva halus. Untuk grafik invers, tukarkan koordinat setiap titik: <InlineMath math="(x,y)\mapsto(y,x)" />.</li>
                <li>Periksa basis sebelum menentukan arah grafik: basis lebih dari satu menghasilkan grafik naik, sedangkan basis antara nol dan satu menghasilkan grafik turun.</li>
                <li>Untuk soal aplikasi, tulis dulu rumus dan rasio acuannya. Pada bunyi, <InlineMath math="I/I_0=10^{TI/10}" />; pada magnitudo, <InlineMath math="A_1/A_2=10^{M_1-M_2}" />. Untuk pH, jangan lupa tanda negatif pada <InlineMath math="pH=-\log_{10}[H^+]" />.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
);

export default SmaFungsiLogaritmaPage;
