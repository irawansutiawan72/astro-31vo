import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, Compass, Lightbulb, RotateCcw, Sparkles, Waypoints } from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Operation = "add" | "subtract";
type DiagramMethod = "triangle" | "parallelogram";

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={math} />;

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-100 sm:px-6">
    {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100/45">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const SectionTitle = ({ index, kicker, title, description }: { index: string; kicker: string; title: string; description: string }) => (
  <div className="mb-6 flex gap-4" data-testid={`section-heading-${index}`}>
    <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] font-display text-xs font-black text-cyan-100">{index}</span>
    <div>
      <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/65">{kicker}</p>
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  </div>
);

type Vector3 = [number, number, number];

const DynamicVectorDiagram = ({ a, b, operation, method }: {
  a: Vector3; b: Vector3; operation: Operation; method: DiagramMethod;
}) => {
  const sign = operation === "add" ? 1 : -1;
  const second: Vector3 = [b[0] * sign, b[1] * sign, b[2] * sign];
  const result: Vector3 = [a[0] + second[0], a[1] + second[1], a[2] + second[2]];
  const ox = 260;
  const oy = 244;
  const project = (x: number, y: number, z: number) => `${ox + x * 25 - y * 16},${oy - z * 24 - y * 9}`;
  const aEnd = project(...a);
  const bEnd = project(...second);
  const resultEnd = project(...result);
  const aPoint = aEnd.split(",");
  const bPoint = bEnd.split(",");
  const resultPoint = resultEnd.split(",");

  return (
    <svg viewBox="0 0 520 310" role="img"
      aria-label={`Diagram ${operation === "add" ? "penjumlahan" : "pengurangan"} vektor R3 dengan resultan (${result.join(", ")})`}
      className="block h-auto w-full">
      <defs>
        <pattern id="r3-lab-grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="#8292ac" strokeOpacity=".14" /></pattern>
        <marker id="r3-arrow-a" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" fill="#67e8f9" /></marker>
        <marker id="r3-arrow-b" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" fill="#fbbf24" /></marker>
        <marker id="r3-arrow-r" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#c4b5fd" /></marker>
      </defs>
      <rect x="16" y="14" width="488" height="280" rx="18" fill="url(#r3-lab-grid)" />
      <line x1="34" y1={oy} x2="486" y2={oy} stroke="#a5b4c8" strokeOpacity=".45" />
      <line x1={ox} y1="34" x2={ox} y2="278" stroke="#a5b4c8" strokeOpacity=".45" />
      <line x1={ox} y1={oy} x2="92" y2="280" stroke="#a5b4c8" strokeOpacity=".45" />
      <text x="478" y={oy - 8} fill="#94a3b8" fontSize="12">x</text>
      <text x={ox + 8} y="43" fill="#94a3b8" fontSize="12">z</text>
      <text x="83" y="292" fill="#94a3b8" fontSize="12">y</text>
      {method === "parallelogram" ? (
        <>
          <line x1={aPoint[0]} y1={aPoint[1]} x2={resultPoint[0]} y2={resultPoint[1]} stroke="#fbbf24" strokeOpacity=".42" strokeDasharray="5 5" />
          <line x1={bPoint[0]} y1={bPoint[1]} x2={resultPoint[0]} y2={resultPoint[1]} stroke="#67e8f9" strokeOpacity=".42" strokeDasharray="5 5" />
          <line x1={ox} y1={oy} x2={aPoint[0]} y2={aPoint[1]} stroke="#67e8f9" strokeWidth="4" markerEnd="url(#r3-arrow-a)" />
          <line x1={ox} y1={oy} x2={bPoint[0]} y2={bPoint[1]} stroke="#fbbf24" strokeWidth="4" markerEnd="url(#r3-arrow-b)" />
        </>
      ) : (
        <>
          <line x1={ox} y1={oy} x2={aPoint[0]} y2={aPoint[1]} stroke="#67e8f9" strokeWidth="4" markerEnd="url(#r3-arrow-a)" />
          <line x1={aPoint[0]} y1={aPoint[1]} x2={resultPoint[0]} y2={resultPoint[1]} stroke="#fbbf24" strokeWidth="4" markerEnd="url(#r3-arrow-b)" />
        </>
      )}
      <line x1={ox} y1={oy} x2={resultPoint[0]} y2={resultPoint[1]} stroke="#c4b5fd" strokeWidth="5" markerEnd="url(#r3-arrow-r)" />
      <circle cx={ox} cy={oy} r="5" fill="#fff" />
      <text x={Number(aPoint[0]) + 8} y={Number(aPoint[1]) - 8} fill="#a5f3fc" fontSize="15" fontWeight="700">a</text>
      <text x={Number(bPoint[0]) + 8} y={Number(bPoint[1]) - 8} fill="#fde68a" fontSize="15" fontWeight="700">{operation === "add" ? "b" : "−b"}</text>
      <text x={Number(resultPoint[0]) + 8} y={Number(resultPoint[1]) - 8} fill="#ddd6fe" fontSize="15" fontWeight="700">R</text>
    </svg>
  );
};

const SmaOperasiVektorR3Page = () => {
  const [operation, setOperation] = useState<Operation>("add");
  const [method, setMethod] = useState<DiagramMethod>("triangle");
  const [a, setA] = useState<Vector3>([2, 1, 3]);
  const [b, setB] = useState<Vector3>([1, 2, -1]);

  const result = useMemo<Vector3>(() => {
    const sign = operation === "add" ? 1 : -1;
    return [a[0] + sign * b[0], a[1] + sign * b[1], a[2] + sign * b[2]];
  }, [a, b, operation]);
  const magnitude = Math.hypot(...result);

  const resetLab = () => {
    setOperation("add");
    setMethod("triangle");
    setA([2, 1, 3]);
    setB([1, 2, -1]);
  };

  const vectorInput = (label: string, value: number, update: (n: number) => void, testId: string, color: string) => (
    <label className="block rounded-2xl border border-white/10 bg-white/[.035] p-3" key={testId}>
      <span className={`flex items-center justify-between font-body text-xs font-bold ${color}`}>
        <span>{label}</span><output className="font-display text-sm tabular-nums" data-testid={`${testId}-value`}>{value}</output>
      </span>
      <input type="range" min="-3" max="3" step="1" value={value} onChange={(event) => update(Number(event.target.value))}
        aria-label={label} data-testid={testId}
        className="mt-3 h-2 w-full cursor-pointer accent-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200" />
      <span className="mt-1 flex justify-between font-body text-[10px] text-slate-500"><span>−3</span><span>0</span><span>3</span></span>
    </label>
  );

  return (
    <div className="animation-submaterial-route sma-vektor-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/geometri-analitik-vektor-dimensi-tiga" />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="relative mb-12 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.96),rgba(16,22,43,.94)_58%,rgba(54,37,71,.85))] px-5 py-7 shadow-2xl sm:px-9 sm:py-10" data-testid="lesson-hero">
          <p className="mb-2 font-body text-xs font-bold uppercase tracking-[.24em] text-amber-200">Jumlah &amp; selisih vektor · vektor satuan pada R3</p>
          <h1 className="max-w-4xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">Gerakkan panah di ruang,<br /><span className="text-cyan-200">temukan resultannya</span></h1>
          <p className="mt-5 max-w-3xl font-body text-base leading-relaxed text-slate-300 sm:text-lg">Gunakan komponen x, y, dan z untuk menjumlahkan, mengurangkan, dan menormalkan vektor dalam ruang tiga dimensi.</p>
          <div className="mt-6 flex items-center gap-2 text-sm text-amber-100"><Sparkles className="h-4 w-4" /><span>Tujuan: mengubah operasi vektor R3 menjadi gerak yang terlihat.</span></div>
        </header>

        <div className="grid gap-8 desktop:grid-cols-[minmax(0,1fr)_250px] phone-land:grid-cols-2">
          <div className="min-w-0 space-y-12">
            <section id="cara-grafis">
              <SectionTitle index="01" kicker="Bangun dari gambar" title="Dua panah R3, satu resultan" description="Jumlah vektor adalah perpindahan total. Pada R3, panah tetap membawa tiga komponen: x, y, dan z." />
              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                  <div className="mb-4 flex items-center gap-3"><ArrowRight className="h-5 w-5 text-cyan-200" /><h3 className="text-xl font-extrabold text-cyan-100">Metode segitiga</h3></div>
                  <p className="text-sm leading-relaxed text-slate-300">Pindahkan pangkal <InlineMath math="\vec b" /> ke ujung <InlineMath math="\vec a" />. Resultan menghubungkan titik awal ke ujung terakhir.</p>
                  <div className="mt-4"><Formula math="\vec a+\vec b=(a_x+b_x,a_y+b_y,a_z+b_z)" /></div>
                </article>
                <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
                  <div className="mb-4 flex items-center gap-3"><Waypoints className="h-5 w-5 text-amber-200" /><h3 className="text-xl font-extrabold text-amber-100">Metode jajargenjang</h3></div>
                  <p className="text-sm leading-relaxed text-slate-300">Letakkan pangkal kedua vektor di titik yang sama. Diagonal dari pangkal bersama adalah resultannya.</p>
                  <div className="mt-4"><Formula math="\vec R=\vec a+\vec b" label="Diagonal resultan" /></div>
                </article>
              </div>
            </section>

            <section id="laboratorium-vektor">
              <SectionTitle index="02" kicker="Laboratorium vektor" title="Coba gerakkan sendiri" description="Ubah enam komponen dan pilih operasi. Diagram menggunakan proyeksi ruang tiga dimensi." />
              <div className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(27,28,57,.96),rgba(10,20,37,.97))]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
                  <div className="flex items-center gap-3"><Compass className="h-5 w-5 text-violet-100" /><p className="font-display text-lg font-extrabold text-white">Ubah vektor, amati hasil</p></div>
                  <button type="button" onClick={resetLab} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-slate-200"><RotateCcw className="h-3.5 w-3.5" />Atur ulang</button>
                </div>
                <div className="grid desktop:grid-cols-[1fr_280px] phone-land:grid-cols-2">
                  <div className="p-3 sm:p-5">
                    <div className="mb-3 flex flex-wrap gap-2">
                      <button type="button" onClick={() => setOperation("add")} aria-pressed={operation === "add"} className={`rounded-full border px-4 py-2 text-sm font-bold ${operation === "add" ? "border-cyan-200/50 bg-cyan-300/15 text-cyan-50" : "border-white/10 text-slate-300"}`}>Penjumlahan · a + b</button>
                      <button type="button" onClick={() => setOperation("subtract")} aria-pressed={operation === "subtract"} className={`rounded-full border px-4 py-2 text-sm font-bold ${operation === "subtract" ? "border-amber-200/50 bg-amber-300/15 text-amber-50" : "border-white/10 text-slate-300"}`}>Pengurangan · a − b</button>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#081426]/90 p-2"><DynamicVectorDiagram a={a} b={b} operation={operation} method={method} /></div>
                    <div className="mt-3 flex gap-2">
                      <button type="button" onClick={() => setMethod("triangle")} aria-pressed={method === "triangle"} className={`rounded-lg px-3 py-2 text-xs font-bold ${method === "triangle" ? "bg-cyan-200/15 text-cyan-100" : "text-slate-400"}`}>Susun segitiga</button>
                      <button type="button" onClick={() => setMethod("parallelogram")} aria-pressed={method === "parallelogram"} className={`rounded-lg px-3 py-2 text-xs font-bold ${method === "parallelogram" ? "bg-cyan-200/15 text-cyan-100" : "text-slate-400"}`}>Bentuk jajargenjang</button>
                    </div>
                  </div>
                  <aside className="border-t border-white/10 bg-black/10 p-4 lg:border-l lg:border-t-0">
                    <p className="mb-3 text-[10px] font-black uppercase tracking-[.2em] text-slate-400">Komponen R3</p>
                    <div className="grid grid-cols-2 gap-2">
                      {vectorInput("aₓ", a[0], (n) => setA([n, a[1], a[2]]), "input-ax", "text-cyan-100")}
                      {vectorInput("aᵧ", a[1], (n) => setA([a[0], n, a[2]]), "input-ay", "text-cyan-100")}
                      {vectorInput("a_z", a[2], (n) => setA([a[0], a[1], n]), "input-az", "text-cyan-100")}
                      {vectorInput("bₓ", b[0], (n) => setB([n, b[1], b[2]]), "input-bx", "text-amber-100")}
                      {vectorInput("bᵧ", b[1], (n) => setB([b[0], n, b[2]]), "input-by", "text-amber-100")}
                      {vectorInput("b_z", b[2], (n) => setB([b[0], b[1], n]), "input-bz", "text-amber-100")}
                    </div>
                    <div className="mt-4 rounded-2xl border border-violet-200/20 bg-violet-300/[.07] p-4" role="status" aria-live="polite">
                      <p className="text-[10px] font-black uppercase tracking-[.18em] text-violet-100/70">Resultan saat ini</p>
                      <p className="mt-2 font-display text-lg font-extrabold text-white">{operation === "add" ? "a + b" : "a − b"} = ({result.join(", ")})</p>
                      <p className="mt-2 text-sm text-violet-100/85">Panjang = <strong>{Number.isInteger(magnitude) ? magnitude : magnitude.toFixed(2)}</strong></p>
                    </div>
                  </aside>
                </div>
              </div>
            </section>

            <section id="pengurangan">
              <SectionTitle index="03" kicker="Kurangi dengan membalik" title="Pengurangan R3 adalah penjumlahan lawan" description="Balik arah vektor kedua pada ketiga sumbu, lalu gunakan aturan penjumlahan." />
              <div className="grid gap-5 rounded-3xl border border-amber-200/15 bg-amber-300/[.05] p-5 sm:p-6 md:grid-cols-2">
                <div><Formula math="\vec a-\vec b=\vec a+(-\vec b)" label="Balik arah, bukan panjang" /><p className="mt-4 text-sm leading-relaxed text-slate-300">Vektor <InlineMath math="-\vec b" /> memiliki komponen <InlineMath math="(-b_x,-b_y,-b_z)" /> dan arahnya berlawanan.</p></div>
                <div className="rounded-2xl border border-amber-200/15 bg-amber-200/[.05] p-4"><p className="mb-3 text-xs font-black uppercase text-amber-100">Contoh</p><Formula math="\vec a=(2,-3,5),\ \vec b=(-1,4,-2)" /><div className="mt-3"><Formula math="\vec a-\vec b=(3,-7,7)" /></div></div>
              </div>
            </section>

            <section id="komponen">
              <SectionTitle index="04" kicker="Hitung per sumbu" title="Operasi komponen demi komponen" description="Jumlahkan atau kurangkan koordinat yang sejenis. Jangan mencampur sumbu x, y, dan z." />
              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-3xl border border-cyan-200/15 bg-[#101b2d]/85 p-5"><Formula math="\vec a=(a_x,a_y,a_z),\quad \vec b=(b_x,b_y,b_z)" /><div className="mt-3"><Formula math="\vec a\pm\vec b=(a_x\pm b_x,\ a_y\pm b_y,\ a_z\pm b_z)" /></div></article>
                <article className="rounded-3xl border border-violet-200/15 bg-violet-300/[.06] p-5">
                  <p className="mb-3 text-xs font-black uppercase text-violet-100">Contoh R3</p>
                  <Formula math="\vec a=(2,-3,5),\ \vec b=(-1,4,-2)" />
                  <div className="mt-3"><Formula math="\vec a+\vec b=(1,1,3)" /></div>
                  <div className="mt-3"><Formula math="\vec a-\vec b=(3,-7,7)" /></div>
                </article>
              </div>
            </section>

            <section id="besar-resultan">
              <SectionTitle index="05" kicker="Besar resultan" title="Gunakan komponen atau sudut" description="Jika komponen diketahui, panjang resultan dihitung dari akar jumlah kuadrat ketiga komponen." />
              <div className="grid gap-4 md:grid-cols-2">
                <article className="rounded-3xl border border-cyan-200/15 bg-cyan-200/[.04] p-5"><p className="mb-3 text-xs font-black uppercase text-cyan-100">Besar penjumlahan</p><Formula math="|\vec a+\vec b|=\sqrt{R_x^2+R_y^2+R_z^2}" /><p className="mt-4 text-sm text-slate-300">Hitung dahulu <InlineMath math="R_x,R_y,R_z" />, lalu cari panjangnya.</p></article>
                <article className="rounded-3xl border border-amber-200/15 bg-amber-200/[.04] p-5"><p className="mb-3 text-xs font-black uppercase text-amber-100">Dengan sudut apit</p><Formula math="|\vec a\pm\vec b|=\sqrt{|\vec a|^2+|\vec b|^2\pm2|\vec a||\vec b|\cos\theta}" /><p className="mt-4 text-sm text-slate-300">Tanda plus untuk penjumlahan dan minus untuk pengurangan.</p></article>
              </div>
              <div className="mt-4 flex gap-3 rounded-2xl border border-violet-200/15 bg-violet-300/[.06] p-4 text-sm text-violet-50"><Lightbulb className="h-5 w-5 shrink-0" /><p>Untuk contoh <InlineMath math="\vec a+\vec b=(1,1,3)" />, besar resultannya adalah <InlineMath math="\sqrt{11}" />.</p></div>
            </section>

            <section id="vektor-satuan">
              <SectionTitle index="06" kicker="Arah dengan panjang satu" title="Vektor satuan R3" description="Bagi tiap komponen dengan panjang vektor. Arahnya tetap sama, tetapi panjangnya menjadi satu." />
              <div className="grid gap-5 rounded-3xl border border-violet-200/15 bg-violet-300/[.06] p-5 sm:p-6 md:grid-cols-2">
                <div><Formula math="\hat{\mathbf u}=\frac{\vec a}{|\vec a|},\quad |\vec a|\ne0" /><p className="mt-4 text-sm leading-relaxed text-slate-300">Untuk <InlineMath math="\vec a=(a_x,a_y,a_z)" />, bagi ketiga komponen dengan <InlineMath math="\sqrt{a_x^2+a_y^2+a_z^2}" />.</p></div>
                <div><Formula math="\vec A=(2,-3,6),\quad |\vec A|=7" /><div className="mt-3"><Formula math="\hat{\mathbf A}=(\frac27,-\frac37,\frac67)" /></div><p className="mt-3 text-sm text-slate-300">Panjang vektor satuan adalah satu dan arahnya searah <InlineMath math="\vec A" />.</p></div>
              </div>
            </section>

            <section className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-3"><Check className="h-5 w-5 text-cyan-100" /><h2 className="text-xl font-extrabold text-white">Tiga gerakan inti operasi vektor R3</h2></div>
              <ol className="grid gap-3 sm:grid-cols-3">
                <li className="rounded-2xl border border-white/10 bg-[#0b1424]/70 p-4"><strong className="text-cyan-200">01</strong><p className="mt-2 text-sm text-slate-300">Susun vektor secara grafis pada proyeksi ruang tiga dimensi.</p></li>
                <li className="rounded-2xl border border-white/10 bg-[#0b1424]/70 p-4"><strong className="text-amber-200">02</strong><p className="mt-2 text-sm text-slate-300">Untuk pengurangan, balik ketiga komponen vektor kedua.</p></li>
                <li className="rounded-2xl border border-white/10 bg-[#0b1424]/70 p-4"><strong className="text-violet-200">03</strong><p className="mt-2 text-sm text-slate-300">Gunakan akar jumlah kuadrat untuk mencari besar resultan.</p></li>
              </ol>
            </section>
          </div>

          <aside className="hidden desktop:block">
            <div className="sticky top-6 rounded-2xl border border-white/10 bg-[#0d1728]/90 p-4">
              <p className="mb-4 text-[10px] font-black uppercase tracking-[.2em] text-slate-400">Peta materi</p>
              <ol className="space-y-3 text-xs text-slate-300">
                {[["Metode grafis", "cara-grafis"], ["Laboratorium", "laboratorium-vektor"], ["Pengurangan", "pengurangan"], ["Operasi komponen", "komponen"], ["Besar resultan", "besar-resultan"], ["Vektor satuan", "vektor-satuan"]].map(([item, target], index) => (
                  <li key={target}><a href={`#${target}`} className="flex items-center gap-2 rounded-md hover:text-cyan-100"><span className="grid h-5 w-5 place-items-center rounded-md bg-white/[.06] text-[10px] text-cyan-100">{index + 1}</span>{item}</a></li>
                ))}
              </ol>
              <div className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400"><span className="mb-2 flex items-center gap-2 font-bold text-amber-100"><ChevronDown className="h-3.5 w-3.5" />Tips belajar</span>Selalu tulis komponen x, y, dan z pada baris yang sama.</div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default SmaOperasiVektorR3Page;
