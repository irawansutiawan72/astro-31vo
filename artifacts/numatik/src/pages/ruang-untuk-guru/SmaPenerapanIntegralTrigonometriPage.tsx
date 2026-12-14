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
    title: "Luas Daerah terhadap Sumbu-X",
    summary: "Integral tentu menghitung luas bertanda. Untuk mendapatkan luas geometri, bagian grafik yang berada di bawah sumbu-X dihitung sebagai luas positif; jika kurva memotong sumbu, pecah interval di titik potongnya.",
    prompt: "Sketsa kurvanya, tentukan tanda fungsi pada setiap bagian, lalu jumlahkan nilai mutlak integralnya.",
    tip: "Integral bersih bisa bernilai nol walaupun daerahnya luas. Untuk luas geometri, jangan biarkan bagian negatif menghapus bagian positif.",
    examples: [
      {
        question: String.raw`\text{Hitung luas di bawah }y=\sin x\text{ dari }x=0\text{ sampai }x=\frac{\pi}{2}.`,
        steps: [
          String.raw`\sin x\ge0\text{ pada }\left[0,\frac{\pi}{2}\right]`,
          String.raw`A=\int_0^{\pi/2}\sin x\,dx`,
          String.raw`A=[-\cos x]_0^{\pi/2}=0-(-1)=1`,
        ],
        result: String.raw`A=1\text{ satuan luas}.`,
      },
      {
        question: String.raw`\text{Tentukan luas daerah antara }y=\cos x\text{ dan sumbu-X pada }\left[-\frac{\pi}{2},\frac{\pi}{2}\right].`,
        steps: [
          String.raw`\cos x\ge0\text{ pada interval yang diberikan}`,
          String.raw`A=\int_{-\pi/2}^{\pi/2}\cos x\,dx`,
          String.raw`A=[\sin x]_{-\pi/2}^{\pi/2}=1-(-1)=2`,
        ],
        result: String.raw`A=2\text{ satuan luas}.`,
      },
      {
        question: String.raw`\text{Hitung luas di antara }y=\sin x\text{ dan sumbu-X untuk }0\le x\le2\pi.`,
        steps: [
          String.raw`\sin x=0\text{ saat }x=0,\pi,2\pi`,
          String.raw`A=\int_0^\pi\sin x\,dx-\int_\pi^{2\pi}\sin x\,dx`,
          String.raw`A=2+2=4`,
        ],
        result: String.raw`A=4\text{ satuan luas; integral bertandanya sendiri bernilai }0.`,
      },
    ],
  },
  {
    title: "Luas dengan Potongan Horizontal",
    summary: "Kadang kurva lebih mudah dibaca sebagai x=f(y). Potongan mendatar membuat lebar daerah menjadi selisih koordinat x, sehingga luas dihitung terhadap y.",
    prompt: "Tulis batas kiri dan kanan sebagai fungsi y, lalu hitung lebar kanan dikurangi kiri.",
    tip: "Jika batas kanan dan kiri berganti posisi, pecah integral pada titik perpotongan kedua kurva.",
    examples: [
      {
        question: String.raw`\text{Daerah dibatasi }x=\cos y,\text{ sumbu-Y, dan }-\frac{\pi}{2}\le y\le\frac{\pi}{2}.\text{ Hitung luasnya.}`,
        steps: [
          String.raw`x=\cos y\ge0\text{ pada }\left[-\frac{\pi}{2},\frac{\pi}{2}\right]`,
          String.raw`A=\int_{-\pi/2}^{\pi/2}\cos y\,dy`,
          String.raw`A=[\sin y]_{-\pi/2}^{\pi/2}=2`,
        ],
        result: String.raw`A=2\text{ satuan luas}.`,
      },
      {
        question: String.raw`\text{Hitung luas daerah antara }x=2\cos y\text{ dan sumbu-Y untuk }-\frac{\pi}{3}\le y\le\frac{\pi}{3}.`,
        steps: [
          String.raw`2\cos y\ge0\text{ pada interval tersebut}`,
          String.raw`A=\int_{-\pi/3}^{\pi/3}2\cos y\,dy`,
          String.raw`A=2[\sin y]_{-\pi/3}^{\pi/3}=2\left(\frac{\sqrt3}{2}+\frac{\sqrt3}{2}\right)`,
        ],
        result: String.raw`A=2\sqrt3\text{ satuan luas}.`,
      },
      {
        question: String.raw`\text{Tentukan luas antara }x=\cos y\text{ dan }x=\sin y\text{ untuk }0\le y\le\frac{\pi}{2}.`,
        steps: [
          String.raw`\cos y=\sin y\Rightarrow y=\frac{\pi}{4}`,
          String.raw`A=\int_0^{\pi/4}(\cos y-\sin y)\,dy+\int_{\pi/4}^{\pi/2}(\sin y-\cos y)\,dy`,
          String.raw`A=(\sqrt2-1)+(\sqrt2-1)`,
        ],
        result: String.raw`A=2(\sqrt2-1)\text{ satuan luas}.`,
      },
    ],
  },
  {
    title: "Luas Daerah di antara Dua Kurva Trigonometri",
    summary: "Untuk dua kurva, luas setiap irisan adalah selisih fungsi atas dan bawah. Titik potong menentukan batas, sedangkan perubahan posisi kurva menandakan interval perlu dipecah.",
    prompt: "Cari titik perpotongan, tentukan kurva yang lebih tinggi di tiap interval, lalu integralkan selisihnya.",
    tip: "Coba uji satu nilai di antara dua titik potong untuk mengetahui kurva mana yang berada di atas.",
    examples: [
      {
        question: String.raw`\text{Hitung luas antara }y=\sin x\text{ dan }y=0\text{ pada }0\le x\le\pi.`,
        steps: [
          String.raw`\sin x\ge0\text{ pada }[0,\pi]`,
          String.raw`A=\int_0^\pi(\sin x-0)\,dx`,
          String.raw`A=[-\cos x]_0^\pi=1-(-1)=2`,
        ],
        result: String.raw`A=2\text{ satuan luas}.`,
      },
      {
        question: String.raw`\text{Tentukan luas antara }y=\cos x\text{ dan }y=\sin x\text{ untuk }0\le x\le\frac{\pi}{2}.`,
        steps: [
          String.raw`\sin x=\cos x\Rightarrow x=\frac{\pi}{4}`,
          String.raw`A=\int_0^{\pi/4}(\cos x-\sin x)\,dx+\int_{\pi/4}^{\pi/2}(\sin x-\cos x)\,dx`,
          String.raw`A=(\sqrt2-1)+(\sqrt2-1)`,
        ],
        result: String.raw`A=2(\sqrt2-1)\text{ satuan luas}.`,
      },
      {
        question: String.raw`\text{Hitung luas antara }y=\sin x\text{ dan }y=\cos(2x)\text{ pada }0\le x\le\frac{\pi}{2}.`,
        steps: [
          String.raw`\sin x=\cos(2x)\Rightarrow x=\frac{\pi}{6}\text{ pada interval ini}`,
          String.raw`A=\int_0^{\pi/6}(\cos(2x)-\sin x)\,dx+\int_{\pi/6}^{\pi/2}(\sin x-\cos(2x))\,dx`,
          String.raw`A=\left(\frac{3\sqrt3}{4}-1\right)+\frac{3\sqrt3}{4}`,
        ],
        result: String.raw`A=\frac{3\sqrt3}{2}-1\text{ satuan luas}.`,
      },
    ],
  },
  {
    title: "Volume Cakram dan Cincin",
    summary: "Saat daerah diputar mengelilingi sumbu-X, irisan tegak lurus sumbu membentuk cakram. Jika ada lubang di tengah, gunakan cincin: kuadrat jari-jari luar dikurangi kuadrat jari-jari dalam.",
    prompt: "Tentukan sumbu putar dan jari-jari. Untuk dua kurva, identifikasi radius luar dan radius dalam sebelum dikuadratkan.",
    tip: "Pada rumus volume cakram, kuadratkan fungsi dahulu. Ini berbeda dari mengintegralkan luas daerah biasa.",
    examples: [
      {
        question: String.raw`\text{Daerah di bawah }y=\sin x\text{ pada }0\le x\le\frac{\pi}{2}\text{ diputar terhadap sumbu-X. Cari volumenya.}`,
        steps: [
          String.raw`V=\pi\int_0^{\pi/2}(\sin x)^2\,dx`,
          String.raw`\sin^2x=\frac{1-\cos(2x)}2`,
          String.raw`V=\pi\left[\frac{x}{2}-\frac{\sin(2x)}4\right]_0^{\pi/2}=\frac{\pi^2}{4}`,
        ],
        result: String.raw`V=\frac{\pi^2}{4}\text{ satuan volume}.`,
      },
      {
        question: String.raw`\text{Daerah di bawah }y=\cos x\text{ pada }-\frac{\pi}{2}\le x\le\frac{\pi}{2}\text{ diputar terhadap sumbu-X.}`,
        steps: [
          String.raw`V=\pi\int_{-\pi/2}^{\pi/2}\cos^2x\,dx`,
          String.raw`\cos^2x=\frac{1+\cos(2x)}2`,
          String.raw`V=\pi\left[\frac{x}{2}+\frac{\sin(2x)}4\right]_{-\pi/2}^{\pi/2}=\frac{\pi^2}{2}`,
        ],
        result: String.raw`V=\frac{\pi^2}{2}\text{ satuan volume}.`,
      },
      {
        question: String.raw`\text{Daerah antara }y=2\sin x\text{ dan }y=\sin x\text{ untuk }0\le x\le\frac{\pi}{2}\text{ diputar terhadap sumbu-X.}`,
        steps: [
          String.raw`R(x)=2\sin x,\quad r(x)=\sin x`,
          String.raw`V=\pi\int_0^{\pi/2}\left[(2\sin x)^2-(\sin x)^2\right]dx`,
          String.raw`V=3\pi\int_0^{\pi/2}\sin^2x\,dx=3\pi\left(\frac{\pi}{4}\right)`,
        ],
        result: String.raw`V=\frac{3\pi^2}{4}\text{ satuan volume}.`,
      },
    ],
  },
  {
    title: "Volume dengan Metode Kulit Tabung",
    summary: "Irisan sejajar sumbu putar membentuk kulit tabung. Setiap kulit menyumbang keliling dikali tinggi dan tebal, sehingga metode ini sering praktis untuk putaran terhadap sumbu-Y.",
    prompt: "Untuk putaran terhadap sumbu-Y, gunakan jari-jari x dan tinggi kurva. Jika ada dua kurva, tinggi kulit adalah selisih keduanya.",
    tip: "Kulit tabung memakai fungsi dikali x, bukan kuadrat fungsi. Pastikan pilihan irisan sejajar dengan sumbu putar.",
    examples: [
      {
        question: String.raw`\text{Daerah di bawah }y=\sin x\text{ pada }0\le x\le\pi\text{ diputar terhadap sumbu-Y. Cari volumenya.}`,
        steps: [
          String.raw`V=2\pi\int_0^\pi x\sin x\,dx`,
          String.raw`u=x,\quad dv=\sin x\,dx\Rightarrow du=dx,\quad v=-\cos x`,
          String.raw`V=2\pi[-x\cos x+\sin x]_0^\pi=2\pi^2`,
        ],
        result: String.raw`V=2\pi^2\text{ satuan volume}.`,
      },
      {
        question: String.raw`\text{Daerah di bawah }y=\cos x\text{ pada }0\le x\le\frac{\pi}{2}\text{ diputar terhadap sumbu-Y.}`,
        steps: [
          String.raw`V=2\pi\int_0^{\pi/2}x\cos x\,dx`,
          String.raw`u=x,\quad dv=\cos x\,dx\Rightarrow du=dx,\quad v=\sin x`,
          String.raw`V=2\pi[x\sin x+\cos x]_0^{\pi/2}=2\pi\left(\frac{\pi}{2}-1\right)`,
        ],
        result: String.raw`V=2\pi\left(\frac{\pi}{2}-1\right)\text{ satuan volume}.`,
      },
      {
        question: String.raw`\text{Daerah antara }y=\sin x\text{ dan }y=\cos x\text{ pada }0\le x\le\frac{\pi}{2}\text{ diputar terhadap sumbu-Y.}`,
        steps: [
          String.raw`\sin x=\cos x\Rightarrow x=\frac{\pi}{4};\text{ tinggi kulit berubah di titik ini}`,
          String.raw`V=2\pi\left[\int_0^{\pi/4}x(\cos x-\sin x)\,dx+\int_{\pi/4}^{\pi/2}x(\sin x-\cos x)\,dx\right]`,
          String.raw`\left[x(\sin x+\cos x)+\cos x-\sin x\right]_0^{\pi/4}+\left[-x(\sin x+\cos x)+\sin x-\cos x\right]_{\pi/4}^{\pi/2}=\frac{\pi}{2}(\sqrt2-1)`,
        ],
        result: String.raw`V=\pi^2(\sqrt2-1)\text{ satuan volume}.`,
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
  <section id={`trig-integral-application-${index}`} className="scroll-mt-6 space-y-4">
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

type ViewMode = "area" | "volume";

const AreaVolumePlayground = () => {
  const [mode, setMode] = useState<ViewMode>("area");
  const [upperBound, setUpperBound] = useState(0.8);
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const width = 680;
  const height = 320;
  const left = 54;
  const right = 22;
  const top = 24;
  const bottom = 38;
  const plotHeight = height - top - bottom;
  const xToSvg = (x: number) => left + (x / (Math.PI / 2)) * (width - left - right);
  const yToSvg = (y: number) => top + plotHeight / 2 - y * 82;
  const graphPath = Array.from({ length: 121 }, (_, index) => {
    const x = (index / 120) * (Math.PI / 2);
    return `${index === 0 ? "M" : "L"}${xToSvg(x).toFixed(2)},${yToSvg(Math.sin(x)).toFixed(2)}`;
  }).join(" ");
  const areaPolygons = Array.from({ length: 80 }, (_, index) => {
    const x1 = (index / 80) * upperBound;
    const x2 = (Math.min(index + 1, 80) / 80) * upperBound;
    return `M${xToSvg(x1).toFixed(2)},${yToSvg(0)} L${xToSvg(x1).toFixed(2)},${yToSvg(Math.sin(x1)).toFixed(2)} L${xToSvg(x2).toFixed(2)},${yToSvg(Math.sin(x2)).toFixed(2)} L${xToSvg(x2).toFixed(2)},${yToSvg(0)} Z`;
  });
  const volumeSampleCount = Math.max(2, Math.ceil((upperBound / (Math.PI / 2)) * 30));
  const volumeSamples = Array.from(
    { length: volumeSampleCount },
    (_, index) => (index / (volumeSampleCount - 1)) * upperBound,
  );
  const upperSurface = volumeSamples.map((x, index) => `${index === 0 ? "M" : "L"}${xToSvg(x).toFixed(2)},${(160 - Math.sin(x) * 58).toFixed(2)}`).join(" ");
  const lowerSurface = [...volumeSamples].reverse().map((x) => `L${xToSvg(x).toFixed(2)},${(160 + Math.sin(x) * 58).toFixed(2)}`).join(" ");
  const volumeBody = `${upperSurface} ${lowerSurface} Z`;
  const accumulatedArea = 1 - Math.cos(upperBound);
  const accumulatedVolume = Math.PI * (upperBound / 2 - Math.sin(2 * upperBound) / 4);

  useEffect(() => {
    if (!playing || shouldReduceMotion) return;
    const timer = window.setTimeout(() => {
      const next = upperBound + (Math.PI / 2) / 120;
      if (next >= Math.PI / 2) {
        setUpperBound(0);
        setPlaying(false);
      } else {
        setUpperBound(next);
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [playing, shouldReduceMotion, upperBound]);

  useEffect(() => {
    if (shouldReduceMotion) setPlaying(false);
  }, [shouldReduceMotion]);

  const selectMode = (nextMode: ViewMode) => {
    playPopSound();
    setMode(nextMode);
    setPlaying(false);
  };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(8,47,73,.9),rgba(8,19,38,.98))]" aria-labelledby="trig-area-volume-lab-heading">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 64 64" role="img" aria-label="Maskot gelombang tersenyum" className="h-12 w-12 shrink-0">
            <circle cx="32" cy="32" r="25" fill="#22d3ee" stroke="#cffafe" strokeWidth="3" />
            <circle cx="23" cy="27" r="3" fill="#082f49" />
            <circle cx="41" cy="27" r="3" fill="#082f49" />
            <path d="M22 38Q32 48 42 38" fill="none" stroke="#082f49" strokeWidth="3" strokeLinecap="round" />
            <path d="M8 16l4-5 4 5m32 0 4-5 4 5" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div>
            <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/70">Laboratorium luas dan volume</p>
            <h2 id="trig-area-volume-lab-heading" className="font-display text-lg font-extrabold text-white">Geser batas, bentuknya ikut berubah!</h2>
          </div>
        </div>
        <button type="button" onClick={() => { setUpperBound(0); setPlaying(false); }} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Mulai ulang
        </button>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[1.2fr_.8fr]">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={mode === "area" ? "Grafik sinus dengan luas di bawah kurva yang berubah saat batas digeser" : "Ilustrasi tiga dimensi permukaan benda putar dari grafik sinus"}>
          <defs>
            <pattern id="area-volume-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#64748b" strokeOpacity=".2" /></pattern>
            <linearGradient id="area-volume-body" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#67e8f9" stopOpacity=".65" /><stop offset="1" stopColor="#8b5cf6" stopOpacity=".2" /></linearGradient>
            <clipPath id="area-volume-clip"><rect x={left} y={top} width={width - left - right} height={plotHeight} /></clipPath>
          </defs>
          <rect x="0" y="0" width={width} height={height} rx="18" fill="url(#area-volume-grid)" />
          {mode === "area" ? (
            <>
              <line x1={left} y1={yToSvg(0)} x2={width - right} y2={yToSvg(0)} stroke="#cbd5e1" strokeOpacity=".6" />
              <line x1={left} y1={top} x2={left} y2={height - bottom} stroke="#cbd5e1" strokeOpacity=".4" />
              <g clipPath="url(#area-volume-clip)">
                {areaPolygons.map((path, index) => <path key={index} d={path} fill="#34d399" fillOpacity=".28" stroke="none" />)}
                <path d={graphPath} fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
                <line x1={xToSvg(upperBound)} y1={top} x2={xToSvg(upperBound)} y2={yToSvg(0)} stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 5" />
                <circle cx={xToSvg(upperBound)} cy={yToSvg(Math.sin(upperBound))} r="7" fill="#f472b6" stroke="#fff" strokeWidth="2" />
              </g>
              <text x={left + 8} y="20" fill="#67e8f9" fontSize="13" fontWeight="700">y = sin x</text>
              <text x={width - 164} y="20" fill="#6ee7b7" fontSize="12">daerah luas</text>
            </>
          ) : (
            <>
              <line x1={left} y1="160" x2={width - right} y2="160" stroke="#cbd5e1" strokeOpacity=".65" />
              <g clipPath="url(#area-volume-clip)">
                <path d={volumeBody} fill="url(#area-volume-body)" stroke="#67e8f9" strokeWidth="2.5" />
                {volumeSamples.slice(1).map((x, index) => {
                  const radius = Math.max(2, Math.sin(x) * 58);
                  return <ellipse key={index} cx={xToSvg(x)} cy="160" rx={Math.max(3, radius * 0.3)} ry={radius} fill="#22d3ee" fillOpacity=".08" stroke="#67e8f9" strokeOpacity=".27" strokeWidth="1" />;
                })}
                <ellipse cx={xToSvg(upperBound)} cy="160" rx="8" ry={Math.max(3, Math.sin(upperBound) * 58)} fill="#fbbf24" fillOpacity=".38" stroke="#fde68a" strokeWidth="2" />
                <circle cx={xToSvg(upperBound)} cy="160" r="3" fill="#fff" />
              </g>
              <text x={left + 8} y="20" fill="#67e8f9" fontSize="13" fontWeight="700">y = sin x diputar</text>
              <text x={width - 170} y="20" fill="#fcd34d" fontSize="12">cakram bergerak</text>
            </>
          )}
        </svg>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih simulasi">
            <button type="button" onClick={() => selectMode("area")} aria-pressed={mode === "area"} className={`rounded-xl border px-3 py-2 text-xs font-bold ${mode === "area" ? "border-emerald-200/40 bg-emerald-300/20 text-emerald-50" : "border-white/10 bg-white/[.04] text-slate-300"}`}>Luas daerah</button>
            <button type="button" onClick={() => selectMode("volume")} aria-pressed={mode === "volume"} className={`rounded-xl border px-3 py-2 text-xs font-bold ${mode === "volume" ? "border-violet-200/40 bg-violet-300/20 text-violet-50" : "border-white/10 bg-white/[.04] text-slate-300"}`}>Benda putar</button>
          </div>
          <label className="block font-body text-xs font-bold text-slate-200" htmlFor="trig-area-volume-bound">
            Batas kanan · <InlineMath math={`b=${upperBound.toFixed(2)}\\text{ rad}`} />
          </label>
          <input id="trig-area-volume-bound" type="range" min="0" max={Math.PI / 2} step="0.01" value={upperBound} onChange={(event) => { setPlaying(false); setUpperBound(Number(event.target.value)); }} className="w-full accent-pink-400" />
          <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] p-4 text-sm leading-relaxed text-slate-200" aria-live="polite">
            {mode === "area" ? (
              <>
                <p className="mb-2 font-bold text-emerald-100">Luas terkumpul di bawah kurva</p>
                <p><InlineMath math={String.raw`A(b)=\int_0^b\sin x\,dx=1-\cos b`} /></p>
                <p className="mt-2">Nilai sekarang: <InlineMath math={accumulatedArea.toFixed(3)} /></p>
              </>
            ) : (
              <>
                <p className="mb-2 font-bold text-violet-100">Volume cakram saat daerah diputar</p>
                <p><InlineMath math={String.raw`V(b)=\pi\int_0^b\sin^2x\,dx=\pi\left(\frac b2-\frac{\sin(2b)}4\right)`} /></p>
                <p className="mt-2">Nilai sekarang: <InlineMath math={accumulatedVolume.toFixed(3)} /></p>
              </>
            )}
            <p className="mt-3 text-xs text-slate-300">{mode === "area" ? "Warna hijau menunjukkan luas positif antara kurva dan sumbu-X." : "Cincin elips menggambarkan irisan cakram yang tersusun membentuk benda putar."}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={Boolean(shouldReduceMotion)} onClick={() => { playPopSound(); setPlaying((current) => !current); }} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/10 px-4 py-2.5 font-body text-xs font-bold text-cyan-50 hover:bg-cyan-300/20 disabled:cursor-not-allowed disabled:opacity-50">
              {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {playing ? "Jeda" : "Mainkan"}
            </button>
            <button type="button" onClick={() => setUpperBound(Math.PI / 2)} className="rounded-xl border border-white/10 bg-white/[.05] px-4 py-2.5 font-body text-xs font-bold text-slate-100">Tampilkan penuh</button>
          </div>
          {shouldReduceMotion && <p className="text-xs leading-relaxed text-slate-400">Animasi otomatis dijeda sesuai preferensi perangkat. Batas daerah tetap bisa digeser manual.</p>}
        </div>
      </div>
    </section>
  );
};

const SmaPenerapanIntegralTrigonometriPage = () => (
  <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes trig-integral-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
      .trig-integral-float{animation:trig-integral-float 4s ease-in-out infinite}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important}}
    `}</style>
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/integral-fungsi-trigonometri" />
    <main className="relative z-10 mx-auto w-full max-w-6xl space-y-10 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
      <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
        <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
        <div className="relative">
          <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Buku Animasi Matematika · SMA · Peminatan MIPA</div>
          <p className="mb-2 text-sm font-black text-amber-200">Halo, arsitek kurva!</p>
          <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">Penerapan Integral: Luas dan Volume Trigonometri</h1>
          <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">
            Kurva sinus dan cosinus bisa membatasi daerah yang cantik—dan ketika diputar, kurva itu membentuk benda ruang yang unik. Yuk, hitung luas dan volumenya dengan integral!
          </p>
          <p className="mt-4 max-w-4xl rounded-xl border border-amber-200/20 bg-amber-200/[.07] px-4 py-3 text-sm leading-6 text-amber-50">
            <strong>Catatan penting:</strong> sudut menggunakan radian. Luas geometri selalu positif, sedangkan volume benda putar menggunakan pangkat dua jari-jari.
          </p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-emerald-200/20 bg-emerald-300/[.06] p-5">
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-extrabold text-emerald-100"><Activity className="h-5 w-5" aria-hidden="true" />Luas daerah</p>
          <p className="mb-3 text-sm leading-relaxed text-slate-300">Luas di antara grafik dan sumbu dihitung dengan memisahkan bagian yang berada di atas dan bawah sumbu.</p>
          <Formula math={String.raw`A=\int_a^b|f(x)|\,dx`} tone="emerald" />
        </article>
        <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-extrabold text-violet-100"><Sparkles className="h-5 w-5" aria-hidden="true" />Volume benda putar</p>
          <p className="mb-3 text-sm leading-relaxed text-slate-300">Cakram atau cincin terbentuk dari irisan tegak lurus sumbu putar. Kulit tabung memakai irisan sejajar sumbu.</p>
          <Formula math={String.raw`V_{\text{cakram}}=\pi\int_a^bR(x)^2\,dx,\quad V_{\text{kulit}}=2\pi\int_a^b x\,h(x)\,dx`} tone="violet" />
        </article>
      </section>

      <section className="trig-integral-float">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-100"><Activity className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <h2 className="font-display text-2xl font-black text-white sm:text-3xl">Animasi interaktif · dari daerah ke benda putar</h2>
            <p className="mt-1 text-sm leading-6 text-slate-300">Pilih luas atau volume, lalu geser batas untuk melihat daerah trigonometri bertambah.</p>
          </div>
        </div>
        <AreaVolumePlayground />
      </section>

      <div className="space-y-12">
        <div>
          <p className="mb-6 inline-flex rounded-full border border-emerald-200/20 bg-emerald-300/[.07] px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-emerald-100">Bagian A · Luas Daerah</p>
          <div className="space-y-12">
            {lessons.slice(0, 3).map((lesson, index) => <LessonSection key={lesson.title} index={index} lesson={lesson} />)}
          </div>
        </div>
        <div>
          <p className="mb-6 inline-flex rounded-full border border-violet-200/20 bg-violet-300/[.07] px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-violet-100">Bagian B · Volume Benda Putar</p>
          <div className="space-y-12">
            {lessons.slice(3).map((lesson, index) => <LessonSection key={lesson.title} index={index + 3} lesson={lesson} />)}
          </div>
        </div>
      </div>

      <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" aria-hidden="true" />Tips kilat sebelum menghitung</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-emerald-100">Buat sketsa:</strong> tandai perpotongan kurva dan sumbu sebelum menentukan batas.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-cyan-100">Luas positif:</strong> pecah integral saat grafik melintasi sumbu atau bertukar posisi dengan kurva lain.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-violet-100">Cakram/cincin:</strong> irisan tegak lurus sumbu putar; gunakan kuadrat jari-jari.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-amber-100">Kulit tabung:</strong> irisan sejajar sumbu putar; gunakan keliling dikali tinggi.</blockquote>
          <blockquote className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200"><strong className="text-rose-100">Cek batas:</strong> samakan kedua fungsi untuk mencari titik perpotongan.</blockquote>
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" aria-hidden="true" />Asyik! Dengan sketsa dan pilihan metode yang tepat, integral trigonometri bisa membuka luas maupun volume yang tersembunyi di balik kurva.</p>
      </section>
    </main>
  </div>
);

export default SmaPenerapanIntegralTrigonometriPage;
