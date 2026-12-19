import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

type Tone =
  "cyan" | "emerald" | "amber" | "violet" | "rose" | "blue" | "orange";

const tones: Record<Tone, string> = {
  cyan: "border-cyan-300/30 bg-cyan-400/10",
  emerald: "border-emerald-300/30 bg-emerald-400/10",
  amber: "border-amber-300/30 bg-amber-400/10",
  violet: "border-violet-300/30 bg-violet-400/10",
  rose: "border-rose-300/30 bg-rose-400/10",
  blue: "border-blue-300/30 bg-blue-400/10",
  orange: "border-orange-300/30 bg-orange-400/10",
};

const toneText: Record<Tone, string> = {
  cyan: "text-cyan-300",
  emerald: "text-emerald-300",
  amber: "text-amber-300",
  violet: "text-violet-300",
  rose: "text-rose-300",
  blue: "text-blue-300",
  orange: "text-orange-300",
};

const Formula = ({
  children,
  tone = "cyan",
}: {
  children: string;
  tone?: Tone;
}) => (
  <div
    className={`my-3 overflow-x-auto rounded-xl border px-4 py-3 text-center text-primary ${tones[tone]}`}
  >
    <BlockMath math={children} />
  </div>
);

const InfoCard = ({
  children,
  tone = "cyan",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) => (
  <div
    className={`rounded-2xl border p-4 shadow-lg shadow-black/10 ${tones[tone]} ${className}`}
  >
    {children}
  </div>
);

const ExampleCard = ({
  number,
  tone,
  question,
  children,
}: {
  number: number;
  tone: Tone;
  question: ReactNode;
  children: ReactNode;
}) => (
  <div className={`rounded-2xl border p-4 ${tones[tone]}`}>
    <div className="mb-3 flex items-center gap-2">
      <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-white">
        Contoh {number}
      </span>
    </div>
    <div className="rounded-xl bg-slate-950/45 p-3 font-body text-sm leading-relaxed text-white">
      {question}
    </div>
    <div className="mt-3 border-l-2 border-white/25 pl-3 font-body text-sm leading-relaxed text-white">
      <p className="mb-1 text-[10px] font-black uppercase tracking-[0.18em] text-white">
        Pembahasan
      </p>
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
  children,
}: {
  id: string;
  title: string;
  eyebrow: string;
  icon: ReactNode;
  tone: Tone;
  children: ReactNode;
}) => (
  <section className="overflow-hidden rounded-xl border border-border bg-card/80 backdrop-blur">
    <div className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={`shrink-0 rounded-lg bg-white/10 p-2 ${toneText[tone]}`}
        >
          {icon}
        </span>
        <span>
          <span className="mb-1 block text-[10px] font-black uppercase tracking-[0.2em] text-white/45">
            {eyebrow}
          </span>
          <span className="font-body text-sm font-semibold text-white md:text-base">
            {title}
          </span>
        </span>
      </span>
    </div>
    <div className="space-y-4 px-5 pb-5">{children}</div>
  </section>
);

const bacteriaSteps = [
  {
    count: 1,
    label: "2^0=1",
    color: "from-emerald-400 to-teal-600",
    border: "border-emerald-400/50",
    bg: "bg-emerald-500/20",
    text: "text-emerald-300",
  },
  {
    count: 2,
    label: "2^1=2",
    color: "from-cyan-400 to-blue-600",
    border: "border-cyan-400/50",
    bg: "bg-cyan-500/20",
    text: "text-cyan-300",
  },
  {
    count: 4,
    label: "2^2=4",
    color: "from-violet-400 to-purple-700",
    border: "border-violet-400/50",
    bg: "bg-violet-500/20",
    text: "text-violet-300",
  },
  {
    count: 8,
    label: "2^3=8",
    color: "from-orange-400 to-red-600",
    border: "border-orange-400/50",
    bg: "bg-orange-500/20",
    text: "text-orange-300",
  },
  {
    count: 16,
    label: "2^4=16",
    color: "from-pink-400 to-fuchsia-600",
    border: "border-pink-400/50",
    bg: "bg-pink-500/20",
    text: "text-pink-300",
  },
  {
    count: 32,
    label: "2^5=32",
    color: "from-yellow-400 to-amber-600",
    border: "border-yellow-400/50",
    bg: "bg-yellow-500/20",
    text: "text-yellow-300",
  },
];

const Kuman = () => (
  <svg viewBox="0 0 72 48" className="h-12 w-16" role="img" aria-label="kuman">
    <defs>
      <radialGradient id="bacteria-body" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#d9f99d" />
        <stop offset="55%" stopColor="#65a30d" />
        <stop offset="100%" stopColor="#365314" />
      </radialGradient>
    </defs>
    <path
      d="M18 24c0-11 8-17 19-17 12 0 20 6 20 17S49 41 37 41c-11 0-19-6-19-17Z"
      fill="url(#bacteria-body)"
      stroke="#ecfccb"
      strokeWidth="2"
    />
    <path
      d="M57 18c5-5 9-7 13-6M58 27c5 2 8 6 11 10M27 10c-2-5-5-8-9-8M20 31c-5 3-8 7-10 12"
      fill="none"
      stroke="#a3e635"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="31" cy="21" r="2" fill="#ecfccb" opacity=".85" />
    <circle cx="43" cy="29" r="2.5" fill="#3f6212" opacity=".7" />
    <path
      d="M24 31c8 5 19 5 27-1"
      fill="none"
      stroke="#365314"
      strokeWidth="1.5"
      opacity=".65"
    />
  </svg>
);

const BacteriaAnimation = () => {
  const [step, setStep] = useState(0);
  const [splitting, setSplitting] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = bacteriaSteps[step];
  const next = bacteriaSteps[step + 1] ?? current;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const advance = () => {
    if (splitting) return;
    playPopSound();
    if (step === bacteriaSteps.length - 1) {
      setStep(0);
      return;
    }
    setSplitting(true);
    timer.current = setTimeout(() => {
      setStep((value) => value + 1);
      setSplitting(false);
    }, 2400);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-cyan-300/35 bg-slate-950/80 px-1 backdrop-blur-sm shadow-[0_12px_36px_rgba(34,211,238,0.12)]">
      <div className="px-5 pt-4 text-center">
        <p className="font-body text-xs font-semibold uppercase tracking-widest text-white/60">
          🎬 Animasi Interaktif
        </p>
        <h3 className="font-display text-base font-bold text-white">
          Pembelahan Kuman & Notasi Pangkat
        </h3>
      </div>
      <div className="mx-4 my-3 rounded-xl border border-white/15 bg-slate-950/70 px-4 py-3 text-center">
        <motion.div
          key={step}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <span className="font-display text-2xl font-bold text-white">
            <InlineMath math={current.label} />
          </span>
        </motion.div>
      </div>
      <div className="flex min-h-[150px] flex-wrap content-center items-center justify-center gap-3 px-4 py-2">
        {splitting
          ? Array.from({ length: current.count }, (_, index) => (
              <div
                key={index}
                className="relative h-12 w-16 drop-shadow-[0_3px_3px_rgba(0,0,0,.55)]"
              >
                <motion.div
                  className="absolute inset-0 origin-center"
                  initial={{ scaleX: 1, scaleY: 1 }}
                  animate={{
                    scaleX: [1, 1.18, 1.32, 1.32],
                    scaleY: [1, 0.92, 0.82, 0.82],
                  }}
                  transition={{
                    duration: 2.15,
                    times: [0, 0.35, 0.72, 1],
                    ease: "easeInOut",
                  }}
                >
                  <Kuman />
                </motion.div>
                <motion.div
                  className="absolute top-2 -right-1 origin-left"
                  initial={{ opacity: 0, scale: 0.15, x: -18 }}
                  animate={{
                    opacity: [0, 0, 1, 1],
                    scale: [0.15, 0.15, 0.72, 0.72],
                    x: [-18, -18, 5, 8],
                  }}
                  transition={{
                    duration: 2.15,
                    times: [0, 0.48, 0.82, 1],
                    ease: "easeOut",
                  }}
                >
                  <div className="scale-50">
                    <Kuman />
                  </div>
                </motion.div>
              </div>
            ))
          : Array.from({ length: current.count }, (_, index) => (
              <motion.button
                type="button"
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.025 }}
                onClick={advance}
                aria-label="Belah kuman"
                className="transition hover:scale-110 drop-shadow-[0_3px_3px_rgba(0,0,0,.55)]"
              >
                <Kuman />
              </motion.button>
            ))}
      </div>
      <div className="flex justify-center gap-1.5 pb-3">
        {bacteriaSteps.map((item, index) => (
          <div
            key={item.label}
            className={`h-1.5 rounded-full transition-all ${index === step ? `w-6 bg-gradient-to-r ${item.color}` : index < step ? "w-3 bg-white/40" : "w-3 bg-white/10"}`}
          />
        ))}
      </div>
      <div className="px-5 pb-5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={advance}
          disabled={splitting}
          className={`w-full rounded-xl bg-gradient-to-r ${current.color} py-3 font-body text-sm font-bold text-white shadow-lg transition hover:opacity-90 disabled:opacity-50`}
        >
          {splitting
            ? "⏳ Membelah…"
            : step === bacteriaSteps.length - 1
              ? "🔄 Ulangi dari awal"
              : `🦠 Tekan untuk membelah! (${current.count} → ${next.count})`}
        </motion.button>
        <p className="mt-2 text-center font-body text-xs text-white/40">
          {step === bacteriaSteps.length - 1 ? (
            <>
              Sudah <InlineMath math={"2^5=32"} /> kuman!
            </>
          ) : (
            "Klik kuman atau tombol untuk melihat pembelahan selanjutnya"
          )}
        </p>
      </div>
    </div>
  );
};

const laws = [
  {
    title: "Sifat 1 · Perkalian",
    formula: "a^m\\times a^n=a^{m+n}",
    tone: "emerald" as Tone,
    text: "Jika basis sama, pangkat dijumlahkan.",
    proof:
      "\\underbrace{a\\times\\cdots\\times a}_{m\\text{ faktor}}\\times\\underbrace{a\\times\\cdots\\times a}_{n\\text{ faktor}}=\\underbrace{a\\times\\cdots\\times a}_{m+n\\text{ faktor}}",
    example: "2^3\\times2^4=2^7=128",
  },
  {
    title: "Sifat 2 · Pembagian",
    formula: "\\frac{a^m}{a^n}=a^{m-n}",
    tone: "cyan" as Tone,
    text: "Jika basis sama, pangkat penyebut dikurangkan.",
    proof:
      "\\frac{\\underbrace{a\\times\\cdots\\times a}_{m\\text{ faktor}}}{\\underbrace{a\\times\\cdots\\times a}_{n\\text{ faktor}}}=\\underbrace{a\\times\\cdots\\times a}_{m-n\\text{ faktor}}",
    example: "\\frac{7^8}{7^5}=7^3=343",
  },
  {
    title: "Sifat 3 · Pangkat dari pangkat",
    formula: "(a^m)^n=a^{mn}",
    tone: "violet" as Tone,
    text: "Pangkat luar dikalikan dengan pangkat di dalam.",
    proof:
      "(a^m)^n=\\underbrace{a^m\\times\\cdots\\times a^m}_{n\\text{ faktor}}=\\underbrace{a\\times\\cdots\\times a}_{mn\\text{ faktor}}",
    example: "(3^4)^5=3^{20}",
  },
  {
    title: "Sifat 4 · Pangkat perkalian",
    formula: "(ab)^n=a^n b^n",
    tone: "orange" as Tone,
    text: "Pangkat dapat didistribusikan ke setiap faktor.",
    proof:
      "(ab)^n=\\underbrace{(ab)(ab)\\cdots(ab)}_{n\\text{ faktor}}=\\underbrace{a\\cdots a}_{n}\\underbrace{b\\cdots b}_{n}=a^nb^n",
    example: "(2\\cdot3)^4=2^4\\cdot3^4",
  },
  {
    title: "Sifat 5 · Pangkat pecahan",
    formula: "\\left(\\frac ab\\right)^n=\\frac{a^n}{b^n}",
    tone: "rose" as Tone,
    text: "Pangkat didistribusikan ke pembilang dan penyebut.",
    proof:
      "\\left(\\frac ab\\right)^n=\\underbrace{\\frac ab\\cdot\\cdots\\cdot\\frac ab}_{n\\text{ faktor}}=\\frac{\\underbrace{a\\cdot\\cdots\\cdot a}_{n}}{\\underbrace{b\\cdot\\cdots\\cdot b}_{n}}",
    example: "\\left(\\frac34\\right)^2=\\frac9{16}",
  },
  {
    title: "Sifat 6 · Pangkat nol",
    formula: "a^0=1\\quad(a\\ne0)",
    tone: "blue" as Tone,
    text: "Bilangan bukan nol berpangkat nol bernilai satu.",
    proof: "a^0=\\frac{a^n}{a^n}=1\\quad(a\\ne0)",
    example: "7^0+(-5)^0+100^0=3",
  },
  {
    title: "Sifat 7 · Pangkat negatif",
    formula: "a^{-n}=\\frac1{a^n}",
    tone: "amber" as Tone,
    text: "Pangkat negatif berarti kebalikan dari pangkat positif.",
    proof: "a^{-n}=a^{0-n}=\\frac{a^0}{a^n}=\\frac1{a^n}",
    example: "2^{-4}+5^{-1}=\\frac{21}{80}",
  },
  {
    title: "Sifat 8 · Pangkat pecahan",
    formula: "a^{\\frac mn}=\\sqrt[n]{a^m}",
    tone: "emerald" as Tone,
    text: "Penyebut menjadi indeks akar dan pembilang menjadi pangkat.",
    proof: "a^{m/n}=(\\sqrt[n]{a})^m=\\sqrt[n]{a^m}",
    example: "32^{3/5}=\\sqrt[5]{32^3}=8",
  },
];

const SmaEksponenLogaritmaPage = () => {
  return (
    <div className="animation-submaterial-route sma-exponent-logarithm-route relative min-h-screen overflow-x-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/eksponen-dan-logaritma" />

      <main className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-14 pt-10">
        <BookOpen className="mx-auto mb-3 h-10 w-10 text-primary" />
        <h1 className="mb-2 text-center font-display text-xl font-bold text-primary text-glow-cyan md:text-2xl">
          KONSEP DAN SIFAT-SIFAT EKSPONEN
        </h1>
        <p className="mb-1 text-center font-body text-xs text-white/50">
          Buku Animasi Matematika · SMA
        </p>
        <p className="mb-6 text-center font-body text-xs text-white/50">
          Eksponen dan Logaritma · Pengertian, Notasi, dan Operasi Bilangan
          Berpangkat
        </p>
        <div className="mb-6 rounded-lg border border-border bg-card/80 p-4">
          <div className="flex gap-3">
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-yellow-300" />
            <div>
              <p className="font-body text-sm font-semibold text-primary">
                Pernahkah kamu bertanya?
              </p>
              <p className="mt-1 font-body text-sm leading-relaxed text-white/75">
                Bagaimana menulis perkalian berulang dengan singkat? Dari
                pertanyaan sederhana ini, kita menemukan notasi pangkat dan
                sifat-sifatnya.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="rounded-xl border border-cyan-300/30 bg-slate-950/70 px-3 py-2 text-left font-body text-xs text-white shadow-[0_8px_24px_rgba(34,211,238,0.12)]">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-yellow-300" /> Materi visual ·
              animasi · contoh bertahap
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 animate-slide-up">
          <div className="space-y-2 rounded-2xl border border-cyan-300/25 bg-slate-950/70 px-5 py-4 text-center shadow-[0_10px_30px_rgba(34,211,238,0.10)]">
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-white/70">
              Sebelum mulai belajar…
            </p>
            <h2 className="font-display text-xl font-bold text-white">
              🦠 Yuk, amati kuman ini membelah diri!
            </h2>
            <p className="mx-auto max-w-xl font-body text-sm leading-relaxed text-white/75">
              Tekan tombol di bawah dan perhatikan pola matematika yang
              tersembunyi di dalam pembelahan sel.
            </p>
          </div>
          <BacteriaAnimation />

          <Accordion
            id="opening"
            title="Perkalian berulang? Ada cara lebih cepat!"
            eyebrow="Pembuka · motivasi belajar"
            icon={<Lightbulb className="h-5 w-5" />}
            tone="amber"
          >
            <InfoCard tone="amber">
              <p className="font-body text-sm leading-relaxed text-amber-50/85">
                Kuman berkembang dari{" "}
                <strong className="text-yellow-200">1, 2, 4, 8, 16, 32</strong>.
                Menulis perkalian 2 berulang kali sampai generasi ke-10 tentu
                panjang dan melelahkan. Notasi pangkat meringkasnya menjadi:
              </p>
              <Formula tone="amber">{"2^{10}=1.024"}</Formula>
              <p className="font-body text-sm leading-relaxed text-white/75">
                Notasi pangkat juga dipakai untuk menulis bilangan sangat besar
                dan sangat kecil.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-950/35 p-3">
                  <p className="mb-2 text-xs font-bold text-cyan-200">
                    📏 Bilangan sangat besar
                  </p>
                  <p className="text-sm text-white/70">
                    Kecepatan cahaya: <InlineMath math={"3\\times10^8"} /> m/s
                  </p>
                  <p className="text-sm text-white/70">
                    Perkiraan kekayaan: <InlineMath math={"2\\times10^{11}"} />{" "}
                    dolar
                  </p>
                </div>
                <div className="rounded-xl bg-slate-950/35 p-3">
                  <p className="mb-2 text-xs font-bold text-emerald-200">
                    🔬 Bilangan sangat kecil
                  </p>
                  <p className="text-sm text-white/70">
                    Ukuran bakteri: <InlineMath math={"2\\times10^{-6}"} /> m
                  </p>
                  <p className="text-sm text-white/70">
                    Ukuran virus: <InlineMath math={"1\\times10^{-7}"} /> m
                  </p>
                </div>
              </div>
            </InfoCard>
          </Accordion>

          <Accordion
            id="concept"
            title="Pengertian dan notasi pangkat"
            eyebrow="Bagian 1 · konsep dasar"
            icon={<Target className="h-5 w-5" />}
            tone="emerald"
          >
            <InfoCard tone="emerald">
              <p className="font-body text-sm leading-relaxed text-white/80">
                <strong className="text-emerald-200">
                  Bilangan berpangkat
                </strong>{" "}
                adalah cara singkat menuliskan perkalian berulang dari bilangan
                yang sama.
              </p>
              <Formula tone="emerald">
                {
                  "a^n=\\underbrace{a\\times a\\times a\\times\\cdots\\times a}_{n\\text{ faktor}}"
                }
              </Formula>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-950/35 p-3 text-center">
                  <p className="font-display text-3xl font-black text-cyan-200">
                    a
                  </p>
                  <p className="text-xs font-bold text-white">
                    Basis / bilangan pokok
                  </p>
                  <p className="text-xs text-white/55">
                    bilangan yang dikalikan
                  </p>
                </div>
                <div className="rounded-xl bg-slate-950/35 p-3 text-center">
                  <p className="font-display text-3xl font-black text-yellow-200">
                    n
                  </p>
                  <p className="text-xs font-bold text-white">
                    Eksponen / pangkat
                  </p>
                  <p className="text-xs text-white/55">banyak faktor</p>
                </div>
                <div className="rounded-xl bg-slate-950/35 p-3 text-center">
                  <p className="font-display text-3xl font-black text-violet-200">
                    <InlineMath math={"a^n"} />
                  </p>
                  <p className="text-xs font-bold text-white">
                    Nilai berpangkat
                  </p>
                  <p className="text-xs text-white/55">
                    hasil perkalian berulang
                  </p>
                </div>
              </div>
            </InfoCard>
            <InfoCard tone="cyan">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-cyan-200">
                🔍 Anatomi notasi pangkat
              </p>
              <div className="rounded-xl bg-slate-950/45 p-4 text-center">
                <span className="inline-flex items-baseline font-display text-6xl font-black text-white">
                  5
                  <sup className="-translate-y-3 text-3xl text-yellow-300">
                    3
                  </sup>
                </span>
                <p className="mt-2 font-body text-sm text-white/65">
                  <InlineMath math={"5^3=5\\times5\\times5=125"} /> · dibaca
                  “lima pangkat tiga”
                </p>
              </div>
              <p className="mt-3 font-body text-sm text-yellow-100">
                <strong>Tips:</strong> pangkat 2 disebut kuadrat dan pangkat 3
                disebut kubik.
              </p>
            </InfoCard>
          </Accordion>

          <Accordion
            id="examples"
            title="Contoh pengertian bilangan berpangkat"
            eyebrow="Bagian 2 · latihan bertahap"
            icon={<Calculator className="h-5 w-5" />}
            tone="blue"
          >
            <div className="grid gap-4 desktop:grid-cols-3 phone-land:grid-cols-2">
              <ExampleCard
                number={1}
                tone="emerald"
                question={
                  <>
                    Nyatakan <InlineMath math={"7\\times7\\times7\\times7"} />{" "}
                    dalam notasi pangkat.
                  </>
                }
              >
                <Formula tone="emerald">
                  {"7\\times7\\times7\\times7=7^4"}
                </Formula>
                <p>
                  Basis = 7 dan eksponen = 4. Nilainya{" "}
                  <InlineMath math="2.401" />.
                </p>
              </ExampleCard>
              <ExampleCard
                number={2}
                tone="blue"
                question={<>Kubus memiliki rusuk 6 cm. Tentukan volumenya.</>}
              >
                <Formula>{"V=s^3=6^3=216\\,\\mathrm{cm}^3"}</Formula>
                <p>Volume kubus adalah sisi dikalikan tiga kali.</p>
              </ExampleCard>
              <ExampleCard
                number={3}
                tone="violet"
                question={
                  <>
                    Bakteri membelah menjadi 2 setiap jam. Berapa setelah 8 jam?
                  </>
                }
              >
                <Formula>2^8=256</Formula>
                <p>Setelah 8 jam terdapat 256 bakteri.</p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion
            id="fraction"
            title="Pecahan berpangkat"
            eyebrow="Bagian 3 · basis pecahan"
            icon={<Target className="h-5 w-5" />}
            tone="violet"
          >
            <InfoCard tone="violet">
              <p className="font-body text-sm text-white/80">
                Pangkat pada pecahan diterapkan secara terpisah kepada pembilang
                dan penyebut.
              </p>
              <Formula tone="violet">
                {
                  "\\left(\\frac pq\\right)^n=\\frac pq\\times\\cdots\\times\\frac pq=\\frac{p^n}{q^n}"
                }
              </Formula>
              <p className="font-body text-sm text-yellow-100">
                <strong>Tips:</strong> pangkatkan pembilang dan penyebutnya
                secara terpisah.
              </p>
            </InfoCard>
            <div className="grid gap-4">
              <ExampleCard
                number={1}
                tone="violet"
                question={
                  <>
                    Hitung <InlineMath math={"\\left(\\frac35\\right)^3"} />.
                  </>
                }
              >
                <Formula>
                  {"\\left(\\frac35\\right)^3=\\frac{3^3}{5^3}=\\frac{27}{125}"}
                </Formula>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion
            id="negative"
            title="Bilangan negatif berpangkat"
            eyebrow="Bagian 4 · perhatikan tanda kurung"
            icon={<AlertTriangle className="h-5 w-5" />}
            tone="orange"
          >
            <InfoCard tone="orange">
              <p className="font-body text-sm text-white/80">
                Tanda kurung menentukan apakah tanda minus termasuk ke dalam
                basis.
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-300/25 bg-slate-950/40 p-3">
                  <p className="font-bold text-emerald-200">
                    Bilangan negatif berpangkat genap
                  </p>
                  <Formula tone="emerald">{"(-a)^{2k}=a^{2k}>0"}</Formula>
                  <div className="mt-2 rounded-lg border border-emerald-300/20 bg-slate-950/35 p-2 text-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-200">
                      Contoh
                    </p>
                    <InlineMath math={"(-3)^{98}=3^{98}"} />
                  </div>
                  <p className="text-xs text-white/65">
                    Faktor negatif berpasangan, sehingga hasilnya positif.
                  </p>
                </div>
                <div className="rounded-xl border border-rose-300/25 bg-slate-950/40 p-3">
                  <p className="font-bold text-rose-200">
                    Bilangan negatif berpangkat ganjil
                  </p>
                  <Formula tone="rose">{"(-a)^{2k+1}=-a^{2k+1}<0"}</Formula>
                  <div className="mt-2 rounded-lg border border-rose-300/20 bg-slate-950/35 p-2 text-center">
                    <p className="text-[10px] font-black uppercase tracking-widest text-rose-200">
                      Contoh
                    </p>
                    <InlineMath math={"(-3)^{99}=-3^{99}"} />
                  </div>
                  <p className="text-xs text-white/65">
                    Tersisa satu faktor negatif, sehingga hasilnya negatif.
                  </p>
                </div>
              </div>
              <div className="grid gap-3">
                <div className="rounded-xl border border-cyan-300/25 bg-slate-950/40 p-3">
                  <p className="font-bold text-cyan-200">
                    <InlineMath math={"(-a)^n"} /> · minus termasuk basis
                  </p>
                  <Formula tone="cyan">
                    {"(-a)^n=(-a)\\times\\cdots\\times(-a)"}
                  </Formula>
                  <p className="text-xs text-white/65">
                    Pangkat genap menghasilkan positif, pangkat ganjil
                    menghasilkan negatif.
                  </p>
                </div>
                <div className="rounded-xl border border-rose-300/25 bg-slate-950/40 p-3">
                  <p className="font-bold text-rose-200">
                    <InlineMath math={"-a^n"} /> · minus di luar basis
                  </p>
                  <Formula tone="rose">-a^n=-(a^n)</Formula>
                  <p className="text-xs text-white/65">
                    Hanya a yang dipangkatkan, kemudian diberi tanda minus.
                  </p>
                </div>
              </div>
              <Formula tone="orange">
                {"\\begin{aligned}(-3)^2&=9\\\\-3^2&=-9\\end{aligned}"}
              </Formula>
            </InfoCard>
            <div className="grid gap-4 md:grid-cols-2">
              <ExampleCard
                number={1}
                tone="emerald"
                question={
                  <>
                    Tentukan nilai <InlineMath math={"(-4)^2"} /> dan{" "}
                    <InlineMath math={"-4^2"} />.
                  </>
                }
              >
                <Formula>{"(-4)^2=16\\qquad-4^2=-16"}</Formula>
                <p>Hasil berbeda karena posisi tanda kurung berbeda.</p>
              </ExampleCard>
              <ExampleCard
                number={2}
                tone="orange"
                question={
                  <>
                    Tentukan <InlineMath math={"(-3)^4,(-3)^3,-3^4"} />.
                  </>
                }
              >
                <Formula>{"(-3)^4=81,\\quad(-3)^3=-27,\\quad-3^4=-81"}</Formula>
                <p>
                  Genap positif, ganjil negatif, dan minus di luar tetap
                  negatif.
                </p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion
            id="small-large"
            title="Contoh pangkat kecil dan besar"
            eyebrow="Bagian 5 · pangkat dengan nilai kecil dan besar"
            icon={<Calculator className="h-5 w-5" />}
            tone="cyan"
          >
            <div className="grid gap-4">
              <ExampleCard
                number={1}
                tone="cyan"
                question={
                  <>
                    Hitung pangkat kecil <InlineMath math={"2^{-5}"} />.
                  </>
                }
              >
                <Formula>{"2^{-5}=\\frac1{2^5}=\\frac1{32}"}</Formula>
                <p>Pangkat negatif menghasilkan pecahan yang bernilai kecil.</p>
              </ExampleCard>
              <ExampleCard
                number={2}
                tone="emerald"
                question={
                  <>
                    Tuliskan <InlineMath math={"1.000.000"} /> dalam bentuk
                    pangkat basis sepuluh.
                  </>
                }
              >
                <Formula>{"1.000.000=10^6"}</Formula>
                <p>Enam nol menunjukkan eksponen 6.</p>
              </ExampleCard>
              <ExampleCard
                number={3}
                tone="violet"
                question={
                  <>
                    Bandingkan <InlineMath math={"5^4"} /> dan{" "}
                    <InlineMath math={"2^{10}"} />.
                  </>
                }
              >
                <Formula>{"5^4=625\\quad\\text{dan}\\quad2^{10}=1024"}</Formula>
                <p>
                  Pangkat yang terlihat berbeda dapat dibandingkan setelah
                  dihitung.
                </p>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion
            id="laws"
            title="Sifat-sifat operasi bilangan berpangkat"
            eyebrow="Bagian 6 · delapan sifat utama"
            icon={<Sparkles className="h-5 w-5" />}
            tone="blue"
          >
            <InfoCard tone="blue">
              <p className="font-body text-sm leading-relaxed text-white/80">
                Kuasai logika setiap sifat, bukan hanya menghafal rumusnya. Jika
                lupa, rumus dapat diturunkan kembali dari definisi perkalian
                berulang.
              </p>
            </InfoCard>
            <div className="grid gap-4 md:grid-cols-2">
              {laws.map((law) => (
                <InfoCard key={law.title} tone={law.tone}>
                  <p className="font-display text-sm font-bold text-white">
                    {law.title}
                  </p>
                  <Formula tone={law.tone}>{law.formula}</Formula>
                  <p className="font-body text-sm leading-relaxed text-white/75">
                    {law.text}
                  </p>
                  <div className="mt-3 rounded-xl border border-white/15 bg-slate-950/55 p-3">
                    <p className="mb-2 text-[10px] font-black uppercase tracking-[0.16em] text-yellow-200">
                      Bukti dari perkalian berulang
                    </p>
                    <div className="overflow-x-auto text-center">
                      <InlineMath math={law.proof} />
                    </div>
                  </div>
                  <div className="mt-3 rounded-xl bg-slate-950/45 p-3 text-center">
                    <InlineMath math={law.example} />
                  </div>
                </InfoCard>
              ))}
            </div>
          </Accordion>

          <Accordion
            id="practice"
            title="Contoh soal gabungan"
            eyebrow="Bagian 7 · terapkan beberapa sifat"
            icon={<Calculator className="h-5 w-5" />}
            tone="amber"
          >
            <div className="grid gap-4">
              <ExampleCard
                number={1}
                tone="emerald"
                question={
                  <>
                    Sederhanakan{" "}
                    <InlineMath math={"\\frac{x^{20}\\times x^{15}}{x^{30}}"} />
                    .
                  </>
                }
              >
                <Formula>
                  {
                    "\\frac{x^{20}\\times x^{15}}{x^{30}}=\\frac{x^{20+15}}{x^{30}}=\\frac{x^{35}}{x^{30}}=x^{35-30}=x^5"
                  }
                </Formula>
              </ExampleCard>
              <ExampleCard
                number={2}
                tone="violet"
                question={
                  <>
                    Sederhanakan{" "}
                    <InlineMath math={"\\frac{a^8 b^5}{a^3 b^2}"} />.
                  </>
                }
              >
                <Formula>
                  {"\\frac{a^8 b^5}{a^3 b^2}=a^{8-3}b^{5-2}=a^5b^3"}
                </Formula>
              </ExampleCard>
              <ExampleCard
                number={3}
                tone="rose"
                question={
                  <>
                    Sederhanakan:
                    <InlineMath
                      math={
                        "\\left(\\frac{x^2y^{-3}}{z^4}\\right)^3\\cdot\\frac{z^5}{xy^{-2}}"
                      }
                    />
                    .
                  </>
                }
              >
                <Formula>
                  {
                    "\\left(\\frac{x^2y^{-3}}{z^4}\\right)^3\\cdot\\frac{z^5}{xy^{-2}}=\\frac{x^{2\\cdot3}y^{-3\\cdot3}}{z^{4\\cdot3}}\\cdot\\frac{z^5y^2}{x}=\\frac{x^6y^{-9}}{z^{12}}\\cdot\\frac{z^5y^2}{x^1}=x^{6-1}y^{-9+2}z^{5-12}=x^5y^{-7}z^{-7}=\\frac{x^5}{y^7z^7}"
                  }
                </Formula>
              </ExampleCard>
            </div>
          </Accordion>

          <Accordion
            id="summary"
            title="Rangkuman & Tips dan Trik"
            eyebrow="Bagian 8 · ringkasan inti · strategi mengingat cepat"
            icon={<BookOpen className="h-5 w-5" />}
            tone="rose"
          >
            <div className="rounded-2xl border border-rose-300/35 bg-gradient-to-r from-rose-950/70 via-fuchsia-950/50 to-cyan-950/50 p-5 text-center shadow-[0_12px_32px_rgba(244,114,182,0.12)]">
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-rose-200">
                Headline Rangkuman
              </p>
              <h3 className="mt-2 font-display text-xl font-black text-white md:text-2xl">
                Eksponen Mudah: Basis Tetap, Pangkat Diolah
              </h3>
              <p className="mx-auto mt-2 max-w-xl font-body text-sm leading-relaxed text-white/75">
                Gunakan definisi perkalian berulang sebagai pemeriksaan utama,
                lalu pilih sifat yang sesuai.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[700px] text-left font-body text-sm">
                <thead className="bg-slate-950/60 text-cyan-100">
                  <tr>
                    <th className="px-4 py-3">Materi</th>
                    <th className="px-4 py-3">Rumus inti</th>
                    <th className="px-4 py-3">Kunci</th>
                  </tr>
                </thead>
                <tbody className="text-white/75">
                  {[
                    [
                      "Definisi",
                      "a^n=\\underbrace{a\\cdots a}_n",
                      "Perkalian berulang",
                    ],
                    ["Pangkat nol", "a^0=1", "a\\ne0"],
                    ["Pangkat negatif", "a^{-n}=\\frac1{a^n}", "Kebalikan"],
                    [
                      "Pecahan",
                      "\\left(\\frac ab\\right)^n=\\frac{a^n}{b^n}",
                      "Distribusi",
                    ],
                    [
                      "Perkalian basis sama",
                      "a^m a^n=a^{m+n}",
                      "Jumlahkan pangkat",
                    ],
                    [
                      "Pembagian basis sama",
                      "\\frac{a^m}{a^n}=a^{m-n}",
                      "Kurangkan pangkat",
                    ],
                    [
                      "Pangkat dari pangkat",
                      "(a^m)^n=a^{mn}",
                      "Kalikan pangkat",
                    ],
                    [
                      "Pangkat pecahan",
                      "a^{m/n}=\\sqrt[n]{a^m}",
                      "Akar dan pangkat",
                    ],
                  ].map(([name, formula, key], index) => (
                    <tr
                      key={name}
                      className={`border-t border-white/5 ${index % 2 === 0 ? "bg-white/[0.025]" : ""}`}
                    >
                      <td className="px-4 py-3 font-semibold text-white">
                        {name}
                      </td>
                      <td className="px-4 py-3 text-cyan-100">
                        <InlineMath math={formula} />
                      </td>
                      <td className="px-4 py-3">{key}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <InfoCard tone="rose">
              <div className="flex gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-200" />
                <p className="font-body text-sm leading-relaxed text-rose-50/85">
                  <strong>Jebakan umum:</strong> jangan menggabungkan basis yang
                  berbeda pada perkalian, dan selalu periksa tanda kurung pada
                  bilangan negatif.
                </p>
              </div>
            </InfoCard>
            <div className="grid gap-3 md:grid-cols-2">
              <InfoCard tone="amber">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-200">
                  Tips cepat
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-white/85">
                  Samakan basis sebelum menjumlahkan atau mengurangkan pangkat.
                  Jika lupa rumus, kembali ke perkalian berulang.
                </p>
              </InfoCard>
              <InfoCard tone="cyan">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200">
                  Trik soal gabungan
                </p>
                <p className="mt-2 font-body text-sm leading-relaxed text-white/85">
                  Selesaikan tanda kurung dan pangkat luar terlebih dahulu, lalu
                  kerjakan pembagian/pengurangan pangkat pada variabel yang
                  sama.
                </p>
              </InfoCard>
            </div>
          </Accordion>
        </div>
      </main>
    </div>
  );
};

export default SmaEksponenLogaritmaPage;
