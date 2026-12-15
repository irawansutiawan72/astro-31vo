import { useMemo, useState, type ReactNode } from "react";
import { Compass, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Vector3 = [number, number, number];
type ExampleProps = { level: string; question: ReactNode; steps: ReactNode[]; conclusion: ReactNode };

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={math} />;
const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-100">
    {label && <p className="mb-2 text-left text-[10px] font-black uppercase tracking-[.2em] text-cyan-100/45">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const SectionTitle = ({ index, kicker, title, description }: { index: string; kicker: string; title: string; description: string }) => (
  <div className="mb-6 flex gap-4">
    <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] text-xs font-black text-cyan-100">{index}</span>
    <div>
      <p className="mb-1 text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/65">{kicker}</p>
      <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  </div>
);

const Example = ({ level, question, steps, conclusion }: ExampleProps) => (
  <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#101b2d]/90">
    <div className="border-b border-white/10 px-5 py-3"><h3 className="text-lg font-extrabold text-white">Contoh {level}</h3></div>
    <div className="p-4">
      <div className="rounded-2xl border border-amber-200/25 bg-amber-300/[.09] p-4"><p className="mb-2 text-[10px] font-black uppercase text-amber-200">Soal</p><div className="text-sm leading-relaxed text-amber-50/95">{question}</div></div>
      <div className="mt-3 rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] p-4"><p className="mb-3 text-[10px] font-black uppercase text-cyan-200">Pembahasan</p>
        <ol className="space-y-3">{steps.map((step, index) => <li key={index} className="grid grid-cols-[1.5rem_1fr] gap-2 text-sm text-slate-200"><span className="grid h-6 w-6 place-items-center rounded-lg bg-cyan-200/10 text-xs font-black text-cyan-100">{index + 1}</span><div>{step}</div></li>)}</ol>
        <p className="mt-3 border-t border-cyan-100/10 pt-3 text-sm font-semibold text-white">{conclusion}</p>
      </div>
    </div>
  </article>
);

const RangeControl = ({ label, value, onChange, accent = "cyan" }: { label: string; value: number; onChange: (n: number) => void; accent?: "cyan" | "amber" }) => (
  <label className="block rounded-2xl border border-white/10 bg-white/[.035] p-3">
    <span className="flex justify-between text-xs font-bold text-slate-200"><span>{label}</span><output className={accent === "amber" ? "text-amber-100" : "text-cyan-100"}>{value}</output></span>
    <input type="range" min="-3" max="3" step="1" value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label={label} className={`mt-3 h-2 w-full cursor-pointer ${accent === "amber" ? "accent-amber-300" : "accent-cyan-300"}`} />
    <span className="mt-1 flex justify-between text-[10px] text-slate-400"><span>−3</span><span>3</span></span>
  </label>
);

const project = (v: Vector3) => ({ x: 210 + v[0] * 24 - v[1] * 15, y: 222 - v[2] * 26 - v[1] * 8 });

const LinePlaneDiagram = ({ point, direction, normal, constant }: { point: Vector3; direction: Vector3; normal: Vector3; constant: number }) => {
  const pointEnd = project(point);
  const directionEnd = project([point[0] + direction[0], point[1] + direction[1], point[2] + direction[2]]);
  const normalEnd = project([point[0] + normal[0], point[1] + normal[1], point[2] + normal[2]]);
  const dot = direction[0] * normal[0] + direction[1] * normal[1] + direction[2] * normal[2];
  const relation = dot === 0 ? "Garis sejajar bidang" : "Garis memotong bidang";
  return (
    <svg viewBox="0 0 420 290" role="img" aria-label={`${relation}; bidang dengan konstanta ${constant}`} className="block h-auto w-full">
      <defs>
        <pattern id="line-plane-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#94a3b8" strokeOpacity=".14" /></pattern>
        <marker id="line-plane-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#67e8f9" /></marker>
        <marker id="normal-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fbbf24" /></marker>
      </defs>
      <rect x="10" y="10" width="400" height="270" rx="18" fill="url(#line-plane-grid)" />
      <polygon points="42,202 164,116 382,170 262,252" fill="#22d3ee" fillOpacity=".12" stroke="#67e8f9" strokeWidth="2" />
      <line x1="72" y1="246" x2={directionEnd.x} y2={directionEnd.y} stroke="#c4b5fd" strokeWidth="5" strokeLinecap="round" markerEnd="url(#line-plane-arrow)" />
      <line x1={pointEnd.x} y1={pointEnd.y} x2={normalEnd.x} y2={normalEnd.y} stroke="#fbbf24" strokeWidth="4" markerEnd="url(#normal-arrow)" />
      <circle cx={pointEnd.x} cy={pointEnd.y} r="6" fill="#fff" />
      <text x={pointEnd.x + 8} y={pointEnd.y - 8} fill="#fff" fontSize="13" fontWeight="700">P</text>
      <text x="320" y="215" fill="#67e8f9" fontSize="13" fontWeight="700">bidang</text>
      <text x={normalEnd.x + 8} y={normalEnd.y - 8} fill="#fde68a" fontSize="13" fontWeight="700">n</text>
      <text x="82" y="267" fill="#ddd6fe" fontSize="13" fontWeight="700">garis</text>
      <text x="390" y="216" fill="#94a3b8" fontSize="11">x</text><text x="215" y="38" fill="#94a3b8" fontSize="11">z</text><text x="65" y="287" fill="#94a3b8" fontSize="11">y</text>
    </svg>
  );
};

const LinePlaneLab = () => {
  const [point, setPoint] = useState<Vector3>([1, 0, 1]);
  const [direction, setDirection] = useState<Vector3>([1, 1, 1]);
  const [normal, setNormal] = useState<Vector3>([1, -1, 0]);
  const [constant, setConstant] = useState(2);
  const dot = direction[0] * normal[0] + direction[1] * normal[1] + direction[2] * normal[2];
  const planeValue = normal[0] * point[0] + normal[1] * point[1] + normal[2] * point[2];
  const status = dot === 0
    ? planeValue === constant ? "Garis terletak pada bidang." : "Garis sejajar bidang."
    : "Garis berpotongan dengan bidang.";
  const reset = () => { setPoint([1, 0, 1]); setDirection([1, 1, 1]); setNormal([1, -1, 0]); setConstant(2); };
  const setComponent = (target: "point" | "direction" | "normal", index: number, value: number) => {
    const vector = target === "point" ? [...point] as Vector3 : target === "direction" ? [...direction] as Vector3 : [...normal] as Vector3;
    vector[index] = value;
    (target === "point" ? setPoint : target === "direction" ? setDirection : setNormal)(vector);
  };
  return (
    <div className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(41,27,66,.78),rgba(10,20,37,.98))]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><p className="text-[10px] font-black uppercase text-violet-100/75">Laboratorium garis–bidang</p><h3 className="text-lg font-extrabold text-white">Ubah arah dan normal</h3></div><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-slate-100"><RotateCcw className="h-3.5 w-3.5" />Atur ulang</button></div>
      <div className="grid desktop:grid-cols-[1fr_330px] phone-land:grid-cols-2">
        <div className="p-3"><div className="rounded-2xl border border-white/10 bg-[#081426]/90 p-2"><LinePlaneDiagram point={point} direction={direction} normal={normal} constant={constant} /></div></div>
        <aside className="border-t border-white/10 p-4 lg:border-l lg:border-t-0">
          <p className="mb-2 text-[10px] font-black uppercase text-slate-300">Titik P pada garis</p><div className="grid grid-cols-3 gap-2">{point.map((v, i) => <RangeControl key={`p${i}`} label={`P${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("point", i, n)} />)}</div>
          <p className="mb-2 mt-3 text-[10px] font-black uppercase text-slate-300">Arah garis v</p><div className="grid grid-cols-3 gap-2">{direction.map((v, i) => <RangeControl key={`v${i}`} label={`v${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("direction", i, n)} accent="amber" />)}</div>
          <p className="mb-2 mt-3 text-[10px] font-black uppercase text-slate-300">Normal bidang n</p><div className="grid grid-cols-3 gap-2">{normal.map((v, i) => <RangeControl key={`n${i}`} label={`n${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("normal", i, n)} />)}</div>
          <div className="mt-3 rounded-2xl border border-violet-200/20 bg-violet-300/[.08] p-4">
            <p className="mb-2 text-[10px] font-black uppercase text-violet-100/80">Hasil saat ini</p>
            <Formula math={`\\vec v\\cdot\\vec n=${dot}`} />
            <p className="mt-3 text-xs text-slate-100">Bidang: <InlineMath math={`${normal[0]}x${normal[1] >= 0 ? "+" : ""}${normal[1]}y${normal[2] >= 0 ? "+" : ""}${normal[2]}z=${constant}`} /></p>
            <p role="status" className="mt-2 text-xs font-bold text-amber-100">{status}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

const navItems = [["Garis", "persamaan-garis"], ["Bidang", "persamaan-bidang"], ["Kedudukan", "kedudukan"], ["Lab", "laboratorium"]];

const SmaPersamaanGarisBidangR3Page = () => {
  const outline = useMemo(() => navItems, []);
  return (
    <div className="animation-submaterial-route sma-vektor-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes r3-line-flow { from { stroke-dashoffset: 60; } to { stroke-dashoffset: 0; } }
        .r3-line-flow { stroke-dasharray: 8 8; animation: r3-line-flow 1.6s linear infinite; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; } }
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/geometri-analitik-vektor-dimensi-tiga" />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.97),rgba(16,22,43,.96)_58%,rgba(54,37,71,.9))] px-5 py-8 sm:px-9 sm:py-10">
          <p className="mb-2 text-xs font-black uppercase tracking-[.24em] text-amber-200">Persamaan garis dan bidang datar pada R3</p>
          <h1 className="max-w-5xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">Garis melintas.<br /><span className="text-cyan-200">Bidang membatasi ruang.</span></h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-200">Pelajari persamaan vektor, parametrik, dan simetrik garis, lalu susun persamaan bidang dari titik dan vektor normal.</p>
          <div className="mt-6 flex items-center gap-2 text-sm text-amber-100"><Sparkles className="h-4 w-4" />Animasi, rumus, gambar SVG, tips/trik, dan tiga contoh.</div>
        </header>

        <div className="mb-8 rounded-2xl border border-white/10 bg-[#0d1728]/90 p-4 sm:flex sm:items-center sm:justify-between">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.2em] text-slate-300 sm:mb-0"><Compass className="h-4 w-4 text-cyan-200" />Peta materi</p>
          <nav className="flex flex-wrap gap-2">{outline.map(([label, target], index) => <a key={target} href={`#${target}`} className="rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-slate-100">{String(index + 1).padStart(2, "0")} · {label}</a>)}</nav>
        </div>

        <div className="space-y-14">
          <section id="persamaan-garis">
            <SectionTitle index="01" kicker="Garis dalam ruang" title="Persamaan garis pada R3" description="Sebuah garis ditentukan oleh satu titik dan satu arah. Semua titik pada garis diperoleh dengan menambah kelipatan vektor arah." />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <p className="mb-2 text-[10px] font-black uppercase text-cyan-100">Dua bentuk utama</p>
                <div className="space-y-3"><Formula math="\vec r=\vec r_0+t\vec v" label="Persamaan vektor" /><Formula math="\begin{cases}x=x_0+ta\\ y=y_0+tb\\ z=z_0+tc\end{cases}" label="Persamaan parametrik" /></div>
              </article>
              <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
                <p className="mb-2 text-[10px] font-black uppercase text-violet-100">Bentuk simetrik</p>
                <Formula math="\frac{x-x_0}{a}=\frac{y-y_0}{b}=\frac{z-z_0}{c}" />
                <p className="mt-4 text-sm leading-relaxed text-slate-300">Gunakan bentuk simetrik hanya bila <InlineMath math="a,b,c\ne0" />. Jika salah satu komponen arah nol, tetap gunakan bentuk parametrik.</p>
              </article>
            </div>
            <div className="mt-4 rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
              <p className="mb-3 text-xs font-black uppercase text-amber-200">Animasi arah garis</p>
              <svg viewBox="0 0 520 250" role="img" aria-label="Animasi garis dalam ruang dengan parameter t" className="h-auto w-full">
                <defs><marker id="r3-line-tip" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#67e8f9" /></marker></defs>
                <rect x="10" y="10" width="500" height="230" rx="18" fill="#071326" />
                <line x1="55" y1="196" x2="470" y2="70" stroke="#67e8f9" strokeWidth="3" markerEnd="url(#r3-line-tip)" />
                <line className="r3-line-flow" x1="55" y1="196" x2="470" y2="70" stroke="#fbbf24" strokeWidth="5" />
                <circle cx="55" cy="196" r="6" fill="#fff" /><text x="67" y="216" fill="#fff" fontSize="13">P₀</text>
                <text x="346" y="84" fill="#fde68a" fontSize="13">P₀ + t v</text>
                <text x="220" y="228" fill="#94a3b8" fontSize="12">t berubah → titik bergerak sepanjang garis</text>
              </svg>
            </div>
          </section>

          <section id="persamaan-bidang">
            <SectionTitle index="02" kicker="Bidang datar dalam ruang" title="Persamaan bidang pada R3" description="Sebuah bidang ditentukan oleh satu titik dan satu vektor normal yang tegak lurus terhadap bidang." />
            <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <p className="mb-3 text-xs font-black uppercase text-cyan-100">Dari titik dan normal</p>
                <Formula math="\vec n\cdot(\vec r-\vec r_0)=0" label="Persamaan vektor" />
                <div className="mt-3"><Formula math="A(x-x_0)+B(y-y_0)+C(z-z_0)=0" label="Persamaan titik–normal" /></div>
              </article>
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
                <p className="mb-3 text-xs font-black uppercase text-amber-100">Bentuk umum</p>
                <Formula math="Ax+By+Cz=D" />
                <p className="mt-4 text-sm leading-relaxed text-slate-300">Vektor <InlineMath math="\vec n=(A,B,C)" /> adalah normal bidang. Untuk membentuk bidang, titik P harus memenuhi persamaan.</p>
              </article>
            </div>
            <div className="mt-4 rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
              <p className="mb-3 text-xs font-black uppercase text-violet-100">Menyusun bidang dari tiga titik</p>
              <Formula math="\vec u=B-A,\quad \vec v=C-A,\quad \vec n=\vec u\times\vec v" />
              <p className="mt-3 text-sm leading-relaxed text-slate-300">Hitung dua arah pada bidang, lalu gunakan cross product untuk memperoleh normal. Setelah itu gunakan salah satu titik sebagai <InlineMath math="P_0" />.</p>
            </div>
          </section>

          <section id="kedudukan">
            <SectionTitle index="03" kicker="Hubungan garis dan bidang" title="Sejajar, terletak, atau berpotongan" description="Uji dot product antara arah garis dan normal bidang." />
            <div className="grid gap-4 md:grid-cols-3">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5"><p className="text-xl font-black text-cyan-200"><InlineMath math="\vec v\cdot\vec n=0" /></p><h3 className="mt-2 text-lg font-extrabold text-white">Sejajar</h3><p className="mt-2 text-sm text-slate-300">Arah garis tegak lurus normal, sehingga garis sejajar bidang.</p></article>
              <article className="rounded-3xl border border-emerald-200/20 bg-emerald-300/[.06] p-5"><p className="text-xl font-black text-emerald-200"><InlineMath math="\vec v\cdot\vec n=0" /></p><h3 className="mt-2 text-lg font-extrabold text-white">Terletak pada bidang</h3><p className="mt-2 text-sm text-slate-300">Selain sejajar, satu titik garis juga memenuhi persamaan bidang.</p></article>
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5"><p className="text-xl font-black text-amber-200"><InlineMath math="\vec v\cdot\vec n\ne0" /></p><h3 className="mt-2 text-lg font-extrabold text-white">Berpotongan</h3><p className="mt-2 text-sm text-slate-300">Garis menembus bidang pada satu titik. Substitusi parametrik untuk mencari parameter t.</p></article>
            </div>
            <div className="mt-4 rounded-2xl border-l-4 border-amber-300 bg-amber-200/[.08] px-5 py-4 text-sm text-amber-50"><span className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase text-amber-200"><Lightbulb className="h-4 w-4" />Tips & trik</span>Jika <InlineMath math="\vec v\cdot\vec n=0" />, jangan langsung menyimpulkan garis terletak pada bidang. Periksa satu titik garis pada bidang!</div>
          </section>

          <section id="laboratorium">
            <SectionTitle index="04" kicker="Coba sendiri" title="Laboratorium garis dan bidang" description="Ubah titik P, arah garis v, normal bidang n, dan konstanta D. Perhatikan hubungan dot product." />
            <LinePlaneLab />
          </section>

          <section id="contoh">
            <SectionTitle index="05" kicker="Tiga tingkat tantangan" title="Contoh mudah, sedang, dan sulit" description="Ikuti urutan: identifikasi titik dan arah/normal, susun rumus, lalu uji hasil." />
            <div className="grid gap-3 lg:grid-cols-3">
              <Example level="Mudah" question={<>Tentukan persamaan parametrik garis melalui <InlineMath math="P(1,-2,3)" /> dengan arah <InlineMath math="\vec v=(2,1,-1)" />.</>} steps={[<>Ambil <InlineMath math="P_0=(1,-2,3)" /> dan <InlineMath math="\vec v=(2,1,-1)" />.</>, <>Gunakan <InlineMath math="\vec r=\vec r_0+t\vec v" />.</>, <>Pisahkan tiap komponen.</>]} conclusion={<>Persamaannya <InlineMath math="x=1+2t,\ y=-2+t,\ z=3-t" />.</>} />
              <Example level="Sedang" question={<>Susun persamaan bidang melalui <InlineMath math="P(1,2,-1)" /> dengan normal <InlineMath math="\vec n=(2,-1,3)" />.</>} steps={[<>Gunakan <InlineMath math="\vec n\cdot(\vec r-\vec r_0)=0" />.</>, <>Substitusi: <InlineMath math="2(x-1)-1(y-2)+3(z+1)=0" />.</>, <>Sederhanakan konstanta.</>]} conclusion={<>Persamaan bidang: <InlineMath math="2x-y+3z=-3" />.</>} />
              <Example level="Sulit" question={<>Tentukan titik potong garis <InlineMath math="(x,y,z)=(1,0,2)+t(2,-1,1)" /> dengan bidang <InlineMath math="x+y+z=7" />.</>} steps={[<>Substitusi garis: <InlineMath math="x=1+2t,\ y=-t,\ z=2+t" />.</>, <>Masukkan ke bidang: <InlineMath math="(1+2t)+(-t)+(2+t)=7" />.</>, <>Diperoleh <InlineMath math="3+2t=7" />, sehingga <InlineMath math="t=2" />.</>, <>Substitusi t untuk memperoleh titik.</>]} conclusion={<>Titik potongnya <InlineMath math="(5,-2,4)" />.</>} />
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200"><Sparkles className="h-4 w-4" /><p className="text-xs font-black uppercase tracking-[.2em]">Rangkuman dan tips</p></div>
            <h2 className="text-2xl font-extrabold text-white">Satu titik dan satu arah/normal</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-cyan-200/15 bg-[#0b1424]/75 p-4"><strong className="text-cyan-200">Garis</strong><p className="mt-2 text-sm text-slate-300">Butuh titik <InlineMath math="P_0" /> dan arah <InlineMath math="\vec v" />.</p></div>
              <div className="rounded-2xl border border-amber-200/15 bg-[#0b1424]/75 p-4"><strong className="text-amber-200">Bidang</strong><p className="mt-2 text-sm text-slate-300">Butuh titik <InlineMath math="P_0" /> dan normal <InlineMath math="\vec n" />.</p></div>
              <div className="rounded-2xl border border-violet-200/15 bg-[#0b1424]/75 p-4"><strong className="text-violet-200">Kedudukan</strong><p className="mt-2 text-sm text-slate-300">Gunakan <InlineMath math="\vec v\cdot\vec n" /> untuk menguji arah garis terhadap bidang.</p></div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-200">Tips: tulis semua komponen dalam urutan x, y, z. Saat mencari titik potong, substitusi parametrik garis ke persamaan bidang lalu selesaikan t.</p>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaPersamaanGarisBidangR3Page;
