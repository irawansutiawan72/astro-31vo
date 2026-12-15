import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, Compass, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Vector3 = [number, number, number];
type Operation = "scalar" | "dot" | "cross";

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
    <div><p className="mb-1 text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/65">{kicker}</p><h2 className="text-2xl font-extrabold text-white sm:text-3xl">{title}</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">{description}</p></div>
  </div>
);

const Tip = ({ children }: { children: ReactNode }) => (
  <blockquote className="rounded-2xl border-l-4 border-amber-300 bg-amber-200/[.07] px-4 py-3 text-sm leading-relaxed text-amber-50/90">
    <span className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200"><Lightbulb className="h-3.5 w-3.5" />Catatan penting</span>{children}
  </blockquote>
);

const Example = ({ level, question, steps, conclusion }: { level: string; question: ReactNode; steps: ReactNode[]; conclusion: ReactNode }) => (
  <article className="overflow-hidden rounded-3xl border border-white/10 bg-[#101b2d]/90">
    <div className="border-b border-white/10 px-5 py-3"><h3 className="text-lg font-extrabold text-white">Contoh {level}</h3></div>
    <div className="p-4">
      <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.08] p-4"><p className="mb-2 text-[10px] font-black uppercase text-amber-200">Soal</p><div className="text-sm leading-relaxed text-amber-50/95">{question}</div></div>
      <div className="mt-3 rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] p-4"><p className="mb-3 text-[10px] font-black uppercase text-cyan-200">Pembahasan</p><ol className="space-y-3">{steps.map((step, index) => <li key={index} className="grid grid-cols-[1.5rem_1fr] gap-2 text-sm text-slate-200"><span className="grid h-6 w-6 place-items-center rounded-lg bg-cyan-200/10 text-xs font-black text-cyan-100">{index + 1}</span><div>{step}</div></li>)}</ol><p className="mt-3 border-t border-cyan-100/10 pt-3 text-sm font-semibold text-white">{conclusion}</p></div>
    </div>
  </article>
);

const RangeControl = ({ label, value, onChange, accent = "cyan" }: { label: string; value: number; onChange: (n: number) => void; accent?: "cyan" | "amber" | "violet" }) => (
  <label className="block rounded-2xl border border-white/10 bg-white/[.035] p-3">
    <span className="flex justify-between text-xs font-bold text-slate-200"><span>{label}</span><output className={accent === "amber" ? "text-amber-100" : accent === "violet" ? "text-violet-100" : "text-cyan-100"}>{value}</output></span>
    <input type="range" min="-3" max="3" step="1" value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label={label} className={`mt-3 h-2 w-full cursor-pointer ${accent === "amber" ? "accent-amber-300" : accent === "violet" ? "accent-violet-300" : "accent-cyan-300"}`} />
    <span className="mt-1 flex justify-between text-[10px] text-slate-500"><span>−3</span><span>3</span></span>
  </label>
);

const project = (v: Vector3) => ({ x: 210 + v[0] * 24 - v[1] * 15, y: 222 - v[2] * 26 - v[1] * 8 });

const VectorDiagram = ({ a, b, operation }: { a: Vector3; b?: Vector3; operation: Operation }) => {
  const result = operation === "scalar" ? a : operation === "dot" ? a : b ? [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]] : a;
  const aEnd = project(a);
  const bEnd = b ? project(b) : null;
  const rEnd = project(result as Vector3);
  return (
    <svg viewBox="0 0 420 290" role="img" aria-label={`Diagram perkalian vektor R3, hasil (${result.join(", ")})`} className="block h-auto w-full">
      <defs>
        <pattern id="r3-product-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#94a3b8" strokeOpacity=".12" /></pattern>
        <marker id="r3-product-a" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" fill="#67e8f9" /></marker>
        <marker id="r3-product-b" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" fill="#fbbf24" /></marker>
        <marker id="r3-product-r" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#c4b5fd" /></marker>
      </defs>
      <rect x="10" y="10" width="400" height="270" rx="18" fill="url(#r3-product-grid)" />
      <line x1="30" y1="222" x2="398" y2="222" stroke="#94a3b8" strokeOpacity=".45" /><line x1="210" y1="30" x2="210" y2="270" stroke="#94a3b8" strokeOpacity=".45" /><line x1="210" y1="222" x2="74" y2="276" stroke="#94a3b8" strokeOpacity=".45" />
      <line x1="210" y1="222" x2={aEnd.x} y2={aEnd.y} stroke="#67e8f9" strokeWidth="4" markerEnd="url(#r3-product-a)" />
      {bEnd && <line x1="210" y1="222" x2={bEnd.x} y2={bEnd.y} stroke="#fbbf24" strokeWidth="4" markerEnd="url(#r3-product-b)" />}
      {operation !== "dot" && <line x1="210" y1="222" x2={rEnd.x} y2={rEnd.y} stroke="#c4b5fd" strokeWidth="5" strokeDasharray={operation === "scalar" ? "0" : "7 4"} markerEnd="url(#r3-product-r)" />}
      <circle cx="210" cy="222" r="5" fill="#fff" />
      <text x="390" y="216" fill="#94a3b8" fontSize="11">x</text><text x="215" y="38" fill="#94a3b8" fontSize="11">z</text><text x="65" y="287" fill="#94a3b8" fontSize="11">y</text>
    </svg>
  );
};

const ScalarLab = () => {
  const [v, setV] = useState<Vector3>([2, 1, 3]);
  const [k, setK] = useState(2);
  const result: Vector3 = [v[0] * k, v[1] * k, v[2] * k];
  const magnitude = Math.hypot(...result);
  const reset = () => { setV([2, 1, 3]); setK(2); };
  return (
    <div className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(27,28,57,.96),rgba(10,20,37,.97))]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><p className="text-[10px] font-black uppercase text-violet-100/70">Meja eksperimen</p><h3 className="text-lg font-extrabold text-white">Tarik, balik, atau nolkan</h3></div><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-slate-200"><RotateCcw className="h-3.5 w-3.5" />Atur ulang</button></div>
      <div className="grid desktop:grid-cols-[1fr_290px] phone-land:grid-cols-2">
        <div className="p-3"><div className="rounded-2xl border border-white/10 bg-[#081426]/90 p-2"><VectorDiagram a={result} operation="scalar" /></div></div>
        <aside className="border-t border-white/10 p-4 lg:border-l lg:border-t-0">
          <div className="grid grid-cols-2 gap-2"><RangeControl label="vₓ" value={v[0]} onChange={(n) => setV([n, v[1], v[2]])} /><RangeControl label="vᵧ" value={v[1]} onChange={(n) => setV([v[0], n, v[2]])} /><RangeControl label="v_z" value={v[2]} onChange={(n) => setV([v[0], v[1], n])} /><RangeControl label="Skalar k" value={k} onChange={setK} accent="amber" /></div>
          <div className="mt-3 rounded-2xl border border-violet-200/20 bg-violet-300/[.07] p-4"><p className="text-[10px] font-black uppercase text-violet-100/70">Hasil langsung</p><Formula math={`k\\vec v=(${result.join(",")})`} /><p className="mt-3 text-xs text-slate-200">Panjang: <strong>{magnitude.toFixed(2)}</strong></p><p role="status" className="mt-2 text-xs font-bold text-amber-100">{k > 0 ? "Arah tetap." : k < 0 ? "Arah berlawanan." : "Menjadi vektor nol."}</p></div>
        </aside>
      </div>
    </div>
  );
};

const DotLab = () => {
  const [a, setA] = useState<Vector3>([2, 1, 3]);
  const [b, setB] = useState<Vector3>([1, 3, -2]);
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const magnitudeA = Math.hypot(...a);
  const magnitudeB = Math.hypot(...b);
  const cosine = magnitudeA && magnitudeB ? dot / (magnitudeA * magnitudeB) : 0;
  const angle = Math.acos(Math.max(-1, Math.min(1, cosine))) * 180 / Math.PI;
  const reset = () => { setA([2, 1, 3]); setB([1, 3, -2]); };
  const setComponent = (target: "a" | "b", index: number, value: number) => {
    const vector = target === "a" ? [...a] as Vector3 : [...b] as Vector3;
    vector[index] = value;
    (target === "a" ? setA : setB)(vector);
  };
  return (
    <div className="overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(11,48,61,.8),rgba(10,20,37,.98))]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><p className="text-[10px] font-black uppercase text-cyan-100/70">Meja eksperimen</p><h3 className="text-lg font-extrabold text-white">Baca sudut lewat komponen</h3></div><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-slate-200"><RotateCcw className="h-3.5 w-3.5" />Atur ulang</button></div>
      <div className="grid desktop:grid-cols-[1fr_290px] phone-land:grid-cols-2">
        <div className="p-3"><div className="rounded-2xl border border-white/10 bg-[#081426]/90 p-2"><VectorDiagram a={a} b={b} operation="dot" /></div></div>
        <aside className="border-t border-white/10 p-4 lg:border-l lg:border-t-0">
          <p className="mb-2 text-[10px] font-black uppercase text-slate-400">Komponen vektor a</p><div className="grid grid-cols-3 gap-2">{a.map((v, i) => <RangeControl key={`a${i}`} label={`a${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("a", i, n)} />)}</div>
          <p className="mb-2 mt-3 text-[10px] font-black uppercase text-slate-400">Komponen vektor b</p><div className="grid grid-cols-3 gap-2">{b.map((v, i) => <RangeControl key={`b${i}`} label={`b${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("b", i, n)} accent="amber" />)}</div>
          <div className="mt-3 rounded-2xl border border-cyan-200/20 bg-cyan-300/[.07] p-4"><Formula math={`\\vec a\\cdot\\vec b=${dot}`} /><p className="mt-3 text-xs text-slate-200">Sudut: <strong>{angle.toFixed(1)}°</strong></p><p role="status" className="mt-2 text-xs font-bold text-cyan-100">{dot > 0 ? "Lancip: hasil positif." : dot < 0 ? "Tumpul: hasil negatif." : "Siku-siku: hasil nol."}</p></div>
        </aside>
      </div>
    </div>
  );
};

const CrossLab = () => {
  const [a, setA] = useState<Vector3>([2, 1, 3]);
  const [b, setB] = useState<Vector3>([1, 3, -2]);
  const cross: Vector3 = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const magnitude = Math.hypot(...cross);
  const reset = () => { setA([2, 1, 3]); setB([1, 3, -2]); };
  const setComponent = (target: "a" | "b", index: number, value: number) => {
    const vector = target === "a" ? [...a] as Vector3 : [...b] as Vector3;
    vector[index] = value;
    (target === "a" ? setA : setB)(vector);
  };
  return (
    <div className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(27,28,57,.96),rgba(10,20,37,.97))]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><p className="text-[10px] font-black uppercase text-violet-100/70">Meja eksperimen</p><h3 className="text-lg font-extrabold text-white">Temukan arah tegak lurus</h3></div><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-slate-200"><RotateCcw className="h-3.5 w-3.5" />Atur ulang</button></div>
      <div className="grid desktop:grid-cols-[1fr_290px] phone-land:grid-cols-2">
        <div className="p-3"><div className="rounded-2xl border border-white/10 bg-[#081426]/90 p-2"><VectorDiagram a={a} b={b} operation="cross" /></div></div>
        <aside className="border-t border-white/10 p-4 lg:border-l lg:border-t-0">
          <p className="mb-2 text-[10px] font-black uppercase text-slate-400">Komponen vektor a</p><div className="grid grid-cols-3 gap-2">{a.map((v, i) => <RangeControl key={`ca${i}`} label={`a${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("a", i, n)} />)}</div>
          <p className="mb-2 mt-3 text-[10px] font-black uppercase text-slate-400">Komponen vektor b</p><div className="grid grid-cols-3 gap-2">{b.map((v, i) => <RangeControl key={`cb${i}`} label={`b${i === 0 ? "ₓ" : i === 1 ? "ᵧ" : "_z"}`} value={v} onChange={(n) => setComponent("b", i, n)} accent="amber" />)}</div>
          <div className="mt-3 rounded-2xl border border-violet-200/20 bg-violet-300/[.07] p-4"><Formula math={`\\vec a\\times\\vec b=(${cross.join(",")})`} /><p className="mt-3 text-xs text-slate-200">Besar: <strong>{magnitude.toFixed(2)}</strong></p><p role="status" className="mt-2 text-xs font-bold text-violet-100">{magnitude === 0 ? "Vektor sejajar: hasil silang nol." : "Hasil tegak lurus pada kedua vektor."}</p></div>
        </aside>
      </div>
    </div>
  );
};

const navItems = [["Skalar", "perkalian-skalar"], ["Dot", "dot-product"], ["Cross", "cross-product"]];

const SmaPerkalianVektorR3Page = () => {
  const outline = useMemo(() => navItems, []);
  return (
    <div className="animation-submaterial-route sma-vektor-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/geometri-analitik-vektor-dimensi-tiga" />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.96),rgba(16,22,43,.94)_58%,rgba(54,37,71,.85))] px-5 py-8 sm:px-9 sm:py-10">
          <p className="mb-2 text-xs font-black uppercase tracking-[.24em] text-amber-200">Perkalian vektor pada R3</p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">Tiga operasi,<br /><span className="text-cyan-200">tiga komponen</span></h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">Kali skalar mengubah panjang, dot product membaca sudut, dan cross product menghasilkan vektor tegak lurus dalam ruang tiga dimensi.</p>
          <div className="mt-6 flex items-center gap-2 text-sm text-amber-100"><Sparkles className="h-4 w-4" />Geser komponen x, y, dan z. Matematika ikut bergerak.</div>
        </header>

        <div className="mb-8 rounded-2xl border border-white/10 bg-[#0d1728]/90 p-4 sm:flex sm:items-center sm:justify-between">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.2em] text-slate-400 sm:mb-0"><Compass className="h-4 w-4 text-cyan-200" />Peta belajar</p>
          <nav className="flex flex-wrap gap-2">{outline.map(([label, target], index) => <a key={target} href={`#${target}`} className="rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-slate-200">{String(index + 1).padStart(2, "0")} · {label}</a>)}</nav>
        </div>

        <div className="space-y-14">
          <section id="perkalian-skalar">
            <SectionTitle index="01" kicker="Panjang dan arah" title="Perkalian vektor dengan skalar" description="Kalikan setiap komponen dengan angka yang sama. Tanda skalar menentukan arah." />
            <div className="mb-4 grid gap-4 md:grid-cols-[.82fr_1.18fr]">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.055] p-5"><p className="mb-2 text-[10px] font-black uppercase text-cyan-100">Ringkasan Intisari</p><p className="text-sm leading-relaxed text-slate-300">Panjang ikut dikalikan nilai mutlak skalar; tanda negatif membalik arah.</p><div className="mt-4 space-y-2"><Formula math="k\\vec v=(kv_x,kv_y,kv_z)" /><Formula math="|k\\vec v|=|k|\\,|\\vec v|" /></div><div className="mt-4"><Tip><InlineMath math="k>0" /> arah tetap; <InlineMath math="k<0" /> berlawanan; <InlineMath math="k=0" /> menghasilkan vektor nol.</Tip></div></article>
              <ScalarLab />
            </div>
            <div className="grid gap-3 lg:grid-cols-3">
              <Example level="Mudah" question={<>Hitung <InlineMath math="3(2,-1,4)" />.</>} steps={[<>Kalikan setiap komponen dengan 3.</>, <>Diperoleh <InlineMath math="(6,-3,12)" />.</>]} conclusion={<>Hasilnya <InlineMath math="(6,-3,12)" />.</>} />
              <Example level="Sedang" question={<>Hitung <InlineMath math="-2(1,-2,2)" /> dan jelaskan arah.</>} steps={[<>Kalikan setiap komponen dengan -2.</>, <>Diperoleh <InlineMath math="(-2,4,-4)" />.</>, <>Skalar negatif membalik arah.</>]} conclusion={<>Hasilnya <InlineMath math="(-2,4,-4)" /> dan arahnya berlawanan.</>} />
              <Example level="Sulit" question={<>Jika <InlineMath math="|\vec v|=3" /> dan <InlineMath math="|\vec w|=9" /> dengan arah berlawanan, tentukan k.</>} steps={[<>Gunakan <InlineMath math="|\vec w|=|k||\vec v|" />.</>, <>Diperoleh <InlineMath math="|k|=3" />.</>, <>Karena berlawanan, <InlineMath math="k=-3" />.</>]} conclusion={<>Skalar yang memenuhi adalah <InlineMath math="k=-3" />.</>} />
            </div>
          </section>

          <section id="dot-product">
            <SectionTitle index="02" kicker="Sudut dan proyeksi" title="Dot product: hasilnya skalar" description="Perkalian titik mengubah dua vektor R3 menjadi satu bilangan yang membaca kesearahan." />
            <div className="mb-4 grid gap-4 md:grid-cols-[.82fr_1.18fr]">
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.045] p-5"><p className="mb-2 text-[10px] font-black uppercase text-amber-100">Ringkasan Intisari</p><p className="text-sm leading-relaxed text-slate-300">Kalikan komponen sejenis lalu jumlahkan.</p><div className="mt-4 space-y-2"><Formula math="\vec a\cdot\vec b=a_xb_x+a_yb_y+a_zb_z" /><Formula math="\vec a\cdot\vec b=|\vec a||\vec b|\cos\theta" /></div><div className="mt-4"><Tip>Positif untuk sudut lancip, nol untuk tegak lurus, dan negatif untuk sudut tumpul.</Tip></div></article>
              <DotLab />
            </div>
            <div className="grid gap-3 lg:grid-cols-3">
              <Example level="Mudah" question={<>Hitung <InlineMath math="(2,-1,3)\cdot(1,4,2)" />.</>} steps={[<>Kalikan komponen sejenis: <InlineMath math="2(1)+(-1)(4)+3(2)" />.</>, <>Jumlahkan: <InlineMath math="2-4+6=4" />.</>]} conclusion={<>Dot product-nya adalah 4.</>} />
              <Example level="Sedang" question={<>Jika <InlineMath math="|\vec a|=4" />, <InlineMath math="|\vec b|=3" />, dan <InlineMath math="\theta=120^\circ" />, tentukan dot product.</>} steps={[<>Gunakan <InlineMath math="|\vec a||\vec b|\cos\theta" />.</>, <>Substitusi: <InlineMath math="12\cos120^\circ=-6" />.</>]} conclusion={<>Hasilnya <InlineMath math="-6" />.</>} />
              <Example level="Sulit" question={<>Tentikan sudut <InlineMath math="\vec a=(1,2,2)" /> dan <InlineMath math="\vec b=(2,1,2)" />.</>} steps={[<>Dot product: <InlineMath math="2+2+4=8" />.</>, <>Panjang keduanya 3.</>, <>Gunakan <InlineMath math="\cos\theta=8/9" />.</>]} conclusion={<>Sudutnya sekitar <InlineMath math="27.3^\circ" />.</>} />
            </div>
          </section>

          <section id="cross-product">
            <SectionTitle index="03" kicker="Arah tegak lurus" title="Cross product: hasilnya vektor baru" description="Perkalian silang khas R3 menghasilkan vektor tegak lurus pada kedua masukan." />
            <div className="mb-4 grid gap-4 md:grid-cols-[.82fr_1.18fr]">
              <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.05] p-5"><p className="mb-2 text-[10px] font-black uppercase text-violet-100">Ringkasan Intisari</p><p className="text-sm leading-relaxed text-slate-300">Urutan penting: menukar masukan membalik arah hasil.</p><div className="mt-4 space-y-2"><Formula math="\vec a\times\vec b=(a_yb_z-a_zb_y,\ a_zb_x-a_xb_z,\ a_xb_y-a_yb_x)" /><Formula math="|\vec a\times\vec b|=|\vec a||\vec b|\sin\theta" /></div><div className="mt-4"><Tip>Vektor sejajar atau berlawanan menghasilkan vektor nol. Aturan tangan kanan menentukan orientasi.</Tip></div></article>
              <CrossLab />
            </div>
            <div className="grid gap-3 lg:grid-cols-3">
              <Example level="Mudah" question={<>Tentukan <InlineMath math="\mathbf i\times\mathbf j" />.</>} steps={[<>Gunakan <InlineMath math="\mathbf i=(1,0,0)" /> dan <InlineMath math="\mathbf j=(0,1,0)" />.</>, <>Urutan tangan kanan dari x ke y menunjuk z positif.</>]} conclusion={<>Hasilnya <InlineMath math="\mathbf k=(0,0,1)" />.</>} />
              <Example level="Sedang" question={<>Hitung <InlineMath math="(1,2,0)\times(3,1,0)" />.</>} steps={[<>Komponen x dan y bernilai nol.</>, <>Komponen z: <InlineMath math="1(1)-2(3)=-5" />.</>]} conclusion={<>Hasilnya <InlineMath math="(0,0,-5)" />.</>} />
              <Example level="Sulit" question={<>Tentukan <InlineMath math="(2,-1,3)\times(1,4,2)" />.</>} steps={[<>Komponen x: <InlineMath math="-1(2)-3(4)=-14" />.</>, <>Komponen y: <InlineMath math="3(1)-2(2)=-1" />.</>, <>Komponen z: <InlineMath math="2(4)-(-1)(1)=9" />.</>]} conclusion={<>Hasilnya <InlineMath math="(-14,-1,9)" />.</>} />
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.18),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200"><Sparkles className="h-4 w-4" /><p className="text-xs font-black uppercase tracking-[.2em]">Bekal yang dibawa</p></div>
            <h2 className="text-2xl font-extrabold text-white">Tiga operasi, tiga jenis petunjuk</h2>
            <ol className="mt-5 grid gap-3 lg:grid-cols-3"><li className="rounded-2xl border border-cyan-200/10 bg-[#0b1424]/70 p-4"><strong className="text-cyan-200">01</strong><p className="mt-2 text-sm text-slate-300">Skalar mengubah besar; tanda negatif membalik arah.</p></li><li className="rounded-2xl border border-amber-200/10 bg-[#0b1424]/70 p-4"><strong className="text-amber-200">02</strong><p className="mt-2 text-sm text-slate-300">Dot product menghasilkan skalar yang membaca kesearahan.</p></li><li className="rounded-2xl border border-violet-200/10 bg-[#0b1424]/70 p-4"><strong className="text-violet-200">03</strong><p className="mt-2 text-sm text-slate-300">Cross product menghasilkan vektor tegak lurus pada kedua masukan.</p></li></ol>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaPerkalianVektorR3Page;
