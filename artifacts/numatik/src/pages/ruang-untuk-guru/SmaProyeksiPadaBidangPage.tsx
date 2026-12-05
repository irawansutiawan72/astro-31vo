import { useState, type ReactNode } from "react";
import { ArrowRight, Check, Lightbulb, MousePointer2, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

type ProjectionMode = "point-line" | "point-plane" | "line-line" | "line-plane" | "plane-plane";

const modeLabels: Record<ProjectionMode, string> = {
  "point-line": "Titik ke Garis",
  "point-plane": "Titik ke Bidang",
  "line-line": "Garis ke Garis",
  "line-plane": "Garis ke Bidang",
  "plane-plane": "Bidang ke Bidang",
};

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

function ProjectionCube({ mode, animated = true }: { mode: ProjectionMode; animated?: boolean }) {
  return (
    <svg viewBox="0 0 440 330" role="img" aria-label={`Ilustrasi proyeksi ${modeLabels[mode]} pada kubus`} className="h-auto w-full">
      <defs>
        <marker id="projection-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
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

        {mode === "point-line" && (
          <>
            <path d="M72 218L222 218" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
            <path d="M147 105L147 218" stroke="#fbbf24" strokeWidth="6" strokeDasharray="9 7" markerEnd="url(#projection-arrow)" className={animated ? "projection-pulse" : ""} />
            <circle cx="147" cy="105" r="9" fill="#fb7185" />
            <circle cx="147" cy="218" r="7" fill="#fbbf24" />
          </>
        )}
        {mode === "point-plane" && (
          <>
            <path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".16" stroke="#67e8f9" strokeWidth="3" />
            <path d="M147 105L147 218" stroke="#fbbf24" strokeWidth="6" strokeDasharray="9 7" markerEnd="url(#projection-arrow)" className={animated ? "projection-pulse" : ""} />
            <circle cx="147" cy="105" r="9" fill="#fb7185" />
            <circle cx="147" cy="218" r="7" fill="#fbbf24" />
          </>
        )}
        {mode === "line-line" && (
          <>
            <path d="M72 218L222 218" stroke="#67e8f9" strokeWidth="8" strokeLinecap="round" />
            <path d="M72 88L222 88" stroke="#fb7185" strokeWidth="6" strokeDasharray="11 7" strokeLinecap="round" />
            <path d="M147 88L147 218" stroke="#fbbf24" strokeWidth="6" strokeDasharray="9 7" markerEnd="url(#projection-arrow)" className={animated ? "projection-pulse" : ""} />
          </>
        )}
        {mode === "line-plane" && (
          <>
            <path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".16" stroke="#67e8f9" strokeWidth="3" />
            <path d="M72 88L222 88" stroke="#fb7185" strokeWidth="7" strokeLinecap="round" />
            <path d="M147 88L147 218" stroke="#fbbf24" strokeWidth="6" strokeDasharray="9 7" markerEnd="url(#projection-arrow)" className={animated ? "projection-pulse" : ""} />
            <path d="M72 218L222 218" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" />
          </>
        )}
        {mode === "plane-plane" && (
          <>
            <path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".18" stroke="#67e8f9" strokeWidth="3" />
            <path d="M72 88L142 118L292 118L222 88Z" fill="#fb7185" fillOpacity=".16" stroke="#fb7185" strokeWidth="3" strokeDasharray="7 5" />
            <path d="M147 105L147 218" stroke="#fbbf24" strokeWidth="6" strokeDasharray="9 7" markerEnd="url(#projection-arrow)" className={animated ? "projection-pulse" : ""} />
          </>
        )}
      </g>
      <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="15" fontWeight="800">
        <text x="368" y="232">A</text><text x="194" y="232">B</text><text x="194" y="82">C</text><text x="368" y="82">D</text>
        <text x="288" y="267">E</text><text x="124" y="267">F</text><text x="124" y="112">G</text><text x="288" y="112">H</text>
      </g>
    </svg>
  );
}

function ExampleCard({ number, title, question, result, tone }: {
  number: number;
  title: string;
  question: ReactNode;
  result: ReactNode;
  tone: "cyan" | "violet" | "emerald" | "amber" | "rose";
}) {
  const styles = {
    cyan: "border-cyan-200/20 bg-cyan-300/[.06]",
    violet: "border-violet-200/20 bg-violet-300/[.06]",
    emerald: "border-emerald-200/20 bg-emerald-300/[.06]",
    amber: "border-amber-200/20 bg-amber-300/[.06]",
    rose: "border-rose-200/20 bg-rose-300/[.06]",
  };
  return (
    <article className={`overflow-hidden rounded-3xl border ${styles[tone]}`}>
      <div className="border-b border-white/10 px-5 py-4">
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-slate-400">Contoh {number}</p>
        <h3 className="mt-1 font-display text-lg font-extrabold text-white">{title}</h3>
      </div>
      <div className="space-y-4 p-5">
        <p className="font-body text-sm leading-relaxed text-slate-100">{question}</p>
        <p className="rounded-xl border border-emerald-200/15 bg-emerald-300/[.07] p-3 font-body text-sm font-bold text-emerald-100">{result}</p>
      </div>
    </article>
  );
}

const SmaProyeksiPadaBidangPage = () => {
  const [mode, setMode] = useState<ProjectionMode>("point-line");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes projection-enter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes projection-pulse { 0%,100% { opacity:.55; } 50% { opacity:1; filter:drop-shadow(0 0 8px #fbbf24); } }
        .projection-enter { animation:projection-enter .55s cubic-bezier(.2,.7,.2,1) both; }
        .projection-pulse { animation:projection-pulse 1.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { *,*::before,*::after { animation-duration:.01ms !important; } }
      `}</style>
      <PageNavigation />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="projection-enter relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.97),rgba(16,22,43,.96)_58%,rgba(54,37,71,.9))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
          <div className="relative grid items-center gap-7 md:grid-cols-[1.08fr_.92fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Matematika · SMA</span>
                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-200">Geometri Ruang</span>
              </div>
              <p className="mb-2 font-body text-xs font-bold uppercase tracking-[.24em] text-amber-200">Proyeksi pada bangun ruang</p>
              <h1 className="max-w-2xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">Hai, <span className="text-cyan-200">Sobat Numatik</span>!</h1>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">
                Proyeksi membantu membaca bayangan tegak dari titik, garis, atau bidang ke objek lain. Materi ini sangat penting untuk menentukan jarak dan sudut pada bangun ruang.
              </p>
            </div>
            <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#091528]/75 p-3">
              <ProjectionCube mode="point-plane" />
            </div>
          </div>
        </header>

        <nav className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Jenis proyeksi">
          {[
            ["01", "Titik ke Garis"],
            ["02", "Titik ke Bidang"],
            ["03", "Garis ke Garis"],
            ["04", "Garis ke Bidang"],
            ["05", "Bidang ke Bidang"],
          ].map(([number, label]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-[#101b2d]/75 px-3 py-3 text-center">
              <span className="mr-2 font-mono text-xs text-cyan-200">{number}</span>
              <span className="font-body text-xs font-bold text-slate-200">{label}</span>
            </div>
          ))}
        </nav>

        <div className="space-y-14">
          <section>
            <SectionHeading number="1" title="Pengertian proyeksi" description="Proyeksi dapat dipandang sebagai pencerminan tegak dari sebuah objek geometri ke objek geometri lain yang menjadi tempat bayangannya." />
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Proyeksian", "Benda yang diproyeksikan: titik, garis, atau bidang.", "cyan"],
                ["Hasil Proyeksian", "Bentuk bayangan yang terbentuk pada proyeksitor.", "violet"],
                ["Proyeksitor", "Tempat proyeksi: titik, garis, atau bidang.", "amber"],
              ].map(([title, detail, tone]) => (
                <article key={title} className={`rounded-3xl border p-5 ${tone === "cyan" ? "border-cyan-200/20 bg-cyan-300/[.06]" : tone === "violet" ? "border-violet-200/20 bg-violet-300/[.06]" : "border-amber-200/20 bg-amber-300/[.06]"}`}>
                  <MousePointer2 className="mb-3 h-5 w-5 text-cyan-200" />
                  <h3 className="font-display text-lg font-extrabold text-white">{title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-slate-300">{detail}</p>
                </article>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-cyan-200/15 bg-cyan-300/[.06] p-5">
              <Formula math="PP'= \text{garis penghubung},\qquad PP'\perp \text{proyeksitor}" label="Syarat utama" />
              <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                Setiap titik pada proyeksian dipindahkan mengikuti arah tegak lurus menuju proyeksitor. Bentuk hasil mengikuti jenis objek yang diproyeksikan: titik menghasilkan titik, garis menghasilkan garis, dan bidang menghasilkan bidang.
              </p>
            </div>
          </section>

          <section>
            <SectionHeading number="2" title="Titik ke garis" description="Titik diproyeksikan ke garis dengan menarik ruas tegak lurus dari titik ke garis. Titik potongnya menjadi hasil proyeksi." />
            <div className="grid gap-4 md:grid-cols-[1.05fr_.95fr]">
              <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3"><ProjectionCube mode="point-line" /></div>
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <Formula math="P\rightarrow g,\qquad R=\operatorname{proj}_{g}(P),\qquad PR\perp g" label="Proyeksi titik ke garis" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">Jika titik <InlineMath math="P" /> diproyeksikan ke segmen garis <InlineMath math="AB" />, titik <InlineMath math="R" /> pada <InlineMath math="AB" /> adalah hasil proyeksi apabila <InlineMath math="PR\perp AB" />.</p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="3" title="Titik ke bidang" description="Untuk memindahkan titik ke bidang, tarik ruas tegak lurus dari titik menuju bidang. Kaki tegak lurus menjadi hasil proyeksi." />
            <div className="grid gap-4 md:grid-cols-[.95fr_1.05fr]">
              <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
                <Formula math="P\rightarrow V,\qquad R=\operatorname{proj}_{V}(P),\qquad PR\perp V" label="Proyeksi titik ke bidang" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">Titik <InlineMath math="P" /> menjadi proyeksian, bidang <InlineMath math="V" /> menjadi proyeksitor, dan titik <InlineMath math="R" /> pada bidang adalah hasil proyeksinya.</p>
              </article>
              <div className="rounded-3xl border border-violet-200/15 bg-[#091528]/90 p-3"><ProjectionCube mode="point-plane" /></div>
            </div>
          </section>

          <section>
            <SectionHeading number="4" title="Garis ke garis" description="Setiap titik ujung garis diproyeksikan tegak lurus ke garis sasaran. Himpunan bayangannya membentuk segmen garis baru." />
            <div className="grid gap-4 md:grid-cols-[1.05fr_.95fr]">
              <div className="rounded-3xl border border-amber-200/15 bg-[#091528]/90 p-3"><ProjectionCube mode="line-line" /></div>
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
                <Formula math="\operatorname{proj}_{g}(AB)=PR,\qquad AP\perp g,\ BP\perp g" label="Proyeksi garis ke garis" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">Jika segmen <InlineMath math="AB" /> diproyeksikan ke garis <InlineMath math="g" />, hasilnya adalah segmen <InlineMath math="PR" /> yang seluruhnya terletak pada <InlineMath math="g" />.</p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="5" title="Garis ke bidang" description="Proyeksi garis ke bidang diperoleh dengan memproyeksikan titik-titik pada garis secara tegak lurus. Bayangannya umumnya berupa garis." />
            <div className="grid gap-4 md:grid-cols-[.95fr_1.05fr]">
              <article className="rounded-3xl border border-emerald-200/20 bg-emerald-300/[.06] p-5">
                <Formula math="\operatorname{proj}_{V}(AB)=PR,\qquad \text{AP dan BR tegak lurus }V" label="Proyeksi garis ke bidang" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">Segmen <InlineMath math="AB" /> adalah proyeksian, bidang <InlineMath math="V" /> adalah proyeksitor, dan segmen <InlineMath math="PR" /> pada bidang adalah hasil proyeksi.</p>
              </article>
              <div className="rounded-3xl border border-emerald-200/15 bg-[#091528]/90 p-3"><ProjectionCube mode="line-plane" /></div>
            </div>
          </section>

          <section>
            <SectionHeading number="6" title="Bidang ke bidang" description="Setiap titik pada bidang pertama diproyeksikan tegak lurus ke bidang kedua. Hasilnya berupa bidang yang sesuai pada bidang sasaran." />
            <div className="grid gap-4 md:grid-cols-[1.05fr_.95fr]">
              <div className="rounded-3xl border border-rose-200/15 bg-[#091528]/90 p-3"><ProjectionCube mode="plane-plane" /></div>
              <article className="rounded-3xl border border-rose-200/20 bg-rose-300/[.06] p-5">
                <Formula math="\operatorname{proj}_{W}(V)=Y" label="Proyeksi bidang ke bidang" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">Bidang <InlineMath math="V" /> adalah proyeksian, bidang <InlineMath math="W" /> adalah proyeksitor, dan bidang <InlineMath math="Y" /> pada <InlineMath math="W" /> adalah hasil proyeksi. Garis penghubung titik dan bayangannya tegak lurus terhadap <InlineMath math="W" />.</p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="Lab" title="Studio proyeksi interaktif" description="Pilih salah satu jenis proyeksi dan amati objek serta garis tegak lurus yang menunjukkan arah pencerminan." />
            <div className="grid gap-4 lg:grid-cols-[.85fr_1.15fr]">
              <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(modeLabels) as ProjectionMode[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => { playPopSound(); setMode(key); }}
                      aria-pressed={mode === key}
                      className={`rounded-full border px-3 py-2 font-body text-xs font-bold transition ${mode === key ? "border-cyan-200 bg-cyan-300/20 text-cyan-100" : "border-white/10 bg-white/[.04] text-slate-300 hover:border-cyan-200/40"}`}
                    >
                      {modeLabels[key]}
                    </button>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Proyeksi aktif</p>
                  <p className="mt-2 font-display text-xl font-black text-white">{modeLabels[mode]}</p>
                  <p className="mt-2 font-body text-xs leading-relaxed text-amber-50">Garis kuning putus-putus menunjukkan arah tegak lurus menuju proyeksitor.</p>
                </div>
              </div>
              <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3"><ProjectionCube mode={mode} /></div>
            </div>
          </section>

          <section>
            <SectionHeading number="Contoh" title="Lima contoh pada kubus" description="Contoh berikut mengikuti urutan sumber dan menggunakan kubus ABCD.EFGH sebagai acuan." />
            <div className="grid gap-4 md:grid-cols-2">
              <ExampleCard
                number={1}
                title="Titik A ke garis HF"
                tone="cyan"
                question={<>Pada kubus <InlineMath math="ABCD.EFGH" />, cari bayangan titik <InlineMath math="A" /> pada garis <InlineMath math="HF" />.</>}
                result={<>Tarik ruas tegak lurus dari <InlineMath math="A" /> ke garis <InlineMath math="HF" />. Titik potongnya adalah titik <InlineMath math="R" />, sehingga hasil proyeksi adalah <InlineMath math="R" />.</>}
              />
              <ExampleCard
                number={2}
                title="Titik A ke bidang HDC"
                tone="violet"
                question={<>Pada kubus yang sama, tentukan proyeksi titik <InlineMath math="A" /> terhadap bidang <InlineMath math="HDC" />.</>}
                result={<>Ruas <InlineMath math="AD" /> tegak lurus bidang <InlineMath math="HDC" /> pada titik <InlineMath math="D" />. Jadi, hasil proyeksi titik <InlineMath math="A" /> adalah titik <InlineMath math="D" />.</>}
              />
              <ExampleCard
                number={3}
                title="Garis AH ke garis AD"
                tone="emerald"
                question={<>Tentukan proyeksi garis <InlineMath math="AH" /> pada garis <InlineMath math="AD" />.</>}
                result={<>Proyeksi titik <InlineMath math="A" /> tetap <InlineMath math="A" />, sedangkan proyeksi <InlineMath math="H" /> pada <InlineMath math="AD" /> adalah <InlineMath math="D" />. Hasilnya adalah segmen garis <InlineMath math="AD" />.</>}
              />
              <ExampleCard
                number={4}
                title="Garis AE ke bidang AFH"
                tone="amber"
                question={<>Tentukan proyeksi garis <InlineMath math="AE" /> pada bidang <InlineMath math="AFH" />.</>}
                result={<>Dengan memproyeksikan titik-titik ujung <InlineMath math="AE" /> secara tegak lurus terhadap bidang <InlineMath math="AFH" />, hasilnya adalah garis <InlineMath math="AP" />, dengan <InlineMath math="P" /> sebagai titik hasil pada bidang tersebut.</>}
              />
              <div className="md:col-span-2">
                <ExampleCard
                  number={5}
                  title="Bidang AFH ke bidang ABCD"
                  tone="rose"
                  question={<>Tentukan proyeksi bidang <InlineMath math="AFH" /> terhadap bidang <InlineMath math="ABCD" />.</>}
                  result={<>Bayangan titik-titik pada bidang <InlineMath math="AFH" /> membentuk segitiga <InlineMath math="ABD" /> pada bidang <InlineMath math="ABCD" />. Jadi, hasil proyeksinya adalah bidang <InlineMath math="ABD" />.</>}
                />
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="Latihan" title="Tiga soal proyeksi" description="Kerjakan mulai dari identifikasi hasil proyeksi sampai menentukan jenis proyeksinya." />
            <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
              {[
                {
                  level: "Mudah",
                  tone: "emerald",
                  question: <>Pada kubus <InlineMath math="ABCD.EFGH" />, titik <InlineMath math="A" /> diproyeksikan tegak lurus ke garis <InlineMath math="BC" />. Apa nama objek hasilnya?</>,
                  answer: <>Hasilnya adalah sebuah titik pada garis <InlineMath math="BC" />, yaitu titik yang diperoleh dari perpotongan garis tegak lurus melalui <InlineMath math="A" />.</>,
                },
                {
                  level: "Sedang",
                  tone: "cyan",
                  question: <>Garis <InlineMath math="AE" /> diproyeksikan ke bidang <InlineMath math="ABCD" />. Tentukan hasil proyeksinya dan jenis bayangannya.</>,
                  answer: <>Karena titik <InlineMath math="A" /> tetap pada alas dan <InlineMath math="E" /> diproyeksikan ke titik <InlineMath math="B" /> pada kubus yang digunakan, hasilnya berupa segmen garis pada bidang alas.</>,
                },
                {
                  level: "Sulit",
                  tone: "rose",
                  question: <>Bidang <InlineMath math="EFGH" /> diproyeksikan tegak lurus ke bidang <InlineMath math="ABCD" /> pada kubus tegak. Bentuk apakah hasil proyeksi tersebut?</>,
                  answer: <>Bidang atas diproyeksikan ke bidang alas dengan arah tegak lurus. Jika pusat dan orientasinya sejajar, hasilnya adalah persegi <InlineMath math="ABCD" />.</>,
                },
              ].map((item) => (
                <article key={item.level} className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                  <p className={`text-[10px] font-black uppercase tracking-[.18em] ${item.tone === "emerald" ? "text-emerald-200" : item.tone === "cyan" ? "text-cyan-200" : "text-rose-200"}`}>{item.level}</p>
                  <p className="mt-3 font-body text-sm leading-relaxed text-slate-100">{item.question}</p>
                  <p className={`mt-4 rounded-xl border p-3 font-body text-xs leading-relaxed ${item.tone === "emerald" ? "border-emerald-200/15 bg-emerald-300/[.07] text-emerald-50" : item.tone === "cyan" ? "border-cyan-200/15 bg-cyan-300/[.07] text-cyan-50" : "border-rose-200/15 bg-rose-300/[.07] text-rose-50"}`}>
                    <strong>Pembahasan:</strong> {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200">
              <Sparkles className="h-4 w-4" />
              <p className="font-body text-xs font-black uppercase tracking-[.2em]">Tips dan trik</p>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">Cara cepat memproyeksikan</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                ["1. Tentukan tiga peran", "Tandai proyeksian, hasil proyeksi, dan proyeksitor."],
                ["2. Selalu cek ketegaklurusan", "Garis penghubung titik dengan hasilnya harus tegak lurus terhadap sasaran."],
                ["3. Bayangkan titik-titik ujung", "Untuk proyeksi garis, cukup proyeksikan ujung-ujungnya dahulu."],
                ["4. Gunakan bidang pembantu", "Untuk proyeksi bidang, fokus pada titik sudut atau garis bantu yang terbentuk."],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-[#0b1424]/75 p-4">
                  <p className="font-display text-sm font-extrabold text-cyan-100">{title}</p>
                  <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
              <Target className="h-5 w-5 shrink-0 text-amber-200" />
              <p className="font-body text-sm leading-relaxed text-amber-50">Bawa pulang pertanyaan kunci: objek mana yang diproyeksikan, objek mana yang menjadi sasaran, dan apakah penghubungnya tegak lurus?</p>
              <ArrowRight className="ml-auto hidden h-5 w-5 text-amber-200 sm:block" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaProyeksiPadaBidangPage;
