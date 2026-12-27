import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowDown,
  BookOpen,
  Check,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Tone = "cyan" | "amber" | "pink" | "violet";

const toneClasses: Record<Tone, string> = {
  cyan: "border-cyan-200/20 bg-cyan-300/[.06] text-cyan-100",
  amber: "border-amber-200/20 bg-amber-300/[.06] text-amber-100",
  pink: "border-pink-200/20 bg-pink-300/[.06] text-pink-100",
  violet: "border-violet-200/20 bg-violet-300/[.06] text-violet-100",
};

function Formula({ math, tone = "cyan" }: { math: string; tone?: Tone }) {
  return (
    <div className={`sigma-formula overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${toneClasses[tone]}`}>
      <BlockMath math={math} />
    </div>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  children,
}: {
  number: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-6 flex gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-cyan-100/20 bg-cyan-200/10 font-display text-sm font-black text-cyan-100">
        {number}
      </span>
      <div>
        <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/70">
          {eyebrow}
        </p>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">
          {children}
        </p>
      </div>
    </div>
  );
}

function ExampleCard({
  number,
  difficulty,
  title,
  problem,
  children,
  answer,
}: {
  number: number;
  difficulty: string;
  title: string;
  problem: ReactNode;
  children: ReactNode;
  answer: ReactNode;
}) {
  return (
    <article
      className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#111c31]/90 shadow-xl shadow-black/15"
      data-testid={`sigma-example-${number}`}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[.025] px-4 py-4 sm:px-6">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-pink-300 font-display text-sm font-black text-[#311630]">
          {number}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-amber-200">
            Contoh {number} · {difficulty}
          </p>
          <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
            {title}
          </h3>
        </div>
      </div>
      <div className="grid min-w-0 gap-3 p-4 sm:p-6 md:grid-cols-[.85fr_1.15fr] md:items-start">
        <div className="min-w-0 rounded-2xl border border-amber-200/20 bg-amber-300/[.07] p-4">
          <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-amber-200">
            Soal
          </p>
          <div className="font-body text-sm leading-relaxed text-amber-50">{problem}</div>
        </div>
        <div className="min-w-0 rounded-2xl border border-cyan-200/20 bg-cyan-300/[.055] p-4">
          <p className="mb-3 font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">
            Pembahasan langkah demi langkah
          </p>
          <div className="space-y-3 font-body text-sm leading-relaxed text-slate-200">
            {children}
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-200/20 bg-emerald-300/[.08] p-3 font-body text-sm font-semibold text-emerald-100">
            <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="min-w-0">{answer}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

function SigmaMascot() {
  return (
    <div className="sigma-float mx-auto w-full max-w-[19rem] rounded-[2rem] border border-cyan-100/15 bg-[#091426]/75 p-4 shadow-2xl shadow-cyan-950/30">
      <svg
        viewBox="0 0 360 245"
        role="img"
        aria-label="Maskot Sigma ceria menjumlahkan suku-suku berwarna"
        className="w-full"
      >
        <defs>
          <linearGradient id="sigma-mascot-fill" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#67e8f9" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="118" r="95" fill="#0c1a30" stroke="#38bdf8" strokeOpacity=".22" strokeWidth="2" />
        <circle cx="67" cy="52" r="8" fill="#fbbf24" className="sigma-sparkle" />
        <path d="M288 58l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#f9a8d4" className="sigma-sparkle sigma-sparkle-delay" />
        <path d="M117 66h127l-87 48 87 48H117l72-48z" fill="url(#sigma-mascot-fill)" stroke="#d9faff" strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="176" cy="124" rx="8" ry="11" fill="#082033" />
        <ellipse cx="207" cy="124" rx="8" ry="11" fill="#082033" />
        <path d="M179 145q13 13 26 0" fill="none" stroke="#082033" strokeWidth="4" strokeLinecap="round" />
        <circle cx="158" cy="138" r="6" fill="#fb7185" fillOpacity=".8" />
        <circle cx="225" cy="138" r="6" fill="#fb7185" fillOpacity=".8" />
        <path d="M150 177q-17 14-30 4M219 177q17 14 30 4" fill="none" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
        <path d="M140 196q39 23 78 0" fill="none" stroke="#a78bfa" strokeWidth="8" strokeLinecap="round" />
        <text x="180" y="229" fill="#bae6fd" fontSize="13" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
          Sigma siap bantu hitung!
        </text>
      </svg>
      <p className="mt-1 text-center font-body text-xs font-semibold tracking-wide text-cyan-100/80">
        Jumlahkan suku satu per satu, tanpa ketinggalan!
      </p>
    </div>
  );
}

const sections = [
  ["01", "Kenalan dengan simbol", "kenalan"],
  ["02", "Sifat-sifat sigma", "sifat"],
  ["03", "Rumus jumlah dasar", "rumus-dasar"],
  ["04", "Pola barisan dan deret", "pola-deret"],
];

type PlayRule = "odd" | "square" | "alternating";

const playRules: Record<PlayRule, { label: string; math: string; value: (k: number) => number }> = {
  odd: { label: "Bilangan ganjil", math: "2k-1", value: (k) => 2 * k - 1 },
  square: { label: "Bilangan kuadrat", math: "k^2", value: (k) => k * k },
  alternating: {
    label: "Ganti tanda",
    math: "(-1)^{k+1}k",
    value: (k) => (k % 2 === 0 ? -k : k),
  },
};

function SigmaMachine() {
  const [start, setStart] = useState(1);
  const [end, setEnd] = useState(5);
  const [rule, setRule] = useState<PlayRule>("odd");
  const [activeTerm, setActiveTerm] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const terms = useMemo(() => {
    if (!Number.isInteger(start) || !Number.isInteger(end) || end < start || end - start >= 8) return [];
    return Array.from({ length: end - start + 1 }, (_, index) => {
      const k = start + index;
      return { k, value: playRules[rule].value(k) };
    });
  }, [end, rule, start]);
  const hasValidRange =
    Number.isInteger(start) &&
    Number.isInteger(end) &&
    end >= start &&
    end - start < 8;
  const total = terms.reduce((sum, term) => sum + term.value, 0);

  useEffect(() => {
    setActiveTerm(0);
    setIsPlaying(false);
  }, [end, rule, start]);

  useEffect(() => {
    if (!isPlaying || terms.length < 1) return;
    const timer = window.setTimeout(() => {
      if (activeTerm >= terms.length - 1) {
        setIsPlaying(false);
      } else {
        setActiveTerm((previous) => previous + 1);
      }
    }, 750);
    return () => window.clearTimeout(timer);
  }, [activeTerm, isPlaying, terms.length]);

  const play = () => {
    if (!hasValidRange) return;
    if (activeTerm >= terms.length - 1) setActiveTerm(0);
    setIsPlaying((previous) => !previous);
  };

  return (
    <div className="sigma-machine-panel overflow-hidden rounded-[1.8rem] border border-violet-200/20 bg-gradient-to-br from-violet-300/[.1] via-[#101a30] to-cyan-300/[.07] p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.2em] text-violet-200">
            Atur, amati, lalu simpulkan
          </p>
          <h3 className="font-display text-xl font-extrabold text-white">Mesin Sigma Mini</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Pilih pola dan batas indeks. Tekan <strong className="text-cyan-100">Mainkan</strong> untuk
            melihat setiap suku menyala saat ikut dijumlahkan.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-bold text-slate-200">
              Indeks mulai
              <input
                type="number"
                min={-20}
                max={20}
                step={1}
                value={start}
                onChange={(event) => setStart(Number(event.currentTarget.value))}
                className="mt-1 w-full rounded-xl border border-cyan-100/20 bg-[#081326] px-3 py-2 text-sm text-cyan-50 outline-none focus:border-cyan-200"
              />
            </label>
            <label className="text-xs font-bold text-slate-200">
              Indeks akhir
              <input
                type="number"
                min={-20}
                max={20}
                step={1}
                value={end}
                onChange={(event) => setEnd(Number(event.currentTarget.value))}
                className="mt-1 w-full rounded-xl border border-cyan-100/20 bg-[#081326] px-3 py-2 text-sm text-cyan-50 outline-none focus:border-cyan-200"
              />
            </label>
            <label className="text-xs font-bold text-slate-200 sm:col-span-2">
              Pola suku
              <select
                value={rule}
                onChange={(event) => setRule(event.currentTarget.value as PlayRule)}
                className="mt-1 w-full rounded-xl border border-cyan-100/20 bg-[#081326] px-3 py-2 text-sm text-cyan-50 outline-none focus:border-cyan-200"
              >
                {Object.entries(playRules).map(([key, item]) => (
                  <option key={key} value={key}>{item.label}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="mt-3 text-xs text-violet-100">
            Bentuk yang dijumlahkan: <InlineMath math={playRules[rule].math} />
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={play}
              disabled={!hasValidRange || terms.length === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-100/25 bg-cyan-300/10 px-4 py-2.5 text-sm font-bold text-cyan-50 transition hover:bg-cyan-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? "Jeda" : "Mainkan"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveTerm(0);
              }}
              disabled={!hasValidRange || terms.length === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/[.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" />
              Ulangi
            </button>
          </div>
          {!hasValidRange && (
            <p role="alert" className="mt-3 rounded-xl border border-rose-200/20 bg-rose-300/[.08] p-3 text-xs leading-relaxed text-rose-100">
              Pastikan indeks akhir tidak lebih kecil dari indeks mulai, dan jumlah suku paling banyak delapan.
            </p>
          )}
        </div>
        <div className="sigma-machine-screen min-w-0 rounded-2xl border border-white/10 bg-[#081326]/80 p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">
              Setiap suku masuk ke penjumlahan
            </p>
            <span className="rounded-full border border-amber-200/20 bg-amber-200/[.06] px-2.5 py-1 text-[10px] font-bold text-amber-100">
              Σ total: {hasValidRange ? total : "—"}
            </span>
          </div>
          {terms.length > 0 ? (
            <>
              <svg
                viewBox="0 0 800 205"
                role="img"
                aria-label={`Animasi ${terms.length} suku. Suku ke indeks ${terms[activeTerm]?.k} sedang disorot.`}
                className="h-auto w-full"
              >
                <path d="M65 72H735" stroke="#475569" strokeWidth="3" strokeDasharray="5 8" />
                <path d="M748 72l-13-8v16z" fill="#94a3b8" />
                {terms.map((term, index) => {
                  const x = 68 + index * (664 / Math.max(terms.length - 1, 1));
                  const active = index === activeTerm;
                  return (
                    <g key={term.k} className={active && isPlaying ? "sigma-term-pop" : ""}>
                      {index > 0 && (
                        <text x={x - 37} y="78" fill="#94a3b8" fontSize="20" fontFamily="sans-serif" textAnchor="middle">+</text>
                      )}
                      <circle
                        cx={x}
                        cy="72"
                        r={active ? "30" : "25"}
                        fill={active ? "#164e63" : "#18243a"}
                        stroke={active ? "#67e8f9" : "#a78bfa"}
                        strokeWidth={active ? "3" : "2"}
                      />
                      <text x={x} y="78" fill={active ? "#ecfeff" : "#e9d5ff"} fontSize="16" fontWeight="800" fontFamily="sans-serif" textAnchor="middle">
                        {term.value}
                      </text>
                      <text x={x} y="128" fill="#cbd5e1" fontSize="12" fontFamily="sans-serif" textAnchor="middle">
                        k = {term.k}
                      </text>
                      <text x={x} y="150" fill={active ? "#67e8f9" : "#c4b5fd"} fontSize="11" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
                        suku {index + 1}
                      </text>
                    </g>
                  );
                })}
                <text x="400" y="190" fill="#94a3b8" fontSize="12" fontFamily="sans-serif" textAnchor="middle">
                  Σ memasukkan semua nilai, dari batas awal sampai batas akhir
                </text>
              </svg>
              <div aria-live="polite" className="mt-2 rounded-xl border border-emerald-200/15 bg-emerald-300/[.06] px-3 py-2 text-center text-xs text-emerald-100">
                {terms.map((term) => term.value).join(" + ")} = <strong>{total}</strong>
              </div>
            </>
          ) : (
            <div className="grid min-h-44 place-items-center rounded-xl border border-dashed border-white/15 px-4 text-center text-sm text-slate-400">
              Atur ulang batas indeks agar mesin bisa menyusun suku-sukunya.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const SmaNotasiSigmaPage = () => (
  <div className="sigma-lesson relative min-h-[100dvh] overflow-hidden bg-[#090f20] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes sigma-float { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-8px) rotate(1deg); } }
      @keyframes sigma-sparkle { 0%,100% { opacity: .5; transform: scale(.85); } 50% { opacity: 1; transform: scale(1.15); } }
      @keyframes sigma-term-pop { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
      .sigma-float { animation: sigma-float 4.8s ease-in-out infinite; }
      .sigma-sparkle { transform-box: fill-box; transform-origin: center; animation: sigma-sparkle 1.8s ease-in-out infinite; }
      .sigma-sparkle-delay { animation-delay: .6s; }
      .sigma-term-pop { animation: sigma-term-pop .75s ease-in-out infinite; }
      .sigma-formula { font-size: clamp(.74rem, 3.2vw, 1rem); }
      .sigma-formula .katex-display { margin: 0; overflow: visible; }
      .sigma-formula .katex-display > .katex { white-space: nowrap; }
      @media (min-width: 640px) { .sigma-formula { font-size: 1rem; } }
      html.light-mode .sigma-lesson { background-color: #f8fafc !important; color: #1e293b !important; }
      html.light-mode .sigma-lesson [class*="bg-[#"] { background-color: #fff !important; }
      html.light-mode .sigma-lesson [class*="via-[#"] { --tw-gradient-via: #eff6ff !important; }
      html.light-mode .sigma-lesson [class*="to-[#"] { --tw-gradient-to: #fff !important; }
      html.light-mode .sigma-lesson .sigma-hero { background-image: linear-gradient(125deg, #dff7ff, #f3e8ff 55%, #fce7f3) !important; }
      html.light-mode .sigma-lesson .sigma-machine-panel { background: linear-gradient(135deg, #f5f3ff, #fff 55%, #ecfeff) !important; }
      html.light-mode .sigma-lesson .sigma-machine-screen { background: #fff !important; }
      html.light-mode .sigma-lesson .sigma-machine-panel input,
      html.light-mode .sigma-lesson .sigma-machine-panel select { background: #fff !important; color: #334155 !important; border-color: #94a3b8 !important; }
      html.light-mode .sigma-lesson :is(.text-white, .text-slate-100, .text-slate-200, .text-slate-300, .text-slate-400, [class*="text-white/"], [class*="text-slate-100/"], [class*="text-slate-200/"], [class*="text-slate-300/"], [class*="text-slate-400/"]) { color: #334155 !important; }
      html.light-mode .sigma-lesson :is(.text-cyan-50, .text-cyan-100, .text-cyan-200, [class*="text-cyan-50/"], [class*="text-cyan-100/"], [class*="text-cyan-200/"]) { color: #0e7490 !important; }
      html.light-mode .sigma-lesson :is(.text-amber-50, .text-amber-100, .text-amber-200, [class*="text-amber-50/"], [class*="text-amber-100/"], [class*="text-amber-200/"]) { color: #92400e !important; }
      html.light-mode .sigma-lesson :is(.text-pink-50, .text-pink-100, .text-pink-200, [class*="text-pink-50/"], [class*="text-pink-100/"], [class*="text-pink-200/"]) { color: #9d174d !important; }
      html.light-mode .sigma-lesson :is(.text-violet-100, .text-violet-200, [class*="text-violet-100/"], [class*="text-violet-200/"]) { color: #6d28d9 !important; }
      html.light-mode .sigma-lesson :is(.text-emerald-100, .text-emerald-200, [class*="text-emerald-100/"], [class*="text-emerald-200/"]) { color: #047857 !important; }
      html.light-mode .sigma-lesson :is(.text-orange-100, .text-orange-200, [class*="text-orange-100/"], [class*="text-orange-200/"]) { color: #c2410c !important; }
      html.light-mode .sigma-lesson :is(.text-rose-100, .text-rose-200, [class*="text-rose-100/"], [class*="text-rose-200/"]) { color: #be123c !important; }
      html.light-mode .sigma-lesson [class*="border-white/"] { border-color: rgb(51 65 85 / 18%) !important; }
      html.light-mode .sigma-lesson svg circle[fill="#0c1a30"] { fill: #e0f2fe !important; }
      html.light-mode .sigma-lesson svg circle[fill="#18243a"] { fill: #fff !important; }
      html.light-mode .sigma-lesson svg text[fill="#cbd5e1"],
      html.light-mode .sigma-lesson svg text[fill="#94a3b8"],
      html.light-mode .sigma-lesson svg text[fill="#bae6fd"] { fill: #475569 !important; }
      html.light-mode .sigma-lesson svg text[fill="#e9d5ff"],
      html.light-mode .sigma-lesson svg text[fill="#c4b5fd"] { fill: #6d28d9 !important; }
      @media (orientation: portrait) {
        .sigma-lesson > div.fixed.left-0.bottom-0 { top: max(1rem, env(safe-area-inset-top, 0px)); bottom: auto; }
        .sigma-lesson > main { padding-top: 8rem; }
      }
      @media (prefers-reduced-motion: reduce) {
        .sigma-lesson *, .sigma-lesson *::before, .sigma-lesson *::after {
          scroll-behavior: auto !important;
          animation-duration: .01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: .01ms !important;
        }
      }
    `}</style>
    <PageNavigation prevPath="/sma/buku-animasi/notasi-sigma-dan-induksi-matematika" />
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-20 sm:px-7 sm:pt-11 lg:px-10">
      <header className="sigma-hero relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(13,47,74,.97),rgba(28,27,61,.96)_55%,rgba(78,35,72,.9))] px-5 py-7 shadow-2xl shadow-black/30 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
        <div className="pointer-events-none absolute -right-2 top-12 h-44 w-44 rounded-full border border-pink-100/10" />
        <div className="relative grid items-center gap-7 md:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Matematika · SMA</span>
              <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[.15em] text-slate-300">Notasi Sigma</span>
            </div>
            <p className="mb-2 flex items-center gap-2 font-body text-xs font-bold uppercase tracking-[.22em] text-amber-200">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Belajar menjumlah dengan cara ringkas
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl" data-testid="sigma-lesson-title">
              Notasi <span className="bg-gradient-to-r from-cyan-200 via-amber-200 to-pink-200 bg-clip-text text-transparent">Sigma</span>
            </h1>
            <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">
              Deretan penjumlahan panjang bisa diringkas menjadi satu simbol yang keren: <InlineMath math="\sum" />.
              Yuk, kenali cara membacanya, sifat-sifatnya, dan trik menghitung jumlah suku dengan percaya diri!
            </p>
          </div>
          <SigmaMascot />
        </div>
      </header>

      <nav aria-label="Peta materi Notasi Sigma" className="mb-12 rounded-2xl border border-white/10 bg-[#0e192c]/90 p-4">
        <p className="mb-3 flex items-center gap-2 font-body text-[10px] font-black uppercase tracking-[.2em] text-slate-400">
          <BookOpen className="h-4 w-4 text-cyan-200" aria-hidden="true" />
          Peta belajar
        </p>
        <div className="flex flex-wrap gap-2">
          {sections.map(([number, label, id]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-white/10 bg-white/[.035] px-3 py-2 font-body text-xs font-bold text-slate-200 transition hover:border-cyan-100/35 hover:text-cyan-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
              {number} · {label}
            </a>
          ))}
        </div>
      </nav>

      <div className="space-y-14">
        <section id="kenalan" className="scroll-mt-6">
          <SectionHeading number="01" eyebrow="Ringkasan intisari" title="Kenalan dengan simbol Σ">
            Notasi sigma adalah cara ringkas menulis penjumlahan berurutan. Huruf indeks bergerak dari batas bawah sampai batas atas, lalu setiap nilai dimasukkan ke rumus suku.
          </SectionHeading>
          <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-4 rounded-[1.8rem] border border-cyan-200/20 bg-gradient-to-br from-cyan-300/[.09] to-[#101a30] p-5 sm:p-7">
              <p className="font-body text-sm leading-relaxed text-slate-200">
                Bentuk umum notasi sigma:
              </p>
              <Formula math="\sum_{k=m}^{n} a_k=a_m+a_{m+1}+\cdots+a_n" />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.045] p-4">
                  <h3 className="font-display font-bold text-cyan-100">Bagian-bagiannya</h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-300">
                    <li><strong className="text-cyan-100">Σ</strong>: tanda “jumlahkan”.</li>
                    <li><InlineMath math="k" />: indeks yang bergerak.</li>
                    <li><InlineMath math="m" />: indeks awal; <InlineMath math="n" />: indeks akhir.</li>
                    <li><InlineMath math="a_k" />: suku yang nilainya mengikuti indeks.</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-amber-200/15 bg-amber-300/[.045] p-4">
                  <h3 className="font-display font-bold text-amber-100">Ingat batasnya ikut dihitung</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Jika indeks naik satu-satu dan <InlineMath math="m\le n" />, banyak sukunya adalah <InlineMath math="n-m+1" />. Variabel indeks boleh diganti nama, asalkan rumus dan batasnya ikut disesuaikan.
                  </p>
                </div>
              </div>
              <blockquote className="rounded-2xl border-l-4 border-amber-300 bg-amber-300/[.07] p-4 text-sm leading-relaxed text-amber-50">
                <strong>Tips:</strong> sebelum menghitung, cek dulu apakah batas awal dan akhir sudah masuk. Jangan sampai suku pertama atau terakhir tertinggal!
              </blockquote>
            </div>
            <div className="flex flex-col justify-center gap-4 rounded-[1.8rem] border border-violet-200/20 bg-violet-300/[.055] p-5 sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-violet-100">Dari ringkas menjadi jelas</h3>
              <Formula math="\sum_{k=2}^{5}(2k+1)" tone="violet" />
              <div className="flex justify-center text-violet-200/70"><ArrowDown className="h-5 w-5" aria-hidden="true" /></div>
              <Formula math="(2\cdot2+1)+(2\cdot3+1)+(2\cdot4+1)+(2\cdot5+1)" tone="pink" />
              <Formula math="5+7+9+11=32" tone="amber" />
              <p className="text-sm leading-relaxed text-slate-300">Indeks <InlineMath math="k" /> mengambil nilai <InlineMath math="2,3,4,5" />. Itulah seluruh suku yang harus dijumlahkan.</p>
            </div>
          </div>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Menulis sigma dalam bentuk panjang" problem={<>Uraikan dan hitung <InlineMath math="\sum_{k=1}^{4}(k+2)" />.</>} answer={<>Nilai penjumlahannya adalah <InlineMath math="18" />.</>}>
              <p>Indeks mulai dari <InlineMath math="k=1" /> dan berakhir di <InlineMath math="k=4" />, jadi ada empat suku.</p>
              <Formula math="\sum_{k=1}^{4}(k+2)=(1+2)+(2+2)+(3+2)+(4+2)" />
              <p>Hitung setiap suku: <InlineMath math="3+4+5+6=18" />.</p>
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Indeksnya tidak mulai dari satu" problem={<>Hitung <InlineMath math="\sum_{j=2}^{5}(2j-1)" />.</>} answer={<>Jumlahnya adalah <InlineMath math="24" />.</>}>
              <p>Masukkan nilai <InlineMath math="j=2,3,4,5" /> ke rumus <InlineMath math="2j-1" />.</p>
              <Formula math="\sum_{j=2}^{5}(2j-1)=3+5+7+9" />
              <p>Jumlahkan berurutan: <InlineMath math="3+5=8" />, <InlineMath math="7+9=16" />, sehingga <InlineMath math="8+16=24" />.</p>
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Rumus suku memuat pangkat dua" problem={<>Tentukan <InlineMath math="\sum_{k=3}^{7}(k^2-k)" /> dengan menguraikan sukunya.</>} answer={<>Nilainya adalah <InlineMath math="110" />.</>}>
              <p>Masukkan indeks <InlineMath math="3,4,5,6,7" /> satu per satu.</p>
              <Formula math="(3^2-3)+(4^2-4)+(5^2-5)+(6^2-6)+(7^2-7)" />
              <p>Hitung tiap suku: <InlineMath math="6+12+20+30+42=110" />.</p>
              <p>Ada lima suku karena <InlineMath math="7-3+1=5" />. Batas awal dan akhir sama-sama dihitung.</p>
            </ExampleCard>
          </div>
        </section>

        <section id="sifat" className="scroll-mt-6">
          <SectionHeading number="02" eyebrow="Ringkasan intisari" title="Sifat-sifat sigma: trik ringkas yang sah">
            Sigma bisa dipecah atau dirapikan dengan aturan aljabar. Sifat-sifat ini membuat perhitungan lebih cepat, tetapi batas indeks dan pasangan sukunya tetap harus dijaga.
          </SectionHeading>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/[.055] p-4"><h3 className="font-display font-bold text-cyan-100">1. Penjumlahan dan pengurangan</h3><div className="mt-3"><Formula math="\sum_{k=m}^{n}(a_k\pm b_k)=\sum_{k=m}^{n}a_k\pm\sum_{k=m}^{n}b_k" /></div><p className="mt-3 text-sm text-slate-300">Boleh dipisah karena indeks dan batasnya sama.</p></div>
            <div className="rounded-2xl border border-pink-200/20 bg-pink-300/[.055] p-4"><h3 className="font-display font-bold text-pink-100">2. Faktor konstan</h3><div className="mt-3 space-y-2"><Formula math="\sum_{k=m}^{n}c\,a_k=c\sum_{k=m}^{n}a_k" tone="pink" /><Formula math="\sum_{k=m}^{n}c=c(n-m+1)" tone="pink" /></div><p className="mt-3 text-sm text-slate-300">Konstanta yang sama bisa dikeluarkan; jika hanya konstanta yang dijumlahkan, hitung banyak sukunya.</p></div>
            <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.055] p-4"><h3 className="font-display font-bold text-amber-100">3. Memotong rentang</h3><div className="mt-3"><Formula math="\sum_{k=m}^{n}a_k=\sum_{k=m}^{r}a_k+\sum_{k=r+1}^{n}a_k" tone="amber" /></div><p className="mt-3 text-sm text-slate-300">Pilih <InlineMath math="r" /> di antara batas awal dan akhir. Bagian kedua dimulai dari <InlineMath math="r+1" />, agar tidak ada suku terhitung dua kali.</p></div>
            <div className="rounded-2xl border border-violet-200/20 bg-violet-300/[.055] p-4"><h3 className="font-display font-bold text-violet-100">4. Ganti nama atau geser indeks</h3><div className="mt-3"><Formula math="\sum_{k=m}^{n}a_k=\sum_{j=m+c}^{n+c}a_{j-c}" tone="violet" /></div><p className="mt-3 text-sm text-slate-300">Indeks hanyalah penanda. Jika digeser sebesar <InlineMath math="c" />, kedua batas dan rumus sukunya ikut menyesuaikan.</p></div>
            <div className="rounded-2xl border border-emerald-200/20 bg-emerald-300/[.055] p-4"><h3 className="font-display font-bold text-emerald-100">5. Urutan boleh dibalik</h3><div className="mt-3"><Formula math="\sum_{k=m}^{n}a_k=\sum_{j=0}^{n-m}a_{n-j}" tone="cyan" /></div><p className="mt-3 text-sm text-slate-300">Penjumlahan tetap sama jika dibaca dari suku terakhir ke suku pertama.</p></div>
            <div className="rounded-2xl border border-orange-200/20 bg-orange-300/[.055] p-4"><h3 className="font-display font-bold text-orange-100">6. Pola teleskopik</h3><div className="mt-3"><Formula math="\sum_{k=m}^{n}(b_k-b_{k+1})=b_m-b_{n+1}" tone="amber" /></div><p className="mt-3 text-sm text-slate-300">Suku di tengah saling menghapus. Tersisa suku pertama positif dan suku setelah batas akhir negatif.</p></div>
          </div>
          <blockquote className="mt-4 rounded-2xl border-l-4 border-pink-300 bg-pink-300/[.07] p-4 text-sm leading-relaxed text-pink-50">
            <strong>Catatan penting:</strong> sifat memecah atau menggabungkan sigma hanya aman jika indeksnya berpasangan dan batasnya benar. Jangan keluarkan faktor yang sebenarnya berubah mengikuti indeks.
          </blockquote>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Memisahkan suku linear" problem={<>Hitung <InlineMath math="\sum_{k=1}^{5}(2k+3)" /> menggunakan sifat sigma.</>} answer={<>Hasilnya adalah <InlineMath math="45" />.</>}>
              <p>Pisahkan bagian yang memuat <InlineMath math="k" /> dan konstanta:</p>
              <Formula math="\sum_{k=1}^{5}(2k+3)=2\sum_{k=1}^{5}k+\sum_{k=1}^{5}3" />
              <p>Bagian pertama bernilai <InlineMath math="2(1+2+3+4+5)=2(15)=30" />.</p>
              <p>Bagian konstanta muncul lima kali, jadi <InlineMath math="3\cdot5=15" />. Totalnya <InlineMath math="30+15=45" />.</p>
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Memotong rentang tanpa mengulang suku" problem={<>Hitung <InlineMath math="\sum_{k=2}^{8}k" /> dengan membaginya pada <InlineMath math="k=4" />.</>} answer={<>Hasilnya adalah <InlineMath math="35" />.</>}>
              <p>Pisahkan rentang menjadi indeks <InlineMath math="2" /> sampai <InlineMath math="4" />, lalu <InlineMath math="5" /> sampai <InlineMath math="8" />.</p>
              <Formula math="\sum_{k=2}^{8}k=(2+3+4)+(5+6+7+8)" />
              <p>Bagian pertama berjumlah <InlineMath math="9" /> dan bagian kedua <InlineMath math="26" />.</p>
              <p>Gabungkan: <InlineMath math="9+26=35" />. Perhatikan bahwa rentang kedua dimulai satu angka setelah <InlineMath math="4" />.</p>
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Mengenali pola teleskopik" problem={<>Sederhanakan <InlineMath math="\sum_{k=1}^{5}\left(\frac1k-\frac1{k+1}\right)" />.</>} answer={<>Jumlahnya adalah <InlineMath math="\frac56" />.</>}>
              <p>Tuliskan beberapa suku agar pola penghapusan terlihat:</p>
              <Formula math="\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\left(\frac13-\frac14\right)+\left(\frac14-\frac15\right)+\left(\frac15-\frac16\right)" />
              <p>Pasangan <InlineMath math="-\frac12" /> dengan <InlineMath math="+\frac12" />, dan seterusnya sampai <InlineMath math="-\frac15" /> dengan <InlineMath math="+\frac15" />, saling menghapus.</p>
              <p>Tersisa <InlineMath math="1-\frac16=\frac56" />.</p>
            </ExampleCard>
          </div>
        </section>

        <section id="rumus-dasar" className="scroll-mt-6">
          <SectionHeading number="03" eyebrow="Ringkasan intisari" title="Rumus jumlah dasar yang sering dipakai">
            Jika sigma memuat pola bilangan yang sudah dikenal, kita dapat menggunakan rumus jumlahnya. Rumus berikut berlaku untuk bilangan bulat positif <InlineMath math="n" />.
          </SectionHeading>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/[.055] p-4"><p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-200">Jumlah konstanta</p><Formula math="\sum_{k=1}^{n}1=n" /></div>
            <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.055] p-4"><p className="mb-2 text-xs font-black uppercase tracking-wider text-amber-200">Jumlah bilangan asli</p><Formula math="\sum_{k=1}^{n}k=\frac{n(n+1)}2" tone="amber" /></div>
            <div className="rounded-2xl border border-pink-200/20 bg-pink-300/[.055] p-4"><p className="mb-2 text-xs font-black uppercase tracking-wider text-pink-200">Jumlah kuadrat</p><Formula math="\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}6" tone="pink" /></div>
            <div className="rounded-2xl border border-violet-200/20 bg-violet-300/[.055] p-4"><p className="mb-2 text-xs font-black uppercase tracking-wider text-violet-200">Jumlah kubik</p><Formula math="\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}2\right)^2" tone="violet" /></div>
          </div>
          <p className="mt-4 rounded-2xl border border-cyan-200/15 bg-cyan-200/[.04] p-4 text-sm leading-relaxed text-slate-300">
            Kalau indeksnya tidak mulai dari <InlineMath math="1" />, jangan langsung memasukkan batas atas ke rumus. Ubah rentangnya, misalnya <InlineMath math="\sum_{k=3}^{7}k^2=\sum_{k=1}^{7}k^2-\sum_{k=1}^{2}k^2" />.
          </p>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Jumlah bilangan asli" problem={<>Tentukan <InlineMath math="\sum_{k=1}^{10}k" />.</>} answer={<>Jumlahnya adalah <InlineMath math="55" />.</>}>
              <p>Gunakan rumus <InlineMath math="\sum_{k=1}^{n}k=\frac{n(n+1)}2" /> dengan <InlineMath math="n=10" />.</p>
              <Formula math="\sum_{k=1}^{10}k=\frac{10(10+1)}2=\frac{110}2=55" />
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Jumlah kuadrat dari indeks satu" problem={<>Hitung <InlineMath math="\sum_{k=1}^{5}k^2" />.</>} answer={<>Nilainya adalah <InlineMath math="55" />.</>}>
              <p>Substitusikan <InlineMath math="n=5" /> ke rumus jumlah kuadrat.</p>
              <Formula math="\sum_{k=1}^{5}k^2=\frac{5(5+1)(2\cdot5+1)}6" />
              <p>Sederhanakan: <InlineMath math="\frac{5\cdot6\cdot11}{6}=5\cdot11=55" />.</p>
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Gabungkan tiga rumus sekaligus" problem={<>Tentukan <InlineMath math="\sum_{k=1}^{8}(2k^2-3k+4)" />.</>} answer={<>Hasil akhirnya adalah <InlineMath math="332" />.</>}>
              <p>Pakai sifat linearitas untuk memisahkan tiga bagian:</p>
              <Formula math="2\sum_{k=1}^{8}k^2-3\sum_{k=1}^{8}k+4\sum_{k=1}^{8}1" />
              <p>Dengan <InlineMath math="n=8" />, diperoleh <InlineMath math="\sum k^2=204" />, <InlineMath math="\sum k=36" />, dan <InlineMath math="\sum 1=8" />.</p>
              <Formula math="2(204)-3(36)+4(8)=408-108+32=332" />
              <p>Periksa substitusi: jumlah kuadrat pertama sampai delapan adalah <InlineMath math="204" />; maka jumlah ekspresinya <InlineMath math="332" />.</p>
            </ExampleCard>
          </div>
        </section>

        <section id="pola-deret" className="scroll-mt-6">
          <SectionHeading number="04" eyebrow="Ringkasan intisari" title="Sigma untuk barisan aritmetika dan geometri">
            Sigma juga merangkum jumlah suku yang berpola tetap. Pada barisan aritmetika selisihnya konstan; pada barisan geometri setiap suku dikali rasio yang sama.
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.8rem] border border-amber-200/20 bg-amber-300/[.055] p-5">
              <h3 className="mb-3 font-display text-lg font-extrabold text-amber-100">Aritmetika · beda tetap</h3>
              <p className="mb-3 text-sm leading-relaxed text-slate-300">Jika suku pertama <InlineMath math="a" /> dan beda <InlineMath math="d" />, suku ke-<InlineMath math="k" /> ialah <InlineMath math="a+(k-1)d" />.</p>
              <Formula math="\sum_{k=1}^{n}\bigl(a+(k-1)d\bigr)=\frac n2\bigl(2a+(n-1)d\bigr)" tone="amber" />
            </div>
            <div className="rounded-[1.8rem] border border-violet-200/20 bg-violet-300/[.055] p-5">
              <h3 className="mb-3 font-display text-lg font-extrabold text-violet-100">Geometri · rasio tetap</h3>
              <p className="mb-3 text-sm leading-relaxed text-slate-300">Jika suku pertama <InlineMath math="a" /> dan rasio <InlineMath math="r" />, suku ke-<InlineMath math="k" /> dapat ditulis <InlineMath math="ar^{k-1}" />.</p>
              <Formula math="\sum_{k=0}^{n-1}ar^k=\frac{a(r^n-1)}{r-1}\quad(r\ne1)" tone="violet" />
              <p className="mt-3 text-xs text-violet-100/80">Jika <InlineMath math="r=1" />, jumlahnya <InlineMath math="an" />.</p>
            </div>
          </div>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Jumlah barisan aritmetika" problem={<>Hitung <InlineMath math="4+7+10+\cdots+31" />.</>} answer={<>Jumlah seluruh suku adalah <InlineMath math="175" />.</>}>
              <p>Suku pertama <InlineMath math="a=4" />, beda <InlineMath math="d=3" />, dan suku terakhir <InlineMath math="31" />.</p>
              <p>Cari banyak suku: <InlineMath math="4+(n-1)3=31" />, sehingga <InlineMath math="n=10" />.</p>
              <Formula math="S_{10}=\frac{10}{2}(4+31)=5\cdot35=175" tone="amber" />
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Jumlah barisan geometri" problem={<>Tentukan jumlah <InlineMath math="3+6+12+24+48" />.</>} answer={<>Jumlahnya adalah <InlineMath math="93" />.</>}>
              <p>Suku pertama <InlineMath math="a=3" />, rasio <InlineMath math="r=2" />, dan banyak suku <InlineMath math="n=5" />.</p>
              <Formula math="\sum_{k=0}^{4}3\cdot2^k=\frac{3(2^5-1)}{2-1}" tone="violet" />
              <p>Hitung: <InlineMath math="3(32-1)=3\cdot31=93" />.</p>
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Gunakan rumus sigma untuk polinom" problem={<>Tentukan <InlineMath math="\sum_{k=1}^{10}(k^2+2k-1)" />.</>} answer={<>Jumlahnya adalah <InlineMath math="485" />.</>}>
              <p>Pisahkan menggunakan linearitas:</p>
              <Formula math="\sum_{k=1}^{10}k^2+2\sum_{k=1}^{10}k-\sum_{k=1}^{10}1" />
              <p>Gunakan rumus dasar: <InlineMath math="\sum k^2=385" />, <InlineMath math="\sum k=55" />, dan ada <InlineMath math="10" /> buah konstanta <InlineMath math="1" />.</p>
              <Formula math="385+2(55)-10=385+110-10=485" />
            </ExampleCard>
          </div>
        </section>

        <section id="mesin-sigma" className="scroll-mt-6">
          <div className="mb-6">
            <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-violet-200/80">
              Aktivitas interaktif
            </p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Mainkan Mesin Sigma Mini
            </h2>
            <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">
              Ubah batas indeks atau pola suku, lalu jalankan animasinya. Amati bagaimana nilai indeks berubah dan suku-suku dikumpulkan menjadi satu jumlah.
            </p>
          </div>
          <SigmaMachine />
        </section>
      </div>

      <aside className="mt-14 rounded-[1.8rem] border border-emerald-200/20 bg-emerald-300/[.055] p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-300/10 text-emerald-100">
            <Lightbulb className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-xl font-extrabold text-emerald-100">Cek cepat sebelum lanjut</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
              <li>• Batas bawah dan atas menentukan suku mana saja yang masuk.</li>
              <li>• Jika indeks muncul dalam rumus, ganti nilainya satu per satu atau gunakan sifat sigma.</li>
              <li>• Cocokkan jenis pola dengan rumus jumlah yang tepat.</li>
            </ul>
            <p className="mt-4 text-sm font-semibold text-emerald-100">
              Keren! Sekarang simbol <InlineMath math="\sum" /> bukan lagi teka-teki—kamu bisa membacanya, menguraikannya, dan memakainya untuk berhitung.
            </p>
          </div>
        </div>
      </aside>
    </main>
  </div>
);

export default SmaNotasiSigmaPage;
