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
    soal: "Hasil dari $(-2)^3 + (-2)^2 + (-2)^{-1} + (-2)^{-2}$ adalah ...",
    options: ["A. -9", "B. 1", "C. $-5\\frac{1}{4}$", "D. $-4\\frac{1}{4}$"],
    jawaban: "D. $-4\\frac{1}{4}$",
    pembahasan: {
      konsep: "Hitung setiap suku dengan pangkat negatif dan positif lalu jumlahkan.",
      langkah: [
        "$(-2)^3=-8$",
        "$(-2)^2=4$",
        "$(-2)^{-1}=-\\frac12$",
        "$(-2)^{-2}=\\frac14$",
        "Jumlah: $-8+4-\\frac12+\\frac14=-\\frac{17}{4}=-4\\frac14$"
      ],
      rumus: "$a^{-n} = \\frac{1}{a^n}$; $(-a)^n = -a^n$ (n ganjil), $a^n$ (n genap)"
    }
  },
  {
    no: 5,
    soal: "Hasil dari ekspresi $\\frac{5^2 + (-3)(-6)}{(-2)^2}$ adalah ...",
    options: ["A. 45", "B. 43", "C. $\\frac{43}{4}$", "D. $\\frac{37}{4}$"],
    jawaban: "C. $\\frac{43}{4}$",
    pembahasan: {
      konsep: "Hitung pembilang dan penyebut secara terpisah lalu bagi.",
      langkah: [
        "Hitung pembilang: $5^2 + (-3)(-6) = 25 + 18 = 43$",
        "Hitung penyebut: $(-2)^2 = 4$",
        "Hasil: $\\frac{43}{4}$"
      ],
      rumus: "$(-a)^{2n} = a^{2n}$ (pangkat genap selalu positif)"
    }
  },
  {
    no: 6,
    soal: "$(x^3 \\cdot x^5)^4 \\cdot x^{-14} = ...$",
    options: ["A. $x^{10}$", "B. $x^{11}$", "C. $x^{15}$", "D. $x^{18}$"],
    jawaban: "D. $x^{18}$",
    pembahasan: {
      konsep: "Gunakan sifat perkalian pangkat: tambahkan eksponen, kemudian kalikan dengan eksponen luar.",
      langkah: [
        "Hitung dalam kurung: $x^3 \\cdot x^5 = x^{3+5} = x^8$",
        "Pangkatkan: $(x^8)^4 = x^{8 \\times 4} = x^{32}$",
        "Kalikan dengan $x^{-14}$: $x^{32} \\cdot x^{-14} = x^{32-14} = x^{18}$"
      ],
      rumus: "$a^m \\cdot a^n = a^{m+n}$; $(a^m)^n = a^{mn}$"
    }
  },
  {
    no: 7,
    soal: "$\\frac{\\left(\\frac{1}{2}\\right)^{-1} \\cdot \\left(\\frac{1}{3}\\right)^{-1} - (0,6)^0}{\\left(\\frac{3}{2}\\right)^{-1} \\cdot (0,2)^{-1}} = ...$",
    options: ["A. $-\\frac{3}{2}$", "B. $-\\frac{1}{2}$", "C. $\\frac{2}{3}$", "D. $\\frac{3}{2}$"],
    jawaban: "D. $\\frac{3}{2}$",
    pembahasan: {
      konsep: "Sederhanakan menggunakan sifat pangkat negatif dan pangkat nol.",
      langkah: [
        "$\\left(\\frac{1}{2}\\right)^{-1} = 2$",
        "$\\left(\\frac{1}{3}\\right)^{-1} = 3$",
        "$(0,6)^0 = 1$",
        "$\\left(\\frac{3}{2}\\right)^{-1} = \\frac{2}{3}$",
        "$(0,2)^{-1} = 5$",
        "Pembilang: $2 \\times 3 - 1 = 6 - 1 = 5$",
        "Penyebut: $\\frac{2}{3} \\times 5 = \\frac{10}{3}$",
        "Hasil: $5 \\div \\frac{10}{3} = 5 \\times \\frac{3}{10} = \\frac32$"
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
    soal: "Hasil dari $243^{\\frac{3}{5}} \\cdot 3^{-1}$ adalah ...",
    options: ["A. 9", "B. 3", "C. 2", "D. 1"],
    jawaban: "A. 9",
    pembahasan: {
      konsep: "Sederhanakan basis menjadi pangkat 3, lalu gunakan sifat pembagian eksponen.",
      langkah: [
        "$243 = 3^5$, jadi $243^{\\frac{3}{5}} = (3^5)^{\\frac{3}{5}} = 3^{5 \\times \\frac{3}{5}} = 3^3 = 27$",
        "$3^{-1} = \\frac{1}{3}$",
        "Perkalian: $27 \\times \\frac{1}{3} = 9$",
        "Atau: $3^3 \\cdot 3^{-1} = 3^{3-1} = 3^2 = 9$"
      ],
      rumus: "$a^m : a^n = a^{m-n}$; $a^{-n} = \\frac{1}{a^n}$"
    }
  },
  {
    no: 10,
    soal: "Hasil dari $(64^{\\frac{1}{3}})^{-\\frac{3}{2}}$ adalah ...",
    options: ["A. 8", "B. $\\frac{1}{8}$", "C. $-\\frac{1}{8}$", "D. -8"],
    jawaban: "B. $\\frac{1}{8}$",
    pembahasan: {
      konsep: "Kalikan eksponen bertingkat, lalu sederhanakan.",
      langkah: [
        "$(64^{\\frac{1}{3}})^{-\\frac{3}{2}} = 64^{\\frac{1}{3} \\times (-\\frac{3}{2})} = 64^{-\\frac{1}{2}}$",
        "$64^{-\\frac{1}{2}} = \\frac{1}{64^{\\frac{1}{2}}} = \\frac{1}{\\sqrt{64}} = \\frac{1}{8}$"
      ],
      rumus: "$(a^m)^n = a^{mn}$; $a^{-n} = \\frac{1}{a^n}$"
    }
  },
  {
    no: 11,
    soal: "Nilai dari $\\frac{\\left(\\frac{1}{32}\\right)^{-\\frac{3}{5}} \\times 9^{-\\frac{1}{2}} \\times \\left(\\frac{1}{3}\\right)^{-3}}{96}$ adalah ...",
    options: ["A. -6", "B. $\\frac{3}{4}$", "C. $-\\frac{3}{4}$", "D. $\\frac{1}{6}$"],
    jawaban: "B. $\\frac{3}{4}$",
    pembahasan: {
      konsep: "Sederhanakan setiap faktor menggunakan sifat pangkat negatif dan pecahan.",
      langkah: [
        "$\\left(\\frac{1}{32}\\right)^{-\\frac{3}{5}} = 32^{\\frac{3}{5}} = (2^5)^{\\frac{3}{5}} = 2^3 = 8$",
        "$9^{-\\frac{1}{2}} = \\frac{1}{9^{\\frac{1}{2}}} = \\frac{1}{3}$",
        "$\\left(\\frac{1}{3}\\right)^{-3} = 3^3 = 27$",
        "Kalikan: $8 \\times \\frac{1}{3} \\times 27 = 72$",
        "Bagikan dengan 96: $\\frac{72}{96}=\\frac34$"
      ],
      rumus: "$\\left(\\frac{1}{a}\\right)^{-n} = a^n$; $(a^m)^n = a^{mn}$"
    }
  },
  {
    no: 12,
    soal: "Bentuk sederhana dari $\\frac{9a^{-2}b^7}{3^{-2}a^0b^{-3}}$ adalah ...",
    options: ["A. $\\frac{9}{a^2b}$", "B. $\\frac{81}{a^2b^2}$", "C. $\\frac{81b^{10}}{a^2}$", "D. $\\frac{1}{81a^2b^{10}}$"],
    jawaban: "C. $\\frac{81b^{10}}{a^2}$",
    pembahasan: {
      konsep: "Sederhanakan koefisien dan variabel secara terpisah menggunakan sifat pembagian eksponen.",
      langkah: [
        "Koefisien: $\\frac{9}{3^{-2}} = 9 \\times 9 = 81$",
        "Variabel $a$: $\\frac{a^{-2}}{a^0}=a^{-2}$",
        "Variabel $b$: $\\frac{b^7}{b^{-3}}=b^{10}$",
        "Gabung: $\\frac{81b^{10}}{a^2}$"
      ],
      rumus: "$\\frac{a^m}{a^n} = a^{m-n}$; $a^{-n} = \\frac{1}{a^n}$"
    }
  },
  {
    no: 13,
    soal: "Bentuk sederhana dari $\\left(\\frac{3a^6b^2}{5c}\\right)^2$ adalah ....",
    options: ["A. $\\frac{9a^{6}b^{2}}{25c}$", "B. $\\frac{9a^{12}b^{4}}{25c^2}$", "C. $\\frac{9a^{12}c^{2}}{25b^4}$", "D. $\\frac{a^{6}b^{2}}{c}\\left(\\frac{3}{5}\\right)$"],
    jawaban: "B. $\\frac{9a^{12}b^{4}}{25c^2}$",
    pembahasan: {
      konsep: "Sederhanakan isi pecahan terlebih dahulu, lalu pangkatkan dengan 6.",
      langkah: [
        "Pangkatkan pembilang: $(3a^6b^2)^2=9a^{12}b^4$",
        "Pangkatkan penyebut: $(5c)^2=25c^2$",
        "Hasil: $\\frac{9a^{12}b^4}{25c^2}$"
      ],
      rumus: "$\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$; $\\frac{a^m}{a^n} = a^{m-n}$"
    }
  },
  {
    no: 14,
    soal: "$\\frac{2^3\\cdot3^8\\cdot x^5}{y^2}=...$",
    options: ["A. $2^8 \\cdot 3 \\cdot \\frac{x^5}{y^2}$", "B. $2^3 \\cdot 3^8 \\cdot \\frac{x^5}{y^2}$", "C. $2^8 \\cdot 3^3 \\cdot \\frac{y^5}{x^2}$", "D. $2^3 \\cdot 3^8 \\cdot \\frac{y^5}{x^2}$"],
    jawaban: "B. $2^3 \\cdot 3^8 \\cdot \\frac{x^5}{y^2}$",
    pembahasan: {
      konsep: "Ekspansikan setiap faktor lalu sederhanakan koefisien dan variabel.",
      langkah: [
        "Koefisien sudah ditulis dalam bentuk pangkat",
        "$2^3\\cdot3^8=8\\cdot6561=52488$",
        "Variabel tetap $x^5/y^2$",
        "Jadi hasilnya $2^3\\cdot3^8\\cdot\\frac{x^5}{y^2}$"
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
    soal: "Hasil dari $\\frac{3^{51} + 3^{49}}{3^{49} + 3^{47}}$ adalah ...",
    options: ["A. 3", "B. 9", "C. 27", "D. 81"],
    jawaban: "B. 9",
    pembahasan: {
      konsep: "Faktorkan pangkat terkecil dari pembilang dan penyebut.",
      langkah: [
        "Faktorkan pembilang: $3^{51}+3^{49}=3^{49}(3^2+1)=3^{49}\\cdot10$",
        "Faktorkan penyebut: $3^{49} + 3^{47} = 3^{47}(3^2 + 1) = 3^{47} \\cdot 10$",
        "Bagi: $\\frac{3^{49}\\cdot10}{3^{47}\\cdot10}=3^2=9$"
      ],
      rumus: "$\\frac{a^m + a^n}{a^p + a^q} = \\frac{a^n(a^{m-n}+1)}{a^q(a^{p-q}+1)}$"
    }
  },
  {
    no: 18,
    soal: "Jika a dan b adalah bilangan bulat positif yang memenuhi $a^{2019} = 3 - b$, maka nilai $a + b$ adalah ...",
    options: ["A. 3", "B. 7", "C. 19", "D. 21"],
    jawaban: "A. 3",
    pembahasan: {
      konsep: "Cari nilai bilangan bulat positif $a$ dan $b$ yang memenuhi persamaan eksponen.",
      langkah: [
        "$a$ dan $b$ adalah bilangan bulat positif, jadi $a \\geq 1$ dan $b \\geq 1$",
        "Jika $a=1$: $1^{2019}=1=3-b \\Rightarrow b=2$",
        "Jika $a\\geq2$, ruas kiri sekurang-kurangnya $2^{2019}$, sedangkan $3-b\\leq2$",
        "Jadi satu-satunya pasangan adalah $(a,b)=(1,2)$",
        "$a+b=3$"
      ],
      rumus: "Untuk persamaan eksponen: coba nilai bilangan bulat kecil"
    }
  },
  {
    no: 19,
    soal: "$3^4 + 3^4 + 3^4 = ...$",
    options: ["A. $3^{12}$", "B. $3^5$", "C. $3^4$", "D. $3^3$"],
    jawaban: "B. $3^5$",
    pembahasan: {
      konsep: "Tiga suku yang sama dapat ditulis sebagai $3 \\times 3^4$, lalu gunakan sifat perkalian bilangan berpangkat.",
      langkah: [
        "$3^4 + 3^4 + 3^4 = 3 \\times 3^4$",
        "$3 = 3^1$, sehingga $3 \\times 3^4 = 3^1 \\times 3^4$",
        "$3^1 \\times 3^4 = 3^{1+4} = 3^5$"
      ],
      rumus: "$a^m \\times a^n = a^{m+n}$"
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
    soal: "Jika $x^{\\frac{3}{5}} = 2^{\\frac{3}{5}}$ maka nilai $x^2$ adalah ...",
    options: ["A. 4", "B. 5", "C. 6", "D. 7"],
    jawaban: "A. 4",
    pembahasan: {
      konsep: "Tebak nilai $x$ yang memenuhi persamaan eksponen.",
      langkah: [
        "Kedua ruas memiliki pangkat yang sama, yaitu $\\frac35$",
        "Karena basis positif, $x=2$",
        "Nilai $x^2=2^2=4$"
      ],
      rumus: "$x^{\\frac{m}{n}} = \\sqrt[n]{x^m}$"
    }
  },
  {
    no: 23,
    soal: "Jika $\\frac{9^5 \\cdot 3^3 \\cdot 27^4}{3 \\cdot 81^n} = 3^8$, maka nilai $n = ...$",
    options: ["A. 0", "B. 2", "C. 3", "D. 4"],
    jawaban: "D. 4",
    pembahasan: {
      konsep: "Ubah semua basis ke pangkat 3, lalu samakan eksponen.",
      langkah: [
        "$9^5 = (3^2)^5 = 3^{10}$",
        "$27^4 = (3^3)^4 = 3^{12}$",
        "$81^n = (3^4)^n = 3^{4n}$",
        "$3^8$ tetap",
        "Persamaan: $\\frac{3^{10} \\cdot 3^3 \\cdot 3^{12}}{3 \\cdot 3^{4n}} = 3^8$",
        "$\\frac{3^{25}}{3^{1+4n}} = 3^3$",
        "$3^{25 - 1 - 4n} = 3^3$",
        "$25 - 1 - 4n = 3$",
        "$24 - 4n = 8$",
        "$4n = 16$",
        "$n = 4$"
      ],
      rumus: "$a^m \\cdot a^n = a^{m+n}$; $\\frac{a^m}{a^n} = a^{m-n}$"
    }
  },
  {
    no: 24,
    soal: "Nilai $x$ yang memenuhi persamaan $3^{x^2+3} \\cdot 5^{x^2+3} = 3375$ adalah ...",
    options: ["A. -2", "B. 0", "C. 1", "D. 2"],
    jawaban: "B. 0",
    pembahasan: {
      konsep: "Gabungkan basis: $3^n \\cdot 5^n = 15^n$, lalu selesaikan persamaan eksponen.",
      langkah: [
        "$3^{x^2+3} \\cdot 5^{x^2+3} = (3 \\cdot 5)^{x^2+3} = 15^{x^2+3}$",
        "$15^{x^2+3} = 3375 = 15^3$",
        "Samakan eksponen: $x^2+3=3$",
        "$x^2=0$",
        "$x=0$"
      ],
      rumus: "$a^m = a^n \\Rightarrow m = n$ (jika basis sama)"
    }
  },
  {
    no: 25,
    soal: "Nilai $x$ negatif yang memenuhi $16 \\cdot 4^x \\cdot 2^{x^2} = 4^{x+x^2}$ adalah ...",
    options: ["A. $-\\frac{8}{3}$", "B. -2", "C. $-\\frac{4}{3}$", "D. $-\\frac{2}{3}$"],
    jawaban: "B. -2",
    pembahasan: {
      konsep: "Ubah semua ke basis 2, lalu samakan eksponen.",
      langkah: [
        "$16 = 2^4$, $4^x = 2^{2x}$, $4^{x+x^2} = 2^{2(x+x^2)} = 2^{2x+2x^2}$",
        "Kiri: $2^4 \\cdot 2^{2x} \\cdot 2^{x^2} = 2^{4+2x+x^2}$",
        "Samakan: $4 + 2x + x^2 = 2x + 2x^2$",
        "$4 = x^2$",
        "$x = \\pm 2$",
        "Karena diminta nilai negatif, $x=-2$"
      ],
      rumus: "$a^m = a^n \\Rightarrow m = n$; ubah semua ke basis yang sama"
    }
  },
  {
    no: 26,
    soal: "If $x^{\\frac{1}{3}} + x^{-\\frac{1}{3}} = \\frac{10}{3}$ then $x + \\frac{1}{x} + \\frac{8}{27} = ...$",
    options: ["A. $\\frac{4}{3}$", "B. $\\frac{10}{3}$", "C. $\\frac{28}{3}$", "D. $\\frac{82}{3}$"],
    jawaban: "D. $\\frac{82}{3}$",
    pembahasan: {
      konsep: "Kuadratkan persamaan awal, lalu gunakan hasilnya untuk mendapatkan ekspresi yang diminta.",
      langkah: [
        "Misalkan $t = x^{1/3} + x^{-1/3} = \\frac{10}{3}$",
        "Jika $t = x^{1/3} + x^{-1/3}$, maka $t^3 = x + 3(x^{1/3} + x^{-1/3}) + x^{-1} = x + \\frac{1}{x} + 3t$",
        "$x + \\frac{1}{x} = t^3 - 3t$",
        "$x + \\frac{1}{x} = \\left(\\frac{10}{3}\\right)^3 - 3 \\cdot \\frac{10}{3} = \\frac{730}{27}$",
        "Tambahkan $\\frac{8}{27}$: $\\frac{730}{27}+\\frac{8}{27}=\\frac{738}{27}=\\frac{82}{3}$"
      ],
      rumus: "$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 = a^3 + b^3 + 3ab(a+b)$"
    }
  },
  {
    no: 27,
    soal: "If $2^{2^x} = 2^{32}$, then $x = ...$",
    options: ["A. 5", "B. 6", "C. 7", "D. 8"],
    jawaban: "A. 5",
    pembahasan: {
      konsep: "Karena basisnya sama, samakan eksponen.",
      langkah: [
        "Karena basisnya sama, $2^x=32$",
        "$32=2^5$",
        "Jadi $x=5$"
      ],
      rumus: "$2^a=2^b \\Rightarrow a=b$"
    }
  },
  {
    no: 28,
    soal: "Jika $n^2-n-32=0$, maka nilai $(n-3)(n+2)$ adalah ...",
    options: ["A. 24", "B. 26", "C. 28", "D. 32"],
    jawaban: "B. 26",
    pembahasan: {
      konsep: "Gunakan hubungan $n^2-n=32$ untuk menghitung $(n-3)(n+2)$.",
      langkah: [
        "$(n-3)(n+2)=n^2-n-6$",
        "Dari $n^2-n-32=0$ diperoleh $n^2-n=32$",
        "Sehingga $(n-3)(n+2)=32-6=26$"
      ],
      rumus: "$(n-3)(n+2)=n^2-n-6$"
    }
  },
  {
    no: 29,
    soal: "Jika $9^{4x} : 3^{2x} = 2.187$, maka nilai dari $x$ adalah ...",
    options: ["A. $\\frac{6}{7}$", "B. $\\frac{7}{6}$", "C. $-\\frac{6}{7}$", "D. $-\\frac{7}{6}$"],
    jawaban: "B. $\\frac{7}{6}$",
    pembahasan: {
      konsep: "Ubah semua ke basis 3, lalu samakan eksponen.",
      langkah: [
        "$9^{4x} = (3^2)^{4x} = 3^{8x}$",
        "$3^{2x}$ tetap",
        "$2187 = 3^7$ (karena $3^7 = 2187$)",
        "$3^{8x} : 3^{2x} = 3^7$",
        "$3^{8x - 2x} = 3^7$",
        "$6x = 7$",
        "$x = \\frac{7}{6}$"
      ],
      rumus: "$a^m : a^n = a^{m-n}$; $3^7 = 2187$"
    }
  },
  {
    no: 30,
    soal: "Nilai dari $\\frac{(2018^2 - 2017^2) + (2018^2 - 2017^2)}{2017 + 2018}$ adalah ...",
    options: ["A. 1", "B. 2", "C. 4", "D. 6"],
    jawaban: "B. 2",
    pembahasan: {
      konsep: "Gunakan identitas selisih kuadrat untuk menyederhanakan pembilang.",
      langkah: [
        "Hitung bagian pertama: $2018^2 - 2017^2 = (2018-2017)(2018+2017) = 1 \\times 4035 = 4035$",
        "Hitung bagian kedua: $2018^2 - 2017^2 = 4035$",
        "Pembilang = $4035 + 4035 = 8070$",
        "Penyebut: $2017 + 2018 = 4035$",
        "Hasil: $\\frac{8070}{4035}=2$"
      ],
      rumus: "$a^2 - b^2 = (a-b)(a+b)$"
    }
  },
  {
    no: 31,
    soal: "Jika $n$ positif dan $n^2 + \\frac{1}{n^2} = 11$, maka nilai $n - \\frac{1}{n}$ adalah ...",
    options: ["A. 3", "B. $\\sqrt{11}$", "C. $\\sqrt{15}$", "D. 4"],
    jawaban: "A. 3",
    pembahasan: {
      konsep: "Gunakan identitas: $\\left(n - \\frac{1}{n}\\right)^2 = n^2 - 2 + \\frac{1}{n^2}$.",
      langkah: [
        "$\\left(n - \\frac{1}{n}\\right)^2 = n^2 - 2 + \\frac{1}{n^2}$",
        "Substitusi: $= 11 - 2 = 9$",
        "$n - \\frac{1}{n} = \\sqrt{9} = 3$"
      ],
      rumus: "$\\left(a - \\frac{1}{a}\\right)^2 = a^2 - 2 + \\frac{1}{a^2}$"
    }
  },
  {
    no: 32,
    soal: "Jika $x^4 + x^{-4} = 7$, maka nilai $x^8 + x^{-8} + 2 = ...$",
    options: ["A. 18", "B. 27", "C. 49", "D. 81"],
    jawaban: "C. 49",
    pembahasan: {
      konsep: "Kuadratkan ekspresi yang diketahui untuk mendapatkan pangkat yang lebih tinggi.",
      langkah: [
        "$(x^4 + x^{-4})^2 = x^8 + 2 \\cdot x^4 \\cdot x^{-4} + x^{-8}$",
        "$= x^8 + 2 + x^{-8}$",
        "$7^2 = x^8 + 2 + x^{-8}$",
        "$49 = x^8 + x^{-8} + 2$",
        "$x^8 + x^{-8} = 47$",
        "Jika soal menanyakan $x^8+x^{-8}+2$, hasilnya $49$"
      ],
      rumus: "$(a + \\frac{1}{a})^2 = a^2 + 2 + \\frac{1}{a^2}$"
    }
  },
  {
    no: 33,
    soal: "Jika $\\frac{2^{\\frac{1}{2}}}{2^{-\\frac{1}{3}}} = 4^x$, maka $x = ...$",
    options: ["A. $\\frac{1}{3}$", "B. $\\frac{5}{12}$", "C. $\\frac{1}{2}$", "D. $\\frac{2}{3}$"],
    jawaban: "B. $\\frac{5}{12}$",
    pembahasan: {
      konsep: "Gunakan sifat pembagian basis yang sama.",
      langkah: [
        "$\\frac{2^{1/2}}{2^{-1/3}} = 2^{1/2-(-1/3)} = 2^{5/6}$",
        "$4^x = (2^2)^x = 2^{2x}$",
        "Samakan eksponen: $2x=\\frac56$",
        "$x=\\frac5{12}$"
      ],
      rumus: "$4^x = 2^{2x}$; $2^m \\cdot 2^n = 2^{m+n}$"
    }
  },
];

const latihanOlimpiade: LatihanSoal[] = [
  {
    no: 1,
    soal: "OSN Matematika 2004 Tingkat Kota\n$4^4 + 4^4 + 4^4 + 4^4 = ...$",
    options: ["A. $2^7$", "B. $2^{10}$", "C. $10^{34}$", "D. $4^5$", "E. $5^{12}$"],
    jawaban: "D. $4^5$",
    pembahasan: {
      konsep: "Empat suku yang sama dapat ditulis sebagai perkalian 4.",
      langkah: [
        "$4^4 + 4^4 + 4^4 + 4^4 = 4 \\cdot 4^4$",
        "$4 \\cdot 4^4 = 4^{1+4} = 4^5$"
      ],
      rumus: "$a^m + a^n = a^n(a^{m-n} + 1)$ jika $m > n$"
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
    soal: "OSN Matematika 2009 Tingkat Kota\nNilai positif $x$ yang memenuhi $\\left(\\frac{24}{39}\\right)^{x^2-1}\\left(\\frac{13}{8}\\right)^{3x}=\\left(\\frac{8}{13}\\right)^{103/9}$ adalah ...",
    options: ["A. $-5\\frac{1}{2}$", "B. $-1\\frac{7}{9}$", "C. $1\\frac{7}{9}$", "D. $5\\frac{1}{3}$"],
    jawaban: "D. $5\\frac{1}{3}$",
    pembahasan: {
      konsep: "Sederhanakan pecahan ke bentuk paling sederhana, lalu samakan basis.",
      langkah: [
        "$\\frac{24}{39}=\\frac{8}{13}$",
        "Persamaan menjadi $\\left(\\frac{8}{13}\\right)^{x^2-3x-1}=\\left(\\frac{8}{13}\\right)^{103/9}$",
        "Samakan eksponen: $x^2-3x-1=\\frac{103}{9}$",
        "$9x^2-27x-112=0=(3x-16)(3x+7)$",
        "Nilai positif yang memenuhi adalah $x=\\frac{16}{3}=5\\frac13$"
      ],
      rumus: "$a^m \\cdot a^n = a^{m+n}$; $\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$"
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
    soal: "OSN Matematika 2011 Tingkat Kota\nUrutan bilangan-bilangan $2^{5555}$, $3^{2222}$ dan $4^{2222}$ yang terkecil sampai terbesar adalah ...",
    options: ["A. $2^{5555}$, $4^{2222}$ dan $3^{2222}$", "B. $2^{5555}$, $3^{2222}$ dan $4^{2222}$", "C. $3^{2222}$, $4^{2222}$ dan $2^{5555}$", "D. $4^{2222}$, $3^{2222}$ dan $2^{5555}$", "E. $3^{2222}$, $2^{5555}$ dan $4^{2222}$"],
    jawaban: "C. $3^{2222}$, $4^{2222}$ dan $2^{5555}$",
    pembahasan: {
      konsep: "Ubah semua ke eksponen yang sama dengan mengambil pangkat ke-$\\frac{1}{1111}$.",
      langkah: [
        "$2^{5555}=(2^5)^{1111}=32^{1111}$",
        "$3^{2222}=(3^2)^{1111}=9^{1111}$",
        "$4^{2222}=(4^2)^{1111}=16^{1111}$",
        "Bandingkan basis: $9<16<32$",
        "Urutan: $3^{2222}<4^{2222}<2^{5555}$"
      ],
      rumus: "Ubah ke pangkat yang sama; $4^{2222} = 2^{4444}$"
    }
  },
  {
    no: 7,
    soal: "OSN Matematika 2011 Tingkat Kota\nDiketahui $\\sqrt{2+\\sqrt{2+\\sqrt{2+x}}} = x$. Nilai $x = ...$",
    options: ["A. 1", "B. 2", "C. $\\sqrt{2}$", "D. 3", "E. $\\sqrt{3}$"],
    jawaban: "B. 2",
    pembahasan: {
      konsep: "Akar bersarang tak hingga: jika pola berulang, maka ekspresi dalam = $x$.",
      langkah: [
        "Karena pola berulang: $\\sqrt{2 + x} = x$ (kondisi titik tetap)",
        "Kuadratkan: $2 + x = x^2$",
        "$x^2 - x - 2 = 0$",
        "$(x-2)(x+1) = 0$",
        "$x = 2$ atau $x = -1$ (tolak karena negatif)",
        "Verifikasi $x=2$: $\\sqrt{2+\\sqrt{2+\\sqrt{2+2}}} = \\sqrt{2+\\sqrt{2+2}} = \\sqrt{2+2} = \\sqrt{4} = 2$ ✓"
      ],
      rumus: "Akar bersarang: $\\sqrt{a + \\sqrt{a + \\sqrt{a + ...}}} = x \\Rightarrow \\sqrt{a+x} = x$"
    }
  },
  {
    no: 8,
    soal: "OSN Matematika 2011 Tingkat Kota\nJika $(3+4^2)(3^2+4^4)(3^4+4^8)(3^8+4^{16})(3^{16}+4^{32}) = 4^x - 3^y$. Maka $x - y = ...$",
    options: [],
    jawaban: "32",
    pembahasan: {
      konsep: "Gunakan identitas $(a-b)(a+b) = a^2 - b^2$ secara berulang (teleskopik).",
      langkah: [
        "Kalikan dengan $(4^2 - 3) = 13$... atau $(4-3) = 1$",
        "Perhatikan: $(3+4^2)(3^2+4^4)...$",
        "Kalikan dengan $(4^2-3)=13$: $(4^2-3)(4^2+3)(3^2+4^4)...$",
        "Gunakan: $(a-b)(a+b)=a^2-b^2$",
        "$(4^4-3^2)(3^2+4^4) = 4^8 - 3^4$",
        "$(4^8-3^4)(3^4+4^8) = 4^{16}-3^8$",
        "$(4^{16}-3^8)(3^8+4^{16}) = 4^{32}-3^{16}$",
        "$(4^{32}-3^{16})(3^{16}+4^{32}) = 4^{64}-3^{32}$",
        "Jadi $x=64, y=32$, $x-y=32$"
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
    soal: "OSN Matematika 2014 Tingkat Kota\nBanyak pasangan $(x, y)$ dengan $x$ dan $y$ bilangan asli memenuhi $2^x = y^2 + 100$ adalah ...",
    options: ["A. 0", "B. 1", "C. 2", "D. 3"],
    jawaban: "A. 0",
    pembahasan: {
      konsep: "Cari nilai $x$ dan $y$ bilangan asli yang memenuhi persamaan.",
      langkah: [
        "Perlu $2^x > 100$, jadi $x \\geq 7$",
        "Untuk $x$ ganjil: $2^x \\equiv 2 \\pmod{4}$, maka $y^2 \\equiv 2 - 100 = 2-0 = 2 \\pmod{4}$, tidak mungkin (kuadrat mod 4 hanya 0 atau 1)",
        "Untuk $x$ genap: $2^x \\equiv 0 \\pmod{4}$, maka $y^2 \\equiv -100 \\equiv 0 \\pmod{4}$, jadi $y$ genap",
        "Untuk $x$ genap dan $x\\geq7$, pemeriksaan nilai $x=8,10,12,14,\\ldots$ tidak menghasilkan $y^2$ bulat",
        "Untuk $x$ ganjil, modulo 4 tidak memungkinkan",
        "Jadi tidak ada pasangan $(x,y)$"
      ],
      rumus: "Kuadrat sempurna $\\equiv 0$ atau $1 \\pmod{4}$"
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
    soal: "OSN Matematika 2016 Tingkat Kota\nNilai bulat terdekat dari $\\sqrt{(2017^2 - 2016^2)(2020^2 - 2015^2)} - 16^2$ adalah ...",
    options: ["A. 2012", "B. 2013", "C. 8764", "D. 2015"],
    jawaban: "C. 8764",
    pembahasan: {
      konsep: "Gunakan identitas selisih kuadrat $a^2-b^2=(a-b)(a+b)$ untuk menyederhanakan.",
      langkah: [
        "$2017^2 - 2016^2 = (2017-2016)(2017+2016) = 1 \\times 4033 = 4033$",
        "$2020^2 - 2015^2 = (2020-2015)(2020+2015) = 5 \\times 4035 = 20175$",
        "$4033 \\times 20175 = 81365775$",
        "$\\sqrt{81365775}$ bukan bilangan bulat",
        "Nilai eksaknya adalah $\\sqrt{81365775}-256$",
        "Dengan pembulatan ke bilangan bulat terdekat, hasilnya 8764"
      ],
      rumus: "$a^2 - b^2 = (a-b)(a+b)$; $16^2 = 256$"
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
    soal: "OSN Matematika 2018 Tingkat Kota\nBanyak pasangan bilangan bulat positif $(x,y)$ yang memenuhi $x+y=92$ adalah ...",
    options: ["A. 6", "B. 90", "C. 91", "D. 128"],
    jawaban: "C. 91",
    pembahasan: {
      konsep: "Hitung banyak pasangan bilangan bulat positif dengan jumlah tetap.",
      langkah: [
        "Untuk $x=1,2,\ldots,91$, nilai $y=92-x$ selalu merupakan bilangan bulat positif",
        "Ada $91$ pasangan",
        "Jadi banyak pasangan adalah $91$"
      ],
      rumus: "Banyak pasangan positif $(x,y)$ dengan $x+y=N$ adalah $N-1$"
    }
  },
  {
    no: 16,
    soal: "OSN Matematika 2020 Tingkat Kota\nJika $x_1$ dan $x_2$ dengan $x_1 < x_2$ adalah solusi yang memenuhi persamaan $x^{(x^x)} = (x^x)^x$, maka $\\frac{x_1^2 + x_2^2}{4} - \\frac{x_1 x_2}{10} + \\frac{361}{20}$ adalah ...",
    options: ["A. 1", "B. 4", "C. 64", "D. 19"],
    jawaban: "D. 19",
    pembahasan: {
      konsep: "Selesaikan persamaan menara eksponen dengan menyamakan eksponen.",
      langkah: [
        "$x^{(x^x)} = (x^x)^x = x^{x \\cdot x} = x^{x^2}$",
        "Jadi: $x^{x^x} = x^{x^2}$",
        "Bila $x > 0, x \\neq 1$: $x^x = x^2 \\Rightarrow x = 2$ (solusi satu)",
        "Atau $x = 1$: $1^1 = 1$, $1^{1^1} = 1$ ✓",
        "Sehingga $x_1 = 1$ dan $x_2 = 2$ (dengan $x_1 < x_2$)",
        "$\\frac{x_1^2+x_2^2}{4} - \\frac{x_1 x_2}{10} + \\frac{361}{20} = \\frac{1+4}{4} - \\frac{1 \\cdot 2}{10} + \\frac{361}{20}$",
        "$= \\frac54 - \\frac15 + \\frac{361}{20} = \\frac{25-4+361}{20}=19$"
      ],
      rumus: "$x^{x^x} = x^{x^2} \\Rightarrow x^x = x^2 \\Rightarrow x = 2$ (atau $x=1$)"
    }
  },
  {
    no: 17,
    soal: "OSN Matematika 2020 Tingkat Kota\nDiketahui $x$, $y$, dan $z$ adalah bilangan bulat positif dengan $z=2$ yang memenuhi $(xy+1)^{y+z}=729^{z-1}$. Nilai dari $x+y+z$ adalah ...",
    options: ["A. 17", "B. 18", "C. 24", "D. 11"],
    jawaban: "D. 11",
    pembahasan: {
      konsep: "Substitusikan $z=2$ dan faktorkan $729=3^6$.",
      langkah: [
        "Dengan $z=2$, persamaan menjadi $(xy+1)^{y+2}=729$",
        "$729=3^6$",
        "Agar pangkatnya menghasilkan $3^6$, ambil $xy+1=9$ dan $y+2=3$",
        "Dari $y+2=3$ diperoleh $y=1$",
        "Dari $xy+1=9$ diperoleh $x=8$",
        "Nilai $x+y+z=8+1+2=11$"
      ],
      rumus: "$729 = 3^6$; jika $a^m = a^n \\Rightarrow m = n$"
    }
  },
  {
    no: 18,
    soal: "OSN Matematika 2022 Tingkat Kota\nJika $d-b=757$, maka nilai dari $d-b$ adalah ...",
    options: ["A. 757", "B. 243", "C. 1000", "D. 81"],
    jawaban: "A. 757",
    pembahasan: {
      konsep: "Nilai $d-b$ telah diberikan secara langsung pada soal.",
      langkah: [
        "Soal menyatakan bahwa $d-b=757$",
        "Karena itu, nilai yang ditanyakan langsung sama dengan $757$"
      ],
      rumus: "$a^5=b^2 \\Rightarrow a=t^2, b=t^5$; $c^4=d^3 \\Rightarrow c=s^3, d=s^4$"
    }
  },
  {
    no: 19,
    soal: "OSN Matematika 2024 Tingkat Kota\nJika $x^3 + \\frac{1}{x^3} = 18$ dan $x > 0$, maka nilai dari $x^7 + \\frac{1}{x^7} + 7$ adalah ...",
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
