import { useState, type ReactNode } from "react";
import { ArrowDownToLine, Compass, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Vector3 = [number, number, number];
const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={math} />;
const Formula = ({ math }: { math: string }) => <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-100"><BlockMath math={math} /></div>;
const SectionTitle = ({ index, kicker, title, description }: { index: string; kicker: string; title: string; description: string }) => (
  <div className="mb-6 flex gap-4"><span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] text-xs font-black text-cyan-100">{index}</span><div><p className="mb-1 text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/65">{kicker}</p><h2 className="text-2xl font-extrabold text-white sm:text-3xl">{title}</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">{description}</p></div></div>
);

const Example = ({ level, question, steps, conclusion }: { level: string; question: ReactNode; steps: ReactNode[]; conclusion: ReactNode }) => (
  <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#101b2d]/90">
    <div className="border-b border-white/10 px-5 py-3"><h3 className="text-lg font-extrabold text-white">Contoh {level}</h3></div>
    <div className="p-4">
      <div className="rounded-2xl border border-amber-200/25 bg-amber-300/[.09] p-4"><p className="mb-2 text-[10px] font-black uppercase text-amber-200">Tantangan</p><div className="text-sm leading-relaxed text-amber-50/95">{question}</div></div>
      <div className="mt-3 rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] p-4"><p className="mb-3 text-[10px] font-black uppercase text-cyan-200">Urai bersama</p><ol className="space-y-3">{steps.map((step, index) => <li key={index} className="grid grid-cols-[1.5rem_1fr] gap-2 text-sm text-slate-200"><span className="grid h-6 w-6 place-items-center rounded-lg bg-cyan-200/10 text-xs font-black text-cyan-100">{index + 1}</span><div>{step}</div></li>)}</ol><p className="mt-3 border-t border-cyan-100/10 pt-3 text-sm font-semibold text-white">{conclusion}</p></div>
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

const projectPoint = (v: Vector3) => ({ x: 210 + v[0] * 24 - v[1] * 15, y: 222 - v[2] * 26 - v[1] * 8 });

const ProjectionDiagram = ({ a, b, projection, perp }: { a: Vector3; b: Vector3; projection: Vector3; perp: Vector3 }) => {
  const aEnd = projectPoint(a);
  const bEnd = projectPoint(b);
  const pEnd = projectPoint(projection);
  const perpEnd = projectPoint(perp);
  return (
    <svg viewBox="0 0 420 290" role="img" aria-label={`Proyeksi vektor b pada a dengan hasil (${projection.join(", ")})`} className="block h-auto w-full">
      <defs>
        <pattern id="r3-projection-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#94a3b8" strokeOpacity=".14" /></pattern>
        <marker id="r3-projection-a" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#67e8f9" /></marker>
        <marker id="r3-projection-b" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fbbf24" /></marker>
        <marker id="r3-projection-p" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#c4b5fd" /></marker>
        <marker id="r3-projection-perp" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fb7185" /></marker>
      </defs>
      <rect x="10" y="10" width="400" height="270" rx="18" fill="url(#r3-projection-grid)" />
      <line x1="30" y1="222" x2="398" y2="222" stroke="#94a3b8" strokeOpacity=".45" /><line x1="210" y1="30" x2="210" y2="270" stroke="#94a3b8" strokeOpacity=".45" /><line x1="210" y1="222" x2="74" y2="276" stroke="#94a3b8" strokeOpacity=".45" />
      <line x1="210" y1="222" x2={aEnd.x} y2={aEnd.y} stroke="#67e8f9" strokeWidth="4" markerEnd="url(#r3-projection-a)" />
      <line x1="210" y1="222" x2={bEnd.x} y2={bEnd.y} stroke="#fbbf24" strokeWidth="5" markerEnd="url(#r3-projection-b)" />
      <line x1="210" y1="222" x2={pEnd.x} y2={pEnd.y} stroke="#c4b5fd" strokeWidth="5" markerEnd="url(#r3-projection-p)" />
      <line x1={pEnd.x} y1={pEnd.y} x2={bEnd.x} y2={bEnd.y} stroke="#fb7185" strokeWidth="4" markerEnd="url(#r3-projection-perp)" />
      <circle cx="210" cy="222" r="5" fill="#fff" />
      <text x={aEnd.x + 8} y={aEnd.y - 8} fill="#a5f3fc" fontSize="15" fontWeight="700">a</text>
      <text x={bEnd.x + 8} y={bEnd.y - 8} fill="#fde68a" fontSize="15" fontWeight="700">b</text>
      <text x={pEnd.x + 8} y={pEnd.y - 8} fill="#ddd6fe" fontSize="13" fontWeight="700">projₐ(b)</text>
      <text x={perpEnd.x + 8} y={perpEnd.y - 8} fill="#fda4af" fontSize="13" fontWeight="700">b⊥</text>
      <text x="390" y="216" fill="#94a3b8" fontSize="11">x</text><text x="215" y="38" fill="#94a3b8" fontSize="11">z</text><text x="65" y="287" fill="#94a3b8" fontSize="11">y</text>
    </svg>
  );
};

const ProjectionLab = () => {
  const [a, setA] = useState<Vector3>([3, 2, 1]);
  const [b, setB] = useState<Vector3>([1, 3, 2]);
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const magnitudeSquared = a[0] ** 2 + a[1] ** 2 + a[2] ** 2;
  const scalar = magnitudeSquared ? dot / Math.sqrt(magnitudeSquared) : 0;
  const factor = magnitudeSquared ? dot / magnitudeSquared : 0;
  const projection: Vector3 = [factor * a[0], factor * a[1], factor * a[2]];
  const perp: Vector3 = [b[0] - projection[0], b[1] - projection[1], b[2] - projection[2]];
  const reset = () => { setA([3, 2, 1]); setB([1, 3, 2]); };
  const setComponent = (target: "a" | "b", index: number, value: number) => {
    const vector = target === "a" ? [...a] as Vector3 : [...b] as Vector3;
    vector[index] = value;
    (target === "a" ? setA : setB)(vector);
  };
  const format = (v: Vector3) => v.map((n) => Number(n.toFixed(2))).join(", ");
  return (
    <div className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(41,27,66,.78),rgba(10,20,37,.98))]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><p className="text-[10px] font-black uppercase text-violet-100/75">Meja eksperimen</p><h3 className="text-lg font-extrabold text-white">Jatuhkan bayangan b pada a</h3></div><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-slate-100"><RotateCcw className="h-3.5 w-3.5" />Atur ulang</button></div>
      <div className="grid desktop:grid-cols-[1fr_320px] phone-land:grid-cols-2">
        <div className="p-3"><div className="rounded-2xl border border-white/10 bg-[#081426]/90 p-2"><ProjectionDiagram a={a} b={b} projection={projection} perp={perp} /></div></div>
        <aside className="border-t border-white/10 p-4 lg:border-l lg:border-t-0">
          <p className="mb-2 text-[10px] font-black uppercase text-slate-300">Komponen vektor a</p><div className="grid grid-cols-3 gap-2">{a.map((v, i) => <RangeControl key={`a${i}`} label={`a${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("a", i, n)} />)}</div>
          <p className="mb-2 mt-3 text-[10px] font-black uppercase text-slate-300">Komponen vektor b</p><div className="grid grid-cols-3 gap-2">{b.map((v, i) => <RangeControl key={`b${i}`} label={`b${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("b", i, n)} accent="amber" />)}</div>
          <div className="mt-3 rounded-2xl border border-violet-200/20 bg-violet-300/[.08] p-4"><p className="mb-2 text-[10px] font-black uppercase text-violet-100/80">Hasil saat ini</p><Formula math={`\\operatorname{comp}_{\\vec a}(\\vec b)=${scalar.toFixed(2)}`} /><p className="mt-3 text-xs text-slate-100">Proyeksi: <strong className="text-violet-100">({format(projection)})</strong></p><p className="mt-1 text-xs text-slate-100">Sisa tegak lurus: <strong className="text-rose-200">({format(perp)})</strong></p><p role="status" className="mt-2 text-xs font-bold text-amber-100">{dot > 0 ? "Bayangan searah dengan a." : dot < 0 ? "Bayangan berlawanan arah dengan a." : "Bayangan adalah vektor nol."}</p></div>
          <p className="mt-3 flex gap-2 text-[11px] leading-relaxed text-slate-400"><ArrowDownToLine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-200" />Garis merah menunjukkan bagian b yang tegak lurus terhadap a.</p>
        </aside>
      </div>
    </div>
  );
};

const SmaProyeksiVektorR3Page = () => (
  <div className="animation-submaterial-route sma-vektor-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
    <Starfield />
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/geometri-analitik-vektor-dimensi-tiga" />
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
      <header className="relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.97),rgba(16,22,43,.96)_58%,rgba(54,37,71,.9))] px-5 py-8 sm:px-9 sm:py-10">
        <p className="mb-2 text-xs font-black uppercase tracking-[.24em] text-amber-200">Proyeksi vektor pada R3</p>
        <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">Bayangan vektor<br /><span className="text-cyan-200">di ruang tiga dimensi</span></h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-200">Pisahkan vektor b menjadi bagian yang sejajar a dan bagian yang tegak lurus terhadap a.</p>
        <div className="mt-6 flex items-center gap-2 text-sm text-amber-100"><Sparkles className="h-4 w-4" />Ubah komponen x, y, dan z lalu ikuti bayangannya.</div>
      </header>

      <div className="mb-8 rounded-2xl border border-white/10 bg-[#0d1728]/90 p-4 sm:flex sm:items-center sm:justify-between">
        <p className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.2em] text-slate-300 sm:mb-0"><Compass className="h-4 w-4 text-cyan-200" />Alur penemuan</p>
        <nav className="flex flex-wrap gap-2">{[["Makna", "makna-proyeksi"], ["Eksperimen", "eksperimen-proyeksi"], ["Contoh", "contoh-proyeksi"]].map(([label, target], index) => <a key={target} href={`#${target}`} className="rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-slate-100">{String(index + 1).padStart(2, "0")} · {label}</a>)}</nav>
      </div>

      <div className="space-y-14">
        <section id="makna-proyeksi">
          <SectionTitle index="01" kicker="Bayangan yang punya arah" title="Apa arti proyeksi?" description="Pisahkan ukuran bayangan pada garis a dan vektor bayangan yang punya arah." />
          <div className="grid gap-4 md:grid-cols-[.9fr_1.1fr]">
            <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5"><p className="mb-2 text-[10px] font-black uppercase text-cyan-100">Inti konsep</p><p className="text-sm leading-relaxed text-slate-100">Komponen skalar adalah panjang bertanda. Proyeksi vektor adalah panah pada garis a, sedangkan bagian tegak lurus adalah sisanya.</p><div className="mt-4 space-y-2"><Formula math="\operatorname{comp}_{\vec a}(\vec b)=\frac{\vec a\cdot\vec b}{|\vec a|}" /><Formula math="\operatorname{proj}_{\vec a}(\vec b)=\frac{\vec a\cdot\vec b}{|\vec a|^2}\vec a" /><Formula math="\vec b=\operatorname{proj}_{\vec a}(\vec b)+\vec b_{\perp}" /><Formula math="\vec b_{\perp}=\vec b-\operatorname{proj}_{\vec a}(\vec b),\quad \vec a\cdot\vec b_{\perp}=0" /></div></article>
            <div className="grid content-start gap-3">
              <article className="rounded-3xl border border-emerald-200/20 bg-emerald-300/[.07] p-5"><p className="text-xl font-black text-emerald-200"><InlineMath math="0^\circ\leq\theta<90^\circ" /></p><h3 className="mt-1 text-base font-extrabold text-white">Lancip: bayangan searah</h3><p className="mt-2 text-sm text-slate-100">Komponen skalar positif dan proyeksi searah <InlineMath math="\vec a" />.</p></article>
              <article className="rounded-3xl border border-sky-200/20 bg-sky-300/[.07] p-5"><p className="text-xl font-black text-sky-200"><InlineMath math="\theta=90^\circ" /></p><h3 className="mt-1 text-base font-extrabold text-white">Siku-siku: tak ada bayangan</h3><p className="mt-2 text-sm text-slate-100">Komponen skalar nol dan proyeksi adalah vektor nol.</p></article>
              <article className="rounded-3xl border border-rose-200/20 bg-rose-300/[.07] p-5"><p className="text-xl font-black text-rose-200"><InlineMath math="90^\circ<\theta\leq180^\circ" /></p><h3 className="mt-1 text-base font-extrabold text-white">Tumpul: bayangan berbalik</h3><p className="mt-2 text-sm text-slate-100">Komponen skalar negatif dan proyeksi berlawanan arah dengan <InlineMath math="\vec a" />.</p></article>
            </div>
          </div>
          <blockquote className="mt-4 rounded-2xl border-l-4 border-amber-300 bg-amber-200/[.08] px-5 py-4 text-sm text-amber-50"><strong>Jangan lupakan syaratnya:</strong> proyeksi pada vektor nol tidak terdefinisi karena penyebutnya memuat <InlineMath math="|\vec a|" /> atau <InlineMath math="|\vec a|^2" />.</blockquote>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5"><p className="mb-2 text-[10px] font-black uppercase text-violet-200">Tiga benda, tiga nama</p><p className="text-sm leading-relaxed text-slate-100"><strong className="text-violet-200">Skalar</strong> memberi jarak bertanda. <strong className="text-cyan-200">Vektor proyeksi</strong> adalah bagian b yang sejajar a. <strong className="text-rose-200">b tegak lurus</strong> adalah sisanya.</p></div>
            <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5"><p className="mb-2 text-[10px] font-black uppercase text-rose-200">Mengapa sisanya tegak lurus?</p><p className="text-sm leading-relaxed text-slate-100">Kurangi bayangan dari b. Karena <InlineMath math="\vec a\cdot\vec b_{\perp}=0" />, sudut antara sisa dan a selalu siku-siku.</p></div>
          </div>
        </section>

        <section id="eksperimen-proyeksi">
          <SectionTitle index="02" kicker="Coba sendiri" title="Geser b, lihat proyeksinya" description="Arah a menjadi garis acuan. Atur komponen b dan amati komponen skalar, proyeksi vektor, serta sisa tegak lurus." />
          <ProjectionLab />
        </section>

        <section id="contoh-proyeksi">
          <SectionTitle index="03" kicker="Tiga tingkat tantangan" title="Dari rumus ke komponen" description="Cari dot product dan panjang a, lalu hitung komponen skalar, proyeksi vektor, serta bagian tegak lurus." />
          <div className="grid gap-3 lg:grid-cols-3">
            <Example level="Mudah" question={<>Diketahui <InlineMath math="\vec a=(3,4,0)" /> dan <InlineMath math="\vec b=(4,0,0)" />. Tentukan proyeksi b pada a.</>} steps={[<>Dot product: <InlineMath math="3(4)+4(0)+0(0)=12" />.</>, <>Panjang a: <InlineMath math="|\vec a|=5" />.</>, <>Komponen skalar: <InlineMath math="12/5" />.</>, <>Proyeksi vektor: <InlineMath math="(12/25)(3,4,0)" />.</>]} conclusion={<>Proyeksi vektor adalah <InlineMath math="(36/25,48/25,0)" />.</>} />
            <Example level="Sedang" question={<>Untuk <InlineMath math="\vec a=(1,2,2)" /> dan <InlineMath math="\vec b=(4,1,2)" />, cari proyeksi dan sisa tegak lurus.</>} steps={[<>Dot product: <InlineMath math="4+2+4=10" />.</>, <>Panjang a: <InlineMath math="|\vec a|=3" />.</>, <>Proyeksi: <InlineMath math="(10/9)(1,2,2)" />.</>, <>Sisa: <InlineMath math="\vec b-\operatorname{proj}_{\vec a}(\vec b)" />.</>]} conclusion={<>Proyeksi <InlineMath math="(10/9,20/9,20/9)" /> dan sisa <InlineMath math="(26/9,-11/9,-2/9)" />.</>} />
            <Example level="Sulit" question={<>Diberikan <InlineMath math="\vec a=(2,-1,3)" /> dan <InlineMath math="\vec b=(-1,3,2)" />. Buktikan sisanya tegak lurus a.</>} steps={[<>Dot product: <InlineMath math="-2-3+6=1" />.</>, <>Panjang a kuadrat: <InlineMath math="4+1+9=14" />.</>, <>Proyeksi: <InlineMath math="(1/14)(2,-1,3)" />.</>, <>Sisa: <InlineMath math="\vec b-\operatorname{proj}_{\vec a}(\vec b)" />.</>, <>Uji dot product sisa dengan a.</>]} conclusion={<>Sisa adalah <InlineMath math="(-8/7,43/14,25/14)" /> dan dot product-nya dengan a sama dengan nol.</>} />
          </div>
        </section>

        <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
          <div className="mb-4 flex items-center gap-2 text-amber-200"><Sparkles className="h-4 w-4" /><p className="text-xs font-black uppercase tracking-[.2em]">Bawa pulang</p></div>
          <h2 className="text-2xl font-extrabold text-white">Skalar bertanda. Vektor punya arah.</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-violet-200/15 bg-[#0b1424]/75 p-4"><strong className="text-xl text-violet-200"><InlineMath math="\operatorname{comp}_{\vec a}(\vec b)" /></strong><p className="mt-1 text-sm text-slate-100">ukuran bayangan dengan tanda</p></div>
            <div className="rounded-2xl border border-cyan-200/15 bg-[#0b1424]/75 p-4"><strong className="text-xl text-cyan-200"><InlineMath math="\operatorname{proj}_{\vec a}(\vec b)" /></strong><p className="mt-1 text-sm text-slate-100">bagian b yang sejajar a</p></div>
            <div className="rounded-2xl border border-rose-200/15 bg-[#0b1424]/75 p-4"><strong className="text-xl text-rose-200"><InlineMath math="\vec b_{\perp}" /></strong><p className="mt-1 text-sm text-slate-100">sisa b yang tegak lurus a</p></div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-200">Selalu berlaku <InlineMath math="\vec b=\operatorname{proj}_{\vec a}(\vec b)+\vec b_{\perp}" />.</p>
        </section>
      </div>
    </main>
  </div>
);

export default SmaProyeksiVektorR3Page;
