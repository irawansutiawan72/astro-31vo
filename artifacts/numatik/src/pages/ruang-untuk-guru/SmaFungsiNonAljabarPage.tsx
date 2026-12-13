import { useState, type ReactNode } from "react";
import { Activity, BookOpen, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Tone = "cyan" | "amber" | "emerald" | "violet" | "rose";
type FunctionKind = "absolute" | "floor" | "ceiling" | "piecewise";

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

const FunctionLab = () => {
  const [kind, setKind] = useState<FunctionKind>("absolute");
  const [a, setA] = useState(1);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);
  const points: string[] = [];
  for (let x = -6; x <= 6; x += 0.06) {
    let y: number;
    if (kind === "absolute") y = a * Math.abs(x - h) + k;
    else if (kind === "piecewise") y = x < h ? a * (h - x) + k : x < h + 2 ? k : a * (x - h - 2) + k;
    else continue;
    if (y >= -6 && y <= 6) points.push(`${210 + x * 28},${180 - y * 28}`);
  }
  const stairs: { x1: number; x2: number; y: number; openLeft: boolean }[] = [];
  if (kind === "floor" || kind === "ceiling") {
    for (let value = -8; value <= 8; value += 1) {
      stairs.push(kind === "floor"
        ? { x1: value + h, x2: value + 1 + h, y: value + k, openLeft: false }
        : { x1: value - 1 + h, x2: value + h, y: value + k, openLeft: true });
    }
  }
  const shiftedInput = h >= 0 ? `x-${h}` : `x+${Math.abs(h)}`;
  const rightBranchInput = h + 2 >= 0 ? `x-${h + 2}` : `x+${Math.abs(h + 2)}`;
  const verticalShift = k >= 0 ? `+${k}` : `${k}`;
  const labels: Record<FunctionKind, { title: string; formula: string; range: string; description: string }> = {
    absolute: {
      title: "Nilai mutlak",
      formula: `y=${a}\\left|${shiftedInput}\\right|${verticalShift}`,
      range: a > 0 ? `y\\ge${k}` : a < 0 ? `y\\le${k}` : `y=${k}`,
      description: "Grafik berbentuk V. Nilai mutlak mengukur jarak dari titik tengah x = h.",
    },
    floor: {
      title: "Fungsi lantai",
      formula: `y=\\lfloor ${shiftedInput}\\rfloor${verticalShift}`,
      range: `\\mathbb Z+(${k})`,
      description: "Fungsi lantai membulatkan ke bilangan bulat terbesar yang tidak melebihi masukan.",
    },
    ceiling: {
      title: "Fungsi atap",
      formula: `y=\\lceil ${shiftedInput}\\rceil${verticalShift}`,
      range: `\\mathbb Z+(${k})`,
      description: "Fungsi atap membulatkan ke bilangan bulat terkecil yang tidak kurang dari masukan.",
    },
    piecewise: {
      title: "Sepotong-sepotong",
      formula: `y=\\begin{cases}${a}(${h}-x)${verticalShift},&x<${h}\\\\${k},&${h}\\le x<${h + 2}\\\\${a}(${rightBranchInput})${verticalShift},&x\\ge${h + 2}\\end{cases}`,
      range: a > 0 ? `y\\ge${k}` : a < 0 ? `y\\le${k}` : `y=${k}`,
      description: "Aturan berubah pada batas x = h dan x = h + 2; tiap bagian punya rumus sendiri.",
    },
  };
  const active = labels[kind];
  const reset = () => { setKind("absolute"); setA(1); setH(0); setK(0); };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(47,28,69,.82),rgba(8,19,38,.98))]" aria-labelledby="non-algebraic-lab-title">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="flex items-center gap-1.5 font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100/70"><Activity className="h-3 w-3" aria-hidden="true" /> Lab fungsi non aljabar</p>
          <h3 id="non-algebraic-lab-title" className="font-display text-lg font-extrabold text-white">Ubah parameter dan lihat bentuk grafiknya!</h3>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Mulai ulang
        </button>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[1.2fr_.8fr]">
        <svg viewBox="0 0 420 360" role="img" aria-label={`Grafik fungsi ${active.title}`} className="w-full rounded-2xl border border-white/10 bg-[#071326]">
          <defs>
            <pattern id="non-algebraic-grid" width="31" height="28" patternUnits="userSpaceOnUse"><path d="M31 0H0V28" fill="none" stroke="#94a3b8" strokeOpacity=".13" /></pattern>
            <clipPath id="non-algebraic-clip"><rect x="0" y="0" width="420" height="360" /></clipPath>
          </defs>
          <rect width="420" height="360" fill="url(#non-algebraic-grid)" />
          <line x1="0" y1="180" x2="420" y2="180" stroke="#cbd5e1" strokeOpacity=".55" />
          <line x1="210" y1="12" x2="210" y2="348" stroke="#cbd5e1" strokeOpacity=".45" />
          <g clipPath="url(#non-algebraic-clip)">
            {points.length > 1 && <polyline className="non-algebraic-curve" points={points.join(" ")} fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />}
            {stairs.map(({ x1, x2, y, openLeft }, index) => {
              const screenX1 = 210 + x1 * 28;
              const screenX2 = 210 + x2 * 28;
              const screenY = 180 - y * 28;
              if (screenX2 < 0 || screenX1 > 420 || screenY < 0 || screenY > 360) return null;
              return (
                <g key={index}>
                  <line x1={screenX1} y1={screenY} x2={screenX2} y2={screenY} stroke="#22d3ee" strokeWidth="4" />
                  <circle cx={screenX1} cy={screenY} r="4" fill={openLeft ? "#071326" : "#22d3ee"} stroke="#22d3ee" strokeWidth="2" />
                  <circle cx={screenX2} cy={screenY} r="4" fill={openLeft ? "#22d3ee" : "#071326"} stroke="#22d3ee" strokeWidth="2" />
                </g>
              );
            })}
          </g>
          <text x="398" y="173" fill="#cbd5e1" fontSize="10">x</text>
          <text x="218" y="20" fill="#cbd5e1" fontSize="10">y</text>
          <circle cx="210" cy="180" r="4" fill="#fff" />
          <text x="16" y="24" fill="#c4b5fd" fontSize="12" fontWeight="700">{active.title}</text>
        </svg>
        <aside className="space-y-3 rounded-2xl border border-white/10 bg-black/10 p-4" aria-label="Pengaturan grafik fungsi non aljabar">
          <div className="grid grid-cols-2 gap-2">
            {([
              ["absolute", "Nilai mutlak"],
              ["floor", "Fungsi lantai"],
              ["ceiling", "Fungsi atap"],
              ["piecewise", "Piecewise"],
            ] as const).map(([value, label]) => (
              <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)} className={`min-h-11 rounded-xl border px-2 py-2 font-body text-xs font-bold ${kind === value ? "border-violet-200/60 bg-violet-300/20 text-white" : "border-white/10 bg-white/[.03] text-slate-300 hover:bg-white/[.08]"}`}>
                {label}
              </button>
            ))}
          </div>
          <label className="block rounded-xl border border-white/10 bg-white/[.035] p-3">
            <span className="flex justify-between font-body text-xs text-slate-200"><span>Parameter <InlineMath math="a" /></span><strong className="text-cyan-100">{a}</strong></span>
            <input type="range" min="-3" max="3" step="1" value={a} onChange={(event) => setA(Number(event.target.value))} aria-label="Parameter a" className="mt-3 h-2 w-full accent-cyan-300" />
          </label>
          <label className="block rounded-xl border border-white/10 bg-white/[.035] p-3">
            <span className="flex justify-between font-body text-xs text-slate-200"><span>Batas/geser <InlineMath math="h" /></span><strong className="text-violet-100">{h}</strong></span>
            <input type="range" min="-3" max="3" step="1" value={h} onChange={(event) => setH(Number(event.target.value))} aria-label="Batas atau pergeseran h" className="mt-3 h-2 w-full accent-violet-300" />
          </label>
          <label className="block rounded-xl border border-white/10 bg-white/[.035] p-3">
            <span className="flex justify-between font-body text-xs text-slate-200"><span>Geser tegak <InlineMath math="k" /></span><strong className="text-amber-100">{k}</strong></span>
            <input type="range" min="-3" max="3" step="1" value={k} onChange={(event) => setK(Number(event.target.value))} aria-label="Pergeseran tegak k" className="mt-3 h-2 w-full accent-amber-300" />
          </label>
          <Formula math={active.formula} />
          <div className="rounded-xl border border-violet-100/15 bg-violet-200/[.06] p-3">
            <p className="font-body text-xs font-bold text-violet-100">Daerah asal dan hasil</p>
            <p className="mt-1 font-body text-xs text-slate-200"><strong>Asal:</strong> semua bilangan real</p>
            <p className="mt-1 text-xs text-slate-200"><strong>Hasil:</strong> <InlineMath math={active.range} /></p>
            <p className="mt-2 font-body text-xs leading-relaxed text-slate-300">{active.description}</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

const SmaFungsiNonAljabarPage = () => (
  <div className="relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes non-algebraic-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes non-algebraic-draw { to { stroke-dashoffset: 0; } }
      .non-algebraic-enter { animation: non-algebraic-enter .55s cubic-bezier(.2,.7,.2,1) both; }
      .non-algebraic-curve { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: non-algebraic-draw 1.3s ease-out forwards; }
      @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }
    `}</style>
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/fungsi-dan-pemodelannya" />
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
      <header className="non-algebraic-enter relative mb-10 overflow-hidden rounded-[2rem] border border-violet-100/15 bg-[linear-gradient(125deg,rgba(48,34,91,.96),rgba(17,24,48,.97)_58%,rgba(12,65,75,.94))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-100/20 bg-violet-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Buku Animasi Matematika SMA
          </span>
          <h1 className="max-w-3xl font-display text-3xl font-black tracking-tight text-white sm:text-5xl">Fungsi Non Aljabar</h1>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slate-200 sm:text-base">
            Yuk, jelajahi fungsi bernilai mutlak yang membentuk huruf V, fungsi tangga yang melompat, dan aturan piecewise yang berubah sesuai selang. Kita juga akan memakainya untuk membaca situasi sehari-hari!
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["nilai mutlak", "fungsi lantai & atap", "piecewise", "model sehari-hari"].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 font-body text-[11px] font-bold text-slate-100">{item}</span>
            ))}
          </div>
        </div>
        <Sparkles className="absolute bottom-7 right-9 h-8 w-8 animate-pulse text-amber-200" aria-hidden="true" />
      </header>

      <div className="non-algebraic-enter space-y-12" style={{ animationDelay: ".08s" }}>
        <FunctionLab />

        <section>
          <SectionHeading number="01" title="Fungsi nilai mutlak: bentuk V dan jarak" summary="Nilai mutlak menyatakan jarak suatu bilangan dari nol. Pada grafik, bentuk dasarnya seperti huruf V; titik sudut menunjukkan posisi pusat jarak, dan koefisien mengatur bukaan." />
          <Formula math={`f(x)=a|x-h|+k,\\qquad |x-h|=\\text{jarak }x\\text{ dari }h`} label="Bentuk dan makna nilai mutlak" />
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className={`rounded-2xl border p-4 ${toneCard.cyan}`}><p className="font-body text-sm font-bold text-cyan-100">Titik sudut</p><p className="mt-1 text-xs text-slate-300">Grafik <InlineMath math="a|x-h|+k" /> memiliki titik sudut <InlineMath math="(h,k)" />.</p></div>
            <div className={`rounded-2xl border p-4 ${toneCard.amber}`}><p className="font-body text-sm font-bold text-amber-100">Bukaan</p><p className="mt-1 text-xs text-slate-300">Jika <InlineMath math="a>0" />, V terbuka ke atas; jika <InlineMath math="a<0" />, V terbuka ke bawah.</p></div>
            <div className={`rounded-2xl border p-4 ${toneCard.violet}`}><p className="font-body text-sm font-bold text-violet-100">Daerah asal</p><p className="mt-1 text-xs text-slate-300">Semua bilangan real dapat dimasukkan ke fungsi nilai mutlak.</p></div>
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Jika <InlineMath math="f(x)=|x-2|+1" />, tentukan <InlineMath math="f(5)" />.</>}
              steps={[<>Masukkan <InlineMath math="x=5" />: <InlineMath math="f(5)=|5-2|+1" />.</>, <>Hitung jarak <InlineMath math="5" /> dari <InlineMath math="2" />: <InlineMath math="|3|=3" />.</>, <>Tambahkan <InlineMath math="1" /> sesuai rumus.</>]}
              answer={<>Nilainya <InlineMath math="f(5)=4" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Selesaikan <InlineMath math="|2x-6|=8" /> dan jelaskan sebagai jarak.</>}
              steps={[<>Pisahkan dua kemungkinan: <InlineMath math="2x-6=8" /> atau <InlineMath math="2x-6=-8" />.</>, <>Persamaan pertama memberi <InlineMath math="x=7" />.</>, <>Persamaan kedua memberi <InlineMath math="x=-1" />. Keduanya berjarak sama dari pusat <InlineMath math="x=3" />.</>]}
              answer={<>Penyelesaiannya <InlineMath math="x=-1" /> atau <InlineMath math="x=7" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Analisis titik puncak, nilai maksimum, daerah asal, dan daerah hasil <InlineMath math="g(x)=-2|x+1|+6" />.</>}
              steps={[<>Tulis <InlineMath math="x+1=x-(-1)" />. Titik sudutnya berada di <InlineMath math="(-1,6)" />.</>, <>Karena koefisien nilai mutlak <InlineMath math="-2<0" />, grafik V terbuka ke bawah.</>, <>Nilai tertinggi terjadi tepat di titik sudut; nilai lain semakin kecil saat menjauh dari <InlineMath math="x=-1" />.</>]}
              answer={<>Titik maksimum <InlineMath math="(-1,6)" />, domain <InlineMath math="\mathbb R" />, dan range <InlineMath math="(-\infty,6]" />.</>} />
          </div>
          <div className="mt-4"><Tip>Persamaan <InlineMath math="|x-h|=d" /> menyatakan titik-titik yang berjarak <InlineMath math="d" /> dari <InlineMath math="h" />. Jika <InlineMath math="d>0" />, biasanya ada dua posisi yang memenuhi.</Tip></div>
        </section>

        <section>
          <SectionHeading number="02" title="Fungsi tangga: lantai dan atap" summary="Fungsi tangga mempertahankan nilai pada satu rentang, lalu melompat di batas berikutnya. Fungsi lantai membulatkan ke bawah, sedangkan fungsi atap membulatkan ke atas." />
          <div className="grid gap-3 md:grid-cols-2">
            <Formula math={`\\lfloor x\\rfloor=n\\Longleftrightarrow n\\le x<n+1`} label="Fungsi lantai" />
            <Formula math={`\\lceil x\\rceil=n\\Longleftrightarrow n-1<x\\le n`} label="Fungsi atap" />
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Hitung <InlineMath math="\lfloor 3.7\rfloor" /> dan <InlineMath math="\lceil -2.3\rceil" />.</>}
              steps={[<>Fungsi lantai memilih bilangan bulat terbesar yang tidak lebih dari masukan. Bilangan itu untuk <InlineMath math="3.7" /> adalah <InlineMath math="3" />.</>, <>Fungsi atap memilih bilangan bulat terkecil yang tidak kurang dari masukan. Untuk <InlineMath math="-2.3" /> nilainya <InlineMath math="-2" />.</>, <>Perhatikan: pada bilangan negatif, “ke atas” berarti menuju nilai yang lebih besar.</>]}
              answer={<>Hasilnya <InlineMath math="\lfloor3.7\rfloor=3" /> dan <InlineMath math="\lceil-2.3\rceil=-2" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Tentukan semua <InlineMath math="x" /> yang memenuhi <InlineMath math="\lfloor2x-1\rfloor=3" />.</>}
              steps={[<>Syarat fungsi lantai bernilai <InlineMath math="3" /> ialah <InlineMath math="3\\le2x-1<4" />.</>, <>Tambahkan <InlineMath math="1" /> pada seluruh ruas: <InlineMath math="4\\le2x<5" />.</>, <>Bagi dengan <InlineMath math="2" />: <InlineMath math="2\\le x<5/2" />.</>]}
              answer={<>Himpunan penyelesaiannya <InlineMath math="[2,5/2)" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Selesaikan <InlineMath math="\lceil x/2\rceil=-1" />.</>}
              steps={[<>Agar fungsi atap bernilai <InlineMath math="-1" />, masukan harus memenuhi <InlineMath math="-2<x/2\\le-1" />.</>, <>Kalikan semua ruas dengan <InlineMath math="2" />. Karena pengalinya positif, tanda pertidaksamaan tetap.</>, <>Diperoleh <InlineMath math="-4<x\\le-2" />.</>]}
              answer={<>Himpunan penyelesaiannya <InlineMath math="(-4,-2]" />.</>} />
          </div>
          <div className="mt-4"><Tip>Pada grafik tangga, titik penuh menandai nilai yang termasuk dalam interval, sedangkan titik kosong menandai ujung yang tidak ikut.</Tip></div>
        </section>

        <section>
          <SectionHeading number="03" title="Fungsi sepotong-sepotong (piecewise)" summary="Satu fungsi dapat memakai rumus berbeda pada selang masukan yang berbeda. Kuncinya: tentukan dulu selang tempat nilai berada, lalu gunakan aturan yang sesuai." />
          <Formula math={`f(x)=\\begin{cases}f_1(x),&x<c_1\\\\f_2(x),&c_1\\le x<c_2\\\\f_3(x),&x\\ge c_2\\end{cases}`} label="Contoh bentuk fungsi piecewise" />
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Diberikan <InlineMath math="f(x)=\\begin{cases}x+4,&x<0\\\\2x-1,&x\\ge0\\end{cases}" />. Tentukan <InlineMath math="f(-2)" /> dan <InlineMath math="f(3)" />.</>}
              steps={[<>Karena <InlineMath math="-2<0" />, gunakan aturan pertama: <InlineMath math="f(-2)=-2+4=2" />.</>, <>Karena <InlineMath math="3\\ge0" />, gunakan aturan kedua: <InlineMath math="f(3)=2(3)-1=5" />.</>, <>Setiap masukan harus dipasangkan dengan selang yang benar.</>]}
              answer={<>Diperoleh <InlineMath math="f(-2)=2" /> dan <InlineMath math="f(3)=5" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Selesaikan <InlineMath math="f(x)=4" /> untuk <InlineMath math="f(x)=\\begin{cases}x+2,&x<1\\\\2x-1,&x\\ge1\\end{cases}" />.</>}
              steps={[<>Cabang pertama memberi <InlineMath math="x+2=4" />, sehingga <InlineMath math="x=2" />. Namun, <InlineMath math="2<1" /> salah; nilai ini tidak cocok dengan cabang tersebut.</>, <>Cabang kedua memberi <InlineMath math="2x-1=4" />, sehingga <InlineMath math="x=5/2" />.</>, <>Nilai <InlineMath math="5/2\\ge1" /> memenuhi syarat cabang kedua.</>]}
              answer={<>Satu-satunya solusi adalah <InlineMath math="x=5/2" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Tentukan <InlineMath math="m" /> agar fungsi <InlineMath math="f(x)=\\begin{cases}mx+1,&x<2\\\\x^2-1,&x\\ge2\\end{cases}" /> kontinu di batas <InlineMath math="x=2" />.</>}
              steps={[<>Nilai yang didekati dari kiri adalah <InlineMath math="2m+1" />.</>, <>Nilai fungsi di batas dari cabang kanan ialah <InlineMath math="2^2-1=3" />.</>, <>Agar tidak ada loncatan, samakan: <InlineMath math="2m+1=3" />. Maka <InlineMath math="2m=2" />.</>]}
              answer={<>Fungsi kontinu di <InlineMath math="x=2" /> jika <InlineMath math="m=1" />.</>} />
          </div>
          <div className="mt-4"><Tip>Perhatikan tanda <InlineMath math="<" />, <InlineMath math="\\le" />, dan sebagainya di setiap batas. Tanda itu menentukan rumus mana yang dipakai tepat pada titik peralihan.</Tip></div>
        </section>

        <section>
          <SectionHeading number="04" title="Model sehari-hari dengan fungsi" summary="Fungsi nilai mutlak membantu membaca jarak, aturan piecewise menggambarkan perubahan kondisi, dan fungsi tangga cocok untuk biaya yang dihitung per blok." />
          <div className="grid gap-3 md:grid-cols-3">
            <Formula math={`\\text{Pantulan: sudut datang} = \\text{sudut pantul}`} label="Pemantulan cahaya" />
            <Formula math={`C(t)=\\text{biaya untuk durasi }t`} label="Tarif parkir bertingkat" />
            <Formula math={`d(t)=\\text{jarak tempuh setelah }t`} label="Grafik perjalanan" />
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Sumber cahaya <InlineMath math="S=(0,2)" /> dipantulkan cermin datar pada sumbu-<InlineMath math="x" /> menuju titik <InlineMath math="T=(6,4)" />. Di titik mana sinar menyentuh cermin?</>}
              steps={[<>Cerminkan sumber terhadap sumbu-<InlineMath math="x" />: bayangannya <InlineMath math="S'=(0,-2)" />.</>, <>Garis lurus dari <InlineMath math="S'" /> ke <InlineMath math="T" /> memiliki gradien <InlineMath math="(4-(-2))/(6-0)=1" />, sehingga persamaannya <InlineMath math="y=x-2" />.</>, <>Pada cermin, <InlineMath math="y=0" />. Maka <InlineMath math="0=x-2" /> dan <InlineMath math="x=2" />.</>]}
              answer={<>Sinar menyentuh cermin di <InlineMath math="P=(2,0)" />. Cara pencerminan ini juga sesuai dengan sudut datang sama dengan sudut pantul.</>} />
            <Example tone="amber" level="Sedang" question={<>Tempat parkir mengenakan Rp4.000 untuk jam pertama atau bagiannya, lalu Rp2.000 untuk setiap jam tambahan atau bagiannya. Berapa biaya parkir selama <InlineMath math="2.4" /> jam?</>}
              steps={[<>Jam pertama dikenai Rp4.000.</>, <>Sisa durasi <InlineMath math="2.4-1=1.4" /> jam masuk dua blok tambahan: lebih dari satu jam sampai dua jam.</>, <>Biaya tambahan <InlineMath math="2\\times\\text{Rp}2.000=\\text{Rp}4.000" />.</>]}
              answer={<>Totalnya <InlineMath math="\\text{Rp}4.000+\\text{Rp}4.000=\\text{Rp}8.000" />. Tarif seperti ini membentuk fungsi tangga.</>} />
            <Example tone="rose" level="Sulit" question={<>Grafik perjalanan seorang pengendara dimodelkan: <InlineMath math="d(t)=60t" /> untuk <InlineMath math="0\\le t\\le2" />, <InlineMath math="d(t)=120" /> untuk <InlineMath math="2<t\\le3" />, dan <InlineMath math="d(t)=120+40(t-3)" /> untuk <InlineMath math="3<t\\le5" />. Berapa jarak setelah <InlineMath math="4.5" /> jam?</>}
              steps={[<>Karena <InlineMath math="3<4.5\\le5" />, gunakan aturan perjalanan setelah istirahat.</>, <>Substitusikan: <InlineMath math="d(4.5)=120+40(4.5-3)" />.</>, <>Hitung <InlineMath math="120+40(1.5)=120+60=180" />.</>]}
              answer={<>Setelah 4,5 jam, pengendara telah menempuh <InlineMath math="180" /> km. Bagian mendatar pada grafik menunjukkan waktu istirahat.</>} />
          </div>
          <div className="mt-4"><Tip>Saat membuat model piecewise, tuliskan satuan, interval, dan apa yang terjadi tepat di setiap batas. Ini mencegah tarif atau jarak dihitung dua kali atau terlewat.</Tip></div>
        </section>

        <section className="rounded-3xl border border-emerald-100/15 bg-[linear-gradient(120deg,rgba(6,78,59,.22),rgba(10,20,37,.9))] p-5 sm:p-7">
          <h2 className="font-display text-2xl font-extrabold text-emerald-100">Checklist sebelum meninggalkan arena</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">1. Baca bentuk V</p><p className="mt-1 text-sm text-slate-300">Pusatnya menunjukkan titik acuan jarak dan nilai ekstrem.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">2. Cek batas tangga</p><p className="mt-1 text-sm text-slate-300">Lantai dan atap memakai ujung interval yang berbeda.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">3. Pilih aturan selang</p><p className="mt-1 text-sm text-slate-300">Untuk piecewise, cocokkan masukan sebelum menghitung.</p></div>
          </div>
          <p className="mt-5 flex items-center gap-2 font-body text-sm font-semibold text-emerald-50"><Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" /> Mantap! Kamu sudah siap membaca grafik V, tangga, dan fungsi dengan beberapa aturan.</p>
        </section>
      </div>
    </main>
  </div>
);

export default SmaFungsiNonAljabarPage;
