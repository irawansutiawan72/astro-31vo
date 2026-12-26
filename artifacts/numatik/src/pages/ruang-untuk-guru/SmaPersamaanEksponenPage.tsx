import type { ReactNode } from "react";
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  CircleHelp,
  Lightbulb,
  Rocket,
  Target,
} from "lucide-react";
import { BlockMath, InlineMath as KaTeXInlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

type Tone = "cyan" | "emerald" | "amber" | "violet" | "rose" | "blue" | "orange";

const toneClasses: Record<Tone, string> = {
  cyan: "border-cyan-300/35 bg-cyan-400/10",
  emerald: "border-emerald-300/35 bg-emerald-400/10",
  amber: "border-amber-300/35 bg-amber-400/10",
  violet: "border-violet-300/35 bg-violet-400/10",
  rose: "border-rose-300/35 bg-rose-400/10",
  blue: "border-blue-300/35 bg-blue-400/10",
  orange: "border-orange-300/35 bg-orange-400/10",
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
  question,
  children,
}: {
  number: number;
  difficulty: string;
  question: ReactNode;
  children: ReactNode;
}) => (
  <article className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
    <h3 className="font-display text-sm font-bold text-cyan-100">
      Contoh {number} <span className="ml-1 font-body text-xs font-semibold text-white/50">· {difficulty}</span>
    </h3>
    <div className="mt-2 font-body text-sm leading-relaxed text-white">{question}</div>
    <div className="mt-3 font-body text-sm leading-relaxed text-white/80">
      <p className="mb-2 text-xs font-bold text-white/60">Pembahasan detail</p>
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
  <section className={`overflow-hidden rounded-3xl border shadow-xl shadow-black/15 ${toneClasses[tone]}`}>
    <div className="flex w-full items-center gap-4 px-5 py-5 text-left">
      <span className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 rounded-xl bg-white/10 p-2 text-white">{icon}</span>
        <span>
          <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>
          <h2 className="font-display text-base font-bold text-white md:text-lg">{title}</h2>
        </span>
      </span>
    </div>
    <div className="space-y-4 px-5 pb-6">{children}</div>
  </section>
);

const SmaPersamaanEksponenPage = () => {
  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(ellipse_at_top,_rgba(14,165,233,0.25),_transparent_65%)]" />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 pt-16">
        <header className="relative mb-8 overflow-hidden rounded-[2rem] border border-cyan-200/25 bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-violet-600/20 p-6 shadow-2xl shadow-cyan-950/30 md:p-10">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-8 h-44 w-44 rounded-full bg-cyan-300/15 blur-3xl" />
          <div className="relative max-w-3xl">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-200/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-100">
                <BookOpen className="h-4 w-4" /> Buku Animasi Matematika · SMA
              </div>
              <h1 className="font-display text-3xl font-black leading-tight text-white md:text-5xl">
                Persamaan <span className="text-cyan-300 text-glow-cyan">Eksponen</span>
              </h1>
              <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-white/75 md:text-base">
                Temukan nilai yang tersembunyi di posisi pangkat. Mulai dari menyamakan basis sampai memodelkan pertumbuhan dan peluruhan dalam kehidupan sehari-hari.
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-4">
          <ContentSection title="Mengenal persamaan eksponen" eyebrow="Sub-bab 1 · pahami pertanyaannya" icon={<Target className="h-5 w-5" />} tone="cyan">
            <ColorCard tone="cyan">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-200" />
                <div>
                  <p className="font-display text-base font-bold text-cyan-100">Ringkasan intisari</p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-cyan-50/85">
                    <strong>Persamaan eksponen</strong> adalah persamaan yang memuat variabel pada pangkat. Tugas kita adalah menemukan semua nilai <InlineMath math="x" /> yang membuat ruas kiri dan ruas kanan bernilai sama. Bentuknya dapat berupa <InlineMath math="a^{f(x)}=b" /> atau dua bentuk berpangkat seperti <InlineMath math="a^{f(x)}=a^{g(x)}" />.
                  </p>
                </div>
              </div>
              <Formula tone="cyan">{"a^{f(x)}=b\\qquad\\Longleftrightarrow\\qquad\\text{cari nilai }x\\text{ yang membuat kedua ruas sama}"}</Formula>
              <div className="mt-4 rounded-2xl border border-violet-300/30 bg-violet-400/10 p-4">
                <p className="font-display text-sm font-bold text-violet-100">Termasuk basis pecahan</p>
                <p className="mt-1 font-body text-sm leading-relaxed text-violet-50/85">
                  Basis <InlineMath math="a" /> boleh berupa pecahan, selama <InlineMath math="a>0" /> dan <InlineMath math="a\ne1" />. Jika ruas kanan dapat ditulis sebagai pangkat dari basis yang sama, maka bentuk umum ini berubah menjadi persamaan dengan basis sama:
                </p>
                <Formula tone="violet">{"a^{f(x)}=b\\quad\\text{dan}\\quad b=a^p\\quad\\Longrightarrow\\quad a^{f(x)}=a^p\\quad\\Longrightarrow\\quad f(x)=p"}</Formula>
                <div className="mt-4 rounded-xl border border-violet-200/20 bg-slate-950/20 p-4 text-lg md:text-xl">
                  <p className="font-display text-base font-bold text-violet-100 md:text-lg">Contoh basis pecahan</p>
                  <BlockMath math={"\\left(\\frac{1}{2}\\right)^{f(x)}=\\frac{1}{8}"} />
                  <p className="font-body text-sm leading-relaxed text-violet-50/85 md:text-base">Ubah ruas kanan menjadi pangkat dengan basis yang sama:</p>
                  <BlockMath math={"\\frac{1}{8}=\\left(\\frac{1}{2}\\right)^3"} />
                  <p className="font-body text-sm leading-relaxed text-violet-50/85 md:text-base">Karena basisnya sama, samakan pangkat:</p>
                  <BlockMath math={"f(x)=3"} />
                  <p className="font-body text-sm leading-relaxed text-violet-50/75 md:text-base">
                    Aturan penyamaan pangkat tetap berlaku untuk basis pecahan karena fungsi eksponen tetap satu-satu.
                  </p>
                </div>
              </div>
              <blockquote className="rounded-xl border-l-4 border-yellow-300 bg-yellow-300/10 px-4 py-3 font-body text-sm leading-relaxed text-yellow-50">
                <strong>Tips:</strong> jangan buru-buru memakai logaritma. Cek dulu apakah kedua ruas bisa ditulis dengan <strong>basis yang sama</strong>.
              </blockquote>
            </ColorCard>
          </ContentSection>

          <ContentSection title="Strategi 1 · basis sudah sama" eyebrow="Sub-bab 2 · langsung samakan pangkat" icon={<CheckCircle2 className="h-5 w-5" />} tone="emerald">
            <ColorCard tone="emerald">
              <p className="font-display text-base font-bold text-emerald-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-emerald-50/85">
                Jika <InlineMath math="a>0" /> dan <InlineMath math="a\ne1" />, fungsi <InlineMath math="a^x" /> bersifat satu-satu. Artinya, ketika basisnya sama, persamaan <InlineMath math="a^m=a^n" /> dapat disederhanakan menjadi <InlineMath math="m=n" />.
              </p>
              <Formula tone="emerald">a^m=a^n\qquad\Longrightarrow\qquad m=n</Formula>
              <p className="font-body text-sm text-white/70"><strong className="text-emerald-100">Urutan kerja:</strong> hilangkan basis yang sama → selesaikan persamaan biasa → cek jawaban.</p>
              <p className="mt-2 rounded-xl border border-emerald-200/20 bg-emerald-300/5 p-3 font-body text-sm leading-relaxed text-emerald-50/85">
                <strong className="text-emerald-100">Aturan pindah ruas:</strong> tanda <InlineMath math="+" /> berubah menjadi <InlineMath math="-" />, tanda <InlineMath math="-" /> berubah menjadi <InlineMath math="+" />, faktor kali <InlineMath math="\times" /> berpindah menjadi pembagi yang ditulis sebagai pecahan, dan pembagi berpindah menjadi kali <InlineMath math="\times" />.
              </p>
            </ColorCard>
            <ColorCard tone="blue">
              <p className="font-display text-base font-bold text-blue-100">Pola penting yang perlu dibedakan</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-blue-50/85">
                Bedakan tujuh situasi berikut sebelum menyamakan bagian-bagian persamaan. Jangan langsung menyamakan pangkat hanya karena bentuknya tampak sama.
              </p>
              <div className="mt-4 space-y-3">
                <article className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                  <p className="font-display text-sm font-bold text-blue-100">1. Basis sama, satu pangkat berupa konstanta</p>
                  <Formula tone="blue">{"a^{f(x)}=a^b\\quad(a>0,\\ a\\ne1)\\quad\\Longrightarrow\\quad f(x)=b"}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    Samakan pangkat fungsi dengan pangkat konstanta, lalu selesaikan persamaan yang diperoleh.
                  </p>
                  <div className="mt-3 rounded-xl border border-blue-300/15 bg-blue-300/5 p-3">
                    <p className="text-xs font-bold text-blue-100">Contoh lengkap</p>
                    <p className="mt-1 font-body text-sm text-white/80">Tentukan <InlineMath math="x" /> jika <InlineMath math="3^{2x+1}=3^7" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Samakan pangkat karena basisnya sama.</p>
                    <BlockMath math={"2x+1=7"} />
                    <p className="text-sm text-white/75">2. Pindahkan <InlineMath math="+1" /> ke kanan menjadi <InlineMath math="-1" />.</p>
                    <BlockMath math={"2x=7-1"} />
                    <BlockMath math={"2x=6"} />
                    <p className="text-sm text-white/75">3. Pindahkan faktor kali 2 ke kanan menjadi bagi 2.</p>
                    <BlockMath math={"x=\\frac{6}{2}"} />
                    <BlockMath math={"x=3"} />
                    <p className="text-sm font-bold text-blue-100">Jadi, x = 3.</p>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-blue-100">Contoh dengan basis pecahan</p>
                    <p className="mt-1 font-body text-sm text-white/80">Tentukan <InlineMath math="x" /> jika <InlineMath math="\left(\frac{1}{2}\right)^{2x+1}=\left(\frac{1}{2}\right)^3" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Samakan pangkat.</p>
                    <BlockMath math={"2x+1=3"} />
                    <p className="text-sm text-white/75">2. Pindahkan <InlineMath math="+1" /> ke kanan menjadi <InlineMath math="-1" />.</p>
                    <BlockMath math={"2x=3-1"} />
                    <BlockMath math={"2x=2"} />
                    <p className="text-sm text-white/75">3. Pindahkan faktor kali 2 ke kanan menjadi bagi 2.</p>
                    <BlockMath math={"x=\\frac{2}{2}"} />
                    <BlockMath math={"x=1"} />
                    <p className="text-sm font-bold text-blue-100">Jadi, x = 1.</p>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                  <p className="font-display text-sm font-bold text-blue-100">2. Basis sama, pangkat dapat berupa fungsi</p>
                  <Formula tone="blue">{"a^{f(x)}=a^{g(x)}\\quad(a>0,\\ a\\ne1)\\quad\\Longrightarrow\\quad f(x)=g(x)"}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    Samakan fungsi pangkatnya. Ini aturan paling dasar karena grafik fungsi eksponen <InlineMath math="a^x" /> merupakan fungsi satu-satu.
                  </p>
                  <div className="mt-3 rounded-xl border border-blue-300/15 bg-blue-300/5 p-3">
                    <p className="text-xs font-bold text-blue-100">Contoh lengkap</p>
                    <p className="mt-1 font-body text-sm text-white/80">Tentukan <InlineMath math="x" /> jika <InlineMath math="2^{x+3}=2^{3x-1}" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Samakan pangkat.</p>
                    <BlockMath math={"x+3=3x-1"} />
                    <p className="text-sm text-white/75">2. Pindahkan <InlineMath math="+3" /> ke kanan menjadi <InlineMath math="-3" />, <InlineMath math="-1" /> ke kiri menjadi <InlineMath math="+1" />, dan <InlineMath math="+x" /> ke kanan menjadi <InlineMath math="-x" />.</p>
                    <BlockMath math={"1+3=3x-x"} />
                    <p className="text-sm text-white/75">3. Sederhanakan, lalu pindahkan faktor kali 2 yang mengalikan x ke sisi lain sebagai pembagi.</p>
                    <BlockMath math={"4=2x"} />
                    <BlockMath math={"x=\\frac{4}{2}"} />
                    <BlockMath math={"x=2"} />
                    <p className="text-sm font-bold text-blue-100">Jadi, x = 2.</p>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-blue-100">Contoh dengan eksponen pecahan</p>
                    <p className="mt-1 font-body text-sm text-white/80">Tentukan <InlineMath math="x" /> jika <InlineMath math="\left(\frac{1}{3}\right)^{x+\frac{1}{2}}=\left(\frac{1}{3}\right)^{2x-\frac{1}{4}}" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Samakan pangkat.</p>
                    <BlockMath math={"x+\\frac{1}{2}=2x-\\frac{1}{4}"} />
                    <p className="text-sm text-white/75">2. Pindahkan <InlineMath math="+\frac{1}{2}" /> ke kanan menjadi <InlineMath math="-\frac{1}{2}" />, <InlineMath math="-\frac{1}{4}" /> ke kiri menjadi <InlineMath math="+\frac{1}{4}" />, dan <InlineMath math="+x" /> ke kanan menjadi <InlineMath math="-x" />.</p>
                    <BlockMath math={"\\frac{1}{4}+\\frac{1}{2}=2x-x"} />
                    <p className="text-sm text-white/75">3. Sederhanakan kedua ruas.</p>
                    <BlockMath math={"\\frac{3}{4}=x"} />
                    <p className="text-sm font-bold text-blue-100">Jadi, x = 3/4.</p>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                  <p className="font-display text-sm font-bold text-blue-100">3. Pangkat sama, basis berbeda</p>
                  <Formula tone="blue">{"a^{f(x)}=b^{f(x)}\\quad(a,b>0,\\ a\\ne b)\\quad\\Longrightarrow\\quad f(x)=0"}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    Jika basisnya berbeda dan pangkatnya sama, satu-satunya hasil yang pasti bernilai sama adalah kedua ruas bernilai <InlineMath math="1" />. Oleh sebab itu, nilai pangkat harus nol.
                  </p>
                  <div className="mt-3 rounded-xl border border-amber-300/15 bg-amber-300/5 p-3">
                    <p className="text-xs font-bold text-amber-100">Contoh lengkap</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="5^{x-2}=7^{x-2}" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Basisnya berbeda, jadi kedua ruas sama saat pangkat bersama bernilai nol.</p>
                    <BlockMath math={"x-2=0"} />
                    <p className="text-sm text-white/75">2. Pindahkan <InlineMath math="-2" /> ke kanan menjadi <InlineMath math="+2" />.</p>
                    <BlockMath math={"x=0+2"} />
                    <BlockMath math={"x=2"} />
                    <p className="text-sm font-bold text-amber-100">Cek nilai kedua ruas:</p>
                    <BlockMath math="5^0=1" />
                    <BlockMath math="7^0=1" />
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-amber-100">Contoh dengan basis pecahan</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="\left(\frac{1}{2}\right)^{x-\frac{3}{2}}=\left(\frac{1}{4}\right)^{x-\frac{3}{2}}" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Basis <InlineMath math="\frac{1}{2}" /> dan <InlineMath math="\frac{1}{4}" /> berbeda, sehingga pangkat bersama harus nol.</p>
                    <BlockMath math={"x-\\frac{3}{2}=0"} />
                    <p className="text-sm text-white/75">2. Pindahkan <InlineMath math="-\frac{3}{2}" /> ke kanan menjadi <InlineMath math="+\frac{3}{2}" />.</p>
                    <BlockMath math={"x=0+\\frac{3}{2}"} />
                    <BlockMath math={"x=\\frac{3}{2}"} />
                    <p className="text-sm font-bold text-amber-100">Jadi, x = 3/2.</p>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                  <p className="font-display text-sm font-bold text-blue-100">4. Pangkat fungsi sama, sedangkan basis berupa fungsi</p>
                  <Formula tone="blue">{"f(x)^{h(x)}=g(x)^{h(x)}"}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    Bentuk ini tidak boleh diselesaikan hanya dengan <InlineMath math="f(x)=g(x)" />. Periksa semua cara agar kedua ruas dapat bernilai sama:
                  </p>
                  <ol className="mt-3 space-y-2 font-body text-sm leading-relaxed text-white/80">
                    <li><strong className="text-blue-100">a. Basis sama:</strong> selesaikan <InlineMath math="f(x)=g(x)" />.</li>
                    <li><strong className="text-blue-100">b. Pangkat nol:</strong> selesaikan <InlineMath math="h(x)=0" />, tetapi pastikan <InlineMath math="f(x)\ne0" /> dan <InlineMath math="g(x)\ne0" /> agar tidak ada bentuk <InlineMath math="0^0" />.</li>
                    <li><strong className="text-blue-100">c. Basis berlawanan tanda:</strong> satu basis dapat menjadi negatif dari basis lain, misalnya <InlineMath math="f(x)=-g(x)" />, dan pangkatnya harus bilangan bulat genap agar hasilnya sama.</li>
                  </ol>
                  <div className="mt-3 rounded-xl border border-violet-300/15 bg-violet-300/5 p-3">
                    <p className="text-xs font-bold text-violet-100">Contoh lengkap</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="(x+1)^2=(x-1)^2" /> dengan membandingkan basisnya.</p>
                    <p className="mt-2 text-sm text-white/75">1. Jika basis sama, maka:</p>
                    <BlockMath math={"x+1=x-1"} />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="+x" /> dari kanan ke kiri menjadi <InlineMath math="-x" />:</p>
                    <BlockMath math={"x+1-x=-1"} />
                    <BlockMath math={"1=-1"} />
                    <p className="text-sm text-white/75">Ini tidak mungkin, jadi tidak ada solusi dari kasus ini.</p>
                    <p className="mt-2 text-sm text-white/75">2. Jika basis berlawanan tanda, maka:</p>
                    <BlockMath math={"x+1=-(x-1)"} />
                    <BlockMath math={"x+1=-x+1"} />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-x" /> ke kiri menjadi <InlineMath math="+x" />, dan <InlineMath math="+1" /> ke kanan menjadi <InlineMath math="-1" />:</p>
                    <BlockMath math={"x+x=1-1"} />
                    <BlockMath math={"2x=0"} />
                    <p className="text-sm text-white/75">Pindahkan faktor kali 2 ke kanan menjadi bagi 2:</p>
                    <BlockMath math={"x=\\frac{0}{2}"} />
                    <BlockMath math={"x=0"} />
                    <p className="text-sm font-bold text-violet-100">Cek nilai kedua ruas:</p>
                    <BlockMath math="(0+1)^2=1" />
                    <BlockMath math="(0-1)^2=1" />
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-violet-100">Contoh dengan bilangan pecahan</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="\left(x+\frac{1}{2}\right)^2=\left(x-\frac{1}{2}\right)^2" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Jika basis sama, samakan basisnya:</p>
                    <BlockMath math={"x+\\frac{1}{2}=x-\\frac{1}{2}"} />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="+x" /> dari kanan ke kiri menjadi <InlineMath math="-x" />:</p>
                    <BlockMath math={"x+\\frac{1}{2}-x=-\\frac{1}{2}"} />
                    <BlockMath math={"\\frac{1}{2}=-\\frac{1}{2}"} />
                    <p className="text-sm text-white/75">Ini tidak mungkin, jadi periksa kasus basis berlawanan tanda.</p>
                    <p className="text-sm text-white/75">2. Untuk basis berlawanan tanda, samakan basis kiri dengan negatif basis kanan.</p>
                    <BlockMath math={"x+\\frac{1}{2}=-\\left(x-\\frac{1}{2}\\right)"} />
                    <BlockMath math={"x+\\frac{1}{2}=-x+\\frac{1}{2}"} />
                    <p className="text-sm text-white/75">3. Pindahkan <InlineMath math="-x" /> ke kiri menjadi <InlineMath math="+x" />, dan <InlineMath math="+\frac{1}{2}" /> ke kanan menjadi <InlineMath math="-\frac{1}{2}" />.</p>
                    <BlockMath math={"x+x=\\frac{1}{2}-\\frac{1}{2}"} />
                    <BlockMath math={"2x=0"} />
                    <p className="text-sm text-white/75">Pindahkan faktor kali 2 ke kanan menjadi bagi 2.</p>
                    <BlockMath math={"x=\\frac{0}{2}"} />
                    <BlockMath math={"x=0"} />
                    <p className="text-sm font-bold text-violet-100">Jadi, x = 0.</p>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                  <p className="font-display text-sm font-bold text-violet-100">5. Basis berupa fungsi, pangkat berbeda</p>
                  <Formula tone="violet">{"h(x)^{f(x)}=h(x)^{g(x)}"}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    Periksa setiap kasus khusus basis. Tidak semua basis dapat disederhanakan langsung menjadi <InlineMath math="f(x)=g(x)" />.
                  </p>
                  <div className="mt-3 grid gap-2 md:grid-cols-2">
                    <div className="rounded-xl border border-violet-300/15 p-3 font-body text-sm text-white/80">
                      <strong className="text-violet-100">a. Basis biasa</strong><br />
                      Jika <InlineMath math="h(x)>0" /> dan <InlineMath math="h(x)\ne1" />, maka <InlineMath math="f(x)=g(x)" />.
                    </div>
                    <div className="rounded-xl border border-violet-300/15 p-3 font-body text-sm text-white/80">
                      <strong className="text-violet-100">b. Basis satu</strong><br />
                      Jika <InlineMath math="h(x)=1" />, maka kedua ruas selalu bernilai 1, sehingga setiap pangkat yang terdefinisi memenuhi.
                    </div>
                    <div className="rounded-xl border border-violet-300/15 p-3 font-body text-sm text-white/80">
                      <strong className="text-violet-100">c. Basis nol</strong><br />
                      Jika <InlineMath math="h(x)=0" />, keduanya terdefinisi dan bernilai 0 hanya jika <InlineMath math="f(x)>0" /> dan <InlineMath math="g(x)>0" />.
                    </div>
                    <div className="rounded-xl border border-violet-300/15 p-3 font-body text-sm text-white/80">
                      <strong className="text-violet-100">d. Basis negatif satu</strong><br />
                      Jika <InlineMath math="h(x)=-1" />, kedua pangkat harus sama-sama bernilai genap atau sama-sama bernilai ganjil.
                    </div>
                  </div>
                  <div className="mt-3 rounded-xl border border-cyan-300/15 bg-cyan-300/5 p-3">
                    <p className="text-xs font-bold text-cyan-100">Contoh lengkap untuk kasus basis biasa</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="(x-1)^2=(x-1)^4" /> dengan menulis kedua sisi sebagai pangkat dari basis yang sama.</p>
                    <p className="mt-2 text-sm text-white/75">1. Jika basisnya 0, selesaikan:</p>
                    <BlockMath math={"x-1=0"} />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />:</p>
                    <BlockMath math={"x=0+1"} />
                    <BlockMath math={"x=1"} />
                    <p className="text-sm text-white/75">Kedua pangkat positif, jadi persamaan terdefinisi dan benar.</p>
                    <p className="text-sm text-white/75">2. Jika basisnya 1 atau −1, kedua pangkat genap memberi hasil 1.</p>
                    <p className="text-sm text-white/75">Untuk basis 1, pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />:</p>
                    <BlockMath math={"x-1=1"} />
                    <BlockMath math={"x=1+1"} />
                    <BlockMath math={"x=2"} />
                    <p className="text-sm text-white/75">Untuk basis −1, pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />:</p>
                    <BlockMath math={"x-1=-1"} />
                    <BlockMath math={"x=-1+1"} />
                    <BlockMath math={"x=0"} />
                    <p className="text-sm text-white/75">3. Untuk kasus lain, samakan pangkat: <InlineMath math="2=4" />, yang tidak mungkin.</p>
                    <p className="text-sm font-bold text-cyan-100">Hasil: <InlineMath math="\{0,1,2\}" />.</p>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-cyan-100">Contoh dengan pangkat pecahan</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="\left(x-\frac{1}{2}\right)^{\frac{1}{2}}=\left(x-\frac{1}{2}\right)^{\frac{3}{2}}" /> pada bilangan real.</p>
                    <p className="mt-2 text-sm text-white/75">1. Agar pangkat pecahan terdefinisi pada bilangan real, basis harus tidak negatif:</p>
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-\frac{1}{2}" /> ke kanan menjadi <InlineMath math="+\frac{1}{2}" />:</p>
                    <BlockMath math={"x\\ge0+\\frac{1}{2}"} />
                    <BlockMath math={"x\\ge\\frac{1}{2}"} />
                    <p className="text-sm text-white/75">2. Jika basis 0, selesaikan persamaan berikut:</p>
                    <BlockMath math={"x-\\frac{1}{2}=0"} />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-\frac{1}{2}" /> ke kanan menjadi <InlineMath math="+\frac{1}{2}" />:</p>
                    <BlockMath math={"x=0+\\frac{1}{2}"} />
                    <BlockMath math={"x=\\frac{1}{2}"} />
                    <p className="text-sm text-white/75">Kedua ruas pada persamaan awal bernilai 0.</p>
                    <p className="text-sm text-white/75">3. Jika basis positif, tulis pangkat <InlineMath math="\frac{3}{2}" /> sebagai <InlineMath math="\frac{1}{2}+1" />, lalu sederhanakan faktor basis yang sama:</p>
                    <BlockMath math={"\\left(x-\\frac{1}{2}\\right)^{\\frac{1}{2}}=\\left(x-\\frac{1}{2}\\right)^{\\frac{1}{2}}\\left(x-\\frac{1}{2}\\right)"} />
                    <BlockMath math={"1=x-\\frac{1}{2}"} />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-\frac{1}{2}" /> ke kiri menjadi <InlineMath math="+\frac{1}{2}" />:</p>
                    <BlockMath math={"x=1+\\frac{1}{2}"} />
                    <BlockMath math={"x=\\frac{3}{2}"} />
                    <p className="text-sm font-bold text-cyan-100">Hasil: <InlineMath math="\left\{\frac{1}{2},\frac{3}{2}\right\}" />.</p>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                  <p className="font-display text-sm font-bold text-amber-100">6. Bentuk kuadrat dalam eksponen</p>
                  <Formula tone="amber">{"p(a^{f(x)})^2+q a^{f(x)}+r=0\\quad\\xrightarrow{y=a^{f(x)}}\\quad py^2+qy+r=0"}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    Gunakan substitusi jika pangkat variabel muncul sebanyak dua tingkat. Akar yang diperoleh hanya boleh dipakai jika <InlineMath math="y>0" />, karena nilai <InlineMath math="a^{f(x)}" /> selalu positif.
                  </p>
                  <div className="mt-3 rounded-xl border border-amber-300/15 bg-amber-300/5 p-3">
                    <p className="text-xs font-bold text-amber-100">Contoh lengkap</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="9^x-4\cdot3^x+3=0" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Misalkan <InlineMath math="y=3^x" />. Maka:</p>
                    <BlockMath math="9^x=(3^x)^2" />
                    <BlockMath math="(3^x)^2=y^2" />
                    <BlockMath math={"y^2-4y+3=0"} />
                    <p className="text-sm text-white/75">2. Faktorkan ruas kiri.</p>
                    <BlockMath math={"(y-1)(y-3)=0"} />
                    <p className="text-sm text-white/75">3. Samakan faktor pertama dengan nol.</p>
                    <BlockMath math="y-1=0" />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />.</p>
                    <BlockMath math="y=0+1" />
                    <BlockMath math="y=1" />
                    <p className="text-sm text-white/75">Samakan faktor kedua dengan nol.</p>
                    <BlockMath math="y-3=0" />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-3" /> ke kanan menjadi <InlineMath math="+3" />.</p>
                    <BlockMath math="y=0+3" />
                    <BlockMath math="y=3" />
                    <p className="text-sm text-white/75">4. Kembalikan ke <InlineMath math="y=3^x" />. Untuk <InlineMath math="y=1" />, tulis 1 sebagai pangkat 3:</p>
                    <BlockMath math="3^x=3^0" />
                    <BlockMath math="x=0" />
                    <p className="text-sm text-white/75">Untuk <InlineMath math="y=3" />:</p>
                    <BlockMath math="3^x=3^1" />
                    <BlockMath math="x=1" />
                    <p className="text-sm font-bold text-amber-100">Jadi, x = 0 atau x = 1.</p>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-amber-100">Contoh dengan koefisien pecahan</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="\left(\frac{1}{2}\right)^{2x}-\frac{5}{4}\left(\frac{1}{2}\right)^x+\frac{1}{4}=0" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Misalkan <InlineMath math="y=\left(\frac{1}{2}\right)^x" />. Maka persamaannya menjadi:</p>
                    <BlockMath math={"y^2-\\frac{5}{4}y+\\frac{1}{4}=0"} />
                    <p className="text-sm text-white/75">2. Kalikan kedua ruas dengan 4 agar semua koefisien menjadi bilangan bulat:</p>
                    <BlockMath math={"4\\left(y^2-\\frac{5}{4}y+\\frac{1}{4}\\right)=4\\cdot0"} />
                    <BlockMath math={"4y^2-5y+1=4\\cdot0"} />
                    <BlockMath math={"4y^2-5y+1=0"} />
                    <p className="text-sm text-white/75">3. Faktorkan persamaan berkoefisien bulat:</p>
                    <BlockMath math={"(y-1)(4y-1)=0"} />
                    <p className="text-sm text-white/75">4. Samakan faktor pertama dengan nol:</p>
                    <BlockMath math="y-1=0" />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />:</p>
                    <BlockMath math="y=0+1" />
                    <BlockMath math="y=1" />
                    <p className="text-sm text-white/75">Samakan faktor kedua dengan nol:</p>
                    <BlockMath math="4y-1=0" />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />:</p>
                    <BlockMath math="4y=0+1" />
                    <BlockMath math="4y=1" />
                    <p className="text-sm text-white/75">Pindahkan faktor kali 4 menjadi pembagi:</p>
                    <BlockMath math="y=\frac{1}{4}" />
                    <p className="text-sm text-white/75">5. Kembalikan <InlineMath math="y=(\frac{1}{2})^x" />. Untuk <InlineMath math="y=\frac{1}{4}" />:</p>
                    <BlockMath math={"\\left(\\frac{1}{2}\\right)^x=\\left(\\frac{1}{2}\\right)^2"} />
                    <BlockMath math={"x=2"} />
                    <p className="text-sm text-white/75">Untuk <InlineMath math="y=1" />:</p>
                    <BlockMath math={"\\left(\\frac{1}{2}\\right)^x=\\left(\\frac{1}{2}\\right)^0"} />
                    <BlockMath math={"x=0"} />
                    <p className="text-sm font-bold text-amber-100">Hasil: <InlineMath math="\{0,2\}" />.</p>
                  </div>
                </article>

                <article className="rounded-2xl border border-white/10 bg-slate-950/25 p-4">
                  <p className="font-display text-sm font-bold text-emerald-100">7. Basis dapat diubah ke basis prima yang sama</p>
                  <Formula tone="emerald">{"4=2^2\\qquad32=2^5"}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    Bila basis terlihat berbeda, periksa apakah keduanya berasal dari basis prima yang sama. Gunakan sifat <InlineMath math="(a^m)^n=a^{mn}" /> dan <InlineMath math="a^m\cdot a^n=a^{m+n}" />.
                  </p>
                  <div className="mt-3 rounded-xl border border-emerald-300/15 bg-emerald-300/5 p-3">
                    <p className="text-xs font-bold text-emerald-100">Contoh lengkap</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="27^{x-1}=9^{x+1}" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Ubah kedua basis menjadi pangkat 3.</p>
                    <BlockMath math={"(3^3)^{x-1}=(3^2)^{x+1}"} />
                    <p className="text-sm text-white/75">2. Kalikan pangkat-pangkat di setiap ruas.</p>
                    <BlockMath math={"3^{3x-3}=3^{2x+2}"} />
                    <p className="text-sm text-white/75">3. Samakan pangkat, lalu pindahkan <InlineMath math="+2x" /> ke kiri menjadi <InlineMath math="-2x" /> dan <InlineMath math="-3" /> ke kanan menjadi <InlineMath math="+3" />.</p>
                    <BlockMath math={"3x-2x=2+3"} />
                    <p className="text-sm text-white/75">4. Sederhanakan kedua ruas.</p>
                    <BlockMath math={"x=5"} />
                    <p className="text-sm font-bold text-emerald-100">Jadi, x = 5.</p>
                    <p className="mt-4 border-t border-white/10 pt-3 text-xs font-bold text-emerald-100">Contoh dengan basis pecahan</p>
                    <p className="mt-1 font-body text-sm text-white/80">Selesaikan <InlineMath math="\left(\frac{1}{4}\right)^{x-1}=\left(\frac{1}{8}\right)^{2x+1}" />.</p>
                    <p className="mt-2 text-sm text-white/75">1. Tulis kedua basis sebagai pangkat 2.</p>
                    <BlockMath math={"(2^{-2})^{x-1}=(2^{-3})^{2x+1}"} />
                    <p className="text-sm text-white/75">2. Kalikan pangkat di setiap ruas.</p>
                    <BlockMath math={"2^{-2x+2}=2^{-6x-3}"} />
                    <p className="text-sm text-white/75">3. Samakan pangkat.</p>
                    <BlockMath math={"-2x+2=-6x-3"} />
                    <p className="text-sm text-white/75">Pindahkan <InlineMath math="-6x" /> ke kiri menjadi <InlineMath math="+6x" />.</p>
                    <BlockMath math={"4x+2=-3"} />
                    <p className="text-sm text-white/75">4. Pindahkan <InlineMath math="+2" /> ke kanan menjadi <InlineMath math="-2" />.</p>
                    <BlockMath math={"4x=-3-2"} />
                    <BlockMath math={"4x=-5"} />
                    <p className="text-sm text-white/75">Pindahkan faktor kali 4 ke kanan menjadi bagi 4.</p>
                    <BlockMath math={"x=\\frac{-5}{4}"} />
                    <BlockMath math={"x=-\\frac{5}{4}"} />
                    <p className="text-sm font-bold text-emerald-100">Jadi, x = −5/4.</p>
                  </div>
                </article>
              </div>
            </ColorCard>
            <div className="space-y-4">
              <ExampleCard number={1} difficulty="Mudah" question={<>Tentukan <InlineMath math="x" /> dari <InlineMath math="5^{2x-1}=5^7" />.</>}>
                <p>Karena basisnya sama, samakan pangkat:</p>
                <BlockMath math="2x-1=7" />
                <p>Pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />:</p>
                <BlockMath math="2x=7+1" />
                <BlockMath math="2x=8" />
                <p>Pindahkan faktor kali 2 ke kanan menjadi bagi 2:</p>
                <BlockMath math="x=\frac{8}{2}" />
                <BlockMath math="x=4" />
                <p>Jadi, <strong className="text-emerald-100"><InlineMath math="x=4" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" question={<>Tentukan penyelesaian <InlineMath math="2^{x+1}=8^{x-1}" />.</>}>
                <p>Ubah 8 menjadi <InlineMath math="2^3" />, lalu kalikan pangkat:</p>
                <BlockMath math={"2^{x+1}=2^{3(x-1)}"} />
                <BlockMath math={"2^{x+1}=2^{3x-3}"} />
                <p>Samakan pangkat:</p>
                <BlockMath math="x+1=3x-3" />
                <p>Pindahkan <InlineMath math="+1" /> ke kanan menjadi <InlineMath math="-1" />, <InlineMath math="-3" /> ke kiri menjadi <InlineMath math="+3" />, dan <InlineMath math="+x" /> ke kanan menjadi <InlineMath math="-x" />:</p>
                <BlockMath math="3+1=3x-x" />
                <p>Sederhanakan, lalu pindahkan faktor kali 2 yang mengalikan x ke sisi lain sebagai pembagi:</p>
                <BlockMath math="4=2x" />
                <BlockMath math="x=\frac{4}{2}" />
                <BlockMath math="x=2" />
                <p>Jadi, <strong className="text-blue-100"><InlineMath math="x=2" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" question={<>Tentukan penyelesaian <InlineMath math="9^{x-1}=27^{2x-3}" />.</>}>
                <p>Tulis 9 dan 27 sebagai pangkat 3, lalu kalikan pangkat:</p>
                <BlockMath math={"(3^2)^{x-1}=(3^3)^{2x-3}"} />
                <BlockMath math={"3^{2x-2}=3^{6x-9}"} />
                <p>Samakan pangkat:</p>
                <BlockMath math="2x-2=6x-9" />
                <p>Pindahkan <InlineMath math="-2" /> ke kanan menjadi <InlineMath math="+2" />, dan <InlineMath math="+6x" /> ke kiri menjadi <InlineMath math="-6x" />:</p>
                <BlockMath math="2x-6x=-9+2" />
                <p>Sederhanakan, lalu pindahkan faktor kali −4 ke kanan menjadi bagi −4:</p>
                <BlockMath math="-4x=-7" />
                <BlockMath math="x=\frac{-7}{-4}" />
                <BlockMath math="x=\frac{7}{4}" />
                <p>Jadi, <strong className="text-rose-100"><InlineMath math="x=\frac{7}{4}" /></strong>.</p>
              </ExampleCard>
            </div>
          </ContentSection>

          <ContentSection title="Strategi 2 · menyamakan basis dengan cerdas" eyebrow="Sub-bab 3 · ubah bentuk, bukan nilainya" icon={<Rocket className="h-5 w-5" />} tone="violet">
            <ColorCard tone="violet">
              <p className="font-display text-base font-bold text-violet-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-violet-50/85">
                Banyak bilangan terlihat berbeda, padahal dapat ditulis dari basis yang sama. Gunakan faktorisasi prima atau pola pangkat: <InlineMath math="4=2^2" />, <InlineMath math="8=2^3" />, <InlineMath math="9=3^2" />, dan <InlineMath math="27=3^3" />.
              </p>
              <Formula tone="violet">{"(a^m)^n=a^{mn}\\qquad\\text{dan}\\qquad a^m\\cdot a^n=a^{m+n}"}</Formula>
            </ColorCard>
          </ContentSection>

          <ContentSection title="Strategi 3 · substitusi untuk bentuk kuadrat" eyebrow="Sub-bab 4 · jadikan pangkat sebagai variabel baru" icon={<Calculator className="h-5 w-5" />} tone="amber">
            <ColorCard tone="amber">
              <p className="font-display text-base font-bold text-amber-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-amber-50/85">
                Jika muncul <InlineMath math="a^{2x}" /> dan <InlineMath math="a^x" /> sekaligus, gunakan substitusi <InlineMath math="y=a^x" />. Dengan begitu, bentuk pangkat ganda dapat ditulis sebagai kuadrat dari variabel substitusi, sehingga persamaan eksponen berubah menjadi persamaan kuadrat.
              </p>
              <Formula tone="amber">{"y=a^x"}</Formula>
              <Formula tone="amber">{"a^{2x}=y^2"}</Formula>
              <Formula tone="amber">{"p\\left(a^{f(x)}\\right)^2+q\\,a^{f(x)}+r=0\\quad\\xrightarrow{\\,y=a^{f(x)}\\,}\\quad py^2+qy+r=0"}</Formula>
              <p className="font-body text-sm leading-relaxed text-amber-50/80">
                Setelah persamaan kuadrat dalam <InlineMath math="y" /> selesai, kembalikan ke <InlineMath math="y=a^{f(x)}" />. Karena <InlineMath math="a^{f(x)}>0" />, hanya akar <InlineMath math="y>0" /> yang boleh dipakai.
              </p>
              <blockquote className="rounded-xl border-l-4 border-rose-300 bg-rose-300/10 px-4 py-3 font-body text-sm leading-relaxed text-rose-50">
                <strong>Catatan penting:</strong> untuk <InlineMath math="a>0" />, nilai <InlineMath math="y=a^x" /> selalu positif. Akar <InlineMath math="y\le0" /> harus ditolak.
              </blockquote>
            </ColorCard>
            <div className="space-y-4">
              <ExampleCard number={1} difficulty="Mudah" question={<>Selesaikan <InlineMath math="2^{2x}-5\cdot2^x+6=0" />.</>}>
                <p>Misalkan <InlineMath math="y=2^x" />, sehingga <InlineMath math="2^{2x}=y^2" />. Substitusikan:</p>
                <BlockMath math="y^2-5y+6=0" />
                <p>Faktorkan:</p>
                <BlockMath math="(y-2)(y-3)=0" />
                <p>Dari faktor pertama, samakan dengan nol:</p>
                <BlockMath math="y-2=0" />
                <p>Pindahkan <InlineMath math="-2" /> ke kanan menjadi <InlineMath math="+2" />:</p>
                <BlockMath math="y=0+2" />
                <BlockMath math="y=2" />
                <p>Dari faktor kedua, samakan dengan nol:</p>
                <BlockMath math="y-3=0" />
                <p>Pindahkan <InlineMath math="-3" /> ke kanan menjadi <InlineMath math="+3" />:</p>
                <BlockMath math="y=0+3" />
                <BlockMath math="y=3" />
                <p>Kembalikan <InlineMath math="y=2^x" />. Untuk <InlineMath math="y=2" />:</p>
                <BlockMath math="2^x=2^1" />
                <BlockMath math="x=1" />
                <p>Untuk <InlineMath math="y=3" />, gunakan definisi logaritma:</p>
                <BlockMath math="2^x=3" />
                <BlockMath math="x=\log_2 3" />
                <p className="text-emerald-100"><strong>Jawaban:</strong> <InlineMath math="x=1" /> atau <InlineMath math="x=\log_2 3" />.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" question={<>Selesaikan <InlineMath math="3^{2x}-10\cdot3^x+9=0" />.</>}>
                <p>Misalkan <InlineMath math="y=3^x" />. Maka persamaan menjadi:</p>
                <BlockMath math="y^2-10y+9=0" />
                <p>Faktorkan:</p>
                <BlockMath math="(y-1)(y-9)=0" />
                <p>Dari faktor pertama, samakan dengan nol:</p>
                <BlockMath math="y-1=0" />
                <p>Pindahkan <InlineMath math="-1" /> ke kanan menjadi <InlineMath math="+1" />:</p>
                <BlockMath math="y=0+1" />
                <BlockMath math="y=1" />
                <p>Dari faktor kedua, samakan dengan nol:</p>
                <BlockMath math="y-9=0" />
                <p>Pindahkan <InlineMath math="-9" /> ke kanan menjadi <InlineMath math="+9" />:</p>
                <BlockMath math="y=0+9" />
                <BlockMath math="y=9" />
                <p>Kembalikan substitusi. Jika <InlineMath math="y=1" />:</p>
                <BlockMath math="3^x=3^0" />
                <BlockMath math="x=0" />
                <p>Jika <InlineMath math="y=9" />:</p>
                <BlockMath math="3^x=3^2" />
                <BlockMath math="x=2" />
                <p>Jadi, <strong className="text-blue-100"><InlineMath math="x=0" /> atau <InlineMath math="x=2" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" question={<>Tentukan penyelesaian <InlineMath math="4^x-6\cdot2^x+8=0" />.</>}>
                <p>Ubah basis ke 2, lalu gunakan substitusi <InlineMath math="y=2^x" />:</p>
                <BlockMath math="4^x=(2^2)^x" />
                <BlockMath math="(2^2)^x=(2^x)^2" />
                <BlockMath math="y^2-6y+8=0" />
                <p>Faktorkan:</p>
                <BlockMath math="(y-2)(y-4)=0" />
                <p>Dari faktor pertama, samakan dengan nol:</p>
                <BlockMath math="y-2=0" />
                <p>Pindahkan <InlineMath math="-2" /> ke kanan menjadi <InlineMath math="+2" />:</p>
                <BlockMath math="y=0+2" />
                <BlockMath math="y=2" />
                <p>Dari faktor kedua, samakan dengan nol:</p>
                <BlockMath math="y-4=0" />
                <p>Pindahkan <InlineMath math="-4" /> ke kanan menjadi <InlineMath math="+4" />:</p>
                <BlockMath math="y=0+4" />
                <BlockMath math="y=4" />
                <p>Kembalikan substitusi. Jika <InlineMath math="y=2" />:</p>
                <BlockMath math="2^x=2^1" />
                <BlockMath math="x=1" />
                <p>Jika <InlineMath math="y=4" />:</p>
                <BlockMath math="2^x=2^2" />
                <BlockMath math="x=2" />
                <p className="text-rose-100"><strong>Himpunan penyelesaian:</strong> <InlineMath math="\{1,2\}" />.</p>
              </ExampleCard>
            </div>
          </ContentSection>

          <ContentSection title="Persamaan eksponen di dunia nyata" eyebrow="Sub-bab 5 · terjemahkan cerita menjadi model" icon={<CircleHelp className="h-5 w-5" />} tone="rose">
            <ColorCard tone="rose">
              <p className="font-display text-base font-bold text-rose-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-rose-50/85">
                Dalam soal cerita, tentukan dulu <strong>nilai awal</strong>, <strong>faktor perubahan</strong>, dan <strong>satuan waktu</strong>. Setelah model eksponennya terbentuk, samakan dengan target yang diketahui.
              </p>
              <Formula tone="rose">{"N(t)=N_0\\cdot r^{t/p}"}</Formula>
              <p className="font-body text-xs text-white/65"><InlineMath math="N_0" /> = nilai awal, <InlineMath math="r" /> = faktor perubahan tiap periode, dan <InlineMath math="p" /> = panjang satu periode.</p>
            </ColorCard>
            <div className="space-y-4">
              <ExampleCard number={1} difficulty="Mudah" question={<>Sebuah koloni berisi 200 bakteri dan berlipat dua setiap 3 jam. Kapan jumlahnya menjadi 1.600 bakteri?</>}>
                <p>Model pertumbuhannya <InlineMath math="N(t)=200\cdot2^{t/3}" />. Masukkan target 1.600:</p>
                <BlockMath math="200\cdot2^{t/3}=1.600" />
                <p>Pindahkan faktor kali 200 ke kanan menjadi bagi 200:</p>
                <BlockMath math="2^{t/3}=\frac{1\,600}{200}" />
                <BlockMath math="2^{t/3}=8" />
                <p>Tulis 8 sebagai pangkat 2:</p>
                <BlockMath math="2^{t/3}=2^3" />
                <p>Samakan pangkat:</p>
                <BlockMath math="\frac{t}{3}=3" />
                <p>Pindahkan pembagi 3 ke kanan menjadi kali 3:</p>
                <BlockMath math="t=3\times3" />
                <BlockMath math="t=9" />
                <p>Jadi, jumlah bakteri mencapai 1.600 setelah <strong className="text-cyan-100">9 jam</strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" question={<>Tabungan Rp1.500.000,00 tumbuh 10% per tahun. Setelah berapa tahun nilainya mencapai Rp2.196.150,00?</>}>
                <p>Faktor pertumbuhan per tahun adalah <InlineMath math="1+0{,}10=1{,}1" />. Tulis model lalu masukkan target:</p>
                <BlockMath math="1.500.000(1{,}1)^t=2.196.150" />
                <p>Pindahkan faktor kali 1.500.000 ke kanan menjadi bagi 1.500.000:</p>
                <BlockMath math="(1{,}1)^t=\frac{2\,196\,150}{1\,500\,000}" />
                <BlockMath math="(1{,}1)^t=1{,}4641" />
                <p>Kenali 1,4641 sebagai pangkat 4 dari 1,1:</p>
                <BlockMath math="(1{,}1)^t=(1{,}1)^4" />
                <p>Samakan pangkat karena basisnya sama:</p>
                <BlockMath math="t=4" />
                <p>Jadi, tabungan mencapai target setelah <strong className="text-emerald-100">4 tahun</strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" question={<>Suatu zat bermassa 80 mg memiliki waktu paruh 6 jam. Berapa lama hingga massanya tersisa 10 mg?</>}>
                <p>Model peluruhannya <InlineMath math="m(t)=80\left(\frac12\right)^{t/6}" />. Masukkan target 10 mg:</p>
                <BlockMath math="80\left(\frac12\right)^{t/6}=10" />
                <p>Pindahkan faktor kali 80 ke kanan menjadi bagi 80:</p>
                <BlockMath math="\left(\frac12\right)^{t/6}=\frac{10}{80}" />
                <BlockMath math="\left(\frac12\right)^{t/6}=\frac18" />
                <p>Tulis <InlineMath math="\frac18" /> sebagai pangkat dari <InlineMath math="\frac12" />:</p>
                <BlockMath math="\left(\frac12\right)^{t/6}=\left(\frac12\right)^3" />
                <p>Samakan pangkat:</p>
                <BlockMath math="\frac{t}{6}=3" />
                <p>Pindahkan pembagi 6 ke kanan menjadi kali 6:</p>
                <BlockMath math="t=3\times6" />
                <BlockMath math="t=18" />
                <p>Jadi, massanya tersisa 10 mg setelah <strong className="text-violet-100">18 jam</strong>.</p>
              </ExampleCard>
            </div>
          </ContentSection>

          <ContentSection title="Peta konsep dan jebakan umum" eyebrow="Penutup · bekal mengajar" icon={<BookOpen className="h-5 w-5" />} tone="blue">
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[720px] text-left font-body text-sm">
                <thead className="bg-slate-950/60 text-cyan-100">
                  <tr><th className="px-4 py-3">Situasi</th><th className="px-4 py-3">Langkah utama</th><th className="px-4 py-3">Pengingat</th></tr>
                </thead>
                <tbody className="text-white/75">
                  {[
                    ["Basis sama", "a^m=a^n", "Samakan eksponen"],
                    ["Pangkat fungsi sama dengan konstanta", "a^{f(x)}=a^b", "Samakan f(x) dengan b"],
                    ["Bentuk fungsi eksponen", "a^{f(x)}=a^{g(x)}", "Samakan f(x) dan g(x)"],
                    ["Pangkat sama, basis berbeda", "a^{f(x)}=b^{f(x)}", "Jika a dan b berbeda, maka f(x) = 0"],
                    ["Pangkat fungsi sama", "f(x)^{h(x)}=g(x)^{h(x)}", "Periksa basis sama, pangkat nol, atau lawan tanda"],
                    ["Basis berupa fungsi", "h(x)^{f(x)}=h(x)^{g(x)}", "Periksa basis bernilai 1, 0, atau -1"],
                    ["Basis berbeda", "4=2^2\\quad 8=2^3", "Ubah ke basis yang sama"],
                    ["Bentuk kuadrat", "p(a^{f(x)})^2+q a^{f(x)}+r=0", "Gunakan substitusi yang sesuai"],
                    ["Soal cerita", "N(t)=N_0r^{t/p}", "Periksa satuan waktu"],
                  ].map(([situation, step, note], index) => (
                    <tr key={situation} className={`border-t border-white/5 ${index % 2 === 0 ? "bg-white/[0.025]" : ""}`}>
                      <td className="px-4 py-3 font-semibold text-white">{situation}</td>
                      <td className="px-4 py-3 text-cyan-100"><InlineMath math={step} /></td>
                      <td className="px-4 py-3">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid gap-3 desktop:grid-cols-3 phone-land:grid-cols-2">
              <ColorCard tone="amber"><p className="font-bold text-amber-100">Jangan mencoret basis sembarangan</p><p className="mt-2 text-sm leading-relaxed text-white/70">Basis harus positif dan tidak sama dengan <InlineMath math="1" /> agar aturan penyamaan pangkat berlaku.</p></ColorCard>
              <ColorCard tone="rose"><p className="font-bold text-rose-100">Jangan lupa syarat substitusi</p><p className="mt-2 text-sm leading-relaxed text-white/70">Karena <InlineMath math="a^x>0" />, akar substitusi yang nol atau negatif harus dibuang.</p></ColorCard>
              <ColorCard tone="emerald"><p className="font-bold text-emerald-100">Selalu lakukan cek</p><p className="mt-2 text-sm leading-relaxed text-white/70">Masukkan kembali nilai <InlineMath math="x" /> ke persamaan awal untuk memastikan tidak ada langkah yang keliru.</p></ColorCard>
            </div>
            <blockquote className="rounded-2xl border border-cyan-300/25 bg-cyan-300/10 p-4 font-body text-sm leading-relaxed text-cyan-50">
              <strong>Pesan untuk guru:</strong> minta siswa menyebutkan alasan setiap perubahan bentuk, bukan hanya menulis hasil akhir. Pertanyaan kecil seperti “mengapa basisnya diubah?” membantu mereka membangun strategi, bukan sekadar hafalan.
            </blockquote>
          </ContentSection>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3 text-center font-body text-xs text-white/45">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Samakan basis</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Substitusi dengan teliti</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Cek kembali jawaban</span>
        </div>
      </main>
    </div>
  );
};

export default SmaPersamaanEksponenPage;