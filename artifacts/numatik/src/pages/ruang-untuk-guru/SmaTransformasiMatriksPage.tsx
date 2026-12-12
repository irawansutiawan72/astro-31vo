import { useEffect, useRef, useState, type ReactNode } from "react";
import { BookOpen, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Point = { x: number; y: number };
type Matrix2 = { a: number; b: number; c: number; d: number };

const originalTriangle: Point[] = [
  { x: 1, y: 1 },
  { x: 3, y: 1 },
  { x: 2, y: 3 },
];

const applyMatrix = ({ x, y }: Point, { a, b, c, d }: Matrix2): Point => ({
  x: a * x + b * y,
  y: c * x + d * y,
});

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/20 bg-[#071326]/90 px-4 py-3 text-center text-cyan-50">
    {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/55">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const SectionHeading = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <div className="mb-6 flex gap-4">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-fuchsia-200/20 bg-fuchsia-300/10 font-display font-black text-fuchsia-100">{number}</span>
    <div>
      <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-fuchsia-200/70">Misi {number}</p>
      <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  </div>
);

const Example = ({ level, question, steps, answer }: {
  level: string;
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
}) => (
  <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#101b2d]/95">
    <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
      <h3 className="font-display text-lg font-extrabold text-white">Contoh {level}</h3>
      <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-300">{level}</span>
    </header>
    <div className="grid gap-3 p-3 sm:p-4">
      <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.08] p-4">
        <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Tantangan</p>
        <div className="font-body text-sm leading-relaxed text-amber-50/95">{question}</div>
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

const Tip = ({ children }: { children: ReactNode }) => (
  <blockquote className="rounded-2xl border-l-4 border-amber-300 bg-amber-200/[.07] px-4 py-3 font-body text-sm leading-relaxed text-amber-50/90">
    <span className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200">
      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Catatan penting
    </span>
    {children}
  </blockquote>
);

const presets: { label: string; matrix: Matrix2 }[] = [
  { label: "Putar 90°", matrix: { a: 0, b: -1, c: 1, d: 0 } },
  { label: "Cermin sumbu x", matrix: { a: 1, b: 0, c: 0, d: -1 } },
  { label: "Regang x", matrix: { a: 1.5, b: 0, c: 0, d: 1 } },
  { label: "Geser miring", matrix: { a: 1, b: 0.75, c: 0, d: 1 } },
];

const matrixKeys: (keyof Matrix2)[] = ["a", "b", "c", "d"];

const MatrixDiagram = ({ matrix }: { matrix: Matrix2 }) => {
  const scale = 23;
  const origin = { x: 210, y: 185 };
  const toSvg = ({ x, y }: Point) => ({ x: origin.x + x * scale, y: origin.y - y * scale });
  const image = originalTriangle.map((point) => applyMatrix(point, matrix));
  const originalPoints = originalTriangle.map(toSvg);
  const imagePoints = image.map(toSvg);
  const polygonPoints = (points: Point[]) => points.map((point) => `${point.x},${point.y}`).join(" ");
  const ticks = Array.from({ length: 17 }, (_, index) => index - 8);

  return (
    <svg viewBox="0 0 420 370" role="img" aria-label="Segitiga asal berwarna biru dan bayangan hasil transformasi matriks berwarna jingga" className="w-full rounded-2xl border border-white/10 bg-[#071326]">
      <defs>
        <pattern id="matrix-grid" width={scale} height={scale} patternUnits="userSpaceOnUse">
          <path d={`M ${scale} 0 H 0 V ${scale}`} fill="none" stroke="#94a3b8" strokeOpacity=".13" />
        </pattern>
      </defs>
      <rect width="420" height="370" fill="url(#matrix-grid)" />
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={origin.x + tick * scale} y1="0" x2={origin.x + tick * scale} y2="370" stroke="#94a3b8" strokeOpacity=".08" />
          <line x1="0" y1={origin.y - tick * scale} x2="420" y2={origin.y - tick * scale} stroke="#94a3b8" strokeOpacity=".08" />
          {tick !== 0 && <text x={origin.x + tick * scale} y={origin.y + 13} textAnchor="middle" fill="#94a3b8" fontSize="8">{tick}</text>}
        </g>
      ))}
      <line x1="15" y1={origin.y} x2="405" y2={origin.y} stroke="#cbd5e1" strokeOpacity=".65" />
      <line x1={origin.x} y1="12" x2={origin.x} y2="358" stroke="#cbd5e1" strokeOpacity=".65" />
      <polygon points={polygonPoints(originalPoints)} fill="#22d3ee" fillOpacity=".16" stroke="#67e8f9" strokeWidth="3" />
      <polygon points={polygonPoints(imagePoints)} fill="#fb923c" fillOpacity=".32" stroke="#fb923c" strokeWidth="3" />
      {originalPoints.map((point, index) => (
        <circle key={`original-${index}`} cx={point.x} cy={point.y} r="5" fill="#67e8f9" />
      ))}
      {imagePoints.map((point, index) => (
        <g key={`image-${index}`}>
          <circle cx={point.x} cy={point.y} r="6" fill="#fb923c" stroke="#fff7ed" strokeWidth="1.5" />
          <text x={point.x + 8} y={point.y - 7} fill="#fed7aa" fontSize="11" fontWeight="700">{["A′", "B′", "C′"][index]}</text>
        </g>
      ))}
      <text x="15" y="24" fill="#a5f3fc" fontSize="11" fontWeight="700">Asal</text>
      <text x="15" y="42" fill="#fdba74" fontSize="11" fontWeight="700">Bayangan</text>
      <text x="400" y={origin.y - 7} fill="#cbd5e1" fontSize="10">x</text>
      <text x={origin.x + 7} y="14" fill="#cbd5e1" fontSize="10">y</text>
    </svg>
  );
};

const CurveDiagram = () => {
  const origin = { x: 110, y: 160 };
  const scale = 24;
  const samples = Array.from({ length: 101 }, (_, index) => -2 + index * 0.04);
  const toSvg = (x: number, y: number) => `${origin.x + x * scale},${origin.y - y * scale}`;
  const originalPath = samples.map((x, index) => `${index === 0 ? "M" : "L"}${toSvg(x, x * x)}`).join(" ");
  const imagePath = samples.map((x, index) => `${index === 0 ? "M" : "L"}${toSvg(x + x * x, x - x * x)}`).join(" ");

  return (
    <figure className="mb-5 overflow-hidden rounded-3xl border border-white/10 bg-[#101b2d]/90 p-3 sm:p-4">
      <figcaption className="mb-3 font-body text-sm font-bold text-white">Kurva ikut “naik mesin”</figcaption>
      <svg viewBox="0 0 420 340" role="img" aria-label="Parabola y sama dengan x kuadrat dan bayangannya setelah transformasi matriks, berwarna berbeda" className="w-full rounded-2xl border border-white/10 bg-[#071326]">
        <defs>
          <pattern id="curve-matrix-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#94a3b8" strokeOpacity=".14" />
          </pattern>
        </defs>
        <rect width="420" height="340" fill="url(#curve-matrix-grid)" />
        <line x1="20" y1={origin.y} x2="400" y2={origin.y} stroke="#cbd5e1" strokeOpacity=".55" />
        <line x1={origin.x} y1="18" x2={origin.x} y2="322" stroke="#cbd5e1" strokeOpacity=".4" />
        <path className="matrix-curve-draw" d={originalPath} fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
        <path className="matrix-curve-draw matrix-curve-delay" d={imagePath} fill="none" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
        <text x="30" y="34" fill="#a5f3fc" fontSize="12" fontWeight="700">Kurva asal</text>
        <text x="30" y="54" fill="#fdba74" fontSize="12" fontWeight="700">Kurva bayangan</text>
        <text x="395" y={origin.y - 7} fill="#cbd5e1" fontSize="10">x</text>
        <text x={origin.x + 7} y="18" fill="#cbd5e1" fontSize="10">y</text>
        <circle cx={origin.x} cy={origin.y} r="4" fill="#fff" />
      </svg>
      <div className="mt-3 flex flex-wrap gap-4 font-body text-xs text-slate-200">
        <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-cyan-300" /> Parabola awal</span>
        <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-orange-400" /> Parabola setelah matriks</span>
      </div>
    </figure>
  );
};

const MatrixLab = () => {
  const [matrix, setMatrix] = useState<Matrix2>(presets[0].matrix);
  const [animatedMatrix, setAnimatedMatrix] = useState<Matrix2>(presets[0].matrix);
  const animatedMatrixRef = useRef(animatedMatrix);
  const image = originalTriangle.map((point) => applyMatrix(point, matrix));
  const determinant = matrix.a * matrix.d - matrix.b * matrix.c;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animatedMatrixRef.current = matrix;
      setAnimatedMatrix(matrix);
      return;
    }

    const from = animatedMatrixRef.current;
    const startedAt = performance.now();
    let frame = 0;
    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / 420, 1);
      const eased = 1 - (1 - progress) ** 3;
      const next = Object.fromEntries(matrixKeys.map((key) => [
        key,
        from[key] + (matrix[key] - from[key]) * eased,
      ])) as Matrix2;
      animatedMatrixRef.current = next;
      setAnimatedMatrix(next);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [matrix]);

  const update = (key: keyof Matrix2, value: number) => setMatrix((current) => ({ ...current, [key]: value }));
  const reset = () => setMatrix(presets[0].matrix);

  return (
    <section className="overflow-hidden rounded-[2rem] border border-fuchsia-200/20 bg-[linear-gradient(145deg,rgba(49,25,66,.78),rgba(8,19,38,.98))]" aria-labelledby="matrix-lab-heading">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-fuchsia-100/70">Studio transformasi</p>
          <h3 id="matrix-lab-heading" className="font-display text-lg font-extrabold text-white">Geser matriks, lihat bentuknya berubah!</h3>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Kembali ke awal
        </button>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <MatrixDiagram matrix={animatedMatrix} />
          <div className="mt-3 flex flex-wrap gap-4 font-body text-xs text-slate-200">
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-cyan-300" /> Segitiga awal</span>
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-orange-400" /> Hasil transformasi</span>
          </div>
        </div>
        <aside className="space-y-4 rounded-2xl border border-white/10 bg-black/15 p-4" aria-label="Kontrol matriks transformasi">
          <div>
            <p className="mb-2 font-body text-xs font-bold text-slate-200">Coba preset</p>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((preset) => (
                <button key={preset.label} type="button" onClick={() => setMatrix(preset.matrix)} className="min-h-10 rounded-xl border border-fuchsia-100/15 bg-fuchsia-200/[.06] px-2 py-2 font-body text-xs font-bold text-fuchsia-50 hover:border-fuchsia-200/50 hover:bg-fuchsia-200/[.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-200">
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {matrixKeys.map((key) => (
              <label key={key} className="rounded-xl border border-white/10 bg-white/[.035] p-2.5">
                <span className="flex items-center justify-between gap-2 font-body text-xs font-bold text-slate-200">
                  <span><InlineMath math={key} /></span><output className="font-display text-sm text-fuchsia-100">{matrix[key].toFixed(2).replace(/\.?0+$/, "")}</output>
                </span>
                <input type="range" min="-1.5" max="1.5" step="0.25" value={matrix[key]} onChange={(event) => update(key, Number(event.target.value))} aria-label={`Nilai elemen matriks ${key}`} className="mt-2 h-2 w-full accent-fuchsia-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-200" />
              </label>
            ))}
          </div>
          <Formula math={`M=\\begin{bmatrix}${matrix.a.toFixed(2)}&${matrix.b.toFixed(2)}\\\\${matrix.c.toFixed(2)}&${matrix.d.toFixed(2)}\\end{bmatrix}`} />
          <div className="rounded-xl border border-white/10 bg-[#071326]/80 p-3">
            <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.16em] text-slate-400">Bayangan tiga titik</p>
            <div className="space-y-1 font-body text-xs text-orange-100">
              {image.map((point, index) => (
                <p key={index}><InlineMath math={`${["A", "B", "C"][index]}^{\\prime}=(${point.x.toFixed(2)},${point.y.toFixed(2)})`} /></p>
              ))}
            </div>
            <p className={`mt-2 font-body text-xs font-bold ${Math.abs(determinant) < 0.0001 ? "text-amber-200" : "text-emerald-200"}`}>
              det <InlineMath math="M" /> = {determinant.toFixed(2)} · {Math.abs(determinant) < 0.0001 ? "bayangan pipih; tidak bisa dibalik" : "bentuk masih bisa dipetakan balik"}
            </p>
          </div>
        </aside>
      </div>
      <p className="border-t border-white/10 px-5 py-3 font-body text-xs leading-relaxed text-slate-300">
        Coba gerakkan penggeser satu per satu. Warna biru adalah bentuk mula-mula, jingga adalah hasilnya. Matriks dengan determinan nol bisa merapatkan bidang menjadi garis atau titik.
      </p>
    </section>
  );
};

const SmaTransformasiMatriksPage = () => (
  <div className="relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes matrix-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes curve-draw { to { stroke-dashoffset: 0; } }
      .matrix-enter { animation: matrix-enter .55s cubic-bezier(.2,.7,.2,1) both; }
      .matrix-curve-draw { stroke-dasharray: 700; stroke-dashoffset: 700; animation: curve-draw 1.4s ease-out forwards; }
      .matrix-curve-delay { animation-delay: .35s; }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
      }
    `}</style>
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/transformasi-geometri" />
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
      <header className="matrix-enter relative mb-10 overflow-hidden rounded-[2rem] border border-fuchsia-100/15 bg-[linear-gradient(125deg,rgba(49,25,66,.96),rgba(17,24,48,.97)_58%,rgba(12,48,62,.94))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-10 -top-14 h-64 w-64 rounded-full border border-fuchsia-100/10" />
        <div className="pointer-events-none absolute -right-1 top-4 h-40 w-40 rounded-full border border-cyan-100/10" />
        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-fuchsia-100/20 bg-fuchsia-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.18em] text-fuchsia-100">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Buku Animasi Matematika SMA
          </span>
          <h1 className="max-w-3xl font-display text-3xl font-black tracking-tight text-white sm:text-5xl">Transformasi Menggunakan Matriks</h1>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slate-200 sm:text-base">
            Yuk, ajak titik dan kurva naik <strong className="text-fuchsia-100">mesin matriks</strong>! Kita akan melihat bagaimana satu aturan ringkas bisa memutar, mencerminkan, atau mengubah bentuk pada bidang koordinat.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["3 soal titik", "3 soal kurva", "studio interaktif"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 font-body text-[11px] font-bold text-slate-100">{item}</span>)}
          </div>
        </div>
        <Sparkles className="absolute bottom-7 right-9 h-8 w-8 animate-pulse text-amber-200" aria-hidden="true" />
      </header>

      <div className="matrix-enter space-y-12" style={{ animationDelay: ".08s" }}>
        <section className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]" aria-labelledby="matrix-basics-heading">
          <div className="rounded-3xl border border-cyan-100/15 bg-[#101b2d]/90 p-5 sm:p-6">
            <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-200/70">Pemanasan singkat</p>
            <h2 id="matrix-basics-heading" className="font-display text-2xl font-extrabold text-white">Matriks itu “mesin aturan”</h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-slate-300">
              Sebuah titik masuk sebagai vektor kolom, lalu matriks mengolah koordinatnya menjadi titik bayangan. Angka pada matriks menentukan arah dan seberapa jauh bentuk berubah.
            </p>
            <Formula math={`\\begin{bmatrix}x'\\\\y'\\end{bmatrix}=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}=\\begin{bmatrix}ax+by\\\\cx+dy\\end{bmatrix}`} />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-cyan-100/15 bg-cyan-200/[.06] p-3"><p className="font-body text-xs font-bold text-cyan-100">Putaran</p><p className="mt-1 text-xs text-slate-300">Matriks rotasi mengubah arah titik.</p></div>
              <div className="rounded-2xl border border-amber-100/15 bg-amber-200/[.06] p-3"><p className="font-body text-xs font-bold text-amber-100">Cerminan</p><p className="mt-1 text-xs text-slate-300">Tanda komponen tertentu bisa berbalik.</p></div>
              <div className="rounded-2xl border border-violet-100/15 bg-violet-200/[.06] p-3"><p className="font-body text-xs font-bold text-violet-100">Skala</p><p className="mt-1 text-xs text-slate-300">Jarak dari pusat dapat membesar atau mengecil.</p></div>
            </div>
          </div>
          <aside className="space-y-3 rounded-3xl border border-amber-100/15 bg-amber-200/[.04] p-5 sm:p-6">
            <h2 className="font-display text-xl font-extrabold text-amber-100">Kartu rumus cepat</h2>
            <Formula math={`R_{90^\\circ}=\\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}\\qquad R_{180^\\circ}=\\begin{bmatrix}-1&0\\\\0&-1\\end{bmatrix}`} />
            <Formula math={`S_x=\\begin{bmatrix}1&0\\\\0&-1\\end{bmatrix}\\qquad S_y=\\begin{bmatrix}-1&0\\\\0&1\\end{bmatrix}`} />
            <Tip>
              Matriks diterapkan dari kanan ke kiri. Jika titik diputar oleh <InlineMath math="M_1" /> lalu dicerminkan oleh <InlineMath math="M_2" />, hasil gabungannya <InlineMath math="M_2M_1" />—urutan jangan tertukar, ya!
            </Tip>
          </aside>
        </section>

        <MatrixLab />

        <section aria-labelledby="points-heading">
          <SectionHeading number="01" title="Transformasi titik" description="Ringkasan intisari: ambil koordinat titik sebagai vektor kolom, kalikan dengan matriks, lalu baca pasangan koordinat bayangannya. Lakukan operasi baris demi baris agar tanda tidak kabur." />
          <div className="mb-5 grid gap-3 md:grid-cols-2">
            <Formula math={`\\begin{bmatrix}x'\\\\y'\\end{bmatrix}=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}`} label="Aturan umum titik" />
            <div className="rounded-2xl border border-violet-100/15 bg-violet-200/[.05] p-4 font-body text-sm leading-relaxed text-violet-50/90">
              <strong className="text-violet-100">Kunci baca:</strong> kolom pertama matriks memberi kontribusi pada koordinat awal <InlineMath math="x" />, kolom kedua pada <InlineMath math="y" />. Hasilnya tetap ditulis sebagai <InlineMath math="(x',y')" />.
            </div>
          </div>
          <div className="grid gap-4 xl:grid-cols-3">
            <Example level="Mudah" question={<>Cerminkan tiga titik <InlineMath math="A(1,2)" />, <InlineMath math="B(-2,3)" />, dan <InlineMath math="C(0,-1)" /> terhadap sumbu-<InlineMath math="x" /> menggunakan matriks.</>}
              steps={[
                <>Matriks cermin sumbu-<InlineMath math="x" /> adalah <InlineMath math="S_x=\\begin{bmatrix}1&0\\\\0&-1\\end{bmatrix}" />.</>,
                <>Untuk <InlineMath math="A(1,2)" />: <InlineMath math="S_x\\begin{bmatrix}1\\\\2\\end{bmatrix}=\\begin{bmatrix}1\\\\-2\\end{bmatrix}" />.</>,
                <>Dengan aturan yang sama, <InlineMath math="B(-2,3)\\mapsto(-2,-3)" /> dan <InlineMath math="C(0,-1)\\mapsto(0,1)" />.</>,
              ]}
              answer={<>Bayangannya adalah <InlineMath math="A'(1,-2)" />, <InlineMath math="B'(-2,-3)" />, dan <InlineMath math="C'(0,1)" />. Koordinat <InlineMath math="x" /> tetap, tanda <InlineMath math="y" /> berubah.</>} />
            <Example level="Sedang" question={<>Putar segitiga dengan titik <InlineMath math="P(2,1)" />, <InlineMath math="Q(-1,3)" />, dan <InlineMath math="R(1,-2)" /> sebesar <InlineMath math="90^\\circ" /> berlawanan arah jarum jam terhadap titik asal.</>}
              steps={[
                <>Gunakan <InlineMath math="R_{90^\\circ}=\\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}" />, sehingga aturan koordinatnya <InlineMath math="(x,y)\\mapsto(-y,x)" />.</>,
                <>Terapkan satu per satu: <InlineMath math="P(2,1)\\mapsto(-1,2)" /> dan <InlineMath math="Q(-1,3)\\mapsto(-3,-1)" />.</>,
                <>Untuk titik terakhir, <InlineMath math="R(1,-2)\\mapsto(2,1)" />.</>,
              ]}
              answer={<>Hasil rotasi: <InlineMath math="P'(-1,2)" />, <InlineMath math="Q'(-3,-1)" />, dan <InlineMath math="R'(2,1)" />. Cek cepat: titik kanan-atas berpindah ke kiri-atas.</>} />
            <Example level="Sulit" question={<>Terapkan <InlineMath math="M=\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}" /> pada <InlineMath math="A(1,0)" />, <InlineMath math="B(0,1)" />, dan <InlineMath math="C(1,1)" />. Apakah transformasi ini dapat dibalik?</>}
              steps={[
                <>Aturan mesin: <InlineMath math="(x,y)\\mapsto(2x+y,x+2y)" />.</>,
                <>Maka <InlineMath math="A(1,0)\\mapsto(2,1)" />, <InlineMath math="B(0,1)\\mapsto(1,2)" />, dan <InlineMath math="C(1,1)\\mapsto(3,3)" />.</>,
                <>Hitung determinan: <InlineMath math="\\det(M)=2\\cdot2-1\\cdot1=3" />. Karena tidak nol, matriks punya invers.</>,
              ]}
              answer={<>Bayangan titiknya <InlineMath math="A'(2,1)" />, <InlineMath math="B'(1,2)" />, <InlineMath math="C'(3,3)" />. Transformasi dapat dibalik dan faktor luasnya <InlineMath math="|3|=3" />.</>} />
          </div>
          <div className="mt-4"><Tip>Untuk banyak titik, matriksnya sama—yang berubah hanya vektor kolom titik. Kalau titik-titik itu membentuk segitiga, hitung setiap puncak lalu hubungkan bayangannya.</Tip></div>
        </section>

        <section aria-labelledby="curves-heading">
          <SectionHeading number="02" title="Transformasi kurva" description="Ringkasan intisari: setiap titik pada kurva ikut dipetakan oleh matriks yang sama. Untuk memperoleh persamaan kurva bayangan, tulis koordinat asal memakai koordinat bayangan melalui matriks invers, lalu substitusikan ke persamaan awal." />
          <div className="mb-5 grid gap-3 md:grid-cols-2">
            <Formula math={`\\begin{bmatrix}x\\\\y\\end{bmatrix}=M^{-1}\\begin{bmatrix}x'\\\\y'\\end{bmatrix}\\quad\\Longrightarrow\\quad F(x,y)=0\\;\\mapsto\\;F\\!\\left(M^{-1}\\begin{bmatrix}x'\\\\y'\\end{bmatrix}\\right)=0`} label="Resep persamaan kurva bayangan (jika det M ≠ 0)" />
            <div className="rounded-2xl border border-rose-100/15 bg-rose-200/[.05] p-4 font-body text-sm leading-relaxed text-rose-50/90">
              Jangan langsung mengganti <InlineMath math="x" /> dengan <InlineMath math="x'" />. Matriks memetakan <em>asal ke bayangan</em>; untuk persamaan bayangan, kita perlu membalik hubungan koordinatnya dahulu.
            </div>
          </div>
          <CurveDiagram />
          <div className="grid gap-4 xl:grid-cols-3">
            <Example level="Mudah" question={<>Garis <InlineMath math="y=2x+1" /> dicerminkan terhadap sumbu-<InlineMath math="y" />. Tentukan persamaan bayangannya.</>}
              steps={[
                <>Matriks cermin sumbu-<InlineMath math="y" /> memberi <InlineMath math="x'=-x" /> dan <InlineMath math="y'=y" />.</>,
                <>Balikkan hubungan pertama: <InlineMath math="x=-x'" />; sedangkan <InlineMath math="y=y'" />.</>,
                <>Masukkan ke persamaan awal: <InlineMath math="y'=2(-x')+1" />.</>,
              ]}
              answer={<>Persamaan bayangannya <InlineMath math="y'=-2x'+1" />. Kemiringan berubah tanda karena arah mendatar dicerminkan.</>} />
            <Example level="Sedang" question={<>Lingkaran <InlineMath math="x^2+y^2=9" /> diputar <InlineMath math="90^\\circ" /> berlawanan arah jarum jam terhadap pusat <InlineMath math="O(0,0)" />. Apa persamaan bayangannya?</>}
              steps={[
                <>Rotasi memberi <InlineMath math="x'=-y" /> dan <InlineMath math="y'=x" />. Jadi inversnya <InlineMath math="x=y'" /> dan <InlineMath math="y=-x'" />.</>,
                <>Substitusikan ke persamaan lingkaran: <InlineMath math="(y')^2+(-x')^2=9" />.</>,
                <>Susun ulang variabelnya: <InlineMath math="(x')^2+(y')^2=9" />.</>,
              ]}
              answer={<>Lingkaran berpusat di titik asal tetap sama: <InlineMath math="(x')^2+(y')^2=9" />. Bentuk ini simetris terhadap rotasi.</>} />
            <Example level="Sulit" question={<>Parabola <InlineMath math="y=x^2" /> ditransformasikan oleh <InlineMath math="M=\\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix}" />. Tentukan persamaan bayangannya.</>}
              steps={[
                <>Dari matriks, <InlineMath math="x'=x+y" /> dan <InlineMath math="y'=x-y" />. Tambahkan dan kurangkan kedua persamaan: <InlineMath math="x=\\frac{x'+y'}{2}" /> dan <InlineMath math="y=\\frac{x'-y'}{2}" />.</>,
                <>Substitusikan ke <InlineMath math="y=x^2" />: <InlineMath math="\\frac{x'-y'}{2}=\\left(\\frac{x'+y'}{2}\\right)^2" />.</>,
                <>Kalikan kedua ruas dengan <InlineMath math="4" /> agar lebih ringkas: <InlineMath math="2(x'-y')=(x'+y')^2" />.</>,
              ]}
              answer={<>Persamaan kurva bayangan adalah <InlineMath math="2(x'-y')=(x'+y')^2" />. Karena determinan matriksnya <InlineMath math="-2" />, langkah invers tadi sah.</>} />
          </div>
          <div className="mt-4"><Tip>Jika <InlineMath math="\det(M)=0" />, matriks tidak memiliki invers. Titik-titik kurva bisa runtuh menjadi garis atau titik, jadi cari bayangannya dengan memetakan titik-titik atau bentuk parametriknya.</Tip></div>
        </section>

        <section className="rounded-3xl border border-emerald-100/15 bg-[linear-gradient(120deg,rgba(6,78,59,.22),rgba(10,20,37,.9))] p-5 sm:p-7" aria-labelledby="recap-heading">
          <h2 id="recap-heading" className="font-display text-2xl font-extrabold text-emerald-100">Sebelum misi selesai…</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">1. Titik masuk</p><p className="mt-1 text-sm text-slate-300">Kalikan matriks dengan vektor kolom koordinat.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">2. Kurva ikut berubah</p><p className="mt-1 text-sm text-slate-300">Bayangan kurva berisi bayangan semua titik penyusunnya.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">3. Cek determinan</p><p className="mt-1 text-sm text-slate-300">Nilai nol berarti bidang terpipihkan; nilai tak nol berarti transformasi bisa dibalik.</p></div>
          </div>
          <p className="mt-5 flex items-center gap-2 font-body text-sm font-semibold text-emerald-50"><Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" /> Hebat! Sekarang kamu bisa membaca perubahan geometri lewat bahasa matriks.</p>
        </section>
      </div>
    </main>
  </div>
);

export default SmaTransformasiMatriksPage;
