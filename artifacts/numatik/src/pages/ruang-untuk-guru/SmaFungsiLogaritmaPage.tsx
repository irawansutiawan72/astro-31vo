import { useState, type ReactNode } from "react";
import { BookOpen, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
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
  cyan: "border-cyan-300/25 bg-cyan-300/[.07]",
  amber: "border-amber-300/25 bg-amber-300/[.07]",
  emerald: "border-emerald-300/25 bg-emerald-300/[.07]",
  violet: "border-violet-300/25 bg-violet-300/[.07]",
  rose: "border-rose-300/25 bg-rose-300/[.07]",
};

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-50">
    {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/55">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const Tip = ({ children }: { children: ReactNode }) => (
  <blockquote className="rounded-2xl border-l-4 border-amber-300 bg-amber-200/[.07] px-4 py-3 font-body text-sm leading-relaxed text-amber-50/90">
    <span className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200">
      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Catatan penting
    </span>
    {children}
  </blockquote>
);

const Example = ({ level, tone, question, steps, answer }: {
  level: string;
  tone: Tone;
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
}) => (
  <article className={`overflow-hidden rounded-3xl border ${toneCard[tone]}`}>
    <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
      <h3 className="font-display text-lg font-extrabold text-white">Contoh {level}</h3>
      <span className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-200">{level}</span>
    </header>
    <div className="grid gap-3 p-3 sm:p-4">
      <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.08] p-4">
        <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Soal</p>
        <div className="font-body text-sm leading-relaxed text-amber-50/95">{question}</div>
      </div>
      <div className="rounded-2xl border border-cyan-200/15 bg-[#071326]/75 p-4">
        <p className="mb-3 font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">Pembahasan langkah demi langkah</p>
        <ol className="space-y-3">
          {steps.map((step, index) => (
            <li key={index} className="grid grid-cols-[1.5rem_1fr] gap-2 text-sm leading-relaxed text-slate-200">
              <span className="grid h-6 w-6 place-items-center rounded-lg bg-cyan-200/10 font-display text-xs font-black text-cyan-100">{index + 1}</span>
              <div>{step}</div>
            </li>
          ))}
        </ol>
        <p className="mt-3 border-t border-cyan-100/10 pt-3 font-body text-sm font-bold leading-relaxed text-white">{answer}</p>
      </div>
    </div>
  </article>
);

const SectionHeading = ({ number, title, summary }: { number: string; title: string; summary: string }) => (
  <div className="mb-6 flex gap-4">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/10 font-display font-black text-cyan-100">{number}</span>
    <div>
      <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/70">Ringkasan intisari</p>
      <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">{summary}</p>
    </div>
  </div>
);

const GraphLab = () => {
  const [base, setBase] = useState(2);
  const [baseCaseId, setBaseCaseId] = useState<LogBaseCaseId>("growth");
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const xMin = -8;
  const xMax = 8;
  const yMin = -10;
  const yMax = 10;
  const plotLeft = 68;
  const plotTop = 24;
  const plotWidth = 474;
  const plotHeight = 288;
  const plotBottom = plotTop + plotHeight;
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
  const reset = () => { setBase(2); setBaseCaseId("growth"); setH(0); setK(0); };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(47,28,69,.82),rgba(8,19,38,.98))]" aria-labelledby="graph-lab-title">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100/70">Lab grafik logaritma</p>
          <h3 id="graph-lab-title" className="font-display text-lg font-extrabold text-white">Geser basis dan perubahannya, amati asimtot tegak!</h3>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Atur ulang</button>
      </header>
      <div className="p-3 sm:p-5">
        <div className="function-logarithm-lab-frame">
          <svg viewBox="0 0 560 360" role="img" aria-label={`Grafik fungsi logaritma basis ${baseText}, asimtot x = ${h}`} className="h-auto max-h-[34vh] w-full rounded-2xl border border-slate-300 bg-white">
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
              <div className="rounded-2xl border border-violet-200/15 bg-violet-200/[.04] p-4">
                <Formula math={`f(x)=\\log_{${baseMath}}(${argument})${verticalExpression}`} label="Rumus umum dan transformasi" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                  Grafik logaritma adalah invers dari grafik eksponen. Untuk <InlineMath math="a>1" />, kurva naik dan makin landai saat basis membesar; untuk <InlineMath math="0<a<1" />, kurva turun. Titik acuan <InlineMath math="(h+1,k)" /> dan asimtot <InlineMath math={`x=${h}`} />.
                </p>

                <fieldset className="mt-5">
                  <legend className="mb-2 font-display text-sm font-bold text-white">Pilih kasus basis a</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {logBaseCases.map((baseCase) => (
                      <button
                        key={baseCase.id}
                        type="button"
                        aria-pressed={baseCase.id === baseCaseId}
                        onClick={() => {
                          setBaseCaseId(baseCase.id);
                          setBase(baseCase.initial);
                        }}
                        className={`rounded-xl border p-3 text-left transition ${baseCase.id === baseCaseId ? "border-violet-300/60 bg-violet-300/15" : "border-white/10 bg-white/[.03] hover:bg-white/[.08]"}`}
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

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Titik acuan", "(h+1,k)", "Saat x=h+1, nilai fungsi adalah k."],
                  ["Asimtot tegak", "x=h", "Grafik mendekati garis x=h."],
                  ["Domain", "(h,\\infty)", "Argumen logaritma harus positif."],
                ].map(([title, formula, description]) => (
                  <div key={title} className="rounded-xl border border-white/10 bg-white/[.04] p-3">
                    <p className="text-xs font-bold text-white/55">{title}</p>
                    <p className="my-2 font-display text-xl font-black text-violet-100"><InlineMath math={formula} /></p>
                    <p className="text-xs leading-relaxed text-slate-300">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ModelLab = () => {
  const [model, setModel] = useState<"ph" | "noise" | "quake" | "population">("ph");
  const [value, setValue] = useState(7);

  const models = {
    ph: { label: "pH larutan", unit: "pH", min: 0, max: 14, step: 0.1, formula: `pH=-\\log[H^+]`, info: `${value <= 7 ? "Asam/netral: " : "Basa: "}`, result: value === 7 ? "larutan netral" : value < 7 ? "larutan bersifat asam" : "larutan bersifat basa" },
    noise: { label: "Tingkat bunyi", unit: "dB", min: 0, max: 140, step: 1, formula: `L=10\\log(I/I_0)`, info: `${value >= 85 ? "Perlu perlindungan pendengaran." : "Masih relatif aman untuk paparan singkat."}`, result: `${(10 ** (value / 10)).toFixed(0)} unit intensitas relatif` },
    quake: { label: "Skala gempa", unit: "Mw", min: 1, max: 9, step: 0.1, formula: `M_w=\\log(A/A_0)`, info: `${value >= 7 ? "Gempa besar, dampak luas." : value >= 5 ? "Gempa sedang; dapat dirasakan luas." : "Gempa relatif kecil."}`, result: `nilai logaritma skala: ${value.toFixed(1)}; amplitudo relatif sekitar ${10 ** value}` },
    population: { label: "Waktu populasi", unit: "tahun", min: 1, max: 50, step: 1, formula: `t=\\frac{\\log(P/P_0)}{\\log(1+r)}`, info: "Contoh dengan pertumbuhan r = 5% per tahun.", result: `${(Math.log(2) / Math.log(1.05)).toFixed(1)} tahun untuk dua kali lipat` },
  };
  const active = models[model];

  return (
    <section className="overflow-hidden rounded-[2rem] border border-emerald-200/20 bg-[linear-gradient(145deg,rgba(11,70,62,.75),rgba(8,19,38,.98))]" aria-labelledby="model-lab-title">
      <header className="border-b border-white/10 px-5 py-4">
        <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-emerald-100/70">Laboratorium model nyata</p>
        <h3 id="model-lab-title" className="font-display text-lg font-extrabold text-white">Logaritma mengubah angka besar jadi mudah dibaca</h3>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[.8fr_1.2fr]">
        <div className="grid grid-cols-2 gap-2">
          {([
            ["ph", "pH"],
            ["noise", "Bunyi"],
            ["quake", "Gempa"],
            ["population", "Populasi"],
          ] as const).map(([valueKey, label]) => (
            <button key={valueKey} type="button" aria-pressed={model === valueKey} onClick={() => { setModel(valueKey); setValue(valueKey === "ph" ? 7 : valueKey === "noise" ? 60 : valueKey === "quake" ? 5 : 10); }} className={`min-h-12 rounded-xl border px-3 py-2 font-body text-xs font-bold transition-colors ${model === valueKey ? "border-emerald-200/60 bg-emerald-300/20 text-white" : "border-white/10 bg-white/[.03] text-slate-300 hover:bg-white/[.08]"}`}>
              {label}
            </button>
          ))}
          <label className="col-span-2 mt-2 block rounded-xl border border-white/10 bg-white/[.035] p-3">
            <span className="flex justify-between font-body text-xs text-slate-200"><span>Nilai model</span><strong className="text-emerald-100">{value} {active.unit}</strong></span>
            <input type="range" min={active.min} max={active.max} step={active.step} value={value} onChange={(event) => setValue(Number(event.target.value))} aria-label={active.label} className="mt-3 h-2 w-full accent-emerald-300" />
          </label>
        </div>
        <div className="rounded-2xl border border-emerald-100/15 bg-[#071326]/80 p-4">
          <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-emerald-100/70">{active.label}</p>
          <Formula math={active.formula} />
          <p className="mt-3 font-body text-sm text-slate-200">{active.info}</p>
          <p className="mt-2 rounded-xl border border-white/10 bg-white/[.04] px-3 py-2 font-body text-sm font-bold text-emerald-100">{active.result}</p>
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
      <header className="log-enter relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(12,72,84,.95),rgba(17,24,48,.97)_58%,rgba(74,38,88,.94))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-100/20 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Buku Animasi Matematika SMA
          </span>
          <h1 className="max-w-3xl font-display text-3xl font-black tracking-tight text-white sm:text-5xl">Fungsi Logaritma</h1>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slate-200 sm:text-base">
            Saat angka melesat sangat besar atau sangat kecil, logaritma datang untuk menyederhanakannya. Mari kita baca hubungan eksponen, amati grafik, dan temukan kegunaan logaritma dalam kehidupan nyata.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["hubungan eksponen", "sifat logaritma", "grafik & asimtot", "empat model nyata"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 font-body text-[11px] font-bold text-slate-100">{item}</span>)}
          </div>
        </div>
        <Sparkles className="absolute bottom-7 right-9 h-8 w-8 animate-pulse text-amber-200" aria-hidden="true" />
      </header>

      <div className="log-enter space-y-12" style={{ animationDelay: ".08s" }}>
        <section>
          <SectionHeading number="01" title="Logaritma dan eksponen saling membalik" summary="Eksponen menjawab hasil pemangkatan, sedangkan logaritma mencari pangkat atau eksponen yang membuat hasil itu terjadi." />
          <Formula math={`b^x=m\\quad\\Longleftrightarrow\\quad \\log_b m=x`} label="Aturan pasangan terbalik" />
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Ubahlah <InlineMath math="3^4=81" /> ke bentuk logaritma dan tentukan nilai <InlineMath math="\log_5 125" />.</>}
              steps={[<>Bentuk pangkat <InlineMath math="3^4=81" /> memiliki basis <InlineMath math="3" /> dan pangkat <InlineMath math="4" />.</>, <>Tulis logaritma: <InlineMath math="\log_3 81=4" />.</>, <>Karena <InlineMath math="5^3=125" />, maka <InlineMath math="\log_5 125=3" />.</>]}
              answer={<>Hasilnya <InlineMath math="\log_3 81=4" /> dan <InlineMath math="\log_5 125=3" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Jika <InlineMath math="\log_2 x=5" />, tentukan nilai <InlineMath math="x" /> dan <InlineMath math="\log_2(x/4)" />.</>}
              steps={[<>Ubah ke bentuk eksponen: <InlineMath math="x=2^5=32" />.</>, <>Gunakan sifat pembagian: <InlineMath math="\log_2(x/4)=\log_2x-\log_24" />.</>, <>Substitusi <InlineMath math="\log_2x=5" /> dan <InlineMath math="\log_24=2" />.</>]}
              answer={<>Nilainya <InlineMath math="x=32" /> dan <InlineMath math="\log_2(32/4)=5-2=3" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Selesaikan <InlineMath math="\log_3(2x-1)=2" /> dan pastikan solusi memenuhi syarat logaritma.</>}
              steps={[<>Ubah ke eksponen: <InlineMath math="2x-1=3^2=9" />.</>, <>Selesaikan persamaan: <InlineMath math="2x=10" /> dan <InlineMath math="x=5" />.</>, <>Syarat numerus: <InlineMath math="2x-1>0" />. Untuk <InlineMath math="x=5" />, nilai numerus adalah <InlineMath math="9>0" />.</>]}
              answer={<>Solusinya <InlineMath math="x=5" /> dan memenuhi syarat numerus.</>} />
          </div>
        </section>

        <section>
          <SectionHeading number="02" title="Sifat-sifat logaritma" summary="Sifat logaritma mengubah perkalian menjadi penjumlahan, pembagian menjadi pengurangan, dan pangkat menjadi perkalian." />
          <div className="grid gap-3 md:grid-cols-2">
            <Formula math={`\\log_b(MN)=\\log_bM+\\log_bN`} />
            <Formula math={`\\log_b\\left({M\\over N}\\right)=\\log_bM-\\log_bN`} />
            <Formula math={`\\log_b(M^n)=n\\log_bM`} />
            <Formula math={`\\log_bN={\\log_aN\\over\\log_ab},\\qquad \\log_bb=1,\\qquad \\log_b1=0`} />
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="emerald" level="Mudah" question={<>Sederhanakan <InlineMath math="\log_2 8+\log_2 4" />.</>}
              steps={[<>Gunakan sifat perkalian logaritma: <InlineMath math="\log_2(8\cdot4)=\log_2 32" />.</>, <>Tulis <InlineMath math="32=2^5" />.</>, <>Dengan definisi logaritma, <InlineMath math="\log_232=5" />.</>]}
              answer={<>Nilainya <InlineMath math="5" />.</>} />
            <Example tone="violet" level="Sedang" question={<>Nyatakan <InlineMath math="\log_3(27x^2/y)" /> dalam penjumlahan dan pengurangan logaritma.</>}
              steps={[<>Pisahkan pembilang dan penyebut: <InlineMath math="\log_327+\log_3x^2-\log_3y" />.</>, <>Nilai <InlineMath math="\log_327=3" /> dan <InlineMath math="\log_3x^2=2\log_3x" />.</>, <>Gabungkan hasilnya.</>]}
              answer={<>Hasilnya <InlineMath math="3+2\log_3x-\log_3y" />, dengan syarat <InlineMath math="x>0" /> dan <InlineMath math="y>0" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Jika <InlineMath math="\log 2=a" /> dan <InlineMath math="\log 3=b" />, nyatakan <InlineMath math="\log 72" /> dalam <InlineMath math="a" /> dan <InlineMath math="b" />.</>}
              steps={[<>Uraikan <InlineMath math="72=2^3\cdot3^2" />.</>, <>Gunakan sifat perkalian dan pangkat: <InlineMath math="\log72=3\log2+2\log3" />.</>, <>Substitusi <InlineMath math="\log2=a" /> dan <InlineMath math="\log3=b" />.</>]}
              answer={<>Bentuk sederhananya <InlineMath math="3a+2b" />.</>} />
          </div>
          <div className="mt-4"><Tip>Basis, numerus, dan pangkat harus dibaca sesuai perannya. Sifat logaritma tidak boleh dipakai untuk menjumlahkan <InlineMath math="\log_bM+\log_bN" /> tanpa syarat numerus positif.</Tip></div>
        </section>

        <GraphLab />

        <section>
          <SectionHeading number="03" title="Daerah asal, daerah hasil, dan asimtot" summary="Grafik logaritma hanya hidup saat argumennya positif, nilainya bisa menjangkau semua bilangan real, dan mendekati garis tegak tertentu tanpa pernah menyentuhnya." />
          <div className="grid gap-3 md:grid-cols-3">
            <Formula math={`f(x)=\\log_b(x-h)+k`} />
            <Formula math={`D_f=(h,\\infty)`} />
            <Formula math={`R_f=\\mathbb R,\\quad x=h\\text{ adalah asimtot tegak}`} />
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Tentukan daerah asal <InlineMath math="f(x)=\log_2(x-3)" />.</>}
              steps={[<>Syarat numerus: <InlineMath math="x-3>0" />.</>, <>Tambahkan 3 pada kedua ruas: <InlineMath math="x>3" />.</>, <>Daerah hasil tetap semua bilangan real.</>]}
              answer={<>Daerah asal <InlineMath math="(3,\infty)" />, daerah hasil <InlineMath math="\mathbb R" />, dan asimtotnya <InlineMath math="x=3" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Gambarkan informasi utama untuk <InlineMath math="g(x)=\log_{10}(2-x)+1" />.</>}
              steps={[<>Syarat <InlineMath math="2-x>0" /> menghasilkan <InlineMath math="x<2" />.</>, <>Daerah asalnya <InlineMath math="(-\infty,2)" /> dan asimtotnya <InlineMath math="x=2" />.</>, <>Geser grafik dasar satu satuan ke atas oleh <InlineMath math="+1" />.</>]}
              answer={<>Daerah hasil tetap <InlineMath math="\mathbb R" />; satu titik acuan berubah menjadi <InlineMath math="(1,1)" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Tentukan daerah asal <InlineMath math="h(x)=\log_3(4-x^2)" />.</>}
              steps={[<>Syarat numerus <InlineMath math="4-x^2>0" />.</>, <>Uraikan <InlineMath math="(2-x)(2+x)>0" />.</>, <>Nilainya positif ketika <InlineMath math="-2<x<2" />.</>]}
              answer={<>Daerah asalnya <InlineMath math="(-2,2)" />. Grafik memiliki batas-batas tempat numerus mendekati nol, tetapi tidak menyentuh batas itu.</>} />
          </div>
        </section>

        <section>
          <SectionHeading number="04" title="Transformasi grafik" summary="Pergeseran mendatar mengubah tempat asimtot dan daerah asal, sedangkan pergeseran tegak menggeser seluruh kurva. Negatif di depan fungsi membalik grafik." />
          <div className="grid gap-3 md:grid-cols-2">
            <Formula math={`y=a\\log_b(x-h)+k`} />
            <Formula math={`x=h\\text{ asimtot};\\quad D_f=(h,\\infty);\\quad R_f=\\mathbb R`} />
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Bandingkan <InlineMath math="f(x)=\log_2x" /> dengan <InlineMath math="g(x)=\log_2(x-3)+1" />.</>}
              steps={[<>Nilai <InlineMath math="h=3" /> menggeser grafik tiga satuan ke kanan.</>, <>Nilai <InlineMath math="k=1" /> menggeser grafik satu satuan ke atas.</>, <>Titik acuan <InlineMath math="(1,0)" /> berpindah ke <InlineMath math="(4,1)" />.</>]}
              answer={<>Asimtot berpindah dari <InlineMath math="x=0" /> menjadi <InlineMath math="x=3" />.</>} />
            <Example tone="violet" level="Sedang" question={<>Tentukan koordinat titik acuan dan asimtot <InlineMath math="f(x)=2-\log_3(x+2)" />.</>}
              steps={[<>Tulis bentuk dasarnya sebagai <InlineMath math="-\log_3(x+2)+2" />.</>, <>Nilai minus membalik grafik terhadap sumbu mendatar dan <InlineMath math="h=-2" /> menggeser ke kiri.</>, <>Titik <InlineMath math="(1,0)" /> pada grafik dasar dipetakan menjadi <InlineMath math="(-1,2)" />.</>]}
              answer={<>Asimtotnya <InlineMath math="x=-2" /> dan titik acuan baru <InlineMath math="(-1,2)" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Suatu fungsi <InlineMath math="y=a\log_2(x-h)+k" /> melalui <InlineMath math="(2,1)" /> dan <InlineMath math="(6,3)" />, serta asimtotnya <InlineMath math="x=1" />. Tentukan <InlineMath math="a,h,k" />.</>}
              steps={[<>Asimtot <InlineMath math="x=1" /> memberi <InlineMath math="h=1" />.</>, <>Gunakan titik <InlineMath math="(2,1)" />: <InlineMath math="1=a\log_2(1)+k=k" />, sehingga <InlineMath math="k=1" />.</>, <>Gunakan <InlineMath math="(6,3)" />: <InlineMath math="3=a\log_2(5)+1" /> dan perkirakan nilai <InlineMath math="a=2/\log_25" />.</>]}
              answer={<>Fungsinya <InlineMath math="y={2/\log_25}\log_2(x-1)+1" />.</>} />
          </div>
        </section>

        <ModelLab />

        <section>
          <SectionHeading number="05" title="Model kehidupan nyata" summary="Logaritma dipakai saat skala berubah secara perkalian: konsentrasi ion, intensitas bunyi, besaran gempa, dan waktu pertumbuhan populasi." />
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Larutan memiliki <InlineMath math="[H^+]=10^{-4}" /> mol/L. Hitung pH-nya.</>}
              steps={[<>Gunakan <InlineMath math="pH=-\log[H^+]" />.</>, <>Substitusi <InlineMath math="[H^+]=10^{-4}" />.</>, <>Maka <InlineMath math="pH=-(-4)=4" />.</>]}
              answer={<>Larutan memiliki pH 4 dan bersifat asam.</>} />
            <Example tone="amber" level="Sedang" question={<>Suara memiliki tingkat kebisingan 60 dB. Berapa kali intensitas acuan <InlineMath math="I_0" />?</>}
              steps={[<>Gunakan <InlineMath math="60=10\log(I/I_0)" />.</>, <>Bagikan dengan 10: <InlineMath math="6=\log(I/I_0)" />.</>, <>Ubah ke bentuk eksponen: <InlineMath math="I/I_0=10^6" />.</>]}
              answer={<>Intensitasnya satu juta kali intensitas acuan.</>} />
            <Example tone="rose" level="Sulit" question={<>Populasi tumbuh 5% per tahun. Berapa waktu perkiraan agar populasi menjadi dua kali lipat?</>}
              steps={[<>Gunakan <InlineMath math="P=P_0(1+r)^t" /> dengan <InlineMath math="r=0.05" /> dan <InlineMath math="P/P_0=2" />.</>, <>Ambil logaritma: <InlineMath math="\log2=t\log(1.05)" />.</>, <>Maka <InlineMath math="t=\log2/\log1.05" />.</>]}
              answer={<>Perkiraan waktunya sekitar <InlineMath math="14.2" /> tahun.</>} />
          </div>
          <div className="mt-4"><Tip>Gunakan satuan yang konsisten. Pada skala gempa dan bunyi, kenaikan linear pada skala logaritma dapat berarti perubahan perkalian yang sangat besar pada intensitas.</Tip></div>
        </section>

        <section className="rounded-3xl border border-emerald-100/15 bg-[linear-gradient(120deg,rgba(6,78,59,.22),rgba(10,20,37,.9))] p-5 sm:p-7">
          <h2 className="font-display text-2xl font-extrabold text-emerald-100">Siap menjawab tantangan berikutnya?</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">Eksponen ↔ logaritma</p><p className="mt-1 text-sm text-slate-300">Keduanya saling membalik.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">Grafik punya batas</p><p className="mt-1 text-sm text-slate-300">Numerus harus positif dan ada asimtot tegak.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">Skala nyata</p><p className="mt-1 text-sm text-slate-300">Gunakan logaritma untuk membandingkan perubahan besar.</p></div>
          </div>
        </section>
      </div>
    </main>
  </div>
);

export default SmaFungsiLogaritmaPage;
