import { useState, type ReactNode } from "react";
import { ArrowRight, Check, Sparkles, Target } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

type DistanceMode = "point-point" | "point-line" | "point-plane";

const modeLabels: Record<DistanceMode, string> = {
  "point-point": "Titik ke Titik",
  "point-line": "Titik ke Garis",
  "point-plane": "Titik ke Bidang",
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

function CubeDistanceSvg({ mode, side }: { mode: DistanceMode; side: number }) {
  const diagonalSide = (side * Math.sqrt(2)).toFixed(1);
  const diagonalSpace = (side * Math.sqrt(3)).toFixed(1);
  const perpendicular = (side / 2).toFixed(1);

  return (
    <svg viewBox="0 0 440 330" role="img" aria-label={`Kubus untuk eksplorasi jarak ${modeLabels[mode]}`} className="h-auto w-full">
      <defs>
        <filter id="distance-glow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <marker id="distance-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#fbbf24" /></marker>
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
        {mode === "point-point" && (
          <>
            <path d="M72 218L292 248" stroke="#22d3ee" strokeWidth="7" strokeLinecap="round" className="distance-pulse" />
            <circle cx="72" cy="218" r="9" fill="#fbbf24" /><circle cx="292" cy="248" r="9" fill="#fb7185" />
          </>
        )}
        {mode === "point-line" && (
          <>
            <path d="M72 218L222 218" stroke="#67e8f9" strokeWidth="8" strokeLinecap="round" />
            <path d="M147 105L147 218" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" markerEnd="url(#distance-arrow)" className="distance-pulse" />
            <circle cx="147" cy="105" r="9" fill="#fbbf24" /><circle cx="147" cy="218" r="7" fill="#fb7185" />
          </>
        )}
        {mode === "point-plane" && (
          <>
            <path d="M72 218L222 218L222 88L72 88Z" fill="#22d3ee" fillOpacity=".18" stroke="#67e8f9" strokeWidth="3" />
            <path d="M147 105L147 218" stroke="#fbbf24" strokeWidth="7" strokeLinecap="round" markerEnd="url(#distance-arrow)" className="distance-pulse" />
            <circle cx="147" cy="105" r="9" fill="#fbbf24" /><circle cx="147" cy="218" r="7" fill="#fb7185" />
          </>
        )}
      </g>
      <g fill="#e2e8f0" fontFamily="sans-serif" fontSize="15" fontWeight="800">
        <text x="368" y="232">A</text><text x="194" y="232">B</text><text x="194" y="82">C</text><text x="368" y="82">D</text>
        <text x="288" y="267">E</text><text x="124" y="267">F</text><text x="124" y="112">G</text><text x="288" y="112">H</text>
      </g>
      <g transform="translate(8 8)">
        <rect width="132" height="70" rx="14" fill="#0b1424" fillOpacity=".92" stroke="#67e8f9" strokeOpacity=".25" />
        <text x="12" y="24" fill="#67e8f9" fontSize="11" fontWeight="800">PANJANG RUSUK</text>
        <text x="12" y="50" fill="#fff" fontSize="20" fontWeight="900">{side} cm</text>
      </g>
      <g transform="translate(300 15)">
        <rect width="132" height="92" rx="14" fill="#0b1424" fillOpacity=".92" stroke="#fbbf24" strokeOpacity=".25" />
        <text x="12" y="24" fill="#fbbf24" fontSize="10" fontWeight="800">UKURAN SISIPAN</text>
        <text x="12" y="48" fill="#cbd5e1" fontSize="11">Diagonal sisi</text>
        <text x="12" y="66" fill="#fff" fontSize="14" fontWeight="900">{diagonalSide} cm</text>
        <text x="12" y="84" fill="#cbd5e1" fontSize="11">Tegak lurus ≈ {perpendicular} cm</text>
      </g>
      <text x="220" y="292" fill="#cbd5e1" fontSize="11" textAnchor="middle">Diagonal ruang ilustratif: {diagonalSpace} cm</text>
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

const SmaJarakPadaBangunRuangPage = () => {
  const [mode, setMode] = useState<DistanceMode>("point-point");
  const [side, setSide] = useState(6);

  const liveDistance =
    mode === "point-point"
      ? `${(side * Math.sqrt(2)).toFixed(1)} cm`
      : mode === "point-line"
        ? `${(side / 2).toFixed(1)} cm`
        : `${side.toFixed(1)} cm`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes distance-enter { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes distance-pulse { 0%,100% { opacity:.55; filter:drop-shadow(0 0 0 transparent); } 50% { opacity:1; filter:drop-shadow(0 0 8px #fbbf24); } }
        .distance-enter { animation: distance-enter .55s cubic-bezier(.2,.7,.2,1) both; }
        .distance-pulse { animation: distance-pulse 1.5s ease-in-out infinite; }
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
              <p className="mb-2 font-body text-xs font-bold uppercase tracking-[.24em] text-amber-200">Jarak pada bangun ruang</p>
              <h1 className="max-w-2xl font-display text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">Hai, <span className="text-cyan-200">Sobat Numatik</span>!</h1>
              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-slate-200 sm:text-lg">
                Materi ini membantu kamu mengukur jarak terpendek pada benda ruang—berguna saat menghitung jarak benda, menentukan posisi mesin, atau membaca struktur bangunan secara presisi.
              </p>
            </div>
            <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#091528]/75 p-3">
              <CubeDistanceSvg mode="point-point" side={side} />
            </div>
          </div>
        </header>

        <div className="mb-10 grid gap-3 sm:grid-cols-3">
          {[
            ["2.1", "Jarak Titik ke Titik"],
            ["2.2", "Jarak Titik ke Garis"],
            ["2.3", "Jarak Titik ke Bidang"],
          ].map(([number, label]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-[#101b2d]/75 px-3 py-3 text-center">
              <span className="mr-2 font-mono text-xs text-cyan-200">{number}</span><span className="font-body text-xs font-bold text-slate-200">{label}</span>
            </div>
          ))}
        </div>

        <div className="space-y-14">
          <section>
            <SectionHeading number="2" title="Jarak pada bangun ruang" description="Jarak adalah panjang ruas terpendek yang menghubungkan dua objek geometri. Jika objek tidak saling bertemu, jarak ditentukan dengan ruas yang tegak lurus." />
            <div className="grid gap-4 md:grid-cols-2">
              <Note title="Prinsip utama" tone="cyan">
                Pilih ruas penghubung dengan sudut tegak lurus. Pada bangun ruang, ruas itu sering tidak tampak pada satu sisi sehingga perlu membentuk segitiga bantu.
              </Note>
              <Note title="Alat pembantu" tone="amber">
                Gunakan teorema Pythagoras pada segitiga siku-siku. Bangun ruang dapat membentuk segitiga pada sisi, bidang diagonal, atau bidang tegak.
              </Note>
            </div>
          </section>

          <section>
            <SectionHeading number="2.1" title="Jarak antartitik" description="Jarak dari titik A ke titik B adalah panjang ruas garis AB." />
            <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <Formula math="d(A,B)=AB" label="Definisi" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                  Pada kubus bersisi <InlineMath math="s" />, panjang diagonal sisi adalah <InlineMath math="s\sqrt2" /> dan panjang diagonal ruang adalah <InlineMath math="s\sqrt3" />.
                </p>
              </article>
              <article className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <Formula math="AC=s\sqrt2,\qquad AG=s\sqrt3" label="Rumus pada kubus" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-300">AC adalah diagonal sisi, sedangkan AG menghubungkan dua titik sudut yang tidak sebidang dan merupakan diagonal ruang.</p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="2.2" title="Jarak titik ke garis" description="Tarik garis dari titik ke garis sasaran sedemikian rupa hingga kedua garis saling tegak lurus. Titik perpotongan menjadi kaki tegak lurus." />
            <div className="grid gap-4 md:grid-cols-[.95fr_1.05fr]">
              <CubeDistanceSvg mode="point-line" side={side} />
              <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
                <Formula math="d(P,g)=PQ,\quad PQ\perp g" label="Definisi" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                  Misalkan <InlineMath math="P" /> adalah titik di luar garis <InlineMath math="g" />. Jika <InlineMath math="Q" /> adalah titik potong garis tegak lurus yang ditarik dari <InlineMath math="P" /> ke <InlineMath math="g" />, maka <InlineMath math="PQ" /> adalah jaraknya.
                </p>
                <Note title="Cara menandai proyeksi" tone="violet">
                  Cari bidang yang memuat titik <InlineMath math="P" /> dan garis <InlineMath math="g" />. Lalu bentuk segitiga siku-siku pada bidang itu.
                </Note>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="2.3" title="Jarak titik ke bidang" description="Jarak titik ke bidang adalah panjang ruas tegak lurus dari titik ke bidang. Kaki garis tegak lurus menjadi proyeksi titik pada bidang." />
            <div className="grid gap-4 md:grid-cols-[1.05fr_.95fr]">
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
                <Formula math="d(P,V)=PQ,\quad PQ\perp V" label="Definisi" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                  Garis <InlineMath math="PQ" /> tegak lurus setiap garis pada bidang <InlineMath math="V" /> yang melalui <InlineMath math="Q" />. Titik <InlineMath math="Q" /> disebut proyeksi tegak lurus titik <InlineMath math="P" /> pada bidang.
                </p>
                <Note title="Baca bidang dengan tepat" tone="amber">
                  Jika bidang disimbolkan <InlineMath math="ABCD" />, titik sudut atau garis diagonal pada bidang itu membantu menyusun segitiga siku-siku.
                </Note>
              </article>
              <CubeDistanceSvg mode="point-plane" side={side} />
            </div>
          </section>

          <section>
            <SectionHeading number="Contoh 3" title="Menentukan jarak titik ke garis pada kubus" description="Contoh ini meniru penalaran sumber: membentuk segitiga pada bidang, mencari diagonal sisi, lalu menggunakan Pythagoras." />
            <div className="grid gap-4 lg:grid-cols-[.9fr_1.1fr]">
              <CubeDistanceSvg mode="point-line" side={6} />
              <article className="rounded-3xl border border-cyan-200/20 bg-cyan-300/[.06] p-5">
                <p className="font-body text-sm leading-relaxed text-slate-100">
                  Kubus <InlineMath math="ABCD.EFGH" /> mempunyai rusuk <InlineMath math="6\ \mathrm{cm}" />. Titik <InlineMath math="P" /> adalah titik tengah <InlineMath math="AC" />. Hitung jarak dari titik <InlineMath math="H" /> ke titik <InlineMath math="P" />.
                </p>
                <Formula math="AC=6\sqrt2,\qquad DP=\frac12AC=3\sqrt2" label="Data segitiga pada bidang diagonal" />
                <p className="mt-3 font-body text-sm leading-relaxed text-slate-200">
                  Ruas <InlineMath math="HD" /> merupakan rusuk tegak kubus, sedangkan <InlineMath math="DP" /> terletak pada bidang alas. Keduanya saling tegak lurus sehingga segitiga <InlineMath math="HDP" /> siku-siku di <InlineMath math="D" />.
                </p>
                <Formula math="HP=\sqrt{HD^2+DP^2}= \sqrt{(3\sqrt2)^2+(3\sqrt2)^2}=3\sqrt6\ \mathrm{cm}" />
                <p className="mt-3 rounded-xl border border-emerald-200/15 bg-emerald-300/[.07] p-3 font-body text-sm font-bold text-emerald-100">
                  Jadi, jarak yang dimaksud adalah <InlineMath math="3\sqrt6\ \mathrm{cm}" />.
                </p>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="Contoh 4" title="Mengidentifikasi garis dan bidang jarak" description="Latihan mengenali pasangan titik, garis, dan bidang sebelum menghitung." />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-3xl border border-violet-200/20 bg-violet-300/[.06] p-5">
                <p className="text-[10px] font-black uppercase tracking-[.18em] text-violet-200">Bagian a</p>
                <CubeDistanceSvg mode="point-line" side={6} />
                <ul className="space-y-2 font-body text-sm text-slate-200">
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-violet-200" />Jarak titik <InlineMath math="A" /> ke garis <InlineMath math="CG" /> adalah <InlineMath math="AC" /> jika <InlineMath math="AC\perp CG" />.</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-violet-200" />Jarak titik <InlineMath math="A" /> ke garis <InlineMath math="BF" /> adalah <InlineMath math="AB" /> pada sisi yang tegak lurus.</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-violet-200" />Jarak titik <InlineMath math="O" /> ke garis <InlineMath math="CH" /> dicari melalui bidang yang memuat keduanya.</li>
                </ul>
              </article>
              <article className="rounded-3xl border border-amber-200/20 bg-amber-300/[.06] p-5">
                <p className="text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Bagian b</p>
                <CubeDistanceSvg mode="point-plane" side={6} />
                <ul className="space-y-2 font-body text-sm text-slate-200">
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-amber-200" />Titik <InlineMath math="G" /> pada bidang <InlineMath math="BCGF" /> berada pada sisi itu sendiri.</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-amber-200" />Jarak titik <InlineMath math="A" /> ke bidang <InlineMath math="EFGH" /> adalah panjang rusuk tegak <InlineMath math="AE" />.</li>
                  <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-amber-200" />Jarak titik <InlineMath math="O" /> ke bidang <InlineMath math="ABCD" /> dapat dihitung dari setengah tinggi kubus.</li>
                </ul>
              </article>
            </div>
          </section>

          <section>
            <SectionHeading number="Lab" title="Eksplorasi jarak interaktif" description="Pilih jenis jarak dan ubah panjang rusuk. Nilai sampel akan berubah sesuai perbandingan kubus." />
            <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
              <div className="rounded-3xl border border-white/10 bg-[#101b2d]/90 p-5">
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(modeLabels) as DistanceMode[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => { playPopSound(); setMode(key); }}
                      className={`rounded-full border px-3 py-2 font-body text-xs font-bold transition ${mode === key ? "border-cyan-200 bg-cyan-300/20 text-cyan-100" : "border-white/10 bg-white/[.04] text-slate-300 hover:border-cyan-200/40"}`}
                    >
                      {modeLabels[key]}
                    </button>
                  ))}
                </div>
                <label className="mt-6 block">
                  <span className="font-body text-xs font-bold uppercase tracking-[.16em] text-slate-300">Panjang rusuk: {side} cm</span>
                  <input
                    type="range"
                    min="4"
                    max="10"
                    step="1"
                    value={side}
                    onChange={(event) => setSide(Number(event.target.value))}
                    className="mt-3 w-full accent-cyan-300"
                  />
                </label>
                <div className="mt-5 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
                  <p className="text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Jarak ilustratif saat ini</p>
                  <p className="mt-2 font-display text-3xl font-black text-white">{liveDistance}</p>
                  <p className="mt-2 font-body text-xs leading-relaxed text-amber-50">
                    {mode === "point-point" && "Contoh titik ke titik memakai diagonal sisi kubus."}
                    {mode === "point-line" && "Contoh titik ke garis memakai setengah rusuk sebagai ruas tegak lurus."}
                    {mode === "point-plane" && "Contoh titik ke bidang memakai jarak tegak yang sama dengan rusuk pada kubus."}
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border border-cyan-200/15 bg-[#091528]/90 p-3">
                <CubeDistanceSvg mode={mode} side={side} />
              </div>
            </div>
          </section>

          <section>
            <SectionHeading number="Soal" title="Tiga soal jarak pada bangun ruang" description="Ketiga soal disusun dari mudah ke sulit dan lengkap dengan langkah penyelesaian." />
            <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
              <ExampleCard
                number={1}
                level="Mudah"
                tone="emerald"
                question={<>Kubus mempunyai rusuk <InlineMath math="5\ \mathrm{cm}" />. Hitung jarak titik <InlineMath math="A" /> ke titik <InlineMath math="C" /> yang merupakan diagonal sisi.</>}
                steps={[
                  <>AC adalah diagonal persegi sisi kubus.</>,
                  <>Gunakan Pythagoras: <InlineMath math="AC=\sqrt{5^2+5^2}" />.</>,
                ]}
                answer={<>Jarak <InlineMath math="AC=5\sqrt2\ \mathrm{cm}" />.</>}
              />
              <ExampleCard
                number={2}
                level="Sedang"
                tone="cyan"
                question={<>Kubus bersisi <InlineMath math="6\ \mathrm{cm}" />. Tentukan jarak titik <InlineMath math="A" /> ke garis <InlineMath math="CG" />.</>}
                steps={[
                  <>Garis <InlineMath math="CG" /> tegak lurus bidang alas <InlineMath math="ABCD" />.</>,
                  <>Ruas terpendek dari <InlineMath math="A" /> ke <InlineMath math="CG" /> adalah <InlineMath math="AC" />.</>,
                  <>Hitung <InlineMath math="AC=\sqrt{6^2+6^2}=6\sqrt2" />.</>,
                ]}
                answer={<>Jarak <InlineMath math="A" /> ke garis <InlineMath math="CG" /> adalah <InlineMath math="6\sqrt2\ \mathrm{cm}" />.</>}
              />
              <ExampleCard
                number={3}
                level="Sulit"
                tone="rose"
                question={<>Kubus bersisi <InlineMath math="6\ \mathrm{cm}" />. Tentukan jarak titik <InlineMath math="H" /> ke bidang diagonal <InlineMath math="ABCD" />.</>}
                steps={[
                  <>Bidang <InlineMath math="ABCD" /> adalah alas kubus dan bidang atas sejajar dengannya.</>,
                  <>Ruas tegak lurus dari <InlineMath math="H" /> ke alas adalah rusuk <InlineMath math="HD" />.</>,
                  <>Panjang rusuk kubus adalah <InlineMath math="6\ \mathrm{cm}" />.</>,
                ]}
                answer={<>Jarak titik <InlineMath math="H" /> ke bidang <InlineMath math="ABCD" /> adalah <InlineMath math="6\ \mathrm{cm}" />.</>}
              />
            </div>
          </section>

          <section className="rounded-[2rem] border border-cyan-200/15 bg-[linear-gradient(135deg,rgba(9,79,100,.2),rgba(16,24,43,.94))] p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2 text-amber-200">
              <Sparkles className="h-4 w-4" /><p className="font-body text-xs font-black uppercase tracking-[.2em]">Tips dan trik</p>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-white">Menangkap jarak terpendek</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                ["1. Tentukan objeknya", "Jangan mencampur istilah titik, garis, dan bidang. Masing-masing memiliki ruas tegak lurus yang berbeda."],
                ["2. Cari kaki tegak lurus", "Tandai titik perpotongan ruas tegak lurus dengan garis atau bidang sasaran."],
                ["3. Bentuk segitiga bantu", "Gunakan sisi kubus, diagonal sisi, atau diagonal ruang sebagai sisi segitiga Pythagoras."],
                ["4. Hafalkan ukuran dasar", "Untuk kubus: diagonal sisi <InlineMath math=\"s\\sqrt2\" /> dan diagonal ruang <InlineMath math=\"s\\sqrt3\" />."],
              ].map(([title, detail]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-[#0b1424]/75 p-4">
                  <p className="font-display text-sm font-extrabold text-cyan-100">{title}</p>
                  <p className="mt-1 font-body text-xs leading-relaxed text-slate-300">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-200/15 bg-amber-300/[.07] p-4">
              <Target className="h-5 w-5 shrink-0 text-amber-200" />
              <p className="font-body text-sm leading-relaxed text-amber-50">Bawa pulang pertanyaan kunci: ruas mana yang paling pendek, dan apa bidang atau garis tempat kaki tegak lurus jatuh?</p>
              <ArrowRight className="ml-auto hidden h-5 w-5 text-amber-200 sm:block" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default SmaJarakPadaBangunRuangPage;
