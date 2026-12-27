import { useEffect, useState, type ReactNode } from "react";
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
    <div className={`induction-formula overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${toneClasses[tone]}`}>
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
      data-testid={`induction-example-${number}`}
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
            Pernyataan
          </p>
          <div className="font-body text-sm leading-relaxed text-amber-50">{problem}</div>
        </div>
        <div className="min-w-0 rounded-2xl border border-cyan-200/20 bg-cyan-300/[.055] p-4">
          <p className="mb-3 font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">
            Bukti langkah demi langkah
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

function DominoMascot() {
  return (
    <div className="induction-float mx-auto w-full max-w-[19rem] rounded-[2rem] border border-cyan-100/15 bg-[#091426]/75 p-4 shadow-2xl shadow-cyan-950/30">
      <svg
        viewBox="0 0 360 245"
        role="img"
        aria-label="Maskot domino menunjukkan langkah-langkah induksi matematika"
        className="w-full"
      >
        <defs>
          <linearGradient id="induction-domino-fill" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#67e8f9" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="116" r="95" fill="#0c1a30" stroke="#38bdf8" strokeOpacity=".22" strokeWidth="2" />
        <circle cx="71" cy="51" r="8" fill="#fbbf24" className="induction-sparkle" />
        <path d="M288 55l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#f9a8d4" className="induction-sparkle induction-sparkle-delay" />
        <g transform="rotate(-8 180 119)">
          <rect x="135" y="58" width="92" height="128" rx="20" fill="url(#induction-domino-fill)" stroke="#d9faff" strokeWidth="3" />
          <path d="M145 121h72" stroke="#082033" strokeOpacity=".55" strokeWidth="3" />
          <circle cx="159" cy="88" r="7" fill="#082033" />
          <circle cx="203" cy="88" r="7" fill="#082033" />
          <path d="M164 104q17 15 34 0" fill="none" stroke="#082033" strokeWidth="4" strokeLinecap="round" />
          <circle cx="151" cy="107" r="5" fill="#fb7185" />
          <circle cx="211" cy="107" r="5" fill="#fb7185" />
          <circle cx="160" cy="148" r="6" fill="#082033" />
          <circle cx="202" cy="148" r="6" fill="#082033" />
          <circle cx="181" cy="168" r="6" fill="#082033" />
        </g>
        <path d="M93 177q-17 14-30 4M267 177q17 14 30 4" fill="none" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
        <text x="180" y="226" fill="#bae6fd" fontSize="13" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
          Satu langkah, lalu langkah berikutnya!
        </text>
      </svg>
      <p className="mt-1 text-center font-body text-xs font-semibold tracking-wide text-cyan-100/80">
        Seperti domino: dasar kuat, langkahnya berantai!
      </p>
    </div>
  );
}

const sections = [
  ["01", "Ide dan pola bukti", "ide-dasar"],
  ["02", "Identitas jumlah", "identitas-jumlah"],
  ["03", "Keterbagian dan pertidaksamaan", "aplikasi"],
  ["04", "Induksi kuat", "induksi-kuat"],
];

type ProofKey = "natural-sum" | "odd-sum" | "divisible";

const proofLessons: Record<
  ProofKey,
  {
    label: string;
    claim: ReactNode;
    check: (n: number) => boolean;
    stages: { title: string; explanation: string; math: string }[];
  }
> = {
  "natural-sum": {
    label: "Jumlah bilangan asli",
    claim: <>Untuk setiap <InlineMath math="n\ge1" />, <InlineMath math="1+2+\cdots+n=\frac{n(n+1)}2" />.</>,
    check: (n) => (n * (n + 1)) / 2 === Array.from({ length: n }, (_, index) => index + 1).reduce((a, b) => a + b, 0),
    stages: [
      { title: "1 · Periksa basis", explanation: "Mulai dari nilai terkecil pada klaim, yaitu n = 1. Pernyataannya benar pada titik awal.", math: "1=\\frac{1(1+1)}2=1" },
      { title: "2 · Buat hipotesis", explanation: "Anggap pernyataan benar untuk satu bilangan bulat k yang dipilih sembarang, dengan k ≥ 1.", math: "1+2+\\cdots+k=\\frac{k(k+1)}2" },
      { title: "3 · Buktikan langkah berikut", explanation: "Tambahkan suku berikutnya, yaitu k + 1, ke kedua bentuk jumlah. Rapikan aljabarnya sampai cocok dengan rumus untuk k + 1.", math: "\\begin{aligned}1+\\cdots+k+(k+1)&=\\frac{k(k+1)}2+(k+1)\\\\&=\\frac{(k+1)(k+2)}2\\end{aligned}" },
      { title: "4 · Tarik kesimpulan", explanation: "Basis benar dan setiap k yang benar membuat k + 1 juga benar. Maka klaim berlaku untuk semua bilangan bulat n ≥ 1.", math: "\\therefore\\quad 1+2+\\cdots+n=\\frac{n(n+1)}2" },
    ],
  },
  "odd-sum": {
    label: "Jumlah bilangan ganjil",
    claim: <>Untuk setiap <InlineMath math="n\ge1" />, <InlineMath math="1+3+\cdots+(2n-1)=n^2" />.</>,
    check: (n) => Array.from({ length: n }, (_, index) => 2 * index + 1).reduce((a, b) => a + b, 0) === n * n,
    stages: [
      { title: "1 · Periksa basis", explanation: "Untuk n = 1, jumlahnya hanya memuat bilangan ganjil pertama.", math: "1=1^2" },
      { title: "2 · Buat hipotesis", explanation: "Andaikan jumlah n bilangan ganjil pertama sama dengan kuadrat banyak sukunya untuk n = k.", math: "1+3+\\cdots+(2k-1)=k^2" },
      { title: "3 · Buktikan langkah berikut", explanation: "Bilangan ganjil sesudah 2k − 1 adalah 2k + 1. Tambahkan suku itu, lalu kenali kuadrat sempurna.", math: "\\begin{aligned}k^2+(2k+1)&=k^2+2k+1\\\\&=(k+1)^2\\end{aligned}" },
      { title: "4 · Tarik kesimpulan", explanation: "Pola dimulai dengan benar dan berpindah dari k ke k + 1. Jadi jumlah n bilangan ganjil pertama adalah n².", math: "\\therefore\\quad 1+3+\\cdots+(2n-1)=n^2" },
    ],
  },
  divisible: {
    label: "Keterbagian oleh tiga",
    claim: <>Untuk setiap <InlineMath math="n\ge1" />, <InlineMath math="4^n-1" /> habis dibagi <InlineMath math="3" />.</>,
    check: (n) => (4 ** n - 1) % 3 === 0,
    stages: [
      { title: "1 · Periksa basis", explanation: "Coba n = 1. Hasilnya merupakan kelipatan 3, jadi basis terpenuhi.", math: "4^1-1=3=3\\cdot1" },
      { title: "2 · Buat hipotesis", explanation: "Andaikan 4ᵏ − 1 habis dibagi 3. Artinya ada bilangan bulat q sehingga bentuk tersebut sama dengan 3q.", math: "4^k-1=3q" },
      { title: "3 · Buktikan langkah berikut", explanation: "Susun ulang pangkat untuk n = k + 1 agar hipotesis dapat digunakan.", math: "\\begin{aligned}4^{k+1}-1&=4(4^k-1)+3\\\\&=4(3q)+3\\\\&=3(4q+1)\\end{aligned}" },
      { title: "4 · Tarik kesimpulan", explanation: "Karena hasil untuk k + 1 juga kelipatan 3, sifat berantai dari induksi membuktikan klaim untuk semua n ≥ 1.", math: "\\therefore\\quad 3\\mid(4^n-1)" },
    ],
  },
};

function ProofExplorer() {
  const [proofKey, setProofKey] = useState<ProofKey>("natural-sum");
  const [stageIndex, setStageIndex] = useState(0);
  const [testN, setTestN] = useState(5);
  const [isPlaying, setIsPlaying] = useState(false);
  const lesson = proofLessons[proofKey];
  const stage = lesson.stages[stageIndex];

  useEffect(() => {
    if (!isPlaying) return;
    if (stageIndex >= lesson.stages.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStageIndex((previous) => previous + 1), 900);
    return () => window.clearTimeout(timer);
  }, [isPlaying, lesson.stages.length, stageIndex]);

  const chooseProof = (nextKey: ProofKey) => {
    setProofKey(nextKey);
    setStageIndex(0);
    setIsPlaying(false);
  };

  const playProof = () => {
    if (stageIndex >= lesson.stages.length - 1) setStageIndex(0);
    setIsPlaying((previous) => !previous);
  };

  return (
    <div className="induction-proof-panel overflow-hidden rounded-[1.8rem] border border-violet-200/20 bg-gradient-to-br from-violet-300/[.1] via-[#101a30] to-cyan-300/[.07] p-4 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.2em] text-violet-200">
            Amati rantai pembuktiannya
          </p>
          <h3 className="font-display text-xl font-extrabold text-white">Bengkel Bukti Domino</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Pilih klaim, lalu maju selangkah demi selangkah: cek basis, pakai hipotesis, buktikan langkah, dan simpulkan.
          </p>
          <label className="mt-4 block text-xs font-bold text-slate-200">
            Pilih pernyataan
            <select
              value={proofKey}
              onChange={(event) => chooseProof(event.currentTarget.value as ProofKey)}
              className="mt-1 w-full rounded-xl border border-cyan-100/20 bg-[#081326] px-3 py-2.5 text-sm text-cyan-50 outline-none focus:border-cyan-200"
            >
              {(Object.entries(proofLessons) as [ProofKey, (typeof proofLessons)[ProofKey]][]).map(([key, item]) => (
                <option key={key} value={key}>{item.label}</option>
              ))}
            </select>
          </label>
          <div className="mt-4 rounded-2xl border border-amber-200/15 bg-amber-300/[.05] p-3">
            <p className="mb-1 text-[10px] font-black uppercase tracking-[.16em] text-amber-200">Klaim yang sedang dibuktikan</p>
            <p className="text-sm leading-relaxed text-amber-50">{lesson.claim}</p>
          </div>
          <label className="mt-4 block text-xs font-bold text-slate-200">
            Uji nilai n
            <input
              type="number"
              min={1}
              max={12}
              step={1}
              value={testN}
              onChange={(event) => setTestN(Number(event.currentTarget.value))}
              className="mt-1 w-full rounded-xl border border-cyan-100/20 bg-[#081326] px-3 py-2 text-sm text-cyan-50 outline-none focus:border-cyan-200"
            />
          </label>
          <p aria-live="polite" className={`mt-2 text-xs ${testN >= 1 && testN <= 12 && Number.isInteger(testN) && lesson.check(testN) ? "text-emerald-200" : "text-rose-200"}`}>
            {testN >= 1 && testN <= 12 && Number.isInteger(testN)
              ? lesson.check(testN)
                ? `Benar untuk n = ${testN}. Contoh numerik membantu mengecek pola, sedangkan induksi membuktikannya untuk semua n yang memenuhi syarat.`
                : `Pernyataan tidak cocok untuk n = ${testN}; periksa kembali batas awal atau bentuk klaim.`
              : "Masukkan bilangan bulat n dari 1 sampai 12 untuk mencoba nilai."}
          </p>
        </div>

        <div className="induction-proof-screen min-w-0 rounded-2xl border border-white/10 bg-[#081326]/80 p-3 sm:p-4">
          <svg
            viewBox="0 0 720 145"
            role="img"
            aria-label={`Empat tahap bukti induksi; tahap aktif: ${stage.title}`}
            className="mb-3 h-auto w-full"
          >
            <path d="M92 70H628" stroke="#475569" strokeWidth="4" strokeDasharray="7 8" />
            <path d="M640 70l-15-9v18z" fill="#94a3b8" />
            {lesson.stages.map((item, index) => {
              const x = 95 + index * 176;
              const complete = index < stageIndex;
              const active = index === stageIndex;
              return (
                <g key={item.title}>
                  <rect
                    x={x - 30}
                    y={active ? 25 : 31}
                    width="60"
                    height={active ? 86 : 74}
                    rx="14"
                    fill={complete ? "#14532d" : active ? "#164e63" : "#18243a"}
                    stroke={complete ? "#86efac" : active ? "#67e8f9" : "#a78bfa"}
                    strokeWidth={active ? "3" : "2"}
                    transform={complete ? `rotate(10 ${x} 68)` : undefined}
                  />
                  <circle cx={x} cy="53" r="5" fill={complete ? "#bbf7d0" : "#fef3c7"} />
                  <circle cx={x} cy="82" r="5" fill={complete ? "#bbf7d0" : "#fef3c7"} />
                  <text x={x} y="132" fill={active ? "#a5f3fc" : complete ? "#bbf7d0" : "#cbd5e1"} fontSize="11" fontWeight="700" fontFamily="sans-serif" textAnchor="middle">
                    {["Basis", "Hipotesis", "Langkah", "Kesimpulan"][index]}
                  </text>
                </g>
              );
            })}
          </svg>
          <div aria-live="polite" className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.05] p-4">
            <p className="font-display font-extrabold text-cyan-100">{stage.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{stage.explanation}</p>
            <div className="mt-3"><Formula math={stage.math} tone="cyan" /></div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={playProof}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-100/25 bg-cyan-300/10 px-4 py-2.5 text-sm font-bold text-cyan-50 transition hover:bg-cyan-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? "Jeda" : "Putar bukti"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStageIndex(0);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-4 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/[.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200"
            >
              <RotateCcw className="h-4 w-4" />
              Ulangi
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setStageIndex((previous) => Math.min(previous + 1, lesson.stages.length - 1));
              }}
              disabled={stageIndex === lesson.stages.length - 1}
              className="rounded-xl border border-violet-200/20 bg-violet-300/[.07] px-4 py-2.5 text-sm font-bold text-violet-100 transition hover:bg-violet-300/[.13] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Langkah berikutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const SmaInduksiMatematikaPage = () => (
  <div className="induction-lesson relative min-h-[100dvh] overflow-hidden bg-[#090f20] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes induction-float { 0%,100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-8px) rotate(1deg); } }
      @keyframes induction-sparkle { 0%,100% { opacity: .5; transform: scale(.85); } 50% { opacity: 1; transform: scale(1.15); } }
      .induction-float { animation: induction-float 4.8s ease-in-out infinite; }
      .induction-sparkle { transform-box: fill-box; transform-origin: center; animation: induction-sparkle 1.8s ease-in-out infinite; }
      .induction-sparkle-delay { animation-delay: .6s; }
      .induction-formula { font-size: clamp(.74rem, 3.2vw, 1rem); }
      .induction-formula .katex-display { margin: 0; overflow: visible; }
      .induction-formula .katex-display > .katex { white-space: nowrap; }
      @media (min-width: 640px) { .induction-formula { font-size: 1rem; } }
      html.light-mode .induction-lesson { background-color: #f8fafc !important; color: #1e293b !important; }
      html.light-mode .induction-lesson [class*="bg-[#"] { background-color: #fff !important; }
      html.light-mode .induction-lesson [class*="via-[#"] { --tw-gradient-via: #eff6ff !important; }
      html.light-mode .induction-lesson [class*="to-[#"] { --tw-gradient-to: #fff !important; }
      html.light-mode .induction-lesson .induction-hero { background-image: linear-gradient(125deg, #dff7ff, #f3e8ff 55%, #fce7f3) !important; }
      html.light-mode .induction-lesson .induction-proof-panel { background: linear-gradient(135deg, #f5f3ff, #fff 55%, #ecfeff) !important; }
      html.light-mode .induction-lesson .induction-proof-screen { background: #fff !important; }
      html.light-mode .induction-lesson .induction-proof-panel input,
      html.light-mode .induction-lesson .induction-proof-panel select { background: #fff !important; color: #334155 !important; border-color: #94a3b8 !important; }
      html.light-mode .induction-lesson :is(.text-white, .text-slate-100, .text-slate-200, .text-slate-300, .text-slate-400, [class*="text-white/"], [class*="text-slate-100/"], [class*="text-slate-200/"], [class*="text-slate-300/"], [class*="text-slate-400/"]) { color: #334155 !important; }
      html.light-mode .induction-lesson :is(.text-cyan-50, .text-cyan-100, .text-cyan-200, [class*="text-cyan-50/"], [class*="text-cyan-100/"], [class*="text-cyan-200/"]) { color: #0e7490 !important; }
      html.light-mode .induction-lesson :is(.text-amber-50, .text-amber-100, .text-amber-200, [class*="text-amber-50/"], [class*="text-amber-100/"], [class*="text-amber-200/"]) { color: #92400e !important; }
      html.light-mode .induction-lesson :is(.text-pink-50, .text-pink-100, .text-pink-200, [class*="text-pink-50/"], [class*="text-pink-100/"], [class*="text-pink-200/"]) { color: #9d174d !important; }
      html.light-mode .induction-lesson :is(.text-violet-100, .text-violet-200, [class*="text-violet-100/"], [class*="text-violet-200/"]) { color: #6d28d9 !important; }
      html.light-mode .induction-lesson :is(.text-emerald-100, .text-emerald-200, [class*="text-emerald-100/"], [class*="text-emerald-200/"]) { color: #047857 !important; }
      html.light-mode .induction-lesson :is(.text-orange-100, .text-orange-200, [class*="text-orange-100/"], [class*="text-orange-200/"]) { color: #c2410c !important; }
      html.light-mode .induction-lesson :is(.text-rose-100, .text-rose-200, [class*="text-rose-100/"], [class*="text-rose-200/"]) { color: #be123c !important; }
      html.light-mode .induction-lesson [class*="border-white/"] { border-color: rgb(51 65 85 / 18%) !important; }
      html.light-mode .induction-lesson svg circle[fill="#0c1a30"] { fill: #e0f2fe !important; }
      html.light-mode .induction-lesson svg circle[fill="#18243a"] { fill: #fff !important; }
      html.light-mode .induction-lesson svg text[fill="#cbd5e1"],
      html.light-mode .induction-lesson svg text[fill="#94a3b8"],
      html.light-mode .induction-lesson svg text[fill="#bae6fd"] { fill: #475569 !important; }
      @media (orientation: portrait) {
        .induction-lesson > div.fixed.left-0.bottom-0 { top: max(1rem, env(safe-area-inset-top, 0px)); bottom: auto; }
        .induction-lesson > main { padding-top: 8rem; }
      }
      @media (prefers-reduced-motion: reduce) {
        .induction-lesson *, .induction-lesson *::before, .induction-lesson *::after {
          scroll-behavior: auto !important;
          animation-duration: .01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: .01ms !important;
        }
      }
    `}</style>
    <PageNavigation prevPath="/sma/buku-animasi/notasi-sigma-dan-induksi-matematika" />
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-20 sm:px-7 sm:pt-11 lg:px-10">
      <header className="induction-hero relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(13,47,74,.97),rgba(28,27,61,.96)_55%,rgba(78,35,72,.9))] px-5 py-7 shadow-2xl shadow-black/30 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
        <div className="pointer-events-none absolute -right-2 top-12 h-44 w-44 rounded-full border border-pink-100/10" />
        <div className="relative grid items-center gap-7 md:grid-cols-[1.15fr_.85fr]">
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Matematika · SMA</span>
              <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[.15em] text-slate-300">Induksi Matematika</span>
            </div>
            <p className="mb-2 flex items-center gap-2 font-body text-xs font-bold uppercase tracking-[.22em] text-amber-200">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Buktikan polanya, bukan sekadar menebak
            </p>
            <h1 className="max-w-3xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl" data-testid="induction-lesson-title">
              Induksi <span className="bg-gradient-to-r from-cyan-200 via-amber-200 to-pink-200 bg-clip-text text-transparent">Matematika</span>
            </h1>
            <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">
              Bagaimana membuktikan sebuah pernyataan benar untuk banyak bilangan sekaligus? Gunakan ide domino: pastikan yang pertama berdiri, lalu tunjukkan setiap domino menjatuhkan domino berikutnya. Yuk, susun buktinya dengan rapi!
            </p>
          </div>
          <DominoMascot />
        </div>
      </header>

      <nav aria-label="Peta materi Induksi Matematika" className="mb-12 rounded-2xl border border-white/10 bg-[#0e192c]/90 p-4">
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
          <a href="#bengkel-bukti" className="rounded-full border border-violet-200/15 bg-violet-300/[.05] px-3 py-2 font-body text-xs font-bold text-violet-100 transition hover:border-violet-100/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200">
            Aktivitas interaktif
          </a>
        </div>
      </nav>

      <div className="space-y-14">
        <section id="ide-dasar" className="scroll-mt-6">
          <SectionHeading number="01" eyebrow="Ringkasan intisari" title="Induksi itu seperti rantai domino">
            Induksi matematika membuktikan klaim tentang semua bilangan bulat berurutan yang dimulai dari <InlineMath math="n_0" />. Bukti selalu punya dua gerakan: buktikan kasus awal, lalu buktikan bahwa kebenaran pada <InlineMath math="k" /> menjamin kebenaran pada <InlineMath math="k+1" />.
          </SectionHeading>
          <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-4 rounded-[1.8rem] border border-cyan-200/20 bg-gradient-to-br from-cyan-300/[.09] to-[#101a30] p-5 sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-cyan-100">Pola bukti empat langkah</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-200/15 bg-emerald-300/[.045] p-4"><p className="font-display font-bold text-emerald-100">1 · Basis</p><p className="mt-2 text-sm leading-relaxed text-slate-300">Periksa bahwa pernyataan benar untuk nilai awal <InlineMath math="n=n_0" />.</p></div>
                <div className="rounded-2xl border border-amber-200/15 bg-amber-300/[.045] p-4"><p className="font-display font-bold text-amber-100">2 · Hipotesis induksi</p><p className="mt-2 text-sm leading-relaxed text-slate-300">Anggap pernyataan benar untuk satu bilangan bulat sembarang <InlineMath math="n=k" />, dengan <InlineMath math="k\ge n_0" />.</p></div>
                <div className="rounded-2xl border border-violet-200/15 bg-violet-300/[.045] p-4"><p className="font-display font-bold text-violet-100">3 · Langkah induksi</p><p className="mt-2 text-sm leading-relaxed text-slate-300">Gunakan anggapan tadi untuk membuktikan bahwa pernyataan juga benar saat <InlineMath math="n=k+1" />.</p></div>
                <div className="rounded-2xl border border-pink-200/15 bg-pink-300/[.045] p-4"><p className="font-display font-bold text-pink-100">4 · Kesimpulan</p><p className="mt-2 text-sm leading-relaxed text-slate-300">Karena basis dan langkahnya terbukti, pernyataan benar untuk semua bilangan bulat <InlineMath math="n\ge n_0" />.</p></div>
              </div>
              <blockquote className="rounded-2xl border-l-4 border-amber-300 bg-amber-300/[.07] p-4 text-sm leading-relaxed text-amber-50">
                <strong>Catatan penting:</strong> hipotesis induksi bukan kesimpulan akhir. Kita menganggap <InlineMath math="P(k)" /> benar sementara, lalu wajib menunjukkan <InlineMath math="P(k+1)" /> benar dengan memakai anggapan itu.
              </blockquote>
            </div>
            <div className="flex flex-col justify-center gap-4 rounded-[1.8rem] border border-violet-200/20 bg-violet-300/[.055] p-5 sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-violet-100">Kerangka umum</h3>
              <Formula math="P(n_0)" tone="amber" />
              <div className="flex justify-center text-violet-200/70"><ArrowDown className="h-5 w-5" aria-hidden="true" /></div>
              <Formula math="P(k)\\Longrightarrow P(k+1)" tone="violet" />
              <div className="flex justify-center text-violet-200/70"><ArrowDown className="h-5 w-5" aria-hidden="true" /></div>
              <Formula math="\\therefore\\ P(n)\\quad\\forall n\\ge n_0" tone="cyan" />
              <p className="text-sm leading-relaxed text-slate-300">Pilih basis sesuai domain klaim. Jika pernyataan dimulai dari <InlineMath math="n=0" />, jangan menguji basis di <InlineMath math="n=1" /> saja.</p>
            </div>
          </div>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Jumlah bilangan asli pertama" problem={<>Buktikan bahwa untuk setiap <InlineMath math="n\ge1" />, <InlineMath math="1+2+\cdots+n=\frac{n(n+1)}2" />.</>} answer={<>Rumus jumlah <InlineMath math="n" /> bilangan asli terbukti untuk semua <InlineMath math="n\ge1" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> untuk <InlineMath math="n=1" />, ruas kiri <InlineMath math="1" /> dan ruas kanan <InlineMath math="\frac{1(2)}2=1" />. Benar.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="1+2+\cdots+k=\frac{k(k+1)}2" /> benar.</p>
              <p><strong className="text-violet-100">Langkah:</strong> tambahkan suku berikutnya <InlineMath math="k+1" /> pada kedua bentuk jumlah.</p>
              <Formula math="\begin{aligned}1+\cdots+k+(k+1)&=\frac{k(k+1)}2+(k+1)\\&=\frac{(k+1)(k+2)}2\end{aligned}" />
              <p>Hasilnya tepat rumus yang sama untuk <InlineMath math="k+1" />.</p>
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Jumlah bilangan ganjil" problem={<>Buktikan bahwa <InlineMath math="1+3+\cdots+(2n-1)=n^2" /> untuk semua <InlineMath math="n\ge1" />.</>} answer={<>Jumlah <InlineMath math="n" /> bilangan ganjil pertama adalah <InlineMath math="n^2" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> saat <InlineMath math="n=1" />, didapat <InlineMath math="1=1^2" />.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="1+3+\cdots+(2k-1)=k^2" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> suku ganjil sesudah <InlineMath math="2k-1" /> adalah <InlineMath math="2k+1" />.</p>
              <Formula math="\begin{aligned}1+3+\cdots+(2k-1)+(2k+1)&=k^2+2k+1\\&=(k+1)^2\end{aligned}" />
              <p>Jadi pernyataan berlaku juga untuk indeks berikutnya.</p>
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Pertidaksamaan eksponensial" problem={<>Buktikan <InlineMath math="4^n\ge3n+1" /> untuk semua bilangan bulat <InlineMath math="n\ge1" />.</>} answer={<>Pertidaksamaan <InlineMath math="4^n\ge3n+1" /> benar untuk setiap <InlineMath math="n\ge1" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> <InlineMath math="4^1=4=3(1)+1" />, jadi benar.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="4^k\ge3k+1" /> untuk suatu <InlineMath math="k\ge1" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> kalikan kedua ruas hipotesis dengan <InlineMath math="4" /> yang positif.</p>
              <Formula math="4^{k+1}=4\\cdot4^k\\ge4(3k+1)=12k+4\\ge3k+4=3(k+1)+1" />
              <p>Ketaksamaan terakhir benar karena <InlineMath math="12k+4-(3k+4)=9k\ge0" />.</p>
            </ExampleCard>
          </div>
        </section>

        <section id="identitas-jumlah" className="scroll-mt-6">
          <SectionHeading number="02" eyebrow="Ringkasan intisari" title="Membuktikan identitas jumlah">
            Untuk identitas yang memuat sigma, langkah induksi biasanya berarti mengambil jumlah sampai <InlineMath math="k" /> yang sudah diasumsikan benar, lalu menambahkan satu suku berikutnya.
          </SectionHeading>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/[.055] p-4"><p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-200">Perhatikan</p><p className="text-sm leading-relaxed text-slate-300">Bagian jumlah hingga <InlineMath math="k" /> diganti dengan bentuk pada hipotesis.</p></div>
            <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.055] p-4"><p className="mb-2 text-xs font-black uppercase tracking-wider text-amber-200">Tambahkan</p><p className="text-sm leading-relaxed text-slate-300">Suku yang belum masuk adalah suku untuk indeks <InlineMath math="k+1" />.</p></div>
            <div className="rounded-2xl border border-violet-200/20 bg-violet-300/[.055] p-4"><p className="mb-2 text-xs font-black uppercase tracking-wider text-violet-200">Faktorkan</p><p className="text-sm leading-relaxed text-slate-300">Rapikan hingga ruas yang diperoleh sama dengan rumus pada <InlineMath math="k+1" />.</p></div>
          </div>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Jumlah kuadrat bilangan asli" problem={<>Buktikan <InlineMath math="\sum_{j=1}^{n}j^2=\frac{n(n+1)(2n+1)}6" /> untuk <InlineMath math="n\ge1" />.</>} answer={<>Rumus jumlah kuadrat terbukti untuk semua <InlineMath math="n\ge1" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> <InlineMath math="1^2=1" /> dan <InlineMath math="\frac{1(2)(3)}6=1" />.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="\sum_{j=1}^{k}j^2=\frac{k(k+1)(2k+1)}6" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> tambahkan <InlineMath math="(k+1)^2" />, lalu faktorkan.</p>
              <Formula math="\begin{aligned}\sum_{j=1}^{k+1}j^2&=\frac{k(k+1)(2k+1)}6+(k+1)^2\\&=\frac{(k+1)(k+2)(2k+3)}6\end{aligned}" />
              <p>Bentuk akhir tepat rumus jumlah kuadrat dengan <InlineMath math="n=k+1" />.</p>
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Jumlah pangkat dua" problem={<>Buktikan <InlineMath math="1+2+4+\cdots+2^{n-1}=2^n-1" /> untuk <InlineMath math="n\ge1" />.</>} answer={<>Identitas jumlah pangkat dua benar untuk semua <InlineMath math="n\ge1" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> untuk <InlineMath math="n=1" />, ruas kiri <InlineMath math="1" /> dan ruas kanan <InlineMath math="2-1=1" />.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="1+2+\cdots+2^{k-1}=2^k-1" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> jumlah untuk <InlineMath math="k+1" /> menambahkan suku baru <InlineMath math="2^k" />.</p>
              <Formula math="1+\\cdots+2^{k-1}+2^k=(2^k-1)+2^k=2^{k+1}-1" />
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Jumlah kubik sebagai kuadrat jumlah" problem={<>Buktikan <InlineMath math="\sum_{j=1}^{n}j^3=\left(\frac{n(n+1)}2\right)^2" /> untuk <InlineMath math="n\ge1" />.</>} answer={<>Jumlah kubik sama dengan kuadrat jumlah bilangan asli pertama.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> <InlineMath math="1^3=1=\left(\frac{1(2)}2\right)^2" />.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="\sum_{j=1}^{k}j^3=\left(\frac{k(k+1)}2\right)^2" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> tambahkan <InlineMath math="(k+1)^3" /> lalu ubah bentuk menjadi kuadrat sempurna.</p>
              <Formula math="\begin{aligned}\sum_{j=1}^{k+1}j^3&=\left(\frac{k(k+1)}2\right)^2+(k+1)^3\\&=(k+1)^2\left(\frac{k^2}4+k+1\right)\\&=\left(\frac{(k+1)(k+2)}2\right)^2\end{aligned}" />
              <p>Hasilnya cocok dengan pernyataan untuk <InlineMath math="k+1" />.</p>
            </ExampleCard>
          </div>
        </section>

        <section id="aplikasi" className="scroll-mt-6">
          <SectionHeading number="03" eyebrow="Ringkasan intisari" title="Keterbagian dan pertidaksamaan">
            Induksi tidak hanya membuktikan rumus jumlah. Ia juga ampuh untuk menunjukkan suatu bentuk selalu kelipatan bilangan tertentu atau suatu pertidaksamaan berlaku mulai dari batas yang ditetapkan.
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.8rem] border border-pink-200/20 bg-pink-300/[.055] p-5"><h3 className="font-display text-lg font-extrabold text-pink-100">Keterbagian</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Jika hipotesis menyatakan <InlineMath math="d\mid A_k" />, tulis juga sebagai <InlineMath math="A_k=dq" /> untuk suatu bilangan bulat <InlineMath math="q" />. Bentuk ini sering membantu menampakkan faktor <InlineMath math="d" /> pada langkah berikutnya.</p></div>
            <div className="rounded-[1.8rem] border border-amber-200/20 bg-amber-300/[.055] p-5"><h3 className="font-display text-lg font-extrabold text-amber-100">Pertidaksamaan</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Gunakan operasi yang mempertahankan arah tanda. Mengalikan dengan bilangan positif menjaga tanda; mengalikan dengan bilangan negatif membaliknya.</p></div>
          </div>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Pangkat enam selalu satu lebih besar dari kelipatan lima" problem={<>Buktikan <InlineMath math="5\mid(6^n-1)" /> untuk semua <InlineMath math="n\ge1" />.</>} answer={<>Untuk setiap <InlineMath math="n\ge1" />, <InlineMath math="6^n-1" /> habis dibagi <InlineMath math="5" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> <InlineMath math="6^1-1=5" />, kelipatan <InlineMath math="5" />.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> tulis <InlineMath math="6^k-1=5q" /> untuk suatu bilangan bulat <InlineMath math="q" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> gunakan identitas berikut.</p>
              <Formula math="\begin{aligned}6^{k+1}-1&=6(6^k-1)+5\\&=6(5q)+5\\&=5(6q+1)\end{aligned}" />
              <p>Jadi bentuk untuk <InlineMath math="k+1" /> juga kelipatan <InlineMath math="5" />.</p>
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Membandingkan pangkat dua dengan bilangan" problem={<>Buktikan <InlineMath math="2^n\ge n+1" /> untuk semua bilangan bulat <InlineMath math="n\ge0" />.</>} answer={<>Pertidaksamaan berlaku untuk setiap <InlineMath math="n\ge0" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> saat <InlineMath math="n=0" />, <InlineMath math="1\ge1" />.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="2^k\ge k+1" /> untuk suatu <InlineMath math="k\ge0" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> kalikan kedua ruas dengan <InlineMath math="2" /> yang positif.</p>
              <Formula math="2^{k+1}=2\\cdot2^k\\ge2(k+1)\\ge k+2" />
              <p>Ketaksamaan terakhir benar karena <InlineMath math="2k+2\ge k+2" /> setara dengan <InlineMath math="k\ge0" />.</p>
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Selisih kubik dan bilangan selalu kelipatan enam" problem={<>Buktikan <InlineMath math="6\mid(n^3-n)" /> untuk semua bilangan bulat <InlineMath math="n\ge1" />.</>} answer={<>Bilangan <InlineMath math="n^3-n" /> selalu habis dibagi <InlineMath math="6" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> untuk <InlineMath math="n=1" />, <InlineMath math="1^3-1=0" />, yang habis dibagi <InlineMath math="6" />.</p>
              <p><strong className="text-amber-100">Hipotesis:</strong> anggap <InlineMath math="k^3-k=6q" /> untuk bilangan bulat <InlineMath math="q" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> pisahkan bagian hipotesis dari tambahan baru.</p>
              <Formula math="\begin{aligned}(k+1)^3-(k+1)&=(k^3-k)+3k(k+1)\\&=6q+3k(k+1)\end{aligned}" />
              <p>Dua bilangan berurutan <InlineMath math="k" /> dan <InlineMath math="k+1" /> salah satunya genap, sehingga <InlineMath math="k(k+1)=2r" /> untuk suatu bilangan bulat <InlineMath math="r" />. Maka tambahan itu <InlineMath math="3(2r)=6r" /> dan seluruh hasil habis dibagi enam.</p>
            </ExampleCard>
          </div>
        </section>

        <section id="induksi-kuat" className="scroll-mt-6">
          <SectionHeading number="04" eyebrow="Ringkasan intisari" title="Induksi kuat: boleh memakai semua langkah sebelumnya">
            Pada induksi biasa, langkah <InlineMath math="k\to k+1" /> memakai <InlineMath math="P(k)" />. Pada induksi kuat, untuk membuktikan <InlineMath math="P(k+1)" />, kita boleh menganggap semua pernyataan <InlineMath math="P(n_0),P(n_0+1),\ldots,P(k)" /> sudah benar.
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.8rem] border border-violet-200/20 bg-violet-300/[.055] p-5">
              <h3 className="font-display text-lg font-extrabold text-violet-100">Prinsip induksi kuat</h3>
              <Formula math="P(n_0),P(n_0+1),\\ldots,P(k)\\Longrightarrow P(k+1)" tone="violet" />
              <p className="mt-3 text-sm leading-relaxed text-slate-300">Tetap perlu membuktikan semua kasus dasar yang dibutuhkan. Pilihannya bergantung pada seberapa banyak nilai sebelumnya yang dipakai dalam langkah pembuktian.</p>
            </div>
            <div className="rounded-[1.8rem] border border-amber-200/20 bg-amber-300/[.055] p-5">
              <h3 className="font-display text-lg font-extrabold text-amber-100">Kapan dipakai?</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">Gunakan saat objek untuk <InlineMath math="k+1" /> dibangun dari beberapa ukuran yang lebih kecil, bukan hanya dari ukuran <InlineMath math="k" />. Faktorisasi bilangan dan relasi Fibonacci adalah contoh alaminya.</p>
            </div>
          </div>
          <div className="mt-6 space-y-5">
            <ExampleCard number={1} difficulty="Mudah" title="Setiap bilangan bulat minimal dua punya faktor prima" problem={<>Buktikan setiap bilangan bulat <InlineMath math="n\ge2" /> dapat ditulis sebagai hasil kali bilangan-bilangan prima.</>} answer={<>Setiap bilangan bulat <InlineMath math="n\ge2" /> memiliki faktorisasi prima.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> <InlineMath math="2" /> adalah bilangan prima, sehingga dirinya sendiri merupakan faktorisasi prima.</p>
              <p><strong className="text-amber-100">Hipotesis kuat:</strong> anggap setiap bilangan dari <InlineMath math="2" /> sampai <InlineMath math="k" /> memiliki faktorisasi prima.</p>
              <p><strong className="text-violet-100">Langkah:</strong> tinjau <InlineMath math="k+1" />. Jika prima, selesai. Jika komposit, tulis <InlineMath math="k+1=ab" /> dengan <InlineMath math="2\le a,b\le k" />.</p>
              <p>Menurut hipotesis kuat, <InlineMath math="a" /> dan <InlineMath math="b" /> masing-masing merupakan hasil kali bilangan prima. Mengalikan kedua faktorisasi itu memberi faktorisasi prima untuk <InlineMath math="k+1" />.</p>
            </ExampleCard>
            <ExampleCard number={2} difficulty="Sedang" title="Menyusun nilai dengan perangko empat dan lima" problem={<>Buktikan setiap bilangan bulat <InlineMath math="N\ge12" /> dapat ditulis sebagai <InlineMath math="N=4a+5b" /> dengan <InlineMath math="a,b\ge0" /> bilangan bulat.</>} answer={<>Semua nilai bulat mulai dari <InlineMath math="12" /> dapat dibuat memakai perangko bernilai <InlineMath math="4" /> dan <InlineMath math="5" />.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> empat nilai awal dapat dibuat: <InlineMath math="12=4(3)" />, <InlineMath math="13=2(4)+5" />, <InlineMath math="14=4+2(5)" />, dan <InlineMath math="15=3(5)" />.</p>
              <p><strong className="text-amber-100">Hipotesis kuat:</strong> anggap semua nilai dari <InlineMath math="12" /> sampai <InlineMath math="k" /> bisa dibuat.</p>
              <p><strong className="text-violet-100">Langkah:</strong> untuk <InlineMath math="k+1\ge16" />, nilai <InlineMath math="(k+1)-4=k-3" /> memenuhi <InlineMath math="12\le k-3\le k" />.</p>
              <p>Menurut hipotesis, <InlineMath math="k-3=4a+5b" />. Tambahkan satu perangko bernilai empat: <InlineMath math="k+1=4(a+1)+5b" />.</p>
            </ExampleCard>
            <ExampleCard number={3} difficulty="Menantang" title="Batas atas bilangan Fibonacci" problem={<>Dengan <InlineMath math="F_1=F_2=1" /> dan <InlineMath math="F_{n+1}=F_n+F_{n-1}" />, buktikan <InlineMath math="F_n\le2^{n-1}" /> untuk semua <InlineMath math="n\ge1" />.</>} answer={<>Batas <InlineMath math="F_n\le2^{n-1}" /> berlaku untuk seluruh indeks positif.</>}>
              <p><strong className="text-emerald-100">Basis:</strong> <InlineMath math="F_1=1\le1" /> dan <InlineMath math="F_2=1\le2" />. Dua basis diperlukan karena rekurens memakai dua suku sebelumnya.</p>
              <p><strong className="text-amber-100">Hipotesis kuat:</strong> anggap <InlineMath math="F_j\le2^{j-1}" /> untuk setiap <InlineMath math="1\le j\le k" />, dengan <InlineMath math="k\ge2" />.</p>
              <p><strong className="text-violet-100">Langkah:</strong> gunakan dua kasus terakhir dari hipotesis.</p>
              <Formula math="\begin{aligned}F_{k+1}&=F_k+F_{k-1}\\&\le2^{k-1}+2^{k-2}=3\cdot2^{k-2}\\&\le4\cdot2^{k-2}=2^k\end{aligned}" />
              <p>Dengan demikian klaim terbukti untuk indeks berikutnya.</p>
            </ExampleCard>
          </div>
        </section>

        <section id="bengkel-bukti" className="scroll-mt-6">
          <div className="mb-6">
            <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-violet-200/80">Aktivitas interaktif</p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Bengkel Bukti Domino</h2>
            <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">
              Pilih satu klaim, ubah nilai <InlineMath math="n" /> untuk menguji contoh numerik, lalu putar atau bedah urutan pembuktiannya.
            </p>
          </div>
          <ProofExplorer />
        </section>
      </div>

      <aside className="mt-14 rounded-[1.8rem] border border-emerald-200/20 bg-emerald-300/[.055] p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-emerald-300/10 text-emerald-100">
            <Lightbulb className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-xl font-extrabold text-emerald-100">Checklist bukti induksi</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-200">
              <li>• Tulis jelas nilai awal dan pastikan basisnya benar.</li>
              <li>• Nyatakan hipotesis untuk bilangan bulat sembarang <InlineMath math="k" />.</li>
              <li>• Tunjukkan langkah untuk <InlineMath math="k+1" /> dengan benar-benar memakai hipotesis.</li>
              <li>• Akhiri dengan kesimpulan yang menyebut semua nilai dalam domain.</li>
            </ul>
            <p className="mt-4 text-sm font-semibold text-emerald-100">
              Mantap! Dengan dasar dan langkah yang tersambung, pola yang tak berujung bisa dibuktikan dengan argumen yang rapi.
            </p>
          </div>
        </div>
      </aside>
    </main>
  </div>
);

export default SmaInduksiMatematikaPage;
