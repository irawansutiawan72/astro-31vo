import { useState, type ReactNode } from "react";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Scale,
  Target,
  TriangleAlert,
} from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

type Tone = "cyan" | "emerald" | "amber" | "violet" | "rose" | "blue";

const toneAccent: Record<Tone, string> = {
  cyan: "text-cyan-200",
  emerald: "text-emerald-200",
  amber: "text-amber-200",
  violet: "text-violet-200",
  rose: "text-rose-200",
  blue: "text-blue-200",
};

const toneBorder: Record<Tone, string> = {
  cyan: "border-cyan-300/50",
  emerald: "border-emerald-300/50",
  amber: "border-amber-300/50",
  violet: "border-violet-300/50",
  rose: "border-rose-300/50",
  blue: "border-blue-300/50",
};

const toTeacherLogNotation = (math: string) =>
  math.replace(/\\log_(\{[^{}]+\}|[A-Za-z0-9]+)/g, (_match, rawBase: string) => {
    const base = rawBase.startsWith("{") ? rawBase.slice(1, -1) : rawBase;
    return `{}^{${base}}\\log `;
  });

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={toTeacherLogNotation(math)} />;

const Formula = ({ children, tone = "cyan" }: { children: string; tone?: Tone }) => (
  <div className={`my-3 overflow-x-auto rounded-lg bg-slate-950/35 px-4 py-2 text-center ${toneAccent[tone]}`}>
    <BlockMath math={toTeacherLogNotation(children)} />
  </div>
);

const ColorCard = ({
  tone = "cyan",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) => (
  <div className={`space-y-3 rounded-xl border border-white/10 border-l-2 bg-slate-950/40 p-4 pl-4 ${toneBorder[tone]}`}>
    {children}
  </div>
);

const ExampleCard = ({
  number,
  difficulty,
  tone,
  question,
  children,
}: {
  number: number;
  difficulty: string;
  tone: Tone;
  question: ReactNode;
  children: ReactNode;
}) => (
  <article className="space-y-3 rounded-xl border border-white/10 bg-slate-950/40 p-4">
    <h3 className={`font-display text-base font-bold ${toneAccent[tone]}`}>Contoh {number} · {difficulty}</h3>
    <div className="font-body text-sm leading-relaxed text-white">
      <p className="mb-1 text-xs font-bold text-white/65">Soal</p>
      {question}
    </div>
    <div className="space-y-2 font-body text-sm leading-relaxed text-white/80">
      <p className="text-xs font-bold text-white/65">Pembahasan detail</p>
      {children}
    </div>
  </article>
);

const ContentSection = ({
  title,
  eyebrow,
  icon,
  tone,
  children,
}: {
  title: string;
  eyebrow: string;
  icon: ReactNode;
  tone: Tone;
  children: ReactNode;
}) => (
  <section className="space-y-5 border-b border-white/15 pb-6 last:border-b-0">
    <header className={`flex items-start gap-3 rounded-xl border border-white/10 border-l-4 bg-slate-950/35 px-4 py-4 ${toneBorder[tone]}`}>
      <span className={`mt-0.5 shrink-0 ${toneAccent[tone]}`}>{icon}</span>
      <div>
        <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>
        <h2 className={`font-display text-lg font-bold md:text-xl ${toneAccent[tone]}`}>{title}</h2>
      </div>
    </header>
    <div className="space-y-6">{children}</div>
  </section>
);

const CurveComparisonIllustration = () => {
  const [position, setPosition] = useState<"above" | "below">("above");
  const fIsAbove = position === "above";
  const highY = 88;
  const lowY = 160;
  const fY = fIsAbove ? highY : lowY;
  const gY = fIsAbove ? lowY : highY;
  const highCurve = "M48 174 C120 151 190 132 266 112 C302 101 330 88 352 88 C404 88 448 75 488 65";
  const lowCurve = "M48 82 C120 102 190 121 266 140 C302 150 330 160 352 160 C404 160 448 178 488 190";
  const fCurve = fIsAbove ? highCurve : lowCurve;
  const gCurve = fIsAbove ? lowCurve : highCurve;
  const highLabelY = 74;
  const lowLabelY = 197;

  return (
    <ColorCard tone="violet">
      <div className="space-y-4">
        <div>
          <div className="flex items-start gap-3">
            <Target className="mt-0.5 h-5 w-5 shrink-0 text-violet-200" />
            <div>
              <p className="font-display text-base font-bold text-violet-100">Membandingkan dua kurva logaritma</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-violet-50/85">
                Untuk nilai <InlineMath math="x" /> yang sama, jika kurva <InlineMath math="f(x)" /> berada di atas kurva <InlineMath math="g(x)" />, maka <InlineMath math="f(x)>g(x)" />. Jika kurva <InlineMath math="f(x)" /> berada di bawah kurva <InlineMath math="g(x)" />, maka <InlineMath math="f(x)<g(x)" />. Pastikan kedua numerus logaritma positif sebelum membandingkan.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => { playPopSound(); setPosition("above"); }} className={`rounded-xl px-3 py-2 font-body text-xs font-bold transition ${fIsAbove ? "bg-emerald-300/25 text-emerald-100" : "bg-white/10 text-white/60"}`}>f(x) di atas g(x)</button>
            <button type="button" onClick={() => { playPopSound(); setPosition("below"); }} className={`rounded-xl px-3 py-2 font-body text-xs font-bold transition ${!fIsAbove ? "bg-rose-300/25 text-rose-100" : "bg-white/10 text-white/60"}`}>f(x) di bawah g(x)</button>
          </div>
        </div>
        <div className="w-full">
          <svg viewBox="0 0 520 265" role="img" aria-label={fIsAbove ? "Kurva f berada di atas kurva g" : "Kurva f berada di bawah kurva g"} className="h-auto w-full">
            <path d="M48 220 H488 M94 22 V220" stroke="#94a3b8" strokeOpacity=".6" />
            <path d="M94 42 V220 M180 42 V220 M266 42 V220 M352 42 V220 M438 42 V220" stroke="#64748b" strokeOpacity=".12" strokeDasharray="4 6" />
            <path d={fCurve} fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d={gCurve} fill="none" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="465" y={fIsAbove ? highLabelY : lowLabelY} fill="#67e8f9" fontSize="13" fontWeight="800">f</text>
            <text x="465" y={fIsAbove ? lowLabelY : highLabelY} fill="#c4b5fd" fontSize="13" fontWeight="800">g</text>
            <line x1="352" y1={fY} x2="352" y2={gY} stroke={fIsAbove ? "#86efac" : "#fda4af"} strokeWidth="3" strokeDasharray="6 5" />
            <circle cx="352" cy={fY} r="6" fill="#67e8f9" stroke="#ecfeff" strokeWidth="2" /><circle cx="352" cy={gY} r="6" fill="#a78bfa" stroke="#f5f3ff" strokeWidth="2" />
            <text x="363" y={fY - 9} fill="#bae6fd" fontSize="12" fontWeight="700">f(x)</text>
            <text x="363" y={gY + 17} fill="#ddd6fe" fontSize="12" fontWeight="700">g(x)</text>
            <text x="358" y="237" fill="#cbd5e1" fontSize="11">x yang sama</text>
          </svg>
        </div>
      </div>
      <p className={`mt-4 border-l-2 pl-4 font-body text-sm leading-relaxed ${fIsAbove ? "border-emerald-300 text-emerald-50" : "border-rose-300 text-rose-50"}`}>
        {fIsAbove ? <><strong>Saat ini kurva f(x) berada di atas kurva g(x).</strong> Jadi <InlineMath math="f(x)>g(x)" />.</> : <><strong>Saat ini kurva f(x) berada di bawah kurva g(x).</strong> Jadi <InlineMath math="f(x)<g(x)" />.</>}
      </p>
    </ColorCard>
  );
};

const SignChart = () => (
  <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/35 p-4">
    <p className="mb-3 font-body text-xs font-black uppercase tracking-[0.18em] text-amber-100/75">Pola tanda kuadrat</p>
    <div className="min-w-[560px] font-mono text-sm text-white/80">
      <div className="grid grid-cols-[90px_1fr] gap-3 border-b border-white/10 pb-2"><span>y</span><span className="flex justify-between"><span>−∞</span><span>y₁</span><span>y₂</span><span>+∞</span></span></div>
      <div className="grid grid-cols-[90px_1fr] gap-3 border-b border-white/10 py-2"><span>py²+qy+r</span><span className="flex justify-between text-rose-200"><span>+</span><span>0</span><span>−</span><span>0</span><span>+</span></span></div>
      <div className="grid grid-cols-[90px_1fr] gap-3 pt-2 text-xs text-white/60"><span>jika p &gt; 0</span><span className="flex justify-between"><span>di luar akar</span><span>di antara akar</span><span>di luar akar</span></span></div>
    </div>
  </div>
);

const SmaPertidaksamaanLogaritmaPage = () => {
  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[650px] bg-[radial-gradient(ellipse_at_top,_rgba(14,165,233,0.25),_transparent_65%)]" />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />
      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 pt-16">
        <header className="relative mb-8 overflow-hidden rounded-[2rem] border border-cyan-200/25 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-fuchsia-600/20 p-6 shadow-2xl shadow-cyan-950/30 md:p-10">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-fuchsia-400/20 blur-3xl" /><div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-cyan-300/15 blur-3xl" />
          <div className="relative">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-100"><BookOpen className="h-4 w-4" /> Buku Animasi Matematika · SMA</div>
              <h1 className="font-display text-3xl font-black leading-tight text-white md:text-5xl">Pertidaksamaan <span className="text-cyan-300 text-glow-cyan">Logaritma</span></h1>
              <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-white/75 md:text-base">Baca arah grafiknya, periksa domain, lalu ubah bentuk kuadrat dengan substitusi agar langkah penyelesaiannya lebih teratur.</p>
            </div>
          </div>
        </header>

        <div className="space-y-4">
          <ContentSection title="Bentuk I · ikuti arah basisnya" eyebrow="Sub-bab 1 · aturan utama pertidaksamaan" icon={<Scale className="h-5 w-5" />} tone="cyan">
            <ColorCard tone="cyan">
              <div className="flex gap-3"><Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-200" /><div><p className="font-display text-base font-bold text-cyan-100">Ringkasan intisari</p><p className="mt-1 font-body text-sm leading-relaxed text-cyan-50/85">Fungsi logaritma dengan basis lebih besar dari <InlineMath math="1" /> bergerak naik. Jika basis berada di antara <InlineMath math="0" /> dan <InlineMath math="1" />, grafiknya bergerak turun. Selain itu, setiap isi logaritma wajib positif.</p></div></div>
              <Formula tone="cyan">{"\\begin{aligned} a>1 &:&& \\log_a f(x)>\\log_a g(x)\\Longleftrightarrow f(x)>g(x) \\\\ 0<a<1 &:&& \\log_a f(x)>\\log_a g(x)\\Longleftrightarrow f(x)<g(x) \\end{aligned}"}</Formula>
              <blockquote className="border-l-2 border-yellow-300 pl-4 font-body text-sm leading-relaxed text-yellow-50"><strong>Tips:</strong> tulis dua syarat sebelum mulai: <InlineMath math="a>0,\ a\ne1" /> dan semua isi logaritma harus lebih besar dari <InlineMath math="0" />.</blockquote>
            </ColorCard>

            <div className="space-y-5">
              <ColorCard tone="blue">
                <p className="font-display text-base font-bold text-blue-100">Tabel keputusan cepat</p>
                <div className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-slate-950/35 p-2">
                  <table className="w-full min-w-[420px] text-left font-body text-xs"><thead className="bg-slate-950/45 text-blue-100"><tr><th className="px-3 py-3">Syarat basis</th><th className="px-3 py-3">Jika kiri &gt; kanan</th><th className="px-3 py-3">Arah isi logaritma</th></tr></thead>
                    <tbody className="text-white/75"><tr className="border-t border-white/10"><td className="px-3 py-3"><InlineMath math="a>1" /></td><td className="px-3 py-3"><InlineMath math="\log_a f>\log_a g" /></td><td className="px-3 py-3 font-bold text-emerald-200"><InlineMath math="f>g" /></td></tr><tr className="border-t border-white/10"><td className="px-3 py-3"><InlineMath math="0<a<1" /></td><td className="px-3 py-3"><InlineMath math="\log_a f>\log_a g" /></td><td className="px-3 py-3 font-bold text-rose-200"><InlineMath math="f<g" /></td></tr></tbody>
                  </table>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">Tanda <InlineMath math="<,\ \le,\ \ge" /> mengikuti aturan yang sama. Setelah itu, gabungkan dengan syarat domain.</p>
              </ColorCard>
            </div>

            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan penyelesaian <InlineMath math="\log_2 x>3" />.</>}>
                <p>Karena <InlineMath math="2>1" />, tanda tetap. Ubah ke bentuk eksponen:</p>
                <Formula tone="emerald">{"x>2^3\\Rightarrow x>8"}</Formula>
                <p className="text-emerald-100"><strong>Jawaban:</strong> <InlineMath math="x>8" />.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Selesaikan <InlineMath math="\log_{\frac13}(x-1)\le2" />.</>}>
                <p>Basis <InlineMath math="\frac13" /> kurang dari <InlineMath math="1" />, jadi arah tanda berbalik. Jangan lupa <InlineMath math="x-1>0" />.</p>
                <Formula tone="blue">{"x-1\\ge\\left(\\frac13\\right)^2=\\frac19\\Rightarrow x\\ge\\frac{10}{9}"}</Formula>
                <p className="text-blue-100"><strong>Jawaban:</strong> <InlineMath math="x\ge\frac{10}{9}" />.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="violet" question={<>Tentukan himpunan penyelesaian <InlineMath math="\log_3(x+1)>\log_3(2x-3)" />.</>}>
                <p>Domain: <InlineMath math="x+1>0" /> dan <InlineMath math="2x-3>0" />, sehingga <InlineMath math="x>\frac32" />. Basis <InlineMath math="3>1" />, maka:</p>
                <Formula tone="violet">{"x+1>2x-3\\Rightarrow x<4"}</Formula>
                <p>Gabungkan dengan domain: <strong className="text-violet-100"><InlineMath math="\frac32<x<4" /></strong>.</p>
              </ExampleCard>
            </div>
          </ContentSection>

          <ContentSection title="Bentuk II · ubah menjadi pertidaksamaan kuadrat" eyebrow="Sub-bab 2 · substitusi dan garis bilangan" icon={<BarChart3 className="h-5 w-5" />} tone="amber">
            <ColorCard tone="amber">
              <p className="font-display text-base font-bold text-amber-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-amber-50/85">Jika <InlineMath math="(\log_a x)^2" /> dan <InlineMath math="\log_a x" /> muncul bersama, misalkan <InlineMath math="y=\log_a x" />. Selesaikan pertidaksamaan kuadrat dalam <InlineMath math="y" />, lalu kembalikan ke <InlineMath math="x" />. Domain awal tetap <InlineMath math="x>0" />.</p>
              <Formula tone="amber">{"p(\\log_a x)^2+q\\log_a x+r\\gtreqless0\\quad\\xrightarrow{\\ y=\\log_a x\\ }\\quad py^2+qy+r\\gtreqless0"}</Formula>
              <ol className="space-y-2 font-body text-sm leading-relaxed text-white/75">
                <li><strong className="text-amber-100">1. Domain:</strong> pastikan <InlineMath math="x>0" />.</li>
                <li><strong className="text-amber-100">2. Substitusi:</strong> tetapkan <InlineMath math="y=\log_a x" />.</li>
                <li><strong className="text-amber-100">3. Kembali ke x:</strong> perhatikan apakah basis naik atau turun.</li>
              </ol>
              <blockquote className="mt-4 border-l-2 border-rose-300 pl-4 font-body text-sm leading-relaxed text-rose-50"><TriangleAlert className="mr-2 inline h-4 w-4 align-text-bottom" /> <strong>Catatan penting:</strong> saat menerjemahkan kembali dari <InlineMath math="y" /> ke <InlineMath math="x" />, basis <InlineMath math="a>1" /> mempertahankan arah, sedangkan <InlineMath math="0<a<1" /> membalik arah.</blockquote>
            </ColorCard>
            <SignChart />
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Selesaikan <InlineMath math="(\log_2x)^2-3\log_2x+2\le0" />.</>}>
                <p>Misalkan <InlineMath math="y=\log_2x" />:</p>
                <Formula tone="emerald">{"y^2-3y+2\\le0\\Rightarrow(y-1)(y-2)\\le0\\Rightarrow1\\le y\\le2"}</Formula>
                <p>Karena basis <InlineMath math="2>1" />, <InlineMath math="2^1\le x\le2^2" />. Jadi <strong className="text-emerald-100"><InlineMath math="2\le x\le4" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan penyelesaian <InlineMath math="(\log_3x)^2-4\log_3x+3>0" />.</>}>
                <p>Ambil <InlineMath math="y=\log_3x" />:</p>
                <Formula tone="blue">{"y^2-4y+3>0\\Rightarrow(y-1)(y-3)>0\\Rightarrow y<1\\text{ atau }y>3"}</Formula>
                <p>Karena basis <InlineMath math="3>1" />, diperoleh <strong className="text-blue-100"><InlineMath math="0<x<3" /> atau <InlineMath math="x>27" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="rose" question={<>Selesaikan <InlineMath math="(\log_{\frac12}x)^2-3\log_{\frac12}x+2\ge0" />.</>}>
                <p>Misalkan <InlineMath math="y=\log_{\frac12}x" />:</p>
                <Formula tone="rose">{"(y-1)(y-2)\\ge0\\Rightarrow y\\le1\\text{ atau }y\\ge2"}</Formula>
                <p>Basis pecahan membalik arah: <InlineMath math="y\le1\Rightarrow x\ge\frac12" /> dan <InlineMath math="y\ge2\Rightarrow0<x\le\frac14" />. Jadi <strong className="text-rose-100"><InlineMath math="0<x\le\frac14" /> atau <InlineMath math="x\ge\frac12" /></strong>.</p>
              </ExampleCard>
            </div>
          </ContentSection>

          <CurveComparisonIllustration />

          <ContentSection title="Peta konsep dan jebakan umum" eyebrow="Penutup · bekal mengajar" icon={<BookOpen className="h-5 w-5" />} tone="violet">
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-slate-950/40 p-2"><table className="w-full min-w-[720px] text-left font-body text-sm"><thead className="bg-slate-950/60 text-cyan-100"><tr><th className="px-4 py-3">Situasi</th><th className="px-4 py-3">Langkah utama</th><th className="px-4 py-3">Pengingat</th></tr></thead><tbody className="text-white/75">{[["Basis naik", "$a>1$", "Tanda tetap"],["Basis turun", "$0<a<1$", "Tanda berbalik"],["Isi logaritma", "$f(x)>0$", "Syarat domain"],["Bentuk kuadrat", "$y=\\log_a x$", "Kembali ke x dengan arah basis"]].map(([situation, step, note], index) => <tr key={situation} className={`border-t border-white/5 ${index % 2 === 0 ? "bg-white/[0.025]" : ""}`}><td className="px-4 py-3 font-semibold text-white">{situation}</td><td className="px-4 py-3 text-cyan-100"><InlineMath math={step.slice(1, -1)} /></td><td className="px-4 py-3">{note}</td></tr>)}</tbody></table></div>
            <div className="space-y-4">
              <ColorCard tone="rose"><p className="font-bold text-rose-100">Jangan lupa domain</p><p className="mt-2 text-sm leading-relaxed text-white/70">Isi setiap logaritma harus positif, bukan sekadar hasil akhir yang terlihat benar.</p></ColorCard>
              <ColorCard tone="amber"><p className="font-bold text-amber-100">Cek arah basis</p><p className="mt-2 text-sm leading-relaxed text-white/70">Basis di antara <InlineMath math="0" /> dan <InlineMath math="1" /> membuat tanda perbandingan berbalik.</p></ColorCard>
              <ColorCard tone="emerald"><p className="font-bold text-emerald-100">Uji kembali</p><p className="mt-2 text-sm leading-relaxed text-white/70">Masukkan titik uji dari interval jawaban ke bentuk logaritma semula.</p></ColorCard>
            </div>
            <blockquote className="rounded-xl border border-white/10 border-l-2 border-cyan-300 bg-slate-950/35 p-4 font-body text-sm leading-relaxed text-cyan-50"><strong>Pesan untuk guru:</strong> biasakan siswa menulis “domain dahulu, arah basis kemudian”. Urutan ini membuat kesalahan tanda dan nilai yang tidak boleh masuk menjadi lebih mudah terlihat.</blockquote>
          </ContentSection>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-center font-body text-xs text-white/45"><span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Cek domain</span><span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Cek basis</span><span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Uji kembali</span></div>
      </main>
    </div>
  );
};

export default SmaPertidaksamaanLogaritmaPage;