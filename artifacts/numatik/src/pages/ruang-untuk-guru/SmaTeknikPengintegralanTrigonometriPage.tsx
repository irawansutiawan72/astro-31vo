import { useEffect, useState } from "react";
import { ArrowDown, Check, Lightbulb, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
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
    title: "Substitusi: Balik Aturan Rantai",
    summary: "Substitusi cocok saat sudut atau bentuk di dalam fungsi trigonometri memiliki turunan yang muncul sebagai faktor di luar. Ganti bagian dalam dengan variabel baru agar integral menjadi lebih sederhana.",
    prompt: "Pilih fungsi bagian dalam, hitung turunannya, lalu cocokkan faktor yang tersisa.",
    tip: "Jika turunan bagian dalam hanya berbeda faktor konstanta, sesuaikan koefisiennya. Jangan sampai faktor pembagi hilang.",
    examples: [
      {
        question: String.raw`\text{Hitung }\int\cos(5x)\,dx.`,
        steps: [
          String.raw`u=5x,\quad du=5\,dx,\quad dx=\frac15du`,
          String.raw`\int\cos(5x)\,dx=\frac15\int\cos u\,du`,
          String.raw`=\frac15\sin u+C`,
        ],
        result: String.raw`\frac15\sin(5x)+C.`,
      },
      {
        question: String.raw`\text{Tentukan }\int x\sin(x^2+1)\,dx.`,
        steps: [
          String.raw`u=x^2+1,\quad du=2x\,dx`,
          String.raw`x\,dx=\frac12du`,
          String.raw`\frac12\int\sin u\,du=-\frac12\cos u+C`,
        ],
        result: String.raw`-\frac12\cos(x^2+1)+C.`,
      },
      {
        question: String.raw`\text{Hitung }\int\sin^3x\cos x\,dx.`,
        steps: [
          String.raw`u=\sin x,\quad du=\cos x\,dx`,
          String.raw`\int\sin^3x\cos x\,dx=\int u^3\,du`,
          String.raw`\int u^3\,du=\frac{u^4}{4}+C`,
        ],
        result: String.raw`\frac{\sin^4x}{4}+C.`,
      },
    ],
  },
  {
    title: "Integral Parsial: Urai Hasil Kali",
    summary: "Integral parsial membantu saat integran berupa perkalian fungsi dan substitusi tidak langsung menyelesaikannya. Turunkan satu bagian, integralkan bagian lain, lalu gunakan rumus hasil kali terbalik.",
    prompt: "Pilih bagian yang turunannya makin sederhana dan bagian lain yang mudah diintegralkan.",
    tip: "Rumus integral parsial memuat tanda pengurangan antara hasil kali pilihan dan integral sisa. Tulis tanda itu sebelum merapikan aljabar.",
    examples: [
      {
        question: String.raw`\text{Hitung }\int x\cos x\,dx.`,
        steps: [
          String.raw`u=x,\quad dv=\cos x\,dx`,
          String.raw`du=dx,\quad v=\sin x`,
          String.raw`\int x\cos x\,dx=x\sin x-\int\sin x\,dx`,
        ],
        result: String.raw`x\sin x+\cos x+C.`,
      },
      {
        question: String.raw`\text{Tentukan }\int x\sin(2x)\,dx.`,
        steps: [
          String.raw`u=x,\quad dv=\sin(2x)\,dx,\quad du=dx`,
          String.raw`v=-\frac12\cos(2x)`,
          String.raw`x\left(-\frac12\cos(2x)\right)-\int-\frac12\cos(2x)\,dx`,
        ],
        result: String.raw`-\frac{x}{2}\cos(2x)+\frac14\sin(2x)+C.`,
      },
      {
        question: String.raw`\text{Hitung }\int x^2\cos x\,dx.`,
        steps: [
          String.raw`u=x^2,\quad dv=\cos x\,dx,\quad du=2x\,dx,\quad v=\sin x`,
          String.raw`\int x^2\cos x\,dx=x^2\sin x-2\int x\sin x\,dx`,
          String.raw`\int x\sin x\,dx=-x\cos x+\sin x`,
        ],
        result: String.raw`x^2\sin x+2x\cos x-2\sin x+C.`,
      },
    ],
  },
  {
    title: "Pilih Strategi untuk Hasil Kali Trigonometri",
    summary: "Tidak semua hasil kali harus langsung dikerjakan dengan parsial. Periksa identitas dan turunan faktor terlebih dahulu: substitusi atau identitas sudut ganda sering memberi jalan yang lebih singkat.",
    prompt: "Sederhanakan integran, kenali pola bagian dalam, lalu putuskan apakah substitusi, identitas, atau parsial paling membantu.",
    tip: "Mulai dari cara paling sederhana. Integral parsial bukan pilihan otomatis hanya karena ada tanda perkalian.",
    examples: [
      {
        question: String.raw`\text{Hitung }\int\sin x\cos x\,dx.`,
        steps: [
          String.raw`u=\sin x,\quad du=\cos x\,dx`,
          String.raw`\int\sin x\cos x\,dx=\int u\,du`,
          String.raw`\int u\,du=\frac{u^2}{2}+C`,
        ],
        result: String.raw`\frac12\sin^2x+C.`,
      },
      {
        question: String.raw`\text{Tentukan }\int\sin^2x\,dx.`,
        steps: [
          String.raw`\sin^2x=\frac{1-\cos(2x)}2`,
          String.raw`\int\sin^2x\,dx=\frac12\int1\,dx-\frac12\int\cos(2x)\,dx`,
          String.raw`=\frac{x}{2}-\frac14\sin(2x)+C`,
        ],
        result: String.raw`\frac{x}{2}-\frac14\sin(2x)+C.`,
      },
      {
        question: String.raw`\text{Hitung }\int x\sin x\cos x\,dx.`,
        steps: [
          String.raw`\sin x\cos x=\frac12\sin(2x)`,
          String.raw`u=x,\quad dv=\frac12\sin(2x)\,dx,\quad v=-\frac14\cos(2x)`,
          String.raw`\int x\sin x\cos x\,dx=-\frac{x}{4}\cos(2x)+\frac14\int\cos(2x)\,dx`,
        ],
        result: String.raw`-\frac{x}{4}\cos(2x)+\frac18\sin(2x)+C.`,
      },
    ],
  },
];

type TechniqueStep = { title: string; detail: string; formula: string };
type Technique = { name: string; steps: TechniqueStep[] };

const techniques: Technique[] = [
  {
    name: "Substitusi",
    steps: [
      { title: "Kenali bagian dalam", detail: "Pilih bagian yang berada di dalam fungsi trigonometri sebagai variabel pengganti.", formula: String.raw`u=\sin x` },
      { title: "Cari diferensial", detail: "Turunkan variabel pengganti. Faktor yang muncul menjadi pasangan untuk mengganti diferensial pada integral.", formula: String.raw`du=\cos x\,dx` },
      { title: "Ganti variabel", detail: "Tulis ulang seluruh integral memakai variabel pengganti yang sama.", formula: String.raw`\int\sin^3x\cos x\,dx=\int u^3\,du` },
      { title: "Integralkan dan kembalikan", detail: "Gunakan aturan pangkat, lalu kembalikan variabel pengganti ke bentuk semula.", formula: String.raw`\frac{u^4}{4}+C=\frac{\sin^4x}{4}+C` },
    ],
  },
  {
    name: "Integral parsial",
    steps: [
      { title: "Pilih bagian", detail: "Jadikan faktor aljabar sebagai bagian yang diturunkan agar bentuknya lebih sederhana.", formula: String.raw`u=x,\quad dv=\cos x\,dx` },
      { title: "Hitung pasangan", detail: "Turunkan bagian pertama dan integralkan bagian lainnya dengan teliti.", formula: String.raw`du=dx,\quad v=\sin x` },
      { title: "Masukkan ke rumus", detail: "Gunakan rumus hasil kali dikurangi integral sisa.", formula: String.raw`\int u\,dv=uv-\int v\,du` },
      { title: "Selesaikan sisa", detail: "Integral sisa lebih sederhana; hitung dan tambahkan konstanta integrasi.", formula: String.raw`x\sin x-\int\sin x\,dx=x\sin x+\cos x+C` },
    ],
  },
  {
    name: "Gabungkan strategi",
    steps: [
      { title: "Rapikan hasil kali", detail: "Gunakan identitas sudut ganda agar perkalian dua fungsi berubah menjadi satu fungsi sinus.", formula: String.raw`x\sin x\cos x=\frac{x}{2}\sin(2x)` },
      { title: "Pilih bagian parsial", detail: "Pilih faktor aljabar untuk diturunkan dan faktor sinus untuk diintegralkan.", formula: String.raw`u=x,\quad dv=\frac12\sin(2x)\,dx` },
      { title: "Tentukan pasangan", detail: "Turunan faktor aljabar sederhana, sementara integral faktor sinus perlu memperhatikan koefisien sudut.", formula: String.raw`du=dx,\quad v=-\frac14\cos(2x)` },
      { title: "Tulis hasil", detail: "Gunakan rumus parsial dan integralkan suku yang tersisa.", formula: String.raw`-\frac{x}{4}\cos(2x)+\frac18\sin(2x)+C` },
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
  <section id={`integration-technique-${index}`} className="scroll-mt-6 space-y-4">
    <div className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[.07] font-display text-sm font-black text-white">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{lesson.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300"><strong className="text-cyan-100">Ringkasan intisari:</strong> {lesson.summary}</p>
      </div>
    </div>
    <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[.05] p-4">
      <p className="text-sm font-bold text-white">{lesson.prompt}</p>
      <blockquote className="mt-3 border-l-4 border-amber-300/70 bg-slate-950/40 px-4 py-3 text-sm leading-6 text-amber-50"><strong>Tips:</strong> {lesson.tip}</blockquote>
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
            {example.steps.map((step, stepIndex) => <Formula key={stepIndex} math={step} tone={stepIndex === example.steps.length - 1 ? "emerald" : "cyan"} />)}
            <p className="flex items-center gap-2 text-xs font-bold text-emerald-100"><Check className="h-4 w-4 shrink-0" aria-hidden="true" />Kesimpulan</p>
            <Formula math={example.result} tone="violet" />
          </div>
        </article>
      ))}
    </div>
  </section>
);

const TechniquePlayground = () => {
  const [techniqueIndex, setTechniqueIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const technique = techniques[techniqueIndex];
  const step = technique.steps[stepIndex];

  useEffect(() => {
    if (!playing || shouldReduceMotion) return;
    const timer = window.setTimeout(() => {
      if (stepIndex === technique.steps.length - 1) {
        setPlaying(false);
      } else {
        setStepIndex((current) => current + 1);
      }
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [playing, shouldReduceMotion, stepIndex, technique.steps.length]);

  useEffect(() => {
    if (shouldReduceMotion) setPlaying(false);
  }, [shouldReduceMotion]);

  const selectTechnique = (index: number) => {
    playPopSound();
    setTechniqueIndex(index);
    setStepIndex(0);
    setPlaying(false);
  };

  const reset = () => {
    setStepIndex(0);
    setPlaying(false);
  };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(49,26,78,.86),rgba(8,19,38,.98))]" aria-labelledby="technique-playground-heading">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100/70">Bengkel interaktif</p>
          <h2 id="technique-playground-heading" className="font-display text-xl font-extrabold text-white">Bedah langkah pengintegralan</h2>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Ulangi langkah
        </button>
      </header>
      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[.9fr_1.1fr]">
        <div className="space-y-4">
          <p className="font-body text-sm leading-relaxed text-slate-300">Pilih strategi. Diagram akan menyorot tahapan yang sedang dikerjakan.</p>
          <div className="flex flex-wrap gap-2">
            {techniques.map((item, index) => (
              <button key={item.name} type="button" onClick={() => selectTechnique(index)} aria-pressed={techniqueIndex === index} className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${techniqueIndex === index ? "border-cyan-200/40 bg-cyan-300/20 text-cyan-50" : "border-white/10 bg-white/[.04] text-slate-300 hover:bg-white/10"}`}>
                {item.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2" aria-label="Urutan langkah">
            {technique.steps.map((item, index) => (
              <div key={item.title} className={`h-2 rounded-full transition-colors ${index <= stepIndex ? "bg-cyan-300" : "bg-white/10"}`} />
            ))}
          </div>
          <article className="rounded-2xl border border-cyan-200/20 bg-[#071326]/90 p-4" aria-live="polite">
            <p className="text-xs font-black uppercase tracking-[.18em] text-cyan-200">Langkah {stepIndex + 1} dari {technique.steps.length}</p>
            <h3 className="mt-2 font-display text-lg font-extrabold text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.detail}</p>
            <div className="mt-4"><Formula math={step.formula} tone="cyan" /></div>
          </article>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={Boolean(shouldReduceMotion)} onClick={() => { playPopSound(); setPlaying((current) => !current); }} className="inline-flex items-center gap-2 rounded-xl border border-amber-200/20 bg-amber-300/10 px-4 py-2.5 font-body text-xs font-bold text-amber-50 hover:bg-amber-300/20 disabled:cursor-not-allowed disabled:opacity-50">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {playing ? "Jeda" : "Mainkan"}
            </button>
            <button type="button" disabled={stepIndex === 0} onClick={() => { setPlaying(false); setStepIndex((current) => Math.max(0, current - 1)); }} className="rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 font-body text-xs font-bold text-slate-100 disabled:opacity-40">Sebelumnya</button>
            <button type="button" disabled={stepIndex === technique.steps.length - 1} onClick={() => { setPlaying(false); setStepIndex((current) => Math.min(technique.steps.length - 1, current + 1)); }} className="rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 font-body text-xs font-bold text-slate-100 disabled:opacity-40">Berikutnya</button>
          </div>
          {shouldReduceMotion && <p className="text-xs leading-relaxed text-slate-400">Animasi otomatis dijeda sesuai preferensi perangkat. Kamu tetap dapat berpindah langkah secara manual.</p>}
        </div>
        <div className="flex items-center rounded-2xl border border-white/10 bg-[#071326]/80 p-2 sm:p-4">
          <svg viewBox="0 0 640 300" role="img" aria-label={`Diagram animasi tahapan metode ${technique.name}`} className="block h-auto w-full">
            <defs>
              <linearGradient id="integration-technique-flow" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset="1" stopColor="#c084fc" /></linearGradient>
              <pattern id="integration-technique-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#64748b" strokeOpacity=".16" /></pattern>
            </defs>
            <rect x="4" y="4" width="632" height="292" rx="22" fill="url(#integration-technique-grid)" />
            {[0, 1, 2, 3].map((index) => {
              const x = 26 + index * 154;
              const active = index === stepIndex;
              return (
                <g key={index}>
                  {index < 3 && <path d={`M${x + 108} 138H${x + 139}`} stroke="#94a3b8" strokeWidth="3" markerEnd="url(#integration-arrow)" />}
                  <rect x={x} y="90" width="110" height="96" rx="18" fill={active ? "#164e63" : "#101b2d"} stroke={active ? "#67e8f9" : "#475569"} strokeWidth={active ? "3" : "1.5"} />
                  <circle cx={x + 55} cy="112" r="13" fill={active ? "#fbbf24" : "#334155"} />
                  <text x={x + 55} y="117" textAnchor="middle" fill="#071326" fontSize="12" fontWeight="800">{index + 1}</text>
                  <text x={x + 55} y="148" textAnchor="middle" fill={active ? "#ecfeff" : "#cbd5e1"} fontSize="11" fontWeight="700">{["Pilih", "Ubah", "Hitung", "Hasil"][index]}</text>
                  {active && <path d={`M${x + 47} 205l8 8 16-18`} fill="none" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
                </g>
              );
            })}
            <defs>
              <marker id="integration-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#94a3b8" strokeWidth="1.5" /></marker>
            </defs>
            <path d="M66 256C170 228 264 280 368 252S548 231 594 258" fill="none" stroke="url(#integration-technique-flow)" strokeWidth="4" strokeLinecap="round" strokeDasharray="9 8" />
            <circle cx={84 + stepIndex * 150} cy={252 + (stepIndex % 2) * 7} r="8" fill="#f472b6" stroke="#fff" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
};

const SmaTeknikPengintegralanTrigonometriPage = () => (
  <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes integration-orbit{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      .integration-orbit{animation:integration-orbit 4s ease-in-out infinite}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important}}
    `}</style>
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/integral-fungsi-trigonometri" />
    <main className="relative z-10 mx-auto w-full max-w-6xl space-y-10 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
      <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
        <div className="relative">
          <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Buku Animasi Matematika · SMA · Peminatan MIPA</div>
          <p className="mb-2 text-sm font-black text-amber-200">Halo, penakluk integral!</p>
          <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">Teknik Pengintegralan dengan Trigonometri</h1>
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">
            Ketika sinus, cosinus, dan kawan-kawannya muncul dalam integral, strategi yang tepat bikin langkah terasa lebih ringan. Kita akan berlatih substitusi, integral parsial, dan cara menggabungkan identitas dengan teknik yang pas.
          </p>
          <p className="mt-4 max-w-4xl rounded-xl border border-amber-200/20 bg-amber-200/[.07] px-4 py-3 text-sm leading-6 text-amber-50">
            <strong>Catatan penting:</strong> gunakan radian, tulis konstanta integrasi <InlineMath math="C" />, dan cek setiap jawaban dengan menurunkannya kembali.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-extrabold text-cyan-100"><Sparkles className="h-5 w-5" aria-hidden="true" />Rumus utama</p>
          <div className="space-y-3">
            <Formula math={String.raw`\int f(g(x))g'(x)\,dx=F(g(x))+C,\quad F'=f`} />
            <Formula math={String.raw`\int u\,dv=uv-\int v\,du`} tone="violet" />
          </div>
        </article>
        <article className="rounded-3xl border border-emerald-200/20 bg-emerald-300/[.06] p-5">
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-extrabold text-emerald-100"><Lightbulb className="h-5 w-5" aria-hidden="true" />Pilih teknik dalam tiga cek</p>
          <ol className="space-y-2 font-body text-sm leading-relaxed text-slate-200">
            <li><strong className="text-cyan-100">1.</strong> Apakah ada bagian dalam dan turunannya? Coba substitusi.</li>
            <li><strong className="text-violet-100">2.</strong> Apakah integran berupa hasil kali yang sulit disederhanakan? Pertimbangkan parsial.</li>
            <li><strong className="text-amber-100">3.</strong> Bisakah identitas trigonometri merapikan bentuknya lebih dulu? Gunakan identitas sebelum memilih teknik.</li>
          </ol>
        </article>
      </section>

      <section className="integration-orbit">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-violet-200/20 bg-violet-300/10 text-violet-100"><ArrowDown className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <h2 className="font-display text-2xl font-black text-white sm:text-3xl">Animasi interaktif · buka tahap demi tahap</h2>
            <p className="mt-1 text-sm leading-6 text-slate-300">Pilih strategi, lalu mainkan atau bedah setiap langkahnya.</p>
          </div>
        </div>
        <TechniquePlayground />
      </section>

      <div className="space-y-12">
        {lessons.map((lesson, index) => <LessonSection key={lesson.title} index={index} lesson={lesson} />)}
      </div>

      <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" aria-hidden="true" />Trik cepat dan cek mandiri</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-cyan-100">Substitusi:</strong> cari fungsi dalam dan cocokkan turunannya dengan faktor di luar.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-violet-100">Parsial:</strong> jadikan faktor aljabar sebagai <InlineMath math="u" /> jika turunannya lebih sederhana.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-amber-100">Identitas dulu:</strong> ubah hasil kali atau pangkat agar bentuknya lebih mudah dikenali.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-emerald-100">Cek koefisien:</strong> sudut <InlineMath math="ax+b" /> biasanya memunculkan faktor <InlineMath math="1/a" /> setelah diintegralkan.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-rose-100">Cek hasil:</strong> turunkan antiturunan. Pastikan kembali persis ke integran.</blockquote>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" aria-hidden="true" />Mantap! Sekarang kamu bisa memilih strategi, mengolah gelombang trigonometri, dan memeriksa hasilnya sendiri.</p>
      </section>
    </main>
  </div>
);

export default SmaTeknikPengintegralanTrigonometriPage;
