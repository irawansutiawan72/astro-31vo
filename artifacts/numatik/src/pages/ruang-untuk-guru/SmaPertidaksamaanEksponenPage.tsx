import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Rocket,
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

const toneClasses: Record<Tone, string> = {
  cyan: "border-cyan-300/35 bg-cyan-400/10",
  emerald: "border-emerald-300/35 bg-emerald-400/10",
  amber: "border-amber-300/35 bg-amber-400/10",
  violet: "border-violet-300/35 bg-violet-400/10",
  rose: "border-rose-300/35 bg-rose-400/10",
  blue: "border-blue-300/35 bg-blue-400/10",
};

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={math} />;

const Formula = ({ children, tone = "cyan" }: { children: string; tone?: Tone }) => (
  <div className={`my-3 overflow-x-auto rounded-xl border px-4 py-3 text-center text-cyan-100 ${toneClasses[tone]}`}>
    <BlockMath math={children} />
  </div>
);

const ColorCard = ({
  tone = "cyan",
  children,
  className = "",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) => (
  <div className={`rounded-2xl border p-4 shadow-lg shadow-black/10 ${toneClasses[tone]} ${className}`}>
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
  <div className={`rounded-2xl border p-4 ${toneClasses[tone]}`}>
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white">
        Contoh {number}
      </span>
      <span className="rounded-full border border-white/15 bg-slate-950/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/65">
        {difficulty}
      </span>
    </div>
    <div className="rounded-xl bg-slate-950/50 p-3 font-body text-sm leading-relaxed text-white">{question}</div>
    <div className="mt-3 border-l-2 border-white/25 pl-3 font-body text-sm leading-relaxed text-white/80">
      <p className="mb-2 text-[10px] font-black uppercase tracking-[0.18em] text-white/45">Pembahasan detail</p>
      {children}
    </div>
  </div>
);

const Accordion = ({
  id,
  title,
  eyebrow,
  icon,
  tone,
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  eyebrow: string;
  icon: ReactNode;
  tone: Tone;
  open: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) => (
  <section className={`overflow-hidden rounded-3xl border shadow-xl shadow-black/15 ${toneClasses[tone]}`}>
    <button
      type="button"
      onClick={() => onToggle(id)}
      aria-expanded={open}
      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-white/[0.04]"
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-xl bg-white/10 p-2 text-white">{icon}</span>
        <span>
          <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>
          <span className="font-display text-base font-bold text-white md:text-lg">{title}</span>
        </span>
      </span>
      {open ? <ChevronUp className="h-5 w-5 shrink-0 text-white/70" /> : <ChevronDown className="h-5 w-5 shrink-0 text-white/70" />}
    </button>
    {open && <div className="space-y-4 px-5 pb-6">{children}</div>}
  </section>
);

const SignChart = () => (
  <div className="overflow-x-auto rounded-2xl border border-amber-300/25 bg-slate-950/35 p-4">
    <p className="mb-3 font-body text-xs font-black uppercase tracking-[0.18em] text-amber-100/75">Pola tanda kuadrat</p>
    <table className="w-full min-w-[680px] table-fixed text-center font-body text-sm text-white/80">
      <thead className="bg-slate-950/45 text-amber-100">
        <tr>
          <th className="w-40 px-3 py-3 text-left">Wilayah</th>
          <th className="px-3 py-3"><InlineMath math="y<y_1" /></th>
          <th className="px-3 py-3"><InlineMath math="y=y_1" /></th>
          <th className="px-3 py-3"><InlineMath math="y_1<y<y_2" /></th>
          <th className="px-3 py-3"><InlineMath math="y=y_2" /></th>
          <th className="px-3 py-3"><InlineMath math="y>y_2" /></th>
        </tr>
      </thead>
      <tbody>
        <tr className="border-t border-white/10">
          <th className="px-3 py-3 text-left font-semibold">Tanda jika <InlineMath math="p>0" /></th>
          <td className="px-3 py-3 text-emerald-200">+</td>
          <td className="px-3 py-3">0</td>
          <td className="px-3 py-3 text-rose-200">−</td>
          <td className="px-3 py-3">0</td>
          <td className="px-3 py-3 text-emerald-200">+</td>
        </tr>
        <tr className="border-t border-white/10">
          <th className="px-3 py-3 text-left font-semibold">Tanda jika <InlineMath math="p<0" /></th>
          <td className="px-3 py-3 text-rose-200">−</td>
          <td className="px-3 py-3">0</td>
          <td className="px-3 py-3 text-emerald-200">+</td>
          <td className="px-3 py-3">0</td>
          <td className="px-3 py-3 text-rose-200">−</td>
        </tr>
        <tr className="border-t border-white/10 text-xs text-white/60">
          <th className="px-3 py-3 text-left font-semibold">Posisi akar</th>
          <td className="px-3 py-3">di luar akar</td>
          <td className="px-3 py-3">akar</td>
          <td className="px-3 py-3">di antara akar</td>
          <td className="px-3 py-3">akar</td>
          <td className="px-3 py-3">di luar akar</td>
        </tr>
      </tbody>
    </table>
  </div>
);

const CurveComparisonIllustration = () => {
  const [position, setPosition] = useState<"above" | "below">("above");
  const fIsAbove = position === "above";
  const fY = fIsAbove ? 96 : 190;
  const gY = fIsAbove ? 190 : 96;

  return (
    <ColorCard tone="violet">
      <div className="flex flex-col gap-4 md:flex-row md:items-start">
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <Target className="mt-0.5 h-5 w-5 shrink-0 text-violet-200" />
            <div>
              <p className="font-display text-base font-bold text-violet-100">Cara membaca dua kurva</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-violet-50/85">
                “Di atas” atau “di bawah” selalu dibaca pada <strong>x yang sama</strong>. Tarik garis vertikal dari titik pada kurva
                <InlineMath math="f" /> ke kurva <InlineMath math="g" />, lalu bandingkan ketinggian keduanya.
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => { playPopSound(); setPosition("above"); }}
              className={`rounded-xl px-3 py-2 font-body text-xs font-bold transition ${fIsAbove ? "bg-emerald-300/25 text-emerald-100" : "bg-white/10 text-white/60"}`}
            >
              f(x) di atas g(x)
            </button>
            <button
              type="button"
              onClick={() => { playPopSound(); setPosition("below"); }}
              className={`rounded-xl px-3 py-2 font-body text-xs font-bold transition ${!fIsAbove ? "bg-rose-300/25 text-rose-100" : "bg-white/10 text-white/60"}`}
            >
              f(x) di bawah g(x)
            </button>
          </div>
        </div>
        <div className="w-full shrink-0 md:max-w-[390px]">
          <svg viewBox="0 0 520 265" role="img" aria-label={fIsAbove ? "Kurva f berada di atas kurva g pada x yang sama" : "Kurva f berada di bawah kurva g pada x yang sama"} className="h-auto w-full rounded-2xl border border-white/10 bg-slate-950/45">
            <path d="M48 220 H488 M94 22 V220" stroke="#94a3b8" strokeOpacity=".6" />
            <path d="M94 42 V220 M180 42 V220 M266 42 V220 M352 42 V220 M438 42 V220" stroke="#64748b" strokeOpacity=".12" strokeDasharray="4 6" />
            <path d="M48 96 H488 M48 190 H488" stroke="#64748b" strokeOpacity=".14" strokeDasharray="4 6" />
            <path d="M48 171 C125 126 182 132 239 164 S355 203 488 74" fill="none" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
            <path d="M48 84 C126 124 183 115 239 80 S356 72 488 164" fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
            <text x="465" y="69" fill="#67e8f9" fontSize="13" fontWeight="800">f</text>
            <text x="465" y="180" fill="#c4b5fd" fontSize="13" fontWeight="800">g</text>
            <line x1="352" y1={fY} x2="352" y2={gY} stroke={fIsAbove ? "#86efac" : "#fda4af"} strokeWidth="3" strokeDasharray="6 5" />
            <circle cx="352" cy={fY} r="6" fill="#67e8f9" stroke="#ecfeff" strokeWidth="2" />
            <circle cx="352" cy={gY} r="6" fill="#a78bfa" stroke="#f5f3ff" strokeWidth="2" />
            <text x="363" y={fY - 9} fill="#bae6fd" fontSize="12" fontWeight="700">f(x)</text>
            <text x="363" y={gY + 17} fill="#ddd6fe" fontSize="12" fontWeight="700">g(x)</text>
            <text x="358" y="237" fill="#cbd5e1" fontSize="11">x yang sama</text>
          </svg>
        </div>
      </div>
      <div className={`mt-4 rounded-xl border px-4 py-3 font-body text-sm leading-relaxed ${fIsAbove ? "border-emerald-300/25 bg-emerald-300/10 text-emerald-50" : "border-rose-300/25 bg-rose-300/10 text-rose-50"}`}>
        {fIsAbove ? (
          <><strong>Kurva f lebih tinggi daripada kurva g.</strong> Jadi, pada nilai <InlineMath math="x" /> tersebut, nilai <InlineMath math="f(x)" /> lebih besar: <InlineMath math="f(x)>g(x)" />.</>
        ) : (
          <><strong>Kurva f lebih rendah daripada kurva g.</strong> Jadi, pada nilai <InlineMath math="x" /> tersebut, nilai <InlineMath math="f(x)" /> lebih kecil: <InlineMath math="f(x)<g(x)" />.</>
        )}
      </div>
      <p className="mt-3 font-body text-xs leading-relaxed text-white/60">
        Bayangkan dua seluncuran: untuk satu posisi mendatar yang sama, seluncuran yang lebih tinggi memiliki nilai <InlineMath math="y" /> lebih besar. Itulah arti “berada di atas”.
      </p>
    </ColorCard>
  );
};

const SmaPertidaksamaanEksponenPage = () => {
  const allSections = ["direction", "quadratic", "summary"];
  const [expanded, setExpanded] = useState(allSections);

  const toggle = (id: string) => {
    playPopSound();
    setExpanded((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[650px] bg-[radial-gradient(ellipse_at_top,_rgba(14,165,233,0.25),_transparent_65%)]" />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 pt-16">
        <header className="relative mb-8 overflow-hidden rounded-[2rem] border border-cyan-200/25 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-fuchsia-600/20 p-6 shadow-2xl shadow-cyan-950/30 md:p-10">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-cyan-300/15 blur-3xl" />
          <div className="relative">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-100">
                <BookOpen className="h-4 w-4" /> Buku Animasi Matematika · SMA
              </div>
              <h1 className="font-display text-3xl font-black leading-tight text-white md:text-5xl">
                Pertidaksamaan <span className="text-cyan-300 text-glow-cyan">Eksponen</span>
              </h1>
              <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-white/75 md:text-base">
                Ikuti arah grafiknya, jaga tanda pertidaksamaannya, lalu ubah bentuk kuadrat menjadi lebih bersahabat dengan substitusi.
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-4">
          <Accordion id="direction" title="Bentuk I · ikuti arah basisnya" eyebrow="Sub-bab 1 · aturan utama pertidaksamaan" icon={<Scale className="h-5 w-5" />} tone="cyan" open={expanded.includes("direction")} onToggle={toggle}>
            <ColorCard tone="cyan">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-200" />
                <div>
                  <p className="font-display text-base font-bold text-cyan-100">Ringkasan intisari</p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-cyan-50/85">
                    Fungsi eksponen dengan basis lebih besar dari <InlineMath math="1" /> bergerak naik, sedangkan basis di antara <InlineMath math="0" /> dan <InlineMath math="1" /> bergerak turun. Karena itu, tanda pertidaksamaan <strong>tetap</strong> untuk <InlineMath math="a>1" />, tetapi <strong>berbalik</strong> untuk <InlineMath math="0<a<1" />.
                  </p>
                </div>
              </div>
              <Formula tone="cyan">{"\\begin{aligned} a>1 &:&& a^{f(x)}>a^{g(x)}\\Longleftrightarrow f(x)>g(x) \\\\ 0<a<1 &:&& a^{f(x)}>a^{g(x)}\\Longleftrightarrow f(x)<g(x) \\end{aligned}"}</Formula>
              <blockquote className="rounded-xl border-l-4 border-yellow-300 bg-yellow-300/10 px-4 py-3 font-body text-sm leading-relaxed text-yellow-50">
                <strong>Tips:</strong> sebelum mengerjakan, tulis dulu apakah basisnya lebih besar dari <InlineMath math="1" /> atau berada di antara <InlineMath math="0" /> dan <InlineMath math="1" />. Langkah kecil ini mencegah tanda tertukar.
              </blockquote>
            </ColorCard>

            <ColorCard tone="blue">
              <p className="font-display text-base font-bold text-blue-100">Tabel keputusan cepat</p>
              <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full min-w-[380px] text-left font-body text-xs">
                  <thead className="bg-slate-950/45 text-blue-100"><tr><th className="px-3 py-3">Syarat basis</th><th className="px-3 py-3">Jika ruas kiri &gt; kanan</th><th className="px-3 py-3">Arah</th></tr></thead>
                  <tbody className="text-white/75">
                    <tr className="border-t border-white/10"><td className="px-3 py-3"><InlineMath math="a>1" /></td><td className="px-3 py-3"><InlineMath math="a^{f(x)}>a^{g(x)}" /></td><td className="px-3 py-3 font-bold text-emerald-200"><InlineMath math="f(x)>g(x)" /></td></tr>
                    <tr className="border-t border-white/10"><td className="px-3 py-3"><InlineMath math="0<a<1" /></td><td className="px-3 py-3"><InlineMath math="a^{f(x)}>a^{g(x)}" /></td><td className="px-3 py-3 font-bold text-rose-200"><InlineMath math="f(x)<g(x)" /></td></tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">Untuk tanda <InlineMath math="<,\ \le,\ \ge" />, alurnya sama. Hanya simbol akhirnya yang mengikuti aturan basis.</p>
            </ColorCard>

            <CurveComparisonIllustration />

            <div className="space-y-4">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan penyelesaian dari <InlineMath math="2^{x+1}>8" />.</>}>
                <p>Karena <InlineMath math="2>1" />, tanda tidak berubah. Ubah <InlineMath math="8=2^3" />:</p>
                <Formula tone="emerald">{"2^{x+1}>2^3\\Rightarrow x+1>3\\Rightarrow x>2"}</Formula>
                <p className="text-emerald-100"><strong>Jawaban:</strong> <InlineMath math="x>2" />.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Selesaikan <InlineMath math="\left(\frac14\right)^{x-2}<\left(\frac14\right)^3" />.</>}>
                <p>Basis <InlineMath math="\frac14" /> berada di antara <InlineMath math="0" /> dan <InlineMath math="1" />, jadi tanda berbalik:</p>
                <Formula tone="blue">{"x-2>3\\Rightarrow x>5"}</Formula>
                <p className="text-blue-100"><strong>Jawaban:</strong> <InlineMath math="x>5" />.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="violet" question={<>Tentukan himpunan penyelesaian <InlineMath math="9^{x-1}>27^{x-2}" />.</>}>
                <p>Ubah ke basis <InlineMath math="3" />: <InlineMath math="9=3^2" /> dan <InlineMath math="27=3^3" />.</p>
                <Formula tone="violet">{"3^{2x-2}>3^{3x-6}\\Rightarrow2x-2>3x-6\\Rightarrow x<4"}</Formula>
                <p className="text-violet-100"><strong>Jawaban:</strong> <InlineMath math="x<4" />.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="quadratic" title="Bentuk II · ubah menjadi pertidaksamaan kuadrat" eyebrow="Sub-bab 2 · substitusi dan garis bilangan" icon={<BarChart3 className="h-5 w-5" />} tone="amber" open={expanded.includes("quadratic")} onToggle={toggle}>
            <ColorCard tone="amber">
              <p className="font-display text-base font-bold text-amber-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-amber-50/85">
                Saat bentuk <InlineMath math="a^{2f(x)}" /> dan <InlineMath math="a^{f(x)}" /> muncul bersama, jadikan pangkat itu variabel baru. Misalkan <InlineMath math="y=a^{f(x)}" /> sehingga <InlineMath math="a^{2f(x)}=y^2" />. Ingat: karena <InlineMath math="a^{f(x)}>0" />, nilai <InlineMath math="y" /> wajib positif.
              </p>
              <Formula tone="amber">{"p\\left(a^{f(x)}\\right)^2+q\\,a^{f(x)}+r\\gtreqless0\\quad\\xrightarrow{\\ y=a^{f(x)}>0\\ }\\quad py^2+qy+r\\gtreqless0"}</Formula>
              <div className="space-y-3">
                <div className="rounded-xl border border-white/10 bg-slate-950/25 p-3 text-sm text-white/75"><strong className="text-amber-100">1. Substitusi:</strong> tetapkan <InlineMath math="y=a^{f(x)}" />.</div>
                <div className="rounded-xl border border-white/10 bg-slate-950/25 p-3 text-sm text-white/75"><strong className="text-amber-100">2. Cari interval y:</strong> gunakan faktorisasi atau rumus kuadrat.</div>
                <div className="rounded-xl border border-white/10 bg-slate-950/25 p-3 text-sm text-white/75"><strong className="text-amber-100">3. Kembali ke x:</strong> terjemahkan <InlineMath math="y" /> dengan syarat <InlineMath math="y>0" />.</div>
              </div>
              <blockquote className="mt-4 rounded-xl border-l-4 border-rose-300 bg-rose-300/10 px-4 py-3 font-body text-sm leading-relaxed text-rose-50">
                <TriangleAlert className="mr-2 inline h-4 w-4 align-text-bottom" /> <strong>Catatan penting:</strong> akar substitusi yang nol atau negatif langsung ditolak karena bentuk eksponen selalu bernilai positif.
              </blockquote>
            </ColorCard>
            <SignChart />
            <div className="space-y-4">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Selesaikan <InlineMath math="3^{2x}-10\cdot3^x+9\le0" />.</>}>
                <p>Misalkan <InlineMath math="y=3^x>0" />. Maka:</p>
                <Formula tone="emerald">{"y^2-10y+9\\le0\\Rightarrow(y-1)(y-9)\\le0\\Rightarrow1\\le y\\le9"}</Formula>
                <p>Kembalikan ke basis <InlineMath math="3" />: <InlineMath math="3^0\le3^x\le3^2" />, sehingga <strong className="text-emerald-100"><InlineMath math="0\le x\le2" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan penyelesaian <InlineMath math="2^{2x}-6\cdot2^x+8>0" />.</>}>
                <p>Ambil <InlineMath math="y=2^x>0" />:</p>
                <Formula tone="blue">{"y^2-6y+8>0\\Rightarrow(y-2)(y-4)>0\\Rightarrow y<2\\text{ atau }y>4"}</Formula>
                <p>Karena <InlineMath math="2^x<2^1" /> atau <InlineMath math="2^x>2^2" />, diperoleh <strong className="text-blue-100"><InlineMath math="x<1" /> atau <InlineMath math="x>2" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="rose" question={<>Selesaikan <InlineMath math="4^x-5\cdot2^x+4\ge0" />.</>}>
                <p>Ubah <InlineMath math="4^x=(2^x)^2" />, lalu misalkan <InlineMath math="y=2^x>0" />:</p>
                <Formula tone="rose">{"y^2-5y+4\\ge0\\Rightarrow(y-1)(y-4)\\ge0\\Rightarrow y\\le1\\text{ atau }y\\ge4"}</Formula>
                <p>Terjemahkan kembali: <InlineMath math="2^x\le2^0" /> atau <InlineMath math="2^x\ge2^2" />. Jadi <strong className="text-rose-100"><InlineMath math="x\le0" /> atau <InlineMath math="x\ge2" /></strong>.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="summary" title="Peta konsep dan jebakan umum" eyebrow="Penutup · bekal mengajar" icon={<BookOpen className="h-5 w-5" />} tone="violet" open={expanded.includes("summary")} onToggle={toggle}>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[720px] text-left font-body text-sm">
                <thead className="bg-slate-950/60 text-cyan-100"><tr><th className="px-4 py-3">Situasi</th><th className="px-4 py-3">Langkah utama</th><th className="px-4 py-3">Pengingat</th></tr></thead>
                <tbody className="text-white/75">
                  {[
                    ["Basis naik", "$a>1$", "Tanda tetap"],
                    ["Basis turun", "$0<a<1$", "Tanda berbalik"],
                    ["Bentuk kuadrat", "$y=a^{f(x)}$", "Wajib cek y>0"],
                    ["Dua akar", "$(y-y_1)(y-y_2)$", "Uji interval pada garis bilangan"],
                  ].map(([situation, step, note], index) => (
                    <tr key={situation} className={`border-t border-white/5 ${index % 2 === 0 ? "bg-white/[0.025]" : ""}`}>
                      <td className="px-4 py-3 font-semibold text-white">{situation}</td>
                      <td className="px-4 py-3 text-cyan-100"><InlineMath math={step.slice(1, -1)} /></td>
                      <td className="px-4 py-3">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="space-y-3">
              <ColorCard tone="rose"><p className="font-bold text-rose-100">Jangan lupa membalik tanda</p><p className="mt-2 text-sm leading-relaxed text-white/70">Khusus untuk <InlineMath math="0<a<1" />, arah perbandingan eksponen berubah.</p></ColorCard>
              <ColorCard tone="amber"><p className="font-bold text-amber-100">Jangan menerima semua akar</p><p className="mt-2 text-sm leading-relaxed text-white/70">Substitusi <InlineMath math="y=a^{f(x)}" /> hanya menerima <InlineMath math="y>0" />.</p></ColorCard>
              <ColorCard tone="emerald"><p className="font-bold text-emerald-100">Selalu cek interval</p><p className="mt-2 text-sm leading-relaxed text-white/70">Untuk pertidaksamaan kuadrat, uji tanda di setiap interval akar sebelum menulis jawaban.</p></ColorCard>
            </div>
            <blockquote className="rounded-2xl border border-cyan-300/25 bg-cyan-300/10 p-4 font-body text-sm leading-relaxed text-cyan-50">
              <strong>Pesan untuk guru:</strong> minta siswa menggambar sketsa naik-turun sebelum memanipulasi simbol. Dengan begitu, aturan “tanda berbalik” dipahami sebagai perilaku fungsi, bukan hafalan terpisah.
            </blockquote>
          </Accordion>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-center font-body text-xs text-white/45">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Cek basis</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Balik tanda jika perlu</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Cek y &gt; 0</span>
        </div>
      </main>
    </div>
  );
};

export default SmaPertidaksamaanEksponenPage;