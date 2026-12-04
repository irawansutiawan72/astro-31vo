import { useState, type ReactNode } from "react";
import { ArrowRight, Check, Lightbulb, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

type LabMode = "parallel-lines" | "line-plane";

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

function BoxSvg({ mode, highlighted = false }: { mode: LabMode; highlighted?: boolean }) {
  return (
    <svg viewBox="0 0 440 330" role="img" aria-label={mode === "parallel-lines" ? "Kubus dengan dua garis sejajar" : "Kubus dengan garis sejajar terhadap bidang"} className="h-auto w-full">
      <defs>
        <marker id="arrow-teal" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#67e8f9" /></marker>
        <marker id="arrow-yellow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#fbbf24" /></marker>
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
        {mode === "parallel-lines" ? (
          <>
            <path d="M72 218L222 218" stroke="#67e8f9" strokeWidth="8" strokeLinecap="round" markerEnd="url(#arrow-teal)" />
            <path d="M72 88L222 88" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" strokeDasharray="10 6" markerEnd="url(#arrow-teal)" />
            <path d="M147 218L147 88" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" markerEnd="url(#arrow-yellow)" className="distance-pulse" />
            <circle cx="147" cy="218" r="7" fill="#fb7185" /><circle cx="147" cy="88" r="7" fill="#fbbf24" />
          </>
        ) : (
          <>
            <path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".18" stroke="#67e8f9" strokeWidth="3" />
            <path d="M72 218L222 218" stroke="#fb7185" strokeWidth="8" strokeLinecap="round" />
            <path d="M147 218L147 88" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" markerEnd="url(#arrow-yellow)" className="distance-pulse" />
            <circle cx="147" cy="218" r="7" fill="#fb7185" /><circle cx="147" cy="88" r="7" fill="#fbbf24" />
          </>
        )}
      </g>
      {highlighted && <rect x="12" y="12" width="416" height="306" rx="24" fill="none" stroke="#fbbf24" strokeOpacity=".22" strokeWidth="4" />}
      <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="15" fontWeight="800">
        <text x="368" y="232">A</text><text x="194" y="232">B</text><text x="194" y="82">C</text><text x="368" y="82">D</text>
        <text x="288" y="267">E</text><text x="124" y="267">F</text><text x="124" y="112">G</text><text x="288" y="112">H</text>
      </g>
    </svg>
  );
}

function Note({ title, children, tone = "cyan" }: { title: string; children: ReactNode; tone?: "cyan" | "amber" | "emerald" | "violet" }) {
  const tones = {
    cyan: "border-cyan-200/15 bg-cyan-300/[.06]",
    amber: "border-amber-200/15 bg-amber-300/[.07]",
    emerald: "border-emerald-200/15 bg-emerald-300/[.07]",
    violet: "border-violet-200/15 bg-violet-300/[.07]",
  };
  return (
    <aside className={`rounded-2xl border p-4 ${tones[tone]}`}>
      <p className="font-display text-sm font-extrabold text-white">{title}</p>
      <div className="mt-2 font-body text-sm leading-relaxed text-slate-200">{children}</div>
    </aside>
  );
}

function ExampleCard({ number, level, tone, question, steps, answer }: {
  number: number;
  level: "Mudah" | "Sedang" | "Sulit";
  tone: "emerald" | "cyan" | "rose";
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
}) {
  const styles = {
    emerald: "border-emerald-200/20 bg-emerald-300/[.06]",
    cyan: "border-cyan-200/20 bg-cyan-300/[.06]",
    rose: "border-rose-200/20 bg-rose-300/[.06]",
  };
  return (
    <article className={`overflow-hidden rounded-3xl border ${styles[tone]}`}>
      <div className="border-b border-white/10 px-5 py-4">
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-slate-400">Contoh {number} · {level}</p>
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

const SmaJarakGarisBidangBangunRuangPage = () => {
  const [mode, setMode] = useState<LabMode>("parallel-lines");
  const [distance, setDistance] = useState(6);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes distance-enter { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        @keyframes distance-pulse { 0%,100% { opacity:.55; filter:drop-shadow(0 0 0 transparent); } 50% { opacity:1; filter:drop-shadow(0 0 8px #fbbf24); } }
        .distance-enter { animation:distance-enter .55s cubic-bezier(.2,.7,.2,1) both; }
        .distance-pulse { animation:distance-pulse 1.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { *,*::before,*::after { animation-duration:.01ms !important; } }
      `}</style>
      <PageNavigation />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
        <header className="distance-enter relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(15,36,63,.97),rgba(16,22,43,.96)_58%,rgba(54,37,71,.9))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
          <div className="relative grid items-center gap-7 md:grid-cols-[1.08fr_.92fr]">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-cyan-200/25 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">Matematika · SMA</span>
                <span className="rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-200">Geometri Ruang</span>
              </div>
              <p className="mb-2 font-body text-xs font-bold uppercase tracking-[.24em] text-amber-200">Jarak garis pada bangun ruang</p>
              <h1 className="max-w-2xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">Hai, <span className="text-cyan-200">Sobat Numatik</span>!</h1>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">
                Materi ini membantumu menghitung jarak terpendek antara dua rel, kabel, kerangka, atau garis pada bangunan dan membandingkannya dengan permukaan bidang.
              </p>
            </div>
            <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#091528]/75 p-3">
              <BoxSvg mode="parallel-lines" highlighted />
            </div>
          </div>
        </header>

        <div className="mb-10 grid gap-3 sm:grid-cols-2">
          {[
            ["2.2", "Jarak Garis ke Garis"],
            ["2.3", "Jarak Garis ke Bidang"],
          ].map(([number, label]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-[#101b2d]/75 px-3 py-3 text-center">
              <span className="mr-2 font-mono text-xs text-cyan-200">{number}</span><span className="font-body text-xs font-bold text-slate-200">{label}</span>
            </div>
          ))}
        </div>

        <div className="space-y-14">
          <section>
            <SectionHeading number="2.2" title="Jarak garis ke garis" description="Untuk dua garis sejajar, jaraknya adalah panjang ruas garis yang menghubungkan kedua garis dan tegak lurus terhadap keduanya." />
            <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <Formula math="d(l,m)=PQ,\quad P\in l,\ Q\in m,\ PQ\perp l,\ PQ\perp m" label="Definisi garis sejajar" />
              </article>
              <article className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <p className="font-body text-sm leading-relaxed text-slate-200">
                  Ambil satu titik pada garis pertama, lalu tarik ruas tegak lurus menuju garis kedua. Panjang ruas itu menjadi jarak keduanya.
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-300">
                  Dua garis baru dapat memiliki jarak bila kedudukannya sejajar. Garis yang berpotongan atau bersilangan memerlukan cara khusus pada perkembangan materi berikutnya.
                </p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="Contoh" title="Membaca jarak pada kubus" description="Dari kubus ABCD.EFGH, tentukan mana pasangan garis yang sejajar dan hubungan yang memungkinkan jarak langsung." />
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ["Garis AC dan EG", "AC dan EG masing-masing terletak pada bidang diagonal atau sisi yang sejajar dan dapat dibandingkan melalui ruas tegak lurus.", "point"],
                ["Garis BD dan EG", "BD dan EG tidak berada pada arah yang sama, sehingga tidak dapat langsung memakai rumus jarak dua garis sejajar.", "skew"],
                ["Garis BD dan FH", "BD dan FH dapat dilihat sebagai diagonal sisi yang sejajar pada bidang alas dan atas.", "parallel"],
              ].map(([title, detail, kind]) => (
                <article key={title} className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{kind === "parallel" ? "Sejajar" : kind === "skew" ? "Tidak sejajar" : "Periksa bidang"}</p>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-white">{title}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-slate-300">{detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading number="Contoh 4" title="Menyelidiki model jarak kabel" description="Gunakan bidang tegak sebagai segitiga bantu untuk melihat jarak dari satu garis sejajar ke garis lainnya." />
            <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
              <BoxSvg mode="parallel-lines" />
              <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
                <p className="font-body text-sm leading-relaxed text-slate-200">
                  Pada model dua kabel dengan arah sejajar, jaraknya bukan selisih posisi sembarang titik. Harus dibuat garis persekutuan tegak lurus.
                </p>
                <Formula math="PQ\perp l,\qquad PQ\perp m" label="Syarat ruas jarak" />
                <Note title="Cara cepat" tone="violet">
                  Pilih titik <InlineMath math="P" /> pada satu garis, lalu pastikan garis menuju titik <InlineMath math="Q" /> pada garis lain tegak lurus terhadap keduanya.
                </Note>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="2.3" title="Jarak garis ke bidang" description="Jarak dari garis ke bidang yang sejajar adalah panjang ruas tegak lurus yang menghubungkan sebuah titik pada garis dengan bidang." />
            <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
                <Formula math="d(l,V)=PQ,\quad P\in l,\ Q\in V,\ PQ\perp V" label="Definisi" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                  Garis <InlineMath math="l" /> harus sejajar bidang <InlineMath math="V" />. Ambil sembarang titik pada <InlineMath math="l" />, tarik garis tegak lurus ke <InlineMath math="V" />, lalu gunakan panjang ruas tersebut sebagai jarak.
                </p>
              </article>
              <BoxSvg mode="line-plane" />
            </div>
          </section>

          <section>
            <SectionHeading number="Contoh 6" title="Jarak pada balok" description="Balok memiliki panjang AB = 6 cm, BC = 4 cm, dan BF = 8 cm. Gunakan rusuk serta bidang sisi sebagai acuan." />
            <div className="grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
              <BoxSvg mode="line-plane" highlighted />
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <p className="font-body text-sm leading-relaxed text-slate-100">
                  Pada balok <InlineMath math="ABCD.EFGH" />, panjang <InlineMath math="AB=6\ \mathrm{cm}" />, <InlineMath math="BC=4\ \mathrm{cm}" />, dan <InlineMath math="BF=8\ \mathrm{cm}" />.
                </p>
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-white/10 bg-[#091528]/75 p-3">
                    <p className="font-body text-sm text-slate-100">Jarak garis <InlineMath math="AB" /> ke garis <InlineMath math="HG" /> sama dengan panjang rusuk tegak <InlineMath math="4\ \mathrm{cm}" /> pada bidang yang memuat keduanya.</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#091528]/75 p-3">
                    <p className="font-body text-sm text-slate-100">Jarak garis <InlineMath math="AC" /> ke bidang <InlineMath math="EFGH" /> sama dengan tinggi balok <InlineMath math="BF=8\ \mathrm{cm}" />.</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#091528]/75 p-3">
                    <p className="font-body text-sm text-slate-100">Jarak bidang <InlineMath math="ABFE" /> ke bidang <InlineMath math="DCGH" /> sama dengan lebar balok <InlineMath math="BC=4\ \mathrm{cm}" />.</p>
                  </div>
                </div>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="Lab" title="Eksplorasi jarak garis" description="Pilih pasangan garis atau garis terhadap bidang, lalu ubah jarak tegak. Ruas kuning menandai jarak yang dicari." />
            <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
              <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <div className="flex flex-wrap gap-2">
                  {([
                    ["parallel-lines", "Garis ke Garis"],
                    ["line-plane", "Garis ke Bidang"],
                  ] as const).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => { playPopSound(); setMode(key); }}
                      className={`rounded-full border px-3 py-2 font-body text-xs font-bold transition ${mode === key ? "border-cyan-200 bg-cyan-300/20 text-cyan-100" : "border-white/10 bg-white/[.04] text-slate-300 hover:border-cyan-200/40"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <label className="mt-6 block">
                  <span className="font-body text-xs font-bold uppercase tracking-[.16em] text-slate-300">Jarak tegak: {distance} cm</span>
                  <input type="range" min="2" max="10" step="1" value={distance} onChange={(event) => setDistance(Number(event.target.value))} className="mt-3 w-full accent-cyan-300" />
                </label>
                <div className="mt-5 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Jarak aktif</p>
                  <p className="mt-2 font-display text-3xl font-black text-white">{distance} cm</p>
                  <p className="mt-2 font-body text-xs leading-relaxed text-amber-50">
                    {mode === "parallel-lines" ? "Ruas kuning menghubungkan dua garis sejajar secara tegak lurus." : "Ruas kuning menghubungkan garis dengan titik proyeksi pada bidang."}
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3">
                <BoxSvg mode={mode} highlighted />
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="Soal" title="Tiga soal jarak garis" description="Dari identifikasi langsung sampai penerapan pada balok." />
            <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
              <ExampleCard
                number={1}
                level="Mudah"
                tone="emerald"
                question={<>Kubus bersisi <InlineMath math="5\ \mathrm{cm}" />. Tentukan jarak antara garis <InlineMath math="AB" /> dan garis <InlineMath math="EF" />.</>}
                steps={[
                  <>AB dan EF terletak pada bidang yang sejajar, dengan arah rusuk yang sama.</>,
                  <>Pilih ruas tegak lurus <InlineMath math="AE" /> sebagai penghubung keduanya.</>,
                ]}
                answer={<>Jaraknya adalah <InlineMath math="AE=5\ \mathrm{cm}" />.</>}
              />
              <ExampleCard
                number={2}
                level="Sedang"
                tone="cyan"
                question={<>Balok berukuran <InlineMath math="6\times4\times8\ \mathrm{cm}" />. Hitung jarak garis <InlineMath math="AB" /> ke bidang <InlineMath math="CDHG" />.</>}
                steps={[
                  <>AB sejajar bidang CDHG.</>,
                  <>Ambil titik <InlineMath math="A" /> dan tarik ruas tegak lurus ke bidang CDHG.</>,
                  <>Ruas tersebut sejajar dengan lebar balok <InlineMath math="BC" />.</>,
                ]}
                answer={<>Jaraknya <InlineMath math="BC=4\ \mathrm{cm}" />.</>}
              />
              <ExampleCard
                number={3}
                level="Sulit"
                tone="rose"
                question={<>Pada balok <InlineMath math="ABCD.EFGH" />, tentukan jarak garis <InlineMath math="AC" /> ke bidang <InlineMath math="EFGH" /> jika <InlineMath math="AB=6" />, <InlineMath math="BC=8" />, dan <InlineMath math="BF=10\ \mathrm{cm}" />.</>}
                steps={[
                  <>Bidang EFGH adalah bidang atas yang sejajar dengan alas ABCD.</>,
                  <>Garis AC terletak pada atau sejajar bidang alas, bukan pada bidang atas.</>,
                  <>Jarak seluruh garis AC ke bidang atas sama dengan tinggi balok.</>,
                  <>Tinggi balok adalah <InlineMath math="BF=10\ \mathrm{cm}" />.</>,
                ]}
                answer={<>Jarak garis AC ke bidang EFGH adalah <InlineMath math="10\ \mathrm{cm}" />.</>}
              />
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200">
              <Sparkles className="h-4 w-4" /><p className="font-body text-xs font-black uppercase tracking-[.2em]">Tips dan trik</p>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">Menangkap jarak garis</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                ["1. Cek kedudukan dahulu", "Dua garis harus sejajar untuk memakai jarak ruas tegak lurus langsung."],
                ["2. Tandai satu titik", "Ambil titik pada garis atau garis acuan agar ruas jarak bisa dibentuk."],
                ["3. Perhatikan bidang sejajar", "Untuk garis ke bidang, jaraknya sama untuk setiap titik pada garis yang sejajar."],
                ["4. Gunakan rusuk balok", "Panjang, lebar, dan tinggi balok sering menjadi jarak tegak lurus langsung."],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-[#0b1424]/75 p-4">
                  <p className="font-display text-sm font-extrabold text-cyan-100">{title}</p>
                  <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
              <Target className="h-5 w-5 shrink-0 text-amber-200" />
              <p className="font-body text-sm leading-relaxed text-amber-50">Bawa pulang aturan: garis harus sejajar garis atau bidang, dan ruas jarak harus tegak lurus terhadap objek sasaran.</p>
              <ArrowRight className="ml-auto hidden h-5 w-5 text-amber-200 sm:block" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaJarakGarisBidangBangunRuangPage;
