import type { ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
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

const Formula = ({
  children,
  tone = "cyan",
  align = "center",
}: {
  children: string;
  tone?: Tone;
  align?: "left" | "center";
}) => (
  <div className={`my-3 overflow-x-auto rounded-xl border px-4 py-3 text-cyan-100 ${toneClasses[tone]} ${align === "left" ? "text-left [&_.katex-display]:!text-left" : "text-center"}`}>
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
  <section className={`overflow-hidden rounded-3xl border shadow-xl shadow-black/15 ${toneClasses[tone]}`}>
    <div className="flex items-center gap-4 px-5 py-5 text-left">
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-xl bg-white/10 p-2 text-white">{icon}</span>
        <span>
          <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>
          <span className="font-display text-base font-bold text-white md:text-lg">{title}</span>
        </span>
      </span>
    </div>
    <div className="space-y-4 px-5 pb-6">{children}</div>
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

const NumberLineSigns = ({
  firstRoot,
  secondRoot,
  rootsIncluded,
}: {
  firstRoot: string;
  secondRoot: string;
  rootsIncluded: boolean;
}) => (
  <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/30 px-3 py-2">
    <p className="mb-1 text-xs font-bold text-white/70">Garis bilangan untuk <InlineMath math="y" /></p>
    <svg
      viewBox="0 0 480 82"
      role="img"
      aria-label={`Pola tanda positif, negatif, positif dengan batas ${firstRoot} dan ${secondRoot}; ${rootsIncluded ? "batas termasuk" : "batas tidak termasuk"}`}
      className="h-auto w-full"
    >
      <text x="96" y="21" textAnchor="middle" fill="#86efac" fontSize="18" fontWeight="700">+</text>
      <text x="240" y="21" textAnchor="middle" fill="#fda4af" fontSize="18" fontWeight="700">−</text>
      <text x="384" y="21" textAnchor="middle" fill="#86efac" fontSize="18" fontWeight="700">+</text>
      <path d="M32 36 H448" stroke="#cbd5e1" strokeOpacity=".7" strokeWidth="2" />
      <circle cx="160" cy="36" r="5" fill={rootsIncluded ? "#fcd34d" : "#ffffff"} stroke={rootsIncluded ? "#fcd34d" : "#000000"} strokeWidth="2" />
      <circle cx="320" cy="36" r="5" fill={rootsIncluded ? "#fcd34d" : "#ffffff"} stroke={rootsIncluded ? "#fcd34d" : "#000000"} strokeWidth="2" />
      <text x="160" y="66" textAnchor="middle" fill="#fde68a" fontSize="13">{firstRoot}</text>
      <text x="320" y="66" textAnchor="middle" fill="#fde68a" fontSize="13">{secondRoot}</text>
      <text x="32" y="66" textAnchor="start" fill="#cbd5e1" fontSize="12">−∞</text>
      <text x="448" y="66" textAnchor="end" fill="#cbd5e1" fontSize="12">+∞</text>
    </svg>
  </div>
);

const CurveComparisonIllustration = () => {
  return (
    <ColorCard tone="violet">
      <div className="flex items-start gap-3">
        <Target className="mt-0.5 h-5 w-5 shrink-0 text-violet-200" />
        <div>
          <p className="font-display text-base font-bold text-violet-100">Cara membaca dua kurva</p>
          <p className="mt-1 font-body text-sm leading-relaxed text-violet-50/85">
            Bandingkan kedua kurva pada <strong>nilai x yang sama</strong>. Titik berlabel <InlineMath math="f(x)" /> berada di atas titik
            berlabel <InlineMath math="g(x)" />.
          </p>
        </div>
      </div>
      <div className="mt-4 mx-auto w-full max-w-xl">
        <svg viewBox="0 0 520 265" role="img" aria-label="Pada x yang sama, kurva f(x) berada di atas kurva g(x)" className="h-auto w-full rounded-2xl border border-white/10 bg-slate-950/45">
          <path d="M48 220 H488 M94 22 V220" stroke="#94a3b8" strokeOpacity=".6" />
          <path d="M94 42 V220 M180 42 V220 M266 42 V220 M352 42 V220 M438 42 V220" stroke="#64748b" strokeOpacity=".12" strokeDasharray="4 6" />
          <path d="M48 136 C130 96 220 124 352 96 S430 84 488 104" fill="none" stroke="#67e8f9" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 180 C130 212 220 164 352 190 S430 190 488 164" fill="none" stroke="#c4b5fd" strokeWidth="4" strokeLinecap="round" />
          <line x1="352" y1="96" x2="352" y2="190" stroke="#86efac" strokeWidth="3" strokeDasharray="6 5" />
          <circle cx="352" cy="96" r="6" fill="#67e8f9" stroke="#ecfeff" strokeWidth="2" />
          <circle cx="352" cy="190" r="6" fill="#a78bfa" stroke="#f5f3ff" strokeWidth="2" />
          <text x="363" y="84" fill="#bae6fd" fontSize="12" fontWeight="700">f(x)</text>
          <text x="363" y="178" fill="#ddd6fe" fontSize="12" fontWeight="700">g(x)</text>
          <text x="358" y="237" fill="#cbd5e1" fontSize="11">x yang sama</text>
          <text x="470" y="98" fill="#67e8f9" fontSize="13" fontWeight="800">f</text>
          <text x="470" y="169" fill="#c4b5fd" fontSize="13" fontWeight="800">g</text>
        </svg>
      </div>
      <div className="mt-4 space-y-3">
        <div className="rounded-xl border border-emerald-300/30 bg-emerald-300/10 px-4 py-3 text-center">
          <p className="font-body text-sm font-bold text-emerald-100">Kurva <InlineMath math="f(x)" /> di atas kurva <InlineMath math="g(x)" /></p>
          <div className="mt-1 text-xl font-black text-emerald-50 md:text-2xl"><BlockMath math="\boxed{f(x)>g(x)}" /></div>
        </div>
        <div className="rounded-xl border border-violet-300/30 bg-violet-300/10 px-4 py-3 text-center">
          <p className="font-body text-sm font-bold text-violet-100">Kurva <InlineMath math="g(x)" /> di bawah kurva <InlineMath math="f(x)" /></p>
          <div className="mt-1 text-xl font-black text-violet-50 md:text-2xl"><BlockMath math="\boxed{g(x)<f(x)}" /></div>
        </div>
      </div>
    </ColorCard>
  );
};

const SmaPertidaksamaanEksponenPage = () => {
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
          <Accordion title="Bentuk I · ikuti arah basisnya" eyebrow="Sub-bab 1 · aturan utama pertidaksamaan" icon={<Scale className="h-5 w-5" />} tone="cyan">
            <ColorCard tone="cyan">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-200" />
                <div>
                  <p className="mt-1 font-body text-base leading-relaxed text-cyan-50/90 md:text-lg">
                    Fungsi eksponen dengan basis lebih besar dari <InlineMath math="1" /> bergerak naik, sedangkan basis di antara <InlineMath math="0" /> dan <InlineMath math="1" /> bergerak turun. Karena itu, tanda pertidaksamaan <strong>tetap</strong> untuk <InlineMath math="a>1" />, tetapi <strong>berbalik</strong> untuk <InlineMath math="0<a<1" />.
                  </p>
                </div>
              </div>
              <Formula tone="cyan" align="left">{"\\begin{alignedat}{2}\\text{Jika }a>1, &&&\\\\\\hspace{-0.4em}\\text{maka }\\;&a^{f(x)}&\\;>&\\;a^{g(x)}\\\\&f(x)&\\;>&\\;g(x).\\end{alignedat}"}</Formula>
              <Formula tone="cyan" align="left">{"\\begin{alignedat}{2}\\text{Jika }0<a<1, &&&\\\\\\hspace{-0.4em}\\text{maka }\\;&a^{f(x)}&\\;>&\\;a^{g(x)}\\\\&f(x)&\\;<&\\;g(x).\\end{alignedat}"}</Formula>
              <div className="rounded-xl border border-cyan-200/20 bg-slate-950/25 p-4">
                <p className="font-display text-sm font-bold text-cyan-100">Asal-usul arah tanda</p>
                <p className="mt-2 font-body text-sm leading-relaxed text-cyan-50/85">
                  Jika <InlineMath math="a>1" />, fungsi <InlineMath math="a^t" /> meningkat: pangkat yang lebih besar menghasilkan nilai yang lebih besar, jadi tanda tetap.
                  Jika <InlineMath math="0<a<1" />, tulis <InlineMath math="a=\frac{1}{b}" /> dengan <InlineMath math="b>1" />. Saat pangkat membesar, nilai <InlineMath math="\frac{1}{b^t}" /> mengecil, sehingga arah perbandingan berbalik.
                </p>
                <div className="mt-3 space-y-2">
                  <BlockMath math="\begin{aligned}u>v,\ a>1&\Longrightarrow a^u>a^v\\u>v,\ 0<a<1&\Longrightarrow a^u<a^v\end{aligned}" />
                  <BlockMath math="2^1<2^2" />
                  <BlockMath math="\left(\frac{1}{2}\right)^1>\left(\frac{1}{2}\right)^2" />
                </div>
              </div>
              <blockquote className="rounded-xl border-l-4 border-yellow-300 bg-yellow-300/10 px-4 py-3 font-body text-sm leading-relaxed text-yellow-50">
                <strong>Tips:</strong> sebelum mengerjakan, tulis dulu apakah basisnya lebih besar dari <InlineMath math="1" /> atau berada di antara <InlineMath math="0" /> dan <InlineMath math="1" />. Langkah kecil ini mencegah tanda tertukar.
              </blockquote>
            </ColorCard>

            <ColorCard tone="blue">
              <p className="font-display text-base font-bold text-blue-100">Tabel keputusan cepat</p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">Jika <strong className="text-lg font-bold text-blue-100 sm:text-xl"><InlineMath math="a^{f(x)}>a^{g(x)}" /></strong>, bandingkan pangkatnya sesuai syarat basis:</p>
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                <table className="w-full table-fixed text-left font-body text-xs">
                  <thead className="bg-slate-950/45 text-blue-100"><tr><th className="w-1/2 px-2 py-2">Syarat basis</th><th className="px-2 py-2">Kesimpulan</th></tr></thead>
                  <tbody className="text-white/75">
                    <tr className="border-t border-white/10"><td className="px-2 py-2 text-base sm:text-lg"><InlineMath math="a>1" /></td><td className="px-2 py-2 text-base font-bold text-emerald-200 sm:text-lg"><InlineMath math="f(x)>g(x)" /></td></tr>
                    <tr className="border-t border-white/10"><td className="px-2 py-2 text-base sm:text-lg"><InlineMath math="0<a<1" /></td><td className="px-2 py-2 text-base font-bold text-rose-200 sm:text-lg"><InlineMath math="f(x)<g(x)" /></td></tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">Untuk tanda <InlineMath math="<,\ \le,\ \ge" />, alurnya sama. Hanya simbol akhirnya yang mengikuti aturan basis.</p>
            </ColorCard>

            <CurveComparisonIllustration />

            <div className="space-y-4">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan penyelesaian dari <InlineMath math="2^{x+1}>8" />.</>}>
                <p>Karena <InlineMath math="2>1" />, tanda tidak berubah. Ubah <InlineMath math="8=2^3" />:</p>
                <Formula tone="emerald">{"\\begin{aligned}2^{x+1}&>2^3\\\\x+1&>3\\\\x&>2\\end{aligned}"}</Formula>
                <p className="text-emerald-100"><strong>Jawaban:</strong> <InlineMath math="x>2" />.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Selesaikan <InlineMath math="\left(\frac14\right)^{x-2}<\left(\frac14\right)^3" />.</>}>
                <p>Basis <InlineMath math="\frac14" /> berada di antara <InlineMath math="0" /> dan <InlineMath math="1" />, jadi tanda berbalik:</p>
                <Formula tone="blue">{"\\begin{aligned}x-2&>3\\\\x&>5\\end{aligned}"}</Formula>
                <p className="text-blue-100"><strong>Jawaban:</strong> <InlineMath math="x>5" />.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="violet" question={<>Tentukan himpunan penyelesaian <InlineMath math="9^{x-1}>27^{x-2}" />.</>}>
                <p>Ubah ke basis <InlineMath math="3" />: <InlineMath math="9=3^2" /> dan <InlineMath math="27=3^3" />.</p>
                <Formula tone="violet">{"\\begin{aligned}3^{2x-2}&>3^{3x-6}\\\\2x-2&>3x-6\\\\x&<4\\end{aligned}"}</Formula>
                <p className="text-violet-100"><strong>Jawaban:</strong> <InlineMath math="x<4" />.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion title="Bentuk II · ubah menjadi pertidaksamaan kuadrat" eyebrow="Sub-bab 2 · substitusi dan garis bilangan" icon={<BarChart3 className="h-5 w-5" />} tone="amber">
            <ColorCard tone="amber">
              <p className="mt-1 font-body text-base leading-relaxed text-amber-50/90 md:text-lg">
                Saat bentuk <InlineMath math="a^{2f(x)}" /> dan <InlineMath math="a^{f(x)}" /> muncul bersama, jadikan pangkat itu variabel baru. Misalkan <InlineMath math="y=a^{f(x)}" /> sehingga <InlineMath math="a^{2f(x)}=y^2" />. Ingat: karena <InlineMath math="a^{f(x)}>0" />, nilai <InlineMath math="y" /> wajib positif.
              </p>
              <Formula tone="amber">{"\\begin{aligned}y&=a^{f(x)}>0\\\\py^2+qy+r&\\gtreqless0\\end{aligned}"}</Formula>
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
                <Formula tone="emerald">{"\\begin{aligned}y^2-10y+9&\\le0\\\\(y-1)(y-9)&\\le0\\end{aligned}"}</Formula>
                <NumberLineSigns firstRoot="1" secondRoot="9" rootsIncluded />
                <Formula tone="emerald">{"1\\le y\\le9"}</Formula>
                <p>Kembalikan ke basis <InlineMath math="3" />: <InlineMath math="3^0\le3^x\le3^2" />, sehingga <strong className="text-emerald-100"><InlineMath math="0\le x\le2" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan penyelesaian <InlineMath math="2^{2x}-6\cdot2^x+8>0" />.</>}>
                <p>Ambil <InlineMath math="y=2^x>0" />:</p>
                <Formula tone="blue">{"\\begin{aligned}y^2-6y+8&>0\\\\(y-2)(y-4)&>0\\end{aligned}"}</Formula>
                <NumberLineSigns firstRoot="2" secondRoot="4" rootsIncluded={false} />
                <Formula tone="blue">{"y<2\\quad\\text{atau}\\quad y>4"}</Formula>
                <p>Karena <InlineMath math="2^x<2^1" /> atau <InlineMath math="2^x>2^2" />, diperoleh <strong className="text-blue-100"><InlineMath math="x<1" /> atau <InlineMath math="x>2" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="rose" question={<>Selesaikan <InlineMath math="2^x+4\cdot2^{-x}\ge5" />.</>}>
                <p>Kalikan seluruh ruas dengan <InlineMath math="2^x" />. Karena <InlineMath math="2^x>0" />, tanda pertidaksamaan tetap:</p>
                <Formula tone="rose">{"\\begin{aligned}(2^x)(2^x)+4(2^{-x})(2^x)&\\ge5(2^x)\\\\2^{2x}+4&\\ge5\\cdot2^x\\\\2^{2x}-5\\cdot2^x+4&\\ge0\\end{aligned}"}</Formula>
                <p>Misalkan <InlineMath math="y=2^x>0" />. Persamaan menjadi:</p>
                <Formula tone="rose">{"\\begin{aligned}y^2-5y+4&\\ge0\\\\(y-1)(y-4)&\\ge0\\end{aligned}"}</Formula>
                <NumberLineSigns firstRoot="1" secondRoot="4" rootsIncluded />
                <Formula tone="rose">{"y\\le1\\quad\\text{atau}\\quad y\\ge4"}</Formula>
                <p>Terjemahkan kembali: <InlineMath math="2^x\le2^0" /> atau <InlineMath math="2^x\ge2^2" />.</p>
                <p>Jadi, himpunan penyelesaiannya:</p>
                <Formula tone="rose">{"x\\le0\\quad\\text{atau}\\quad x\\ge2"}</Formula>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion title="Peta konsep dan jebakan umum" eyebrow="Penutup · bekal mengajar" icon={<BookOpen className="h-5 w-5" />} tone="violet">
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