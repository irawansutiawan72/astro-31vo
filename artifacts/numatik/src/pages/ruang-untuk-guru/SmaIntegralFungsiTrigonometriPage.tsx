import { useEffect, useState } from "react";
import { Activity, Check, Lightbulb, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { playPopSound } from "@/hooks/useAudio";

type ExampleData = {
  question: string;
  steps: string[];
  result: string;
};

type LessonData = {
  title: string;
  summary: string;
  prompt: string;
  tip: string;
  examples: [ExampleData, ExampleData, ExampleData];
};

const lessons: LessonData[] = [
  {
    title: "Integral Dasar Sinus dan Cosinus",
    summary: "Integral tak tentu mencari keluarga fungsi yang turunannya kembali menjadi integran. Ingat pasangan utama ini, lalu sesuaikan dengan turunan sudut di dalamnya.",
    prompt: "Kenali fungsi trigonometrinya. Jika sudutnya bukan hanya x, bagi hasil integral dengan faktor turunan sudut tersebut.",
    tip: "Turunkan jawabanmu untuk mengecek hasil. Jangan lupa konstanta integrasi C.",
    examples: [
      {
        question: String.raw`\text{Hitung }\int\sin x\,dx.`,
        steps: [
          String.raw`\frac{d}{dx}(-\cos x)=\sin x`,
          String.raw`\int\sin x\,dx=-\cos x+C`,
        ],
        result: String.raw`-\cos x+C.`,
      },
      {
        question: String.raw`\text{Hitung }\int\cos(3x)\,dx.`,
        steps: [
          String.raw`u=3x,\quad du=3\,dx,\quad dx=\frac13\,du`,
          String.raw`\int\cos(3x)\,dx=\frac13\int\cos u\,du`,
          String.raw`\frac13\sin u+C=\frac13\sin(3x)+C`,
        ],
        result: String.raw`\frac13\sin(3x)+C.`,
      },
      {
        question: String.raw`\text{Tentukan }\int\left(4\sin(2x)-3\cos x\right)\,dx.`,
        steps: [
          String.raw`\int4\sin(2x)\,dx=-2\cos(2x)`,
          String.raw`\int-3\cos x\,dx=-3\sin x`,
          String.raw`\text{Gabungkan hasil dan tambahkan }C`,
        ],
        result: String.raw`-2\cos(2x)-3\sin x+C.`,
      },
    ],
  },
  {
    title: "Integral Tangen, Cotangen, Sekan, dan Kosekan",
    summary: "Beberapa integral trigonometri menghasilkan logaritma natural. Bentuk nilai mutlak menjaga hasil tetap sesuai pada setiap interval domain fungsi.",
    prompt: "Untuk integral yang menghasilkan ln, perhatikan nilai mutlak serta interval tempat fungsi terdefinisi.",
    tip: "Ingat pasangan logaritma: integral tangen bisa ditulis sebagai −ln|cos x|, sedangkan integral cotangen menjadi ln|sin x|.",
    examples: [
      {
        question: String.raw`\text{Hitung }\int\tan x\,dx.`,
        steps: [
          String.raw`\tan x=\frac{\sin x}{\cos x}`,
          String.raw`u=\cos x,\quad du=-\sin x\,dx`,
          String.raw`\int\frac{\sin x}{\cos x}\,dx=-\int\frac1u\,du=-\ln|u|+C`,
        ],
        result: String.raw`-\ln|\cos x|+C.`,
      },
      {
        question: String.raw`\text{Tentukan }\int2\cot(2x)\,dx.`,
        steps: [
          String.raw`u=2x,\quad du=2\,dx`,
          String.raw`\int2\cot(2x)\,dx=\int\cot u\,du`,
          String.raw`\int\cot u\,du=\ln|\sin u|+C`,
        ],
        result: String.raw`\ln|\sin(2x)|+C.`,
      },
      {
        question: String.raw`\text{Hitung }\int\sec(3x)\,dx.`,
        steps: [
          String.raw`u=3x,\quad du=3\,dx,\quad dx=\frac13\,du`,
          String.raw`\int\sec(3x)\,dx=\frac13\int\sec u\,du`,
          String.raw`\int\sec u\,du=\ln|\sec u+\tan u|+C`,
        ],
        result: String.raw`\frac13\ln|\sec(3x)+\tan(3x)|+C.`,
      },
    ],
  },
  {
    title: "Pangkat dan Hasil Kali dengan Identitas Trigonometri",
    summary: "Pangkat genap sinus atau cosinus lebih mudah diintegralkan setelah memakai identitas sudut ganda. Untuk pangkat ganjil, pisahkan satu faktor dan ubah sisanya dengan identitas dasar.",
    prompt: "Sederhanakan integran lebih dulu. Pilih identitas yang membuat integral berubah menjadi bentuk dasar atau substitusi sederhana.",
    tip: "Gunakan sin²x = (1 − cos 2x)/2 dan cos²x = (1 + cos 2x)/2 untuk pangkat dua.",
    examples: [
      {
        question: String.raw`\text{Hitung }\int\sin^2x\,dx.`,
        steps: [
          String.raw`\sin^2x=\frac{1-\cos(2x)}2`,
          String.raw`\int\sin^2x\,dx=\frac12\int1\,dx-\frac12\int\cos(2x)\,dx`,
          String.raw`=\frac{x}{2}-\frac{\sin(2x)}4+C`,
        ],
        result: String.raw`\frac{x}{2}-\frac{\sin(2x)}4+C.`,
      },
      {
        question: String.raw`\text{Tentukan }\int\cos^2(3x)\,dx.`,
        steps: [
          String.raw`\cos^2(3x)=\frac{1+\cos(6x)}2`,
          String.raw`\int\cos^2(3x)\,dx=\frac12\int1\,dx+\frac12\int\cos(6x)\,dx`,
          String.raw`=\frac{x}{2}+\frac{\sin(6x)}{12}+C`,
        ],
        result: String.raw`\frac{x}{2}+\frac{\sin(6x)}{12}+C.`,
      },
      {
        question: String.raw`\text{Hitung }\int\cos^3x\,dx.`,
        steps: [
          String.raw`\cos^3x=\cos x(1-\sin^2x)`,
          String.raw`u=\sin x,\quad du=\cos x\,dx`,
          String.raw`\int(1-u^2)\,du=u-\frac{u^3}{3}+C`,
        ],
        result: String.raw`\sin x-\frac{\sin^3x}{3}+C.`,
      },
    ],
  },
  {
    title: "Substitusi pada Fungsi Trigonometri Berlapis",
    summary: "Jika sudut trigonometri berisi fungsi lain, substitusi membantu membalik aturan rantai. Cari bagian dalam beserta turunannya yang muncul sebagai faktor di luar.",
    prompt: "Tetapkan u sebagai bagian dalam, ubah seluruh faktor dx ke du, integralkan, lalu kembalikan u ke bentuk x.",
    tip: "Kalau turunan bagian dalam hanya berbeda faktor konstanta, keluarkan atau masukkan faktor itu agar pas.",
    examples: [
      {
        question: String.raw`\text{Hitung }\int\cos\left(2x+\frac{\pi}{3}\right)\,dx.`,
        steps: [
          String.raw`u=2x+\frac{\pi}{3},\quad du=2\,dx`,
          String.raw`dx=\frac12\,du`,
          String.raw`\int\cos u\,\frac12du=\frac12\sin u+C`,
        ],
        result: String.raw`\frac12\sin\left(2x+\frac{\pi}{3}\right)+C.`,
      },
      {
        question: String.raw`\text{Tentukan }\int x\sin(x^2+1)\,dx.`,
        steps: [
          String.raw`u=x^2+1,\quad du=2x\,dx`,
          String.raw`x\,dx=\frac12du`,
          String.raw`\int x\sin(x^2+1)\,dx=\frac12\int\sin u\,du=-\frac12\cos u+C`,
        ],
        result: String.raw`-\frac12\cos(x^2+1)+C.`,
      },
      {
        question: String.raw`\text{Hitung }\int\frac{\sin\sqrt{x}}{\sqrt{x}}\,dx,\quad x>0.`,
        steps: [
          String.raw`u=\sqrt{x},\quad x=u^2,\quad dx=2u\,du`,
          String.raw`\frac{\sin\sqrt{x}}{\sqrt{x}}\,dx=\frac{\sin u}{u}(2u\,du)=2\sin u\,du`,
          String.raw`\int2\sin u\,du=-2\cos u+C`,
        ],
        result: String.raw`-2\cos\sqrt{x}+C.`,
      },
    ],
  },
];

const Formula = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "violet" | "amber" | "emerald" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    violet: "border-violet-300/20 bg-violet-300/[.07] text-violet-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    emerald: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center ${tones[tone]} sm:px-5`}><BlockMath math={math} /></div>;
};

const LessonSection = ({ index, lesson }: { index: number; lesson: LessonData }) => (
  <section id={`trig-integral-${index}`} className="scroll-mt-6 space-y-4">
    <div className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[.07] font-display text-sm font-black text-white">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{lesson.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300"><strong className="text-cyan-100">Ringkasan intisari:</strong> {lesson.summary}</p>
      </div>
    </div>
    <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[.05] p-4">
      <p className="text-sm font-bold text-white">{lesson.prompt}</p>
      <blockquote className="mt-3 border-l-4 border-amber-300/70 bg-slate-950/40 px-4 py-3 text-sm leading-6 text-amber-50">
        <strong>Tips:</strong> {lesson.tip}
      </blockquote>
    </div>
    <div className="grid gap-4 lg:grid-cols-3">
      {lesson.examples.map((example, exampleIndex) => (
        <article key={`${index}-${exampleIndex}`} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-300/15 font-black text-orange-200">{exampleIndex + 1}</span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white">{["Mudah", "Sedang", "Sulit"][exampleIndex]}</span>
          </div>
          <div className="space-y-3 p-4">
            <p className="text-xs font-black uppercase tracking-wider text-amber-200">Soal</p>
            <Formula math={example.question} tone="amber" />
            <p className="text-xs font-black uppercase tracking-wider text-cyan-200">Pembahasan langkah demi langkah</p>
            {example.steps.map((step, stepIndex) => (
              <Formula key={stepIndex} math={step} tone={stepIndex === example.steps.length - 1 ? "emerald" : "cyan"} />
            ))}
            <p className="flex items-center gap-2 text-xs font-bold text-emerald-100"><Check className="h-4 w-4 shrink-0" aria-hidden="true" />Kesimpulan</p>
            <Formula math={example.result} tone="violet" />
          </div>
        </article>
      ))}
    </div>
  </section>
);

type TrigFunction = "sin" | "cos";

const IntegralAreaLab = () => {
  const [fn, setFn] = useState<TrigFunction>("cos");
  const [upperBound, setUpperBound] = useState(1.2);
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const width = 720;
  const height = 340;
  const left = 48;
  const right = 22;
  const top = 24;
  const bottom = 40;
  const plotHeight = height - top - bottom;
  const xToSvg = (x: number) => left + (x / (2 * Math.PI)) * (width - left - right);
  const yToSvg = (y: number) => top + plotHeight / 2 - y * 82;
  const curve = fn === "sin" ? Math.sin : Math.cos;
  const accumulated = fn === "sin" ? 1 - Math.cos(upperBound) : Math.sin(upperBound);
  const curvePath = Array.from({ length: 181 }, (_, index) => {
    const x = (index / 180) * 2 * Math.PI;
    return `${index === 0 ? "M" : "L"}${xToSvg(x).toFixed(2)},${yToSvg(curve(x)).toFixed(2)}`;
  }).join(" ");
  const areaPolygons = Array.from({ length: 120 }, (_, index) => {
    const x1 = (index / 120) * upperBound;
    const x2 = (Math.min(index + 1, 120) / 120) * upperBound;
    const y1 = curve(x1);
    const y2 = curve(x2);
    const color = (y1 + y2) / 2 >= 0 ? "#34d399" : "#fb7185";
    return {
      color,
      path: `M${xToSvg(x1).toFixed(2)},${yToSvg(0)} L${xToSvg(x1).toFixed(2)},${yToSvg(y1).toFixed(2)} L${xToSvg(x2).toFixed(2)},${yToSvg(y2).toFixed(2)} L${xToSvg(x2).toFixed(2)},${yToSvg(0)} Z`,
    };
  });

  useEffect(() => {
    if (!playing || shouldReduceMotion) return;
    const timer = window.setTimeout(() => {
      const next = upperBound + (2 * Math.PI) / 150;
      if (next >= 2 * Math.PI) {
        setUpperBound(0);
        setPlaying(false);
      } else {
        setUpperBound(next);
      }
    }, 55);
    return () => window.clearTimeout(timer);
  }, [playing, shouldReduceMotion, upperBound]);

  useEffect(() => {
    if (shouldReduceMotion) setPlaying(false);
  }, [shouldReduceMotion]);

  const reset = () => {
    setFn("cos");
    setUpperBound(0);
    setPlaying(false);
  };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(8,47,73,.9),rgba(8,19,38,.98))]" aria-labelledby="trig-integral-lab-heading">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/70">Animasi interaktif · luas bertanda</p>
          <h3 id="trig-integral-lab-heading" className="font-display text-lg font-extrabold text-white">Lihat integralnya bertambah!</h3>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Ulangi
        </button>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[1.2fr_.8fr]">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Grafik sinus atau cosinus dengan daerah integral bertanda yang bertambah saat batas atas digeser" className="block h-auto w-full rounded-2xl border border-white/10 bg-[#071326]">
          <defs>
            <pattern id="integral-trig-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#64748b" strokeOpacity=".2" /></pattern>
            <clipPath id="integral-trig-clip"><rect x={left} y={top} width={width - left - right} height={plotHeight} /></clipPath>
          </defs>
          <rect x="0" y="0" width={width} height={height} fill="url(#integral-trig-grid)" />
          <line x1={left} y1={yToSvg(0)} x2={width - right} y2={yToSvg(0)} stroke="#cbd5e1" strokeOpacity=".6" />
          <line x1={left} y1={top} x2={left} y2={height - bottom} stroke="#cbd5e1" strokeOpacity=".4" />
          <g clipPath="url(#integral-trig-clip)">
            {areaPolygons.map((area, index) => <path key={index} d={area.path} fill={area.color} fillOpacity=".24" stroke="none" />)}
            <path d={curvePath} fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
            <line x1={xToSvg(upperBound)} y1={top} x2={xToSvg(upperBound)} y2={height - bottom} stroke="#fbbf24" strokeWidth="2" strokeDasharray="7 6" />
            <circle cx={xToSvg(upperBound)} cy={yToSvg(curve(upperBound))} r="7" fill="#f472b6" stroke="#fff" strokeWidth="2" />
          </g>
          <text x={left + 8} y="20" fill="#67e8f9" fontSize="13" fontWeight="700">{fn === "cos" ? "f(t) = cos t" : "f(t) = sin t"}</text>
          <text x={width - 166} y="20" fill="#fcd34d" fontSize="12">batas atas a</text>
        </svg>
        <div className="space-y-4">
          <label className="block font-body text-xs font-bold text-slate-200" htmlFor="integral-trig-function">Pilih kurva</label>
          <select id="integral-trig-function" value={fn} onChange={(event) => {
            if (event.target.value === "sin" || event.target.value === "cos") setFn(event.target.value);
          }} className="w-full rounded-xl border border-cyan-100/20 bg-[#071326] px-3 py-2.5 text-sm text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
            <option value="cos">Cosinus</option>
            <option value="sin">Sinus</option>
          </select>
          <label className="block font-body text-xs font-bold text-slate-200" htmlFor="integral-trig-upper-bound">
            Geser batas atas · <InlineMath math={`a=${upperBound.toFixed(2)}\\text{ rad}`} />
          </label>
          <input id="integral-trig-upper-bound" type="range" min="0" max={2 * Math.PI} step="0.01" value={upperBound} onChange={(event) => setUpperBound(Number(event.target.value))} className="w-full accent-pink-400" />
          <div className="rounded-2xl border border-emerald-200/20 bg-emerald-300/[.07] p-4 text-sm leading-relaxed text-slate-200" aria-live="polite">
            <p className="mb-2 font-bold text-emerald-100">Akumulasi luas bertanda dari <InlineMath math="0" /> sampai <InlineMath math="a" /></p>
            <p><InlineMath math={fn === "cos" ? String.raw`\int_0^a\cos t\,dt=\sin a` : String.raw`\int_0^a\sin t\,dt=1-\cos a`} /></p>
            <p className="mt-2">Nilai saat ini: <InlineMath math={accumulated.toFixed(3)} /></p>
            <p className="mt-3 text-xs text-slate-300">Hijau menandai daerah di atas sumbu. Merah muda menandai daerah di bawah sumbu yang mengurangi nilai integral.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={Boolean(shouldReduceMotion)} onClick={() => { playPopSound(); setPlaying((current) => !current); }} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/10 px-4 py-2.5 font-body text-xs font-bold text-cyan-50 hover:bg-cyan-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 disabled:cursor-not-allowed disabled:opacity-50">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {playing ? "Jeda" : "Mainkan"}
            </button>
            <button type="button" onClick={() => setUpperBound(0)} className="rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">Mulai dari nol</button>
          </div>
          {shouldReduceMotion && <p className="text-xs leading-relaxed text-slate-400">Animasi otomatis dijeda sesuai preferensi perangkat. Batas atas tetap bisa digeser manual.</p>}
        </div>
      </div>
    </section>
  );
};

const SmaIntegralFungsiTrigonometriPage = () => (
  <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes integral-wave{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      .integral-wave{animation:integral-wave 4s ease-in-out infinite}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important}}
    `}</style>
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/integral-fungsi-trigonometri" />
    <main className="relative z-10 mx-auto w-full max-w-6xl space-y-10 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
      <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
        <div className="relative">
          <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Buku Animasi Matematika · SMA · Peminatan MIPA</div>
          <p className="mb-2 text-sm font-black text-amber-200">Halo, penjelajah pola!</p>
          <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">Integral Fungsi Trigonometri</h1>
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">
            Siap mengubah gelombang menjadi antiturunan? Kita akan mengenali pola sinus dan cosinus, menaklukkan fungsi sekawan, menyederhanakan pangkat, dan memakai substitusi seperti membalik aturan rantai.
          </p>
          <p className="mt-4 max-w-4xl rounded-xl border border-amber-200/20 bg-amber-200/[.07] px-4 py-3 text-sm leading-6 text-amber-50">
            <strong>Catatan penting:</strong> semua sudut di materi ini memakai radian. Untuk integral tak tentu, jangan lupa menuliskan konstanta <InlineMath math="C" />.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.07] p-5">
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-extrabold text-violet-100"><Sparkles className="h-5 w-5" aria-hidden="true" />Peta petualangan</p>
          <p className="font-body text-sm leading-relaxed text-slate-200">Integral adalah proses kebalikan dari turunan. Hasilnya bukan satu fungsi saja, melainkan keluarga fungsi yang berbeda sebesar konstanta.</p>
          <div className="mt-3"><Formula math={String.raw`\frac{d}{dx}F(x)=f(x)\quad\Longleftrightarrow\quad\int f(x)\,dx=F(x)+C`} tone="violet" /></div>
        </article>
        <article className="rounded-3xl border border-emerald-200/20 bg-emerald-300/[.07] p-5">
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-extrabold text-emerald-100"><Activity className="h-5 w-5" aria-hidden="true" />Rumus bekal</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <Formula math={String.raw`\int\sin u\,du=-\cos u+C`} />
            <Formula math={String.raw`\int\cos u\,du=\sin u+C`} tone="emerald" />
            <Formula math={String.raw`\int\tan u\,du=-\ln|\cos u|+C`} tone="amber" />
            <Formula math={String.raw`\int\cot u\,du=\ln|\sin u|+C`} tone="violet" />
            <Formula math={String.raw`\int\sec u\,du=\ln|\sec u+\tan u|+C`} tone="emerald" />
            <Formula math={String.raw`\int\csc u\,du=\ln|\csc u-\cot u|+C`} tone="amber" />
          </div>
        </article>
      </section>

      <section className="integral-wave">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-100"><Activity className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <h2 className="font-display text-2xl font-black text-white sm:text-3xl">Animasi interaktif · luas yang terkumpul</h2>
            <p className="mt-1 text-sm leading-6 text-slate-300">Geser batas atas dan amati bagaimana luas bertanda di bawah gelombang bertambah atau berkurang.</p>
          </div>
        </div>
        <IntegralAreaLab />
      </section>

      <div className="space-y-12">
        {lessons.map((lesson, index) => <LessonSection key={lesson.title} index={index} lesson={lesson} />)}
      </div>

      <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" aria-hidden="true" />Trik cepat sebelum menulis jawaban</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-cyan-100">Cek dengan turunan.</strong> Turunkan hasil akhir; harus kembali ke integran semula.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-violet-100">Cari fungsi dalam.</strong> Jika turunannya muncul sebagai faktor, pakai substitusi dan cocokkan koefisiennya.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-amber-100">Pangkat genap?</strong> Ubah dengan identitas sudut ganda sebelum mengintegralkan.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-emerald-100">Pangkat ganjil?</strong> Sisihkan satu faktor dan ubah pangkat sisanya memakai <InlineMath math="\sin^2x+\cos^2x=1" />.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-rose-100">Ingat nilai mutlak.</strong> Bentuk logaritma seperti <InlineMath math="\ln|\sin x|" /> perlu tanda mutlak.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-cyan-100">Jangan kehilangan C.</strong> Tambahkan konstanta integrasi untuk setiap integral tak tentu.</blockquote>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" aria-hidden="true" />Keren! Kenali polanya, pilih identitas atau substitusi yang pas, lalu cek kembali dengan turunan. Gelombang pun jadi lebih mudah ditaklukkan!</p>
      </section>
    </main>
  </div>
);

export default SmaIntegralFungsiTrigonometriPage;
