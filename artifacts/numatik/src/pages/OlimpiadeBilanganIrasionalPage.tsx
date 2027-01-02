import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { Trophy, ChevronDown, ChevronUp } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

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
  title: "MATERI - BILANGAN IRASIONAL (BENTUK AKAR)",
  sections: [
    { heading: "A. Definisi Bentuk Akar" },
    { heading: "B. Sifat-Sifat Bentuk Akar" },
    { heading: "C. Menyederhanakan Bentuk Akar" },
    { heading: "D. Bentuk Akar di dalam Akar" },
    { heading: "E. Merasionalkan Penyebut" },
    { heading: "F. Menyederhanakan Akar dalam Akar" },
    { heading: "G. Akar Tak Hingga" },
    { heading: "H. Operasi Hitung Bentuk Akar" },
  ]
};

// ─── Rich Materi Components ─────────────────────────────────────────────────

const MateriA = () => {
  const cards = [
    { sym: "√", label: "Tanda Akar",      cls: "text-cyan-300 bg-cyan-400/15 border-cyan-400/40" },
    { sym: "a",  label: "Bilangan Pokok", cls: "text-yellow-300 bg-yellow-400/15 border-yellow-400/40" },
    { sym: "n",  label: "Indeks Akar",    cls: "text-pink-300 bg-pink-400/15 border-pink-400/40" },
    { sym: "m",  label: "Pangkat",        cls: "text-green-300 bg-green-400/15 border-green-400/40" },
  ];
  return (
    <div className="mt-2 space-y-4">
      <div className="text-center p-4 rounded-xl bg-card/50 border border-white/10">
        <p className="text-xs text-white/50 mb-3">Hubungan bentuk akar dengan pangkat pecahan:</p>
        <BlockMath math="\sqrt[n]{a^m} = a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m" />
        <div className="mt-2 text-xs text-white/40">
          Untuk bilangan real: <InlineMath math="a \geq 0,\ m,n \in \mathbb{Z}_{>0}" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {cards.map((c, i) => {
          const [tc, bg, bc] = c.cls.split(' ');
          return (
            <div key={i} className={`rounded-xl border p-3 text-center ${bg} ${bc}`}>
              <div className={`text-xl font-bold font-mono mb-1 ${tc}`}>{c.sym}</div>
              <div className={`text-xs font-semibold leading-tight ${tc}`}>{c.label}</div>
            </div>
          );
        })}
      </div>
      <div className="space-y-2">
        {[
          { from: "\\sqrt[n]{a}",   to: "a^{\\frac{1}{n}}", cls: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10" },
          { from: "\\sqrt{a}",      to: "a^{\\frac{1}{2}}", cls: "text-blue-300 border-blue-400/30 bg-blue-400/10" },
          { from: "\\sqrt[3]{a^2}", to: "a^{\\frac{2}{3}}", cls: "text-purple-300 border-purple-400/30 bg-purple-400/10" },
        ].map((r, i) => (
          <div key={i} className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${r.cls.split(' ')[1]} ${r.cls.split(' ')[2]}`}>
            <span className={`text-sm font-mono ${r.cls.split(' ')[0]}`}><InlineMath math={r.from} /></span>
            <span className="text-white/40 text-lg">=</span>
            <span className={`text-sm font-mono font-bold ${r.cls.split(' ')[0]}`}><InlineMath math={r.to} /></span>
          </div>
        ))}
      </div>
    </div>
  );
};

const MateriB = () => {
  const sifat = [
    {
      no: 1, label: "Perkalian dalam Akar",
      formula: "\\sqrt[n]{a \\cdot b} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}",
      cond: "a,b \\geq 0,\\ n \\in \\mathbb{Z}_{>0}",
      ex: "\\sqrt{4 \\times 9} = \\sqrt{4} \\times \\sqrt{9} = 2 \\times 3 = 6",
      cls: "text-cyan-300 border-cyan-400/35 bg-cyan-400/10",
    },
    {
      no: 2, label: "Akar dalam Akar",
      formula: "\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[mn]{a}",
      cond: "a \\geq 0,\\ m,n \\in \\mathbb{Z}_{>0}",
      ex: "\\sqrt{\\sqrt[3]{a}} = \\sqrt[6]{a}",
      cls: "text-yellow-300 border-yellow-400/35 bg-yellow-400/10",
    },
    {
      no: 3, label: "Pembagian dalam Akar",
      formula: "\\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}}",
      cond: "a \\geq 0,\\ b > 0,\\ n \\in \\mathbb{Z}_{>0}",
      ex: "\\sqrt{\\frac{9}{4}} = \\frac{\\sqrt{9}}{\\sqrt{4}} = \\frac{3}{2}",
      cls: "text-green-300 border-green-400/35 bg-green-400/10",
    },
  ];
  return (
    <div className="mt-2 space-y-3">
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
            <div className="flex items-center gap-2 text-xs">
              <span className="text-white/40">Syarat:</span>
              <span className="text-white/60"><InlineMath math={s.cond} /></span>
            </div>
            <div className="text-xs text-white/50 mt-1">Contoh: <InlineMath math={s.ex} /></div>
          </div>
        );
      })}
    </div>
  );
};

const MateriC = () => {
  const steps = [
    { label: "Faktorkan bilangan", desc: "Temukan faktor kuadrat sempurna terbesar", cls: "text-blue-300 bg-blue-400/15 border-blue-400/40" },
    { label: "Pisahkan faktor", desc: "Gunakan sifat √(a·b) = √a · √b", cls: "text-yellow-300 bg-yellow-400/15 border-yellow-400/40" },
    { label: "Tarik ke luar akar", desc: "Faktor kuadrat sempurna keluar sebagai akarnya", cls: "text-green-300 bg-green-400/15 border-green-400/40" },
  ];
  const examples = [
    {
      title: "Contoh 1 (angka)",
      steps2: [
        { expr: "\\sqrt{72}", arrow: false },
        { expr: "\\sqrt{36 \\cdot 2}", arrow: true },
        { expr: "6\\sqrt{2}", arrow: true },
      ],
      cls: "border-cyan-400/30 bg-cyan-400/10",
    },
    {
      title: "Contoh 2 (variabel)",
      steps2: [
        { expr: "\\sqrt{150x^2y^5}", arrow: false },
        { expr: "\\sqrt{25 \\cdot 6 \\cdot x^2 \\cdot y^4 \\cdot y}", arrow: true },
        { expr: "5xy^2\\sqrt{6y}", arrow: true },
      ],
      cls: "border-purple-400/30 bg-purple-400/10",
    },
  ];
  return (
    <div className="mt-2 space-y-4">
      <p className="text-xs text-white/55">
        Pada contoh variabel ini diasumsikan <InlineMath math="x,y \geq 0" />; secara umum <InlineMath math="\sqrt{x^2}=|x|" />.
      </p>
      <div className="grid grid-cols-3 gap-2">
        {steps.map((s, i) => {
          const [tc, bg, bc] = s.cls.split(' ');
          return (
            <div key={i} className={`rounded-xl border p-2 text-center ${bg} ${bc}`}>
              <div className={`w-5 h-5 rounded-full ${bg} ${bc} border flex items-center justify-center text-xs font-bold ${tc} mx-auto mb-1`}>{i+1}</div>
              <div className={`text-xs font-semibold mb-0.5 ${tc}`}>{s.label}</div>
              <div className="text-xs text-white/45 leading-tight">{s.desc}</div>
            </div>
          );
        })}
      </div>
      {examples.map((ex, i) => (
        <div key={i} className={`rounded-xl border p-3 ${ex.cls.split(' ')[0]} ${ex.cls.split(' ')[1]}`}>
          <div className="text-xs font-bold text-white/70 mb-2">{ex.title}</div>
          <div className="flex items-center gap-2 flex-wrap text-sm">
            {ex.steps2.map((st, j) => (
              <span key={j} className="flex items-center gap-1">
                {st.arrow && <span className="text-white/40 text-xs">→</span>}
                <span className={j === ex.steps2.length - 1 ? "font-bold text-white" : "text-white/75"}>
                  <InlineMath math={st.expr} />
                </span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const MateriD = () => {
  const examples = [
    {
      label: "a",
      steps: [
        "\\sqrt[4]{\\sqrt[3]{x^5}}",
        "\\sqrt[4 \\times 3]{x^5}",
        "\\sqrt[12]{x^5}",
      ],
      cls: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
    },
    {
      label: "b",
      steps: [
        "\\sqrt[3]{\\sqrt{m^2}}",
        "\\sqrt[3 \\times 2]{m^2}",
        "\\sqrt[6]{m^2}",
        "m^{\\frac{2}{6}}",
        "\\sqrt[3]{m}",
      ],
      cls: "text-yellow-300 border-yellow-400/30 bg-yellow-400/10",
    },
  ];
  return (
    <div className="mt-2 space-y-4">
      <div className="text-center p-3 rounded-xl bg-card/50 border border-white/10">
        <p className="text-xs text-white/50 mb-2">Aturan umum:</p>
        <BlockMath math="\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}" />
        <p className="text-xs text-white/45">
          Untuk <InlineMath math="a \geq 0" /> dan indeks <InlineMath math="m,n \in \mathbb{Z}_{>0}" />.
        </p>
      </div>
      <p className="text-xs text-white/55">
        Contoh variabel di bawah ini berlaku untuk <InlineMath math="x,m \geq 0" />.
      </p>
      {examples.map((ex, i) => {
        const [tc, bc, bgc] = ex.cls.split(' ');
        return (
          <div key={i} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className={`text-xs font-bold mb-3 ${tc}`}>Contoh {ex.label}:</div>
            <div className="flex items-center gap-2 flex-wrap text-sm">
              {ex.steps.map((st, j) => (
                <span key={j} className="flex items-center gap-1">
                  {j > 0 && <span className="text-white/35 text-xs">=</span>}
                  <span className={j === ex.steps.length - 1 ? `font-bold ${tc}` : "text-white/75"}>
                    <InlineMath math={st} />
                  </span>
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MateriE = () => {
  const cases = [
    {
      title: "Penyebut akar tunggal",
      before: "\\frac{5}{\\sqrt{a}}",
      multiply: "\\frac{\\sqrt{a}}{\\sqrt{a}}",
      after: "\\frac{5\\sqrt{a}}{a}",
      note: "Kalikan dengan \\frac{\\sqrt{a}}{\\sqrt{a}}",
      cls: "text-cyan-300 border-cyan-400/35 bg-cyan-400/10",
    },
    {
      title: "Penyebut jumlah dua akar",
      before: "\\frac{a}{\\sqrt{b}+\\sqrt{c}}",
      multiply: "\\frac{\\sqrt{b}-\\sqrt{c}}{\\sqrt{b}-\\sqrt{c}}",
      after: "\\frac{a(\\sqrt{b}-\\sqrt{c})}{b-c}",
      note: "Konjugat: ubah + menjadi −",
      cls: "text-yellow-300 border-yellow-400/35 bg-yellow-400/10",
    },
    {
      title: "Penyebut selisih dua akar",
      before: "\\frac{a}{\\sqrt{b}-\\sqrt{c}}",
      multiply: "\\frac{\\sqrt{b}+\\sqrt{c}}{\\sqrt{b}+\\sqrt{c}}",
      after: "\\frac{a(\\sqrt{b}+\\sqrt{c})}{b-c}",
      note: "Konjugat: ubah − menjadi +",
      cls: "text-pink-300 border-pink-400/35 bg-pink-400/10",
    },
  ];
  return (
    <div className="mt-2 space-y-3">
      <div className="p-3 rounded-xl bg-card/50 border border-white/10 text-xs text-white/60 text-center">
        Tujuan: menghilangkan bentuk akar dari penyebut dengan mengalikan <span className="text-white font-semibold">konjugat</span>
      </div>
      <p className="text-xs text-white/55">
        Syarat: <InlineMath math="a>0" /> pada akar tunggal; untuk pasangan akar, <InlineMath math="b,c \geq 0,\ b \neq c" />.
      </p>
      {cases.map((c, i) => {
        const [tc, bc, bgc] = c.cls.split(' ');
        return (
          <div key={i} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className={`text-xs font-bold mb-2 ${tc}`}>{c.title}</div>
            <div className="flex items-center gap-2 text-sm flex-wrap">
              <InlineMath math={c.before} />
              <span className="text-white/40">×</span>
              <InlineMath math={c.multiply} />
              <span className="text-white/40">=</span>
              <span className={`font-bold ${tc}`}><InlineMath math={c.after} /></span>
            </div>
            <div className={`text-xs mt-2 ${tc} opacity-75`}>{c.note}</div>
          </div>
        );
      })}
    </div>
  );
};

const MateriF = () => {
  const formulas = [
    {
      label: "Identitas dasar",
      formula: "(\\sqrt{a}+\\sqrt{b})^2 = a + b + 2\\sqrt{ab}",
      cls: "text-cyan-300 border-cyan-400/35 bg-cyan-400/10",
    },
    {
      label: "Akar penjumlahan",
      formula: "\\sqrt{a + b + 2\\sqrt{ab}} = \\sqrt{a} + \\sqrt{b}",
      cls: "text-green-300 border-green-400/35 bg-green-400/10",
    },
    {
      label: "Akar pengurangan",
      formula: "\\sqrt{a + b - 2\\sqrt{ab}} = \\sqrt{a} - \\sqrt{b}",
      note: "(dengan a \\geq b \\geq 0)",
      cls: "text-pink-300 border-pink-400/35 bg-pink-400/10",
    },
  ];
  const examples = [
    {
      from: "\\sqrt{7+2\\sqrt{10}}",
      middle: "\\sqrt{5+2+2\\sqrt{5 \\cdot 2}}",
      to: "\\sqrt{5}+\\sqrt{2}",
      cls: "text-yellow-300 border-yellow-400/30 bg-yellow-400/10",
    },
    {
      from: "\\sqrt{8-4\\sqrt{3}}",
      middle: "\\sqrt{6+2-2\\sqrt{6 \\cdot 2}}",
      to: "\\sqrt{6}-\\sqrt{2}",
      cls: "text-orange-300 border-orange-400/30 bg-orange-400/10",
    },
  ];
  return (
    <div className="mt-2 space-y-3">
      <p className="text-xs text-white/55">
        Pada dua identitas pertama, <InlineMath math="a,b\geq0" />. Pada identitas pengurangan, <InlineMath math="a\geq b\geq0" />.
      </p>
      {formulas.map((f, i) => {
        const [tc, bc, bgc] = f.cls.split(' ');
        return (
          <div key={i} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className={`text-xs font-bold mb-2 ${tc}`}>{f.label}</div>
            <div className="bg-card/50 rounded-lg px-3 py-2 text-sm"><InlineMath math={f.formula} /></div>
            {f.note && <div className="text-xs text-white/45 mt-1">{f.note}</div>}
          </div>
        );
      })}
      <div className="text-xs font-bold text-white/60 mt-1">Contoh:</div>
      {examples.map((e, i) => {
        const [tc, bc, bgc] = e.cls.split(' ');
        return (
          <div key={i} className={`flex items-center gap-2 flex-wrap text-sm rounded-xl border px-4 py-3 ${bc} ${bgc}`}>
            <InlineMath math={e.from} />
            <span className="text-white/40">=</span>
            <InlineMath math={e.middle} />
            <span className="text-white/40">=</span>
            <span className={`font-bold ${tc}`}><InlineMath math={e.to} /></span>
          </div>
        );
      })}
    </div>
  );
};

const MateriG = () => {
  const types = [
    {
      title: "Tipe Perkalian Berulang",
      form: "x = \\sqrt{a \\cdot \\sqrt{a \\cdot \\sqrt{a \\cdots}}}",
      steps: [
        { label: "Karena pola berulang:", expr: "x = \\sqrt{ax}" },
        { label: "Kuadratkan kedua ruas:", expr: "x^2 = ax" },
        { label: "Faktorkan:", expr: "x(x - a) = 0" },
        { label: "Solusi positif:", expr: "x = a" },
      ],
      cls: "text-cyan-300 border-cyan-400/35 bg-cyan-400/10",
    },
    {
      title: "Tipe Penjumlahan Berulang",
      form: "x = \\sqrt{a + \\sqrt{a + \\sqrt{a + \\cdots}}}",
      steps: [
        { label: "Karena pola berulang:", expr: "x = \\sqrt{a + x}" },
        { label: "Kuadratkan kedua ruas:", expr: "x^2 = a + x" },
        { label: "Susun persamaan kuadrat:", expr: "x^2 - x - a = 0" },
        { label: "Gunakan rumus ABC untuk mencari x > 0" },
      ],
      cls: "text-yellow-300 border-yellow-400/35 bg-yellow-400/10",
    },
  ];
  return (
    <div className="mt-2 space-y-4">
      {types.map((t, i) => {
        const [tc, bc, bgc] = t.cls.split(' ');
        return (
          <div key={i} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className={`text-xs font-bold mb-2 ${tc}`}>{t.title}</div>
            <div className="bg-card/50 rounded-lg px-3 py-2 mb-3 text-sm"><InlineMath math={t.form} /></div>
            {i === 0 && <p className="mb-3 text-xs text-white/55">Untuk <InlineMath math="a>0" />, nilai akar tak hingga positif memenuhi <InlineMath math="x=a" />; akar <InlineMath math="x=0" /> bukan nilai positif yang dimaksud.</p>}
            <div className="space-y-1.5">
              {t.steps.map((s, j) => (
                <div key={j} className="flex items-start gap-2">
                  <span className={`shrink-0 text-xs font-bold ${tc}`}>{j + 1}.</span>
                  <span className="text-xs text-white/65">
                    {s.label}
                    {'expr' in s && <> <span className={`font-semibold ${tc}`}><InlineMath math={s.expr} /></span></>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MateriH = () => {
  const ops = [
    {
      title: "Penjumlahan / Pengurangan",
      note: "Hanya bentuk akar sejenis yang bisa dijumlah/dikurangi!",
      formula: "b\\sqrt[m]{a} \\pm c\\sqrt[m]{a} = (b \\pm c)\\sqrt[m]{a}",
      example: { expr: "4\\sqrt{8} + 5\\sqrt{18}", steps: ["= 8\\sqrt{2} + 15\\sqrt{2}", "= 23\\sqrt{2}"] },
      cls: "text-blue-300 border-blue-400/35 bg-blue-400/10",
    },
    {
      title: "Perkalian",
      note: "Untuk n bilangan bulat positif; jika n genap, a,b harus tidak negatif.",
      formula: "\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{ab}",
      example: { expr: "\\sqrt{3} \\cdot \\sqrt{12}", steps: ["= \\sqrt{36}", "= 6"] },
      cls: "text-green-300 border-green-400/35 bg-green-400/10",
    },
    {
      title: "Pembagian",
      note: "Untuk n bilangan bulat positif dan b tidak nol; jika n genap, a,b harus tidak negatif.",
      formula: "\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\frac{a}{b}}",
      example: { expr: "\\frac{\\sqrt{18}}{\\sqrt{2}}", steps: ["= \\sqrt{\\frac{18}{2}}", "= \\sqrt{9} = 3"] },
      cls: "text-pink-300 border-pink-400/35 bg-pink-400/10",
    },
  ];
  return (
    <div className="mt-2 space-y-3">
      {ops.map((op) => {
        const [tc, bc, bgc] = op.cls.split(' ');
        return (
          <div key={op.title} className={`rounded-xl border p-3 ${bc} ${bgc}`}>
            <div className={`text-xs font-bold mb-1 ${tc}`}>{op.title}</div>
            {op.note && <div className="text-xs text-white/45 mb-2">{op.note}</div>}
            <div className="bg-card/50 rounded-lg px-3 py-2 mb-2 text-sm"><InlineMath math={op.formula} /></div>
            <div className="bg-card/30 rounded-lg px-3 py-2 text-xs space-y-0.5">
              <div className="text-white/60">Contoh: <InlineMath math={op.example.expr} /></div>
              {op.example.steps.map((s, j) => (
                <div key={j} className={j === op.example.steps.length - 1 ? `font-bold ${tc}` : "text-white/50"}>
                  <InlineMath math={s} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MATERI_COMPONENTS = [
  <MateriA />, <MateriB />, <MateriC />, <MateriD />,
  <MateriE />, <MateriF />, <MateriG />, <MateriH />,
];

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
    soal: "Nilai dari $7^{\\frac{2}{3}}$ adalah ...",
    options: ["A. $\\sqrt[3]{7^2}$", "B. $\\sqrt[2]{7^3}$", "C. $\\sqrt[3]{7}^2$", "D. $\\sqrt[2]{7}^3$"],
    jawaban: "A. $\\sqrt[3]{7^2}$",
    pembahasan: {
      konsep: "Pangkat pecahan $a^{m/n}$ setara dengan akar ke-$n$ dari $a^m$.",
      langkah: [
        "$7^{\\frac{2}{3}} = \\sqrt[3]{7^2}$ berdasarkan definisi pangkat pecahan"
      ],
      rumus: "$a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$"
    }
  },
  {
    no: 2,
    soal: "Bentuk akar dari $6^{\\frac{1}{3}-2}$ adalah ...",
    options: ["A. $\\frac{\\sqrt[3]{6}}{6^6}$", "B. $\\frac{1}{6\\sqrt[3]{36}}$", "C. $\\frac{1}{36\\sqrt[3]{6}}$", "D. $\\sqrt[3]{6} \\cdot 36$"],
    jawaban: "B. $\\frac{1}{6\\sqrt[3]{36}}$",
    pembahasan: {
      konsep: "Pangkat negatif berarti resiprokal; pecahan pangkat diubah ke bentuk akar.",
      langkah: [
        "$6^{\\frac{1}{3}-2} = 6^{\\frac{1-6}{3}} = 6^{-\\frac{5}{3}}$",
        "$= \\frac{1}{6^{\\frac{5}{3}}} = \\frac{1}{6^{1+\\frac{2}{3}}} = \\frac{1}{6 \\cdot 6^{\\frac{2}{3}}}$",
        "$= \\frac{1}{6 \\cdot \\sqrt[3]{6^2}} = \\frac{1}{6\\sqrt[3]{36}}$"
      ],
      rumus: "$a^{-n} = \\frac{1}{a^n}$; $a^{m/n} = \\sqrt[n]{a^m}$"
    }
  },
  {
    no: 3,
    soal: "$\\sqrt{250} = ...$",
    options: ["A. $\\sqrt{10}$", "B. $3\\sqrt{10}$", "C. $5\\sqrt{10}$", "D. $10\\sqrt{10}$"],
    jawaban: "C. $5\\sqrt{10}$",
    pembahasan: {
      konsep: "Sederhanakan akar dengan memfaktorkan bilangan kuadrat sempurna.",
      langkah: [
        "Faktorkan: $250 = 25 \\times 10$",
        "$\\sqrt{250} = \\sqrt{25 \\times 10} = \\sqrt{25} \\times \\sqrt{10} = 5\\sqrt{10}$"
      ],
      rumus: "$\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}$"
    }
  },
  {
    no: 4,
    soal: "Untuk $x,y \\geq 0$, bentuk sederhana dari $\\sqrt{150x^2y^5}$ adalah ...",
    options: ["A. $5xy^2\\sqrt{7y}$", "B. $5xy^2\\sqrt{6y}$", "C. $5x^2y\\sqrt{6y}$", "D. $5x^2y\\sqrt{7y}$"],
    jawaban: "B. $5xy^2\\sqrt{6y}$",
    pembahasan: {
      konsep: "Pisahkan faktor kuadrat sempurna dari dalam tanda akar. Syarat $x,y \\geq 0$ membuat $\\sqrt{x^2}=x$.",
      langkah: [
        "$150 = 25 \\times 6$, $x^2$ kuadrat sempurna, $y^5 = y^4 \\times y$",
        "$\\sqrt{150x^2y^5} = \\sqrt{25 \\cdot 6 \\cdot x^2 \\cdot y^4 \\cdot y}$",
        "$= \\sqrt{25} \\cdot \\sqrt{x^2} \\cdot \\sqrt{y^4} \\cdot \\sqrt{6y}$",
        "$= 5 \\cdot x \\cdot y^2 \\cdot \\sqrt{6y} = 5xy^2\\sqrt{6y}$"
      ],
      rumus: "$\\sqrt{a^2} = a$ (untuk $a \\geq 0$); $\\sqrt{y^4} = y^2$"
    }
  },
  {
    no: 5,
    soal: "Untuk $a \\geq 0$, bentuk sederhana dari $\\sqrt[2]{a} \\cdot \\sqrt[3]{a}$ adalah ...",
    options: ["A. $\\sqrt[6]{a^3}$", "B. $\\sqrt[6]{a^4}$", "C. $\\sqrt[6]{a^5}$", "D. $\\sqrt[6]{a^7}$"],
    jawaban: "C. $\\sqrt[6]{a^5}$",
    pembahasan: {
      konsep: "Ubah ke pangkat pecahan, jumlahkan eksponen, lalu ubah kembali ke bentuk akar.",
      langkah: [
        "$\\sqrt[2]{a} = a^{\\frac{1}{2}}$, $\\sqrt[3]{a} = a^{\\frac{1}{3}}$",
        "$a^{\\frac{1}{2}} \\cdot a^{\\frac{1}{3}} = a^{\\frac{1}{2}+\\frac{1}{3}} = a^{\\frac{3+2}{6}} = a^{\\frac{5}{6}}$",
        "$a^{\\frac{5}{6}} = \\sqrt[6]{a^5}$"
      ],
      rumus: "$a^m \\cdot a^n = a^{m+n}$; $a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$"
    }
  },
  {
    no: 6,
    soal: "Untuk $x \\geq 0$, nilai dari $\\sqrt[3]{x^{12}} \\cdot \\sqrt{x^6}$ adalah ...",
    options: ["A. $x^6$", "B. $x^7$", "C. $x^8$", "D. $x^{10}$"],
    jawaban: "B. $x^7$",
    pembahasan: {
      konsep: "Ubah setiap bentuk akar ke pangkat pecahan. Syarat $x \\geq 0$ memastikan bentuknya langsung menjadi pangkat bulat.",
      langkah: [
        "$\\sqrt[3]{x^{12}} = x^4$",
        "$\\sqrt{x^6} = x^3$ karena $x \\geq 0$",
        "$x^4 \\cdot x^3 = x^{4+3} = x^7$"
      ],
      rumus: "$\\sqrt[3]{x^{12}}=x^4$ dan $\\sqrt{x^6}=|x^3|$"
    }
  },
  {
    no: 7,
    soal: "Untuk $x,y>0$, $x^{\\frac{1}{3}}y^{\\frac{1}{2}}\\left(\\frac{y^{\\frac{1}{4}}}{x^{\\frac{1}{2}}}\\right)^{-1} \\div \\left(\\frac{x^{\\frac{2}{3}}}{y^{\\frac{1}{3}}}\\right)=...$",
    options: ["A. $x^{\\frac{1}{6}}y^{\\frac{7}{12}}$", "B. $x^{\\frac{17}{4}}y^{\\frac{1}{12}}$", "C. $x^{\\frac{1}{6}}y^{\\frac{1}{12}}$", "D. $xy$"],
    jawaban: "A. $x^{\\frac{1}{6}}y^{\\frac{7}{12}}$",
    pembahasan: {
      konsep: "Hitung eksponen $x$ dan $y$ secara terpisah dengan menerapkan sifat pembagian dan perkalian eksponen.",
      langkah: [
        "Pangkat $-1$ membalik pecahan: $\\left(\\frac{y^{1/4}}{x^{1/2}}\\right)^{-1}=x^{1/2}y^{-1/4}$.",
        "Pembagian dengan $\\frac{x^{2/3}}{y^{1/3}}$ sama dengan mengalikan $x^{-2/3}y^{1/3}$.",
        "Eksponen $x$: $\\frac{1}{3}+\\frac{1}{2}-\\frac{2}{3}=\\frac{1}{6}$.",
        "Eksponen $y$: $\\frac{1}{2}-\\frac{1}{4}+\\frac{1}{3}=\\frac{7}{12}$.",
        "Hasilnya $x^{1/6}y^{7/12}$, yaitu pilihan A."
      ],
      rumus: "$\\frac{a^m}{a^n} = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^m \\cdot a^n = a^{m+n}$"
    }
  },
  {
    no: 8,
    soal: "$\\sqrt{12} + \\sqrt{27} - 4\\sqrt{3} = ...$",
    options: ["A. $10\\sqrt{3}$", "B. $5\\sqrt{3}$", "C. $\\sqrt{3}$", "D. $-5\\sqrt{3}$"],
    jawaban: "C. $\\sqrt{3}$",
    pembahasan: {
      konsep: "Sederhanakan masing-masing akar agar sejenis, lalu operasikan koefisiennya.",
      langkah: [
        "$\\sqrt{12} = \\sqrt{4 \\times 3} = 2\\sqrt{3}$",
        "$\\sqrt{27} = \\sqrt{9 \\times 3} = 3\\sqrt{3}$",
        "Substitusi: $2\\sqrt{3} + 3\\sqrt{3} - 4\\sqrt{3}$",
        "$= (2+3-4)\\sqrt{3} = \\sqrt{3}$"
      ],
      rumus: "$b\\sqrt{a} \\pm c\\sqrt{a} = (b \\pm c)\\sqrt{a}$"
    }
  },
  {
    no: 9,
    soal: "$\\sqrt{8} - \\sqrt{50} + 3\\sqrt{2} + \\sqrt{32} = ...$",
    options: ["A. $6\\sqrt{2}$", "B. $4\\sqrt{2}$", "C. $2\\sqrt{2}$", "D. $\\sqrt{2}$"],
    jawaban: "B. $4\\sqrt{2}$",
    pembahasan: {
      konsep: "Sederhanakan masing-masing akar, lalu jumlahkan koefisien yang sejenis.",
      langkah: [
        "$\\sqrt{8} = 2\\sqrt{2}$",
        "$\\sqrt{50} = 5\\sqrt{2}$",
        "$\\sqrt{32} = 4\\sqrt{2}$",
        "Jumlah: $2\\sqrt{2} - 5\\sqrt{2} + 3\\sqrt{2} + 4\\sqrt{2}$",
        "$= (2-5+3+4)\\sqrt{2} = 4\\sqrt{2}$"
      ],
      rumus: "$\\sqrt{8} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$; $\\sqrt{50} = 5\\sqrt{2}$; $\\sqrt{32} = 4\\sqrt{2}$"
    }
  },
  {
    no: 10,
    soal: "Nilai dari $2\\sqrt{8} \\times \\sqrt{9} - \\frac{1}{2}\\sqrt{50} + \\sqrt{216} : \\sqrt{3} = ...$",
    options: ["A. $14\\sqrt{2}$", "B. $14\\sqrt{3}$", "C. $15,5\\sqrt{2}$", "D. $13\\sqrt{3}$"],
    jawaban: "C. $15,5\\sqrt{2}$",
    pembahasan: {
      konsep: "Sederhanakan setiap suku: perkalian dan pembagian dikerjakan sebelum penjumlahan.",
      langkah: [
        "$2\\sqrt{8} \\times \\sqrt{9} = 2 \\times 2\\sqrt{2} \\times 3 = 12\\sqrt{2}$",
        "$\\frac{1}{2}\\sqrt{50} = \\frac{1}{2} \\times 5\\sqrt{2} = \\frac{5\\sqrt{2}}{2}$",
        "$\\sqrt{216} : \\sqrt{3} = \\sqrt{\\frac{216}{3}} = \\sqrt{72} = 6\\sqrt{2}$",
        "$12\\sqrt{2} - \\frac{5}{2}\\sqrt{2} + 6\\sqrt{2} = (12 - 2,5 + 6)\\sqrt{2} = 15,5\\sqrt{2}$"
      ],
      rumus: "$\\sqrt{216} = \\sqrt{36 \\times 6} = 6\\sqrt{6}$... $\\sqrt{216} : \\sqrt{3} = \\sqrt{72} = 6\\sqrt{2}$"
    }
  },
  {
    no: 11,
    soal: "Hasil dari $(\\sqrt{2}-3)^2$ adalah ...",
    options: ["A. $11-6\\sqrt{2}$", "B. $7 - 4\\sqrt{3}$", "C. $1 - 2\\sqrt{3}$", "D. $-4\\sqrt{3}$"],
    jawaban: "A. $11-6\\sqrt{2}$",
    pembahasan: {
      konsep: "Ekspansikan kuadrat binomial menggunakan $(a-b)^2 = a^2 - 2ab + b^2$.",
      langkah: [
        "$(\\sqrt{2}-3)^2 = (\\sqrt{2})^2 - 2 \\cdot \\sqrt{2} \\cdot 3 + 3^2$",
        "$= 2 - 6\\sqrt{2} + 9 = 11 - 6\\sqrt{2}$",
        "Jadi, hasilnya $11-6\\sqrt{2}$, yaitu pilihan A."
      ],
      rumus: "$(a-b)^2 = a^2 - 2ab + b^2$"
    }
  },
  {
    no: 12,
    soal: "$3(\\sqrt{7}-\\sqrt{3})+2(\\sqrt{3}-2\\sqrt{7})=...$",
    options: ["A. $\\sqrt{3}+\\sqrt{7}$", "B. $-\\sqrt{3}-\\sqrt{7}$", "C. $\\sqrt{7}-\\sqrt{3}$", "D. $\\sqrt{3}-\\sqrt{7}$"],
    jawaban: "B. $-\\sqrt{3}-\\sqrt{7}$",
    pembahasan: {
      konsep: "Distribusikan koefisien, lalu kelompokkan suku akar sejenis.",
      langkah: [
        "$3(\\sqrt{7}-\\sqrt{3})+2(\\sqrt{3}-2\\sqrt{7})$",
        "$=3\\sqrt{7}-3\\sqrt{3}+2\\sqrt{3}-4\\sqrt{7}$",
        "$=(3-4)\\sqrt{7}+(-3+2)\\sqrt{3}$",
        "$=-\\sqrt{7}-\\sqrt{3}$, yaitu pilihan B."
      ],
      rumus: "$a\\sqrt{b}+c\\sqrt{b}=(a+c)\\sqrt{b}$"
    }
  },
  {
    no: 13,
    soal: "$\\frac{\\sqrt{10}}{\\sqrt{5}} = ...$",
    options: ["A. $\\sqrt{10} \\cdot \\sqrt{5}$", "B. $5\\sqrt{5}$", "C. $3\\sqrt{5}$", "D. $\\sqrt{2}$"],
    jawaban: "D. $\\sqrt{2}$",
    pembahasan: {
      konsep: "Pembagian bentuk akar: $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$.",
      langkah: [
        "$\\frac{\\sqrt{10}}{\\sqrt{5}} = \\sqrt{\\frac{10}{5}} = \\sqrt{2}$"
      ],
      rumus: "$\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$"
    }
  },
  {
    no: 14,
    soal: "Bentuk sederhana dari $\\frac{9}{2\\sqrt{2}}$ adalah...",
    options: ["A. $\\frac{9\\sqrt{2}}{2}$", "B. $\\frac{9\\sqrt{2}}{4}$", "C. $\\frac{9\\sqrt{2}}{8}$", "D. $9\\sqrt{2}$"],
    jawaban: "B. $\\frac{9\\sqrt{2}}{4}$",
    pembahasan: {
      konsep: "Rasionalkan penyebut dengan mengalikan pembilang dan penyebut dengan $\\sqrt{2}$.",
      langkah: [
        "$\\frac{9}{2\\sqrt{2}} = \\frac{9}{2\\sqrt{2}} \\times \\frac{\\sqrt{2}}{\\sqrt{2}}$",
        "$= \\frac{9\\sqrt{2}}{2 \\times 2} = \\frac{9\\sqrt{2}}{4}$"
      ],
      rumus: "$\\frac{a}{b\\sqrt{c}} = \\frac{a\\sqrt{c}}{bc}$"
    }
  },
  {
    no: 15,
    soal: "$\\frac{\\sqrt{3}}{\\sqrt{2}} = ...$",
    options: ["A. $\\frac{\\sqrt{3}}{2}$", "B. $\\frac{3}{\\sqrt{2}}$", "C. $\\frac{1}{2}\\sqrt{6}$", "D. $\\frac{1}{3}\\sqrt{6}$"],
    jawaban: "C. $\\frac{1}{2}\\sqrt{6}$",
    pembahasan: {
      konsep: "Rasionalkan penyebut dengan mengalikan $\\frac{\\sqrt{2}}{\\sqrt{2}}$.",
      langkah: [
        "$\\frac{\\sqrt{3}}{\\sqrt{2}} = \\frac{\\sqrt{3} \\times \\sqrt{2}}{\\sqrt{2} \\times \\sqrt{2}} = \\frac{\\sqrt{6}}{2} = \\frac{1}{2}\\sqrt{6}$"
      ],
      rumus: "$\\frac{\\sqrt{a}}{\\sqrt{b}} = \\frac{\\sqrt{ab}}{b}$"
    }
  },
  {
    no: 16,
    soal: "Hasil dari $4\\sqrt{18} : 3\\sqrt{12}$ adalah ...",
    options: ["A. $3\\sqrt{6}$", "B. $2\\sqrt{6}$", "C. $\\frac{3}{2}\\sqrt{6}$", "D. $\\frac{2}{3}\\sqrt{6}$"],
    jawaban: "D. $\\frac{2}{3}\\sqrt{6}$",
    pembahasan: {
      konsep: "Sederhanakan koefisien dan bagian akar secara terpisah.",
      langkah: [
        "$4\\sqrt{18} = 4 \\times 3\\sqrt{2} = 12\\sqrt{2}$",
        "$3\\sqrt{12} = 3 \\times 2\\sqrt{3} = 6\\sqrt{3}$",
        "$\\frac{12\\sqrt{2}}{6\\sqrt{3}} = 2 \\times \\frac{\\sqrt{2}}{\\sqrt{3}} = 2 \\times \\frac{\\sqrt{6}}{3} = \\frac{2\\sqrt{6}}{3} = \\frac{2}{3}\\sqrt{6}$"
      ],
      rumus: "$\\frac{a\\sqrt{b}}{c\\sqrt{d}} = \\frac{a}{c} \\sqrt{\\frac{b}{d}}$"
    }
  },
  {
    no: 17,
    soal: "Bentuk Sederhana dari $\\frac{8}{2\\sqrt{3}-4}$ = ......",
    options: ["A. $4\\sqrt{3}+8$", "B. $4\\sqrt{3}-8$", "C. $-4\\sqrt{3}+8$", "D. $-4\\sqrt{3}-8$"],
    jawaban: "D. $-4\\sqrt{3}-8$",
    pembahasan: {
      konsep: "Rasionalkan penyebut suku dua dengan mengalikan konjugat $(2\\sqrt{3}+4)$.",
      langkah: [
        "$\\frac{8}{2\\sqrt{3}-4} \\times \\frac{2\\sqrt{3}+4}{2\\sqrt{3}+4}$",
        "Penyebut: $(2\\sqrt{3})^2 - 4^2 = 12 - 16 = -4$",
        "Pembilang: $8(2\\sqrt{3}+4) = 16\\sqrt{3}+32$",
        "$\\frac{16\\sqrt{3}+32}{-4} = -4\\sqrt{3}-8$"
      ],
      rumus: "$(a-b)(a+b) = a^2-b^2$; konjugat dari $(a-b)$ adalah $(a+b)$"
    }
  },
  {
    no: 18,
    soal: "Bentuk sederhana dari $\\frac{10}{2\\sqrt{3}+\\sqrt{7}}$ adalah ...",
    options: ["A. $4\\sqrt{3} + 2\\sqrt{7}$", "B. $4\\sqrt{3} + \\sqrt{7}$", "C. $4\\sqrt{3} - \\sqrt{7}$", "D. $4\\sqrt{3} - 2\\sqrt{7}$"],
    jawaban: "D. $4\\sqrt{3} - 2\\sqrt{7}$",
    pembahasan: {
      konsep: "Rasionalkan penyebut suku dua dengan mengalikan konjugat $(2\\sqrt{3}-\\sqrt{7})$.",
      langkah: [
        "$\\frac{10}{2\\sqrt{3}+\\sqrt{7}} \\times \\frac{2\\sqrt{3}-\\sqrt{7}}{2\\sqrt{3}-\\sqrt{7}}$",
        "Penyebut: $(2\\sqrt{3})^2-(\\sqrt{7})^2 = 12-7 = 5$",
        "Pembilang: $10(2\\sqrt{3}-\\sqrt{7}) = 20\\sqrt{3}-10\\sqrt{7}$",
        "$\\frac{20\\sqrt{3}-10\\sqrt{7}}{5} = 4\\sqrt{3}-2\\sqrt{7}$"
      ],
      rumus: "$\\frac{a}{\\sqrt{b}+\\sqrt{c}} = \\frac{a(\\sqrt{b}-\\sqrt{c})}{b-c}$"
    }
  },
  {
    no: 19,
    soal: "Urutan bilangan terkecil ke terbesar dari $\\sqrt[3]{4}$, $\\sqrt[4]{5}$, $\\sqrt[6]{8}$ adalah ...",
    options: ["A. $\\sqrt[3]{4}$, $\\sqrt[4]{5}$, $\\sqrt[6]{8}$", "B. $\\sqrt[4]{5}$, $\\sqrt[6]{8}$, $\\sqrt[3]{4}$", "C. $\\sqrt[6]{8}$, $\\sqrt[3]{4}$, $\\sqrt[4]{5}$", "D. $\\sqrt[6]{8}$, $\\sqrt[4]{5}$, $\\sqrt[3]{4}$"],
    jawaban: "D. $\\sqrt[6]{8}$, $\\sqrt[4]{5}$, $\\sqrt[3]{4}$",
    pembahasan: {
      konsep: "Ubah semua ke pangkat dengan penyebut yang sama (KPK dari 3, 4, 6 = 12) untuk dibandingkan.",
      langkah: [
        "$\\sqrt[3]{4} = 4^{1/3} = 4^{4/12} = (4^4)^{1/12} = 256^{1/12}$",
        "$\\sqrt[4]{5} = 5^{1/4} = 5^{3/12} = (5^3)^{1/12} = 125^{1/12}$",
        "$\\sqrt[6]{8} = 8^{1/6} = 8^{2/12} = (8^2)^{1/12} = 64^{1/12}$",
        "Bandingkan basis: $64 < 125 < 256$",
        "Urutan terkecil ke terbesar: $\\sqrt[6]{8} < \\sqrt[4]{5} < \\sqrt[3]{4}$"
      ],
      rumus: "Ubah ke pangkat yang sama untuk perbandingan"
    }
  },
  {
    no: 20,
    soal: "Hasil dari $\\frac{\\sqrt{7}+\\sqrt{5}}{\\sqrt{7}-\\sqrt{5}} + \\frac{\\sqrt{7}-\\sqrt{5}}{\\sqrt{7}+\\sqrt{5}}$ adalah ...",
    options: ["A. 12", "B. $2\\sqrt{7} + 3\\sqrt{5}$", "C. 2", "D. $2\\sqrt{7} - 3\\sqrt{5}$"],
    jawaban: "A. 12",
    pembahasan: {
      konsep: "Gunakan identitas $\\frac{a}{b}+\\frac{b}{a} = \\frac{a^2+b^2}{ab}$.",
      langkah: [
        "Misalkan $a = \\sqrt{7}+\\sqrt{5}$ dan $b = \\sqrt{7}-\\sqrt{5}$",
        "$\\frac{a}{b}+\\frac{b}{a} = \\frac{a^2+b^2}{ab}$",
        "$a^2 = 7+2\\sqrt{35}+5 = 12+2\\sqrt{35}$",
        "$b^2 = 7-2\\sqrt{35}+5 = 12-2\\sqrt{35}$",
        "$a^2+b^2 = 24$",
        "$ab = (\\sqrt{7}+\\sqrt{5})(\\sqrt{7}-\\sqrt{5}) = 7-5 = 2$",
        "Hasil: $\\frac{24}{2} = 12$"
      ],
      rumus: "$\\frac{a}{b}+\\frac{b}{a} = \\frac{a^2+b^2}{ab}$; $(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b}) = a-b$"
    }
  },
  {
    no: 21,
    soal: "$\\sqrt{6 \\cdot \\sqrt{6 \\cdot \\sqrt{6...}}} = ...$",
    options: [],
    jawaban: "6",
    pembahasan: {
      konsep: "Akar tak hingga berpola: misalkan ekspresi = $x$, lalu bentuk persamaan.",
      langkah: [
        "Misalkan $x = \\sqrt{6 \\cdot \\sqrt{6 \\cdot \\sqrt{6...}}}$",
        "Karena pola berulang: $x = \\sqrt{6 \\cdot x}$",
        "Kuadratkan kedua ruas: $x^2 = 6x$",
        "$x^2 - 6x = 0$",
        "$x(x-6) = 0$",
        "$x = 0$ atau $x = 6$ sebagai solusi persamaan.",
        "Nilai akar tak hingga positif yang dimaksud adalah $x=6$; solusi $x=0$ bukan nilai positif tersebut."
      ],
      rumus: "$\\sqrt{ax} = x \\Rightarrow ax = x^2 \\Rightarrow x(x-a) = 0$"
    }
  },
  {
    no: 22,
    soal: "$\\sqrt{72 + \\sqrt{72 + \\sqrt{72 + ...}}} = ...$",
    options: [],
    jawaban: "9",
    pembahasan: {
      konsep: "Akar tak hingga berbentuk $\\sqrt{a + \\sqrt{a + ...}}$: misalkan = $x$, bentuk persamaan kuadrat.",
      langkah: [
        "Misalkan $x = \\sqrt{72 + \\sqrt{72 + \\sqrt{72 + ...}}}$",
        "Karena pola berulang: $x = \\sqrt{72 + x}$",
        "Kuadratkan: $x^2 = 72 + x$",
        "$x^2 - x - 72 = 0$",
        "Faktorkan: $(x-9)(x+8) = 0$",
        "$x = 9$ atau $x = -8$ (tolak, karena $x > 0$)",
        "Jadi: $x = 9$"
      ],
      rumus: "$x = \\sqrt{a+x} \\Rightarrow x^2-x-a=0$"
    }
  },
  {
    no: 23,
    soal: "$\\sqrt{12 - \\sqrt{12 - \\sqrt{12 - ...}}} = ...$",
    options: [],
    jawaban: "3",
    pembahasan: {
      konsep: "Akar tak hingga berbentuk $\\sqrt{a - \\sqrt{a - ...}}$: misalkan = $x$, bentuk persamaan kuadrat.",
      langkah: [
        "Misalkan $x = \\sqrt{12 - \\sqrt{12 - \\sqrt{12 - ...}}}$",
        "Karena pola berulang: $x = \\sqrt{12 - x}$",
        "Kuadratkan: $x^2 = 12 - x$",
        "$x^2 + x - 12 = 0$",
        "Faktorkan: $(x+4)(x-3) = 0$",
        "$x = 3$ atau $x = -4$ (tolak, karena $x > 0$)",
        "Jadi: $x = 3$"
      ],
      rumus: "$x = \\sqrt{a-x} \\Rightarrow x^2+x-a=0$"
    }
  },
  {
    no: 24,
    soal: "$\\sqrt{\\frac{8}{15}-2\\sqrt{\\frac{1}{15}}}=...$",
    options: ["A. $\\frac{\\sqrt{3}}{3}+\\frac{\\sqrt{5}}{5}$", "B. $\\frac{\\sqrt{3}}{3}-\\frac{\\sqrt{5}}{5}$", "C. $\\sqrt{5}-\\sqrt{3}$", "D. $\\sqrt{3}+\\sqrt{5}$"],
    jawaban: "B. $\\frac{\\sqrt{3}}{3}-\\frac{\\sqrt{5}}{5}$",
    pembahasan: {
      konsep: "Kenali bentuk kuadrat selisih dua akar.",
      langkah: [
        "$\\left(\\sqrt{\\frac{1}{3}}-\\sqrt{\\frac{1}{5}}\\right)^2=\\frac{1}{3}+\\frac{1}{5}-2\\sqrt{\\frac{1}{15}}$.",
        "$\\frac{1}{3}+\\frac{1}{5}=\\frac{8}{15}$, sehingga kuadrat tersebut sama dengan isi akar pada soal.",
        "Karena $\\frac{1}{\\sqrt{3}} > \\frac{1}{\\sqrt{5}}$, akar utamanya adalah $\\frac{\\sqrt{3}}{3}-\\frac{\\sqrt{5}}{5}$, pilihan B."
      ],
      rumus: "$\\sqrt{(u-v)^2}=|u-v|$"
    }
  },
];

const latihanOlimpiade: LatihanSoal[] = [
  {
    no: 1,
    soal: "OSN Matematika 2004 Tingkat Kota\n$\\sqrt{5050^2-4950^2}=...$",
    options: ["A. 10", "B. 100", "C. 1000", "D. 10000"],
    jawaban: "C. 1000",
    pembahasan: {
      konsep: "Gunakan selisih kuadrat.",
      langkah: [
        "$5050^2-4950^2=(5050-4950)(5050+4950)$",
        "$=100\\cdot 10000=1\\,000\\,000$.",
        "$\\sqrt{1\\,000\\,000}=1000$, yaitu pilihan C."
      ],
      rumus: "$a^2-b^2=(a-b)(a+b)$"
    }
  },
  {
    no: 2,
    soal: "OSN Matematika 2004 Tingkat Kota\n$\\frac{\\sqrt{0,036}}{\\sqrt{0,9}} = ...$",
    options: ["A. 0,002", "B. 0,02", "C. 0,2", "D. 2"],
    jawaban: "C. 0,2",
    pembahasan: {
      konsep: "Pembagian bentuk akar: $\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$.",
      langkah: [
        "$\\frac{\\sqrt{0,036}}{\\sqrt{0,9}} = \\sqrt{\\frac{0,036}{0,9}}$",
        "$= \\sqrt{0,04}$",
        "$= 0,2$"
      ],
      rumus: "$\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}$; $\\sqrt{0,04} = 0,2$"
    }
  },
  {
    no: 3,
    soal: "OSN Matematika 2004 Tingkat Kota\nJika $a=\\sqrt{\\frac{b}{1-b}}$, maka $b$ dinyatakan dalam $a$ adalah ...",
    options: ["A. $b = \\frac{a^2+1}{2}$", "B. $b = \\frac{a^2}{a^2+1}$", "C. $b = \\frac{a^2-1}{2}$", "D. $b = \\frac{a^2}{a^2-1}$"],
    jawaban: "B. $b = \\frac{a^2}{a^2+1}$",
    pembahasan: {
      konsep: "Kuadratkan kedua ruas, lalu isolasi $b$.",
      langkah: [
        "Dari akar utama, $a\\geq0$; agar terdefinisi, $0\\leq b<1$.",
        "$a^2=\\frac{b}{1-b}$.",
        "$a^2(1-b)=b$, sehingga $a^2=b(1+a^2)$.",
        "$b=\\frac{a^2}{1+a^2}$, yaitu pilihan B."
      ],
      rumus: "$a^2=\\frac{b}{1-b}\\Rightarrow b=\\frac{a^2}{1+a^2}$"
    }
  },
  {
    no: 4,
    soal: "OSN Matematika 2005 Tingkat Kota\nBilangan yang ditunjukkan oleh $\\frac{1}{(1+\\sqrt{2})(2+\\sqrt{3})(1-\\sqrt{2})(2-\\sqrt{3})}$ adalah ...",
    options: ["A. Bilangan irasional positif", "B. Bilangan bulat negatif", "C. Bilangan rasional tidak bulat", "D. Bilangan irasional negatif"],
    jawaban: "B. Bilangan bulat negatif",
    pembahasan: {
      konsep: "Kelompokkan faktor berpasangan menggunakan identitas selisih kuadrat.",
      langkah: [
        "Kelompokkan pasangan konjugat:",
        "$(1+\\sqrt{2})(1-\\sqrt{2})=1-2=-1$.",
        "$(2+\\sqrt{3})(2-\\sqrt{3})=4-3=1$.",
        "Penyebut hasil kali adalah $(-1)(1)=-1$, sehingga nilai pecahan itu $-1$.",
        "$-1$ adalah bilangan bulat negatif, yaitu pilihan B."
      ],
      rumus: "$(a+b)(a-b) = a^2-b^2$"
    }
  },
  {
    no: 5,
    soal: "OSN Matematika 2006 Tingkat Kota\nSemua bilangan bulat $x$ sehingga $\\frac{1}{2+\\sqrt{x}}+\\frac{1}{2-\\sqrt{x}}$ merupakan bilangan bulat adalah ...",
    options: [],
    jawaban: "$\\{0,2,3,5,6,8\\}$",
    pembahasan: {
      konsep: "Tentukan domain dan sederhanakan jumlah pecahan sebelum mencari nilai bulat.",
      langkah: [
        "Domain: $x\\geq0$ dan $2-\\sqrt{x}\\neq0$, jadi $x$ bilangan bulat nonnegatif dan $x\\neq4$.",
        "$\\frac{1}{2+\\sqrt{x}}+\\frac{1}{2-\\sqrt{x}}=\\frac{(2-\\sqrt{x})+(2+\\sqrt{x})}{(2+\\sqrt{x})(2-\\sqrt{x})}=\\frac{4}{4-x}$.",
        "Agar hasilnya bulat, $4-x$ harus merupakan pembagi bulat tak nol dari 4.",
        "Dengan $x\\geq0$, diperoleh $4-x\\in\\{4,2,1,-1,-2,-4\\}$.",
        "Maka $x\\in\\{0,2,3,5,6,8\\}$."
      ],
      rumus: "$\\frac{1}{2+\\sqrt{x}}+\\frac{1}{2-\\sqrt{x}}=\\frac{4}{4-x}$"
    }
  },
  {
    no: 6,
    soal: "OSN Matematika 2008 Tingkat Kota\nDiketahui:\n$A = \\frac{1}{1+\\sqrt{2}} + \\frac{1}{\\sqrt{2}+\\sqrt{3}} + \\frac{1}{\\sqrt{3}+2} + \\cdots + \\frac{1}{\\sqrt{9999}+100}$\nBilangan kuadrat terdekat dengan $A$ adalah ...",
    options: [],
    jawaban: "100",
    pembahasan: {
      konsep: "Gunakan teknik rasionalisasi penyebut untuk mengubah deret menjadi teleskopik.",
      langkah: [
        "$A=\\sum_{k=1}^{9999}\\frac{1}{\\sqrt{k}+\\sqrt{k+1}}$.",
        "Rasionalkan tiap suku: $\\frac{1}{\\sqrt{k}+\\sqrt{k+1}}=\\sqrt{k+1}-\\sqrt{k}$.",
        "Deret meneleskop: $A=\\sqrt{10000}-\\sqrt1=100-1=99$.",
        "Kuadrat sempurna terdekat dengan 99 adalah 100 (selisih 1), bukan 81 (selisih 18)."
      ],
      rumus: "$\\frac{1}{\\sqrt{k}+\\sqrt{k+1}} = \\sqrt{k+1}-\\sqrt{k}$ (rasionalisasi)"
    }
  },
  {
    no: 7,
    soal: "OSN Matematika 2008 Tingkat Kota\n$(\\sqrt{3})^{-3} + (\\sqrt{3})^{-2} + (\\sqrt{3})^{-1} + (\\sqrt{3})^0 + (\\sqrt{3})^1 + (\\sqrt{3})^2 + (\\sqrt{3})^3 = ...$",
    options: ["A. 1", "B. $\\frac{5}{14\\sqrt{3}+9}$", "C. $\\frac{14}{10\\sqrt{3}} + 4\\sqrt{3} + \\frac{99}{99}$",     "D. $\\frac{13}{3}+\\frac{40\\sqrt{3}}{9}$", "E. $8\\sqrt{3}$"],
    jawaban: "D. $\\frac{13}{3}+\\frac{40\\sqrt{3}}{9}$",
    pembahasan: {
      konsep: "Hitung setiap suku menggunakan sifat pangkat, lalu kelompokkan suku rasional dan irasional.",
      langkah: [
        "$(\\sqrt{3})^{-3} = 3^{-3/2} = \\frac{1}{3\\sqrt{3}} = \\frac{\\sqrt{3}}{9}$",
        "$(\\sqrt{3})^{-2} = \\frac{1}{3}$; $(\\sqrt{3})^{-1} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$; $(\\sqrt{3})^0 = 1$",
        "$(\\sqrt{3})^1 = \\sqrt{3}$; $(\\sqrt{3})^2 = 3$; $(\\sqrt{3})^3 = 3\\sqrt{3}$",
        "Suku rasional: $\\frac{1}{3} + 1 + 3 = \\frac{13}{3}$",
        "Suku irasional: $\\frac{\\sqrt{3}}{9} + \\frac{\\sqrt{3}}{3} + \\sqrt{3} + 3\\sqrt{3} = \\frac{\\sqrt{3}+3\\sqrt{3}+9\\sqrt{3}+27\\sqrt{3}}{9} = \\frac{40\\sqrt{3}}{9}$",
        "Total: $\\frac{13}{3}+\\frac{40\\sqrt{3}}{9}$, yaitu pilihan D."
      ],
      rumus: "$(\\sqrt{3})^n = 3^{n/2}$"
    }
  },
  {
    no: 8,
    soal: "OSN Matematika 2009 Tingkat Kota\n$\\sqrt{\\frac{p}{q}\\sqrt{\\frac{p}{q}\\sqrt{\\frac{p}{q}\\sqrt{\\frac{q}{p}\\cdots}}}}=p^xq^{-x}$. Dengan faktor $\\frac{q}{p}$ berulang tanpa batas setelah tiga faktor $\\frac{p}{q}$, nilai $x$ adalah ...",
    options: ["A. $\\frac{31}{32}$", "B. $\\frac{3}{2}$", "C. $\\frac{1}{3}$", "D. $\\frac{3}{4}$"],
    jawaban: "D. $\\frac{3}{4}$",
    pembahasan: {
      konsep: "Tentukan nilai akar tak hingga positif untuk pola faktor $q/p$, lalu sederhanakan tiga tingkat akar di luarnya.",
      langkah: [
        "Misalkan nilai akar tak hingga yang seluruh faktornya $q/p$ adalah $T$. Maka $T=\\sqrt{\\frac{q}{p}T}$.",
        "Karena $T>0$, kuadratkan lalu bagi dengan $T$: $T=\\frac{q}{p}$.",
        "Tingkat terdalam dengan faktor $p/q$ bernilai $\\sqrt{\\frac{p}{q}\\cdot\\frac{q}{p}}=1$.",
        "Dua tingkat berikutnya memberi $\\sqrt{p/q}$ lalu $(p/q)^{3/4}$.",
        "Jadi $p^xq^{-x}=(p/q)^{3/4}$ dan $x=\\frac{3}{4}$, pilihan D."
      ],
      rumus: "$\\sqrt{r\\sqrt{r\\cdots}}=r$ untuk akar tak hingga positif"
    }
  },
  {
    no: 9,
    soal: "OSN Matematika 2009 Tingkat Provinsi\nSemua bilangan real $x$ yang memenuhi persamaan $\\sqrt[3]{x+4}-\\sqrt[3]{x}=1$ adalah ...",
    options: [],
    jawaban: "$x=-2+\\sqrt{5}$ atau $x=-2-\\sqrt{5}$",
    pembahasan: {
      konsep: "Misalkan $t=\\sqrt[3]{x}$, sehingga $\\sqrt[3]{x+4}=t+1$.",
      langkah: [
        "$(t+1)^3-t^3=4$.",
        "Kembangkan: $3t^2+3t+1=4$, sehingga $t^2+t-1=0$.",
        "Maka $t=\\frac{-1\\pm\\sqrt{5}}{2}$.",
        "Karena $t^2+t=1$, diperoleh $t^3=t(1-t)=2t-1$.",
        "Jadi $x=t^3=-2\\pm\\sqrt{5}$."
      ],
      rumus: "$u^3-v^3=(u-v)(u^2+uv+v^2)$; $(u-v)^2+3uv = u^2+uv+v^2$"
    }
  },
  {
    no: 10,
    soal: "OSN Matematika 2010 Tingkat Provinsi\nJika $p = \\frac{1}{\\sqrt{14}-\\sqrt{13}}$, dan $q = \\frac{1}{\\sqrt{14}+\\sqrt{13}}$, maka nilai dari $p^2 + pq + q^2$ adalah ...",
    options: [],
    jawaban: "55",
    pembahasan: {
      konsep: "Rasionalkan $p$ dan $q$, cari $p+q$ dan $pq$, lalu gunakan identitas $p^2+pq+q^2 = (p+q)^2 - pq$.",
      langkah: [
        "Rasionalkan: $p = \\frac{\\sqrt{14}+\\sqrt{13}}{14-13} = \\sqrt{14}+\\sqrt{13}$",
        "$q = \\frac{\\sqrt{14}-\\sqrt{13}}{14-13} = \\sqrt{14}-\\sqrt{13}$",
        "$p+q = 2\\sqrt{14}$",
        "$pq = (\\sqrt{14}+\\sqrt{13})(\\sqrt{14}-\\sqrt{13}) = 14-13 = 1$",
        "$p^2+q^2 = (p+q)^2 - 2pq = (2\\sqrt{14})^2 - 2(1) = 56 - 2 = 54$",
        "$p^2+pq+q^2 = 54 + 1 = 55$"
      ],
      rumus: "$p^2+pq+q^2 = (p+q)^2 - pq$; $\\frac{1}{a-b} = \\frac{a+b}{a^2-b^2}$"
    }
  },
  {
    no: 11,
    soal: "OSN Matematika 2011 Tingkat Kota\n$\\sqrt{54-14\\sqrt{5}} + \\sqrt{12+2\\sqrt{35}} + \\sqrt{32-10\\sqrt{7}} = ...$",
    options: ["A. 10", "B. 11", "C. 12", "D. $5\\sqrt{6}$", "E. $6\\sqrt{6}$"],
    jawaban: "C. 12",
    pembahasan: {
      konsep: "Sederhanakan setiap suku menggunakan $\\sqrt{a+b \\pm 2\\sqrt{ab}} = \\sqrt{a} \\pm \\sqrt{b}$.",
      langkah: [
        "$\\sqrt{54-14\\sqrt{5}}$: cari $a+b=54$, $2\\sqrt{ab}=14\\sqrt{5}$ → $ab=49 \\times 5=245$, $a,b$ akar $t^2-54t+245=0$ → $a=49, b=5$",
        "$\\sqrt{54-14\\sqrt{5}} = \\sqrt{49}-\\sqrt{5} = 7-\\sqrt{5}$",
        "$\\sqrt{12+2\\sqrt{35}}$: $a+b=12$, $ab=35$ → $a=7, b=5$",
        "$\\sqrt{12+2\\sqrt{35}} = \\sqrt{7}+\\sqrt{5}$",
        "$\\sqrt{32-10\\sqrt{7}}$: $a+b=32$, $ab=25 \\times 7=175$ → $a=25, b=7$",
        "$\\sqrt{32-10\\sqrt{7}} = \\sqrt{25}-\\sqrt{7} = 5-\\sqrt{7}$",
        "Jumlah: $(7-\\sqrt{5})+(\\sqrt{7}+\\sqrt{5})+(5-\\sqrt{7}) = 12$"
      ],
      rumus: "$\\sqrt{a+b-2\\sqrt{ab}} = \\sqrt{a}-\\sqrt{b}$ (dengan $a > b$)"
    }
  },
  {
    no: 12,
    soal: "OSN Matematika 2011 Tingkat Kota\nBanyaknya bilangan bulat $x$ sehingga $\\frac{1}{2+\\sqrt{x}}+\\frac{1}{2-\\sqrt{x}}$ merupakan bilangan bulat adalah ...",
    options: ["A. 2", "B. 3", "C. 5", "D. 6", "E. 7"],
    jawaban: "D. 6",
    pembahasan: {
      konsep: "Sederhanakan pecahan, lalu gunakan syarat pembagi bilangan bulat.",
      langkah: [
        "Domain: $x\\geq0$ dan $x\\neq4$.",
        "$\\frac{1}{2+\\sqrt{x}}+\\frac{1}{2-\\sqrt{x}}=\\frac{4}{4-x}$.",
        "Agar hasilnya bulat, $4-x$ harus membagi 4.",
        "Dengan $x$ bilangan bulat nonnegatif, pembagi yang mungkin memberi $x=0,2,3,5,6,8$.",
        "Ada 6 nilai, yaitu pilihan D."
      ],
      rumus: "$\\frac{1}{2+\\sqrt{x}}+\\frac{1}{2-\\sqrt{x}}=\\frac{4}{4-x}$"
    }
  },
  {
    no: 13,
    soal: "OSN Matematika 2012 Tingkat Kota\nSemua nilai $x$ yang memenuhi persamaan $\\sqrt{6-2x}-\\sqrt{4-3x}=1$ adalah ...",
    options: [],
    jawaban: "$x=1$",
    pembahasan: {
      konsep: "Isolasi salah satu akar, kuadratkan, lalu periksa kembali kandidat pada persamaan awal.",
      langkah: [
        "Domain: $x\\leq\\frac{4}{3}$. Tulis $\\sqrt{6-2x}=1+\\sqrt{4-3x}$, sehingga juga harus berlaku $x\\geq-1$.",
        "Kuadratkan: $6-2x=1+4-3x+2\\sqrt{4-3x}$, jadi $x+1=2\\sqrt{4-3x}$.",
        "Kuadratkan lagi: $(x+1)^2=4(4-3x)$.",
        "$x^2+14x-15=0$, sehingga $(x-1)(x+15)=0$ dan kandidatnya $x=1$ atau $x=-15$.",
        "$x=-15$ tidak memenuhi syarat $x\\geq-1$. Untuk $x=1$, $\\sqrt4-\\sqrt1=2-1=1$.",
        "Jadi, satu-satunya solusi adalah $x=1$."
      ],
      rumus: "$(u-v)^2=u^2-2uv+v^2$; kandidat hasil pengkuadratan harus dicek pada persamaan awal."
    }
  },
  {
    no: 14,
    soal: "OSN Matematika 2015 Tingkat Kota\nNilai dari $\\frac{\\sqrt{3^{2015}}}{\\sqrt{3^{2015}}-\\sqrt{3^{2013}}}$ adalah ...",
    options: ["A. $\\frac{\\sqrt{3}}{2}$", "B. $\\frac{\\sqrt{3}}{4}$", "C. $\\frac{3}{2}$", "D. $\\frac{3}{4}$"],
    jawaban: "C. $\\frac{3}{2}$",
    pembahasan: {
      konsep: "Faktorkan akar pangkat terkecil yang sama dari pembilang dan penyebut.",
      langkah: [
        "$\\sqrt{3^{2015}}=3^{1007}\\sqrt{3}$ dan $\\sqrt{3^{2013}}=3^{1006}\\sqrt{3}$.",
        "$\\frac{3^{1007}\\sqrt{3}}{3^{1007}\\sqrt{3}-3^{1006}\\sqrt{3}}=\\frac{3^{1007}}{3^{1007}-3^{1006}}$.",
        "Faktorkan $3^{1006}$: $\\frac{3\\cdot3^{1006}}{(3-1)3^{1006}}=\\frac{3}{2}$, pilihan C."
      ],
      rumus: "$a^m - a^n = a^n(a^{m-n}-1)$; $a^m+a^n = a^n(a^{m-n}+1)$"
    }
  },
  {
    no: 15,
    soal: "OSN Matematika 2016 Tingkat Kota\nNilai dari $\\frac{1 \\cdot 2 \\cdot 4 + 2 \\cdot 4 \\cdot 8 + ... + n \\cdot 2n \\cdot 4n}{1 \\cdot 3 \\cdot 9 + 2 \\cdot 6 \\cdot 18 + ... + n \\cdot 3n \\cdot 9n}$ adalah ...",
    options: [],
    jawaban: "$\\frac{8}{27}$",
    pembahasan: {
      konsep: "Hitung pola umum suku pembilang dan penyebut, lalu sederhanakan rasionya.",
      langkah: [
        "Suku ke-$k$ pembilang: $k \\cdot 2k \\cdot 4k = 8k^3$",
        "Suku ke-$k$ penyebut: $k \\cdot 3k \\cdot 9k = 27k^3$",
        "Rasio: $\\frac{\\sum_{k=1}^n 8k^3}{\\sum_{k=1}^n 27k^3} = \\frac{8 \\sum k^3}{27 \\sum k^3} = \\frac{8}{27}$",
        "Nilai tidak bergantung pada $n$"
      ],
      rumus: "$k \\cdot 2k \\cdot 4k = 8k^3$; $k \\cdot 3k \\cdot 9k = 27k^3$; rasio = $\\frac{8}{27}$"
    }
  },
  {
    no: 16,
    soal: "OSN Matematika 2022 Tingkat Kota\nPerhatikan persamaan berikut:\n$\\sqrt{x+2-4\\sqrt{x-2}}+\\sqrt{x+7-6\\sqrt{x-2}}=1$\nBanyak bilangan bulat $x$ yang memenuhi persamaan tersebut adalah ...",
    options: ["A. 1", "B. 2", "C. 4", "D. 6"],
    jawaban: "D. 6",
    pembahasan: {
      konsep: "Gunakan bentuk kuadrat sempurna dan ubah persamaan menjadi jumlah nilai mutlak.",
      langkah: [
        "Domain mensyaratkan $x\\geq2$. Misalkan $t=\\sqrt{x-2}\\geq0$, sehingga $x=t^2+2$.",
        "$x+2-4\\sqrt{x-2}=t^2+4-4t=(t-2)^2$.",
        "$x+7-6\\sqrt{x-2}=t^2+9-6t=(t-3)^2$.",
        "Persamaan menjadi $|t-2|+|t-3|=1$.",
        "Jumlah jarak ke 2 dan 3 sama dengan 1 tepat saat $2\\leq t\\leq3$.",
        "Maka $6\\leq x=t^2+2\\leq11$; bilangan bulatnya ada 6: $6,7,8,9,10,11$.",
        "Jawaban: D (6)."
      ],
      rumus: "Domain: irisan semua syarat akar $\\geq 0$"
    }
  },
  {
    no: 17,
    soal: "OSN Matematika 2022 Tingkat Kota\nBanyaknya kemungkinan bilangan bulat positif $n<95$ yang mengakibatkan $\\left(\\sqrt[3]{6}\\right)^{200-n}\\left(\\frac{1}{\\sqrt{3}}\\right)^n$ bilangan bulat adalah ...",
    options: ["A. 14", "B. 15", "C. 16", "D. 17"],
    jawaban: "A. 14",
    pembahasan: {
      konsep: "Ubah faktor-faktor ke pangkat prima dan minta eksponen bilangan bulat nonnegatif.",
      langkah: [
        "$\\left(\\sqrt[3]{6}\\right)^{200-n}\\left(\\frac{1}{\\sqrt3}\\right)^n=2^{\\frac{200-n}{3}}3^{\\frac{400-5n}{6}}$.",
        "Agar bilangan bulat, kedua eksponen harus bilangan bulat tak negatif.",
        "$\\frac{200-n}{3}\\in\\mathbb Z$ dan $\\frac{400-5n}{6}\\in\\mathbb Z$ mengharuskan $n\\equiv2\\pmod6$.",
        "$\\frac{400-5n}{6}\\geq0$ memberi $n\\leq80$.",
        "Nilai yang memenuhi: $n=2,8,14,\\ldots,80$; banyaknya $\\frac{80-2}{6}+1=14$."
      ],
      rumus: "$\\left(\\sqrt[3]{6}\\right)^{200-n}\\left(\\frac{1}{\\sqrt3}\\right)^n=2^{(200-n)/3}3^{(400-5n)/6}$"
    }
  },
  {
    no: 18,
    soal: "Jika\n$a = \\frac{(-1)^4\\cdot4+(-1)^3\\cdot3+(-1)^2\\cdot2+(-1)^1\\cdot1}{(\\sqrt{2})^3}$,\nMaka nilai dari $\\frac{a+\\sqrt{2}}{a-\\sqrt{2}}=...$",
    options: ["a. $-3$", "b. $-\\frac{1}{3}$", "c. $\\frac{1}{3}$", "d. 3"],
    jawaban: "a. $-3$",
    pembahasan: {
      konsep: "Hitung nilai $a$ terlebih dahulu, lalu substitusikan ke pecahan yang ditanyakan.",
      langkah: [
        "Pembilang: $(-1)^4\\cdot4+(-1)^3\\cdot3+(-1)^2\\cdot2+(-1)^1\\cdot1=4-3+2-1=2$.",
        "Penyebut: $(\\sqrt2)^3=2\\sqrt2$, sehingga $a=\\frac{2}{2\\sqrt2}=\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}$.",
        "$\\frac{a+\\sqrt2}{a-\\sqrt2}=\\frac{\\frac{\\sqrt2}{2}+\\sqrt2}{\\frac{\\sqrt2}{2}-\\sqrt2}=\\frac{\\frac{3\\sqrt2}{2}}{-\\frac{\\sqrt2}{2}}=-3$.",
        "Jadi, jawabannya adalah pilihan a."
      ],
      rumus: "$(\\sqrt2)^3=2\\sqrt2$"
    }
  },
  {
    no: 19,
    soal: "OSN Matematika 2026 Tingkat Kota\nJika\n$A = \\dfrac{1}{9+\\sqrt{73}} + \\dfrac{1}{\\sqrt{73}+\\sqrt{65}} + \\dfrac{1}{\\sqrt{65}+\\sqrt{57}} + \\dfrac{1}{\\sqrt{57}+\\sqrt{49}}$\ndan\n$B = \\dfrac{1}{81 \\times 73} + \\dfrac{1}{73 \\times 65} + \\dfrac{1}{65 \\times 57} + \\dfrac{1}{57 \\times 49}$\nmaka nilai $(A^2\\sqrt{B})^{-1}$ adalah ...",
    options: ["A. 504", "B. $504\\sqrt{2}$", "C. 126", "D. $126\\sqrt{2}$"],
    jawaban: "A. 504",
    pembahasan: {
      konsep: "Gunakan dua teknik utama: (1) Rasionalisasi penyebut bentuk $\\frac{1}{\\sqrt{a}+\\sqrt{b}}$ dengan mengalikan dengan $\\frac{\\sqrt{a}-\\sqrt{b}}{\\sqrt{a}-\\sqrt{b}}$ sehingga terjadi penjumlahan teleskopik. (2) Pecahan parsial $\\frac{1}{n(n+k)} = \\frac{1}{k}\\left(\\frac{1}{n}-\\frac{1}{n+k}\\right)$ untuk menyederhanakan B menjadi bentuk teleskopik.",
      langkah: [
        "**Hitung A:** Perhatikan $81, 73, 65, 57, 49$ memiliki selisih konstan $= 8$, sehingga $9=\\sqrt{81}$",
        "Rasionalisasi: $\\frac{1}{\\sqrt{a}+\\sqrt{b}} = \\frac{\\sqrt{a}-\\sqrt{b}}{a-b}$. Karena setiap selisih $= 8$:",
        "$\\frac{1}{9+\\sqrt{73}} = \\frac{9-\\sqrt{73}}{8}$, $\\frac{1}{\\sqrt{73}+\\sqrt{65}} = \\frac{\\sqrt{73}-\\sqrt{65}}{8}$, $\\frac{1}{\\sqrt{65}+\\sqrt{57}} = \\frac{\\sqrt{65}-\\sqrt{57}}{8}$, $\\frac{1}{\\sqrt{57}+\\sqrt{49}} = \\frac{\\sqrt{57}-7}{8}$",
        "Jumlah teleskopik: $A = \\dfrac{(9-\\sqrt{73})+(\\sqrt{73}-\\sqrt{65})+(\\sqrt{65}-\\sqrt{57})+(\\sqrt{57}-7)}{8} = \\dfrac{9-7}{8} = \\dfrac{2}{8} = \\dfrac{1}{4}$",
        "**Hitung B:** Gunakan pecahan parsial: $\\frac{1}{n(n+8)} = \\frac{1}{8}\\left(\\frac{1}{n}-\\frac{1}{n+8}\\right)$",
        "$B = \\frac{1}{8}\\left[\\left(\\frac{1}{73}-\\frac{1}{81}\\right)+\\left(\\frac{1}{65}-\\frac{1}{73}\\right)+\\left(\\frac{1}{57}-\\frac{1}{65}\\right)+\\left(\\frac{1}{49}-\\frac{1}{57}\\right)\\right]$",
        "Teleskopik: $B = \\frac{1}{8}\\left(\\frac{1}{49}-\\frac{1}{81}\\right) = \\frac{1}{8} \\cdot \\frac{81-49}{49 \\times 81} = \\frac{1}{8} \\cdot \\frac{32}{3969} = \\frac{4}{3969} = \\frac{4}{63^2}$",
        "$\\sqrt{B} = \\dfrac{2}{63}$",
        "**Hitung $(A^2\\sqrt{B})^{-1}$:** $A^2 = \\dfrac{1}{16}$, sehingga $A^2\\sqrt{B} = \\dfrac{1}{16} \\times \\dfrac{2}{63} = \\dfrac{2}{1008} = \\dfrac{1}{504}$",
        "$(A^2\\sqrt{B})^{-1} = 504$"
      ],
      rumus: "Teleskopik: $A = \\frac{\\sqrt{a_0}-\\sqrt{a_n}}{\\Delta}$; Pecahan parsial: $\\frac{1}{n(n+k)} = \\frac{1}{k}\\left(\\frac{1}{n}-\\frac{1}{n+k}\\right)$; $63^2 = 3969$"
    }
  },
  {
    no: 20,
    soal: "OSN Matematika 2026 Tingkat Kota\nJika $a, b, c, d$ adalah empat bilangan real berbeda yang memenuhi persamaan\n$(7 + 4\\sqrt{3})^{x^4-8} + (7 - 4\\sqrt{3})^{x^4-8} = 14$\nNilai dari $\\dfrac{a^2-1}{a^2+1} + \\dfrac{b^2-1}{b^2+1} + \\dfrac{c^2-1}{c^2+1} + \\dfrac{d^2-1}{d^2+1}$ adalah....",
    options: [
      "A. $\\dfrac{11 - 2\\sqrt{7}}{3}$",
      "B. $\\dfrac{13 - 2\\sqrt{7}}{3}$",
      "C. $\\dfrac{11 + 2\\sqrt{7}}{3}$",
      "D. $\\dfrac{13 + 2\\sqrt{7}}{3}$"
    ],
    jawaban: "A. $\\dfrac{11 - 2\\sqrt{7}}{3}$",
    pembahasan: {
      konsep: "Gunakan fakta bahwa $(7+4\\sqrt{3})(7-4\\sqrt{3}) = 49-48 = 1$, sehingga $(7-4\\sqrt{3})^k = (7+4\\sqrt{3})^{-k}$. Substitusi $t = (7+4\\sqrt{3})^{x^4-8}$ mengubah persamaan menjadi $t + \\frac{1}{t} = 14$ (persamaan kuadrat sederhana). Kemudian, untuk fungsi $f(x) = \\frac{x^2-1}{x^2+1}$, perhatikan bahwa $f(x) = f(-x)$ (fungsi genap), sehingga $x$ dan $-x$ memberikan nilai yang sama.",
      langkah: [
        "**Sederhanakan persamaan:** Karena $(7+4\\sqrt{3})(7-4\\sqrt{3})=1$, maka $(7-4\\sqrt{3})^{x^4-8} = \\left[(7+4\\sqrt{3})^{x^4-8}\\right]^{-1}$",
        "Misalkan $t = (7+4\\sqrt{3})^{x^4-8} > 0$, maka persamaan menjadi $t + \\dfrac{1}{t} = 14$",
        "Kalikan dengan $t$: $t^2 - 14t + 1 = 0$, sehingga $t = \\dfrac{14 \\pm \\sqrt{196-4}}{2} = 7 \\pm 4\\sqrt{3}$",
        "**Kasus 1:** $t = 7+4\\sqrt{3} = (7+4\\sqrt{3})^1 \\Rightarrow x^4-8 = 1 \\Rightarrow x^4 = 9$",
        "$x^4=9$, sehingga $x^2=3$ dan $x=\\pm\\sqrt{3}$. Jadi dua solusi: $a=\\sqrt{3}$, $b=-\\sqrt{3}$.",
        "**Kasus 2:** $t = 7-4\\sqrt{3} = (7+4\\sqrt{3})^{-1} \\Rightarrow x^4-8 = -1 \\Rightarrow x^4 = 7$",
        "$x^4=7$, sehingga $x^2=\\sqrt{7}$ dan $x=\\pm 7^{1/4}$. Jadi dua solusi: $c=7^{1/4}$, $d=-7^{1/4}$.",
        "**Hitung nilai ekspresi:** Karena $f(x) = \\frac{x^2-1}{x^2+1}$ adalah fungsi genap, $f(x) = f(-x)$.",
        "Untuk $x = \\pm\\sqrt{3}$ ($x^2 = 3$): $\\dfrac{3-1}{3+1} = \\dfrac{2}{4} = \\dfrac{1}{2}$",
        "Untuk $x = \\pm 7^{1/4}$ ($x^2 = \\sqrt{7}$): $\\dfrac{\\sqrt{7}-1}{\\sqrt{7}+1} = \\dfrac{(\\sqrt{7}-1)^2}{(\\sqrt{7}+1)(\\sqrt{7}-1)} = \\dfrac{7-2\\sqrt{7}+1}{7-1} = \\dfrac{8-2\\sqrt{7}}{6} = \\dfrac{4-\\sqrt{7}}{3}$",
        "Jumlah total: $2 \\times \\dfrac{1}{2} + 2 \\times \\dfrac{4-\\sqrt{7}}{3} = 1 + \\dfrac{8-2\\sqrt{7}}{3} = \\dfrac{3+8-2\\sqrt{7}}{3} = \\dfrac{11-2\\sqrt{7}}{3}$"
      ],
      rumus: "$(7+4\\sqrt{3})(7-4\\sqrt{3})=1$; $t+\\frac{1}{t}=14 \\Rightarrow t=7\\pm4\\sqrt{3}$; solusi: $x=\\pm\\sqrt{3}, \\pm 7^{1/4}$; $\\frac{\\sqrt{7}-1}{\\sqrt{7}+1} = \\frac{4-\\sqrt{7}}{3}$"
    }
  },
];

const OlimpiadeBilanganIrasionalPage = () => {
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
          OLIMPIADE - BILANGAN IRASIONAL
        </h1>
        <p className="text-white/50 text-xs text-center mb-1 font-body">Irawan Sutiawan, M.Pd</p>
        <p className="text-white/40 text-xs text-center mb-6 font-body">Bentuk Akar & Bilangan Irasional</p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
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
            <section className="rounded-xl border border-cyan-400/25 bg-card/50 p-4">
              <h2 className="mb-2 font-display text-sm font-bold text-cyan-200">
                Pengertian Bilangan Irasional
              </h2>
              <p className="text-xs leading-relaxed text-white/70">
                Bilangan irasional adalah bilangan real yang tidak dapat dinyatakan sebagai
                perbandingan dua bilangan bulat. Bentuk desimalnya tidak berakhir dan tidak
                berulang secara periodik.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/70">
                Contoh: <InlineMath math="\sqrt{2}" />, <InlineMath math="\sqrt{3}" />, dan <InlineMath math="\pi" />.
                Tidak semua bentuk akar irasional: <InlineMath math="\sqrt{9}=3" /> adalah bilangan rasional.
              </p>
            </section>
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

export default OlimpiadeBilanganIrasionalPage;
