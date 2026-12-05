import { useState, type ReactNode } from "react";
import { ArrowRight, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

type ProblemMode = "distance" | "angle" | "area";

const id = {
  subject: "Matematika · SMA",
  topic: "Geometri Ruang",
  kicker: "Masalah terapan geometri ruang",
  greeting: "Hai, Sobat Numatik!",
  description: "Pelajari cara mengubah situasi nyata menjadi bangun ruang, memilih jarak atau sudut yang tepat, lalu menyelesaikannya dengan segitiga bantu.",
  map: ["Pahami bangun", "Tandai unsur", "Bentuk segitiga", "Hitung hasil"],
  guideTitle: "Strategi menyelesaikan masalah",
  guideDescription: "Masalah geometri ruang lebih mudah dikerjakan bila objek besar diubah menjadi bagian datar yang dapat dihitung.",
  labTitle: "Lab soal terapan",
  labDescription: "Pilih jenis masalah dan ubah ukuran kubus. Diagram serta ringkasan penyelesaian ikut berubah.",
  distance: "Jarak",
  angle: "Sudut",
  area: "Luas penampang",
  sizeLabel: "Ukuran rusuk",
  resultLabel: "Hasil saat ini",
  distanceFormula: "Jarak titik ke bidang",
  angleFormula: "Sudut garis-bidang",
  areaFormula: "Luas segitiga bantu",
  examplesTitle: "Contoh soal",
  examplesDescription: "Soal berikut disusun untuk melatih alur penyelesaian masalah geometri ruang.",
  tipsTitle: "Tips dan trik",
  tipsHeading: "Cara cepat mengerjakan soal terapan",
  tips: [
    ["1. Buat sketsa", "Gambarkan bangun dengan huruf pada titik sudutnya."],
    ["2. Tandai diketahui", "Warnai rusuk, titik, garis, atau bidang yang disebut soal."],
    ["3. Cari segitiga bantu", "Gunakan rusuk tegak, diagonal sisi, dan diagonal ruang."],
    ["4. Cek satuan", "Jarak dan panjang memakai satuan, sedangkan sudut memakai derajat."],
  ],
};

type Lesson = typeof id;

const en: Lesson = {
  subject: "Mathematics · Senior High",
  topic: "Solid Geometry",
  kicker: "Applied solid geometry problems",
  greeting: "Hi, Numatik friends!",
  description: "Learn how to turn a real situation into a spatial shape, choose the right distance or angle, and solve it with a helper triangle.",
  map: ["Understand shape", "Mark elements", "Build triangle", "Calculate result"],
  guideTitle: "A strategy for problems",
  guideDescription: "Spatial problems become easier when a large object is reduced to a flat part that can be calculated.",
  labTitle: "Applied problem lab",
  labDescription: "Choose a problem type and change the cube size. The diagram and solution summary update too.",
  distance: "Distance",
  angle: "Angle",
  area: "Cross-section area",
  sizeLabel: "Edge length",
  resultLabel: "Current result",
  distanceFormula: "Point-to-plane distance",
  angleFormula: "Line-plane angle",
  areaFormula: "Helper-triangle area",
  examplesTitle: "Worked examples",
  examplesDescription: "These examples train the complete reasoning process for spatial geometry problems.",
  tipsTitle: "Tips and tricks",
  tipsHeading: "A quick way to solve applied problems",
  tips: [
    ["1. Make a sketch", "Draw the solid and label every vertex."],
    ["2. Mark givens", "Highlight the edges, points, lines, or planes named in the problem."],
    ["3. Find a helper triangle", "Use vertical edges, face diagonals, and space diagonals."],
    ["4. Check units", "Distances and lengths use units, while angles use degrees."],
  ],
};

const msMY: Lesson = {
  ...id,
  subject: "Matematik · Sekolah Menengah Atas",
  topic: "Geometri Ruang",
  greeting: "Hai, Sobat Numatik!",
  description: "Pelajari cara menukar situasi sebenar kepada bangun ruang, memilih jarak atau sudut yang sesuai, dan menyelesaikannya dengan segi tiga bantuan.",
};

const ja: Lesson = {
  ...id,
  subject: "数学・高校",
  topic: "空間図形",
  greeting: "こんにちは、Numatikの仲間たち！",
  description: "実際の場面を空間図形に置き換え、必要な距離や角を選び、補助三角形を使って解く方法を学びましょう。",
};

const zhCN: Lesson = {
  ...id,
  subject: "数学 · 高中",
  topic: "立体几何",
  greeting: "嗨，Numatik伙伴！",
  description: "学习把实际情境转化为立体图形，选择合适的距离或角，再利用辅助三角形求解。",
};

const ru: Lesson = {
  ...id,
  subject: "Математика · старшая школа",
  topic: "Стереометрия",
  greeting: "Привет, друзья Numatik!",
  description: "Научитесь переводить реальную ситуацию в пространственную фигуру, выбирать нужное расстояние или угол и решать задачу с помощью вспомогательного треугольника.",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, Lesson>;

function Formula({ math, label }: { math: string; label?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-100">
      {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100/60">{label}</p>}
      <BlockMath math={math} />
    </div>
  );
}

function SectionHeading({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="mb-5 flex gap-4">
      <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] font-display text-xs font-black text-cyan-100">
        {number}
      </span>
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">{description}</p>
      </div>
    </div>
  );
}

function ProblemDiagram({ mode, size }: { mode: ProblemMode; size: number }) {
  const diagonal = (size * Math.sqrt(2)).toFixed(1);
  const distance = (size / 2).toFixed(1);
  const area = ((size * size) / 2).toFixed(1);
  const angle = 45;
  return (
    <svg viewBox="0 0 440 330" role="img" aria-label="Kubus untuk simulasi masalah geometri ruang" className="h-auto w-full">
      <defs>
        <marker id="problem-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0L8 4L0 8Z" fill="#fbbf24" />
        </marker>
      </defs>
      <g transform="translate(440 0) scale(-1 1)">
        <g fill="none" stroke="#94a3b8" strokeWidth="2.4" strokeLinejoin="round">
          <path d="M72 218L222 218L222 88L72 88Z" />
          <path d="M72 218L142 248L292 248L222 218" />
          <path d="M222 218L292 248L292 118L222 88" />
          <path d="M72 88L142 118L292 118L222 88Z" strokeDasharray="7 5" />
          <path d="M72 218L142 248V118L72 88" strokeDasharray="7 5" />
          <path d="M142 248L292 248" strokeDasharray="7 5" />
        </g>
        {mode === "distance" && (
          <>
            <path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".16" stroke="#67e8f9" strokeWidth="3" />
            <path d="M147 105L147 218" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" markerEnd="url(#problem-arrow)" className="problem-pulse" />
            <circle cx="147" cy="105" r="9" fill="#fb7185" />
            <circle cx="147" cy="218" r="7" fill="#fbbf24" />
          </>
        )}
        {mode === "angle" && (
          <>
            <path d="M72 218L292 248" stroke="#67e8f9" strokeWidth="8" strokeLinecap="round" />
            <path d="M72 218L222 88" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" markerEnd="url(#problem-arrow)" className="problem-pulse" />
            <path d="M105 218 A33 33 0 0 0 93 193" fill="none" stroke="#fb7185" strokeWidth="4" />
          </>
        )}
        {mode === "area" && (
          <>
            <path d="M72 218L222 218L292 248Z" fill="#fbbf24" fillOpacity=".18" stroke="#fbbf24" strokeWidth="4" />
            <path d="M72 218L222 88" stroke="#67e8f9" strokeWidth="6" strokeDasharray="8 6" />
            <circle cx="72" cy="218" r="7" fill="#67e8f9" />
            <circle cx="222" cy="218" r="7" fill="#fb7185" />
          </>
        )}
      </g>
      <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="15" fontWeight="800">
        <text x="368" y="232">A</text><text x="194" y="232">B</text><text x="194" y="82">C</text><text x="368" y="82">D</text>
        <text x="288" y="267">E</text><text x="124" y="267">F</text><text x="124" y="112">G</text><text x="288" y="112">H</text>
      </g>
      <g transform="translate(10 10)">
        <rect width="148" height="88" rx="14" fill="#0b1424" fillOpacity=".94" stroke="#67e8f9" strokeOpacity=".25" />
        <text x="12" y="24" fill="#67e8f9" fontSize="11" fontWeight="800">UKURAN BANGUN</text>
        <text x="12" y="50" fill="#fff" fontSize="19" fontWeight="900">{size} satuan</text>
        <text x="12" y="72" fill="#cbd5e1" fontSize="11">Diagonal sisi {diagonal}</text>
      </g>
      {mode === "distance" && <text x="220" y="294" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="800">Jarak ilustratif {distance} satuan</text>}
      {mode === "angle" && <text x="220" y="294" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="800">Sudut contoh {angle}°</text>}
      {mode === "area" && <text x="220" y="294" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="800">Luas segitiga {area} satuan²</text>}
    </svg>
  );
}

function SourceProblemSvg({ type }: { type: "pyramid" | "tower" | "triangle" }) {
  if (type === "pyramid") {
    return (
      <svg viewBox="0 0 420 280" role="img" aria-label="Limas segi empat piramida Giza" className="h-auto w-full">
        <path d="M55 220L145 250L295 220L205 190Z" fill="#22d3ee" fillOpacity=".12" stroke="#94a3b8" strokeWidth="2" />
        <path d="M55 220L205 45L295 220M145 250L205 45L205 190" fill="#fb7185" fillOpacity=".12" stroke="#fbbf24" strokeWidth="4" strokeLinejoin="round" />
        <path d="M205 45V190" stroke="#67e8f9" strokeWidth="5" strokeDasharray="8 6" />
        <path d="M55 220L205 190L295 220" fill="none" stroke="#94a3b8" strokeWidth="2" />
        <path d="M205 45L295 220" stroke="#fb7185" strokeWidth="5" />
        <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="14" fontWeight="800">
          <text x="43" y="238">A</text><text x="137" y="267">B</text><text x="300" y="226">C</text><text x="198" y="35">T</text><text x="210" y="190">O</text>
        </g>
        <text x="210" y="275" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="800">230 m · rusuk tegak 219 m · tinggi ≈146,66 m</text>
      </svg>
    );
  }
  if (type === "tower") {
    return (
      <svg viewBox="0 0 420 280" role="img" aria-label="Objek menara dan titik C pada bangun ruang" className="h-auto w-full">
        <path d="M55 220L180 250L300 205L175 175Z" fill="#22d3ee" fillOpacity=".12" stroke="#94a3b8" strokeWidth="2" />
        <path d="M175 175L175 55" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
        <path d="M175 55L300 205" stroke="#fb7185" strokeWidth="5" strokeDasharray="8 6" />
        <path d="M175 55L55 220" stroke="#fbbf24" strokeWidth="5" />
        <circle cx="300" cy="205" r="9" fill="#fb7185" />
        <circle cx="175" cy="55" r="9" fill="#fbbf24" />
        <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="14" fontWeight="800">
          <text x="43" y="238">A</text><text x="307" y="216">C</text><text x="164" y="48">P</text><text x="160" y="190">B</text>
        </g>
        <text x="210" y="270" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="800">jarak mendatar 10 m · tinggi komponen 10 m</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 420 280" role="img" aria-label="Segitiga siku-siku untuk sudut 30 derajat" className="h-auto w-full">
      <path d="M70 220L290 220L70 85Z" fill="#22d3ee" fillOpacity=".12" stroke="#94a3b8" strokeWidth="3" />
      <path d="M70 220L290 220" stroke="#67e8f9" strokeWidth="6" />
      <path d="M70 220L70 85" stroke="#fb7185" strokeWidth="6" />
      <path d="M70 85L290 220" stroke="#fbbf24" strokeWidth="6" />
      <path d="M70 220L70 198H92" fill="none" stroke="#fbbf24" strokeWidth="3" />
      <text x="58" y="82" fill="#e2e8f0" fontSize="14" fontWeight="800">P</text>
      <text x="58" y="238" fill="#e2e8f0" fontSize="14" fontWeight="800">C</text>
      <text x="296" y="238" fill="#e2e8f0" fontSize="14" fontWeight="800">D</text>
      <text x="78" y="158" fill="#fb7185" fontSize="12" fontWeight="800">10 m</text>
      <text x="166" y="238" fill="#67e8f9" fontSize="12" fontWeight="800">10√3 m</text>
      <text x="210" y="270" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="800">sin α = 10/20 = 1/2 · α = 30°</text>
    </svg>
  );
}

function ExampleCard({ number, level, tone, question, steps, answer, formula }: {
  number: number;
  level: string;
  tone: "emerald" | "cyan" | "rose";
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
  formula: string;
}) {
  const styles = {
    emerald: "border-emerald-200/20 bg-emerald-300/[.06]",
    cyan: "border-cyan-200/20 bg-cyan-300/[.06]",
    rose: "border-rose-200/20 bg-rose-300/[.06]",
  };
  return (
    <article className={`overflow-hidden rounded-3xl border ${styles[tone]}`}>
      <div className="border-b border-white/10 px-5 py-4">
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-slate-400">Soal {number} · {level}</p>
      </div>
      <div className="space-y-4 p-5">
        <p className="font-body text-sm leading-relaxed text-slate-100">{question}</p>
        <ol className="space-y-2">
          {steps.map((step, index) => (
            <li key={index} className="flex gap-3 font-body text-sm leading-relaxed text-slate-200">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[.05] text-[10px] font-black">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <Formula math={formula} />
        <p className="rounded-xl border border-emerald-200/15 bg-emerald-300/[.07] p-3 font-body text-sm font-bold text-emerald-100">{answer}</p>
      </div>
    </article>
  );
}

const SmaMasalahGeometriRuangPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [mode, setMode] = useState<ProblemMode>("distance");
  const [size, setSize] = useState(6);
  const distance = (size / 2).toFixed(1);
  const angle = 45;
  const area = ((size * size) / 2).toFixed(1);

  const current = mode === "distance"
    ? { label: t.distanceFormula, value: `${distance} satuan`, formula: String.raw`d=\frac{s}{2}` }
    : mode === "angle"
      ? { label: t.angleFormula, value: `${angle}°`, formula: String.raw`\tan\theta=\frac{s}{s}=1` }
      : { label: t.areaFormula, value: `${area} satuan^2`, formula: String.raw`L=\frac12 s^2` };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes problem-enter { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        @keyframes problem-pulse { 0%,100% { opacity:.55; } 50% { opacity:1; filter:drop-shadow(0 0 8px #fbbf24); } }
        .problem-enter { animation:problem-enter .55s cubic-bezier(.2,.7,.2,1) both; }
        .problem-pulse { animation:problem-pulse 1.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { *,*::before,*::after { animation-duration:.01ms !important; } }
      `}</style>
      <PageNavigation />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="problem-enter relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.97),rgba(16,22,43,.96)_58%,rgba(54,37,71,.9))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
          <div className="relative grid items-center gap-7 md:grid-cols-[1.08fr_.92fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subject}</span>
                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-200">{t.topic}</span>
              </div>
              <p className="mb-2 font-body text-xs font-bold uppercase tracking-[.24em] text-amber-200">{t.kicker}</p>
              <h1 className="max-w-2xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">{t.greeting}</h1>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">{t.description}</p>
            </div>
            <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#091528]/75 p-3">
              <ProblemDiagram mode="angle" size={size} />
            </div>
          </div>
        </header>

        <nav className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label={t.topic}>
          {t.map.map((item, index) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#101b2d]/75 px-3 py-3 text-center">
              <span className="mr-2 font-mono text-xs text-cyan-200">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-body text-xs font-bold text-slate-200">{item}</span>
            </div>
          ))}
        </nav>

        <div className="space-y-14">
          <section>
            <SectionHeading number="01" title="Masalah nyata yang berkaitan dengan geometri ruang" description="Masalah dapat berisi benda piramida, bangunan, menara, antena, atau objek ruang lain. Langkah awalnya selalu membuat bangun datar bantu yang memuat jarak dan sudut yang dicari." />
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ["Piramida Giza", "Gunakan titik pusat alas dan tinggi limas untuk membentuk segitiga siku-siku.", "emerald"],
                ["Objek di menara", "Cari garis tegak, panjang mendatar, dan jarak titik terhadap bidang.", "cyan"],
                ["Sudut pandang", "Susun segitiga siku-siku yang memuat sisi depan, sisi mendatar, dan hipotenusa.", "rose"],
              ].map(([title, detail, tone]) => (
                <article key={title} className={`rounded-3xl border p-5 ${tone === "emerald" ? "border-emerald-200/20 bg-emerald-300/[.06]" : tone === "cyan" ? "border-cyan-200/20 bg-cyan-300/[.06]" : "border-rose-200/20 bg-rose-300/[.06]"}`}>
                  <h3 className="font-display text-lg font-extrabold text-white">{title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-slate-300">{detail}</p>
                </article>
              ))}
            </div>
            <div className="mt-4 grid gap-3 lg:grid-cols-3">
              {([
                ["pyramid", "Contoh 14 · Piramida"],
                ["tower", "Contoh 15 · Menara dan objek"],
                ["triangle", "Contoh 16 · Segitiga sudut"],
              ] as const).map(([type, label]) => (
                <article key={type} className="rounded-3xl border border-white/10 bg-[#091528]/90 p-3">
                  <p className="px-2 pt-2 text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{label}</p>
                  <SourceProblemSvg type={type} />
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="02" title={t.guideTitle} description={t.guideDescription} />
            <div className="grid gap-3 md:grid-cols-4">
              {[
                ["Identifikasi", "Pastikan bangun: kubus, balok, limas, atau prisma.", "1"],
                ["Pilih tujuan", "Apakah soal mencari jarak, sudut, luas, atau panjang.", "2"],
                ["Susun segitiga", "Hubungkan titik melalui rusuk, diagonal sisi, atau tinggi.", "3"],
                ["Hitung dan cek", "Gunakan Pythagoras, trigonometri, atau luas segitiga.", "4"],
              ].map(([title, detail, number]) => (
                <article key={number} className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/[.08] font-display text-xs font-black text-cyan-100">{number}</span>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-white">{title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-slate-300">{detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="03" title={t.labTitle} description={t.labDescription} />
            <div className="grid gap-4 lg:grid-cols-[.85fr_1.15fr]">
              <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <div className="flex flex-wrap gap-2">
                  {([
                    ["distance", t.distance],
                    ["angle", t.angle],
                    ["area", t.area],
                  ] as const).map(([key, label]) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => { playPopSound(); setMode(key); }}
                      aria-pressed={mode === key}
                      className={`rounded-full border px-3 py-2 font-body text-xs font-bold transition ${mode === key ? "border-cyan-200 bg-cyan-300/20 text-cyan-100" : "border-white/10 bg-white/[.04] text-slate-300 hover:border-cyan-200/40"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <label className="mt-6 block">
                  <span className="font-body text-xs font-bold uppercase tracking-[.16em] text-slate-300">{t.sizeLabel}: {size}</span>
                  <input type="range" min="4" max="10" step="1" value={size} onChange={(event) => setSize(Number(event.target.value))} className="mt-3 w-full accent-cyan-300" />
                </label>
                <div className="mt-5 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-amber-200">{t.resultLabel}</p>
                  <p className="mt-2 font-display text-2xl font-black text-white">{current.label}</p>
                  <p className="mt-1 font-display text-3xl font-black text-amber-100">{current.value}</p>
                  <Formula math={current.formula} />
                </div>
              </div>
              <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3">
                <ProblemDiagram mode={mode} size={size} />
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="04" title={t.examplesTitle} description={t.examplesDescription} />
            <div className="grid gap-4 desktop:grid-cols-3 phone-land:grid-cols-2">
              <ExampleCard
                number={14}
                level="Piramida"
                tone="emerald"
                question={<>Piramida Giza berbentuk limas segi empat beraturan dengan panjang rusuk alas <InlineMath math="230\ \mathrm{m}" /> dan panjang rusuk tegak <InlineMath math="219\ \mathrm{m}" />. Tentukan jarak terdekat titik puncak piramida dengan lantai (alas) piramida.</>}
                steps={[
                  <>Misalkan <InlineMath math="T" /> puncak piramida dan <InlineMath math="O" /> pusat persegi alas <InlineMath math="ABCD" />.</>,
                  <>Setengah diagonal alas adalah <InlineMath math="OC=\tfrac12AC" />. Karena <InlineMath math="AC=230\sqrt2" />, diperoleh <InlineMath math="OC=115\sqrt2\ \mathrm{m}" />.</>,
                  <>Gunakan segitiga siku-siku <InlineMath math="TOC" />.</>,
                ]}
                formula={String.raw`TO=\sqrt{TC^2-OC^2}
                  =\sqrt{219^2-(115\sqrt2)^2}
                  =\sqrt{47961-26450}
                  =146.66\ \mathrm{m}`}
                answer={<>Jarak terdekat puncak piramida ke lantai alas adalah sekitar 146,66 m.</>}
              />
              <ExampleCard
                number={15}
                level="Menara"
                tone="cyan"
                question={<>Dua buah objek <InlineMath math="A" /> dan <InlineMath math="B" /> terletak pada garis tegak menara. Jarak mendatar objek <InlineMath math="C" /> dari menara adalah <InlineMath math="10\ \mathrm{m}" /> dan objek <InlineMath math="A" /> berada <InlineMath math="20\ \mathrm{m}" /> di atas tanah. Tentukan jarak objek <InlineMath math="C" /> ke bidang <InlineMath math="PAB" />.</>}
                steps={[
                  <>Dari gambar diambil <InlineMath math="AB=BC=CA=20\ \mathrm{m}" /> sebagai unsur segitiga atap/bantuan.</>,
                  <>Pada segitiga siku-siku yang memuat <InlineMath math="A,C,D" />, hitung <InlineMath math="AD=\tfrac12AB=10" /> dan <InlineMath math="CD=\sqrt{AC^2-AD^2}=\sqrt{300}=10\sqrt3" />.</>,
                  <>Kemudian susun segitiga <InlineMath math="PCD" /> untuk mencari jarak tegak <InlineMath math="PD" />.</>,
                ]}
                formula={String.raw`PD=\sqrt{PC^2+CD^2}
                  =\sqrt{10^2+(10\sqrt3)^2}
                  =20\ \mathrm{m}`}
                answer={<>Jarak objek C ke bidang PAB adalah sekitar 20 m.</>}
              />
              <ExampleCard
                number={16}
                level="Sudut pandang"
                tone="rose"
                question={<>Pada segitiga bantu <InlineMath math="PCD" />, diketahui komponen tegak <InlineMath math="PC=10\ \mathrm{m}" /> dan komponen mendatar <InlineMath math="CD=\sqrt{300}=10\sqrt3\ \mathrm{m}" />. Tentukan sudut objek <InlineMath math="C" /> terhadap bidang <InlineMath math="PAB" />.</>}
                steps={[
                  <>Hitung panjang sisi miring <InlineMath math="PD" /> dengan Pythagoras.</>,
                  <>Gunakan perbandingan sinus pada segitiga siku-siku <InlineMath math="PCD" />.</>,
                  <>Tentukan besar sudut <InlineMath math="\alpha" /> dengan fungsi invers sinus.</>,
                ]}
                formula={String.raw`PD=\sqrt{PC^2+CD^2}
                  =\sqrt{10^2+(10\sqrt3)^2}
                  =20\ \mathrm{m}
                  \qquad
                  \sin\alpha=\frac{PC}{PD}=\frac{10}{20}=\frac12
                  \Rightarrow\alpha=30^\circ`}
                answer={<>Sudut yang dibentuk objek C dengan bidang PAB adalah 30°.</>}
              />
              <ExampleCard
                number={3}
                level="Sulit"
                tone="rose"
                question={<>Balok berukuran <InlineMath math="6\times8\times10\ \mathrm{cm}" />. Tentukan panjang proyeksi titik sudut <InlineMath math="A" /> ke garis <InlineMath math="CG" /> jika titik <InlineMath math="C" /> terletak pada alas dan <InlineMath math="CG" /> merupakan tinggi.</>}
                steps={[
                  <>Proyeksikan <InlineMath math="A" /> ke bidang alas dahulu untuk melihat jarak mendatar.</>,
                  <>Jarak mendatar <InlineMath math="A" /> ke garis tegak <InlineMath math="CG" /> sama dengan <InlineMath math="AC" /> pada alas.</>,
                  <>Diagonal alas dihitung dari <InlineMath math="6" /> dan <InlineMath math="8" />.</>,
                ]}
                formula={String.raw`AC=\sqrt{6^2+8^2}=10\ \mathrm{cm}`}
                answer={<>Jarak titik A ke garis CG adalah 10 cm.</>}
              />
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200">
              <Sparkles className="h-4 w-4" />
              <p className="font-body text-xs font-black uppercase tracking-[.2em]">{t.tipsTitle}</p>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">{t.tipsHeading}</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {t.tips.map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-[#0b1424]/75 p-4">
                  <p className="font-display text-sm font-extrabold text-cyan-100">{title}</p>
                  <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
              <Target className="h-5 w-5 shrink-0 text-amber-200" />
              <p className="font-body text-sm leading-relaxed text-amber-50">Bawa pulang urutan: identifikasi bangun, tandai unsur, bentuk segitiga bantu, hitung, lalu cocokkan satuan dan jenis hasil.</p>
              <ArrowRight className="ml-auto hidden h-5 w-5 text-amber-200 sm:block" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaMasalahGeometriRuangPage;
