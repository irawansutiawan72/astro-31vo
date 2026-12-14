import { useEffect, useState, type ReactNode } from "react";
import { BookOpen, Lightbulb, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

const Formula = ({ title, math, tone = "cyan" }: {
  title: string;
  math: string;
  tone?: "cyan" | "violet" | "rose" | "amber" | "emerald" | "blue";
}) => {
  const tones = {
    cyan: "border-cyan-200/20 bg-cyan-300/[.07] text-cyan-50",
    violet: "border-violet-200/20 bg-violet-300/[.07] text-violet-50",
    rose: "border-rose-200/20 bg-rose-300/[.07] text-rose-50",
    amber: "border-amber-200/20 bg-amber-300/[.07] text-amber-50",
    emerald: "border-emerald-200/20 bg-emerald-300/[.07] text-emerald-50",
    blue: "border-blue-200/20 bg-blue-300/[.07] text-blue-50",
  };

  return (
    <div className={`overflow-x-auto rounded-2xl border px-4 py-3 ${tones[tone]}`}>
      <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] opacity-70">{title}</p>
      <div className="text-center"><BlockMath math={math} /></div>
    </div>
  );
};

const SectionHeading = ({ number, title, summary }: { number: string; title: string; summary: string }) => (
  <div className="mb-6 flex gap-4">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-violet-200/20 bg-violet-300/10 font-display font-black text-violet-100">{number}</span>
    <div>
      <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-violet-200/70">Misi {number}</p>
      <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">{summary}</p>
    </div>
  </div>
);

const Example = ({ level, question, steps, answer, tone }: {
  level: string;
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
  tone: "emerald" | "amber" | "rose";
}) => {
  const tones = {
    emerald: "border-emerald-200/20 bg-emerald-300/[.08] text-emerald-100",
    amber: "border-amber-200/20 bg-amber-300/[.08] text-amber-100",
    rose: "border-rose-200/20 bg-rose-300/[.08] text-rose-100",
  };

  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#101b2d]/95">
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
        <h3 className="font-display text-lg font-extrabold text-white">Contoh {level}</h3>
        <span className={`rounded-full border px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[.16em] ${tones[tone]}`}>{level}</span>
      </header>
      <div className="grid gap-3 p-3 sm:p-4">
        <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.08] p-4">
          <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Soal</p>
          <div className="text-sm leading-relaxed text-amber-50/95">{question}</div>
        </div>
        <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] p-4">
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
};

const Tip = ({ children }: { children: ReactNode }) => (
  <blockquote className="rounded-2xl border-l-4 border-amber-300 bg-amber-200/[.07] px-4 py-3 font-body text-sm leading-relaxed text-amber-50/90">
    <span className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200">
      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Tips jurus
    </span>
    {children}
  </blockquote>
);

type TrigFunction = "sin" | "cos";

const InteractiveTangentLab = () => {
  const [fn, setFn] = useState<TrigFunction>("sin");
  const [x, setX] = useState(-1.35);
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const minX = -2.45;
  const maxX = 2.45;
  const width = 720;
  const height = 320;
  const left = 44;
  const right = 18;
  const middleY = height / 2;
  const yScale = 88;
  const xToSvg = (value: number) => left + ((value + Math.PI) / (2 * Math.PI)) * (width - left - right);
  const yToSvg = (value: number) => middleY - value * yScale;
  const f = fn === "sin" ? Math.sin : Math.cos;
  const df = fn === "sin" ? Math.cos : (value: number) => -Math.sin(value);
  const pointY = f(x);
  const slope = df(x);
  const curvePath = Array.from({ length: 181 }, (_, index) => {
    const sampleX = -Math.PI + (index / 180) * 2 * Math.PI;
    return `${index === 0 ? "M" : "L"}${xToSvg(sampleX).toFixed(2)},${yToSvg(f(sampleX)).toFixed(2)}`;
  }).join(" ");
  const tangentPath = [-Math.PI, Math.PI]
    .map((sampleX, index) => {
      const sampleY = pointY + slope * (sampleX - x);
      return `${index === 0 ? "M" : "L"}${xToSvg(sampleX).toFixed(2)},${yToSvg(sampleY).toFixed(2)}`;
    })
    .join(" ");

  useEffect(() => {
    if (!playing || shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setX((current) => {
        const next = current + 0.035;
        return next > maxX ? minX : next;
      });
    }, 40);
    return () => window.clearInterval(interval);
  }, [playing, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) setPlaying(false);
  }, [shouldReduceMotion]);

  const reset = () => {
    setX(-1.35);
    setFn("sin");
    setPlaying(false);
  };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(8,47,73,.9),rgba(8,19,38,.98))]" aria-labelledby="trig-derivative-lab-heading">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/70">Laboratorium grafik</p>
          <h3 id="trig-derivative-lab-heading" className="font-display text-lg font-extrabold text-white">Sentuh kurva, lihat kemiringannya!</h3>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Ulangi
        </button>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Grafik fungsi trigonometri dengan garis singgung yang berubah mengikuti posisi titik" className="w-full rounded-2xl border border-white/10 bg-[#071326]">
            <defs>
              <pattern id="trig-derivative-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                <path d="M44 0H0V44" fill="none" stroke="#94a3b8" strokeOpacity=".13" />
              </pattern>
              <clipPath id="trig-derivative-clip"><rect x={left} y="14" width={width - left - right} height={height - 28} /></clipPath>
            </defs>
            <rect x="0" y="0" width={width} height={height} fill="url(#trig-derivative-grid)" />
            <line x1={left} y1={middleY} x2={width - right} y2={middleY} stroke="#cbd5e1" strokeOpacity=".45" />
            <line x1={xToSvg(0)} y1="14" x2={xToSvg(0)} y2={height - 14} stroke="#cbd5e1" strokeOpacity=".35" />
            <g clipPath="url(#trig-derivative-clip)">
              <path d={curvePath} fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
              <path d={tangentPath} fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="9 7" />
              <line x1={xToSvg(x)} y1={middleY} x2={xToSvg(x)} y2={yToSvg(pointY)} stroke="#f472b6" strokeWidth="2" strokeDasharray="4 5" />
              <circle cx={xToSvg(x)} cy={yToSvg(pointY)} r="8" fill="#f472b6" stroke="#fff" strokeWidth="3" />
            </g>
            <text x={left + 8} y="28" fill="#67e8f9" fontSize="13" fontWeight="700">{fn === "sin" ? "Kurva sinus" : "Kurva cosinus"}</text>
            <text x={width - 166} y="28" fill="#fcd34d" fontSize="13" fontWeight="700">Garis singgung</text>
            <text x={width - 30} y={middleY - 8} fill="#cbd5e1" fontSize="12">x</text>
            <text x={xToSvg(0) + 7} y="28" fill="#cbd5e1" fontSize="12">y</text>
          </svg>
        </div>
        <div className="space-y-4">
          <label className="block font-body text-xs font-bold text-slate-200" htmlFor="trig-function-select">Pilih kurva</label>
          <select
            id="trig-function-select"
            value={fn}
            onChange={(event) => {
              if (event.target.value === "sin" || event.target.value === "cos") {
                setFn(event.target.value);
              }
            }}
            className="w-full rounded-xl border border-cyan-100/20 bg-[#071326] px-3 py-2.5 text-sm text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
          >
            <option value="sin">Fungsi sinus</option>
            <option value="cos">Fungsi cosinus</option>
          </select>
          <label className="block font-body text-xs font-bold text-slate-200" htmlFor="trig-x-slider">
            Geser titik pada kurva · <InlineMath math={`x=${x.toFixed(2)}\\text{ rad}`} />
          </label>
          <input
            id="trig-x-slider"
            type="range"
            min={minX}
            max={maxX}
            step="0.01"
            value={x}
            onChange={(event) => setX(Number(event.target.value))}
            className="w-full accent-pink-400"
          />
          <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] p-4 text-sm leading-relaxed text-slate-200">
            <p className="mb-2 font-bold text-cyan-100">Nilai fungsi dan turunannya di titik ini</p>
            <p><InlineMath math={`f(x)=${fn === "sin" ? "\\sin x" : "\\cos x"}`} /></p>
            <p className="mt-1"><InlineMath math={`f'(x)=${fn === "sin" ? "\\cos x" : "-\\sin x"}`} /></p>
            <p className="mt-1">Kemiringan saat ini: <InlineMath math={`${slope.toFixed(3)}`} /></p>
            <p className="mt-3 text-xs text-slate-300">Garis kuning menyentuh kurva di titik merah. Kemiringannya sama dengan nilai turunan pada titik tersebut.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setPlaying((current) => !current)} disabled={Boolean(shouldReduceMotion)} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/10 px-4 py-2.5 font-body text-xs font-bold text-cyan-50 hover:bg-cyan-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 disabled:cursor-not-allowed disabled:opacity-50">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {playing ? "Jeda" : "Mainkan"}
            </button>
            <button type="button" onClick={() => setX(0)} className="rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
              Ke titik <InlineMath math="x=0" />
            </button>
          </div>
          {shouldReduceMotion && <p className="text-xs leading-relaxed text-slate-400">Animasi otomatis dijeda sesuai preferensi gerakan perangkat. Kamu tetap dapat menggeser titik secara manual.</p>}
        </div>
      </div>
    </section>
  );
};

const SmaTurunanTrigonometriDasarAturanRantaiPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden gradient-space">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/turunan-fungsi-trigonometri" />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6">
        <header className="mb-10 overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(135deg,rgba(8,47,73,.94),rgba(36,24,70,.92),rgba(8,19,38,.98))] p-5 sm:p-8">
          <div className="flex items-center gap-2 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100/70">
            <BookOpen className="h-4 w-4" aria-hidden="true" /> Buku Animasi Matematika · SMA · Peminatan MIPA
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl">
            Turunan Fungsi Trigonometri Dasar dan Aturan Rantai
          </h1>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slate-200 sm:text-base">
            Siap jadi detektif kemiringan? Kita cari tahu bagaimana grafik sinus, cosinus, dan kawan-kawannya berubah—termasuk saat sudutnya merupakan fungsi yang lebih rumit.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#turunan-dasar" className="rounded-full border border-cyan-100/20 bg-cyan-200/10 px-3 py-2 font-body text-xs font-bold text-cyan-50 hover:bg-cyan-200/20">Misi 1 · Turunan dasar</a>
            <a href="#aturan-rantai" className="rounded-full border border-violet-100/20 bg-violet-200/10 px-3 py-2 font-body text-xs font-bold text-violet-50 hover:bg-violet-200/20">Misi 2 · Aturan rantai</a>
            <a href="#laboratorium" className="rounded-full border border-amber-100/20 bg-amber-200/10 px-3 py-2 font-body text-xs font-bold text-amber-50 hover:bg-amber-200/20">Laboratorium grafik</a>
          </div>
        </header>

        <section className="mb-10 grid gap-4 md:grid-cols-[1.1fr_.9fr]">
          <article className="rounded-3xl border border-emerald-200/20 bg-emerald-300/[.07] p-5">
            <p className="mb-2 flex items-center gap-2 font-display text-lg font-extrabold text-emerald-100">
              <Sparkles className="h-5 w-5" aria-hidden="true" /> Target petualangan
            </p>
            <p className="font-body text-sm leading-relaxed text-slate-200">
              Setelah belajar, kamu dapat menentukan turunan fungsi trigonometri dasar, menerapkan aturan rantai pada sudut berlapis, serta menjelaskan turunan sebagai kemiringan garis singgung.
            </p>
          </article>
          <article className="rounded-3xl border border-rose-200/20 bg-rose-300/[.07] p-5">
            <p className="mb-2 font-display text-lg font-extrabold text-rose-100">Catatan penting: sudut dalam radian</p>
            <p className="font-body text-sm leading-relaxed text-slate-200">
              Rumus turunan trigonometrik standar berlaku saat sudut diukur dalam radian. Pastikan kalkulator memakai mode RAD, bukan derajat, supaya hasilnya tidak melenceng.
            </p>
          </article>
        </section>

        <section id="turunan-dasar" className="mb-14 scroll-mt-6">
          <SectionHeading
            number="01"
            title="Turunan dasar: kenali pola kurvanya"
            summary="Turunan mengukur seberapa cepat nilai fungsi berubah di sekitar suatu titik. Pada grafik, angka turunan adalah kemiringan garis yang menyinggung kurva tepat di titik itu."
          />
          <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Formula title="Sinus" math="\\frac{d}{dx}(\\sin x)=\\cos x" tone="cyan" />
            <Formula title="Cosinus" math="\\frac{d}{dx}(\\cos x)=-\\sin x" tone="violet" />
            <Formula title="Tangen" math="\\frac{d}{dx}(\\tan x)=\\sec^2 x" tone="rose" />
            <Formula title="Cotangen" math="\\frac{d}{dx}(\\cot x)=-\\csc^2 x" tone="amber" />
            <Formula title="Sekan" math="\\frac{d}{dx}(\\sec x)=\\sec x\\tan x" tone="emerald" />
            <Formula title="Kosekan" math="\\frac{d}{dx}(\\csc x)=-\\csc x\\cot x" tone="blue" />
          </div>
          <p className="mb-5 rounded-2xl border border-violet-200/20 bg-violet-300/[.06] p-4 font-body text-sm leading-relaxed text-slate-200">
            Tanda negatif adalah bagian penting dari pola <InlineMath math="\\cos x" />, <InlineMath math="\\cot x" />, dan <InlineMath math="\\csc x" />. Jangan sampai tanda itu tertinggal saat menurunkan!
          </p>
          <div className="grid gap-4 lg:grid-cols-3">
            <Example
              level="Mudah"
              tone="emerald"
              question={<>Tentukan turunan <InlineMath math="f(x)=\\sin x-2\\cos x" />.</>}
              steps={[
                <>Gunakan pola <InlineMath math="(\\sin x)'=\\cos x" /> dan <InlineMath math="(\\cos x)'=-\\sin x" />.</>,
                <>Turunkan setiap suku: <InlineMath math="f'(x)=\\cos x-2(-\\sin x)" />.</>,
                <>Rapikan tanda: <InlineMath math="f'(x)=\\cos x+2\\sin x" />.</>,
              ]}
              answer={<>Jadi, <InlineMath math="f'(x)=\\cos x+2\\sin x" />.</>}
            />
            <Example
              level="Sedang"
              tone="amber"
              question={<>Tentukan turunan <InlineMath math="g(x)=3\\tan x+4\\sec x" />.</>}
              steps={[
                <>Konstanta pengali tetap ikut: <InlineMath math="(3\\tan x)'=3(\\tan x)'" /> dan <InlineMath math="(4\\sec x)'=4(\\sec x)'" />.</>,
                <>Pakai rumus dasar: <InlineMath math="g'(x)=3\\sec^2x+4\\sec x\\tan x" />.</>,
                <>Tidak ada suku sejenis yang perlu digabungkan.</>,
              ]}
              answer={<>Turunannya adalah <InlineMath math="g'(x)=3\\sec^2x+4\\sec x\\tan x" />.</>}
            />
            <Example
              level="Sulit"
              tone="rose"
              question={<>Tentukan turunan <InlineMath math="h(x)=2\\csc x-\\cot x+\\sin x" />.</>}
              steps={[
                <>Turunkan satu per satu: <InlineMath math="(2\\csc x)'=-2\\csc x\\cot x" />.</>,
                <>Karena <InlineMath math="(\\cot x)'=-\\csc^2x" />, maka <InlineMath math="(-\\cot x)'=+\\csc^2x" />.</>,
                <>Suku terakhir memberi <InlineMath math="(\\sin x)'=\\cos x" />.</>,
              ]}
              answer={<>Maka <InlineMath math="h'(x)=-2\\csc x\\cot x+\\csc^2x+\\cos x" />. Perhatikan dua tanda negatif yang berubah menjadi positif pada suku cotangen.</>}
            />
          </div>
        </section>

        <section id="aturan-rantai" className="mb-14 scroll-mt-6">
          <SectionHeading
            number="02"
            title="Aturan rantai: turunkan lapis demi lapis"
            summary="Kalau sudut trigonometrinya bukan hanya x, jangan panik. Anggap ekspresinya sebagai lapisan luar dan isi sudut sebagai lapisan dalam. Turunkan bagian luar, lalu kalikan dengan turunan bagian dalam."
          />
          <div className="mb-5 grid gap-4 md:grid-cols-[.8fr_1.2fr]">
            <Formula title="Rumus kunci" math="\\frac{d}{dx}f(u)=f'(u)\\cdot u',\\qquad u=u(x)" tone="violet" />
            <div className="rounded-2xl border border-cyan-200/20 bg-[#071326]/90 p-4">
              <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/70">Urutan kerja si jago rantai</p>
              <ol className="space-y-2 font-body text-sm leading-relaxed text-slate-200">
                <li><strong className="text-cyan-100">1. Lingkari bagian dalam:</strong> <InlineMath math="u=\\text{sudut di dalam fungsi trigonometrinya}" />.</li>
                <li><strong className="text-violet-100">2. Turunkan bagian luar:</strong> <InlineMath math="\\sin\\to\\cos" />, <InlineMath math="\\cos\\to-\\sin" />, atau <InlineMath math="\\tan\\to\\sec^2" />.</li>
                <li><strong className="text-amber-100">3. Kalikan turunan isi:</strong> tambahkan faktor <InlineMath math="u'" /> di belakang.</li>
              </ol>
            </div>
          </div>
          <div className="mb-5 grid gap-3 md:grid-cols-3">
            <Formula title="Sinus berlapis" math="\\frac{d}{dx}\\sin u=\\cos u\\cdot u'" tone="cyan" />
            <Formula title="Cosinus berlapis" math="\\frac{d}{dx}\\cos u=-\\sin u\\cdot u'" tone="rose" />
            <Formula title="Tangen berlapis" math="\\frac{d}{dx}\\tan u=\\sec^2u\\cdot u'" tone="amber" />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Example
              level="Mudah"
              tone="emerald"
              question={<>Tentukan turunan <InlineMath math="y=\\sin(4x+1)" />.</>}
              steps={[
                <>Bagian dalamnya <InlineMath math="u=4x+1" />, sehingga <InlineMath math="u'=4" />.</>,
                <>Turunan sinus bagian luar adalah <InlineMath math="\\cos(4x+1)" />.</>,
                <>Kalikan dengan turunan bagian dalam: <InlineMath math="y'=4\\cos(4x+1)" />.</>,
              ]}
              answer={<>Jadi, <InlineMath math="\\frac{dy}{dx}=4\\cos(4x+1)" />. Faktor <InlineMath math="4" /> berasal dari turunan isi kurung.</>}
            />
            <Example
              level="Sedang"
              tone="amber"
              question={<>Tentukan turunan <InlineMath math="y=\\cos(x^2-3x)" />.</>}
              steps={[
                <>Ambil <InlineMath math="u=x^2-3x" />, maka <InlineMath math="u'=2x-3" />.</>,
                <>Turunan cosinus memberi tanda negatif: <InlineMath math="y'=-\\sin(u)\\cdot u'" />.</>,
                <>Masukkan kembali <InlineMath math="u" />: <InlineMath math="y'=-(2x-3)\\sin(x^2-3x)" />.</>,
              ]}
              answer={<>Hasilnya <InlineMath math="y'=-(2x-3)\\sin(x^2-3x)" />. Tanda minus berasal dari turunan cosinus, bukan dari isi kurung.</>}
            />
            <Example
              level="Sulit"
              tone="rose"
              question={<>Tentukan turunan <InlineMath math="y=\\tan^2(3x-2)" />.</>}
              steps={[
                <>Pangkat dua berarti <InlineMath math="y=[\\tan(3x-2)]^2" />. Gunakan aturan pangkat: turunan luar memberi <InlineMath math="2\\tan(3x-2)" />.</>,
                <>Turunan <InlineMath math="\\tan(3x-2)" /> adalah <InlineMath math="\\sec^2(3x-2)\\cdot3" />.</>,
                <>Kalikan semuanya: <InlineMath math="y'=2\\tan(3x-2)\\cdot\\sec^2(3x-2)\\cdot3" />.</>,
              ]}
              answer={<>Jadi, <InlineMath math="y'=6\\tan(3x-2)\\sec^2(3x-2)" />. Ada dua lapis yang diturunkan: pangkat dua dan fungsi tangen.</>}
            />
          </div>
          <div className="mt-5">
            <Tip>
              Baca <InlineMath math="\\sin^2(3x)" /> sebagai <InlineMath math="[\\sin(3x)]^2" />, bukan sebagai <InlineMath math="\\sin(9x)" />. Turunannya perlu aturan pangkat sekaligus aturan rantai.
            </Tip>
          </div>
        </section>

        <section id="laboratorium" className="mb-14 scroll-mt-6">
          <SectionHeading
            number="03"
            title="Bengkel garis singgung"
            summary="Coba ubah posisi titik dan amati garis singgungnya. Di setiap titik, kemiringan garis kuning menunjukkan nilai turunan fungsi."
          />
          <InteractiveTangentLab />
        </section>

        <section className="mb-10 grid gap-4 md:grid-cols-2">
          <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
            <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-extrabold text-amber-100">
              <Lightbulb className="h-5 w-5" aria-hidden="true" /> Trik cepat anti-keliru
            </h2>
            <ul className="space-y-3 font-body text-sm leading-relaxed text-slate-200">
              <li><strong className="text-amber-100">Cek radian:</strong> turunan <InlineMath math="\\sin x" /> adalah <InlineMath math="\\cos x" /> saat <InlineMath math="x" /> dalam radian.</li>
              <li><strong className="text-amber-100">Tulis isi kurung sebagai <InlineMath math="u" />:</strong> jangan lupa mengalikan hasil turunan luar dengan <InlineMath math="u'" />.</li>
              <li><strong className="text-amber-100">Jaga tanda:</strong> turunan cosinus, cotangen, dan kosekan memiliki tanda negatif.</li>
              <li><strong className="text-amber-100">Pangkat adalah lapisan:</strong> pada <InlineMath math="\\sin^n u" />, turunkan pangkatnya dahulu, lalu fungsi sinusnya dan isi <InlineMath math="u" />.</li>
              <li><strong className="text-amber-100">Uji hasil:</strong> substitusikan nilai sederhana, misalnya <InlineMath math="x=0" />, untuk memeriksa tanda dan faktor.</li>
            </ul>
          </article>
          <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
            <h2 className="mb-3 font-display text-xl font-extrabold text-violet-100">Ringkasan kilat</h2>
            <p className="font-body text-sm leading-relaxed text-slate-200">
              Pola dasar memberi turunan sinus, cosinus, tangen, dan fungsi pasangannya. Untuk sudut yang berisi fungsi lain, pakai aturan rantai: turunkan fungsi terluar, pertahankan isi sudut, lalu kalikan dengan turunan isi sudut. Pelan-pelan, lapis demi lapis—kamu pasti bisa!
            </p>
            <div className="mt-4"><Formula title="Mantra aturan rantai" math="\\text{turunan luar}\\times\\text{turunan isi}" tone="violet" /></div>
          </article>
        </section>

      </main>
    </div>
  );
};

export default SmaTurunanTrigonometriDasarAturanRantaiPage;
