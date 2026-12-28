import "katex/dist/katex.min.css";
import { InlineMath } from "react-katex";

const gambar2 = "https://drive.google.com/thumbnail?id=1WWS1lbImZFDhToj80VtPyzzibMYcKS_A&sz=w800";
const gambar3 = "https://drive.google.com/thumbnail?id=1vd7QOBgTEIqXKktFDXeYBWFNz0lFvZdj&sz=w800";
const gambar4 = "https://drive.google.com/thumbnail?id=1xI0V9muTGSih_Qpna2KJM88jVHJpyX9D&sz=w800";
const gambar5 = "https://drive.google.com/thumbnail?id=1neOkV531-h1fDFifUrbj7NXByNzC-ojL&sz=w800";
const gambar6 = "https://drive.google.com/thumbnail?id=1oagqYpnJzQlgTLZZE0m2d2zRpPAyBcX4&sz=w800";
const gambar7 = "https://drive.google.com/thumbnail?id=1UcwNra0dRvuMrCZyg7j6Bz84GA7QJE23&sz=w800";
const gambar8 = "https://drive.google.com/thumbnail?id=1hvpMIZ7aSxZ5DPCH3JLq2-Q4Wx4ux9bw&sz=w800";
const gambar9 = "https://drive.google.com/thumbnail?id=1MgtZrHGmNl1maoUCtIV0VskCTd-NYNH1&sz=w800";
const gambar10 = "https://drive.google.com/thumbnail?id=1j1CV3PAj1_G1z8dnhwKeY0M1V3lUJZZD&sz=w800";
const gambar11 = "https://drive.google.com/thumbnail?id=1CuCTC1EzP10kOIspa_KWSjFnWz9LFdRD&sz=w800";
const gambar12 = "https://drive.google.com/thumbnail?id=1DpHlWvzdBSR62ux_X8Uinkpzhko10RjS&sz=w800";
const gambar13 = "https://drive.google.com/thumbnail?id=1-tXJ8fspwZJKxkfUC961Z5W8zAjR6a3S&sz=w800";
const gambar14 = "https://drive.google.com/thumbnail?id=1-tXJ8fspwZJKxkfUC961Z5W8zAjR6a3S&sz=w800";

const renderWithLatex = (text: string) => {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, index) =>
    part.startsWith("$") && part.endsWith("$")
      ? <InlineMath key={index} math={part.slice(1, -1)} />
      : <span key={index}>{part}</span>
  );
};

const SudutPosNegSVG = () => (
  <svg viewBox="0 0 340 195" className="w-1/2 max-w-[14rem] mx-auto" style={{ background: "transparent" }}>
    <defs>
      <marker id="tka-ah-gsv" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M 0 0 L 6 3.5 L 0 7 Z" fill="var(--icon-color)" />
      </marker>
      <marker id="tka-ah-gsv-yellow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M 0 0 L 6 3.5 L 0 7 Z" fill="#F0C040" />
      </marker>
    </defs>
    <line x1="80" y1="120" x2="150" y2="120" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#tka-ah-gsv)" />
    <line x1="80" y1="120" x2="40" y2="72" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#tka-ah-gsv)" />
    <path d="M 116,120 A 36,36 0 0,0 56.9,92.4" fill="none" stroke="#F0C040" strokeWidth="1.8" markerEnd="url(#tka-ah-gsv-yellow)" />
    <text x="74" y="136" fill="#38bdf8" fontSize="13" fontFamily="serif" fontStyle="italic">O</text>
    <text x="152" y="116" fill="#38bdf8" fontSize="13" fontFamily="serif" fontStyle="italic">A</text>
    <text x="28" y="72" fill="#38bdf8" fontSize="13" fontFamily="serif" fontStyle="italic">B</text>
    <text x="95" y="108" fill="#38bdf8" fontSize="12" fontFamily="serif" fontStyle="italic">θ</text>
    <text x="80" y="155" fill="#38bdf8" fontSize="11" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Sudut Positif (+)</text>
    <text x="80" y="170" fill="#38bdf8" fontSize="8.5" textAnchor="middle" opacity="0.85">berlawanan arah jarum jam</text>
    <line x1="170" y1="10" x2="170" y2="185" stroke="var(--icon-stroke)" strokeWidth="0.5" strokeDasharray="4,4" opacity="0.35" />
    <line x1="250" y1="80" x2="320" y2="80" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#tka-ah-gsv)" />
    <line x1="250" y1="80" x2="210" y2="128" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#tka-ah-gsv)" />
    <path d="M 286,80 A 36,36 0 0,1 226.9,107.6" fill="none" stroke="#F0C040" strokeWidth="1.8" markerEnd="url(#tka-ah-gsv-yellow)" />
    <text x="244" y="96" fill="#38bdf8" fontSize="13" fontFamily="serif" fontStyle="italic">O</text>
    <text x="322" y="76" fill="#38bdf8" fontSize="13" fontFamily="serif" fontStyle="italic">A</text>
    <text x="198" y="132" fill="#38bdf8" fontSize="13" fontFamily="serif" fontStyle="italic">B</text>
    <text x="262" y="100" fill="#38bdf8" fontSize="12" fontFamily="serif" fontStyle="italic">-θ</text>
    <text x="250" y="155" fill="#38bdf8" fontSize="11" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Sudut Negatif (-)</text>
    <text x="250" y="170" fill="#38bdf8" fontSize="8.5" textAnchor="middle" opacity="0.85">searah arah jarum jam</text>
  </svg>
);

type MaterialItem =
  | { type: "text"; value: string }
  | { type: "image"; src: string; caption: string }
  | { type: "svg"; caption: string };

type MaterialSection = {
  heading: string;
  items: MaterialItem[];
};

const materiSections: MaterialSection[] = [
  {
    heading: "A. Definisi Sudut",
    items: [
      {
        type: "text",
        value: `Sebuah sudut dibentuk ketika dua garis yang berbeda bertemu di satu titik. Sudut adalah besaran rotasi suatu ruas garis dari satu titik pangkalnya ke posisi yang lain. Selain itu, dalam bangun dua dimensi yang beraturan, sudut dapat pula diartikan sebagai ruang antara dua buah ruas garis lurus yang saling berpotongan.`
      }
    ]
  },
  {
    heading: "B. Sudut Positif dan Sudut Negatif",
    items: [
      {
        type: "text",
        value: `Ruas garis $\\overline{OA}$ diputar terhadap titik $O$ ke garis $\\overline{OB}$ sehingga diperoleh sudut $AOB$ dan dapat ditulis dengan $\\angle AOB$.`
      },
      { type: "svg", caption: "Gambar 1: Pengukuran Sudut Positif dan Sudut Negatif" },
      {
        type: "text",
        value: `Untuk mengukur sudut dilakukan berlawanan dengan arah jarum jam yang disebut dengan sudut positif, sedangkan jika pengukuran dilakukan searah jarum jam maka dituliskan sudut negatif.

Jadi besar sudut itu selalu positif, jika ada sudut yang dituliskan negatif, itu bukan besar sudut yang sebenarnya, hanya cara mengukurnya yang dilakukan berbeda.

Misalnya tertulis sudut $\\angle AOB = -30^\\circ$, sudut sebenarnya adalah $\\angle AOB = 360^\\circ - 30^\\circ = 330^\\circ$.`
      }
    ]
  },
  {
    heading: "C. Ukuran Sudut",
    items: [
      {
        type: "text",
        value: `Berdasarkan ukurannya, sudut dibagi dalam beberapa jenis yaitu:

1. Sudut $0^\\circ$, pada sudut nol derajat tidak terdapat perputaran;
2. Sudut $90^\\circ$ sering juga disebut dengan sudut siku-siku, sudut yang terbentuk dari seperempat putaran;
3. Sudut $180^\\circ$, sudut yang terbentuk dari setengah putaran;
4. Sudut $360^\\circ$, sudut yang terbentuk dari satu putaran penuh;
5. Sudut lancip, yaitu sudut yang besarnya $0^\\circ < \\theta < 90^\\circ$;
6. Sudut tumpul, yaitu sudut yang besarnya $90^\\circ < \\theta < 180^\\circ$;
7. Sudut refleks, yaitu sudut yang besarnya $180^\\circ < \\theta < 360^\\circ$.`
      }
    ]
  },
  {
    heading: "D. Sudut Yang Bersebelahan",
    items: [
      {
        type: "text",
        value: `Sudut yang bersebelahan adalah sudut yang memiliki titik pusat sama dan memiliki salah satu sisi yang sama.`
      },
      { type: "image", src: gambar2, caption: "Gambar 2: Sudut Bersebelahan" }
    ]
  },
  {
    heading: "E. Sudut Pada Satu Titik",
    items: [
      {
        type: "text",
        value: `Sudut pada satu titik adalah sudut yang terbentuk oleh beberapa garis (2 garis atau lebih) dan jumlah keseluruhan sudut (dalam 1 putaran) adalah $360^\\circ$.`
      },
      { type: "image", src: gambar3, caption: "Gambar 3: Jumlah Sudut Dalam 1 Putaran" }
    ]
  },
  {
    heading: "F. Sudut Berpelurus (Sudut Suplemen)",
    items: [
      {
        type: "text",
        value: `Sudut yang berpelurus adalah dua buah sudut yang membentuk sudut $180^\\circ$. Masing-masing sudut tersebut saling berpelurus satu dengan yang lainnya.`
      },
      { type: "image", src: gambar4, caption: "Gambar 4: Sudut Saling Berpelurus" },
      {
        type: "text",
        value: `Pada gambar kedua ini sudut $a^\\circ$ dan sudut $c^\\circ$ atau sudut $b^\\circ$ dan sudut $d^\\circ$ adalah sudut-sudut yang berlawanan pada tali busur sebuah bangun segi empat dikatakan saling berpelurus, sehingga $a^\\circ + c^\\circ = 180^\\circ$ atau $b^\\circ + d^\\circ = 180^\\circ$.`
      },
      { type: "image", src: gambar6, caption: "Gambar 6: Sudut Saling Berpelurus 3" },
      {
        type: "text",
        value: `Pada gambar ketiga ini sudut $a^\\circ$ dan sudut $b^\\circ$ adalah sudut-sudut yang terletak di antara 2 garis sejajar yang berpotongan dengan garis transversal adalah sudut berpelurus, sehingga $a^\\circ + b^\\circ = 180^\\circ$.`
      },
      { type: "image", src: gambar5, caption: "Gambar 5: Sudut Saling Berpelurus 2" }
    ]
  },
  {
    heading: "G. Sudut Berpenyiku (Sudut Komplemen)",
    items: [
      {
        type: "text",
        value: `Sudut yang saling berpenyiku adalah dua buah sudut yang membentuk sudut $90^\\circ$. Masing-masing sudut tersebut saling berpenyiku satu dengan yang lainnya.`
      },
      { type: "image", src: gambar7, caption: "Gambar 7: Sudut Saling Berpenyiku" }
    ]
  },
  {
    heading: "H. Sudut Bertolak Belakang (Sudut Berlawanan)",
    items: [
      {
        type: "text",
        value: `Sudut bertolak belakang atau sudut berlawanan adalah sudut dengan sisi-sisi yang bertolak belakang pada sebuah titik potong dari dua buah garis, dan besar kedua sudut yang bertolak belakang ini adalah sama.`
      },
      { type: "image", src: gambar8, caption: "Gambar 8: Sudut Saling Bertolak Belakang" },
      { type: "image", src: gambar11, caption: "Gambar 11: Sudut Bertolak Belakang 2" },
      {
        type: "text",
        value: `Pada dua garis sejajar yang dipotong oleh garis transversal terdapat juga sudut bertolak belakang.`
      }
    ]
  },
  {
    heading: "I. Sudut Berseberangan",
    items: [
      {
        type: "text",
        value: `Sudut yang berseberangan adalah sudut yang terbentuk secara berlawanan pada suatu garis transversal yang berada di antara dua buah garis sejajar. Besar sudut yang berseberangan adalah sama.`
      },
      { type: "image", src: gambar9, caption: "Gambar 9: Sudut Berseberangan" }
    ]
  },
  {
    heading: "J. Sudut Sehadap",
    items: [
      {
        type: "text",
        value: `Sudut sehadap adalah sudut yang memiliki posisi yang serupa (sama tetapi beda tempat) yang dihubungkan oleh sebuah garis transversal dan sepasang garis sejajar. Garis transversal yang memotong pasangan garis sejajar menghasilkan empat pasang sudut sehadap dan setiap pasang sudut itu besarnya adalah sama.`
      },
      { type: "image", src: gambar10, caption: "Gambar 10: Sudut Saling Sehadap" }
    ]
  },
  {
    heading: "K. Sudut Sepihak",
    items: [
      {
        type: "text",
        value: `Saat dua garis sejajar dipotong garis ketiga dapat kita peroleh sudut sepihak. Ada dua jenis sudut sepihak yaitu sudut sepihak dalam dan sudut sepihak luar. Sudut luar sepihak adalah sudut yang berada di sisi luar dan berada pada sisi yang sama. Sedangkan sudut dalam sepihak adalah sudut yang berada di sisi dalam dan berada pada sisi yang sama.

Jumlah sepasang sudut sepihak (dalam atau luar) selalu $180^\\circ$, yaitu $\\angle_{\\text{dalam}} + \\angle_{\\text{dalam}} = 180^\\circ$.`
      },
      { type: "image", src: gambar12, caption: "Gambar 12: Sudut Saling Sepihak" }
    ]
  },
  {
    heading: "L. Sudut pada Segitiga",
    items: [
      {
        type: "text",
        value: `Jumlah Total Sudut pada Segitiga

Jumlah total sudut dalam sebuah segitiga adalah $180^\\circ$, yaitu $\\angle A + \\angle B + \\angle C = 180^\\circ$.`
      },
      { type: "image", src: gambar13, caption: "Gambar 13: Jumlah Sudut pada Segitiga" },
      {
        type: "text",
        value: `Sudut pada segitiga sama sisi, segitiga sama kaki, dan segitiga sembarang.`
      },
      { type: "image", src: gambar14, caption: "Gambar 14: Sudut-sudut pada Segitiga" }
    ]
  },
  {
    heading: "M. Menghitung Jumlah Sudut Segi Banyak (Poligon)",
    items: [
      {
        type: "text",
        value: `1. Konsep Dasar & Penalaran Deduktif

Segi banyak (poligon) merujuk pada bangun datar seperti segi lima, segi enam, segi tujuh, dan seterusnya. Untuk mengetahui total sudut dalam dari sebuah segi banyak, kita bisa menggunakan penalaran deduktif (melihat pola dari bangun datar sebelumnya).

Jumlah sudut segi lima dapat dihitung dengan berpatokan pada jumlah sudut segi empat.

Jumlah sudut segi enam dihitung berdasarkan jumlah sudut segi lima, dan pola ini terus berlanjut.`
      },
      {
        type: "text",
        value: `2. Rumus Umum Jumlah Sudut

Dengan melihat pola yang terbentuk mulai dari segitiga, segi empat, segi lima, dan seterusnya, dapat ditarik sebuah kesimpulan rumus baku untuk mencari jumlah sudut segi banyak (segi-$n$):

$S_n = (n - 2) \\times 180^\\circ, \\quad n \\geq 3, \\; n \\in \\mathbb{N}$

Keterangan Variabel:
- $n$ mewakili banyaknya sisi atau sudut pada bangun tersebut.
- Syaratnya adalah $n \\geq 3$ (karena bangun datar minimal memiliki 3 sisi, yaitu segitiga).
- $n \\in \\mathbb{N}$ adalah himpunan bilangan asli, yang berarti jumlah sisi harus berupa bilangan bulat positif utuh.`
      }
    ]
  }
];

const MateriImage = ({ src, caption }: { src: string; caption: string }) => (
  <div className="my-3 flex flex-col items-center">
    <img
      src={src}
      alt={caption}
      className="w-1/2 max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 bg-white/5"
      onError={(event) => {
        event.currentTarget.style.display = "none";
        const placeholder = event.currentTarget.nextElementSibling;
        if (placeholder instanceof HTMLElement) placeholder.style.display = "flex";
      }}
    />
    <div
      className="hidden w-1/2 max-w-[10rem] sm:max-w-[12rem] items-center justify-center rounded-lg border border-border/40 bg-white/5 text-white/40 text-xs italic py-8"
      aria-label={caption}
    >
      {caption}
    </div>
    <p className="text-xs text-white/40 mt-1 italic">{caption}</p>
  </div>
);

const renderText = (value: string) => (
  <div className="font-body text-sm text-white/80 whitespace-pre-wrap leading-relaxed mb-2">
    {value.split("\n").map((line, index) => {
      const trimmed = line.trim();
      if (/^\d+\. [A-Z]/.test(trimmed) && !trimmed.includes("$") && !trimmed.endsWith(";") && !trimmed.endsWith(",")) {
        return <div key={index} className="mt-4 mb-1 font-bold text-yellow-400 text-sm">{renderWithLatex(trimmed)}</div>;
      }
      if (/^Rumus/.test(trimmed)) {
        return <div key={index} className="mt-3 mb-1 font-semibold text-yellow-300 text-xs uppercase tracking-wide">{renderWithLatex(trimmed)}</div>;
      }
      if (trimmed.startsWith("$") && trimmed.endsWith("$") && trimmed.length > 2) {
        return (
          <div key={index} className="my-3 px-4 py-3 rounded-xl border-2 border-cyan-400/60 bg-cyan-950/40 text-center font-bold text-white text-base shadow-lg shadow-cyan-900/30">
            <span className="block text-[10px] text-cyan-400 font-semibold uppercase tracking-widest mb-1">Rumus Penting</span>
            {renderWithLatex(trimmed)}
          </div>
        );
      }
      if (trimmed === "") return <div key={index} className="h-2" />;
      return <div key={index} className="mb-1">{renderWithLatex(line)}</div>;
    })}
  </div>
);

const GarisSudutRingkasanMateri = () => (
  <div className="space-y-3">
    {materiSections.map((section) => (
      <section key={section.heading} className="rounded-lg border border-white/10 bg-slate-950/30 p-3">
        <h2 className="mb-3 font-display text-sm font-bold text-amber-300">{section.heading}</h2>
        {section.items.map((item, index) => {
          if (item.type === "image") return <MateriImage key={index} src={item.src} caption={item.caption} />;
          if (item.type === "svg") {
            return (
              <div key={index} className="my-3 flex flex-col items-center">
                <SudutPosNegSVG />
                <p className="text-xs text-white/40 mt-1 italic">{item.caption}</p>
              </div>
            );
          }
          return <div key={index}>{renderText(item.value)}</div>;
        })}
      </section>
    ))}
  </div>
);

export default GarisSudutRingkasanMateri;
