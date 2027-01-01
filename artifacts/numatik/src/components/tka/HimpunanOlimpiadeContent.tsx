import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

const MateriDefinisi = () => (
  <div className="mt-2 space-y-3">
    <p className="text-xs text-white/65 leading-relaxed">
      Himpunan adalah sekumpulan benda atau objek yang didefinisikan dengan jelas.
    </p>
    <div className="grid grid-cols-1 gap-2">
      {[
        { sym: "\\in", label: "Anggota himpunan", ex: "2 \\in A", cls: "cyan" },
        { sym: "\\notin", label: "Bukan anggota himpunan", ex: "5 \\notin A", cls: "rose" },
        { sym: "n(A)", label: "Jumlah anggota himpunan A", ex: "n(\\{1,2,3\\}) = 3", cls: "amber" },
      ].map((item, index) => (
        <div key={index} className={`rounded-xl border border-${item.cls}-400/35 bg-${item.cls}-400/10 px-4 py-3 flex items-center gap-4`}>
          <span className={`shrink-0 w-10 text-center font-bold text-xl text-${item.cls}-300`}>
            <InlineMath math={item.sym} />
          </span>
          <div className="flex-1">
            <div className={`text-xs font-semibold text-${item.cls}-200 mb-0.5`}>{item.label}</div>
            <div className="text-xs text-white/45"><InlineMath math={item.ex} /></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MateriJenisHimpunan = () => (
  <div className="mt-2 space-y-3">
    {[
      { title: "Himpunan Kosong", color: "violet", desc: "Himpunan yang tidak memiliki anggota", formula: "\\{\\} \\text{ atau } \\emptyset", ex: "Contoh: {bilangan asli antara 1 dan 2}" },
      { title: "Himpunan Semesta", color: "blue", desc: "Memuat semua anggota yang dibicarakan", formula: "S", ex: "Dinotasikan dengan huruf S" },
      { title: "Himpunan Bagian", color: "green", desc: "Setiap anggota A juga anggota B", formula: "A \\subseteq B", ex: "Jika A = {1,2}, B = {1,2,3} maka A ⊆ B" },
    ].map((item, index) => (
      <div key={index} className={`rounded-xl border border-${item.color}-400/35 bg-${item.color}-400/10 p-3`}>
        <div className={`text-xs font-bold text-${item.color}-300 mb-1`}>{item.title}</div>
        <div className="text-xs text-white/60 mb-1">{item.desc}</div>
        <div className="text-center text-sm mb-1"><InlineMath math={item.formula} /></div>
        <div className="text-xs text-white/40">{item.ex}</div>
      </div>
    ))}
    <div className="rounded-xl border border-amber-400/35 bg-amber-400/10 p-3">
      <div className="text-xs font-bold text-amber-300 mb-1 text-center">Banyak himpunan bagian</div>
      <div className="text-center mb-2"><BlockMath math="2^n" /></div>
      <div className="text-xs text-white/50 text-center">n = jumlah anggota himpunan</div>
    </div>
    <figure className="flex flex-col items-center gap-2 mt-2">
      <img
        src="/images/tka/himpunan/segitiga-pascal.png"
        alt="Segitiga Pascal untuk himpunan bagian"
        className="w-full rounded-lg shadow-lg border border-white/10 bg-white p-2"
        style={{ maxWidth: "50%" }}
      />
    </figure>
  </div>
);

const MateriDiagramVenn = () => (
  <div className="mt-2 space-y-3">
    <div className="space-y-1 text-xs text-white/65">
      {[
        "Himpunan semesta (S) dibatasi persegi panjang; simbol S di pojok kiri atas.",
        "Setiap himpunan dinyatakan dengan kurva tertutup.",
        "Setiap anggota himpunan berhingga dinyatakan dengan titik bernama.",
      ].map((rule, index) => (
        <div key={index} className="flex items-start gap-2">
          <span className="text-amber-300 font-bold shrink-0">{index + 1}.</span>
          <span>{rule}</span>
        </div>
      ))}
    </div>
    <figure className="flex flex-col items-center gap-2 mt-2">
      <img
        src="/images/tka/himpunan/diagram-venn.png"
        alt="Diagram Venn himpunan A dan B dalam semesta S"
        className="w-full rounded-lg shadow-lg border border-white/10 bg-white p-2"
        style={{ maxWidth: "50%" }}
      />
    </figure>
    <div className="rounded-xl border border-cyan-400/35 bg-cyan-400/10 p-3 text-center">
      <div className="text-xs text-white/50 mb-1">Rumus Diagram Venn dua himpunan:</div>
      <BlockMath math="n(S) = n(A) + n(B) - n(A \\cap B) + n(S \\setminus (A \\cup B))" />
      <div className="grid grid-cols-2 gap-1 mt-2 text-xs text-left text-white/55">
        {[["n(A)", "Jumlah anggota A"], ["n(B)", "Jumlah anggota B"], ["n(A ∩ B)", "Jumlah anggota yang ada di A dan B"], ["n(S \\ (A ∪ B))", "Jumlah anggota di luar A maupun B"]].map(([key, value]) => (
          <div key={key}><span className="text-cyan-300 font-bold">{key}</span> = {value}</div>
        ))}
      </div>
    </div>
  </div>
);

const MateriOperasiHimpunan = () => {
  const operations: {
    label: string;
    sym: string;
    color: string;
    def: string;
    img: string;
    alt: string;
    note?: string;
  }[] = [
    { label: "Irisan", sym: "\\cap", color: "blue", def: "A \\cap B = \\{x \\mid x \\in A \\text{ dan } x \\in B\\}", img: "/images/tka/himpunan/irisan.png", alt: "Diagram irisan" },
    { label: "Saling Lepas", sym: "", color: "slate", def: "", img: "/images/tka/himpunan/saling-lepas.png", alt: "Diagram saling lepas", note: "Dua himpunan tanpa irisan disebut saling lepas." },
    { label: "Gabungan", sym: "\\cup", color: "green", def: "A \\cup B = \\{x \\mid x \\in A \\text{ atau } x \\in B\\}", img: "/images/tka/himpunan/gabungan.png", alt: "Diagram gabungan" },
    { label: "Komplemen", sym: "A^c \\text{ atau } A'", color: "amber", def: "A^c = \\{x \\mid x \\in S \\text{ dan } x \\notin A\\}", img: "/images/tka/himpunan/komplemen.png", alt: "Diagram komplemen" },
    { label: "Selisih", sym: "A - B", color: "rose", def: "A - B = \\{x \\mid x \\in A \\text{ dan } x \\notin B\\}", img: "/images/tka/himpunan/selisih.png", alt: "Diagram selisih" },
    { label: "Beda Setangkup", sym: "\\triangle", color: "violet", def: "A \\triangle B = (A - B) \\cup (B - A)", img: "/images/tka/himpunan/jumlah.png", alt: "Diagram beda setangkup" },
  ];

  return (
    <div className="mt-2 space-y-4">
      {operations.map((operation) => (
        <div key={operation.label} className={`rounded-xl border border-${operation.color}-400/30 bg-${operation.color}-400/10 p-3`}>
          <div className={`text-xs font-bold text-${operation.color}-300 mb-1`}>
            {operation.label}{operation.sym ? <> (<InlineMath math={operation.sym} />)</> : ""}
          </div>
          {operation.note && <div className="text-xs text-white/55 mb-2">{operation.note}</div>}
          {operation.def && <div className="text-center text-xs mb-2"><InlineMath math={operation.def} /></div>}
          <figure className="flex justify-center">
            <img src={operation.img} alt={operation.alt} className="w-full rounded-lg shadow-lg border border-white/10 bg-white p-2" style={{ maxWidth: "50%" }} />
          </figure>
        </div>
      ))}
    </div>
  );
};

const MateriHubunganDuaHimpunan = () => (
  <div className="mt-2 space-y-3">
    <div className="rounded-xl border border-cyan-400/40 bg-cyan-400/10 p-4 text-center">
      <div className="text-xs text-white/50 mb-2">Rumus dua himpunan:</div>
      <div className="overflow-x-auto">
        <BlockMath math="n(A \cup B) = n(A) + n(B) - n(A \cap B)" />
      </div>
    </div>
    <div className="rounded-xl border border-white/10 bg-card/40 p-3">
      <div className="text-xs font-bold text-white/65 mb-2">Contoh:</div>
      <div className="text-xs text-white/55 space-y-1">
        <div>Dari 30 siswa: 16 suka IPA, 12 suka Mat, 5 tidak suka keduanya.</div>
        <div className="text-center mt-2"><InlineMath math="n(I \cup M) = 30 - 5 = 25" /></div>
        <div className="text-center"><InlineMath math="25 = 16 + 12 - n(I \cap M)" /></div>
        <div className="text-center font-bold text-emerald-300"><InlineMath math="n(I \cap M) = 3" /></div>
      </div>
    </div>
  </div>
);

const MateriHubunganTigaHimpunan = () => (
  <div className="mt-2 space-y-3">
    <div className="rounded-xl border border-violet-400/40 bg-violet-400/10 p-4 text-center">
      <div className="text-xs text-white/50 mb-2">Rumus tiga himpunan:</div>
      <div className="overflow-x-auto">
        <BlockMath math="n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(A \cap C) - n(B \cap C) + n(A \cap B \cap C)" />
      </div>
    </div>
    <div className="rounded-xl border border-white/10 bg-card/40 p-3">
      <div className="text-xs font-bold text-white/65 mb-2">Contoh (survei majalah):</div>
      <div className="text-xs text-white/55 space-y-1">
        <div>N=25, T=26, F=26; N∩F=9, N∩T=11, T∩F=8; tidak ketiganya=8</div>
        <div className="text-center mt-1"><InlineMath math="n(N \cup T \cup F) = 60 - 8 = 52" /></div>
        <div className="text-center"><InlineMath math="52 = 25+26+26-11-9-8+n(N \cap T \cap F)" /></div>
        <div className="text-center font-bold text-emerald-300"><InlineMath math="n(N \cap T \cap F) = 3" /></div>
      </div>
    </div>
  </div>
);

const sections = [
  { heading: "A. Definisi", content: <MateriDefinisi /> },
  { heading: "B. Jenis Himpunan", content: <MateriJenisHimpunan /> },
  { heading: "C. Diagram Venn", content: <MateriDiagramVenn /> },
  { heading: "D. Operasi Himpunan", content: <MateriOperasiHimpunan /> },
  { heading: "E. Hubungan Himpunan A dan Himpunan B", content: <MateriHubunganDuaHimpunan /> },
  { heading: "F. Hubungan Himpunan A, Himpunan B dan Himpunan C", content: <MateriHubunganTigaHimpunan /> },
];

const HimpunanOlimpiadeContent = () => (
  <div className="space-y-4 rounded-xl bg-slate-950 p-3 text-white">
    {sections.map((section) => (
      <section key={section.heading} className="rounded-xl border border-white/10 bg-slate-800/70 p-3">
        <h2 className="font-display text-sm font-bold text-amber-300">{section.heading}</h2>
        {section.content}
      </section>
    ))}
  </div>
);

export default HimpunanOlimpiadeContent;
