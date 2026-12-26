import type { ReactNode } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Link2,
  Sparkles,
  Target,
} from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

type Tone = "cyan" | "emerald" | "amber" | "violet" | "rose" | "blue" | "fuchsia";

const toneClasses: Record<Tone, string> = {
  cyan: "border-cyan-300/35 bg-cyan-400/10",
  emerald: "border-emerald-300/35 bg-emerald-400/10",
  amber: "border-amber-300/35 bg-amber-400/10",
  violet: "border-violet-300/35 bg-violet-400/10",
  rose: "border-rose-300/35 bg-rose-400/10",
  blue: "border-blue-300/35 bg-blue-400/10",
  fuchsia: "border-fuchsia-300/35 bg-fuchsia-400/10",
};

const toTeacherLogNotation = (math: string) =>
  math.replace(/\\log_(\{[^{}]+\}|[A-Za-z0-9]+)/g, (_match, rawBase: string) => {
    const base = rawBase.startsWith("{") ? rawBase.slice(1, -1) : rawBase;
    return `{}^{${base}}\\log `;
  });

const InlineMath = ({ math }: { math: string }) => <KaTeXInlineMath math={toTeacherLogNotation(math)} />;

const Formula = ({ children }: { children: string }) => (
  <div className="my-3 overflow-x-auto rounded-xl border border-white/10 bg-slate-950/55 px-4 py-3 text-center text-cyan-100">
    <BlockMath math={toTeacherLogNotation(children)} />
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
  tone,
  question,
  children,
}: {
  number: string;
  tone: Tone;
  question: ReactNode;
  children: ReactNode;
}) => (
  <div className={`rounded-2xl border p-4 ${toneClasses[tone]}`}>
    <div className="mb-3 flex items-center gap-2">
      <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white">
        Contoh {number}
      </span>
    </div>
    <div className="rounded-xl bg-slate-950/45 p-3 font-body text-sm leading-relaxed text-white">{question}</div>
    <div className="mt-3 border-l-2 border-white/25 pl-3 font-body text-sm leading-relaxed text-white/75">
      <p className="mb-1 text-[10px] font-black uppercase tracking-[0.18em] text-white/45">Pembahasan</p>
      {children}
    </div>
  </div>
);

const LessonSection = ({
  title,
  eyebrow,
  icon,
  tone,
  children,
}: {
  title: string;
  eyebrow?: string;
  icon: ReactNode;
  tone: Tone;
  children: ReactNode;
}) => (
  <section className={`overflow-hidden rounded-3xl border shadow-xl shadow-black/15 ${toneClasses[tone]}`}>
    <div className="flex items-center gap-4 px-5 py-5 text-left">
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-xl bg-white/10 p-2 text-white">{icon}</span>
        <span>
          {eyebrow && <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>}
          <span className="font-display text-base font-bold text-white md:text-lg">{title}</span>
        </span>
      </span>
    </div>
    <div className="space-y-4 px-5 pb-6">{children}</div>
  </section>
);

const SmaLogaritmaPage = () => {
  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,_rgba(14,165,233,0.26),_transparent_65%)]" />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 pt-16">
        <header className="relative mb-8 overflow-hidden rounded-[2rem] border border-cyan-200/25 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20 p-6 text-center shadow-2xl shadow-cyan-950/30 md:p-10">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-cyan-300/15 blur-3xl" />
          <div className="relative">
            <h1 className="font-display text-3xl font-black leading-tight text-cyan-100 drop-shadow-[0_0_18px_rgba(34,211,238,0.35)] md:text-5xl">
              KONSEP DAN SIFAT-SIFAT LOGARITMA
            </h1>
            <p className="mt-3 font-body text-sm text-white/65 md:text-base">Buku Animasi Matematika SMA · Eksponen dan Logaritma</p>
            <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-yellow-200/30 bg-yellow-300/10 p-4 text-left shadow-inner shadow-yellow-100/5 md:p-5">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-300" />
                <div>
                  <p className="font-display text-base font-bold text-yellow-100">Pernahkah kamu bertanya?</p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-yellow-50/80">
                    “2 dipangkatkan berapa supaya hasilnya 32?” Itulah logaritma! Yuk, kuasai konsep dan 8 sifat pentingnya langkah demi langkah.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="space-y-4">
          <LessonSection title="Logaritma adalah kebalikan perpangkatan" eyebrow="Mulai dari pertanyaan sederhana" icon={<Lightbulb className="h-5 w-5" />} tone="amber">
            <ColorCard tone="amber">
              <p className="font-body text-sm leading-relaxed text-amber-50/85">
                Perpangkatan menjawab pertanyaan <strong className="text-yellow-200">“hasilnya berapa?”</strong>. Logaritma membalik pertanyaan itu menjadi <strong className="text-yellow-200">“pangkatnya berapa?”</strong>.
              </p>
              <Formula>{"\\log_a b = c \\Longleftrightarrow a^c=b"}</Formula>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Basis", "a", "a > 0 dan a ≠ 1"],
                  ["Numerus", "b", "b > 0"],
                  ["Hasil logaritma", "c", "pangkat yang dicari"],
                ].map(([label, symbol, note]) => (
                  <div key={label} className="rounded-xl bg-slate-950/35 p-3 text-center">
                    <p className="text-xs font-bold text-white/55">{label}</p>
                    <p className="my-1 font-display text-2xl font-black text-cyan-200">{symbol}</p>
                    <p className="text-xs text-white/60">{note}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-body text-sm text-white/75">
                Jika basis tidak ditulis, artinya basis 10. Jadi <InlineMath math="\log 100 = \log_{10}100 = 2" />.
              </p>
            </ColorCard>
          </LessonSection>

          <LessonSection title="Pengertian dan contoh dasar" eyebrow="Bagian 1 · Fondasi konsep" icon={<Target className="h-5 w-5" />} tone="cyan">
            <div className="space-y-5 font-body text-sm leading-relaxed text-white/80">
              <div>
                <h3 className="font-display text-base font-bold text-cyan-100">Mengubah bentuk pangkat menjadi logaritma</h3>
                <p className="mt-1">Gunakan hubungan <InlineMath math="a^c=b\Longleftrightarrow\log_a b=c" />: basis tetap, hasil pangkat menjadi numerus, dan pangkat menjadi hasil logaritma.</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="font-bold text-emerald-100">Contoh 1 · Mudah</p>
                <p>Ubah <InlineMath math="2^3=8" /> ke bentuk logaritma.</p>
                <Formula>{"\\log_2 8=3"}</Formula>
                <p>Basisnya 2, hasil perpangkatannya 8 menjadi numerus, dan pangkat 3 menjadi nilai logaritma.</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="font-bold text-yellow-100">Contoh 2 · Sedang</p>
                <p>Ubah <InlineMath math="3^{-2}=\frac{1}{9}" /> ke bentuk logaritma.</p>
                <Formula>{"\\log_3\\frac{1}{9}=-2"}</Formula>
                <p>Pangkat negatif tetap menjadi hasil logaritma negatif, sedangkan numerusnya adalah <InlineMath math="\frac{1}{9}" /> yang bernilai positif.</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="font-bold text-rose-100">Contoh 3 · Sulit</p>
                <p>Ubah <InlineMath math="\left(\frac{1}{4}\right)^{\frac{3}{2}}=\frac{1}{8}" /> ke bentuk logaritma.</p>
                <Formula>{"\\left(\\frac{1}{4}\\right)^{\\frac{3}{2}}=\\left(\\sqrt{\\frac{1}{4}}\\right)^3=\\left(\\frac{1}{2}\\right)^3=\\frac{1}{8}"}</Formula>
                <Formula>{"{}^{\\frac{1}{4}}\\log \\frac{1}{8}=\\frac{3}{2}"}</Formula>
                <p>Basis <InlineMath math="\frac{1}{4}" /> dan numerus <InlineMath math="\frac{1}{8}" /> sama-sama positif; pangkat <InlineMath math="\frac{3}{2}" /> menjadi hasil logaritma.</p>
              </div>

              <div className="pt-2">
                <h3 className="font-display text-base font-bold text-violet-100">Mengubah bentuk logaritma menjadi pangkat</h3>
                <p className="mt-1">Gunakan hubungan yang sama dari arah sebaliknya: <InlineMath math="\log_a b=c\Longleftrightarrow a^c=b" />.</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="font-bold text-emerald-100">Contoh 1 · Mudah</p>
                <p>Ubah <InlineMath math="\log_2 16=4" /> ke bentuk pangkat.</p>
                <Formula>{"2^4=16"}</Formula>
                <p>Basis 2 dipangkatkan dengan hasil logaritma 4, sehingga diperoleh numerus 16.</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="font-bold text-yellow-100">Contoh 2 · Sedang</p>
                <p>Ubah <InlineMath math="\log_5\frac{1}{125}=-3" /> ke bentuk pangkat.</p>
                <Formula>{"5^{-3}=\\frac{1}{125}"}</Formula>
                <p>Hasil logaritma −3 menjadi pangkat; pangkat negatif menghasilkan kebalikan, yaitu <InlineMath math="\frac{1}{5^3}=\frac{1}{125}" />.</p>
              </div>
              <div>
                <p className="font-bold text-rose-100">Contoh 3 · Sulit</p>
                <p>Ubah <InlineMath math="{}^{\frac{1}{9}}\log \frac{1}{27}=\frac{3}{2}" /> ke bentuk pangkat.</p>
                <Formula>{"\\left(\\frac{1}{9}\\right)^{\\frac{3}{2}}=\\left(\\sqrt{\\frac{1}{9}}\\right)^3=\\left(\\frac{1}{3}\\right)^3=\\frac{1}{27}"}</Formula>
                <p>Basis <InlineMath math="\frac{1}{9}" /> dipangkatkan <InlineMath math="\frac{3}{2}" /> dan hasilnya harus sama dengan numerus <InlineMath math="\frac{1}{27}" />.</p>
              </div>
            </div>
          </LessonSection>

          <LessonSection title="Tiga sifat dasar yang wajib diingat" eyebrow="Sebelum masuk ke 8 sifat" icon={<CheckCircle2 className="h-5 w-5" />} tone="emerald">
            <ColorCard tone="emerald">
              <div className="space-y-3">
                {[
                  ["Sifat dasar 1", "\\log_a a^n=n", "Pangkat turun menjadi hasil."],
                  ["Sifat dasar 2", "\\log_a a=1", "Karena a^1=a."],
                  ["Sifat dasar 3", "\\log_a 1=0", "Karena a^0=1."],
                ].map(([title, formula, note]) => (
                  <div key={title} className="rounded-2xl border border-emerald-200/15 bg-slate-950/30 p-4">
                    <p className="text-xs font-bold text-emerald-200">{title}</p>
                    <Formula>{formula}</Formula>
                    <p className="text-xs leading-relaxed text-white/60">{note}</p>
                  </div>
                ))}
              </div>
            </ColorCard>
            <ExampleCard number="4" tone="emerald" question={<>Hitung <InlineMath math="\log_9 1+\log_9 9+\log_9 81" />.</>}>
              <Formula>{"0+1+2=3"}</Formula>
              <p><InlineMath math="\log_9 1=0" />, <InlineMath math="\log_9 9=1" />, dan <InlineMath math="81=9^2" /> sehingga <InlineMath math="\log_9 81=2" />.</p>
            </ExampleCard>
          </LessonSection>

          <div className="relative py-3">
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-fuchsia-300/30 to-transparent" />
            <p className="relative mx-auto w-fit bg-[#070b23] px-4 font-display text-sm font-bold uppercase tracking-[0.22em] text-fuchsia-200">Delapan sifat logaritma</p>
          </div>

          <LessonSection title="Sifat 1 · Penjumlahan" eyebrow="Log ditambah · numerus dikali" icon={<span className="font-display text-lg font-black">+</span>} tone="blue">
            <Formula>{"\\log_a b+\\log_a c=\\log_a(b\\times c)"}</Formula>
            <p className="font-body text-sm text-white/70">Syarat penting: basisnya harus sama.</p>
            <div className="space-y-4">
              <ExampleCard number="1" tone="blue" question={<><InlineMath math="\log_2 4+\log_2 8" /></>}>
                <Formula>{"\\log_2(4\\times8)=\\log_2 32=5"}</Formula>
                <p>Gabungkan numerus, lalu cari pangkat 2 yang menghasilkan 32.</p>
              </ExampleCard>
              <ExampleCard number="2" tone="blue" question={<><InlineMath math="\log_5\frac{1}{2}+\log_5 50" /></>}>
                <Formula>{"\\log_5\\left(\\frac{1}{2}\\times50\\right)=\\log_5 25=2"}</Formula>
                <p><InlineMath math="\frac{1}{2}\times50=25" /> dan <InlineMath math="5^2=25" />.</p>
              </ExampleCard>
              <ExampleCard number="3" tone="blue" question={<><InlineMath math="\log_3 6+\log_3 1{,}5" /></>}>
                <Formula>{"\\log_3 9=2"}</Formula>
                <p>Karena <InlineMath math="6\times1{,}5=9" />.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Sifat 2 · Pengurangan" eyebrow="Log dikurang · numerus dibagi" icon={<span className="font-display text-lg font-black">−</span>} tone="rose">
            <Formula>{"\\log_a b-\\log_a c=\\log_a\\left(\\frac{b}{c}\\right)"}</Formula>
            <div className="space-y-4">
              <ExampleCard number="1" tone="rose" question={<><InlineMath math="\log_7 217-\log_7 31" /></>}>
                <Formula>{"\\log_7\\frac{217}{31}=\\log_7 7=1"}</Formula>
                <p><InlineMath math="217\div31=7" />, lalu gunakan sifat dasar <InlineMath math="\log_7 7=1" />.</p>
              </ExampleCard>
              <ExampleCard number="2" tone="rose" question={<><InlineMath math="\log 0{,}04-\log 4" /></>}>
                <Formula>{"\\log\\left(\\frac{0{,}04}{4}\\right)=\\log 0{,}01=-2"}</Formula>
                <p>Basis 10 tidak ditulis dan <InlineMath math="0{,}01=10^{-2}" />.</p>
              </ExampleCard>
              <ExampleCard number="3" tone="rose" question={<><InlineMath math="\log_2 48-\log_2 3" /></>}>
                <Formula>{"\\log_2 16=4"}</Formula>
                <p><InlineMath math="48\div3=16" /> dan <InlineMath math="2^4=16" />.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Sifat 3 · Pangkat numerus" eyebrow="Pangkat turun menjadi pengali" icon={<span className="font-display text-lg font-black">×</span>} tone="violet">
            <Formula>{"\\log_a b^n=n\\times\\log_a b"}</Formula>
            <div className="space-y-4">
              <ExampleCard number="1" tone="violet" question={<><InlineMath math="\log_3 9^4" /></>}>
                <Formula>{"4\\times\\log_3 9=4\\times2=8"}</Formula>
                <p>Turunkan pangkat 4 menjadi pengali.</p>
              </ExampleCard>
              <ExampleCard number="2" tone="violet" question="Gabungkan sifat 1, 2, dan 3: 2 log 25 − 3 log 5 + log 20.">
                <Formula>{"\\log (25^2)-\\log (5^3)+\\log 20=\\log\\left(\\frac{625\\times20}{125}\\right)=\\log 100=2"}</Formula>
                <p>Pengali dinaikkan menjadi pangkat, pengurangan menjadi pembagian, dan penjumlahan menjadi perkalian.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Sifat 4 · Pangkat basis dan numerus" eyebrow="Pangkat pada basis dan numerus menjadi perbandingan" icon={<span className="font-display text-lg font-black">÷</span>} tone="fuchsia">
            <Formula>{"\\log_{a^m}b^n=\\dfrac{n}{m}\\log_a b"}</Formula>
            <p className="font-body text-sm text-white/70">Pangkat pada numerus menjadi pembilang, sedangkan pangkat pada basis menjadi penyebut.</p>
            <div className="space-y-4">
              <ExampleCard number="1" tone="fuchsia" question={<><InlineMath math="\log_{2^3}4^2" /></>}>
                <Formula>{"\\frac{2}{3}\\log_2 4=\\frac{2}{3}\\times2=\\frac{4}{3}"}</Formula>
                <p>Gunakan <InlineMath math="n=2" /> sebagai pembilang dan <InlineMath math="m=3" /> sebagai penyebut.</p>
              </ExampleCard>
              <ExampleCard number="2" tone="fuchsia" question={<>Jika <InlineMath math="\log_2 3=a" />, tentukan <InlineMath math="\log_{8}9" />.</>}>
                <Formula>{"\\log_{2^3}3^2=\\frac{2}{3}\\log_2 3=\\frac{2}{3}a"}</Formula>
                <p>Ubah <InlineMath math="8=2^3" /> dan <InlineMath math="9=3^2" />, lalu terapkan sifat ini.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Sifat 5 · Rumus perubahan basis" eyebrow="Basis log dapat diganti dengan basis lain" icon={<ArrowRight className="h-5 w-5" />} tone="amber">
            <Formula>{"\\log_a b=\\frac{\\log b}{\\log a}=\\frac{\\log_p b}{\\log_p a}"}</Formula>
            <p className="font-body text-sm leading-relaxed text-white/70">
              Log tanpa subskrip berarti logaritma basis 10. Untuk logaritma <InlineMath math="\log_a b" />, syarat umumnya adalah <InlineMath math="a>0" />, <InlineMath math="a\ne1" />, dan <InlineMath math="b>0" />. Basis baru <InlineMath math="p" /> juga harus memenuhi <InlineMath math="p>0" /> dan <InlineMath math="p\ne1" />.
            </p>
            <div className="space-y-4">
              <ExampleCard number="1" tone="amber" question={<>Hitung <InlineMath math="\log_8 4" /> dengan basis baru 2.</>}>
                <Formula>{"\\log_8 4=\\frac{\\log_2 4}{\\log_2 8}=\\frac{2}{3}"}</Formula>
                <p>Basis awal 8 lebih besar dari numerus 4. Basis baru 2 memudahkan perhitungan karena <InlineMath math="4=2^2" /> dan <InlineMath math="8=2^3" />.</p>
              </ExampleCard>
              <ExampleCard number="2" tone="amber" question={<>Hitung <InlineMath math="\log_{25} 5" /> dengan basis baru 5.</>}>
                <Formula>{"\\log_{25}5=\\frac{\\log_5 5}{\\log_5 25}=\\frac{1}{2}"}</Formula>
                <p>Basis awal 25 lebih besar dari numerus 5. Pada basis 5, pembilangnya 1 karena <InlineMath math="5^1=5" />, dan penyebutnya 2 karena <InlineMath math="5^2=25" />.</p>
              </ExampleCard>
              <ExampleCard number="3" tone="amber" question={<>Jika <InlineMath math="\log_2 3=m" />, tentukan <InlineMath math="\log_6 12" />.</>}>
                <p>Ubah basis logaritma menjadi 2, lalu faktorkan 12 dan 6 agar setiap logaritma hasilnya dapat diuraikan menjadi penjumlahan:</p>
                <Formula>{"\\begin{aligned}\\log_6 12&=\\frac{\\log_2 12}{\\log_2 6}\\\\&=\\frac{\\log_2(3\\cdot4)}{\\log_2(3\\cdot2)}\\\\&=\\frac{\\log_2 3+\\log_2 4}{\\log_2 3+\\log_2 2}\\\\&=\\frac{m+2}{m+1}\\end{aligned}"}</Formula>
                <p>Operasi tambah muncul dari sifat <InlineMath math="\log_a(xy)=\log_a x+\log_a y" />. Kemudian gunakan <InlineMath math="\log_2 3=m" />, <InlineMath math="\log_2 4=2" />, dan <InlineMath math="\log_2 2=1" />.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Sifat 6 · Sifat kebalikan logaritma" eyebrow="Tukar basis dan numerus untuk mempermudah" icon={<ArrowRight className="h-5 w-5" />} tone="amber">
            <Formula>{"\\log_a b=\\frac{1}{\\log_b a}"}</Formula>
            <p className="font-body text-sm text-white/70">Jika basis awal lebih besar dan perhitungannya sulit, tukar posisi basis dan numerus. Nilai logaritma yang baru menjadi penyebut.</p>
            <div className="space-y-4">
              <ExampleCard number="1" tone="amber" question={<>Hitung <InlineMath math="\log_8 2" />.</>}>
                <Formula>{"\\log_8 2=\\frac{1}{\\log_2 8}=\\frac{1}{3}"}</Formula>
                <p>Basis 8 lebih besar dari numerus 2. Setelah ditukar, <InlineMath math="\log_2 8=3" /> mudah dihitung.</p>
              </ExampleCard>
              <ExampleCard number="2" tone="amber" question={<>Hitung <InlineMath math="\log_{27} 3" />.</>}>
                <Formula>{"\\log_{27}3=\\frac{1}{\\log_3 27}=\\frac{1}{3}"}</Formula>
                <p>Basis 27 lebih besar dari numerus 3. Dengan membaliknya, kita cukup mencari <InlineMath math="\log_3 27=3" />.</p>
              </ExampleCard>
              <ExampleCard number="3" tone="amber" question={<>Hitung <InlineMath math="\log_{125} 25" />.</>}>
                <Formula>{"\\log_{125}25=\\frac{1}{\\log_{25}125}=\\frac{1}{\\frac{3}{2}}=\\frac{2}{3}"}</Formula>
                <p>Basis 125 lebih besar dari numerus 25. Setelah dibalik, <InlineMath math="\log_{25}125=\log_{5^2}5^3=\frac{3}{2}" />, sehingga kebalikannya adalah <InlineMath math="\frac{2}{3}" />.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Sifat 7 · Rantai logaritma" eyebrow="Satu bentuk yang saling menyederhanakan" icon={<Link2 className="h-5 w-5" />} tone="cyan">
            <ColorCard tone="cyan">
              <Formula>{"\\log_a b\\times\\log_b c=\\log_a c"}</Formula>
              <p className="font-body text-sm text-cyan-50/75">Logaritma dengan basis dan numerus yang berurutan dapat dirangkai hingga menyisakan basis pertama dan numerus terakhir.</p>
            </ColorCard>
            <div className="space-y-4">
              <ExampleCard number="1" tone="cyan" question={<><InlineMath math="\log_2 5\times\log_5 64" /></>}>
                <Formula>{"\\log_2 64=\\log_2 2^6=6"}</Formula>
              </ExampleCard>
              <ExampleCard number="2" tone="cyan" question={<><InlineMath math="\log_2 3\times\log_3 4\times\log_4 8" /></>}>
                <Formula>{"\\log_2 8=3"}</Formula>
                <p>Angka 3 dan 4 di tengah saling habis secara bertahap.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Sifat 8 · Pangkat dan log saling menghapus" eyebrow="Basis sama · kembali ke numerus" icon={<Sparkles className="h-5 w-5" />} tone="emerald">
            <Formula>{"a^{\\log_a b}=b"}</Formula>
            <div className="space-y-4">
              <ExampleCard number="1" tone="emerald" question={<><InlineMath math="2^{\log_2 5}" /></>}>
                <Formula>{"=5"}</Formula>
              </ExampleCard>
              <ExampleCard number="2" tone="emerald" question={<><InlineMath math="7^{\log_7 25}" /></>}>
                <Formula>{"=25"}</Formula>
                <p>Basis pangkat dan basis log sama-sama 7, jadi saling menghapus.</p>
              </ExampleCard>
              <ExampleCard number="3" tone="emerald" question={<><InlineMath math="4^{\log_2 3}" />.</>}>
                <Formula>{"(2^2)^{\\log_2 3}=2^{2\\log_2 3}=2^{\\log_2 9}=9"}</Formula>
                <p>Samakan basis menjadi 2, masukkan pengali 2 ke pangkat, lalu gunakan sifat 8.</p>
              </ExampleCard>
            </div>
          </LessonSection>

          <LessonSection title="Rangkuman dan jebakan umum" eyebrow="Simpan sebagai peta konsep" icon={<BookOpen className="h-5 w-5" />} tone="rose">
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[680px] text-left font-body text-sm">
                <thead className="bg-slate-950/60 text-cyan-100">
                  <tr><th className="px-4 py-3">Sifat</th><th className="px-4 py-3">Rumus inti</th></tr>
                </thead>
                <tbody className="text-white/75">
                  {[
                    ["Dasar", "\\log_a a^n=n;\\quad\\log_a a=1;\\quad\\log_a 1=0"],
                    ["1 · Penjumlahan", "\\log_a b+\\log_a c=\\log_a(bc)"],
                    ["2 · Pengurangan", "\\log_a b-\\log_a c=\\log_a\\left(\\frac{b}{c}\\right)"],
                    ["3 · Pangkat numerus", "\\log_a b^n=n\\log_a b"],
                    ["4 · Pangkat basis dan numerus", "\\log_{a^m}b^n=\\frac{n}{m}\\log_a b"],
                    ["5 · Rumus perubahan basis", "\\log_a b=\\frac{\\log b}{\\log a}=\\frac{\\log_p b}{\\log_p a}"],
                    ["6 · Sifat kebalikan logaritma", "\\log_a b=\\frac{1}{\\log_b a}"],
                    ["7 · Rantai logaritma", "\\log_a b\\cdot\\log_b c=\\log_a c"],
                    ["8 · Saling menghapus", "a^{\\log_a b}=b"],
                  ].map(([name, formula], index) => (
                    <tr key={name} className={`border-t border-white/5 ${index % 2 === 0 ? "bg-white/[0.025]" : ""}`}>
                      <td className="px-4 py-3 font-semibold text-white">{name}</td>
                      <td className="px-4 py-3 text-cyan-100"><InlineMath math={formula} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ColorCard tone="rose">
              <div className="flex gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-200" />
                <div className="font-body text-sm leading-relaxed text-rose-50/85">
                  <strong className="text-rose-100">Jebakan umum:</strong> <InlineMath math="\log_a(b+c)" /> tidak sama dengan <InlineMath math="\log_a b+\log_a c" />. Yang boleh digabung adalah perkalian, yaitu <InlineMath math="\log_a(bc)" />.
                </div>
              </div>
            </ColorCard>
            <ColorCard tone="emerald">
              <p className="font-body text-sm leading-relaxed text-emerald-50/85">
                <strong className="text-emerald-100">Pesan untuk siswa:</strong> saat melihat logaritma, ubah pertanyaan menjadi “basis dipangkatkan berapa?”. Cek basis, numerus, dan syaratnya sebelum memilih sifat.
              </p>
            </ColorCard>
          </LessonSection>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-center font-body text-xs text-white/45">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Basis: a &gt; 0, a ≠ 1</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Numerus: b &gt; 0</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Belajar dengan memahami pola</span>
        </div>
      </main>
    </div>
  );
};

export default SmaLogaritmaPage;