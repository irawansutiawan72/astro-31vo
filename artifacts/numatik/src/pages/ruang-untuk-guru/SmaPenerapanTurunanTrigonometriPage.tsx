import { useEffect, useState } from "react";
import { Activity, Check, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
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
    title: "Persamaan Garis Singgung dan Garis Normal Kurva Trigonometri",
    summary: "Turunan di suatu titik memberi gradien garis singgung. Garis normal tegak lurus pada garis singgung, sehingga gradiennya adalah negatif kebalikan gradien singgung.",
    prompt: "Tentukan titik pada kurva, hitung turunannya, lalu gunakan gradien untuk menyusun persamaan garis.",
    tip: "Jika gradien singgung nol, garis normalnya tegak lurus sumbu-x dan persamaannya berbentuk x = konstanta.",
    examples: [
      {
        question: String.raw`f(x)=\sin x,\quad x_0=0`,
        steps: [
          String.raw`P=(0,0),\quad f'(x)=\cos x,\quad m_t=f'(0)=1`,
          String.raw`y-0=1(x-0)\Rightarrow y=x`,
          String.raw`m_n=-1,\quad y-0=-1(x-0)\Rightarrow y=-x`,
        ],
        result: String.raw`\text{Garis singgung }y=x,\quad\text{garis normal }y=-x.`,
      },
      {
        question: String.raw`f(x)=\cos x,\quad x_0=\frac{\pi}{3}`,
        steps: [
          String.raw`P=\left(\frac{\pi}{3},\frac12\right),\quad f'(x)=-\sin x`,
          String.raw`m_t=f'\left(\frac{\pi}{3}\right)=-\frac{\sqrt3}{2}`,
          String.raw`y-\frac12=-\frac{\sqrt3}{2}\left(x-\frac{\pi}{3}\right),\quad m_n=\frac{2}{\sqrt3}`,
        ],
        result: String.raw`y-\frac12=-\frac{\sqrt3}{2}\left(x-\frac{\pi}{3}\right)\text{ dan }y-\frac12=\frac{2}{\sqrt3}\left(x-\frac{\pi}{3}\right).`,
      },
      {
        question: String.raw`f(x)=2\sin(2x),\quad x_0=\frac{\pi}{6}`,
        steps: [
          String.raw`P=\left(\frac{\pi}{6},\sqrt3\right),\quad f'(x)=4\cos(2x)`,
          String.raw`m_t=4\cos\left(\frac{\pi}{3}\right)=-2`,
          String.raw`y-\sqrt3=-2\left(x-\frac{\pi}{6}\right),\quad m_n=-\frac1{m_t}=\frac12`,
        ],
        result: String.raw`\text{Singgung: }y-\sqrt3=-2\left(x-\frac{\pi}{6}\right),\quad\text{normal: }y-\sqrt3=\frac12\left(x-\frac{\pi}{6}\right).`,
      },
    ],
  },
  {
    title: "Fungsi Trigonometri Naik dan Turun",
    summary: "Tanda turunan menunjukkan arah gerak grafik. Saat turunan positif, fungsi naik; saat negatif, fungsi turun. Cari dahulu titik ketika turunannya nol.",
    prompt: "Tentukan tanda turunan pada setiap interval di antara titik kritis.",
    tip: "Ingat pola tanda sinus dan cosinus pada lingkaran satuan. Garis bilangan membantu menjaga interval tetap berurutan.",
    examples: [
      {
        question: String.raw`f(x)=\sin x,\quad -\frac{\pi}{2}\le x\le\frac{\pi}{2}`,
        steps: [
          String.raw`f'(x)=\cos x`,
          String.raw`\cos x>0\quad\text{untuk }-\frac{\pi}{2}<x<\frac{\pi}{2}`,
          String.raw`f'(x)>0\text{ pada seluruh interval bagian dalam}`,
        ],
        result: String.raw`f\text{ naik pada }\left[-\frac{\pi}{2},\frac{\pi}{2}\right].`,
      },
      {
        question: String.raw`f(x)=\cos x,\quad 0\le x\le2\pi`,
        steps: [
          String.raw`f'(x)=-\sin x`,
          String.raw`f'(x)<0\text{ pada }(0,\pi),\quad f'(x)>0\text{ pada }(\pi,2\pi)`,
          String.raw`x=\pi\text{ memisahkan interval turun dan naik}`,
        ],
        result: String.raw`f\text{ turun pada }[0,\pi]\text{ dan naik pada }[\pi,2\pi].`,
      },
      {
        question: String.raw`f(x)=\sin(2x),\quad 0\le x\le\pi`,
        steps: [
          String.raw`f'(x)=2\cos(2x)=0\Rightarrow x=\frac{\pi}{4},\frac{3\pi}{4}`,
          String.raw`f'(x)>0\text{ pada }\left(0,\frac{\pi}{4}\right)\text{ dan }\left(\frac{3\pi}{4},\pi\right)`,
          String.raw`f'(x)<0\text{ pada }\left(\frac{\pi}{4},\frac{3\pi}{4}\right)`,
        ],
        result: String.raw`f\text{ naik pada }\left[0,\frac{\pi}{4}\right]\text{ dan }\left[\frac{3\pi}{4},\pi\right],\text{ turun pada }\left[\frac{\pi}{4},\frac{3\pi}{4}\right].`,
      },
    ],
  },
  {
    title: "Nilai Stasioner Fungsi Trigonometri",
    summary: "Titik stasioner terjadi ketika gradien sesaat nol, yaitu saat turunan pertama bernilai nol. Perubahan tanda turunan membantu menentukan maksimum atau minimum lokal.",
    prompt: "Cari semua solusi f'(x) = 0 pada interval yang diberikan, lalu hitung nilai fungsi di setiap titik.",
    tip: "Jangan berhenti setelah menemukan x. Substitusikan kembali ke fungsi asal untuk mendapatkan koordinat titik stasioner.",
    examples: [
      {
        question: String.raw`f(x)=\sin x,\quad 0\le x\le2\pi`,
        steps: [
          String.raw`f'(x)=\cos x=0\Rightarrow x=\frac{\pi}{2},\frac{3\pi}{2}`,
          String.raw`f\left(\frac{\pi}{2}\right)=1,\quad f\left(\frac{3\pi}{2}\right)=-1`,
          String.raw`f'\text{ berubah }+\to-\text{ di }\frac{\pi}{2};\quad -\to+\text{ di }\frac{3\pi}{2}`,
        ],
        result: String.raw`\left(\frac{\pi}{2},1\right)\text{ maksimum lokal; }\left(\frac{3\pi}{2},-1\right)\text{ minimum lokal}.`,
      },
      {
        question: String.raw`f(x)=2\cos x,\quad -\frac{\pi}{2}\le x\le\frac{3\pi}{2}`,
        steps: [
          String.raw`f'(x)=-2\sin x=0\Rightarrow x=0,\pi`,
          String.raw`f(0)=2,\quad f(\pi)=-2`,
          String.raw`f'\text{ berubah }+\to-\text{ di }0;\quad -\to+\text{ di }\pi`,
        ],
        result: String.raw`(0,2)\text{ maksimum lokal dan }(\pi,-2)\text{ minimum lokal}.`,
      },
      {
        question: String.raw`f(x)=\sin x+\cos x,\quad 0\le x\le2\pi`,
        steps: [
          String.raw`f'(x)=\cos x-\sin x=0\Rightarrow \tan x=1`,
          String.raw`x=\frac{\pi}{4},\frac{5\pi}{4}`,
          String.raw`f\left(\frac{\pi}{4}\right)=\sqrt2,\quad f\left(\frac{5\pi}{4}\right)=-\sqrt2`,
        ],
        result: String.raw`\left(\frac{\pi}{4},\sqrt2\right)\text{ maksimum lokal; }\left(\frac{5\pi}{4},-\sqrt2\right)\text{ minimum lokal}.`,
      },
    ],
  },
  {
    title: "Masalah Optimasi dengan Fungsi Trigonometri",
    summary: "Banyak nilai optimum bergantung pada sudut. Bentuk sinus atau cosinus sering muncul pada jangkauan, luas, proyeksi, dan komponen gaya.",
    prompt: "Nyatakan besaran yang ingin dimaksimalkan sebagai fungsi sudut, cari titik kritis, lalu periksa apakah hasilnya maksimum.",
    tip: "Gunakan identitas 2 sin θ cos θ = sin 2θ untuk menemukan nilai terbesar dengan cepat.",
    examples: [
      {
        question: String.raw`R(\theta)=20\sin(2\theta),\quad 0\le\theta\le\frac{\pi}{2}. \text{ Tentukan jangkauan maksimum.}`,
        steps: [
          String.raw`R'(\theta)=40\cos(2\theta)`,
          String.raw`R'(\theta)=0\Rightarrow 2\theta=\frac{\pi}{2}\Rightarrow\theta=\frac{\pi}{4}`,
          String.raw`R\left(\frac{\pi}{4}\right)=20\sin\left(\frac{\pi}{2}\right)=20`,
        ],
        result: String.raw`R_{\max}=20\text{ pada }\theta=\frac{\pi}{4}.`,
      },
      {
        question: String.raw`A(\theta)=100\sin\theta\cos\theta,\quad 0\le\theta\le\frac{\pi}{2}. \text{ Cari luas maksimum.}`,
        steps: [
          String.raw`A(\theta)=50\sin(2\theta),\quad A'(\theta)=100\cos(2\theta)`,
          String.raw`A'(\theta)=0\Rightarrow\theta=\frac{\pi}{4}`,
          String.raw`A\left(\frac{\pi}{4}\right)=100\left(\frac{\sqrt2}{2}\right)^2=50`,
        ],
        result: String.raw`A_{\max}=50\text{ satuan luas, saat kedua sisi membentuk sudut }\frac{\pi}{4}\text{ terhadap diagonal}.`,
      },
      {
        question: String.raw`P(\theta)=3\sin\theta+4\cos\theta,\quad 0\le\theta\le\frac{\pi}{2}. \text{ Tentukan nilai maksimum.}`,
        steps: [
          String.raw`P'(\theta)=3\cos\theta-4\sin\theta=0\Rightarrow\tan\theta=\frac34`,
          String.raw`\sin\theta=\frac35,\quad\cos\theta=\frac45`,
          String.raw`P(\theta)=3\left(\frac35\right)+4\left(\frac45\right)=\frac95+\frac{16}5=5`,
        ],
        result: String.raw`P_{\max}=5\text{ saat }\theta=\arctan\left(\frac34\right).`,
      },
    ],
  },
  {
    title: "Kecepatan dan Percepatan pada Gerak Periodik",
    summary: "Gerak berulang dapat dimodelkan dengan sinus atau cosinus. Jika posisi s bergantung pada waktu t, turunan pertama memberi kecepatan dan turunan kedua memberi percepatan.",
    prompt: "Turunkan posisi terhadap waktu untuk mendapatkan kecepatan, lalu turunkan lagi untuk memperoleh percepatan.",
    tip: "Turunan sinus menjadi cosinus, sedangkan turunan kedua mengembalikan sinus dengan tanda negatif. Itu sebabnya percepatan berlawanan arah dengan simpangan.",
    examples: [
      {
        question: String.raw`s(t)=3\sin t\ \mathrm{m}. \text{ Tentukan v dan a saat }t=\frac{\pi}{3}\ \mathrm{s}.`,
        steps: [
          String.raw`v(t)=s'(t)=3\cos t,\quad a(t)=v'(t)=-3\sin t`,
          String.raw`v\left(\frac{\pi}{3}\right)=\frac32`,
          String.raw`a\left(\frac{\pi}{3}\right)=-\frac{3\sqrt3}{2}`,
        ],
        result: String.raw`v=\frac32\ \mathrm{m/s},\quad a=-\frac{3\sqrt3}{2}\ \mathrm{m/s^2}.`,
      },
      {
        question: String.raw`s(t)=2\cos(2t)\ \mathrm{cm}. \text{ Tentukan v dan a saat }t=\frac{\pi}{8}\ \mathrm{s}.`,
        steps: [
          String.raw`v(t)=-4\sin(2t),\quad a(t)=-8\cos(2t)`,
          String.raw`2t=\frac{\pi}{4}\Rightarrow v\left(\frac{\pi}{8}\right)=-4\left(\frac{\sqrt2}{2}\right)=-2\sqrt2`,
          String.raw`a\left(\frac{\pi}{8}\right)=-8\left(\frac{\sqrt2}{2}\right)=-4\sqrt2`,
        ],
        result: String.raw`v=-2\sqrt2\ \mathrm{cm/s},\quad a=-4\sqrt2\ \mathrm{cm/s^2}.`,
      },
      {
        question: String.raw`s(t)=5\sin\left(3t+\frac{\pi}{6}\right)\ \mathrm{m}. \text{ Tentukan v dan a saat }t=\frac{\pi}{9}\ \mathrm{s}.`,
        steps: [
          String.raw`v(t)=15\cos\left(3t+\frac{\pi}{6}\right),\quad a(t)=-45\sin\left(3t+\frac{\pi}{6}\right)`,
          String.raw`3\left(\frac{\pi}{9}\right)+\frac{\pi}{6}=\frac{\pi}{2}`,
          String.raw`v=15\cos\left(\frac{\pi}{2}\right)=0,\quad a=-45\sin\left(\frac{\pi}{2}\right)=-45`,
        ],
        result: String.raw`v=0\ \mathrm{m/s},\quad a=-45\ \mathrm{m/s^2}.`,
      },
    ],
  },
  {
    title: "Menggambar Sketsa Grafik Fungsi Trigonometri",
    summary: "Turunan membantu menandai bagian grafik yang naik, turun, dan memiliki puncak atau lembah. Lengkapi dengan amplitudo, periode, serta titik potong agar sketsanya akurat.",
    prompt: "Tentukan periode dan titik penting, gunakan turunan untuk interval naik-turun, lalu gambar satu periode dengan bentuk yang halus.",
    tip: "Untuk sin(kx) atau cos(kx), periode dasarnya menjadi 2π/|k|. Tandai seperempat periode untuk menemukan puncak dan lembah.",
    examples: [
      {
        question: String.raw`y=\sin x,\quad 0\le x\le2\pi. \text{ Tentukan titik penting dan arah grafik.}`,
        steps: [
          String.raw`\text{Periode }2\pi,\quad \text{titik potong sumbu-}x: x=0,\pi,2\pi`,
          String.raw`y'=\cos x=0\Rightarrow x=\frac{\pi}{2},\frac{3\pi}{2}`,
          String.raw`y\left(\frac{\pi}{2}\right)=1,\quad y\left(\frac{3\pi}{2}\right)=-1`,
        ],
        result: String.raw`\text{Naik pada }\left[0,\frac{\pi}{2}\right]\text{ dan }\left[\frac{3\pi}{2},2\pi\right];\text{ turun pada }\left[\frac{\pi}{2},\frac{3\pi}{2}\right].`,
      },
      {
        question: String.raw`y=2\cos x,\quad 0\le x\le2\pi. \text{ Tentukan amplitudo dan titik ekstrem.}`,
        steps: [
          String.raw`\text{Amplitudo }2,\quad\text{periode }2\pi`,
          String.raw`y'=-2\sin x=0\Rightarrow x=0,\pi,2\pi`,
          String.raw`y(0)=2,\quad y(\pi)=-2,\quad y(2\pi)=2`,
        ],
        result: String.raw`\text{Puncak di }(0,2)\text{ dan }(2\pi,2),\quad\text{lembah di }(\pi,-2).`,
      },
      {
        question: String.raw`y=\sin(2x),\quad 0\le x\le2\pi. \text{ Tentukan periode, titik potong, puncak, dan lembah.}`,
        steps: [
          String.raw`\text{Periode}=\frac{2\pi}{2}=\pi,\quad y'=2\cos(2x)`,
          String.raw`y=0\Rightarrow x=0,\frac{\pi}{2},\pi,\frac{3\pi}{2},2\pi`,
          String.raw`\text{Puncak: }x=\frac{\pi}{4},\frac{5\pi}{4};\quad\text{lembah: }x=\frac{3\pi}{4},\frac{7\pi}{4}`,
        ],
        result: String.raw`\text{Nilai puncak }1\text{ dan lembah }-1;\text{ pola lengkap berulang setiap }\pi.`,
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
  <section id={`trig-application-${index}`} className="scroll-mt-6 space-y-4">
    <div className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[.07] font-display text-sm font-black text-white">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{lesson.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-300">{lesson.summary}</p>
      </div>
    </div>
    <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[.05] p-4">
      <p className="text-sm font-bold text-white">{lesson.prompt}</p>
      <blockquote className="mt-3 border-l-4 border-amber-300/70 bg-slate-950/40 px-4 py-3 text-sm leading-6 text-amber-50">
        <strong>Catatan penting:</strong> {lesson.tip}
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

const getCurve = (index: number, x: number) => {
  if (index === 3 || index === 5) return Math.sin(2 * x);
  if (index === 4) return 2 * Math.sin(x);
  return Math.sin(x);
};

const getDerivative = (index: number, x: number) => {
  if (index === 3 || index === 5) return 2 * Math.cos(2 * x);
  if (index === 4) return 2 * Math.cos(x);
  return Math.cos(x);
};

const InteractiveSvg = ({ index, value, domain }: { index: number; value: number; domain: { min: number; max: number } }) => {
  const width = 460;
  const height = 300;
  const left = 42;
  const right = 18;
  const top = 24;
  const bottom = 32;
  const plotHeight = height - top - bottom;
  const xToSvg = (x: number) => left + ((x - domain.min) / (domain.max - domain.min)) * (width - left - right);
  const yToSvg = (y: number) => top + plotHeight / 2 - y * 48;
  const curve = (x: number) => getCurve(index, x);
  const derivative = (x: number) => getDerivative(index, x);
  const curvePath = Array.from({ length: 181 }, (_, pointIndex) => {
    const x = domain.min + (pointIndex / 180) * (domain.max - domain.min);
    return `${pointIndex === 0 ? "M" : "L"}${xToSvg(x).toFixed(2)},${yToSvg(curve(x)).toFixed(2)}`;
  }).join(" ");
  const pointY = curve(value);
  const slope = derivative(value);
  const tangentLine = (offset: number) => yToSvg(pointY + offset * slope);
  const normalSlope = Math.abs(slope) < 0.03 ? undefined : -1 / slope;
  const normalLine = (offset: number) => yToSvg(pointY + offset * (normalSlope ?? 0));
  const isStationary = Math.abs(slope) < 0.05;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Grafik sinus interaktif dengan titik bergerak, turunan, dan garis singgung" className="mx-auto block h-auto w-full max-w-xl rounded-2xl border border-white/10 bg-slate-950/80">
      <defs>
        <pattern id="trig-application-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#64748b" strokeOpacity=".2" /></pattern>
        <clipPath id="trig-application-clip"><rect x={left} y={top} width={width - left - right} height={plotHeight} /></clipPath>
      </defs>
      <rect x="0" y="0" width={width} height={height} fill="url(#trig-application-grid)" />
      <line x1={left} y1={yToSvg(0)} x2={width - right} y2={yToSvg(0)} stroke="#cbd5e1" strokeOpacity=".55" />
      <line x1={xToSvg(0)} y1={top} x2={xToSvg(0)} y2={height - bottom} stroke="#cbd5e1" strokeOpacity=".4" />
      <g clipPath="url(#trig-application-clip)">
        <path d={curvePath} fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
        {index === 0 && (
          <>
            <line x1={xToSvg(value - 0.75)} y1={tangentLine(-0.75)} x2={xToSvg(value + 0.75)} y2={tangentLine(0.75)} stroke="#fbbf24" strokeWidth="3" />
            {normalSlope === undefined
              ? <line x1={xToSvg(value)} y1={yToSvg(pointY) - 48} x2={xToSvg(value)} y2={yToSvg(pointY) + 48} stroke="#c084fc" strokeWidth="3" strokeDasharray="7 5" />
              : <line x1={xToSvg(value - 0.5)} y1={normalLine(-0.5)} x2={xToSvg(value + 0.5)} y2={normalLine(0.5)} stroke="#c084fc" strokeWidth="3" strokeDasharray="7 5" />}
          </>
        )}
        {index === 2 && isStationary && <line x1={xToSvg(value - 0.6)} y1={yToSvg(pointY)} x2={xToSvg(value + 0.6)} y2={yToSvg(pointY)} stroke="#fbbf24" strokeWidth="3" />}
        <line x1={xToSvg(value)} y1={yToSvg(0)} x2={xToSvg(value)} y2={yToSvg(pointY)} stroke="#fb7185" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx={xToSvg(value)} cy={yToSvg(pointY)} r="8" fill={isStationary ? "#fbbf24" : "#fb7185"} stroke="#fff" strokeWidth="2" />
      </g>
      {index === 0 && <text x="275" y="18" fill="#fcd34d" fontSize="11">singgung</text>}
      {index === 0 && <text x="345" y="18" fill="#d8b4fe" fontSize="11">normal</text>}
      {index === 2 && isStationary && <text x={Math.min(width - 130, xToSvg(value) + 12)} y={yToSvg(pointY) - 10} fill="#fcd34d" fontSize="11">titik stasioner</text>}
      <text x={width - 22} y={yToSvg(0) - 8} fill="#cbd5e1" fontSize="12">x</text>
      <text x={xToSvg(0) + 7} y={top + 8} fill="#cbd5e1" fontSize="12">y</text>
    </svg>
  );
};

const SmaPenerapanTurunanTrigonometriPage = () => {
  const [selected, setSelected] = useState(0);
  const [value, setValue] = useState(0.5);
  const [playing, setPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const domain = selected === 3
    ? { min: 0, max: Math.PI / 2 }
    : selected === 4 || selected === 5
      ? { min: 0, max: 2 * Math.PI }
      : { min: -Math.PI, max: Math.PI };
  const derivativeValue = getDerivative(selected, value);
  const curveValue = getCurve(selected, value);
  const currentLabel = selected === 3
    ? String.raw`\frac{R(\theta)}{20}=\sin(2\theta),\quad R=${(20 * curveValue).toFixed(2)}`
    : selected === 4
      ? String.raw`s(t)=2\sin t,\quad v(t)=2\cos t,\quad s=${curveValue.toFixed(2)},\ v=${derivativeValue.toFixed(2)}`
      : selected === 5
        ? String.raw`f(x)=\sin(2x),\quad f'(x)=2\cos(2x)`
        : String.raw`f(x)=\sin x,\quad f'(x)=\cos x,\quad f'(x)=${derivativeValue.toFixed(2)}`;
  const parameterName = selected === 3 ? String.raw`\theta` : selected === 4 ? "t" : "x";

  useEffect(() => {
    if (!playing || shouldReduceMotion) return;
    const timer = window.setTimeout(() => {
      const step = (domain.max - domain.min) / 150;
      const next = value + step;
      if (next >= domain.max) {
        setValue(domain.min);
        setPlaying(false);
      } else {
        setValue(next);
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [domain.max, domain.min, playing, shouldReduceMotion, value]);

  useEffect(() => {
    if (shouldReduceMotion) setPlaying(false);
  }, [shouldReduceMotion]);

  const selectLesson = (index: number) => {
    playPopSound();
    setSelected(index);
    setValue(index === 3 ? Math.PI / 4 : index === 4 || index === 5 ? Math.PI / 2 : 0.5);
    setPlaying(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes trig-application-drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .trig-application-drift{animation:trig-application-drift 4s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/turunan-fungsi-trigonometri" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-9 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Buku Animasi Matematika · SMA · Peminatan MIPA</div>
            <p className="mb-2 text-sm font-black text-amber-200">Hai, Sobat Numatik!</p>
            <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">Penerapan Turunan Fungsi Trigonometri</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">
              Turunan trigonometri bukan sekadar mencari gradien. Kita bisa memakainya untuk membaca bentuk kurva, menentukan garis singgung, mengoptimalkan gerak, sampai memahami osilasi yang terus berulang. Yuk, jelajahi enam penerapannya!
            </p>
            <p className="mt-4 max-w-4xl rounded-xl border border-amber-200/20 bg-amber-200/[.07] px-4 py-3 text-sm leading-6 text-amber-50">
              <strong>Catatan penting:</strong> semua sudut di halaman ini dinyatakan dalam radian agar aturan turunan trigonometri berlaku.
            </p>
          </div>
        </header>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">Coba Simulasi</p>
              <h2 className="mt-2 font-display text-2xl font-black text-white">Pilih penerapan, lalu mainkan grafiknya</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">Geser titik pada kurva atau tekan mainkan. Perhatikan nilai fungsi dan kemiringan garis yang ikut berubah.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {lessons.map((lesson, index) => (
                  <button key={lesson.title} type="button" onClick={() => selectLesson(index)} aria-pressed={selected === index} className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${selected === index ? "border-cyan-200/40 bg-cyan-300/20 text-cyan-50" : "border-white/10 bg-white/[.04] text-slate-300 hover:bg-white/10"}`}>
                    {String(index + 1).padStart(2, "0")} · {lesson.title}
                  </button>
                ))}
              </div>
              <label className="mt-5 block text-sm text-slate-200" htmlFor="trig-application-parameter">
                Posisi <InlineMath math={parameterName} />: <strong className="text-fuchsia-200">{value.toFixed(2)}</strong>
                <input id="trig-application-parameter" type="range" min={domain.min} max={domain.max} step={(domain.max - domain.min) / 300} value={value} onChange={(event) => { setPlaying(false); setValue(Number(event.target.value)); }} aria-label={`Posisi ${parameterName}`} className="mt-2 w-full accent-fuchsia-300" />
              </label>
              <button type="button" disabled={Boolean(shouldReduceMotion)} onClick={() => { playPopSound(); setPlaying((current) => !current); }} className="mt-3 rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm font-bold text-amber-100 disabled:cursor-not-allowed disabled:opacity-50">
                {playing ? <Pause className="mr-1 inline h-4 w-4" aria-hidden="true" /> : <Play className="mr-1 inline h-4 w-4" aria-hidden="true" />}{playing ? "Jeda" : "Mainkan"}
              </button>
              {shouldReduceMotion && <p className="mt-2 text-xs text-slate-400">Animasi otomatis dinonaktifkan sesuai preferensi perangkat; titik tetap bisa digeser manual.</p>}
            </div>
            <div className="trig-application-drift rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <InteractiveSvg index={selected} value={value} domain={domain} />
              <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-center text-sm font-bold text-cyan-100">
                <Activity className="h-4 w-4" aria-hidden="true" /> Nilai saat ini: <InlineMath math={currentLabel} />
              </p>
            </div>
          </div>
        </section>

        <div className="space-y-12">
          {lessons.map((lesson, index) => <LessonSection key={lesson.title} index={index} lesson={lesson} />)}
        </div>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" aria-hidden="true" />Tips & trik cepat</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson, index) => (
              <div key={lesson.title} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4">
                <p className="mb-2 text-xs font-black text-cyan-200">{String(index + 1).padStart(2, "0")} · {lesson.title}</p>
                <p className="text-sm leading-6 text-slate-200">{lesson.tip}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" aria-hidden="true" />Bagus! Dengan turunan, pola trigonometri bisa digunakan untuk membaca perubahan dan membuat keputusan yang tepat.</p>
        </section>
      </main>
    </div>
  );
};

export default SmaPenerapanTurunanTrigonometriPage;
