import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { Trophy, ChevronDown, ChevronUp } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

// Helper function to render text with LaTeX
const renderWithLatex = (text: string) => {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, index) => {
    if (part.startsWith('$') && part.endsWith('$')) {
      const latex = part.slice(1, -1);
      return <InlineMath key={index} math={latex} />;
    }
    return <span key={index}>{part}</span>;
  });
};

const materiSection = {
  title: "MATERI - BILANGAN BERPANGKAT",
  sections: [
    { heading: "A. Definisi Bilangan Berpangkat" },
    { heading: "B. Sifat-Sifat Bilangan Berpangkat (Eksponen)" },
    { heading: "C. Persamaan Eksponen" },
    { heading: "D. Bentuk Perpangkatan Jumlah dan Selisih" },
  ]
};

// ─── Rich Materi Components ─────────────────────────────────────────────────

const MateriA = () => {
  const parts = [
    { sym: "aⁿ", label: "Bilangan Berpangkat", cls: "text-cyan-300 bg-cyan-400/15 border-cyan-400/40" },
    { sym: "a",  label: "Basis (Bilangan Pokok)", cls: "text-yellow-300 bg-yellow-400/15 border-yellow-400/40" },
    { sym: "n",  label: "Eksponen (Pangkat)", cls: "text-pink-300 bg-pink-400/15 border-pink-400/40" },
  ];
  const examples = [
    { expr: "2^3",  expansion: "2 \\times 2 \\times 2", result: "8",   cls: "text-blue-300 border-blue-400/30 bg-blue-400/10" },
    { expr: "3^4",  expansion: "3 \\times 3 \\times 3 \\times 3", result: "81",  cls: "text-green-300 border-green-400/30 bg-green-400/10" },
    { expr: "5^2",  expansion: "5 \\times 5", result: "25",  cls: "text-purple-300 border-purple-400/30 bg-purple-400/10" },
    { expr: "(-2)^3", expansion: "(-2) \\times (-2) \\times (-2)", result: "-8", cls: "text-orange-300 border-orange-400/30 bg-orange-400/10" },
  ];
  return (
    <div className="mt-2 space-y-4">
      <div className="text-center p-4 rounded-xl bg-card/50 border border-white/10">
        <p className="text-xs text-white/50 mb-3">Definisi umum bilangan berpangkat:</p>
        <BlockMath math="a^n = \underbrace{a \times a \times \cdots \times a}_{n \text{ kali}}" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {parts.map((p, i) => {
          const [tc, bg, bc] = p.cls.split(' ');
          return (
            <div key={i} className={`rounded-xl border p-3 text-center ${bg} ${bc}`}>
              <div className={`text-xl font-bold font-mono mb-1 ${tc}`}>{p.sym}</div>
              <div className={`text-xs font-semibold leading-tight ${tc}`}>{p.label}</div>
            </div>
          );
        })}
      </div>
      <div className="text-xs font-bold text-white/60 mb-1 mt-2">Contoh:</div>
      <div className="space-y-2">
        {examples.map((e, i) => {
          const [tc, bc, bgc] = e.cls.split(' ');
          return (
            <div key={i} className={`flex items-center gap-2 rounded-xl border px-4 py-3 ${bc} ${bgc}`}>
              <span className={`text-sm font-bold font-mono w-14 ${tc}`}><InlineMath math={e.expr} /></span>
              <span className="text-white/40 text-xs">=</span>
              <span className="text-xs text-white/65 flex-1"><InlineMath math={e.expansion} /></span>
              <span className={`text-sm font-bold ml-auto ${tc}`}>= {e.result}</span>
            </div>
          );
        })}
      </div>
      <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-xs text-amber-200/80">
        <span className="font-bold text-amber-300">Catatan: </span>
        <InlineMath math="(-a)^n = -a^n" /> jika <span className="font-semibold text-white">n ganjil</span>; &nbsp;
        <InlineMath math="(-a)^n = a^n" /> jika <span className="font-semibold text-white">n genap</span>
      </div>
    </div>
  );
};

const MateriB = () => {
  const sifat = [
    { no: 1, label: "Perkalian Basis Sama",    formula: "a^m \\times a^n = a^{m+n}",      cls: "text-blue-300 border-blue-400/35 bg-blue-400/10",   ex: "2^3 \\times 2^4 = 2^7 = 128" },
    { no: 2, label: "Pembagian Basis Sama",    formula: "a^m : a^n = a^{m-n}",            cls: "text-green-300 border-green-400/35 bg-green-400/10",  ex: "3^5 : 3^2 = 3^3 = 27" },
    { no: 3, label: "Pangkat dari Pangkat",    formula: "(a^m)^n = a^{m \\times n}",       cls: "text-cyan-300 border-cyan-400/35 bg-cyan-400/10",    ex: "(2^3)^4 = 2^{12}" },
    { no: 4, label: "Pangkat Perkalian",       formula: "(a \\times b)^n = a^n \\times b^n", cls: "text-purple-300 border-purple-400/35 bg-purple-400/10", ex: "(2 \\times 3)^4 = 2^4 \\times 3^4" },
    { no: 5, label: "Pangkat Pembagian",       formula: "\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}", cls: "text-pink-300 border-pink-400/35 bg-pink-400/10", ex: "\\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}" },
    { no: 6, label: "Pangkat Nol",             formula: "a^0 = 1 \\quad (a \\neq 0)",      cls: "text-yellow-300 border-yellow-400/35 bg-yellow-400/10", ex: "5^0 = 1,\\; (-3)^0 = 1" },
    { no: 7, label: "Pangkat Negatif",         formula: "a^{-n} = \\frac{1}{a^n}",         cls: "text-orange-300 border-orange-400/35 bg-orange-400/10", ex: "2^{-3} = \\frac{1}{8}" },
    { no: 8, label: "Pangkat Pecahan (Akar)",  formula: "\\sqrt[n]{a} = a^{\\frac{1}{n}}", cls: "text-teal-300 border-teal-400/35 bg-teal-400/10",    ex: "\\sqrt[3]{8} = 8^{\\frac{1}{3}} = 2" },
    { no: 9, label: "Akar dari Pangkat",       formula: "\\sqrt[n]{a^m} = a^{\\frac{m}{n}}", cls: "text-indigo-300 border-indigo-400/35 bg-indigo-400/10", ex: "\\sqrt[4]{81} = 81^{\\frac{1}{4}} = 3" },
  ];
  return (
    <div className="mt-2 space-y-2">
      {sifat.map((s) => {
        const [tc, bc, bgc] = s.cls.split(' ');
        return (
          <div key={s.no} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${tc} border ${bc}`}>{s.no}</span>
              <span className={`text-xs font-semibold ${tc}`}>{s.label}</span>
            </div>
            <div className="bg-card/50 rounded-lg px-3 py-2 mb-2 text-sm">
              <InlineMath math={s.formula} />
            </div>
            <div className={`text-xs text-white/50`}>Contoh: <InlineMath math={s.ex} /></div>
          </div>
        );
      })}
    </div>
  );
};

const MateriC = () => {
  const cases = [
    {
      title: "Basis sama, pangkat berbeda",
      cond: "a^{f(x)} = a^p",
      conc: "f(x) = p",
      cls: "text-cyan-300 border-cyan-400/35 bg-cyan-400/10",
      ex: { lhs: "2^{x+1} = 2^5", step: "x + 1 = 5", ans: "x = 4" },
    },
    {
      title: "Kedua ruas dipangkatkan sama",
      cond: "a^{f(x)} = b^{f(x)}",
      conc: "a = b \\text{ atau } f(x) = 0",
      cls: "text-yellow-300 border-yellow-400/35 bg-yellow-400/10",
      ex: { lhs: "3^{x-2} = 5^{x-2}", step: "x - 2 = 0", ans: "x = 2" },
    },
    {
      title: "Pangkat nol",
      cond: "f(x)^{g(x)} = 1",
      conc: "g(x) = 0 \\text{ atau } f(x) = \\pm 1",
      cls: "text-green-300 border-green-400/35 bg-green-400/10",
      ex: { lhs: "(x-2)^{x^2-4} = 1", step: "x^2-4=0 \\Rightarrow x=\\pm 2", ans: "x=-2" },
    },
  ];
  return (
    <div className="mt-2 space-y-3">
      <div className="text-center p-3 rounded-xl bg-card/50 border border-white/10">
        <p className="text-xs text-white/50 mb-2">Prinsip utama:</p>
        <span className="text-sm"><InlineMath math="a^{f(x)} = a^p \implies f(x) = p" /></span>
        <p className="text-xs text-white/40 mt-1">(berlaku untuk <InlineMath math="a > 0, a \neq 1" />)</p>
      </div>
      {cases.map((c, i) => {
        const [tc, bc, bgc] = c.cls.split(' ');
        return (
          <div key={i} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className={`text-xs font-bold mb-2 ${tc}`}>{c.title}</div>
            <div className="flex items-center gap-2 text-sm mb-2">
              <span className="text-white/60 text-xs">Jika</span>
              <span className="bg-card/50 rounded px-2 py-0.5"><InlineMath math={c.cond} /></span>
              <span className="text-white/60 text-xs">maka</span>
              <span className={`font-semibold ${tc}`}><InlineMath math={c.conc} /></span>
            </div>
            <div className="bg-card/40 rounded-lg px-3 py-2 text-xs text-white/65 space-y-0.5">
              <div>Contoh: <InlineMath math={c.ex.lhs} /></div>
              <div className="text-white/45">→ <InlineMath math={c.ex.step} /></div>
              <div className={`font-bold ${tc}`}>→ <InlineMath math={c.ex.ans} /></div>
            </div>
          </div>
        );
      })}
      <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-xs text-amber-200/80">
        Untuk persamaan pangkat <InlineMath math="f(x)^{g(x)}=1" />, cek syarat basis dan eksponen: <InlineMath math="g(x)=0" /> hanya sah jika <InlineMath math="f(x)\neq0" />, dan <InlineMath math="f(x)=-1" /> hanya sah untuk eksponen genap. Kasus <InlineMath math="0^0" /> tidak dianggap solusi.
      </div>
    </div>
  );
};

const MateriD = () => {
  const formulas = [
    {
      label: "(a + b)²",
      formula: "(a+b)^2 = a^2 + 2ab + b^2",
      cls: "text-blue-300 border-blue-400/35 bg-blue-400/10",
      ex: { sub: "a=3, b=2", lhs: "(3+2)^2 = 25", rhs: "9 + 12 + 4 = 25" },
    },
    {
      label: "(a − b)²",
      formula: "(a-b)^2 = a^2 - 2ab + b^2",
      cls: "text-pink-300 border-pink-400/35 bg-pink-400/10",
      ex: { sub: "a=5, b=3", lhs: "(5-3)^2 = 4", rhs: "25 - 30 + 9 = 4" },
    },
    {
      label: "(a + b)³",
      formula: "(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3",
      cls: "text-green-300 border-green-400/35 bg-green-400/10",
      alt: "(a+b)^3 = a^3 + b^3 + 3ab(a+b)",
      ex: { sub: "a=2, b=1", lhs: "(2+1)^3 = 27", rhs: "8 + 12 + 6 + 1 = 27" },
    },
    {
      label: "(a − b)³",
      formula: "(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3",
      cls: "text-orange-300 border-orange-400/35 bg-orange-400/10",
      alt: "(a-b)^3 = a^3 - b^3 - 3ab(a-b)",
      ex: { sub: "a=3, b=1", lhs: "(3-1)^3 = 8", rhs: "27 - 27 + 9 - 1 = 8" },
    },
  ];
  return (
    <div className="mt-2 space-y-3">
      {formulas.map((f, i) => {
        const [tc, bc, bgc] = f.cls.split(' ');
        return (
          <div key={i} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className={`text-xs font-bold mb-2 ${tc}`}>{f.label}</div>
            <div className="bg-card/50 rounded-lg px-3 py-2 mb-1 text-sm">
              <InlineMath math={f.formula} />
            </div>
            {f.alt && (
              <div className="bg-card/30 rounded-lg px-3 py-1 mb-2 text-xs text-white/55">
                atau: <InlineMath math={f.alt} />
              </div>
            )}
            <div className="text-xs text-white/45 mt-1">
              Cek ({f.ex.sub}): <InlineMath math={f.ex.lhs} /> &nbsp;→&nbsp; <InlineMath math={f.ex.rhs} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MATERI_COMPONENTS = [<MateriA />, <MateriB />, <MateriC />, <MateriD />];

interface LatihanSoal {
  no: number;
  soal: string;
  options: string[];
  jawaban: string;
  pembahasan: {
    konsep: string;
    langkah: string[];
    rumus?: string;
  };
}

const latihanDasar: LatihanSoal[] = [
  {
    no: 1,
    soal: "Nilai dari $(-4)^3 + (-4)^2 + (-4)^1 + (-4)^0$ adalah ...",
    options: ["A. 75", "B. 66", "C. -51", "D. -52"],
    jawaban: "C. -51",
    pembahasan: {
      konsep: "Hitung setiap suku bilangan berpangkat negatif secara bergantian tanda.",
      langkah: [
        "$(-4)^3 = -64$",
        "$(-4)^2 = +16$",
        "$(-4)^1 = -4$",
        "$(-4)^0 = 1$",
        "Jumlahkan: $-64 + 16 + (-4) + 1 = -64 + 16 - 4 + 1 = -51$"
      ],
      rumus: "$(-a)^n = a^n$ jika $n$ genap; $(-a)^n = -a^n$ jika $n$ ganjil"
    }
  },
  {
    no: 2,
    soal: "Hasil dari $(-1)^1 + (-1)^2 + (-1)^3 + ... + (-1)^{100}$ adalah...",
    options: ["A. 0", "B. -100", "C. 100", "D. 1"],
    jawaban: "A. 0",
    pembahasan: {
      konsep: "Deret bilangan berpangkat dengan basis -1: berpasangan saling menghapus.",
      langkah: [
        "$(-1)^1 = -1$, $(-1)^2 = +1$ → pasangan: $-1 + 1 = 0$",
        "$(-1)^3 = -1$, $(-1)^4 = +1$ → pasangan: $-1 + 1 = 0$",
        "Pola ini berlanjut: setiap dua suku berpasangan menghasilkan 0",
        "Ada 100 suku = 50 pasangan, setiap pasangan = 0",
        "Total = $50 \\times 0 = 0$"
      ],
      rumus: "$(-1)^{2k-1} + (-1)^{2k} = -1 + 1 = 0$"
    }
  },
  {
    no: 3,
    soal: "Hasil dari $3^{-3} + 2^{-2}$ adalah......",
    options: ["A. 31", "B. $\\frac{23}{108}$", "C. $-\\frac{31}{108}$", "D. $\\frac{31}{108}$"],
    jawaban: "D. $\\frac{31}{108}$",
    pembahasan: {
      konsep: "Pangkat negatif berarti kebalikan (resiprokal) dari pangkat positif.",
      langkah: [
        "$3^{-3} = \\frac{1}{3^3} = \\frac{1}{27}$",
        "$2^{-2} = \\frac{1}{2^2} = \\frac{1}{4}$",
        "Samakan penyebut: KPK dari 27 dan 4 adalah 108",
        "$\\frac{1}{27} + \\frac{1}{4} = \\frac{4}{108} + \\frac{27}{108} = \\frac{31}{108}$"
      ],
      rumus: "$a^{-n} = \\frac{1}{a^n}$"
    }
  },
  {
    no: 4,
    soal: "Hasil dari $(-2)^3 + (-2)^2 + (-2)^1 + (-2)^0 + (-2)^{-1} + (-2)^{-2}$ adalah ...",
    options: ["A. -9", "B. 1", "C. $-5\\frac{1}{4}$", "D. $-4\\frac{1}{4}$"],
    jawaban: "C. $-5\\frac{1}{4}$",
    pembahasan: {
      konsep: "Hitung setiap suku sesuai tanda pangkat dan jumlahkan.",
      langkah: [
        "$(-2)^3=-8$",
        "$(-2)^2=4$",
        "$(-2)^1=-2$",
        "$(-2)^0=1$",
        "$(-2)^{-1}=-\\frac12$",
        "$(-2)^{-2}=\\frac14$",
        "Jumlah: $-8+4-2+1-\\frac12+\\frac14=-\\frac{21}{4}=-5\\frac14$"
      ],
      rumus: "$a^{-n} = \\frac{1}{a^n}$; $(-a)^n = -a^n$ (n ganjil), $a^n$ (n genap)"
    }
  },
  {
    no: 5,
    soal: "Hasil dari ekspresi $5\\times(-3)^2+(-2)^3:4$ adalah ...",
    options: ["A. 45", "B. 43", "C. $\\frac{43}{4}$", "D. $\\frac{37}{4}$"],
    jawaban: "B. 43",
    pembahasan: {
      konsep: "Kerjakan pangkat terlebih dahulu, lalu perkalian dan pembagian sebelum penjumlahan.",
      langkah: [
        "$(-3)^2=9$, sehingga $5\\times(-3)^2=5\\times9=45$",
        "$(-2)^3:4=-8:4=-2$",
        "Hasil: $45+(-2)=43$"
      ],
      rumus: "Pangkat didahulukan; perkalian dan pembagian dikerjakan sebelum penjumlahan"
    }
  },
  {
    no: 6,
    soal: "$\\frac{(x^3)^3\\cdot x^5}{x^{-4}}=...$",
    options: ["A. $x^{10}$", "B. $x^{11}$", "C. $x^{15}$", "D. $x^{18}$"],
    jawaban: "D. $x^{18}$",
    pembahasan: {
      konsep: "Kalikan eksponen pada pangkat bertingkat dan kurangkan eksponen saat membagi basis yang sama.",
      langkah: [
        "$(x^3)^3=x^{3\\cdot3}=x^9$",
        "Pembilang: $x^9\\cdot x^5=x^{9+5}=x^{14}$",
        "Bagi dengan $x^{-4}$: $x^{14}:x^{-4}=x^{14-(-4)}=x^{18}$"
      ],
      rumus: "$a^m \\cdot a^n = a^{m+n}$; $(a^m)^n = a^{mn}$"
    }
  },
  {
    no: 7,
    soal: "$\\frac{(0,6)^0-(0,1)^{-1}}{\\left(\\frac{2}{2^3}\\right)^{-1}\\left(\\frac{3}{2}\\right)^3+\\left(-\\frac{1}{3}\\right)^{-1}}=...$",
    options: ["A. $-\\frac{3}{2}$", "B. $-\\frac{1}{2}$", "C. $\\frac{2}{3}$", "D. $-\\frac{6}{7}$"],
    jawaban: "D. $-\\frac{6}{7}$",
    pembahasan: {
      konsep: "Sederhanakan menggunakan sifat pangkat negatif dan pangkat nol.",
      langkah: [
        "$(0,6)^0=1$ dan $(0,1)^{-1}=10$, sehingga pembilang $=1-10=-9$",
        "$\\left(\\frac{2}{2^3}\\right)^{-1}=\\left(\\frac14\\right)^{-1}=4$",
        "$\\left(\\frac32\\right)^3=\\frac{27}{8}$ dan $\\left(-\\frac13\\right)^{-1}=-3$",
        "Penyebut: $4\\cdot\\frac{27}{8}-3=\\frac{21}{2}$",
        "Hasil: $-9:\\frac{21}{2}=-9\\cdot\\frac{2}{21}=-\\frac67$"
      ],
      rumus: "$\\left(\\frac{a}{b}\\right)^{-1} = \\frac{b}{a}$; $a^0 = 1$"
    }
  },
  {
    no: 8,
    soal: "Hasil dari $81^{\\frac{3}{4}}$ adalah ...",
    options: ["A. 16", "B. 8", "C. 27", "D. 81"],
    jawaban: "C. 27",
    pembahasan: {
      konsep: "Pangkat pecahan: $a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m$.",
      langkah: [
        "Tulis ulang: $81^{\\frac{3}{4}} = \\left(81^{\\frac{1}{4}}\\right)^3$",
        "Hitung akar keempat: $81^{\\frac{1}{4}} = \\sqrt[4]{81} = 3$ (karena $3^4 = 81$)",
        "Pangkatkan: $3^3 = 27$"
      ],
      rumus: "$a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m = \\sqrt[n]{a^m}$"
    }
  },
  {
    no: 9,
    soal: "Hasil dari $\\left(243^{\\frac{1}{3}}\\right)^{\\frac{3}{5}}$ adalah ...",
    options: ["A. 9", "B. 3", "C. 2", "D. 1"],
    jawaban: "B. 3",
    pembahasan: {
      konsep: "Gunakan sifat pangkat bertingkat dan tulis 243 sebagai pangkat 3.",
      langkah: [
        "$243=3^5$",
        "$\\left(243^{\\frac13}\\right)^{\\frac35}=243^{\\frac13\\cdot\\frac35}=243^{\\frac15}$",
        "$243^{\\frac15}=(3^5)^{\\frac15}=3$"
      ],
      rumus: "$(a^m)^n=a^{mn}$"
    }
  },
  {
    no: 10,
    soal: "Hasil dari $\\left(64^{\\frac{3}{2}}\\right)^{-\\frac{1}{3}}$ adalah ...",
    options: ["A. 8", "B. $\\frac{1}{8}$", "C. $-\\frac{1}{8}$", "D. -8"],
    jawaban: "B. $\\frac{1}{8}$",
    pembahasan: {
      konsep: "Kalikan eksponen bertingkat, lalu sederhanakan.",
      langkah: [
        "$(64^{\\frac{3}{2}})^{-\\frac{1}{3}} = 64^{\\frac{3}{2} \\times (-\\frac{1}{3})} = 64^{-\\frac{1}{2}}$",
        "$64^{-\\frac{1}{2}} = \\frac{1}{64^{\\frac{1}{2}}} = \\frac{1}{\\sqrt{64}} = \\frac{1}{8}$"
      ],
      rumus: "$(a^m)^n = a^{mn}$; $a^{-n} = \\frac{1}{a^n}$"
    }
  },
  {
    no: 11,
    soal: "Nilai dari $\\left(32^{-\\frac{1}{3}}\\right)^{\\frac{3}{5}}\\times\\left(9^{\\frac{1}{3}}\\right)^{-\\frac{3}{2}}$ adalah ...",
    options: ["A. -6", "B. $\\frac{3}{4}$", "C. $-\\frac{3}{4}$", "D. $\\frac{1}{6}$"],
    jawaban: "D. $\\frac{1}{6}$",
    pembahasan: {
      konsep: "Sederhanakan setiap faktor menggunakan sifat pangkat negatif dan pecahan.",
      langkah: [
        "$\\left(32^{-\\frac13}\\right)^{\\frac35}=32^{-\\frac15}=(2^5)^{-\\frac15}=\\frac12$",
        "$\\left(9^{\\frac13}\\right)^{-\\frac32}=9^{-\\frac12}=\\frac13$",
        "Kalikan: $\\frac12\\cdot\\frac13=\\frac16$"
      ],
      rumus: "$\\left(\\frac{1}{a}\\right)^{-n} = a^n$; $(a^m)^n = a^{mn}$"
    }
  },
  {
    no: 12,
    soal: "Bentuk sederhana dari $\\left(\\frac{27a^2b^3}{3ab^{-2}}\\right)^{-2}$ adalah ...",
    options: ["A. $9a^2b$", "B. $81a^2b^2$", "C. $\\frac{b^{10}}{81a^2}$", "D. $\\frac{1}{81a^2b^{10}}$"],
    jawaban: "D. $\\frac{1}{81a^2b^{10}}$",
    pembahasan: {
      konsep: "Sederhanakan pecahan di dalam kurung, lalu gunakan pangkat negatif.",
      langkah: [
        "$\\frac{27a^2b^3}{3ab^{-2}}=9ab^{3-(-2)}=9ab^5$",
        "$(9ab^5)^{-2}=9^{-2}a^{-2}b^{-10}$",
        "Hasil: $\\frac{1}{81a^2b^{10}}$"
      ],
      rumus: "$\\frac{a^m}{a^n} = a^{m-n}$; $a^{-n} = \\frac{1}{a^n}$"
    }
  },
  {
    no: 13,
    soal: "Bentuk sederhana dari $\\left(\\frac{3a^{\\frac52}b^{\\frac76}c^{-\\frac34}}{5a^{-\\frac72}b^{-\\frac56}c^{\\frac14}}\\right)^2$ adalah ....",
    options: ["A. $\\frac{9a^6b^2}{25c}$", "B. $\\frac{9a^{12}b^4}{25c^2}$", "C. $\\frac{9a^{12}c^2}{25b^4}$", "D. $\\frac{3a^6b^2}{5c}$"],
    jawaban: "B. $\\frac{9a^{12}b^{4}}{25c^2}$",
    pembahasan: {
      konsep: "Kurangkan eksponen pada pembagian basis sama, lalu kuadratkan seluruh hasil.",
      langkah: [
        "Di dalam pecahan: $a^{\\frac52-(-\\frac72)}=a^6$, $b^{\\frac76-(-\\frac56)}=b^2$, dan $c^{-\\frac34-\\frac14}=c^{-1}$",
        "Maka isi kurung adalah $\\frac{3a^6b^2}{5c}$",
        "Kuadratkan: $\\left(\\frac{3a^6b^2}{5c}\\right)^2=\\frac{9a^{12}b^4}{25c^2}$"
      ],
      rumus: "$\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$; $\\frac{a^m}{a^n} = a^{m-n}$"
    }
  },
  {
    no: 14,
    soal: "$\\left[\\frac{36(x\\cdot2y)^2}{3x\\cdot y^2}\\right]^{-3}\\div\\left[\\frac{12x\\cdot(3y)^2}{9x^2\\cdot y}\\right]^{-2}=...$",
    options: ["A. $\\frac{y^2}{2^8\\cdot3x^5}$", "B. $\\frac{2^3\\cdot3^8x^5}{y^2}$", "C. $\\frac{2^8\\cdot3^3y^5}{x^2}$", "D. $\\frac{2^3\\cdot3^8y^5}{x^2}$"],
    jawaban: "A. $\\frac{y^2}{2^8\\cdot3x^5}$",
    pembahasan: {
      konsep: "Sederhanakan setiap pecahan, terapkan pangkat negatif, lalu bagi.",
      langkah: [
        "$\\frac{36(x\\cdot2y)^2}{3x\\cdot y^2}=48x=2^4\\cdot3x$, sehingga pangkat $-3$ menghasilkan $\\frac{1}{2^{12}\\cdot3^3x^3}$",
        "$\\frac{12x\\cdot(3y)^2}{9x^2\\cdot y}=\\frac{12y}{x}=\\frac{2^2\\cdot3y}{x}$, sehingga pangkat $-2$ menghasilkan $\\frac{x^2}{2^4\\cdot3^2y^2}$",
        "Bagi kedua hasil: $\\frac{1}{2^{12}\\cdot3^3x^3}\\div\\frac{x^2}{2^4\\cdot3^2y^2}=\\frac{y^2}{2^8\\cdot3x^5}$"
      ],
      rumus: "$(ab)^n = a^n b^n$; $\\frac{a^m}{a^n} = a^{m-n}$"
    }
  },
  {
    no: 15,
    soal: "Manakah bilangan berpangkat berikut yang paling besar?",
    options: ["A. $2^{5555}$", "B. $3^{4444}$", "C. $4^{3333}$", "D. $5^{2222}$"],
    jawaban: "B. $3^{4444}$",
    pembahasan: {
      konsep: "Ubah semua bilangan ke eksponen yang sama dengan mengambil pangkat ke-1111.",
      langkah: [
        "Samakan pangkat ke $\\frac{1}{1111}$:",
        "$2^{5555} = (2^5)^{1111} = 32^{1111}$",
        "$3^{4444} = (3^4)^{1111} = 81^{1111}$",
        "$4^{3333} = (4^3)^{1111} = 64^{1111}$",
        "$5^{2222} = (5^2)^{1111} = 25^{1111}$",
        "Bandingkan basis: $81 > 64 > 32 > 25$",
        "Jadi $3^{4444}$ adalah yang terbesar"
      ],
      rumus: "Untuk membandingkan, ubah ke pangkat yang sama"
    }
  },
  {
    no: 16,
    soal: "$\\frac{5^{4022} - 5^{4018}}{5^{4020} - 5^{4016}} = ...$",
    options: ["A. 3", "B. $\\frac{25}{4}$", "C. $\\frac{25}{2}$", "D. 25"],
    jawaban: "D. 25",
    pembahasan: {
      konsep: "Faktorkan pangkat terkecil dari pembilang dan penyebut.",
      langkah: [
        "Faktorkan pembilang: $5^{4022} - 5^{4018} = 5^{4018}(5^4 - 1) = 5^{4018}(625 - 1) = 5^{4018} \\cdot 624$",
        "Faktorkan penyebut: $5^{4020} - 5^{4016} = 5^{4016}(5^4 - 1) = 5^{4016} \\cdot 624$",
        "Bagi: $\\frac{5^{4018} \\cdot 624}{5^{4016} \\cdot 624} = 5^{4018-4016} = 5^2 = 25$"
      ],
      rumus: "$a^m - a^n = a^n(a^{m-n} - 1)$ jika $m > n$"
    }
  },
  {
    no: 17,
    soal: "Hasil dari $\\frac{3^{50}+3^{48}}{3^{49}+3^{47}}$ adalah ...",
    options: ["A. 3", "B. 9", "C. 27", "D. 81"],
    jawaban: "A. 3",
    pembahasan: {
      konsep: "Faktorkan pangkat terkecil dari pembilang dan penyebut.",
      langkah: [
        "$3^{50}+3^{48}=3^{48}(3^2+1)=10\\cdot3^{48}$",
        "$3^{49}+3^{47}=3^{47}(3^2+1)=10\\cdot3^{47}$",
        "Bagi: $\\frac{10\\cdot3^{48}}{10\\cdot3^{47}}=3$"
      ],
      rumus: "$\\frac{a^m + a^n}{a^p + a^q} = \\frac{a^n(a^{m-n}+1)}{a^q(a^{p-q}+1)}$"
    }
  },
  {
    no: 18,
    soal: "Jika $a$ dan $b$ bilangan bulat positif yang memenuhi $a^b=20^{20}-2^{19}$, maka nilai $a+b$ adalah ...",
    options: ["A. 3", "B. 7", "C. 19", "D. 104857599999999999999475713"],
    jawaban: "D. 104857599999999999999475713",
    pembahasan: {
      konsep: "Gunakan pangkat faktor 2 untuk membatasi nilai eksponen $b$.",
      langkah: [
        "$20^{20}-2^{19}=2^{19}(199999999999999999999)$, dan faktor dalam kurung ganjil",
        "Jadi pangkat 2 terbesar yang membagi ruas kanan adalah 19. Jika $b>1$, maka $b$ harus membagi 19, sehingga $b=19$",
        "Namun $11^{19}<199999999999999999999<12^{19}$, jadi faktor ganjil tersebut bukan pangkat ke-19. Maka $b=1$",
        "$a=20^{20}-2^{19}=104857599999999999999475712$",
        "$a+b=104857599999999999999475713$"
      ],
      rumus: "Untuk $b>1$, eksponen setiap faktor prima pada $a^b$ harus kelipatan $b$"
    }
  },
  {
    no: 19,
    soal: "Diketahui $3+3^2+3^3+\\cdots+3^n=120$. Nilai $3n$ adalah ...",
    options: ["A. 3", "B. 6", "C. 12", "D. 15"],
    jawaban: "C. 12",
    pembahasan: {
      konsep: "Gunakan jumlah deret geometri dengan rasio 3.",
      langkah: [
        "$3+3^2+\\cdots+3^n=\\frac{3^{n+1}-3}{2}=120$",
        "$3^{n+1}-3=240$, sehingga $3^{n+1}=243=3^5$",
        "$n+1=5$, jadi $n=4$ dan $3n=12$"
      ],
      rumus: "$a+a^2+\\cdots+a^n=\\frac{a^{n+1}-a}{a-1}$"
    }
  },
  {
    no: 20,
    soal: "Jika $2^3 + 3(2^3) + 4(2^3) = 2^n$, maka nilai $n$ adalah ...",
    options: ["A. 6", "B. 8", "C. 9", "D. 12"],
    jawaban: "A. 6",
    pembahasan: {
      konsep: "Faktorkan $2^3$ dari semua suku, kemudian ubah koefisien hasilnya menjadi bentuk pangkat 2.",
      langkah: [
        "$2^3 + 3(2^3) + 4(2^3) = (1+3+4)(2^3)$",
        "$(1+3+4)(2^3) = 8 \\times 2^3$",
        "$8 = 2^3$, sehingga $2^3 \\times 2^3 = 2^{3+3} = 2^6$",
        "Jadi, $n = 6$"
      ],
      rumus: "$a^m \\times a^n = a^{m+n}$"
    }
  },
  {
    no: 21,
    soal: "Nilai $2^4 + 7(2^4) = ...$",
    options: ["A. $2^7$", "B. $2^9$", "C. $2^{12}$", "D. $4^7$"],
    jawaban: "A. $2^7$",
    pembahasan: {
      konsep: "Jumlahkan koefisien yang mengalikan $2^4$, lalu ubah hasilnya menjadi pangkat 2.",
      langkah: [
        "$2^4 + 7(2^4) = (1+7)(2^4)$",
        "$(1+7)(2^4) = 8 \\times 2^4$",
        "$8 = 2^3$, sehingga $2^3 \\times 2^4 = 2^{3+4} = 2^7$"
      ],
      rumus: "$a^m \\times a^n = a^{m+n}$"
    }
  },
  {
    no: 22,
    soal: "Jika $(x+y)^2=324$ dan $(x-y)^2=16$, maka nilai $xy$ adalah ...",
    options: ["A. 33", "B. 55", "C. 77", "D. 99"],
    jawaban: "C. 77",
    pembahasan: {
      konsep: "Kurangkan kedua kuadrat untuk memperoleh hasil kali $xy$.",
      langkah: [
        "$(x+y)^2-(x-y)^2=4xy$",
        "$4xy=324-16=308$",
        "$xy=\\frac{308}{4}=77$"
      ],
      rumus: "$(x+y)^2-(x-y)^2=4xy$"
    }
  },
  {
    no: 23,
    soal: "Jika $n+\\frac1n=3$, maka nilai $n^2+\\frac1{n^2}$ adalah ...",
    options: ["A. 11", "B. 9", "C. 7", "D. 5"],
    jawaban: "C. 7",
    pembahasan: {
      konsep: "Kuadratkan persamaan dan kurangi 2.",
      langkah: [
        "$\\left(n+\\frac1n\\right)^2=n^2+2+\\frac1{n^2}=9$",
        "$n^2+\\frac1{n^2}=9-2=7$"
      ],
      rumus: "$(a+b)^2=a^2+2ab+b^2$"
    }
  },
  {
    no: 24,
    soal: "Jika $\\frac{6^x}{3^x+3^x+3^x}=\\frac53$, maka nilai $2^x$ adalah ...",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    jawaban: "B. 5",
    pembahasan: {
      konsep: "Gabungkan tiga suku sejenis di penyebut dan sederhanakan basis.",
      langkah: [
        "$3^x+3^x+3^x=3\\cdot3^x$",
        "$\\frac{6^x}{3\\cdot3^x}=\\frac{2^x}{3}=\\frac53$",
        "$2^x=5$"
      ],
      rumus: "$\\frac{6^x}{3^x}=2^x$"
    }
  },
  {
    no: 25,
    soal: "Jika $\\frac{9^n\\cdot3^5\\cdot27^3}{3\\cdot81^4}=27$, maka nilai $n=...$",
    options: ["A. 0", "B. 2", "C. 3", "D. 4"],
    jawaban: "C. 3",
    pembahasan: {
      konsep: "Ubah semua bilangan menjadi pangkat dengan basis 3.",
      langkah: [
        "$9^n=3^{2n}$, $27^3=3^9$, dan $81^4=3^{16}$",
        "Ruas kiri menjadi $3^{2n+5+9-1-16}=3^{2n-3}$",
        "$27=3^3$, sehingga $2n-3=3$",
        "$n=3$"
      ],
      rumus: "$a^m\\cdot a^n=a^{m+n}$; $a^m:a^n=a^{m-n}$"
    }
  },
  {
    no: 26,
    soal: "Nilai $x$ yang memenuhi persamaan $3^{2x+3}=\\sqrt[3]{27^{x+5}}$ adalah ...",
    options: ["A. -2", "B. 0", "C. 1", "D. 2"],
    jawaban: "D. 2",
    pembahasan: {
      konsep: "Ubah kedua ruas menjadi basis 3, kemudian samakan eksponen.",
      langkah: [
        "$\\sqrt[3]{27^{x+5}}=27^{\\frac{x+5}{3}}=3^{x+5}$",
        "$3^{2x+3}=3^{x+5}$, sehingga $2x+3=x+5$",
        "$x=2$"
      ],
      rumus: "$a^m=a^n\\Rightarrow m=n$ untuk $a>0$ dan $a\\neq1$"
    }
  },
  {
    no: 27,
    soal: "Nilai $x$ yang memenuhi $\\frac{2^x}{4^{x+2}}=16\\cdot4^x$ adalah ...",
    options: ["A. $-\\frac83$", "B. -2", "C. $-\\frac43$", "D. $-\\frac23$"],
    jawaban: "A. $-\\frac83$",
    pembahasan: {
      konsep: "Ubah semua bilangan menjadi pangkat dengan basis 2.",
      langkah: [
        "$4^{x+2}=2^{2x+4}$ dan $16\\cdot4^x=2^4\\cdot2^{2x}=2^{2x+4}$",
        "Persamaan menjadi $2^{x-(2x+4)}=2^{2x+4}$",
        "$-x-4=2x+4$, sehingga $x=-\\frac83$"
      ],
      rumus: "$\\frac{2^a}{2^b}=2^{a-b}$"
    }
  },
  {
    no: 28,
    soal: "Jika $3^{x+1}+3^{x-1}=90$, maka nilai $x+\\frac1x$ adalah ...",
    options: ["A. $\\frac43$", "B. $\\frac{10}{3}$", "C. $\\frac{28}{3}$", "D. $\\frac{82}{3}$"],
    jawaban: "B. $\\frac{10}{3}$",
    pembahasan: {
      konsep: "Faktorkan pangkat terkecil dari penjumlahan.",
      langkah: [
        "$3^{x+1}+3^{x-1}=3^{x-1}(3^2+1)=10\\cdot3^{x-1}=90$",
        "$3^{x-1}=9=3^2$, sehingga $x=3$",
        "$x+\\frac1x=3+\\frac13=\\frac{10}{3}$"
      ],
      rumus: "$a^{m+k}+a^m=a^m(a^k+1)$"
    }
  },
  {
    no: 29,
    soal: "Jika $2^{22}-2^{21}=8^x$, maka nilai $x=...$",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    jawaban: "C. 7",
    pembahasan: {
      konsep: "Faktorkan pangkat 2 dari ruas kiri lalu samakan basis.",
      langkah: [
        "$2^{22}-2^{21}=2^{21}(2-1)=2^{21}$",
        "$8^x=(2^3)^x=2^{3x}$",
        "$3x=21$, sehingga $x=7$"
      ],
      rumus: "$a^m-a^n=a^n(a^{m-n}-1)$"
    }
  },
  {
    no: 30,
    soal: "Jika $n$ memenuhi $25^{0,25}\\times25^{0,25}\\times\\cdots\\times25^{0,25}=125$, maka $(n-3)(n+2)=...$",
    options: ["A. 24", "B. 26", "C. 28", "D. 32"],
    jawaban: "A. 24",
    pembahasan: {
      konsep: "Ada $n$ faktor yang sama; ubah hasil kali menjadi satu pangkat.",
      langkah: [
        "$25^{0,25}=25^{\\frac14}=\\sqrt5$",
        "Hasil kali $n$ faktor adalah $(\\sqrt5)^n=5^{n/2}=125=5^3$, maka $n=6$",
        "$(n-3)(n+2)=(6-3)(6+2)=3\\cdot8=24$"
      ],
      rumus: "$(a^r)^n=a^{rn}$"
    }
  },
  {
    no: 31,
    soal: "Jika $9^{4x}:3^{2x}=2.187$, maka nilai $x$ adalah ...",
    options: ["A. $\\frac67$", "B. $\\frac76$", "C. $-\\frac67$", "D. $-\\frac76$"],
    jawaban: "B. $\\frac76$",
    pembahasan: {
      konsep: "Ubah ke basis 3 dan samakan eksponen.",
      langkah: [
        "$9^{4x}=3^{8x}$ dan $2.187=2187=3^7$",
        "$3^{8x}:3^{2x}=3^7$, sehingga $3^{6x}=3^7$",
        "$6x=7$, jadi $x=\\frac76$"
      ],
      rumus: "$a^m:a^n=a^{m-n}$"
    }
  },
  {
    no: 32,
    soal: "Nilai dari $\\frac{(2018-2017)^2+(2018+2017)^2}{2017^2+2018^2}$ adalah ...",
    options: ["A. 1", "B. 2", "C. 4", "D. 6"],
    jawaban: "B. 2",
    pembahasan: {
      konsep: "Gunakan identitas jumlah kuadrat selisih dan jumlah.",
      langkah: [
        "$(a-b)^2+(a+b)^2=2(a^2+b^2)$",
        "Ambil $a=2018$ dan $b=2017$; pembilang sama dengan $2(2018^2+2017^2)$",
        "Setelah dibagi $2017^2+2018^2$, hasilnya $2$"
      ],
      rumus: "$(a-b)^2+(a+b)^2=2a^2+2b^2$"
    }
  },
  {
    no: 33,
    soal: "Jika $n^2+\\frac1{n^2}=11$, maka nilai $n-\\frac1n$ adalah ...",
    options: ["A. $\\pm3$", "B. $\\sqrt{11}$", "C. $\\sqrt{15}$", "D. 4"],
    jawaban: "A. $\\pm3$",
    pembahasan: {
      konsep: "Kuadratkan selisih; tanpa syarat tanda pada $n$, kedua kemungkinan perlu dipertimbangkan.",
      langkah: [
        "$\\left(n-\\frac1n\\right)^2=n^2-2+\\frac1{n^2}=11-2=9$",
        "Maka $n-\\frac1n=3$ atau $n-\\frac1n=-3$",
        "Jadi jawabannya $\\pm3$"
      ],
      rumus: "$(a-b)^2=a^2-2ab+b^2$"
    }
  },
  {
    no: 34,
    soal: "$4^4+4^4+4^4+4^4=...$",
    options: ["A. $2^7$", "B. $2^{10}$", "C. 1034", "D. $5^4$"],
    jawaban: "B. $2^{10}$",
    pembahasan: {
      konsep: "Ubah penjumlahan empat suku sama menjadi perkalian.",
      langkah: [
        "$4^4+4^4+4^4+4^4=4\\cdot4^4=4^5$",
        "$4^5=(2^2)^5=2^{10}$"
      ],
      rumus: "$a^m+a^m+\\cdots+a^m=k\\cdot a^m$ untuk $k$ suku"
    }
  },
  {
    no: 35,
    soal: "Jika $\\frac{2^{\\frac12}+2^{\\frac13}}{2^{-\\frac12}+2^{-\\frac13}}=4^x$, maka $x=...$",
    options: ["A. $\\frac13$", "B. $\\frac5{12}$", "C. $\\frac12$", "D. $\\frac23$"],
    jawaban: "B. $\\frac5{12}$",
    pembahasan: {
      konsep: "Faktorkan jumlah di penyebut sebagai kebalikan dari faktor pada pembilang.",
      langkah: [
        "Misalkan $a=2^{\\frac12}$ dan $b=2^{\\frac13}$. Penyebutnya $\\frac1a+\\frac1b=\\frac{a+b}{ab}$",
        "Jadi pecahan tersebut sama dengan $ab=2^{\\frac12+\\frac13}=2^{\\frac56}$",
        "$4^x=2^{2x}=2^{\\frac56}$, sehingga $x=\\frac5{12}$"
      ],
      rumus: "$\\frac{a+b}{\\frac1a+\\frac1b}=ab$"
    }
  },
];

const latihanOlimpiade: LatihanSoal[] = [
  {
    no: 1,
    soal: "OSN Matematika 2004 Tingkat Kota\n$4^4 + 4^4 + 4^4 + 4^4 = ...$",
    options: ["A. $2^7$", "B. $2^{10}$", "C. 1034", "D. $5^4$", "E. 512"],
    jawaban: "B. $2^{10}$",
    pembahasan: {
      konsep: "Empat suku yang sama dapat ditulis sebagai perkalian 4.",
      langkah: [
        "$4^4 + 4^4 + 4^4 + 4^4 = 4 \\cdot 4^4$",
        "$4 \\cdot 4^4 = 4^5=(2^2)^5=2^{10}$"
      ],
      rumus: "Empat suku sama: $a+a+a+a=4a$"
    }
  },
  {
    no: 2,
    soal: "OSN Matematika 2007 Tingkat Kota\nUrutan bilangan-bilangan $2^{5555}$, $5^{2222}$ dan $3^{3333}$ yang terkecil sampai terbesar adalah ...",
    options: ["A. $2^{5555}$, $5^{2222}$ dan $3^{3333}$", "B. $5^{2222}$, $3^{3333}$ dan $2^{5555}$", "C. $3^{3333}$, $2^{5555}$ dan $5^{2222}$", "D. $5^{2222}$, $2^{5555}$ dan $3^{3333}$", "E. $5^{2222}$, $3^{3333}$ dan $2^{5555}$"],
    jawaban: "E. $5^{2222}$, $3^{3333}$ dan $2^{5555}$",
    pembahasan: {
      konsep: "Ubah semua ke eksponen yang sama (ambil pangkat ke-$\\frac{1}{1111}$).",
      langkah: [
        "$2^{5555} = (2^5)^{1111} = 32^{1111}$",
        "$5^{2222} = (5^2)^{1111} = 25^{1111}$",
        "$3^{3333} = (3^3)^{1111} = 27^{1111}$",
        "Bandingkan basis: $25 < 27 < 32$",
        "Urutan terkecil ke terbesar: $5^{2222} < 3^{3333} < 2^{5555}$"
      ],
      rumus: "Ubah ke pangkat yang sama untuk perbandingan"
    }
  },
  {
    no: 3,
    soal: "OSN Matematika 2007 Tingkat Kota\nJumlah semua angka pada bilangan $2^{2004} \\cdot 5^{2003}$ adalah ...",
    options: [],
    jawaban: "2",
    pembahasan: {
      konsep: "Sederhanakan ekspresi agar mudah dihitung jumlah digitnya.",
      langkah: [
        "$2^{2004} \\cdot 5^{2003} = 2^{2004} \\cdot 5^{2003}$",
        "Pisahkan: $= 2 \\cdot 2^{2003} \\cdot 5^{2003} = 2 \\cdot (2 \\times 5)^{2003} = 2 \\cdot 10^{2003}$",
        "Bilangan $2 \\cdot 10^{2003}$: angka 2 diikuti 2003 nol",
        "Jumlah semua digit: $2 + 0 + 0 + ... + 0 = 2$"
      ],
      rumus: "$2^n \\cdot 5^n = 10^n$"
    }
  },
  {
    no: 4,
    soal: "OSN Matematika 2009 Tingkat Kota\nNilai $x$ yang memenuhi $\\left(\\sqrt[3]{\\frac{1}{243}}\\right)^{3x}=\\left(\\frac{3}{3^{x-2}}\\right)^2\\sqrt[3]{\\frac19}$ adalah ...",
    options: ["A. $-5\\frac{1}{2}$", "B. $-1\\frac{7}{9}$", "C. $1\\frac{7}{9}$", "D. $5\\frac{1}{3}$"],
    jawaban: "B. $-1\\frac{7}{9}$",
    pembahasan: {
      konsep: "Ubah seluruh bentuk menjadi pangkat dengan basis 3.",
      langkah: [
        "$\\left(\\sqrt[3]{\\frac1{243}}\\right)^{3x}=(3^{-5/3})^{3x}=3^{-5x}$",
        "$\\left(\\frac{3}{3^{x-2}}\\right)^2\\sqrt[3]{\\frac19}=3^{2(3-x)}\\cdot3^{-2/3}=3^{\\frac{16}{3}-2x}$",
        "Samakan eksponen: $-5x=\\frac{16}{3}-2x$, sehingga $x=-\\frac{16}{9}=-1\\frac79$"
      ],
      rumus: "$(a^m)^n=a^{mn}$; $a^m a^n=a^{m+n}$"
    }
  },
  {
    no: 5,
    soal: "OSN Matematika 2010 Tingkat Provinsi\nJika $3996 = p^s \\cdot q^t \\cdot r^u$ dengan $p$, $q$, $r$ adalah bilangan prima. Maka nilai $p + q + r + s + t + u$ adalah ...",
    options: [],
    jawaban: "48",
    pembahasan: {
      konsep: "Faktorkan 3996 menjadi faktor prima.",
      langkah: [
        "$3996 \\div 2 = 1998$",
        "$1998 \\div 2 = 999$",
        "$999 \\div 3 = 333$",
        "$333 \\div 3 = 111$",
        "$111 \\div 3 = 37$",
        "$37$ adalah bilangan prima",
        "$3996 = 2^2 \\times 3^3 \\times 37^1$",
        "$p=2, s=2, q=3, t=3, r=37, u=1$",
        "$p+q+r+s+t+u = 2+3+37+2+3+1 = 48$"
      ],
      rumus: "Faktorisasi prima: bagi berulang dengan bilangan prima terkecil"
    }
  },
  {
    no: 6,
    soal: "OSN Matematika 2011 Tingkat Kota\nUrutan bilangan-bilangan $2^{4444}$, $3^{3333}$ dan $4^{2222}$ dari terkecil sampai terbesar adalah ...",
    options: ["A. $2^{4444},4^{2222},3^{3333}$", "B. $2^{4444},3^{3333},4^{2222}$", "C. $3^{3333},4^{2222},2^{4444}$", "D. $4^{2222},3^{3333},2^{4444}$", "E. $3^{3333},2^{4444},4^{2222}$"],
    jawaban: "A. $2^{4444},4^{2222},3^{3333}$",
    pembahasan: {
      konsep: "Tulis ketiganya sebagai pangkat ke-1111 untuk membandingkan.",
      langkah: [
        "$2^{4444}=(2^4)^{1111}=16^{1111}$",
        "$3^{3333}=(3^3)^{1111}=27^{1111}$",
        "$4^{2222}=(4^2)^{1111}=16^{1111}$",
        "Jadi $2^{4444}=4^{2222}<3^{3333}$, sesuai urutan pada pilihan A"
      ],
      rumus: "Untuk $a>1$, membandingkan $a^n$ setara dengan membandingkan basis saat eksponennya sama"
    }
  },
  {
    no: 7,
    soal: "OSN Matematika 2011 Tingkat Kota\nDiketahui $2^{2x}+2^{-2x}=2$. Nilai $2^x+2^{-x}=...$",
    options: ["A. 1", "B. 2", "C. $\\sqrt{2}$", "D. 3", "E. $\\sqrt{3}$"],
    jawaban: "B. 2",
    pembahasan: {
      konsep: "Kuadratkan bentuk yang ditanyakan.",
      langkah: [
        "$(2^x+2^{-x})^2=2^{2x}+2+2^{-2x}$",
        "Dari yang diketahui, $(2^x+2^{-x})^2=2+2=4$",
        "Karena $2^x+2^{-x}>0$, nilainya adalah $2$"
      ],
      rumus: "$(a+b)^2=a^2+2ab+b^2$"
    }
  },
  {
    no: 8,
    soal: "OSN Matematika 2011 Tingkat Kota\nJika $(3+4)(3^2+4^2)(3^4+4^4)(3^8+4^8)(3^{16}+4^{16})(3^{32}+4^{32})=4^x-3^y$, maka $x-y=...$",
    options: [],
    jawaban: "0",
    pembahasan: {
      konsep: "Kalikan dengan $4-3=1$ dan gunakan identitas selisih kuadrat berulang.",
      langkah: [
        "$(4-3)(4+3)=4^2-3^2$",
        "Setiap faktor berikutnya menggandakan pangkat: $(4^2-3^2)(4^2+3^2)=4^4-3^4$",
        "Melanjutkan pola sampai faktor $(3^{32}+4^{32})$, hasilnya $4^{64}-3^{64}$",
        "Maka $x=64$ dan $y=64$, sehingga $x-y=0$"
      ],
      rumus: "$(a-b)(a+b) = a^2-b^2$ (identitas selisih kuadrat)"
    }
  },
  {
    no: 9,
    soal: "OSN Matematika 2014 Tingkat Kota\nJika $3^n$ adalah faktor dari $18^{10}$, maka bilangan bulat terbesar $n$ yang mungkin adalah ...",
    options: ["A. 10", "B. 15", "C. 18", "D. 20"],
    jawaban: "D. 20",
    pembahasan: {
      konsep: "Faktorkan $18^{10}$ menjadi faktor prima lalu hitung pangkat faktor 3.",
      langkah: [
        "$18 = 2 \\times 3^2$",
        "$18^{10} = (2 \\times 3^2)^{10} = 2^{10} \\times 3^{20}$",
        "$3^n$ harus membagi $3^{20}$, jadi $n \\leq 20$",
        "Nilai terbesar $n = 20$"
      ],
      rumus: "$(a \\times b)^n = a^n \\times b^n$; $18 = 2 \\times 3^2$"
    }
  },
  {
    no: 10,
    soal: "OSN Matematika 2014 Tingkat Kota\nBanyak pasangan $(x,y)$ dengan $x$ dan $y$ bilangan asli yang memenuhi $x^2=y^2+100$ adalah ...",
    options: ["A. 0", "B. 1", "C. 2", "D. 3"],
    jawaban: "B. 1",
    pembahasan: {
      konsep: "Faktorkan selisih dua kuadrat dan cari pasangan faktor yang se-paritas.",
      langkah: [
        "$(x-y)(x+y)=100$",
        "Kedua faktor harus positif, se-paritas, dan faktor pertama lebih kecil dari faktor kedua",
        "Pasangan faktor genap yang memenuhi hanya $(2,50)$; pasangan ini memberi $x=26$ dan $y=24$",
        "Pasangan $(10,10)$ memberi $y=0$, bukan bilangan asli positif",
        "Jadi hanya ada satu pasangan $(x,y)$"
      ],
      rumus: "$x^2-y^2=(x-y)(x+y)$"
    }
  },
  {
    no: 11,
    soal: "OSN Matematika 2014 Tingkat Kota\nBentuk paling sederhana dari $\\frac{3^{2014} - 3^{2011} + 130}{3^{2011} + 35}$ adalah ...",
    options: [],
    jawaban: "Tidak ada penyederhanaan menjadi bilangan tunggal",
    pembahasan: {
      konsep: "Faktorkan $3^{2011}$ dari pembilang dan penyebut.",
      langkah: [
        "Pembilang: $3^{2014} - 3^{2011} + 130 = 3^{2011}(3^3 - 1) + 130 = 26\\cdot3^{2011}+130$",
        "$=26(3^{2011}+5)$",
        "Penyebut tetap $3^{2011}+35$",
        "Tidak ada faktor persekutuan yang menyederhanakan ekspresi menjadi bilangan tunggal"
      ],
      rumus: "$3^{2014} - 3^{2011} = 3^{2011}(3^3-1) = 26 \\cdot 3^{2011}$"
    }
  },
  {
    no: 12,
    soal: "OSN Matematika 2015 Tingkat Kota\nNilai $n$ yang memungkinkan agar $2^{10} + 2^{13} + 2^n$ merupakan kuadrat sempurna adalah ...",
    options: ["A. 5", "B. 7", "C. 12", "D. 14"],
    jawaban: "D. 14",
    pembahasan: {
      konsep: "Cari $n$ agar jumlahan ketiga pangkat dua menjadi kuadrat sempurna.",
      langkah: [
        "$2^{10} + 2^{13} + 2^n = 1024 + 8192 + 2^n = 9216 + 2^n$",
        "$9216 = 96^2$, jadi perlu $9216 + 2^n = k^2$ untuk suatu $k$",
        "$k^2 - 9216 = 2^n$",
        "$(k-96)(k+96) = 2^n$",
        "Kedua faktor harus pangkat 2: $k - 96 = 2^a$, $k + 96 = 2^b$ dengan $a + b = n$",
        "$2^b - 2^a = 192 = 2^6 \\times 3$... tidak murni pangkat 2",
        "Coba $n=14$: $9216 + 16384 = 25600 = 160^2$ ✓ (karena $160^2 = 25600$)"
      ],
      rumus: "Kuadrat sempurna: cek $\\sqrt{9216 + 2^n}$ harus bilangan bulat"
    }
  },
  {
    no: 13,
    soal: "OSN Matematika 2016 Tingkat Kota\nNilai dari $\\frac{2017(2016^2-16)2015}{2020(2016^2-1)}$ adalah ...",
    options: ["A. 2012", "B. 2013", "C. 2014", "D. 2015"],
    jawaban: "A. 2012",
    pembahasan: {
      konsep: "Faktorkan pembilang dan penyebut dengan selisih kuadrat.",
      langkah: [
        "$2016^2-16=(2016-4)(2016+4)=2012\\cdot2020$",
        "$2016^2-1=(2016-1)(2016+1)=2015\\cdot2017$",
        "Substitusikan lalu coret faktor $2017$, $2015$, dan $2020$",
        "Hasilnya $2012$"
      ],
      rumus: "$a^2-b^2=(a-b)(a+b)$"
    }
  },
  {
    no: 14,
    soal: "OSN Matematika 2016 Tingkat Kota\nBilangan bulat terbesar $n$ agar $2 \\times 6 \\times 10 \\times 14 \\times ... \\times 199$ dapat dibagi oleh $6^n$ adalah ...",
    options: [],
    jawaban: "26",
    pembahasan: {
      konsep: "Hitung faktor 2 dan faktor 3 dalam produk, lalu ambil yang minimum.",
      langkah: [
        "Barisan: $2, 6, 10, 14, ..., 199$ (deret aritmatika dengan beda 4)",
        "Suku ke-$k$: $4k - 2 = 2(2k-1)$, jadi $k = 1$ sampai $50$ (karena $2 \\times 50 = 100$... cek: $4 \\times 50 - 2 = 198$, $4 \\times 51 - 2 = 202 > 199$, ok 50 suku)",
        "Produk: $2^{50} \\times (1 \\times 3 \\times 5 \\times ... \\times 99)$",
        "Bilangan ganjil kelipatan 3 di 1-99 ada 17",
        "Di antaranya terdapat 6 kelipatan $9$, 2 kelipatan $27$, dan 1 kelipatan $81$",
        "Total eksponen faktor 3 = $17+6+2+1=26$",
        "Eksponen faktor 2 lebih besar, sehingga eksponen $6^n$ dibatasi oleh faktor 3",
        "Jadi $n=26$"
      ],
      rumus: "$6^n = 2^n \\times 3^n$; eksponen $6^n$ dibatasi min(eksponen 2, eksponen 3)"
    }
  },
  {
    no: 15,
    soal: "OSN Matematika 2018 Tingkat Kota\nBanyak tiga bilangan terurut $(x,y,z)$ bilangan bulat positif yang memenuhi $(3x+y)^{2z}=256$ adalah ...",
    options: ["A. 6", "B. 90", "C. 91", "D. 128"],
    jawaban: "A. 6",
    pembahasan: {
      konsep: "Tulis 256 sebagai pangkat 2 dan cari kemungkinan nilai basis serta eksponen.",
      langkah: [
        "Karena $3x+y\\geq4$, basis $3x+y$ harus $4$ atau $16$",
        "Jika $3x+y=4$, maka $x=y=1$ dan $2z=4$, sehingga $z=2$: satu triple",
        "Jika $3x+y=16$, maka $2z=2$, sehingga $z=1$; pasangan positif $(x,y)$ yang memenuhi adalah $(1,13),(2,10),(3,7),(4,4),(5,1)$",
        "Total triple: $1+5=6$"
      ],
      rumus: "$256=4^4=16^2$"
    }
  },
  {
    no: 16,
    soal: "OSN Matematika 2020 Tingkat Kota\nJika $x_1<x_2$ adalah dua solusi positif dari $x^{(x^x)}=(x^x)^x$, maka $25x_1^2+4x_2^2-10x_1x_2$ adalah ...",
    options: ["A. 1", "B. 4", "C. 64", "D. 21"],
    jawaban: "D. 21",
    pembahasan: {
      konsep: "Untuk solusi positif, sederhanakan ruas kanan sebagai pangkat dengan basis $x$.",
      langkah: [
        "$(x^x)^x=x^{x^2}$, jadi $x^{x^x}=x^{x^2}$",
        "$x=1$ memenuhi persamaan",
        "Untuk $x>0$ dan $x\\neq1$, samakan eksponen: $x^x=x^2$. Mengambil logaritma memberi $(x-2)\\ln x=0$, sehingga solusi lainnya $x=2$",
        "Maka $x_1=1$ dan $x_2=2$",
        "$25(1)^2+4(2)^2-10(1)(2)=25+16-20=21$"
      ],
      rumus: "$\\ln(x^x)=x\\ln x$ untuk $x>0$"
    }
  },
  {
    no: 17,
    soal: "OSN Matematika 2020 Tingkat Kota\nDiketahui tiga bilangan terurut $(x,y,z)$ bilangan bulat positif yang memenuhi $(3x+y-1)^{y+z}=729$. Jika himpunan penyelesaiannya $\\{(x_1,y_1,z_1),\\ldots,(x_n,y_n,z_n)\\}$, maka $x_1+\\cdots+x_n+y_1+\\cdots+y_n+z_1+\\cdots+z_n$ adalah ...",
    options: ["A. 17", "B. 18", "C. 24", "D. 29"],
    jawaban: "C. 24",
    pembahasan: {
      konsep: "Uraikan kemungkinan basis dan eksponen dari $729=3^6$.",
      langkah: [
        "Karena $3x+y-1\\geq3$ dan $y+z\\geq2$, kemungkinan (basis, eksponen) adalah $(3,6),(9,3),(27,2)$",
        "$(3,6)$ memberi $(x,y,z)=(1,1,5)$, jumlah koordinat $7$",
        "$(9,3)$ memberi $(x,y,z)=(3,1,2)$, jumlah koordinat $6$",
        "$(27,2)$ memberi $(x,y,z)=(9,1,1)$, jumlah koordinat $11$",
        "Jumlah seluruh koordinat: $7+6+11=24$"
      ],
      rumus: "$729=3^6$"
    }
  },
  {
    no: 18,
    soal: "OSN Matematika 2022 Tingkat Kota\nJika $a,b,c,d$ bilangan asli dengan $a^5=b^4$, $c^3=d^2$, dan $c-a=19$, maka $d-b$ adalah ...",
    options: ["A. 757", "B. 243", "C. 1000", "D. 81"],
    jawaban: "A. 757",
    pembahasan: {
      konsep: "Gunakan bentuk pangkat yang sama untuk mengubah syarat menjadi persamaan selisih kuadrat.",
      langkah: [
        "$a^5=b^4$ mengharuskan $a=t^4$ dan $b=t^5$ untuk suatu bilangan asli $t$",
        "$c^3=d^2$ mengharuskan $c=s^2$ dan $d=s^3$ untuk suatu bilangan asli $s$",
        "$c-a=s^2-t^4=(s-t^2)(s+t^2)=19$",
        "Karena 19 prima, $s-t^2=1$ dan $s+t^2=19$, sehingga $s=10$ dan $t^2=9$, jadi $t=3$",
        "$b=3^5=243$ dan $d=10^3=1000$",
        "$d-b=1000-243=757$"
      ],
      rumus: "$a^m=b^n$ dengan $m,n$ koprima memberi $a=t^n,b=t^m$"
    }
  },
  {
    no: 19,
    soal: "OSN Matematika 2024 Tingkat Kota\nJika $x^3+\\frac1{x^3}=18$ dan $x\\neq0$, maka nilai $x^7+\\frac1{x^7}+7$ adalah ...",
    options: ["A. 845", "B. 850", "C. 855", "D. 860"],
    jawaban: "B. 850",
    pembahasan: {
      konsep: "Gunakan identitas bertingkat untuk menaikkan pangkat dari 3 ke 7.",
      langkah: [
        "Dari $x^3 + \\frac{1}{x^3} = 18$, cari $x + \\frac{1}{x}$:",
        "$(x + \\frac{1}{x})^3 = x^3 + 3(x + \\frac{1}{x}) + \\frac{1}{x^3}$",
        "$(x+\\frac{1}{x})^3 - 3(x+\\frac{1}{x}) = 18$. Misal $u = x+\\frac{1}{x}$: $u^3-3u=18$",
        "$u^3-3u-18=0 \\Rightarrow (u-3)(u^2+3u+6)=0 \\Rightarrow u=3$",
        "Jadi $x + \\frac{1}{x} = 3$",
        "Hitung $x^7+\\frac{1}{x^7}$: gunakan relasi berulang",
        "$x^2+\\frac{1}{x^2} = (x+\\frac{1}{x})^2 - 2 = 9-2 = 7$",
        "$x^4+\\frac{1}{x^4} = (x^2+\\frac{1}{x^2})^2-2 = 49-2=47$",
        "$x^7+\\frac{1}{x^7} = (x^3+\\frac{1}{x^3})(x^4+\\frac{1}{x^4}) - (x+\\frac{1}{x}) = 18 \\times 47 - 3 = 846 - 3 = 843$",
        "Tambah 7: $843 + 7 = 850$"
      ],
      rumus: "$x^m \\cdot x^n + x^{-m} \\cdot x^{-n} = (x^m+x^{-m})(x^n+x^{-n}) - (x^{m-n}+x^{-(m-n)})$"
    }
  },
];

const OlimpiadeBilanganBerpangkatPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"materi" | "dasar" | "olimpiade">("materi");
  const [expandedSections, setExpandedSections] = useState<number[]>(() => Array.from({ length: materiSection.sections.length }, (_, i) => i));
  const [expandedPembahasan, setExpandedPembahasan] = useState<number[]>([]);
  const [expandedOlimpiadePembahasan, setExpandedOlimpiadePembahasan] = useState<number[]>([]);

  const toggleSection = (idx: number) => {
    playPopSound();
    setExpandedSections(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const togglePembahasan = (no: number) => {
    playPopSound();
    setExpandedPembahasan(prev =>
      prev.includes(no) ? prev.filter(i => i !== no) : [...prev, no]
    );
  };

  const toggleOlimpiadePembahasan = (no: number) => {
    playPopSound();
    setExpandedOlimpiadePembahasan(prev =>
      prev.includes(no) ? prev.filter(i => i !== no) : [...prev, no]
    );
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <Trophy className="w-10 h-10 text-accent mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          OLIMPIADE - BILANGAN BERPANGKAT
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">Irawan Sutiawan, M.Pd</p>

        {/* Tabs */}
        <div className="flex gap-2 justify-center mb-6">
          {[
            { key: "materi" as const, label: "Materi" },
            { key: "dasar" as const, label: "Latihan Dasar" },
            { key: "olimpiade" as const, label: "Latihan Olimpiade" },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => { playPopSound(); setActiveTab(tab.key); }}
              className={`font-display text-xs px-4 py-2 rounded-lg border cursor-pointer transition-all ${
                activeTab === tab.key
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-card/80 text-white/70 border-border hover:border-accent/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Materi Tab */}
        {activeTab === "materi" && (
          <div className="space-y-3 animate-slide-up">
            {materiSection.sections.map((section, idx) => (
              <div
                key={idx}
                className="backdrop-blur border rounded-xl overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(30,41,59,0.75) 0%, rgba(15,23,42,0.85) 100%)",
                  borderColor: expandedSections.includes(idx) ? "rgba(251,191,36,0.4)" : "rgba(255,255,255,0.1)",
                  boxShadow: expandedSections.includes(idx)
                    ? "0 0 24px rgba(251,191,36,0.08), inset 0 1px 0 rgba(255,255,255,0.05)"
                    : "inset 0 1px 0 rgba(255,255,255,0.04)",
                }}
              >
                <button
                  onClick={() => toggleSection(idx)}
                  className="w-full flex items-center justify-between px-5 py-4 cursor-pointer text-left group"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{ background: "rgba(251,191,36,0.15)", color: "#fbbf24", border: "1px solid rgba(251,191,36,0.35)" }}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="font-display text-sm text-accent font-bold group-hover:text-yellow-300 transition-colors">
                      {section.heading}
                    </span>
                  </div>
                  {expandedSections.includes(idx)
                    ? <ChevronUp className="w-4 h-4 text-accent shrink-0" />
                    : <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />}
                </button>
                {expandedSections.includes(idx) && (
                  <div className="px-4 pb-4 border-t border-white/5 pt-3 animate-slide-up">
                    {MATERI_COMPONENTS[idx]}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Latihan Dasar Tab */}
        {activeTab === "dasar" && (
          <div className="space-y-4 animate-slide-up">
            {latihanDasar.map((soal) => (
              <div
                key={soal.no}
                className="group relative bg-card/40 backdrop-blur-xl border border-border/50 rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(30,41,59,0.6) 0%, rgba(15,23,42,0.8) 100%)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)"
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 50% 0%, rgba(0,200,255,0.1) 0%, transparent 50%)" }}
                />
                <div className="relative p-5">
                  <div className="font-body text-sm text-white mb-3 whitespace-pre-wrap leading-relaxed">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/20 text-primary text-xs font-bold mr-2">
                      {soal.no}
                    </span>
                    {renderWithLatex(soal.soal)}
                  </div>
                  {soal.options.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                      {soal.options.map((opt, j) => (
                        <div key={j} className="font-body text-xs text-white/80 bg-muted/30 border border-border/30 rounded-lg px-3 py-2 hover:bg-muted/50 hover:border-primary/30 transition-all duration-200">
                          {renderWithLatex(opt)}
                        </div>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={() => togglePembahasan(soal.no)}
                    className="flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer mt-3"
                  >
                    {expandedPembahasan.includes(soal.no) ? "Tutup Pembahasan" : "Lihat Pembahasan"}
                    {expandedPembahasan.includes(soal.no) ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                  {expandedPembahasan.includes(soal.no) && (
                    <div className="mt-4 space-y-2.5 animate-slide-up">
                      <div className="px-4 py-3 rounded-xl border-2 border-emerald-400/60 bg-emerald-950/40 shadow-lg shadow-emerald-900/20">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 mb-1.5">Jawaban</div>
                        <div className="font-body text-sm text-emerald-50 font-bold">{renderWithLatex(soal.jawaban)}</div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-violet-400/55 shadow-lg shadow-violet-900/20" style={{background:"linear-gradient(135deg,rgba(139,92,246,0.16) 0%,rgba(124,58,237,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-violet-300 mb-1.5">Konsep &amp; Trik</div>
                        <div className="font-body text-xs text-violet-50/90 leading-relaxed">{renderWithLatex(soal.pembahasan.konsep)}</div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-cyan-400/55 shadow-lg shadow-cyan-900/20" style={{background:"linear-gradient(135deg,rgba(34,211,238,0.12) 0%,rgba(59,130,246,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 mb-1.5">Step by Step Penyelesaian</div>
                        <div className="space-y-1.5">
                          {soal.pembahasan.langkah.map((step, si) => (
                            <div key={si} className="flex gap-2 items-start">
                              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-400/20 text-cyan-300 text-[10px] font-bold flex items-center justify-center mt-0.5">{si + 1}</span>
                              <p className="text-xs text-cyan-50/90 font-body leading-relaxed">{renderWithLatex(step)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-amber-400/55 shadow-lg shadow-amber-900/20" style={{background:"linear-gradient(135deg,rgba(251,191,36,0.14) 0%,rgba(245,158,11,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-1.5">Tips</div>
                        <div className="font-body text-xs text-amber-50/90 leading-relaxed">
                          {soal.pembahasan.rumus ? renderWithLatex(soal.pembahasan.rumus) : "Kuasai konsep utama dan latih langkah penyelesaian secara berurutan. Verifikasi jawaban dengan substitusi kembali ke soal."}
                        </div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-rose-400/55 shadow-lg shadow-rose-900/20" style={{background:"linear-gradient(135deg,rgba(244,63,94,0.14) 0%,rgba(236,72,153,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-rose-300 mb-1.5">Kesimpulan</div>
                        <div className="font-body text-xs text-rose-50/90 leading-relaxed font-medium">
                          Jadi, jawaban yang tepat adalah <span className="font-bold text-rose-200">{renderWithLatex(soal.jawaban)}</span>.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Latihan Olimpiade Tab */}
        {activeTab === "olimpiade" && (
          <div className="space-y-4 animate-slide-up">
            {latihanOlimpiade.map((soal) => (
              <div
                key={soal.no}
                className="group relative bg-card/40 backdrop-blur-xl border border-border/50 rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, rgba(30,41,59,0.6) 0%, rgba(15,23,42,0.8) 100%)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)"
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 50% 0%, rgba(0,200,255,0.1) 0%, transparent 50%)" }}
                />
                <div className="relative p-5">
                  <div className="font-body text-sm text-white mb-3 whitespace-pre-wrap leading-relaxed">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/20 text-primary text-xs font-bold mr-2">
                      {soal.no}
                    </span>
                    {soal.soal.split('\n').map((line, lineIdx) => (
                      <span key={lineIdx}>
                        {lineIdx > 0 && <br />}
                        {lineIdx === 0 && line.startsWith('OSN') ? <span className="text-yellow-400 font-semibold">{line}</span> : renderWithLatex(line)}
                      </span>
                    ))}
                  </div>
                  {soal.options.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                      {soal.options.map((opt, j) => (
                        <div key={j} className="font-body text-xs text-white/80 bg-muted/30 border border-border/30 rounded-lg px-3 py-2 hover:bg-muted/50 hover:border-primary/30 transition-all duration-200">
                          {renderWithLatex(opt)}
                        </div>
                      ))}
                    </div>
                  )}
                  <button
                    onClick={() => toggleOlimpiadePembahasan(soal.no)}
                    className="flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary/80 transition-colors cursor-pointer mt-3"
                  >
                    {expandedOlimpiadePembahasan.includes(soal.no) ? "Tutup Pembahasan" : "Lihat Pembahasan"}
                    {expandedOlimpiadePembahasan.includes(soal.no) ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                  {expandedOlimpiadePembahasan.includes(soal.no) && (
                    <div className="mt-4 space-y-2.5 animate-slide-up">
                      <div className="px-4 py-3 rounded-xl border-2 border-emerald-400/60 bg-emerald-950/40 shadow-lg shadow-emerald-900/20">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 mb-1.5">Jawaban</div>
                        <div className="font-body text-sm text-emerald-50 font-bold">{renderWithLatex(soal.jawaban)}</div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-violet-400/55 shadow-lg shadow-violet-900/20" style={{background:"linear-gradient(135deg,rgba(139,92,246,0.16) 0%,rgba(124,58,237,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-violet-300 mb-1.5">Konsep &amp; Trik</div>
                        <div className="font-body text-xs text-violet-50/90 leading-relaxed">{renderWithLatex(soal.pembahasan.konsep)}</div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-cyan-400/55 shadow-lg shadow-cyan-900/20" style={{background:"linear-gradient(135deg,rgba(34,211,238,0.12) 0%,rgba(59,130,246,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 mb-1.5">Step by Step Penyelesaian</div>
                        <div className="space-y-1.5">
                          {soal.pembahasan.langkah.map((step, si) => (
                            <div key={si} className="flex gap-2 items-start">
                              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-400/20 text-cyan-300 text-[10px] font-bold flex items-center justify-center mt-0.5">{si + 1}</span>
                              <p className="text-xs text-cyan-50/90 font-body leading-relaxed">{renderWithLatex(step)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-amber-400/55 shadow-lg shadow-amber-900/20" style={{background:"linear-gradient(135deg,rgba(251,191,36,0.14) 0%,rgba(245,158,11,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-1.5">Tips</div>
                        <div className="font-body text-xs text-amber-50/90 leading-relaxed">
                          {soal.pembahasan.rumus ? renderWithLatex(soal.pembahasan.rumus) : "Kuasai konsep utama dan latih langkah penyelesaian secara berurutan. Verifikasi jawaban dengan substitusi kembali ke soal."}
                        </div>
                      </div>
                      <div className="px-4 py-3 rounded-xl border-2 border-rose-400/55 shadow-lg shadow-rose-900/20" style={{background:"linear-gradient(135deg,rgba(244,63,94,0.14) 0%,rgba(236,72,153,0.10) 100%)"}}>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-rose-300 mb-1.5">Kesimpulan</div>
                        <div className="font-body text-xs text-rose-50/90 leading-relaxed font-medium">
                          Jadi, jawaban yang tepat adalah <span className="font-bold text-rose-200">{renderWithLatex(soal.jawaban)}</span>.
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/olimpiade"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            ← Kembali ke Olimpiade
          </button>
        </div>
      </div>
    </div>
  );
};

export default OlimpiadeBilanganBerpangkatPage;
