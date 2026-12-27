import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  ListChecks,
  Puzzle,
  Rocket,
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
  className = "",
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) => (
  <div className={`space-y-3 rounded-xl border border-white/10 border-l-2 bg-slate-950/40 p-4 pl-4 ${toneBorder[tone]} ${className}`}>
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
    <h3 className={`font-display text-base font-bold ${toneAccent[tone]}`}>
      Contoh {number} · {difficulty}
    </h3>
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
  <section className="border-b border-white/15 pb-4 last:border-b-0">
    <button
      type="button"
      onClick={() => onToggle(id)}
      aria-expanded={open}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-slate-950/35 px-4 py-4 text-left transition-colors hover:text-cyan-200"
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className={`shrink-0 ${toneAccent[tone]}`}>{icon}</span>
        <span>
          <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">{eyebrow}</span>
          <span className={`font-display text-base font-bold md:text-lg ${toneAccent[tone]}`}>{title}</span>
        </span>
      </span>
      {open ? <ChevronUp className="h-5 w-5 shrink-0 text-white/70" /> : <ChevronDown className="h-5 w-5 shrink-0 text-white/70" />}
    </button>
    {open && <div className="space-y-6 pb-6">{children}</div>}
  </section>
);

const EquationAnimation = () => {
  const steps = [
    { title: "Baca bentuknya", left: "\\log_2(3x-1)", right: "3", note: "Cari nilai x yang membuat logaritma bernilai 3." },
    { title: "Ubah 3 menjadi logaritma", left: "\\log_2(3x-1)", right: "\\log_2 2^3", note: "Nilai 3 adalah pangkat dari 2 pada ruas kanan." },
    { title: "Samakan numerus", left: "3x-1", right: "8", note: "Basis sama, maka numerusnya sama." },
    { title: "Selesaikan", left: "3x-1=8", right: "x=3", note: "Uji kembali: numerusnya 8, jadi valid." },
  ];
  const [step, setStep] = useState(0);
  const current = steps[step];

  return (
    <div className="space-y-4 rounded-xl border border-white/10 bg-slate-950/40 p-4">
      <div className="flex items-start gap-3">
        <div className="text-cyan-200"><Rocket className="h-5 w-5" /></div>
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-[0.18em] text-cyan-200/70">Animasi langkah demi langkah</p>
          <h3 className="font-display text-lg font-bold text-white">Jembatan dari logaritma ke persamaan biasa</h3>
        </div>
      </div>
      <div className="space-y-2 py-2 text-center">
        <motion.div key={`left-${step}`} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-xl font-black text-cyan-100 md:text-3xl">
          <InlineMath math={current.left} />
        </motion.div>
        <span className="block font-display text-xl font-black text-yellow-200">=</span>
        <motion.div key={`right-${step}`} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-xl font-black text-violet-100 md:text-3xl">
          <InlineMath math={current.right} />
        </motion.div>
      </div>
      <div className="text-center">
        <p className="font-display text-sm font-bold text-yellow-100">{current.title}</p>
        <p className="mt-1 font-body text-xs leading-relaxed text-white/65">{current.note}</p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {steps.map((item, index) => (
            <button type="button" key={item.title} onClick={() => setStep(index)} aria-label={`Langkah ${index + 1}`} className={`h-2 rounded-full transition-all ${index === step ? "w-8 bg-cyan-300" : "w-3 bg-white/20"}`} />
          ))}
        </div>
        <button type="button" onClick={() => { playPopSound(); setStep((value) => (value + 1) % steps.length); }} className="rounded-xl bg-cyan-300/15 px-3 py-2 font-body text-xs font-bold text-cyan-100 transition hover:bg-cyan-300/25">
          {step === steps.length - 1 ? "Ulangi animasi" : "Langkah berikutnya"}
        </button>
      </div>
    </div>
  );
};

const SmaPersamaanLogaritmaPage = () => {
  const allSections = ["meaning", "constant", "same-base", "different-base", "functional-base", "quadratic", "summary"];
  const [expanded, setExpanded] = useState(allSections);
  const toggle = (id: string) => {
    playPopSound();
    setExpanded((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };
  const isOpen = (id: string) => expanded.includes(id);

  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route relative min-h-screen overflow-x-hidden bg-[#070b23] text-white">
      <Starfield />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-[radial-gradient(ellipse_at_top,_rgba(14,165,233,0.25),_transparent_65%)]" />
      <PageNavigation prevPath="/sma/buku-animasi/eksponen-dan-logaritma" />

      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-20 pt-16">
        <header className="mb-8 rounded-2xl border border-white/10 bg-slate-950/35 p-5 md:p-7">
          <div className="mb-3 inline-flex items-center gap-2 font-body text-xs font-bold uppercase tracking-[0.18em] text-cyan-100">
            <BookOpen className="h-4 w-4" /> Buku Animasi Matematika · SMA
          </div>
          <h1 className="font-display text-3xl font-black leading-tight text-white md:text-5xl">
            Persamaan <span className="text-cyan-300 text-glow-cyan">Logaritma</span>
          </h1>
          <p className="mt-4 max-w-2xl font-body text-sm leading-7 text-white/75 md:text-base">
            Pelajari cara menemukan nilai <InlineMath math="x" /> dengan membaca syarat, menyamakan bentuk logaritma, dan menguji semua calon jawaban.
          </p>
        </header>

        <div className="space-y-4">
          <Accordion id="meaning" title="Mengenal persamaan logaritma" eyebrow="Sub-bab 1 · definisi dan syarat" icon={<Target className="h-5 w-5" />} tone="cyan" open={isOpen("meaning")} onToggle={toggle}>
            <ColorCard tone="cyan">
              <div className="flex gap-3">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-200" />
                <div>
                  <p className="font-display text-base font-bold text-cyan-100">Ringkasan intisari</p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-cyan-50/85">
                    <strong>Persamaan logaritma</strong> adalah persamaan yang memuat variabel pada basis, numerus, atau nilai logaritmanya. Kunci pertama bukan langsung menghitung, melainkan menulis syarat: basis harus memenuhi <InlineMath math="a>0,\ a\ne1" />, sedangkan setiap numerus harus positif.
                  </p>
                </div>
              </div>
              <Formula tone="cyan">{"\\log_a f(x)=c\\quad\\Longleftrightarrow\\quad f(x)=a^c\\qquad(a>0,\\ a\\ne1,\\ f(x)>0)"}</Formula>
              <div className="space-y-3 font-body text-sm leading-relaxed">
                <p><strong className="text-cyan-100">Basis</strong> <InlineMath math="a" /> harus memenuhi <InlineMath math="a>0,\ a\ne1" />.</p>
                <p><strong className="text-violet-100">Numerus</strong> <InlineMath math="f(x)" /> harus positif: <InlineMath math="f(x)>0" />.</p>
                <p><strong className="text-amber-100">Target</strong> <InlineMath math="x" /> adalah nilai yang dicari.</p>
              </div>
              <blockquote className="mt-4 border-l-2 border-yellow-300 pl-4 font-body text-sm leading-relaxed text-yellow-50">
                <strong>Tips:</strong> tulis “domain dahulu, operasi kemudian”. Calon akar yang membuat numerus nol atau negatif wajib ditolak.
              </blockquote>
            </ColorCard>
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan penyelesaian <InlineMath math="\log_2 x=3" />.</>}>
                <p>Ubah ke bentuk eksponen:</p>
                <Formula tone="emerald">{"\\log_2x=3\\Longleftrightarrow x=2^3=8"}</Formula>
                <p>Numerus <InlineMath math="x=8" /> positif, jadi jawabannya <strong className="text-emerald-100"><InlineMath math="\{8\}" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan penyelesaian <InlineMath math="\log_3(2x-1)=2" />.</>}>
                <p>Syarat domainnya <InlineMath math="2x-1>0" />. Lalu ubah ke bentuk eksponen:</p>
                <Formula tone="blue">{"2x-1=3^2=9\\Longrightarrow2x=10\\Longrightarrow x=5"}</Formula>
                <p>Cek numerus: <InlineMath math="2(5)-1=9>0" />. Jadi <strong className="text-blue-100"><InlineMath math="x=5" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="violet" question={<>Tentukan HP dari <InlineMath math="\log(x^2+9x)=1" />.</>}>
                <p>Karena basis tidak ditulis, gunakan basis <InlineMath math="10" />. Maka:</p>
                <Formula tone="violet">{"x^2+9x=10\\Longrightarrow x^2+9x-10=0\\Longrightarrow(x+10)(x-1)=0"}</Formula>
                <p>Calon <InlineMath math="x=-10" /> dan <InlineMath math="x=1" /> sama-sama membuat numerus bernilai <InlineMath math="10>0" />.</p>
                <p className="text-violet-100"><strong>HP:</strong> <InlineMath math="\{-10,1\}" />.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="constant" title="Bentuk I · logaritma sama dengan konstanta" eyebrow="Sub-bab 2 · ubah ke bentuk eksponen" icon={<Rocket className="h-5 w-5" />} tone="emerald" open={isOpen("constant")} onToggle={toggle}>
            <ColorCard tone="emerald">
              <p className="font-display text-base font-bold text-emerald-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-emerald-50/85">Jika satu logaritma disamakan dengan bilangan biasa, ubah bilangan itu menjadi pangkat dari basisnya. Cara ini membuat persoalan kembali menjadi persamaan aljabar.</p>
              <Formula tone="emerald">{"\\log_a f(x)=p\\quad\\Longleftrightarrow\\quad f(x)=a^p"}</Formula>
            </ColorCard>
            <EquationAnimation />
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan <InlineMath math="x" /> dari <InlineMath math="\log_2(3x-1)=3" />.</>}>
                <p>Gunakan hubungan logaritma dan eksponen:</p>
                <Formula tone="emerald">{"3x-1=2^3=8\\Longrightarrow3x=9\\Longrightarrow x=3"}</Formula>
                <p>Numerusnya <InlineMath math="8" />, sehingga valid. <strong className="text-emerald-100"><InlineMath math="HP=\{3\}" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan HP dari <InlineMath math="\log_2(x-5)+\log_2(x-2)=\log_9 81" />.</>}>
                <p>Syarat domain: <InlineMath math="x-5>0" /> dan <InlineMath math="x-2>0" />, jadi <InlineMath math="x>5" />. Karena <InlineMath math="\log_9 81=2" />, gabungkan dua logaritma:</p>
                <Formula tone="blue">{"\\log_2((x-5)(x-2))=2\\Longrightarrow(x-5)(x-2)=4"}</Formula>
                <p>Peroleh <InlineMath math="x^2-7x+6=0" />, sehingga <InlineMath math="x=1" /> atau <InlineMath math="x=6" />. Hanya <InlineMath math="x=6" /> yang memenuhi <InlineMath math="x>5" />.</p>
                <p className="text-blue-100"><strong>HP:</strong> <InlineMath math="\{6\}" />.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="rose" question={<>Tentukan HP dari <InlineMath math="\log_3((x-1)(x+2))=\log_3 12" />.</>}>
                <p>Karena basis sama, samakan numerus. Syaratnya <InlineMath math="(x-1)(x+2)>0" />.</p>
                <Formula tone="rose">{"(x-1)(x+2)=12\\Longrightarrow x^2+x-14=0\\Longrightarrow x=\\frac{-1\\pm\\sqrt{57}}2"}</Formula>
                <p>Kedua akar membuat numerus bernilai <InlineMath math="12>0" />, sehingga keduanya sah.</p>
                <p className="text-rose-100"><strong>HP:</strong> <InlineMath math="\left\{\frac{-1-\sqrt{57}}2,\frac{-1+\sqrt{57}}2\right\}" />.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="same-base" title="Bentuk II · basis sama, numerus berbeda" eyebrow="Sub-bab 3 · samakan isi logaritma" icon={<CheckCircle2 className="h-5 w-5" />} tone="blue" open={isOpen("same-base")} onToggle={toggle}>
            <ColorCard tone="blue">
              <p className="font-display text-base font-bold text-blue-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-blue-50/85">Untuk basis yang sama dan memenuhi <InlineMath math="a>0,\ a\ne1" />, dua logaritma bernilai sama jika numerusnya sama. Namun, syarat positif pada kedua numerus tetap harus diperiksa.</p>
              <Formula tone="blue">{"\\log_a f(x)=\\log_a g(x)\\quad\\Longleftrightarrow\\quad f(x)=g(x)\\qquad(f(x)>0,\\ g(x)>0)"}</Formula>
              <blockquote className="border-l-2 border-yellow-300 pl-4 font-body text-sm leading-relaxed text-yellow-50"><strong>Catatan:</strong> menyamakan numerus bukan berarti boleh melewati pemeriksaan domain. Akar persamaan aljabar belum tentu menjadi solusi logaritma.</blockquote>
            </ColorCard>
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan HP dari <InlineMath math="\log(x^2+5x-7)=\log(x-2)" />.</>}>
                <p>Samakan numerus:</p>
                <Formula tone="emerald">{"x^2+5x-7=x-2\\Longrightarrow x^2+4x-5=0\\Longrightarrow x=-5\\text{ atau }x=1"}</Formula>
                <p>Untuk <InlineMath math="x=-5" /> dan <InlineMath math="x=1" />, <InlineMath math="x-2<0" />. Keduanya ditolak.</p>
                <p className="text-emerald-100"><strong>HP:</strong> <InlineMath math="\varnothing" />.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan <InlineMath math="x" /> dari <InlineMath math="\log(2x+1)=\log(9-x)" />.</>}>
                <p>Samakan numerus:</p>
                <Formula tone="blue">{"2x+1=9-x\\Longrightarrow3x=8\\Longrightarrow x=\\frac83"}</Formula>
                <p>Cek domain: <InlineMath math="2(\frac83)+1>0" /> dan <InlineMath math="9-\frac83>0" />. Jadi <strong className="text-blue-100"><InlineMath math="HP=\{\frac83\}" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="violet" question={<>Tentukan HP dari <InlineMath math="\log_2(x^2-4x+3)=\log_2(2x-1)" />.</>}>
                <p>Samakan numerus lalu selesaikan kuadrat:</p>
                <Formula tone="violet">{"x^2-4x+3=2x-1\\Longrightarrow x^2-6x+4=0\\Longrightarrow x=3\\pm\\sqrt5"}</Formula>
                <p>Syarat <InlineMath math="2x-1>0" /> mengharuskan <InlineMath math="x>\frac12" />. Kedua akar memenuhi syarat dan membuat numerus positif.</p>
                <p className="text-violet-100"><strong>HP:</strong> <InlineMath math="\{3-\sqrt5,3+\sqrt5\}" />.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="different-base" title="Bentuk III · numerus sama, basis berbeda" eyebrow="Sub-bab 4 · cari numerus yang tepat" icon={<Puzzle className="h-5 w-5" />} tone="amber" open={isOpen("different-base")} onToggle={toggle}>
            <ColorCard tone="amber">
              <p className="font-display text-base font-bold text-amber-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-amber-50/85">Jika numerus yang sama dilogaritmakan dengan dua basis berbeda, nilainya sama hanya ketika numerus tersebut adalah <InlineMath math="1" />. Ini berasal dari fakta <InlineMath math="\log_a1=0" /> untuk semua basis yang valid.</p>
              <Formula tone="amber">{"\\log_a f(x)=\\log_b f(x)\\quad(a\\ne b)\\quad\\Longrightarrow\\quad f(x)=1"}</Formula>
              <p className="font-body text-sm text-white/70">Pastikan <InlineMath math="a>0,\ a\ne1,\ b>0,\ b\ne1" /> dan <InlineMath math="f(x)>0" />.</p>
            </ColorCard>
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan HP dari <InlineMath math="\log_2(x+4)=\log_8(x+4)" />.</>}>
                <p>Basis berbeda, maka numerus harus <InlineMath math="1" />:</p>
                <Formula tone="emerald">{"x+4=1\\Longrightarrow x=-3"}</Formula>
                <p>Cek numerus: <InlineMath math="-3+4=1>0" />. Jadi <strong className="text-emerald-100"><InlineMath math="HP=\{-3\}" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan HP dari <InlineMath math="\log_2(2x+7)=\log_3(2x+7)" />.</>}>
                <p>Karena basis <InlineMath math="2" /> dan <InlineMath math="3" /> berbeda, tetapkan numerus sama dengan <InlineMath math="1" />:</p>
                <Formula tone="blue">{"2x+7=1\\Longrightarrow2x=-6\\Longrightarrow x=-3"}</Formula>
                <p>Numerusnya <InlineMath math="1" /> dan kedua basis valid. <strong className="text-blue-100"><InlineMath math="HP=\{-3\}" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="rose" question={<>Tentukan HP dari <InlineMath math="\log_2(x^2-4x+5)=\log_4(x^2-4x+5)" />.</>}>
                <p>Numerus yang sama harus bernilai <InlineMath math="1" />:</p>
                <Formula tone="rose">{"x^2-4x+5=1\\Longrightarrow x^2-4x+4=0\\Longrightarrow(x-2)^2=0"}</Formula>
                <p>Jadi <InlineMath math="x=2" />. Numerusnya <InlineMath math="1" /> sehingga kedua logaritma sama-sama bernilai <InlineMath math="0" />.</p>
                <p className="text-rose-100"><strong>HP:</strong> <InlineMath math="\{2\}" />.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="functional-base" title="Bentuk IV · numerus sama, basis berbentuk fungsi" eyebrow="Sub-bab 5 · periksa numerus dan samakan basis" icon={<Puzzle className="h-5 w-5" />} tone="amber" open={isOpen("functional-base")} onToggle={toggle}>
            <ColorCard tone="amber">
              <p className="font-display text-base font-bold text-amber-100">Dua kemungkinan yang harus diperiksa</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-amber-50/85">
                Jika numerusnya sama tetapi basisnya berupa fungsi dari <InlineMath math="x" />, jangan langsung menyamakan basis. Untuk <InlineMath math="N(x)>0" /> dan basis valid <InlineMath math="B_1(x),B_2(x)>0" />, dengan <InlineMath math="B_1(x),B_2(x)\ne1" />, periksa dua kasus:
              </p>
              <Formula tone="amber">{"\\log_{B_1(x)}N(x)=\\log_{B_2(x)}N(x)\\Longrightarrow N(x)=1\\quad\\lor\\quad\\bigl(N(x)\\ne1\\land B_1(x)=B_2(x)\\bigr)"}</Formula>
              <p className="font-body text-sm leading-relaxed text-white/75">Jika <InlineMath math="N(x)=1" />, kedua logaritma bernilai <InlineMath math="0" /> untuk basis valid. Jika <InlineMath math="N(x)\ne1" />, kesamaan logaritma mengharuskan kedua basis sama.</p>
              <p className="font-body text-sm leading-relaxed text-white/75">Selesaikan kedua kemungkinan, gabungkan calon penyelesaian, lalu uji kembali syarat numerus dan setiap basis. Akar yang tidak memenuhi domain harus dibuang.</p>
            </ColorCard>
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan penyelesaian <InlineMath math="\log_{x+2}8=\log_{2x-1}8" />.</>}>
                <p>Numerusnya <InlineMath math="8" />, sehingga positif dan tidak sama dengan <InlineMath math="1" />. Maka kedua basis harus sama:</p>
                <Formula tone="emerald">{"x+2=2x-1\\Longrightarrow x=3"}</Formula>
                <p>Untuk <InlineMath math="x=3" />, kedua basis bernilai <InlineMath math="5" />. Basis valid, jadi <strong className="text-emerald-100"><InlineMath math="HP=\{3\}" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan HP dari <InlineMath math="\log_{x+3}(x^2-3x+3)=\log_{2x}(x^2-3x+3)" />.</>}>
                <p>Numerus <InlineMath math="x^2-3x+3" /> selalu positif. Kasus pertama, numerus sama dengan <InlineMath math="1" />:</p>
                <Formula tone="blue">{"x^2-3x+3=1\\Longrightarrow(x-1)(x-2)=0\\Longrightarrow x=1\\text{ atau }x=2"}</Formula>
                <p>Keduanya memenuhi syarat basis. Pada kasus kedua, samakan basis:</p>
                <Formula tone="blue">{"x+3=2x\\Longrightarrow x=3"}</Formula>
                <p>Nilai <InlineMath math="x=3" /> juga memenuhi domain. Jadi <strong className="text-blue-100"><InlineMath math="HP=\{1,2,3\}" /></strong>.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="violet" question={<>Tentukan HP dari <InlineMath math="\log_{x+2}(x^2-4x+5)=\log_{x^2+1}(x^2-4x+5)" />.</>}>
                <p>Numerus dapat ditulis <InlineMath math="(x-2)^2+1" />, sehingga selalu positif. Untuk kasus numerus sama dengan <InlineMath math="1" />:</p>
                <Formula tone="violet">{"(x-2)^2+1=1\\Longrightarrow x=2"}</Formula>
                <p>Untuk kasus numerus tidak sama dengan <InlineMath math="1" />, samakan kedua basis:</p>
                <Formula tone="violet">{"x+2=x^2+1\\Longrightarrow x^2-x-1=0\\Longrightarrow x=\\frac{1\\pm\\sqrt5}{2}"}</Formula>
                <p>Ketiga calon memenuhi syarat numerus dan basis. Jadi <strong className="text-violet-100"><InlineMath math="HP=\left\{2,\frac{1-\sqrt5}{2},\frac{1+\sqrt5}{2}\right\}" /></strong>.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="quadratic" title="Bentuk V · persamaan kuadrat dalam logaritma" eyebrow="Sub-bab 6 · substitusi variabel baru" icon={<ListChecks className="h-5 w-5" />} tone="violet" open={isOpen("quadratic")} onToggle={toggle}>
            <ColorCard tone="violet">
              <p className="font-display text-base font-bold text-violet-100">Ringkasan intisari</p>
              <p className="mt-1 font-body text-sm leading-relaxed text-violet-50/85">Jika <InlineMath math="(\log_a x)^2" /> dan <InlineMath math="\log_a x" /> muncul bersama, jadikan <InlineMath math="p=\log_a x" />. Selesaikan persamaan kuadrat dalam <InlineMath math="p" />, lalu kembalikan setiap nilai <InlineMath math="p" /> ke bentuk <InlineMath math="x" />.</p>
              <Formula tone="violet">{"A(\\log_a x)^2+B\\log_a x+C=0\\quad\\xrightarrow{\\ p=\\log_a x\\ }\\quad Ap^2+Bp+C=0"}</Formula>
              <blockquote className="border-l-2 border-rose-300 pl-4 font-body text-sm leading-relaxed text-rose-50"><TriangleAlert className="mr-2 inline h-4 w-4 align-text-bottom" /> <strong>Catatan penting:</strong> setelah menemukan <InlineMath math="p" />, jangan berhenti. Ubah kembali ke <InlineMath math="x" /> dan pastikan <InlineMath math="x>0" />.</blockquote>
            </ColorCard>
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Mudah" tone="emerald" question={<>Tentukan HP dari <InlineMath math="(\log x)^2-2\log x-24=0" />.</>}>
                <p>Misalkan <InlineMath math="p=\log x" />:</p>
                <Formula tone="emerald">{"p^2-2p-24=0\\Longrightarrow(p-6)(p+4)=0\\Longrightarrow p=6\\text{ atau }p=-4"}</Formula>
                <p>Jika <InlineMath math="p=6" />, maka <InlineMath math="x=10^6" />. Jika <InlineMath math="p=-4" />, maka <InlineMath math="x=10^{-4}" />.</p>
                <p className="text-emerald-100"><strong>HP:</strong> <InlineMath math="\{10^{-4},10^6\}" />.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Sedang" tone="blue" question={<>Tentukan HP dari <InlineMath math="(\log_5x)^2-6\log_5x+5=0" />.</>}>
                <p>Ambil <InlineMath math="p=\log_5x" />:</p>
                <Formula tone="blue">{"p^2-6p+5=0\\Longrightarrow(p-1)(p-5)=0\\Longrightarrow p=1\\text{ atau }p=5"}</Formula>
                <p>Balikkan satu per satu: <InlineMath math="\log_5x=1\Rightarrow x=5" /> dan <InlineMath math="\log_5x=5\Rightarrow x=5^5=3125" />.</p>
                <p className="text-blue-100"><strong>HP:</strong> <InlineMath math="\{5,3125\}" />.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Sulit" tone="rose" question={<>Tentukan HP dari <InlineMath math="2(\log_2x)^2-3\log_2x-2=0" />.</>}>
                <p>Misalkan <InlineMath math="p=\log_2x" />:</p>
                <Formula tone="rose">{"2p^2-3p-2=0\\Longrightarrow(2p+1)(p-2)=0\\Longrightarrow p=-\\frac12\\text{ atau }p=2"}</Formula>
                <p>Untuk <InlineMath math="p=-\frac12" />, diperoleh <InlineMath math="x=2^{-1/2}=\frac1{\sqrt2}" />. Untuk <InlineMath math="p=2" />, diperoleh <InlineMath math="x=4" />.</p>
                <p className="text-rose-100"><strong>HP:</strong> <InlineMath math="\left\{\frac1{\sqrt2},4\right\}" />.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion id="summary" title="Peta konsep dan jebakan umum" eyebrow="Penutup · bekal mengajar" icon={<BookOpen className="h-5 w-5" />} tone="cyan" open={isOpen("summary")} onToggle={toggle}>
            <div className="space-y-4 font-body text-sm leading-relaxed">
              <article className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <h3 className="font-display font-bold text-cyan-100">Logaritma sama dengan konstanta</h3>
                <p>Ubah ke bentuk eksponen: <InlineMath math="\log_a f(x)=p\Longrightarrow f(x)=a^p" />. Setelah menyelesaikan persamaan, periksa agar numerus tetap positif.</p>
              </article>
              <article className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <h3 className="font-display font-bold text-cyan-100">Basis sama</h3>
                <p>Samakan numerus: <InlineMath math="\log_a f(x)=\log_a g(x)\Longrightarrow f(x)=g(x)" />. Kedua numerus harus positif.</p>
              </article>
              <article className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <h3 className="font-display font-bold text-cyan-100">Numerus sama, basis berbeda</h3>
                <p>Gunakan <InlineMath math="\log_a f(x)=\log_b f(x)\Longrightarrow f(x)=1" /> apabila basis valid dan berbeda.</p>
              </article>
              <article className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <h3 className="font-display font-bold text-cyan-100">Numerus sama, basis berupa fungsi</h3>
                <p>Periksa <InlineMath math="N(x)=1" /> atau, jika <InlineMath math="N(x)\ne1" />, samakan basis-basis fungsionalnya. Setelah itu, uji domain setiap calon.</p>
              </article>
              <article className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                <h3 className="font-display font-bold text-cyan-100">Persamaan kuadrat dalam logaritma</h3>
                <p>Substitusikan <InlineMath math="p=\log_a x" /> untuk menyelesaikan persamaan kuadrat, lalu kembalikan setiap nilai <InlineMath math="p" /> ke <InlineMath math="x" />.</p>
              </article>
            </div>
            <div className="space-y-5">
              <ExampleCard number={1} difficulty="Cek cepat" tone="emerald" question={<>Apakah <InlineMath math="\log_2(-3)" /> terdefinisi?</>}>
                <p>Tidak, karena numerus harus positif. <InlineMath math="-3\not>0" />.</p>
              </ExampleCard>
              <ExampleCard number={2} difficulty="Cek cepat" tone="amber" question={<>Apa syarat basis pada <InlineMath math="\log_a x" />?</>}>
                <Formula tone="amber">{"a>0\\qquad a\\ne1\\qquad x>0"}</Formula>
                <p>Ketiga syarat ini ditulis sebelum manipulasi aljabar.</p>
              </ExampleCard>
              <ExampleCard number={3} difficulty="Cek cepat" tone="rose" question={<>Bolehkah <InlineMath math="\log_a(u+v)" /> dipecah menjadi dua logaritma?</>}>
                <p>Tidak. Sifat penjumlahan berlaku pada logaritma yang dijumlahkan, bukan pada numerus yang berupa penjumlahan.</p>
                <Formula tone="rose">{"\\log_a(uv)=\\log_a u+\\log_a v"}</Formula>
              </ExampleCard>
            </div>
            <blockquote className="rounded-xl border-l-2 border-cyan-300 bg-slate-950/35 p-4 font-body text-sm leading-relaxed text-cyan-50">
              <strong>Pesan untuk guru:</strong> biasakan siswa menuliskan tiga kata kerja saat menyelesaikan soal: <strong>tulis syarat</strong>, <strong>ubah bentuk</strong>, dan <strong>uji kembali</strong>. Dengan begitu, mereka memahami alasan setiap langkah, bukan hanya menyalin hasil akhir.
            </blockquote>
          </Accordion>
        </div>

        <ul className="mt-8 space-y-2 rounded-xl border border-white/10 bg-slate-950/35 p-4 text-center font-body text-sm text-white/60">
          <li><InlineMath math="a>0,\ a\ne1" /></li>
          <li>Numerus harus positif</li>
          <li>Uji semua calon akar</li>
        </ul>
      </main>
    </div>
  );
};

export default SmaPersamaanLogaritmaPage;