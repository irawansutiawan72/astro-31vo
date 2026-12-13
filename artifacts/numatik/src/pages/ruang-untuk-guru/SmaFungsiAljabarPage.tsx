import { useState, type ReactNode } from "react";
import { Activity, ArrowRight, BookOpen, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

type Tone = "cyan" | "amber" | "emerald" | "violet" | "rose";

const toneCard: Record<Tone, string> = {
  cyan: "border-cyan-300/25 bg-cyan-300/[.07]",
  amber: "border-amber-300/25 bg-amber-300/[.07]",
  emerald: "border-emerald-300/25 bg-emerald-300/[.07]",
  violet: "border-violet-300/25 bg-violet-300/[.07]",
  rose: "border-rose-300/25 bg-rose-300/[.07]",
};

const Formula = ({ math, label }: { math: string; label?: string }) => (
  <div className="overflow-x-auto rounded-2xl border border-cyan-200/15 bg-[#071326]/90 px-4 py-3 text-center text-cyan-50">
    {label && <p className="mb-2 text-left font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100/55">{label}</p>}
    <BlockMath math={math} />
  </div>
);

const Tip = ({ children }: { children: ReactNode }) => (
  <blockquote className="rounded-2xl border-l-4 border-amber-300 bg-amber-200/[.07] px-4 py-3 font-body text-sm leading-relaxed text-amber-50/90">
    <span className="mb-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200">
      <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" /> Catatan penting
    </span>
    {children}
  </blockquote>
);

const SectionHeading = ({ number, title, summary }: { number: string; title: string; summary: string }) => (
  <div className="mb-6 flex gap-4">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/10 font-display font-black text-cyan-100">{number}</span>
    <div>
      <p className="mb-1 font-body text-[10px] font-black uppercase tracking-[.22em] text-cyan-200/70">Ringkasan intisari</p>
      <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-3xl font-body text-sm leading-relaxed text-slate-300">{summary}</p>
    </div>
  </div>
);

const Example = ({ level, tone, question, steps, answer }: {
  level: string;
  tone: Tone;
  question: ReactNode;
  steps: ReactNode[];
  answer: ReactNode;
}) => (
  <article className={`overflow-hidden rounded-3xl border ${toneCard[tone]}`}>
    <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
      <h3 className="font-display text-lg font-extrabold text-white">Contoh {level}</h3>
      <span className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[.16em] text-slate-200">{level}</span>
    </header>
    <div className="grid gap-3 p-3 sm:p-4">
      <div className="rounded-2xl border border-amber-200/20 bg-amber-300/[.08] p-4">
        <p className="mb-2 font-body text-[10px] font-black uppercase tracking-[.18em] text-amber-200">Soal</p>
        <div className="font-body text-sm leading-relaxed text-amber-50/95">{question}</div>
      </div>
      <div className="rounded-2xl border border-cyan-200/15 bg-[#071326]/75 p-4">
        <p className="mb-3 font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">Pembahasan langkah demi langkah</p>
        <ol className="space-y-3">
          {steps.map((step, index) => (
            <li key={index} className="grid grid-cols-[1.5rem_1fr] gap-2 text-sm leading-relaxed text-slate-200">
              <span className="grid h-6 w-6 place-items-center rounded-lg bg-cyan-200/10 font-display text-xs font-black text-cyan-100">{index + 1}</span>
              <div>{step}</div>
            </li>
          ))}
        </ol>
        <p className="mt-3 border-t border-cyan-100/10 pt-3 font-body text-sm font-bold leading-relaxed text-white">{answer}</p>
      </div>
    </div>
  </article>
);

type AlgebraKind = "linear" | "quadratic" | "rational" | "radical";

const FunctionLab = () => {
  const [kind, setKind] = useState<AlgebraKind>("linear");
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);

  const points: string[] = [];
  for (let x = -6; x <= 6; x += 0.12) {
    let y: number;
    if (kind === "linear") y = a * x + b;
    else if (kind === "quadratic") y = a * (x - b) * (x - b) - 3;
    else if (kind === "rational") y = (a * x + b) / (x - 1);
    else y = a * Math.sqrt(Math.max(0, x - b)) - 2;
    if (Number.isFinite(y) && y >= -6 && y <= 6) {
      points.push(`${210 + x * 28},${180 - y * 28}`);
    }
  }

  const labels: Record<AlgebraKind, { title: string; formula: string; domain: string; description: string }> = {
    linear: {
      title: "Linear",
      formula: `y=${a}x${b >= 0 ? `+${b}` : b}`,
      domain: "Semua bilangan real",
      description: "Grafiknya berupa garis lurus. Nilai a mengatur kemiringan, sedangkan b menggeser titik potong sumbu-y.",
    },
    quadratic: {
      title: "Kuadrat",
      formula: `y=${a}(x-${b})^2-3`,
      domain: "Semua bilangan real",
      description: "Grafiknya berupa parabola. Nilai a menentukan bukaan dan b menggeser sumbu simetri.",
    },
    rational: {
      title: "Rasional",
      formula: `y=\\frac{${a}x${b >= 0 ? `+${b}` : b}}{x-1}`,
      domain: "x ≠ 1",
      description: "Mengandung pembilang dan penyebut aljabar. Penyebut nol harus dikeluarkan dari daerah asal.",
    },
    radical: {
      title: "Bentuk akar",
      formula: `y=${a}\\sqrt{x-${b}}-2`,
      domain: `x ≥ ${b}`,
      description: "Ekspresi di dalam akar tidak boleh negatif. Grafik dimulai pada titik asal cabang.",
    },
  };
  const active = labels[kind];
  const reset = () => { setKind("linear"); setA(1); setB(0); };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-violet-200/20 bg-[linear-gradient(145deg,rgba(47,28,69,.82),rgba(8,19,38,.98))]" aria-labelledby="algebra-lab-title">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-body text-[10px] font-black uppercase tracking-[.18em] text-violet-100/70">Lab keluarga fungsi aljabar</p>
          <h3 id="algebra-lab-title" className="font-display text-lg font-extrabold text-white">Pilih mesin, lalu lihat bentuk grafiknya!</h3>
        </div>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.05] px-3 py-2 font-body text-xs font-bold text-slate-100 hover:bg-white/[.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Mulai ulang
        </button>
      </header>
      <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[1.2fr_.8fr]">
        <svg viewBox="0 0 420 360" role="img" aria-label={`Grafik fungsi aljabar jenis ${active.title}`} className="w-full rounded-2xl border border-white/10 bg-[#071326]">
          <defs>
            <pattern id="algebra-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#94a3b8" strokeOpacity=".13" /></pattern>
          </defs>
          <rect width="420" height="360" fill="url(#algebra-grid)" />
          <line x1="0" y1="180" x2="420" y2="180" stroke="#cbd5e1" strokeOpacity=".55" />
          <line x1="210" y1="12" x2="210" y2="348" stroke="#cbd5e1" strokeOpacity=".45" />
          {kind === "rational" && <line x1="238" y1="12" x2="238" y2="348" stroke="#fb7185" strokeWidth="3" strokeDasharray="7 5" />}
          {points.length > 1 && <polyline points={points.join(" ")} fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />}
          {kind === "rational" && <text x="246" y="28" fill="#fda4af" fontSize="11" fontWeight="700">x = 1</text>}
          <text x="398" y="173" fill="#cbd5e1" fontSize="10">x</text>
          <text x="218" y="20" fill="#cbd5e1" fontSize="10">y</text>
          <circle cx="210" cy="180" r="4" fill="#fff" />
        </svg>
        <aside className="space-y-3 rounded-2xl border border-white/10 bg-black/10 p-4" aria-label="Pengaturan fungsi aljabar">
          <div className="grid grid-cols-2 gap-2">
            {([
              ["linear", "Linear"],
              ["quadratic", "Kuadrat"],
              ["rational", "Rasional"],
              ["radical", "Bentuk akar"],
            ] as const).map(([value, label]) => (
              <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)} className={`min-h-11 rounded-xl border px-2 py-2 font-body text-xs font-bold ${kind === value ? "border-violet-200/60 bg-violet-300/20 text-white" : "border-white/10 bg-white/[.03] text-slate-300 hover:bg-white/[.08]"}`}>
                {label}
              </button>
            ))}
          </div>
          <label className="block rounded-xl border border-white/10 bg-white/[.035] p-3">
            <span className="flex justify-between font-body text-xs text-slate-200"><span>Parameter <InlineMath math="a" /></span><strong className="text-cyan-100">{a}</strong></span>
            <input type="range" min="-3" max="3" step="1" value={a} onChange={(event) => setA(Number(event.target.value))} aria-label="Parameter a" className="mt-3 h-2 w-full accent-cyan-300" />
          </label>
          <label className="block rounded-xl border border-white/10 bg-white/[.035] p-3">
            <span className="flex justify-between font-body text-xs text-slate-200"><span>Pergeseran <InlineMath math="b" /></span><strong className="text-amber-100">{b}</strong></span>
            <input type="range" min="-3" max="3" step="1" value={b} onChange={(event) => setB(Number(event.target.value))} aria-label="Pergeseran b" className="mt-3 h-2 w-full accent-amber-300" />
          </label>
          <Formula math={active.formula} />
          <div className="rounded-xl border border-violet-100/15 bg-violet-200/[.06] p-3">
            <p className="font-body text-xs font-bold text-violet-100">Daerah asal</p>
            <p className="mt-1 font-body text-xs text-slate-200">{active.domain}</p>
            <p className="mt-2 font-body text-xs leading-relaxed text-slate-300">{active.description}</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

const SmaFungsiAljabarPage = () => (
  <div className="relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
    <Starfield />
    <style>{`
      @keyframes algebra-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      .algebra-enter { animation: algebra-enter .55s cubic-bezier(.2,.7,.2,1) both; }
      @media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; transition-duration: .01ms !important; } }
    `}</style>
    <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/fungsi-dan-pemodelannya" />
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-8 sm:px-7 sm:pt-12 lg:px-10">
      <header className="algebra-enter relative mb-10 overflow-hidden rounded-[2rem] border border-cyan-100/15 bg-[linear-gradient(125deg,rgba(12,72,84,.95),rgba(17,24,48,.97)_58%,rgba(74,38,88,.94))] px-5 py-7 shadow-2xl shadow-black/25 sm:px-9 sm:py-10">
        <div className="relative">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-100/20 bg-cyan-200/[.08] px-3 py-1.5 font-body text-[10px] font-black uppercase tracking-[.18em] text-cyan-100">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" /> Buku Animasi Matematika SMA
          </span>
          <h1 className="max-w-3xl font-display text-3xl font-black tracking-tight text-white sm:text-5xl">Fungsi Aljabar</h1>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-slate-200 sm:text-base">
            Jadikan bentuk aljabar sebagai kendaraan! Kita akan mengenali jenis fungsi, membaca daerah asal dan hasil, menggabungkan fungsi, membaliknya, serta memakainya untuk memodelkan situasi sederhana.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["jenis fungsi", "grafik & domain", "operasi fungsi", "komposisi & invers"].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[.05] px-3 py-1 font-body text-[11px] font-bold text-slate-100">{item}</span>
            ))}
          </div>
        </div>
        <Sparkles className="absolute bottom-7 right-9 h-8 w-8 animate-pulse text-amber-200" aria-hidden="true" />
      </header>

      <div className="algebra-enter space-y-12" style={{ animationDelay: ".08s" }}>
        <FunctionLab />

        <section>
          <SectionHeading number="01" title="Mengenali keluarga fungsi aljabar" summary="Fungsi aljabar dibentuk melalui operasi jumlah, selisih, kali, bagi, dan akar pada peubah. Bentuknya menentukan syarat, lintasan, serta karakter grafik." />
          <div className="grid gap-3 md:grid-cols-2">
            <Formula math={`f(x)=a_nx^n+a_{n-1}x^{n-1}+\\cdots+a_0`} label="Polinomial" />
            <Formula math={`f(x)=\\frac{p(x)}{q(x)},\\quad q(x)\\ne0`} label="Rasional" />
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Klasifikasikan <InlineMath math="f(x)=3x^2-5x+2" /> dan tentukan daerah asalnya.</>}
              steps={[<>Ekspresi <InlineMath math="3x^2-5x+2" /> hanya memuat pangkat bulat tak negatif pada <InlineMath math="x" />.</>, <>Tidak ada penyebut atau akar dengan syarat khusus.</>, <>Setiap bilangan real dapat dimasukkan ke fungsi tersebut.</>]}
              answer={<>Fungsi ini termasuk polinomial kuadrat dengan daerah asal <InlineMath math="D_f=\mathbb R" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Tentukan daerah asal <InlineMath math="g(x)=\\frac{x+2}{x^2-9}" />.</>}
              steps={[<>Fungsi rasional terdefinisi jika penyebut tidak nol.</>, <>Selesaikan <InlineMath math="x^2-9=0" /> menjadi <InlineMath math="(x-3)(x+3)=0" />.</>, <>Diperoleh <InlineMath math="x=3" /> atau <InlineMath math="x=-3" /> harus dikeluarkan.</>]}
              answer={<>Daerah asalnya <InlineMath math="D_g=\mathbb R-\{-3,3\}" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Tentukan daerah asal <InlineMath math="h(x)=\\sqrt{x-2}+\\frac{1}{x-5}" />.</>}
              steps={[<>Syarat akar: <InlineMath math="x-2\ge0" />, sehingga <InlineMath math="x\ge2" />.</>, <>Syarat pecahan: <InlineMath math="x-5\ne0" />, sehingga <InlineMath math="x\ne5" />.</>, <>Gabungkan kedua syarat itu.</>]}
              answer={<>Daerah asalnya <InlineMath math="[2,5)\cup(5,\infty)" />.</>} />
          </div>
        </section>

        <section>
          <SectionHeading number="02" title="Grafik dan karakter fungsi" summary="Titik potong, titik puncak, asimtot, daerah asal, dan nilai ekstrem membantu membaca suatu grafik tanpa menebak. Setiap bentuk aljabar memiliki petunjuk visual khas." />
          <div className="grid gap-3 md:grid-cols-3">
            <Formula math={`y=ax+b`} label="Garis lurus" />
            <Formula math={`y=a(x-h)^2+k`} label="Parabola" />
            <Formula math={`y={p(x)\over q(x)}`} label="Fungsi rasional" />
          </div>
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Tentukan titik potong grafik <InlineMath math="f(x)=2x-6" /> terhadap sumbu-sumbu koordinat.</>}
              steps={[<>Potong sumbu-x terjadi saat <InlineMath math="f(x)=0" />: <InlineMath math="2x-6=0" /> sehingga <InlineMath math="x=3" />.</>, <>Potong sumbu-y terjadi saat <InlineMath math="x=0" />: <InlineMath math="f(0)=-6" />.</>, <>Tulis kedua titiknya sebagai pasangan koordinat.</>]}
              answer={<>Titik potongnya <InlineMath math="(3,0)" /> dan <InlineMath math="(0,-6)" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Tentukan sumbu simetri dan titik puncak <InlineMath math="f(x)=x^2-4x+1" />.</>}
              steps={[<>Tulis ulang dengan melengkapkan kuadrat: <InlineMath math="x^2-4x+1=(x-2)^2-3" />.</>, <>Bentuks <InlineMath math="a(x-h)^2+k" /> menunjukkan <InlineMath math="h=2" /> dan <InlineMath math="k=-3" />.</>, <>Karena <InlineMath math="a=1>0" />, titik puncaknya merupakan titik minimum.</>]}
              answer={<>Sumbu simetri <InlineMath math="x=2" /> dan titik minimum <InlineMath math="(2,-3)" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Tentukan asimtot tegak dan nilai nol <InlineMath math="r(x)=\\frac{x^2-4}{x-2}" />.</>}
              steps={[<>Faktorkan pembilang: <InlineMath math="x^2-4=(x-2)(x+2)" />.</>, <>Untuk <InlineMath math="x\ne2" />, pecahan dapat disederhanakan menjadi <InlineMath math="x+2" />.</>, <>Penyebut nol pada <InlineMath math="x=2" />, tetapi faktor membatalkan lubang; bukan asimtot.</>]}
              answer={<>Grafiknya berupa garis <InlineMath math="y=x+2" /> dengan lubang di <InlineMath math="(2,4)" />. Tidak ada asimtot tegak.</>} />
          </div>
          <div className="mt-4"><Tip>Lubang terjadi saat pembilang dan penyebut memiliki faktor nol yang sama. Asimtot tegak terjadi saat penyebut nol namun pembilang tidak ikut nol pada titik yang sama.</Tip></div>
        </section>

        <section>
          <SectionHeading number="03" title="Operasi dan komposisi fungsi" summary="Dua fungsi dapat dijumlahkan, dikurangkan, dikalikan, dibagikan, atau dirangkai. Pada komposisi, hasil fungsi pertama menjadi masukan fungsi berikutnya." />
          <Formula math={`(f+g)(x)=f(x)+g(x),\\quad (f\\circ g)(x)=f(g(x))`} label="Aturan operasi" />
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Diketahui <InlineMath math="f(x)=2x+1" /> dan <InlineMath math="g(x)=x-3" />. Tentukan <InlineMath math="(f+g)(x)" />.</>}
              steps={[<>Masukkan kedua rumus: <InlineMath math="(f+g)(x)=(2x+1)+(x-3)" />.</>, <>Gabungkan suku sejenis: <InlineMath math="2x+x=3x" /> dan <InlineMath math="1-3=-2" />.</>, <>Syaratnya adalah irisan daerah asal kedua fungsi.</>]}
              answer={<>Hasilnya <InlineMath math="(f+g)(x)=3x-2" /> dengan daerah asal <InlineMath math="\mathbb R" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Jika <InlineMath math="f(x)=x^2" /> dan <InlineMath math="g(x)=2x-1" />, tentukan <InlineMath math="(f\circ g)(x)" /> dan <InlineMath math="(g\circ f)(x)" />.</>}
              steps={[<>Untuk <InlineMath math="f\circ g" />, gantikan <InlineMath math="x" /> pada <InlineMath math="f" /> dengan <InlineMath math="g(x)=2x-1" />.</>, <>Diperoleh <InlineMath math="(2x-1)^2=4x^2-4x+1" />.</>, <>Untuk <InlineMath math="g\circ f" />, gantikan <InlineMath math="x" /> pada <InlineMath math="g" /> dengan <InlineMath math="x^2" />, menjadi <InlineMath math="2x^2-1" />.</>]}
              answer={<>Hasilnya berbeda: <InlineMath math="f\circ g=4x^2-4x+1" /> dan <InlineMath math="g\circ f=2x^2-1" />. Ini membuktikan komposisi umumnya tidak komutatif.</>} />
            <Example tone="rose" level="Sulit" question={<>Diketahui <InlineMath math="f(x)=\\sqrt{x-1}" /> dan <InlineMath math="g(x)=\\frac2{x+3}" />. Tentukan rumus serta daerah asal <InlineMath math="f\circ g" />.</>}
              steps={[<>Susun <InlineMath math="(f\circ g)(x)=\\sqrt{\\frac2{x+3}-1}" />.</>, <>Sederhanakan bentuk dalam akar menjadi <InlineMath math="\sqrt{\\frac{2-(x+3)}{x+3}}=\sqrt{\\frac{-x-1}{x+3}}" />.</>, <>Syarat akar dan penyebut bertemu pada <InlineMath math="\\frac{-x-1}{x+3}\ge0" /> dan <InlineMath math="x\ne-3" />.</>]}
              answer={<>Daerah asalnya <InlineMath math="-3<x\le-1" />. Bentuknya dapat ditulis <InlineMath math="\\sqrt{\\frac{-x-1}{x+3}}" />.</>} />
          </div>
        </section>

        <section>
          <SectionHeading number="04" title="Fungsi invers dan pemodelan" summary="Invers membalik proses fungsi sehingga hasil kembali menjadi masukan asal. Invers ada jika fungsi bersifat satu-satu pada daerah asalnya." />
          <Formula math={`f(x)=y\\Longleftrightarrow f^{-1}(y)=x,\\qquad D_{f^{-1}}=R_f`} label="Hubungan fungsi dan invers" />
          <div className="mt-5 grid gap-4 xl:grid-cols-3">
            <Example tone="cyan" level="Mudah" question={<>Tentukan invers <InlineMath math="f(x)=2x+6" />.</>}
              steps={[<>Misalkan <InlineMath math="y=2x+6" />.</>, <>Kurangkan 6: <InlineMath math="y-6=2x" />.</>, <>Bagikan dengan 2 dan ganti variabel: <InlineMath math="f^{-1}(x)=\\frac{x-6}{2}" />.</>]}
              answer={<>Inversnya adalah <InlineMath math="f^{-1}(x)=\\frac{x-6}{2}" />.</>} />
            <Example tone="amber" level="Sedang" question={<>Suatu fungsi <InlineMath math="g(x)=\\frac{3x-2}{x+1}" />, <InlineMath math="x\ne-1" />. Tentukan inversnya.</>}
              steps={[<>Misalkan <InlineMath math="y=\\frac{3x-2}{x+1}" /> dan kalikan silang.</>, <>Diperoleh <InlineMath math="yx+y=3x-2" />, lalu kelompokkan <InlineMath math="3x-yx=y+2" />.</>, <>Faktorkan <InlineMath math="x(3-y)=y+2" /> sehingga <InlineMath math="x=\\frac{y+2}{3-y}" />.</>]}
              answer={<>Inversnya <InlineMath math="g^{-1}(x)=\\frac{x+2}{3-x}" />, dengan <InlineMath math="x\ne3" />.</>} />
            <Example tone="rose" level="Sulit" question={<>Biaya pembuatan <InlineMath math="x" /> unit barang adalah <InlineMath math="C(x)=500x+20000" /> rupiah. Tentukan banyak unit jika biaya tersedia <InlineMath math="90000" /> rupiah.</>}
              steps={[<>Selesaikan <InlineMath math="500x+20000=90000" />.</>, <>Kurangkan 20.000: <InlineMath math="500x=70000" />.</>, <>Bagikan dengan 500: <InlineMath math="x=140" />. Invers juga dapat ditulis <InlineMath math="C^{-1}(y)=\\frac{y-20000}{500}" />.</>]}
              answer={<>Banyak unit yang dapat dibuat adalah 140 unit.</>} />
          </div>
          <div className="mt-4"><Tip>Untuk memeriksa invers, substitusikan <InlineMath math="f(f^{-1}(x))=x" /> dan <InlineMath math="f^{-1}(f(x))=x" /> pada domain yang sesuai.</Tip></div>
        </section>

        <section className="rounded-3xl border border-emerald-100/15 bg-[linear-gradient(120deg,rgba(6,78,59,.22),rgba(10,20,37,.9))] p-5 sm:p-7">
          <h2 className="font-display text-2xl font-extrabold text-emerald-100">Checklist sebelum meninggalkan arena</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">1. Cek operasi terlarang</p><p className="mt-1 text-sm text-slate-300">Penyebut nol dan radikan negatif harus disaring.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">2. Baca grafik</p><p className="mt-1 text-sm text-slate-300">Titik potong, puncak, lubang, dan asimtot memberi petunjuk.</p></div>
            <div className="rounded-2xl border border-emerald-100/10 bg-black/10 p-4"><p className="font-body text-sm font-bold text-white">3. Periksa balikannya</p><p className="mt-1 text-sm text-slate-300">Komposisi fungsi harus tepat sesuai urutan.</p></div>
          </div>
          <p className="mt-5 flex items-center gap-2 font-body text-sm font-semibold text-emerald-50"><Sparkles className="h-4 w-4 text-amber-200" aria-hidden="true" /> Hebat! Kamu sudah mengenali mesin fungsi aljabar dan cara memainkannya.</p>
        </section>
      </div>
    </main>
  </div>
);

export default SmaFungsiAljabarPage;
