import { useState, type ReactNode } from "react";
import { ArrowRight, BookOpen, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Point = { x: number; y: number };
type Order = "rotate-reflect" | "reflect-rotate";

const negate = (value: number) => value === 0 ? 0 : -value;
const rotateQuarter = ({ x, y }: Point): Point => ({ x: negate(y), y: x });
const reflectX = ({ x, y }: Point): Point => ({ x, y: negate(y) });

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/20 bg-[#071326]/90 px-4 py-3 text-center text-cyan-50">
    {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/55">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const SectionHeading = ({ number, title, description }: { number: string; title: string; description: string }) => (
  <div className="mb-6 flex gap-4">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-violet-200/20 bg-violet-300/10 font-display font-black text-violet-100">{number}</span>
    <div>
      <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-violet-200/70">Misi {number}</p>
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
        <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Soal</p>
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
      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Tips jurus
    </span>
    {children}
  </blockquote>
);

const CompositionPlayground = () => {
  const [order, setOrder] = useState<Order>("rotate-reflect");
  const [point, setPoint] = useState<Point>({ x: 2, y: 1 });
  const [stage, setStage] = useState(0);
  const first = order === "rotate-reflect" ? rotateQuarter : reflectX;
  const second = order === "rotate-reflect" ? reflectX : rotateQuarter;
  const intermediate = first(point);
  const result = second(intermediate);
  const points = [point, intermediate, result];
  const visiblePoints = points.slice(0, stage + 1);
  const origin = { x: 210, y: 185 };
  const scale = 27;
  const toSvg = ({ x, y }: Point) => ({ x: origin.x + x * scale, y: origin.y - y * scale });
  const path = visiblePoints.map((item) => {
    const position = toSvg(item);
    return `${position.x},${position.y}`;
  }).join(" ");
  const current = toSvg(points[stage]);
  const setCoordinate = (axis: keyof Point, value: number) => {
    setPoint((previous) => ({ ...previous, [axis]: value }));
    setStage(0);
  };
  const selectOrder = (nextOrder: Order) => {
    setOrder(nextOrder);
    setStage(0);
  };
  const orderLabel = order === "rotate-reflect" ? "Putar lalu cermin" : "Cermin lalu putar";

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(43,27,73,.84),rgba(8,19,38,.98))]" aria-labelledby="composition-lab-heading">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100/70">Arena urutan</p>
          <h3 id="composition-lab-heading" className="font-display text-lg font-extrabold text-white">Satu titik, dua urutan—hasilnya beda?</h3>
        </div>
        <button type="button" onClick={() => { setPoint({ x: 2, y: 1 }); setOrder("rotate-reflect"); setStage(0); }} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Mulai ulang
        </button>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <svg viewBox="0 0 420 370" role="img" aria-label="Grafik interaktif lintasan titik asal, hasil transformasi pertama, dan hasil komposisi" className="w-full rounded-2xl border border-white/10 bg-[#071326]">
            <defs>
              <pattern id="composition-grid" width="27" height="27" patternUnits="userSpaceOnUse">
                <path d="M27 0H0V27" fill="none" stroke="#94a3b8" strokeOpacity=".14" />
              </pattern>
            </defs>
            <rect width="420" height="370" fill="url(#composition-grid)" />
            {Array.from({ length: 11 }, (_, index) => index - 5).map((tick) => (
              <g key={tick}>
                <line x1={origin.x + tick * scale} y1="0" x2={origin.x + tick * scale} y2="370" stroke="#94a3b8" strokeOpacity=".08" />
                <line x1="0" y1={origin.y - tick * scale} x2="420" y2={origin.y - tick * scale} stroke="#94a3b8" strokeOpacity=".08" />
              </g>
            ))}
            <line x1="14" y1={origin.y} x2="406" y2={origin.y} stroke="#cbd5e1" strokeOpacity=".6" />
            <line x1={origin.x} y1="12" x2={origin.x} y2="358" stroke="#cbd5e1" strokeOpacity=".45" />
            {visiblePoints.length > 1 && <polyline points={path} fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="7 5" />}
            {visiblePoints.map((item, index) => {
              const position = toSvg(item);
              const colors = ["#67e8f9", "#fbbf24", "#fb7185"];
              const labels = ["P", "P₁", "P₂"];
              return <g key={index}><circle cx={position.x} cy={position.y} r="5" fill={colors[index]} /><text x={position.x + 8} y={position.y - 8} fill={colors[index]} fontSize="11" fontWeight="700">{labels[index]}</text></g>;
            })}
            <circle className="composition-current-point" cx={current.x} cy={current.y} r="9" fill="#fb7185" stroke="#fff1f2" strokeWidth="2" />
            <text x="400" y={origin.y - 7} fill="#cbd5e1" fontSize="10">x</text>
            <text x={origin.x + 7} y="14" fill="#cbd5e1" fontSize="10">y</text>
          </svg>
          <div className="mt-3 flex flex-wrap gap-4 font-body text-xs text-slate-200">
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-cyan-300" /> Titik awal</span>
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-amber-300" /> Langkah pertama</span>
            <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" /> Hasil akhir</span>
          </div>
        </div>
        <aside className="space-y-4 rounded-2xl border border-white/10 bg-black/15 p-4" aria-label="Pengaturan komposisi transformasi">
          <div>
            <p className="mb-2 font-body text-xs font-bold text-slate-200">Pilih urutan jurus</p>
            <div className="grid grid-cols-2 gap-2">
              {([
                ["rotate-reflect", "Putar → Cermin"],
                ["reflect-rotate", "Cermin → Putar"],
              ] as const).map(([value, label]) => (
                <button key={value} type="button" aria-pressed={order === value} onClick={() => selectOrder(value)} className={`min-h-11 rounded-xl border px-2 py-2 font-body text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200 ${order === value ? "border-violet-200/60 bg-violet-300/20 text-white" : "border-white/10 bg-white/[.03] text-slate-300 hover:bg-white/[.08]"}`}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(["x", "y"] as const).map((axis) => (
              <label key={axis} className="rounded-xl border border-white/10 bg-white/[.035] p-2.5">
                <span className="flex items-center justify-between font-body text-xs font-bold text-slate-200"><span><InlineMath math={axis} /> titik awal</span><output className="text-violet-100">{point[axis]}</output></span>
                <input type="range" min="-4" max="4" step="1" value={point[axis]} onChange={(event) => setCoordinate(axis, Number(event.target.value))} aria-label={`Koordinat ${axis} titik awal`} className="mt-2 h-2 w-full accent-violet-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-200" />
              </label>
            ))}
          </div>
          <Formula math={`P(${point.x},${point.y})\\xrightarrow{${order === "rotate-reflect" ? "R_{90^\\circ}" : "S_x"}}P_1(${intermediate.x},${intermediate.y})\\xrightarrow{${order === "rotate-reflect" ? "S_x" : "R_{90^\\circ}"}}P_2(${result.x},${result.y})`} />
          <div className="rounded-xl border border-violet-100/15 bg-violet-200/[.06] p-3">
            <p className="font-body text-xs font-bold text-violet-100">{orderLabel} · Tahap {stage} dari 2</p>
            <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">
              {stage === 0 ? "Titik siap berangkat. Pilih urutan, lalu tekan tombol langkah." : stage === 1 ? `Setelah jurus pertama, titik berada di (${intermediate.x}, ${intermediate.y}). Lanjutkan untuk jurus kedua.` : `Komposisi selesai! Titik berakhir di (${result.x}, ${result.y}).`}
            </p>
          </div>
          <button type="button" disabled={stage === 2} onClick={() => setStage((current) => Math.min(current + 1, 2))} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-fuchsia-100/20 bg-fuchsia-300/15 px-3 py-2 font-body text-sm font-bold text-fuchsia-50 hover:bg-fuchsia-300/25 disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-200">
            <ArrowRight className="h-4 w-4" aria-hidden="true" /> {stage === 2 ? "Rangkaian selesai" : "Jalankan langkah berikutnya"}
          </button>
        </aside>
      </div>
    </section>
  );
};

const SmaKomposisiTransformasiPage = () => (
  <div className="relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes composition-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes composition-pulse { 50% { r: 12px; opacity: .7; } }
      .composition-enter { animation: composition-enter .55s cubic-bezier(.2,.7,.2,1) both; }
      .composition-current-point { transition: cx .45s ease, cy .45s ease; animation: composition-pulse 1.2s ease-in-out infinite; }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
      }
    `}</style>
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/transformasi-geometri" />
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
      <header className="composition-enter relative mb-10 overflow-hidden rounded-[2rem] border border-violet-100/15 bg-[linear-gradient(125deg,rgba(42,27,70,.97),rgba(17,24,48,.97)_58%,rgba(12,48,62,.94))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-10 -top-14 h-64 w-64 rounded-full border border-violet-100/10" />
        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-100/20 bg-violet-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Buku Animasi Matematika SMA
          </span>
          <h1 className="max-w-3xl font-display text-3xl font-black tracking-tight text-white sm:text-5xl">Komposisi Transformasi Geometri</h1>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slate-200 sm:text-base">
            Siap jadi sutradara bentuk? Rangkai beberapa gerakan geometri, amati tiap tahap, lalu cari satu aturan yang merangkum seluruh aksinya.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["3 soal titik", "3 soal kurva", "arena urutan transformasi"].map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 font-body text-[11px] font-bold text-slate-100">{item}</span>)}
          </div>
        </div>
        <Sparkles className="absolute bottom-7 right-9 h-8 w-8 animate-pulse text-amber-200" aria-hidden="true" />
      </header>

      <div className="composition-enter space-y-12" style={{ animationDelay: ".08s" }}>
        <section className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]" aria-labelledby="composition-basics-heading">
          <div className="rounded-3xl border border-cyan-100/15 bg-[#101b2d]/90 p-5 sm:p-6">
            <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-200/70">Pemanasan singkat</p>
            <h2 id="composition-basics-heading" className="font-display text-2xl font-extrabold text-white">Transformasi bisa dirangkai</h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-slate-300">
              Bayangkan satu titik melewati beberapa mesin: hasil mesin pertama menjadi masukan mesin berikutnya. Komposisi ditulis dari aksi paling akhir di sebelah kiri, jadi urutan hitungnya dibaca dari kanan.
            </p>
            <Formula math={`(T_2\\circ T_1)(P)=T_2(T_1(P))\\qquad M_{\\mathrm{gabungan}}=M_2M_1`} label="Kerjakan T₁ dahulu, lalu T₂" />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-cyan-100/15 bg-cyan-200/[.06] p-3"><p className="font-body text-xs font-bold text-cyan-100">Langkah 1</p><p className="mt-1 text-xs text-slate-300">Catat koordinat sebelum bergerak.</p></div>
              <div className="rounded-2xl border border-amber-100/15 bg-amber-200/[.06] p-3"><p className="font-body text-xs font-bold text-amber-100">Langkah 2</p><p className="mt-1 text-xs text-slate-300">Terapkan setiap transformasi sesuai urutan.</p></div>
              <div className="rounded-2xl border border-violet-100/15 bg-violet-200/[.06] p-3"><p className="font-body text-xs font-bold text-violet-100">Langkah 3</p><p className="mt-1 text-xs text-slate-300">Kalikan matriks dari kanan ke kiri.</p></div>
            </div>
          </div>
          <aside className="space-y-3 rounded-3xl border border-amber-100/15 bg-amber-200/[.04] p-5 sm:p-6">
            <h2 className="font-display text-xl font-extrabold text-amber-100">Mesin affine juga bisa!</h2>
            <p className="font-body text-sm leading-relaxed text-slate-300">Untuk memasukkan translasi bersama rotasi, refleksi, atau dilatasi ke satu rangkaian, gunakan koordinat homogen.</p>
            <Formula math={`\\begin{bmatrix}x'\\\\y'\\\\1\\end{bmatrix}=\\begin{bmatrix}a&b&p\\\\c&d&q\\\\0&0&1\\end{bmatrix}\\begin{bmatrix}x\\\\y\\\\1\\end{bmatrix}`} />
            <Tip>
              Komposisi umumnya tidak bisa ditukar: <InlineMath math="T_2\\circ T_1\\ne T_1\\circ T_2" />. Coba kedua urutan di arena untuk melihat buktinya bergerak!
            </Tip>
          </aside>
        </section>

        <CompositionPlayground />

        <section aria-labelledby="composition-points-heading">
          <SectionHeading number="01" title="Komposisi pada titik" description="Ringkasan intisari: ikuti perjalanan titik satu per satu. Untuk merangkum, susun matriks transformasi akhir di sebelah kiri matriks yang dikerjakan lebih dulu. Translasi dapat ikut digabung memakai matriks homogen." />
          <div className="mb-5 grid gap-3 md:grid-cols-2">
            <Formula math={`\\begin{bmatrix}x'\\\\y'\\\\1\\end{bmatrix}=H_2H_1\\begin{bmatrix}x\\\\y\\\\1\\end{bmatrix}`} label="Matriks gabungan dua transformasi affine" />
            <div className="rounded-2xl border border-violet-100/15 bg-violet-200/[.05] p-4 font-body text-sm leading-relaxed text-violet-50/90">
              <strong className="text-violet-100">Ingat urutan:</strong> kalau soal berkata “cerminkan dahulu, lalu geser”, matriksnya <InlineMath math="T S_x" />, bukan <InlineMath math="S_x T" />.
            </div>
          </div>
          <div className="grid gap-4 xl:grid-cols-3">
            <Example level="Mudah" question={<>Titik <InlineMath math="P(2,-1)" />, <InlineMath math="Q(-1,2)" />, dan <InlineMath math="R(0,3)" /> dicerminkan terhadap sumbu-<InlineMath math="x" />, lalu ditranslasikan oleh <InlineMath math="(3,1)" />. Tentukan bayangannya.</>}
              steps={[
                <>Cermin sumbu-<InlineMath math="x" /> mengubah <InlineMath math="(x,y)" /> menjadi <InlineMath math="(x,-y)" />. Setelah itu translasi memberi <InlineMath math="(x+3,-y+1)" />.</>,
                <>Untuk <InlineMath math="P" />: <InlineMath math="(2,-1)\\to(2,1)\\to(5,2)" />.</>,
                <>Untuk dua titik lain: <InlineMath math="Q(-1,2)\\to(-1,-2)\\to(2,-1)" /> dan <InlineMath math="R(0,3)\\to(0,-3)\\to(3,-2)" />.</>,
              ]}
              answer={<>Jadi <InlineMath math="P'(5,2)" />, <InlineMath math="Q'(2,-1)" />, dan <InlineMath math="R'(3,-2)" />. Matriks gabungannya <InlineMath math="T S_x=\\begin{bmatrix}1&0&3\\\\0&-1&1\\\\0&0&1\\end{bmatrix}" />.</>} />
            <Example level="Sedang" question={<>Titik <InlineMath math="A(1,0)" />, <InlineMath math="B(2,1)" />, dan <InlineMath math="C(-1,2)" /> diputar <InlineMath math="90^\\circ" /> berlawanan arah jarum jam, lalu dicerminkan pada sumbu-<InlineMath math="y" />. Tentukan hasil akhirnya.</>}
              steps={[
                <>Matriksnya <InlineMath math="R=\\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}" /> dan <InlineMath math="S_y=\\begin{bmatrix}-1&0\\\\0&1\\end{bmatrix}" />. Karena rotasi lebih dahulu, komposisi adalah <InlineMath math="S_yR" />.</>,
                <>Kalikan: <InlineMath math="S_yR=\\begin{bmatrix}0&1\\\\1&0\\end{bmatrix}" />, sehingga aturan akhirnya <InlineMath math="(x,y)\\mapsto(y,x)" />.</>,
                <>Maka <InlineMath math="A(1,0)\\mapsto(0,1)" />, <InlineMath math="B(2,1)\\mapsto(1,2)" />, dan <InlineMath math="C(-1,2)\\mapsto(2,-1)" />.</>,
              ]}
              answer={<>Hasilnya <InlineMath math="A'(0,1)" />, <InlineMath math="B'(1,2)" />, dan <InlineMath math="C'(2,-1)" />. Dua aksi tersebut bersama-sama menukar posisi koordinat.</>} />
            <Example level="Sulit" question={<>Segitiga <InlineMath math="A(1,1)" />, <InlineMath math="B(2,0)" />, dan <InlineMath math="C(0,2)" /> ditranslasikan oleh <InlineMath math="(1,-2)" />, diputar <InlineMath math="90^\\circ" /> berlawanan arah jarum jam, lalu didilatasi berfaktor <InlineMath math="2" /> terhadap titik asal.</>}
              steps={[
                <>Tuliskan urutannya: <InlineMath math="H=D_2R_{90^\\circ}T_{(1,-2)}" />. Matriks yang paling kanan dikerjakan dahulu.</>,
                <>Kalikan matriks homogen: <InlineMath math="H=\\begin{bmatrix}0&-2&4\\\\2&0&2\\\\0&0&1\\end{bmatrix}" />, sehingga <InlineMath math="(x,y)\\mapsto(4-2y,2x+2)" />.</>,
                <>Substitusi tiap titik: <InlineMath math="A\\mapsto(2,4)" />, <InlineMath math="B\\mapsto(4,6)" />, dan <InlineMath math="C\\mapsto(0,2)" />.</>,
              ]}
              answer={<>Bayangan akhirnya <InlineMath math="A'(2,4)" />, <InlineMath math="B'(4,6)" />, dan <InlineMath math="C'(0,2)" />. Translasi, rotasi, dan dilatasi semuanya sudah terwakili dalam satu matriks.</>} />
          </div>
          <div className="mt-4"><Tip>Untuk mengecek urutan, coba satu titik sederhana seperti <InlineMath math="(1,0)" />. Jika hasil dua urutan berbeda, berarti transformasinya memang tidak komutatif.</Tip></div>
        </section>

        <section aria-labelledby="composition-curves-heading">
          <SectionHeading number="02" title="Komposisi pada kurva" description="Ringkasan intisari: transformasikan seluruh titik pada kurva secara berurutan. Untuk persamaan implisit, cari hubungan koordinat asal dari koordinat bayangan, lalu substitusikan ke persamaan awal." />
          <div className="mb-5 grid gap-3 md:grid-cols-2">
            <Formula math={`\\mathbf{x}'=M\\mathbf{x}\\quad\\Longrightarrow\\quad\\mathbf{x}=M^{-1}\\mathbf{x}'`} label="Balikkan koordinat untuk menyusun persamaan bayangan" />
            <div className="rounded-2xl border border-rose-100/15 bg-rose-200/[.05] p-4 font-body text-sm leading-relaxed text-rose-50/90">
              <strong className="text-rose-100">Rute aman:</strong> simpan persamaan kurva asal, hitung aturan komposisi, lalu gunakan invers aturan itu. Jangan lupa translasi juga mengubah posisi kurva.
            </div>
          </div>
          <div className="grid gap-4 xl:grid-cols-3">
            <Example level="Mudah" question={<>Parabola <InlineMath math="y=x^2" /> digeser oleh <InlineMath math="(1,2)" />, kemudian dicerminkan terhadap sumbu-<InlineMath math="x" />. Tentukan persamaan kurva bayangan.</>}
              steps={[
                <>Setelah translasi, koordinat sementara <InlineMath math="(u,v)=(x+1,y+2)" />. Cermin sumbu-<InlineMath math="x" /> menghasilkan <InlineMath math="(X,Y)=(u,-v)=(x+1,-y-2)" />.</>,
                <>Balikkan hubungan: <InlineMath math="x=X-1" /> dan <InlineMath math="y=-Y-2" />.</>,
                <>Masukkan ke parabola asal: <InlineMath math="-Y-2=(X-1)^2" />, sehingga <InlineMath math="Y=-(X-1)^2-2" />.</>,
              ]}
              answer={<>Kurva hasilnya <InlineMath math="Y=-(X-1)^2-2" />: parabola bergeser satu satuan ke kanan, turun dua satuan, lalu terbuka ke bawah.</>} />
            <Example level="Sedang" question={<>Lingkaran <InlineMath math="x^2+y^2=4" /> diputar <InlineMath math="90^\\circ" /> berlawanan arah jarum jam, kemudian didilatasi faktor <InlineMath math="2" /> terhadap titik asal. Temukan persamaan akhirnya.</>}
              steps={[
                <>Matriks gabungan <InlineMath math="2R_{90^\\circ}=\\begin{bmatrix}0&-2\\\\2&0\\end{bmatrix}" /> memberi <InlineMath math="X=-2y" /> dan <InlineMath math="Y=2x" />.</>,
                <>Koordinat asalnya <InlineMath math="x=Y/2" /> dan <InlineMath math="y=-X/2" />.</>,
                <>Substitusi ke lingkaran: <InlineMath math="(Y/2)^2+(-X/2)^2=4" />. Kalikan dengan <InlineMath math="4" />.</>,
              ]}
              answer={<>Persamaan bayangannya <InlineMath math="X^2+Y^2=16" />. Rotasi tidak mengubah bentuk, sedangkan dilatasi faktor <InlineMath math="2" /> menggandakan jari-jari.</>} />
            <Example level="Sulit" question={<>Garis <InlineMath math="y=2x+1" /> dicerminkan terhadap sumbu-<InlineMath math="y" />, lalu diputar <InlineMath math="90^\\circ" /> berlawanan arah jarum jam. Tentukan persamaan garis akhirnya.</>}
              steps={[
                <>Refleksi memberi <InlineMath math="(u,v)=(-x,y)" />. Lalu rotasi memberi <InlineMath math="(X,Y)=(-v,u)=(-y,-x)" />.</>,
                <>Balikkan: <InlineMath math="x=-Y" /> dan <InlineMath math="y=-X" />.</>,
                <>Masukkan ke garis asal: <InlineMath math="-X=2(-Y)+1" />, lalu susun ulang menjadi <InlineMath math="2Y-X=1" />.</>,
              ]}
              answer={<>Garis bayangannya <InlineMath math="2Y-X=1" />. Urutan cermin lalu putar tercermin pada komposisi matriks <InlineMath math="R_{90^\\circ}S_y" />.</>} />
          </div>
          <div className="mt-4"><Tip>Simbol <InlineMath math="\\circ" /> menyatakan komposisi fungsi. Pada <InlineMath math="T_2\\circ T_1" />, baca dari kanan: kerjakan <InlineMath math="T_1" /> dahulu, baru <InlineMath math="T_2" />.</Tip></div>
        </section>

        <section className="rounded-3xl border border-emerald-100/15 bg-[linear-gradient(120deg,rgba(6,78,59,.22),rgba(10,20,37,.9))] p-5 sm:p-7" aria-labelledby="composition-recap-heading">
          <h2 id="composition-recap-heading" className="font-display text-2xl font-extrabold text-emerald-100">Checklist sebelum finis</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">Urutan tercatat?</p><p className="mt-1 text-sm text-slate-300">Tulis transformasi pertama sampai terakhir.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">Matriks tersusun benar?</p><p className="mt-1 text-sm text-slate-300">Produk matriks dibaca dari kanan ke kiri.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">Kurva sudah dicek?</p><p className="mt-1 text-sm text-slate-300">Gunakan aturan invers untuk persamaan bayangannya.</p></div>
          </div>
          <p className="mt-5 flex items-center gap-2 font-body text-sm font-semibold text-emerald-50"><Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" /> Mantap! Kamu sudah bisa merangkai gerak geometri jadi satu jurus.</p>
        </section>
      </div>
    </main>
  </div>
);

export default SmaKomposisiTransformasiPage;
