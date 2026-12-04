import { type ReactNode } from "react";
import { ArrowRight, BookOpen, Check, Lightbulb, MousePointer2, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

type Relation = "point-line" | "point-plane" | "lines" | "line-plane" | "planes";

const relationLabels: Record<Relation, string> = {
  "point-line": "Titik dan Garis",
  "point-plane": "Titik dan Bidang",
  lines: "Dua Garis",
  "line-plane": "Garis dan Bidang",
  planes: "Dua Bidang",
};

function Formula({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-100">
      {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100/60">{label}</p>}
      {children}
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

function CubeDiagram({ relation }: { relation: Relation }) {
  return (
    <svg viewBox="0 0 420 310" role="img" aria-label="Kubus ABCD.EFGH" className="h-auto w-full">
      <defs>
        <filter id="cube-glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <g transform="translate(420 0) scale(-1 1)">
      <g fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M72 218L222 218L222 88L72 88Z" />
        <path d="M72 218L142 248L292 248L222 218" />
        <path d="M222 218L292 248L292 118L222 88" />
        <path d="M72 88L142 118L292 118L222 88Z" strokeDasharray="6 5" />
        <path d="M72 218L142 248V118L72 88" strokeDasharray="6 5" />
        <path d="M142 248L292 248" strokeDasharray="6 5" />
      </g>
      {relation === "point-plane" && <path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".18" stroke="#67e8f9" strokeWidth="4" />}
      {relation === "point-line" && <><path d="M72 218L222 218" stroke="#67e8f9" strokeWidth="8" strokeLinecap="round" /><circle cx="146" cy="218" r="9" fill="#fbbf24" /></>}
      {relation === "lines" && <><path d="M72 218L222 218" stroke="#67e8f9" strokeWidth="8" strokeLinecap="round" /><path d="M222 218L222 88" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" strokeDasharray="10 6" /><circle cx="222" cy="218" r="8" fill="#fbbf24" /></>}
      {relation === "line-plane" && <><path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".14" stroke="#67e8f9" strokeWidth="3" /><path d="M222 218L222 88" stroke="#fbbf24" strokeWidth="8" strokeLinecap="round" filter="url(#cube-glow)" /></>}
      {relation === "planes" && <><path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".22" stroke="#67e8f9" strokeWidth="4" /><path d="M142 248L292 248L292 118L142 118Z" fill="#fb7185" fillOpacity=".16" stroke="#fb7185" strokeWidth="4" strokeDasharray="8 5" /></>}
      </g>
      <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="15" fontWeight="800">
        <text x="368" y="232">A</text><text x="194" y="232">B</text><text x="194" y="82">C</text><text x="368" y="82">D</text>
        <text x="288" y="267">E</text><text x="124" y="267">F</text><text x="124" y="112">G</text><text x="288" y="112">H</text>
      </g>
    </svg>
  );
}

function RelationPanel({ relation }: { relation: Relation }) {
  const content: Record<Relation, { title: string; items: ReactNode[]; tip: string }> = {
    "point-line": {
      title: "Titik terletak pada atau di luar garis",
      items: [
        <>Jika titik <InlineMath math="P" /> dilalui garis <InlineMath math="g" />, maka <InlineMath math="P\in g" />.</>,
        <>Jika titik <InlineMath math="P" /> tidak dilalui garis <InlineMath math="g" />, maka <InlineMath math="P\notin g" />.</>,
        <>Melalui dua titik yang berbeda dapat dibuat tepat satu garis lurus.</>,
      ],
      tip: "Arahkan perhatian pada garis yang memuat titik. Jangan mengira dua titik pada bidang yang sama pasti terhubung oleh garis yang sama?",
    },
    "point-plane": {
      title: "Titik terletak pada atau di luar bidang",
      items: [
        <>Jika titik <InlineMath math="P" /> menjadi bagian bidang <InlineMath math="\alpha" />, maka <InlineMath math="P\in\alpha" />.</>,
        <>Jika tidak menjadi bagian bidang, maka <InlineMath math="P\notin\alpha" />.</>,
        <>Sebuah titik pada bidang dapat terletak pada satu garis yang juga terletak pada bidang itu.</>,
      ],
      tip: "Titik dapat ada pada bidang meski tidak terlihat sebagai titik sudut bangun.",
    },
    lines: {
      title: "Dua garis pada ruang",
      items: [
        <>Berpotongan: mempunyai tepat satu titik persekutuan.</>,
        <>Sejajar: sebidang dan tidak mempunyai titik persekutuan.</>,
        <>Bersilangan: tidak sebidang dan tidak mempunyai titik persekutuan.</>,
      ],
      tip: "Jika dua garis tidak berpotongan, jangan langsung menyebutnya sejajar. Pastikan keduanya sebidang.",
    },
    "line-plane": {
      title: "Garis terhadap bidang",
      items: [
        <>Terletak pada bidang: setiap titik pada garis berada di bidang itu.</>,
        <>Sejajar bidang: garis dan bidang tidak mempunyai titik persekutuan.</>,
        <>Memotong bidang: garis dan bidang mempunyai tepat satu titik persekutuan.</>,
      ],
      tip: "Titik tembus adalah titik potong tunggal garis dengan bidang.",
    },
    planes: {
      title: "Dua bidang pada ruang",
      items: [
        <>Berimpit: keduanya mempunyai semua titik yang sama.</>,
        <>Sejajar: tidak mempunyai titik persekutuan.</>,
        <>Berpotongan: mempunyai tepat satu garis persekutuan.</>,
      ],
      tip: "Perpotongan dua bidang selalu berupa garis, bukan berupa satu titik.",
    },
  };
  const current = content[relation];
  return (
    <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
      <p className="mb-3 text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">Kedudukan aktif</p>
      <h3 className="font-display text-xl font-extrabold text-white">{current.title}</h3>
      <ul className="mt-4 space-y-3">
        {current.items.map((item, index) => (
          <li key={index} className="flex gap-3 font-body text-sm leading-relaxed text-slate-200">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{item}
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-xl border border-amber-200/15 bg-amber-200/[.07] p-3 font-body text-xs leading-relaxed text-amber-50">
        <Lightbulb className="mr-2 inline h-4 w-4 text-amber-200" />{current.tip}
      </p>
    </div>
  );
}

function MiniCube({
  variant,
  label,
}: {
  variant: "point-line" | "point-plane" | "intersect" | "parallel" | "skew" | "line-plane" | "planes";
  label: string;
}) {
  return (
    <svg viewBox="0 0 280 210" role="img" aria-label={label} className="h-auto w-full">
      <g transform="translate(280 0) scale(-1 1)">
      <g fill="none" stroke="#94a3b8" strokeWidth="2">
        <path d="M44 154H178V54H44Z" />
        <path d="M44 154L88 174H222L178 154" />
        <path d="M178 154L222 174V74L178 54" />
        <path d="M44 54L88 74H222L178 54Z" strokeDasharray="5 5" />
        <path d="M44 154L88 174V74L44 54" strokeDasharray="5 5" />
        <path d="M88 174L222 174" strokeDasharray="5 5" />
      </g>
      {variant === "point-plane" && (
        <>
          <path d="M44 154H178V54H44Z" fill="#22d3ee" fillOpacity=".24" stroke="#67e8f9" strokeWidth="3" />
          <circle cx="44" cy="154" r="8" fill="#fbbf24" className="relation-pulse" />
        </>
      )}
      {variant === "point-line" && (
        <>
          <path d="M44 154H178" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" className="relation-pulse" />
          <circle cx="112" cy="154" r="8" fill="#fbbf24" />
        </>
      )}
      {variant === "intersect" && (
        <>
          <path d="M44 154H178" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
          <path d="M44 154L44 54" stroke="#fb7185" strokeWidth="7" strokeLinecap="round" className="relation-pulse" />
          <circle cx="44" cy="154" r="8" fill="#fbbf24" />
        </>
      )}
      {variant === "parallel" && (
        <>
          <path d="M44 154H178" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" className="relation-pulse" />
          <path d="M44 54H178" stroke="#a78bfa" strokeWidth="7" strokeLinecap="round" />
        </>
      )}
      {variant === "skew" && (
        <>
          <path d="M44 154H178" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
          <path d="M222 174V74" stroke="#fb7185" strokeWidth="7" strokeLinecap="round" strokeDasharray="8 5" className="relation-pulse" />
        </>
      )}
      {variant === "line-plane" && (
        <>
          <path d="M44 154H178V54H44Z" fill="#22d3ee" fillOpacity=".18" stroke="#67e8f9" strokeWidth="3" />
          <path d="M178 154V54" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" className="relation-pulse" />
          <circle cx="178" cy="154" r="8" fill="#fb7185" />
        </>
      )}
      {variant === "planes" && (
        <>
          <path d="M44 154H178V54H44Z" fill="#22d3ee" fillOpacity=".20" stroke="#67e8f9" strokeWidth="3" />
          <path d="M44 54L88 74H222L178 54Z" fill="#fb7185" fillOpacity=".16" stroke="#fb7185" strokeWidth="3" strokeDasharray="7 4" className="relation-pulse" />
        </>
      )}
      </g>
      <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="12" fontWeight="800">
        <text x="246" y="168">A</text><text x="100" y="168">B</text><text x="100" y="48">C</text><text x="246" y="48">D</text>
        <text x="200" y="188">E</text><text x="56" y="188">F</text><text x="56" y="68">G</text><text x="200" y="68">H</text>
      </g>
    </svg>
  );
}

function ExampleCard({ number, title, question, steps, answer, tone }: {
  number: number;
  title: string;
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
  tone: "cyan" | "violet" | "amber";
}) {
  const styles = {
    cyan: "border-cyan-200/20 bg-cyan-300/[.06]",
    violet: "border-violet-200/20 bg-violet-300/[.06]",
    amber: "border-amber-200/20 bg-amber-300/[.06]",
  };
  return (
    <article className={`overflow-hidden rounded-3xl border ${styles[tone]}`}>
      <div className="border-b border-white/10 px-5 py-4">
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-slate-400">Contoh {number}</p>
        <h3 className="mt-1 font-display text-lg font-extrabold text-white">{title}</h3>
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
        <p className="rounded-xl border border-emerald-200/15 bg-emerald-300/[.07] p-3 font-body text-sm font-bold text-emerald-100">{answer}</p>
      </div>
    </article>
  );
}

const SmaGeometriRuangKedudukanPage = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes shape-enter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes relation-pulse { 0%,100% { opacity: .55; filter: drop-shadow(0 0 0 transparent); } 50% { opacity: 1; filter: drop-shadow(0 0 7px #67e8f9); } }
        .shape-enter { animation: shape-enter .55s cubic-bezier(.2,.7,.2,1) both; }
        .relation-pulse { animation: relation-pulse 1.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; } }
      `}</style>
      <PageNavigation />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="shape-enter relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.97),rgba(16,22,43,.96)_58%,rgba(54,37,71,.9))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
          <div className="relative grid items-center gap-7 md:grid-cols-[1.08fr_.92fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Matematika · SMA</span>
                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-200">Geometri Ruang</span>
              </div>
              <p className="mb-2 font-body text-xs font-bold uppercase tracking-[.24em] text-amber-200">Kedudukan objek dalam ruang</p>
              <h1 className="max-w-2xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">Hai, <span className="text-cyan-200">Sobat Numatik</span>!</h1>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">
                Pahami titik, garis, dan bidang pada bangun ruang agar kamu bisa membaca struktur ruangan, menentukan posisi, dan membedakan garis sejajar, berpotongan, maupun bersilangan.
              </p>
            </div>
            <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#091528]/75 p-3">
              <CubeDiagram relation="point-plane" />
            </div>
          </div>
        </header>

        <div className="mb-10 grid gap-3 sm:grid-cols-5">
          {([
            ["01", "Unsur Ruang"],
            ["02", "Bidang Datar"],
            ["03", "Titik"],
            ["04", "Garis"],
            ["05", "Bidang"],
          ] as const).map(([number, label]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-[#101b2d]/75 px-3 py-3 text-center">
              <span className="mr-2 font-mono text-xs text-cyan-200">{number}</span><span className="font-body text-xs font-bold text-slate-200">{label}</span>
            </div>
          ))}
        </div>

        <div className="space-y-14">
          <section>
            <SectionHeading number="1.1" title="Unsur-unsur bangun ruang" description="Bangun ruang dibentuk oleh titik sebagai posisi, garis sebagai rusuk atau perpotongan sisi, serta bidang sebagai permukaan datar atau lengkung." />
            <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5 sm:p-6">
                <MiniCube variant="point-plane" label="Kubus lengkap menunjukkan titik, rusuk, sisi, dan diagonal" />
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Titik", "posisi tanpa ukuran"],
                    ["Garis", "lintasan lurus tak terbatas"],
                    ["Rusuk", "perpotongan dua sisi"],
                    ["Sisi", "permukaan pembatas"],
                    ["Diagonal sisi", "menghubungkan dua sudut pada sisi"],
                    ["Diagonal ruang", "menghubungkan sudut yang tidak sebidang"],
                  ].map(([name, detail]) => (
                    <div key={name} className="rounded-2xl border border-white/10 bg-[#091528]/75 p-4">
                      <p className="font-display text-sm font-extrabold text-cyan-100">{name}</p>
                      <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">{detail}</p>
                    </div>
                  ))}
                </div>
              </article>
              <article className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <p className="font-body text-sm leading-relaxed text-slate-200">
                  Pada kubus <InlineMath math="ABCD.EFGH" />, bidang datar pembatas meliputi <InlineMath math="ABCD" />, <InlineMath math="EFGH" />, <InlineMath math="ABFE" />, <InlineMath math="BCGF" />, <InlineMath math="CDHG" />, dan <InlineMath math="DAEH" />.
                </p>
                <Formula label="Contoh unsur pada kubus">
                  <BlockMath math="\text{rusuk: }AB,\ BC,\ \ldots;\qquad \text{diagonal sisi: }AC,\ BD,\ldots" />
                </Formula>
                <p className="mt-3 font-body text-xs leading-relaxed text-slate-400">Kubus mempunyai 6 sisi, 12 rusuk, 8 titik sudut, 12 diagonal sisi, dan 4 diagonal ruang.</p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="1.2" title="Bidang datar" description="Bidang datar adalah permukaan rata yang dibatasi oleh garis, kurva, atau gabungan keduanya. Pada bangun ruang, bidang dapat dibentuk dari sisi, irisan, atau dua garis yang sebidang." />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Segi empat", "ABCD pada balok", "#22d3ee", "M50 50H150V115H50Z"],
                ["Lingkaran", "alas tabung atau kerucut", "#34d399", "M50 82C50 47 150 47 150 82C150 117 50 117 50 82Z"],
                ["Segitiga", "sisi tegak limas", "#fbbf24", "M100 35L40 125H160Z"],
                ["Segi banyak", "permukaan prisma", "#c4b5fd", "M100 28L150 58L140 118L60 118L50 58Z"],
              ].map(([name, detail, color, path]) => (
                <div key={name} className="rounded-2xl border border-white/10 bg-[#101b2d]/90 p-4">
                  <svg viewBox="0 0 200 150" role="img" aria-label={`Ilustrasi bidang datar ${name}`} className="mb-3 h-28 w-full rounded-xl border border-white/10 bg-[#091528]/75">
                    <path d={path} fill={color} fillOpacity=".28" stroke={color} strokeWidth="4" className="relation-pulse" />
                  </svg>
                  <p className="font-display text-base font-extrabold text-white">{name}</p>
                  <p className="mt-1 font-body text-xs text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="1.3" title="Hubungan titik, garis, dan bidang" description="Kelima bentuk kedudukan berikut disusun lengkap ke bawah agar mudah dibaca sebagai satu rangkaian materi." />
            <div className="space-y-4">
              {(Object.keys(relationLabels) as Relation[]).map((key, index) => (
                <article key={key} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1526]/75">
                  <div className="border-b border-white/10 px-5 py-4">
                    <p className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-300">Kedudukan {index + 1}</p>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-white">{relationLabels[key]}</h3>
                  </div>
                  <div className="grid gap-4 p-4 lg:grid-cols-[1.1fr_.9fr]">
                    <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3">
                      <CubeDiagram relation={key} />
                    </div>
                    <RelationPanel relation={key} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="1.4" title="Kedudukan titik dan garis pada bidang" description="Perhatikan apakah titik dilalui garis dan apakah garis seluruhnya terletak pada suatu bidang." />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-3xl border border-cyan-200/15 bg-cyan-300/[.05] p-5">
                <p className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">Titik pada garis atau di luar garis</p>
                <MiniCube variant="point-line" label="Animasi titik yang terletak pada garis kubus" />
                <Formula label="Notasi"><BlockMath math="P\in g \quad\text{atau}\quad P\notin g" /></Formula>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">Melalui dua titik yang berbeda selalu dapat dibuat satu garis. Sebaliknya, sebuah titik di luar garis tidak dilalui oleh garis itu.</p>
              </article>
              <article className="rounded-3xl border border-violet-200/15 bg-violet-300/[.05] p-5">
                <p className="text-[10px] font-black uppercase tracking-[.18em] text-violet-200">Titik pada bidang atau di luar bidang</p>
                <MiniCube variant="point-plane" label="Animasi titik yang terletak pada bidang kubus" />
                <Formula label="Notasi"><BlockMath math="P\in\alpha \quad\text{atau}\quad P\notin\alpha" /></Formula>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">Pada kubus, titik <InlineMath math="D" /> terletak pada bidang <InlineMath math="ABCD" />. Titik <InlineMath math="D" /> tidak terletak pada bidang <InlineMath math="BCGF" />.</p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="1.5" title="Kedudukan dua garis dalam ruang" description="Ada tiga kemungkinan kedudukan dua garis: berpotongan, sejajar, atau bersilangan." />
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ["Berpotongan", "Memiliki tepat satu titik persekutuan", "AB dan AD pada bidang ABCD", "intersect" as const],
                ["Sejajar", "Sebidang dan tidak bertemu", "AB dan CD pada bidang ABCD", "parallel" as const],
                ["Bersilangan", "Tidak sebidang dan tidak bertemu", "AB dan CG pada kubus", "skew" as const],
              ].map(([title, detail, example, variant]: [string, string, string, "intersect" | "parallel" | "skew"]) => (
                <article key={title} className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                  <MousePointer2 className="mb-3 h-5 w-5 text-cyan-200" />
                  <MiniCube variant={variant} label={`Ilustrasi dua garis ${title.toLowerCase()}`} />
                  <h3 className="font-display text-lg font-extrabold text-white">{title}</h3>
                  <p className="mt-2 font-body text-sm text-slate-300">{detail}</p>
                  <p className="mt-3 rounded-xl bg-white/[.04] px-3 py-2 font-body text-xs text-cyan-100">{example}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="1.6" title="Kedudukan garis dan bidang dalam ruang" description="Garis dapat menembus bidang pada satu titik, sejajar bidang, atau seluruhnya terletak pada bidang." />
            <Formula label="Klasifikasi"><BlockMath math="g\subset\alpha,\qquad g\parallel\alpha,\qquad g\cap\alpha=\{T\}" /></Formula>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                ["Terletak", "Semua titik garis menjadi titik pada bidang", "EF terletak pada bidang EFGH"],
                ["Sejajar", "Tidak ada titik persekutuan", "AB sejajar bidang CDHG"],
                ["Memotong", "Ada satu titik tembus", "EC memotong bidang PQRS"],
              ].map(([title, detail, example]) => (
                <article key={title} className="rounded-2xl border border-cyan-200/15 bg-cyan-300/[.05] p-4">
                  <h3 className="font-display text-base font-extrabold text-cyan-100">{title}</h3>
                  <MiniCube variant="line-plane" label={`Ilustrasi garis ${title.toLowerCase()} pada bidang`} />
                  <p className="mt-2 font-body text-sm leading-relaxed text-slate-300">{detail}</p>
                  <p className="mt-2 font-body text-xs text-amber-100">{example}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="1.7" title="Kedudukan dua bidang dalam ruang" description="Dua bidang dapat berimpit, sejajar, atau berpotongan. Perpotongan dua bidang bukan titik: bentuk persekutuannya adalah garis." />
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Berimpit", "Memiliki semua titik yang sama", "\\alpha=\\beta", "planes" as const],
                ["Sejajar", "Tidak memiliki titik persekutuan", "\\alpha\\parallel\\beta", "planes" as const],
                ["Berpotongan", "Memiliki satu garis persekutuan", "\\alpha\\cap\\beta=g", "planes" as const],
              ].map(([title, detail, formula, variant]: [string, string, string, "planes"]) => (
                <article key={title} className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                  <h3 className="font-display text-lg font-extrabold text-white">{title}</h3>
                  <MiniCube variant={variant} label={`Ilustrasi dua bidang ${title.toLowerCase()}`} />
                  <p className="mt-2 font-body text-sm text-slate-300">{detail}</p>
                  <Formula><BlockMath math={formula} /></Formula>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="Contoh" title="Contoh kedudukan pada bangun ruang" description="Gunakan nama sisi dan rusuk pada kubus sebagai acuan, lalu cek sebidang atau tidak sebelum menentukan kedudukan." />
            <div className="grid gap-4 lg:grid-cols-2">
              <ExampleCard
                number={1}
                title="Menentukan titik, garis, dan bidang"
                tone="cyan"
                question={<>Pada kubus <InlineMath math="PQRS.TUVW" />, tentukan kedudukan titik, rusuk, dan bidang pada bagian yang ditanyakan.</>}
                steps={[
                  <>Titik <InlineMath math="P,Q,R,S,T,U,V,W" /> berada pada balok itu sebagai titik sudut.</>,
                  <>Rusuk yang terletak pada bidang <InlineMath math="PQRS" /> adalah <InlineMath math="PQ,QR,RS,SP" />.</>,
                  <>Garis yang memotong bidang <InlineMath math="TUVW" /> misalnya <InlineMath math="PT,QU,RV,SW" />.</>,
                  <>Titik <InlineMath math="P" /> terletak pada bidang <InlineMath math="PQRS" />, tetapi titik <InlineMath math="T" /> tidak terletak pada bidang itu.</>,
                ]}
                answer={<>Titik P termuat pada bidang PQRS; PT memotong bidang TUVW; PQ, QR, RS, dan SP terletak pada bidang PQRS.</>}
              />
              <ExampleCard
                number={2}
                title="Kedudukan garis pada bidang"
                tone="violet"
                question={<>Pada kubus <InlineMath math="ABCD.EFGH" />, tentukan garis yang terletak pada bidang <InlineMath math="EFGH" />, memotong bidang itu, dan sejajar bidang itu.</>}
                steps={[
                  <>Garis pada bidang atas adalah <InlineMath math="EF,FG,GH,HE" />.</>,
                  <>Garis tegak yang menghubungkan alas dan atas, seperti <InlineMath math="AE, BF, CG, DH" />, memotong bidang atas.</>,
                  <>Garis <InlineMath math="AB, BC, CD, DA" /> pada bidang alas sejajar terhadap bidang atas <InlineMath math="EFGH" />.</>,
                ]}
                answer={<>EF/FG/GH/HE terletak pada EFGH; AE/BF/CG/DH memotong EFGH; AB/BC/CD/DA sejajar EFGH.</>}
              />
            </div>
          </section>

          <section>
            <SectionHeading number="Latihan" title="Tiga soal untuk menguji pemahaman" description="Mulai dari identifikasi langsung, lanjutkan ke penalaran dua garis, lalu gabungkan beberapa kedudukan pada satu bangun." />
            <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
              {[
                {
                  level: "Mudah",
                  color: "emerald",
                  question: <>Pada kubus <InlineMath math="ABCD.EFGH" />, sebutkan kedudukan titik <InlineMath math="D" /> terhadap bidang <InlineMath math="ABCD" />.</>,
                  answer: <>Titik <InlineMath math="D" /> terletak pada bidang <InlineMath math="ABCD" /> karena <InlineMath math="D" /> adalah salah satu titik sudut bidang itu.</>,
                },
                {
                  level: "Sedang",
                  color: "cyan",
                  question: <>Pada balok <InlineMath math="PQRS.TUVW" />, tentukan kedudukan garis <InlineMath math="PQ" /> terhadap garis <InlineMath math="TW" /> dan garis <InlineMath math="SR" />.</>,
                  answer: <>PQ bersilangan dengan TW karena tidak sebidang, sedangkan PQ sejajar SR karena keduanya sejajar arah dan sebidang pada bidang PQRS.</>,
                },
                {
                  level: "Sulit",
                  color: "rose",
                  question: <>Pada kubus <InlineMath math="ABCD.EFGH" />, tentukan kedudukan bidang <InlineMath math="ACGE" /> terhadap bidang <InlineMath math="BDHF" />.</>,
                  answer: <>Kedua bidang berpotongan pada garis yang menghubungkan titik potong diagonal alas dan atap, sehingga perpotongannya berupa garis.</>,
                },
              ].map((item) => (
                <article key={item.level} className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                  <p className={`text-[10px] font-black uppercase tracking-[.18em] ${item.color === "emerald" ? "text-emerald-200" : item.color === "cyan" ? "text-cyan-200" : "text-rose-200"}`}>{item.level}</p>
                  <p className="mt-3 font-body text-sm leading-relaxed text-slate-100">{item.question}</p>
                  <p className={`mt-4 rounded-xl border p-3 font-body text-xs leading-relaxed ${item.color === "emerald" ? "border-emerald-200/15 bg-emerald-300/[.07] text-emerald-50" : item.color === "cyan" ? "border-cyan-200/15 bg-cyan-300/[.07] text-cyan-50" : "border-rose-200/15 bg-rose-300/[.07] text-rose-50"}`}>
                    <strong>Pembahasan:</strong> {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200">
              <Sparkles className="h-4 w-4" /><p className="font-body text-xs font-black uppercase tracking-[.2em]">Tips dan trik</p>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">Cara cepat membaca kedudukan</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                ["1. Temukan bidang acuan.", "Lingkari nama sisi atau bidang yang disebut soal."],
                ["2. Tandai titik sudut.", "Titik pada bidang selalu menjadi salah satu titik sudut atau titik pada garis bidang."],
                ["3. Cek sebidang.", "Garis sejajar harus memiliki bidang yang sama; jika tidak, kemungkinan bersilangan."],
                ["4. Bedakan garis dan bidang.", "Garis memotong bidang di satu titik; dua bidang berpotongan pada satu garis."],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-[#0b1424]/75 p-4">
                  <p className="font-display text-sm font-extrabold text-cyan-100">{title}</p>
                  <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
              <Target className="h-5 w-5 shrink-0 text-amber-200" />
              <p className="font-body text-sm leading-relaxed text-amber-50">Bawa pulang rumus keputusan: cocokkan objek, pastikan sebidang, lalu hitung jumlah titik atau garis persekutuan.</p>
              <ArrowRight className="ml-auto hidden h-5 w-5 text-amber-200 sm:block" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaGeometriRuangKedudukanPage;
