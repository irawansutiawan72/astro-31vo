import { useState } from "react";
import { BlockMath, InlineMath } from "react-katex";
import { ArrowRight, Check, Compass, Lightbulb, RotateCcw, Sparkles, Target } from "lucide-react";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  badgeTopic: "Vektor dan Operasinya",
  badgeLevel: "Peminatan MIPA",
  kicker: "Ruang untuk bertumbuh",
  title: "Konsep Dasar Vektor pada R3",
  intro: "Vektor pada R3 membawa satu informasi besar dari titik awal, yaitu besar dan arah dalam tiga sumbu: x, y, dan z.",
  objective: "Tujuan hari ini: mengenali vektor R3, membaca komponen, menghitung panjang, dan membandingkan arahnya.",
  scalarTitle: "Skalar atau vektor?",
  scalarText: "Skalar cukup memakai nilai besar. Vektor memerlukan besar dan arah.",
  scalarItems: ["massa 2 kg", "waktu 5 s", "suhu 28 °C"],
  vectorItems: ["perpindahan 4 km ke timur", "kecepatan 20 m/s ke atas", "gaya 10 N ke kanan"],
  tip: "Cek cepat",
  tipText: "Jarak tempuh adalah skalar. Perpindahan adalah vektor karena arah geraknya ikut menentukan posisi akhir.",
  notationKicker: "Baca gambarnya",
  notationTitle: "Vektor R3 adalah panah dalam ruang",
  notationText: "Panjang panah menunjukkan besar vektor. Posisi ujung relatif terhadap pangkal menggambarkan arah pada sumbu x, y, dan z.",
  sameVector: "Dua vektor sama jika komponen-komponen, besar, dan arahnya sama. Posisi pangkal boleh berbeda.",
  componentKicker: "Dari titik ke komponen",
  componentTitle: "Komponen = titik tujuan dikurangi titik awal",
  componentText: "Pada R3, tambahkan perubahan koordinat pada sumbu z. Urutan operasinya tetap endpoint minus starting point.",
  representationKicker: "Tiga cara menulis",
  representationTitle: "Koordinat, kolom, dan basis satuan",
  representationText: "Ketiga bentuk membawa komponen yang sama.",
  cartesian: "Koordinat Kartesius",
  column: "Vektor kolom",
  basis: "Basis satuan",
  basisText: "i, j, dan k adalah vektor satuan pada sumbu x, y, dan z.",
  magnitudeKicker: "Seberapa panjang?",
  magnitudeTitle: "Menentukan besar vektor R3",
  magnitudeText: "Kuadratkan tiga komponen, jumlahkan, lalu tarik akar kuadrat.",
  distanceTitle: "Jarak dua titik",
  distanceText: "Jarak A ke B memakai akar kuadrat dari selisih x, y, dan z.",
  exampleKicker: "Coba bersama",
  exampleTitle: "Dari A ke B: komponen, panjang, dan jarak",
  exampleText: "Gunakan urutan titik dengan teliti. Tujuan dikurangi titik awal.",
  stepComponent: "1 · Komponen",
  stepMagnitude: "2 · Panjang",
  stepDistance: "3 · Jarak",
  result: "Jadi",
  equalityKicker: "Bandingkan arahnya",
  equalityTitle: "Sama atau sejajar?",
  equalTitle: "Vektor sama",
  equalText: "Komponen yang bersesuaian harus sama.",
  parallelTitle: "Vektor sejajar",
  parallelText: "Satu vektor merupakan kelipatan skalar vektor lainnya.",
  positive: "k > 0: searah",
  negative: "k < 0: berlawanan arah",
  checkTitle: "Cek pemahaman",
  checkQuestion: "Apa yang menentukan kesamaan dua vektor R3?",
  answers: ["Posisi pangkalnya", "Komponen bersesuaian", "Panjangnya saja", "Warnanya"],
  correctAnswer: "Betul! Pangkal boleh berpindah selama ketiga komponen bersesuaian tetap sama.",
  wrongAnswer: "Belum tepat. Geser panah tanpa mengubah besar atau arah, lalu bandingkan ketiga komponennya.",
  retry: "Coba lagi",
  summaryTitle: "Bekal yang dibawa",
  summaryHeading: "Inti konsep R3 dalam tiga pengingat",
  summaries: [
    "Vektor R3 punya besar dan arah pada sumbu x, y, dan z.",
    "Komponen perpindahan adalah koordinat tujuan dikurangi koordinat awal.",
    "Panjang R3 memakai akar jumlah kuadrat ketiga komponen.",
  ],
  outlineTitle: "Peta materi",
  outline: ["Skalar dan vektor", "Notasi panah", "Komponen R3", "Representasi", "Besar vektor", "Contoh A ke B", "Sama dan sejajar", "Cek pemahaman"],
  learningTip: "Tips belajar",
  learningTipText: "Selalu tulis titik awal dan titik tujuan. AB berarti B dikurangi A.",
  resetView: "Atur ulang",
  sliderX: "Geser komponen x",
  sliderY: "Geser komponen y",
  sliderZ: "Geser komponen z",
  labTitle: "Laboratorium vektor R3",
  labText: "Geser ketiga komponen dan amati bagaimana ujung panah bergerak dalam ruang.",
};
type Copy = typeof id;

const en: Copy = {
  ...id,
  badgeTopic: "Vectors and Operations",
  badgeLevel: "Advanced Mathematics",
  kicker: "Space to grow",
  title: "Basic Concepts of 3D Vectors",
  intro: "A vector in R3 carries magnitude and direction through the x, y, and z axes.",
  objective: "Today’s goal: recognize 3D vectors, read components, find magnitude, and compare direction.",
  scalarTitle: "Scalar or vector?",
  scalarText: "A scalar needs only magnitude. A vector needs magnitude and direction.",
  scalarItems: ["mass 2 kg", "time 5 s", "temperature 28 °C"],
  vectorItems: ["displacement 4 km east", "velocity 20 m/s upward", "force 10 N right"],
  tip: "Quick check",
  tipText: "Distance traveled is scalar. Displacement is vector because direction determines the final position.",
  notationTitle: "A 3D vector is an arrow in space",
  notationText: "The arrow length represents magnitude. The endpoint relative to the start represents direction along x, y, and z.",
  sameVector: "Vectors are equal when their components, magnitude, and direction are equal. Starting points may differ.",
  componentTitle: "Components = endpoint minus starting point",
  componentText: "In R3, include the change along z. The rule remains endpoint minus starting point.",
  cartesian: "Cartesian coordinates",
  column: "Column vector",
  basis: "Unit basis",
  basisText: "i, j, and k are unit vectors along the x, y, and z axes.",
  magnitudeTitle: "Finding vector magnitude in R3",
  magnitudeText: "Square all three components, add them, and take the square root.",
  distanceTitle: "Distance between two points",
  distanceText: "The distance from A to B uses the square root of the squared differences in x, y, and z.",
  exampleTitle: "From A to B: components, magnitude, and distance",
  exampleText: "Use the point order carefully. Destination minus starting point.",
  equalTitle: "Equal vectors",
  equalText: "All corresponding components must be equal.",
  parallelTitle: "Parallel vectors",
  parallelText: "One vector is a scalar multiple of the other.",
  positive: "k > 0: same direction",
  negative: "k < 0: opposite direction",
  checkTitle: "Quick understanding check",
  checkQuestion: "What determines whether two R3 vectors are equal?",
  answers: ["Starting position", "Corresponding components", "Magnitude only", "Arrow color"],
  correctAnswer: "Correct! The starting point may move as long as all three components remain equal.",
  wrongAnswer: "Not quite. Translate the arrow without changing magnitude or direction, then compare all three components.",
  retry: "Try again",
  summaryHeading: "Three reminders for R3",
  summaries: ["R3 vectors have magnitude and direction along x, y, and z.", "Displacement components are destination coordinates minus starting coordinates.", "R3 magnitude is the square root of the sum of three squared components."],
  outlineTitle: "Lesson map",
  outline: ["Scalars and vectors", "Arrow notation", "R3 components", "Representations", "Vector magnitude", "Example A to B", "Equal and parallel", "Quick check"],
  learningTip: "Study tip",
  learningTipText: "Always write the start and destination points. AB means B minus A.",
  resetView: "Reset",
  sliderX: "Change x component",
  sliderY: "Change y component",
  sliderZ: "Change z component",
  labTitle: "R3 vector laboratory",
  labText: "Move the three components and observe how the arrow endpoint moves in space.",
};

const msMY: Copy = { ...id, badgeTopic: "Vektor dan Operasi", title: "Konsep Asas Vektor pada R3", intro: "Vektor dalam R3 membawa magnitud dan arah melalui paksi x, y dan z.", objective: "Tujuan hari ini: mengenal vektor R3, membaca komponen, mencari magnitud dan membandingkan arah.", scalarTitle: "Skalar atau vektor?", scalarText: "Skalar hanya memerlukan nilai besar. Vektor memerlukan magnitud dan arah.", scalarItems: ["jisim 2 kg", "masa 5 s", "suhu 28 °C"], vectorItems: ["sesaran 4 km ke timur", "halaju 20 m/s ke atas", "daya 10 N ke kanan"], labTitle: "Makmal vektor R3", labText: "Gerakkan tiga komponen dan lihat hujung panah bergerak dalam ruang.", resetView: "Tetapkan semula", sliderX: "Ubah komponen x", sliderY: "Ubah komponen y", sliderZ: "Ubah komponen z" };
const ja: Copy = { ...id, badgeTopic: "ベクトルと演算", title: "R3のベクトルの基本概念", intro: "R3のベクトルは、x、y、z軸に沿った大きさと向きを表します。", objective: "今日の目標：R3ベクトルを認識し、成分を読み、大きさを求め、向きを比較します。", scalarTitle: "スカラーかベクトルか？", scalarText: "スカラーは大きさだけ、ベクトルは大きさと向きが必要です。", scalarItems: ["質量 2 kg", "時間 5 s", "温度 28 °C"], vectorItems: ["東へ4 kmの変位", "上へ20 m/sの速度", "右へ10 Nの力"], labTitle: "R3ベクトル実験室", labText: "三つの成分を動かし、矢印の先端が空間でどう動くか観察しましょう。", resetView: "リセット", sliderX: "x成分を変更", sliderY: "y成分を変更", sliderZ: "z成分を変更" };
const zhCN: Copy = { ...id, badgeTopic: "向量与运算", title: "R3 向量的基本概念", intro: "R3 向量通过 x、y、z 三个轴表示大小和方向。", objective: "今天的目标：认识 R3 向量、读出分量、计算大小并比较方向。", scalarTitle: "标量还是向量？", scalarText: "标量只需要大小；向量需要大小和方向。", scalarItems: ["质量 2 kg", "时间 5 s", "温度 28 °C"], vectorItems: ["向东位移4 km", "向上速度20 m/s", "向右力10 N"], labTitle: "R3 向量实验室", labText: "移动三个分量，观察箭头端点在空间中的变化。", resetView: "重置", sliderX: "调整 x 分量", sliderY: "调整 y 分量", sliderZ: "调整 z 分量" };
const ru: Copy = { ...id, badgeTopic: "Векторы и операции", title: "Основные понятия векторов в R3", intro: "Вектор в R3 имеет величину и направление вдоль осей x, y и z.", objective: "Цель занятия: распознавать векторы R3, читать компоненты, находить длину и сравнивать направление.", scalarTitle: "Скаляр или вектор?", scalarText: "Скаляр задаётся только величиной. Вектор требует величину и направление.", scalarItems: ["масса 2 кг", "время 5 с", "температура 28 °C"], vectorItems: ["перемещение 4 км на восток", "скорость 20 м/с вверх", "сила 10 Н вправо"], labTitle: "Лаборатория векторов R3", labText: "Изменяйте три компоненты и наблюдайте движение конца стрелки в пространстве.", resetView: "Сбросить", sliderX: "Изменить компоненту x", sliderY: "Изменить компоненту y", sliderZ: "Изменить компоненту z" };

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, Copy>;

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-100">
    {label && <p className="mb-2 text-left text-[10px] font-black uppercase tracking-wider text-cyan-100/60">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const SectionTitle = ({ index, kicker, title, description }: { index: string; kicker: string; title: string; description: string }) => (
  <div className="mb-6 flex gap-4">
    <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] text-xs font-black text-cyan-100">{index}</span>
    <div>
      <p className="mb-1 text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/65">{kicker}</p>
      <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">{description}</p>
    </div>
  </div>
);

const VectorR3Lab = ({ copy }: { copy: Copy }) => {
  const [x, setX] = useState(4);
  const [y, setY] = useState(3);
  const [z, setZ] = useState(2);
  const length = Math.sqrt(x * x + y * y + z * z);
  const originX = 210;
  const originY = 220;
  const endX = originX + x * 18 - y * 10;
  const endY = originY - z * 16 - y * 5;
  return (
    <section className="overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(8,47,73,.55),rgba(12,18,39,.97))]">
      <header className="border-b border-white/10 px-5 py-5 sm:px-7">
        <h2 className="text-xl font-black text-white sm:text-2xl">{copy.labTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">{copy.labText}</p>
      </header>
      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[1.15fr_.85fr]">
        <div className="rounded-2xl border border-white/10 bg-[#07101f]/80 p-2">
          <svg viewBox="0 0 420 290" role="img" aria-label={copy.labText} className="h-auto w-full">
            <defs>
              <pattern id="r3-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#64748b" strokeOpacity=".25" /></pattern>
              <marker id="r3-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" fill="#67e8f9" /></marker>
            </defs>
            <rect width="420" height="290" rx="16" fill="url(#r3-grid)" />
            <line x1="210" y1="220" x2="380" y2="220" stroke="#fb7185" strokeWidth="2" markerEnd="url(#r3-arrow)" />
            <line x1="210" y1="220" x2="72" y2="274" stroke="#c4b5fd" strokeWidth="2" markerEnd="url(#r3-arrow)" />
            <line x1="210" y1="220" x2="210" y2="38" stroke="#67e8f9" strokeWidth="2" markerEnd="url(#r3-arrow)" />
            <text x="386" y="224" fill="#fecdd3" fontSize="13">x</text>
            <text x="62" y="286" fill="#ddd6fe" fontSize="13">y</text>
            <text x="216" y="35" fill="#a5f3fc" fontSize="13">z</text>
            <line x1={originX} y1={originY} x2={endX} y2={endY} stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" markerEnd="url(#r3-arrow)" />
            <circle cx={originX} cy={originY} r="6" fill="#67e8f9" />
            <circle cx={endX} cy={endY} r="8" fill="#fbbf24" stroke="white" strokeWidth="2" />
            <text x={endX + 8} y={endY - 8} fill="#fde68a" fontSize="13">B</text>
            <text x="196" y="238" fill="#a5f3fc" fontSize="13">A</text>
          </svg>
        </div>
        <div className="space-y-4">
          <Formula math={`\\vec v=(${x},${y},${z}),\\quad |\\vec v|=\\sqrt{${x*x+ y*y+ z*z}}=${length.toFixed(2)}`} />
          {[
            [copy.sliderX, x, setX, -6, 6],
            [copy.sliderY, y, setY, -6, 6],
            [copy.sliderZ, z, setZ, -6, 6],
          ].map(([label, value, setter, min, max]) => (
            <label key={String(label)} className="block text-xs font-bold text-slate-200">
              {String(label)}: <InlineMath math={String(value)} />
              <input type="range" min={Number(min)} max={Number(max)} value={Number(value)} onChange={(event) => (setter as (value: number) => void)(Number(event.target.value))} className="mt-2 w-full accent-cyan-400" />
            </label>
          ))}
          <button type="button" onClick={() => { setX(4); setY(3); setZ(2); playPopSound(); }} className="inline-flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] px-4 py-2 text-xs font-bold text-cyan-50"><RotateCcw className="h-4 w-4" />{copy.resetView}</button>
        </div>
      </div>
    </section>
  );
};

const SmaKonsepDasarVektorR3Page = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const [answer, setAnswer] = useState<string | null>(null);
  const correct = answer === "components";

  return (
    <div className="animation-submaterial-route sma-vektor-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/geometri-analitik-vektor-dimensi-tiga" />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-28 pt-8 sm:px-7 sm:pt-12">
        <header className="relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.94),rgba(16,22,43,.92)_60%,rgba(44,31,70,.76))] px-5 py-8 shadow-2xl sm:px-9 sm:py-10">
          <div className="mb-5 flex flex-wrap gap-2">
            <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-cyan-100">Matematika · SMA</span>
            <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-[10px] font-bold text-slate-300">{copy.badgeTopic} · R3</span>
          </div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-amber-200">{copy.kicker}</p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">{copy.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300">{copy.intro}</p>
          <div className="mt-6 flex items-center gap-2 text-sm text-amber-100"><Sparkles className="h-4 w-4" />{copy.objective}</div>
        </header>

        <VectorR3Lab copy={copy} />

        <div className="mt-12 space-y-12">
          <section id="r3-scalars-vectors">
            <SectionTitle index="01" kicker={copy.tip} title={copy.scalarTitle} description={copy.scalarText} />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
                <h3 className="mb-3 text-xl font-extrabold text-amber-100">Skalar</h3>
                <div className="flex flex-wrap gap-2">{copy.scalarItems.map((item) => <span key={item} className="rounded-full border border-amber-200/15 px-3 py-1.5 text-xs text-amber-50">{item}</span>)}</div>
              </article>
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <h3 className="mb-3 text-xl font-extrabold text-cyan-100">Vektor R3</h3>
                <div className="flex flex-wrap gap-2">{copy.vectorItems.map((item) => <span key={item} className="rounded-full border border-cyan-200/15 px-3 py-1.5 text-xs text-cyan-50">{item}</span>)}</div>
              </article>
            </div>
            <blockquote className="mt-4 flex gap-3 rounded-2xl border border-violet-200/15 bg-violet-300/[.06] p-4 text-sm text-violet-50"><Lightbulb className="h-5 w-5 shrink-0" /><p><strong>{copy.tipText}</strong></p></blockquote>
          </section>

          <section id="r3-notation">
            <SectionTitle index="02" kicker={copy.notationKicker} title={copy.notationTitle} description={copy.notationText} />
            <div className="grid gap-4 md:grid-cols-2">
              <Formula math="\vec u=\overrightarrow{AB},\qquad \vec u=(u_x,u_y,u_z)" label="Notasi R3" />
              <div className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.05] p-4 text-sm leading-6 text-cyan-50">{copy.sameVector}</div>
            </div>
          </section>

          <section id="r3-components">
            <SectionTitle index="03" kicker={copy.componentKicker} title={copy.componentTitle} description={copy.componentText} />
            <div className="grid gap-4 md:grid-cols-2">
              <Formula math="A(x_A,y_A,z_A),\quad B(x_B,y_B,z_B)" />
              <Formula math="\overrightarrow{AB}=(x_B-x_A,\ y_B-y_A,\ z_B-z_A)" />
            </div>
          </section>

          <section id="r3-representations">
            <SectionTitle index="04" kicker={copy.representationKicker} title={copy.representationTitle} description={copy.representationText} />
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.05] p-4"><p className="mb-3 text-xs font-black text-cyan-100">{copy.cartesian}</p><Formula math="\vec v=(a,b,c)" /></div>
              <div className="rounded-2xl border border-violet-200/15 bg-violet-300/[.05] p-4"><p className="mb-3 text-xs font-black text-violet-100">{copy.column}</p><Formula math="\vec v=\begin{pmatrix}a\\b\\c\end{pmatrix}" /></div>
              <div className="rounded-2xl border border-amber-200/15 bg-amber-300/[.05] p-4"><p className="mb-3 text-xs font-black text-amber-100">{copy.basis}</p><Formula math="a\mathbf i+b\mathbf j+c\mathbf k" /></div>
            </div>
            <p className="mt-4 text-sm text-slate-300">{copy.basisText}</p>
            <Formula math="\mathbf i=(1,0,0),\quad \mathbf j=(0,1,0),\quad \mathbf k=(0,0,1)" />
          </section>

          <section id="r3-magnitude">
            <SectionTitle index="05" kicker={copy.magnitudeKicker} title={copy.magnitudeTitle} description={copy.magnitudeText} />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.05] p-4"><p className="mb-3 text-xs font-black text-cyan-100">Panjang Vektor</p><Formula math="\vec v=(a,b,c)\Rightarrow |\vec v|=\sqrt{a^2+b^2+c^2}" /></div>
              <div className="rounded-2xl border border-violet-200/15 bg-violet-300/[.05] p-4"><p className="mb-3 text-xs font-black text-violet-100">{copy.distanceTitle}</p><Formula math="AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}" /></div>
            </div>
          </section>

          <section id="r3-worked-example">
            <SectionTitle index="06" kicker={copy.exampleKicker} title={copy.exampleTitle} description={copy.exampleText} />
            <article className="overflow-hidden rounded-3xl border border-amber-200/20 bg-amber-300/[.05]">
              <div className="border-b border-white/10 px-5 py-4"><p className="text-xs font-black uppercase text-amber-200">A(1,-2,3), B(4,1,-1)</p></div>
              <div className="space-y-3 p-5">
                <Formula math="\overrightarrow{AB}=B-A=(4-1,1-(-2),-1-3)=(3,3,-4)" label={copy.stepComponent} />
                <Formula math="|\overrightarrow{AB}|=\sqrt{3^2+3^2+(-4)^2}=\sqrt{34}" label={copy.stepMagnitude} />
                <Formula math="AB=\sqrt{34}\text{ satuan}" label={copy.stepDistance} />
                <div className="flex gap-3 rounded-2xl border border-emerald-200/20 bg-emerald-300/[.07] p-4 text-sm text-emerald-50"><Check className="h-5 w-5 shrink-0" /><p><strong>{copy.result}:</strong> <InlineMath math="\overrightarrow{AB}=(3,3,-4)" /> dan <InlineMath math="|\overrightarrow{AB}|=\sqrt{34}" />.</p></div>
              </div>
            </article>
          </section>

          <section id="r3-equality">
            <SectionTitle index="07" kicker={copy.equalityKicker} title={copy.equalityTitle} description={copy.equalText} />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-emerald-200/15 bg-emerald-300/[.05] p-5"><h3 className="mb-3 text-lg font-extrabold text-emerald-100">{copy.equalTitle}</h3><p className="mb-4 text-sm text-slate-300">{copy.equalText}</p><Formula math="\vec u=\vec v\iff u_x=v_x,\ u_y=v_y,\ u_z=v_z" /></div>
              <div className="rounded-3xl border border-violet-200/15 bg-violet-300/[.05] p-5"><h3 className="mb-3 text-lg font-extrabold text-violet-100">{copy.parallelTitle}</h3><p className="mb-4 text-sm text-slate-300">{copy.parallelText}</p><Formula math="\vec v=k\vec u,\ k\in\mathbb R" /><p className="mt-3 text-xs text-slate-300">{copy.positive}</p><p className="text-xs text-slate-300">{copy.negative}</p></div>
            </div>
          </section>

          <section id="r3-concept-check" className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-white">{copy.checkTitle}</h2>
            <p className="mt-2 text-sm text-slate-300">{copy.checkQuestion}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[["position", copy.answers[0]], ["components", copy.answers[1]], ["length", copy.answers[2]], ["color", copy.answers[3]]].map(([value, label]) => (
                <button key={value} type="button" onClick={() => { setAnswer(value); playPopSound(); }} aria-pressed={answer === value} className={`rounded-xl border px-4 py-3 text-left text-sm ${answer === value ? (value === "components" ? "border-emerald-200/50 bg-emerald-300/10 text-emerald-50" : "border-rose-200/50 bg-rose-300/10 text-rose-50") : "border-white/10 bg-white/[.035] text-slate-200"}`}>{label}</button>
              ))}
            </div>
            {answer && <div className="mt-4 flex gap-3 rounded-xl border border-cyan-200/20 bg-slate-950/40 p-4 text-sm text-slate-200" role="status">{correct ? <Check className="h-5 w-5 text-emerald-200" /> : <Lightbulb className="h-5 w-5 text-amber-200" />}<p>{correct ? copy.correctAnswer : copy.wrongAnswer}</p></div>}
            {answer && <button type="button" onClick={() => setAnswer(null)} className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-cyan-100"><RotateCcw className="h-4 w-4" />{copy.retry}</button>}
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-white/[.035] p-5 sm:p-7">
            <div className="flex items-center gap-2 text-amber-200"><Sparkles className="h-4 w-4" /><p className="text-xs font-black uppercase tracking-widest">{copy.summaryTitle}</p></div>
            <h2 className="mt-3 text-2xl font-extrabold text-white">{copy.summaryHeading}</h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-3">{copy.summaries.map((summary, index) => <li key={summary} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4"><span className="text-lg font-black text-cyan-200">0{index + 1}</span><p className="mt-2 text-sm leading-6 text-slate-300">{summary}</p></li>)}</ol>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaKonsepDasarVektorR3Page;
