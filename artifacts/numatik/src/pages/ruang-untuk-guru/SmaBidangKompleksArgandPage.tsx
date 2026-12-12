import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";

type ExampleCopy = {
  title: string;
  prompt: string;
  questionMath: string;
  steps: { text: string; math: string }[];
  answerMath: string;
  conclusion: string;
};

type SectionCopy = {
  title: string;
  summary: string;
  examples: ExampleCopy[];
};

const id = {
  title: "Bidang Kompleks: Diagram Argand dan Representasi Geometris Operasi",
  eyebrow: "BILANGAN KOMPLEKS · PEMINATAN MIPA · BUKU ANIMASI SMA",
  intro:
    "Bilangan kompleks bukan cuma deretan simbol—setiap bilangan punya titik dan vektor di sebuah bidang! Yuk, petakan bilangan, geser vektornya, lalu lihat bagaimana operasi aljabar berubah menjadi gerakan geometris.",
  back: "Kembali ke Bilangan Kompleks",
  summaryTitle: "Ringkasan Intisari",
  summary:
    "Pada diagram Argand, komponen real menjadi koordinat mendatar dan koefisien imajiner menjadi koordinat tegak. Penjumlahan dan pengurangan bekerja seperti operasi vektor, sedangkan perkalian dapat mengubah panjang dan arah.",
  mapTitle: "Peta ke Bidang Argand",
  mapText:
    "Pasangkan bilangan kompleks dengan titik berkoordinat real dan imajiner. Jarak titik dari pusat bidang memberi modulus bilangan tersebut.",
  vectorTitle: "Operasi sebagai Gerakan",
  vectorText:
    "Penjumlahan menggabungkan vektor. Pengurangan menambahkan vektor lawan. Perkalian dengan satuan imajiner memutar vektor seperempat putaran berlawanan arah jarum jam.",
  formulaLabel: "Rumus inti",
  examplesTitle: "Contoh dan Pembahasan",
  questionLabel: "Soal",
  solutionLabel: "Langkah demi langkah",
  answerLabel: "Jawaban",
  easyLabel: "Mudah",
  mediumLabel: "Sedang",
  hardLabel: "Sulit",
  visualTitle: "Studio Gerak Bilangan Kompleks",
  visualIntro:
    "Atur dua bilangan, lalu pilih gerakannya. Titik berwarna menunjukkan bilangan pertama, bilangan kedua atau vektor lawannya, dan hasil operasi pada bidang Argand.",
  chartAria:
    "Diagram Argand interaktif yang menampilkan dua bilangan kompleks dan hasil operasi geometrisnya.",
  realAxis: "Sumbu real",
  imaginaryAxis: "Sumbu imajiner",
  firstNumber: "Bilangan pertama",
  secondNumber: "Bilangan kedua",
  realCoefficient: "Komponen real",
  imaginaryCoefficient: "Koefisien imajiner",
  addMode: "Jumlahkan vektor",
  subtractMode: "Kurangkan vektor",
  rotateMode: "Putar dengan i",
  multiplyMode: "Kalikan bilangan",
  resultLabel: "Hasil dan koordinat",
  firstLegend: "z₁",
  secondLegend: "z₂ / −z₂",
  resultLegend: "Hasil",
  reset: "Atur ulang",
  tipTitle: "Trik jitu",
  tip:
    "Untuk penjumlahan, bayangkan ujung vektor pertama menjadi pangkal vektor kedua. Untuk pengurangan, balik arah vektor kedua terlebih dahulu. Saat mengalikan dengan i, tukar koordinat dan ubah tanda koordinat real.",
  outroTitle: "Simbolnya punya gerakan!",
  outro:
    "Coba ubah koefisien dan pilih operasi di Studio Gerak. Amati titik hasilnya—operasi yang berbeda memberi lintasan yang berbeda pula. Berikutnya, kita akan mengukur jarak dan sudut pada bidang kompleks.",
  sections: [
    {
      title: "Membaca Titik pada Diagram Argand",
      summary:
        "Bilangan kompleks dapat dipandang sebagai titik sekaligus vektor dari titik asal. Komponen real menentukan posisi mendatar, sedangkan koefisien imajiner menentukan posisi tegak.",
      examples: [
        {
          title: "Memetakan bilangan ke titik",
          prompt: "Tentukan koordinat titik yang mewakili bilangan kompleks ini.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Baca komponen real sebagai koordinat mendatar.", math: "a=3" },
            { text: "Baca koefisien imajiner sebagai koordinat tegak.", math: "b=2" },
            { text: "Tuliskan pasangan koordinat titiknya.", math: "P=(a,b)=(3,2)" },
          ],
          answerMath: "z=3+2i\\quad\\longleftrightarrow\\quad P(3,2)",
          conclusion: "Titiknya berada 3 satuan ke kanan dan 2 satuan ke atas dari titik asal.",
        },
        {
          title: "Menentukan letak dan jarak titik",
          prompt: "Tentukan koordinat, kuadran, dan modulus bilangan kompleks berikut.",
          questionMath: "z=-4+i",
          steps: [
            { text: "Ambil komponen real dan koefisien imajiner sebagai koordinat.", math: "P=(-4,1)" },
            { text: "Koordinat mendatar negatif dan koordinat tegak positif menempatkan titik di kuadran II.", math: "x<0,\\quad y>0" },
            { text: "Gunakan teorema Pythagoras untuk menghitung jarak dari pusat.", math: "|z|=\\sqrt{(-4)^2+1^2}=\\sqrt{17}" },
          ],
          answerMath: "P=(-4,1),\\quad |z|=\\sqrt{17}",
          conclusion: "Titik berada di kuadran II dan berjarak √17 satuan dari titik asal.",
        },
        {
          title: "Mengubah titik menjadi bilangan kompleks",
          prompt: "Titik P memiliki koordinat (−2,−3). Tuliskan bilangan kompleks yang diwakilinya beserta titik konjugatnya.",
          questionMath: "P=(-2,-3)",
          steps: [
            { text: "Komponen mendatar menjadi bagian real dan koordinat tegak menjadi koefisien imajiner.", math: "z=-2-3i" },
            { text: "Konjugat mempertahankan bagian real dan membalik tanda koefisien imajiner.", math: "\\overline{z}=-2+3i" },
            { text: "Titik konjugat merupakan pantulan terhadap sumbu real.", math: "\\overline{P}=(-2,3)" },
          ],
          answerMath: "z=-2-3i,\\quad \\overline{P}=(-2,3)",
          conclusion: "Titik asal berada di kuadran III, sedangkan titik konjugatnya berada tepat di atasnya pada kuadran II.",
        },
      ],
    },
    {
      title: "Penjumlahan dan Pengurangan sebagai Operasi Vektor",
      summary:
        "Jumlahkan atau kurangkan koordinat yang bersesuaian. Secara gambar, penjumlahan bisa dibuat dengan menyambungkan pangkal ke ujung; pengurangan dilakukan dengan menambahkan vektor lawan.",
      examples: [
        {
          title: "Menjumlahkan dua vektor",
          prompt: "Hitung jumlahnya dan tentukan koordinat vektor hasil.",
          questionMath: "(2+i)+(1+3i)",
          steps: [
            { text: "Kelompokkan bagian real dan koefisien imajiner.", math: "(2+1)+(1+3)i" },
            { text: "Jumlahkan masing-masing komponen.", math: "3+4i" },
            { text: "Baca komponen hasil sebagai koordinat vektor.", math: "(2,1)+(1,3)=(3,4)" },
          ],
          answerMath: "z_1+z_2=3+4i\\quad\\longleftrightarrow\\quad(3,4)",
          conclusion: "Vektor hasil berujung di titik (3,4), sesuai aturan ujung-ke-pangkal.",
        },
        {
          title: "Mengurangkan dengan vektor lawan",
          prompt: "Hitung selisih, lalu tunjukkan cara geometrisnya sebagai penjumlahan vektor.",
          questionMath: "(4+2i)-(1-i)",
          steps: [
            { text: "Balik arah vektor kedua dengan mengubah tanda kedua komponennya.", math: "-(1-i)=-1+i" },
            { text: "Tambahkan vektor lawan itu ke vektor pertama.", math: "(4+2i)+(-1+i)=3+3i" },
            { text: "Baca koordinat hasilnya.", math: "(4,2)-(1,-1)=(3,3)" },
          ],
          answerMath: "z_1-z_2=3+3i\\quad\\longleftrightarrow\\quad(3,3)",
          conclusion: "Mengurangkan z₂ sama dengan menambahkan −z₂, jadi ujung vektor hasil berada di (3,3).",
        },
        {
          title: "Menentukan perpindahan antara dua titik",
          prompt: "Titik A=(1,2) dan B=(4,−1). Tentukan bilangan kompleks yang mewakili perpindahan dari A ke B dan panjangnya.",
          questionMath: "z_A=1+2i,\\quad z_B=4-i",
          steps: [
            { text: "Perpindahan dari A ke B diperoleh dengan mengurangi posisi awal dari posisi akhir.", math: "z_B-z_A=(4-i)-(1+2i)" },
            { text: "Kurangkan komponen real dan koefisien imajiner.", math: "z_B-z_A=3-3i" },
            { text: "Hitung panjang vektor perpindahan.", math: "|z_B-z_A|=\\sqrt{3^2+(-3)^2}=3\\sqrt{2}" },
          ],
          answerMath: "z_B-z_A=3-3i,\\quad |z_B-z_A|=3\\sqrt{2}",
          conclusion: "Vektor dari A ke B bergerak 3 satuan ke kanan dan 3 satuan ke bawah.",
        },
      ],
    },
    {
      title: "Perkalian sebagai Rotasi dan Perubahan Skala",
      summary:
        "Perkalian dengan i memutar vektor seperempat putaran berlawanan arah jarum jam tanpa mengubah panjangnya. Perkalian dengan bilangan real mengubah skala; perkalian kompleks umum menggabungkan perubahan komponen.",
      examples: [
        {
          title: "Memutar vektor dengan satuan imajiner",
          prompt: "Kalikan bilangan ini dengan i dan jelaskan perubahan koordinatnya.",
          questionMath: "z=2-3i",
          steps: [
            { text: "Kalikan setiap suku dengan satuan imajiner.", math: "iz=2i-3i^2" },
            { text: "Gunakan kuadrat satuan imajiner bernilai negatif satu.", math: "iz=3+2i" },
            { text: "Bandingkan koordinat sebelum dan sesudah diputar.", math: "(2,-3)\\longrightarrow(3,2)" },
          ],
          answerMath: "iz=3+2i",
          conclusion: "Vektor berputar 90° berlawanan arah jarum jam, sementara panjangnya tetap √13.",
        },
        {
          title: "Rotasi setengah putaran",
          prompt: "Tentukan hasil perkalian dengan −1 dan gambarkan perubahan posisinya.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Kalikan bagian real dan imajiner dengan −1.", math: "-z=-(3+2i)" },
            { text: "Sederhanakan kedua komponennya.", math: "-z=-3-2i" },
            { text: "Baca perpindahan titik pada diagram.", math: "(3,2)\\longrightarrow(-3,-2)" },
          ],
          answerMath: "-z=-3-2i",
          conclusion: "Perkalian dengan −1 memutar vektor 180° terhadap titik asal tanpa mengubah panjang.",
        },
        {
          title: "Menganalisis perkalian kompleks umum",
          prompt: "Kalikan dua bilangan kompleks dan tentukan koordinat serta modulus hasilnya.",
          questionMath: "(1+i)(3+2i)",
          steps: [
            { text: "Gunakan sifat distributif untuk mengalikan setiap suku.", math: "3+2i+3i+2i^2" },
            { text: "Ganti kuadrat satuan imajiner dengan −1, lalu gabungkan suku sejenis.", math: "1+5i" },
            { text: "Tentukan titik hasil dan panjangnya.", math: "(1,5),\\quad |1+5i|=\\sqrt{26}" },
          ],
          answerMath: "(1+i)(3+2i)=1+5i,\\quad |1+5i|=\\sqrt{26}",
          conclusion: "Hasilnya berada di titik (1,5). Modulusnya √26, sama dengan hasil kali modulus kedua faktor.",
        },
      ],
    },
  ],
} satisfies {
  title: string;
  eyebrow: string;
  intro: string;
  back: string;
  summaryTitle: string;
  summary: string;
  mapTitle: string;
  mapText: string;
  vectorTitle: string;
  vectorText: string;
  formulaLabel: string;
  examplesTitle: string;
  questionLabel: string;
  solutionLabel: string;
  answerLabel: string;
  easyLabel: string;
  mediumLabel: string;
  hardLabel: string;
  visualTitle: string;
  visualIntro: string;
  chartAria: string;
  realAxis: string;
  imaginaryAxis: string;
  firstNumber: string;
  secondNumber: string;
  realCoefficient: string;
  imaginaryCoefficient: string;
  addMode: string;
  subtractMode: string;
  rotateMode: string;
  multiplyMode: string;
  resultLabel: string;
  firstLegend: string;
  secondLegend: string;
  resultLegend: string;
  reset: string;
  tipTitle: string;
  tip: string;
  outroTitle: string;
  outro: string;
  sections: SectionCopy[];
};

type LessonCopy = typeof id;

type OperationMode = "add" | "subtract" | "rotate" | "multiply";
type ComplexValues = { a: number; b: number; c: number; d: number };

const localizeFormula = (formula: string, language: Language) =>
  language === "id" || language === "ru"
    ? formula.replace(/(\d)\.(\d)/g, "$1{,}")
    : formula;

const formatComplex = (real: number, imaginary: number) => {
  const clean = (value: number) => (Math.abs(value) < 1e-9 ? 0 : Number(value.toFixed(2)));
  const realPart = clean(real);
  const imaginaryPart = clean(imaginary);
  const realText = String(realPart);
  if (imaginaryPart === 0) return realText;
  const imaginaryText = `${Math.abs(imaginaryPart) === 1 ? "" : Math.abs(imaginaryPart)}i`;
  if (realPart === 0) return `${imaginaryPart < 0 ? "-" : ""}${imaginaryText}`;
  return `${realText}${imaginaryPart < 0 ? "-" : "+"}${imaginaryText}`;
};

const OperationExplorer = ({
  copy,
  language,
}: {
  copy: LessonCopy;
  language: Language;
}) => {
  const [mode, setMode] = useState<OperationMode>("add");
  const [values, setValues] = useState<ComplexValues>({ a: 2, b: 1, c: 1, d: 3 });
  const result = {
    add: { real: values.a + values.c, imaginary: values.b + values.d },
    subtract: { real: values.a - values.c, imaginary: values.b - values.d },
    rotate: { real: -values.b, imaginary: values.a },
    multiply: {
      real: values.a * values.c - values.b * values.d,
      imaginary: values.a * values.d + values.b * values.c,
    },
  }[mode];
  const secondVector = mode === "subtract"
    ? { real: -values.c, imaginary: -values.d }
    : { real: values.c, imaginary: values.d };
  const extent = Math.max(
    5,
    Math.min(
      20,
      Math.ceil(Math.max(
        Math.abs(values.a),
        Math.abs(values.b),
        Math.abs(values.c),
        Math.abs(values.d),
        Math.abs(result.real),
        Math.abs(result.imaginary),
      ) + 1),
    ),
  );
  const scale = 112 / extent;
  const point = (real: number, imaginary: number) => ({
    x: 200 + real * scale,
    y: 155 - imaginary * scale,
  });
  const origin = point(0, 0);
  const firstPoint = point(values.a, values.b);
  const secondPoint = point(
    mode === "add" || mode === "subtract" ? values.a + secondVector.real : values.c,
    mode === "add" || mode === "subtract" ? values.b + secondVector.imaginary : values.d,
  );
  const resultPoint = point(result.real, result.imaginary);
  const tickStep = extent > 10 ? 2 : 1;
  const tickValues = Array.from(
    { length: Math.floor((extent * 2) / tickStep) + 1 },
    (_, index) => -extent + index * tickStep,
  );
  const modes: { key: OperationMode; label: string }[] = [
    { key: "add", label: copy.addMode },
    { key: "subtract", label: copy.subtractMode },
    { key: "rotate", label: copy.rotateMode },
    { key: "multiply", label: copy.multiplyMode },
  ];

  const updateValue = (key: keyof ComplexValues, value: number) =>
    setValues((current) => ({ ...current, [key]: value }));

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900/95 via-indigo-950/80 to-slate-900/95 p-5 shadow-xl shadow-indigo-950/30 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-cyan-200" aria-hidden="true" />
        <h2 className="font-display text-xl font-black text-white sm:text-2xl">{copy.visualTitle}</h2>
      </div>
      <p className="mb-5 text-sm leading-6 text-slate-300">{copy.visualIntro}</p>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={copy.visualTitle}>
        {modes.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key)}
            aria-pressed={mode === key}
            className={`rounded-full border px-3 py-2 text-xs font-bold transition-colors sm:text-sm ${
              mode === key
                ? "border-cyan-200 bg-cyan-300 text-slate-950"
                : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(250px,0.7fr)]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-2 sm:p-4">
          <svg
            viewBox="0 0 400 310"
            role="img"
            aria-label={copy.chartAria}
            className="h-auto w-full overflow-visible"
          >
            <defs>
              <marker id="argand-arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#22d3ee" />
              </marker>
              <marker id="argand-arrow-violet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#a78bfa" />
              </marker>
              <marker id="argand-arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#fb7185" />
              </marker>
            </defs>
            <rect x="14" y="12" width="372" height="280" rx="18" fill="#0b1220" />
            {tickValues.map((value) => {
              const x = point(value, 0).x;
              const y = point(0, value).y;
              return (
                <g key={value}>
                  <line x1={x} y1="35" x2={x} y2="275" stroke="#334155" strokeWidth="1" />
                  <line x1="30" y1={y} x2="370" y2={y} stroke="#334155" strokeWidth="1" />
                  <text x={x} y={origin.y + 17} textAnchor="middle" fill="#94a3b8" fontSize="9">{value}</text>
                  {value !== 0 && <text x={origin.x - 9} y={y + 3} textAnchor="end" fill="#94a3b8" fontSize="9">{value}</text>}
                </g>
              );
            })}
            <line x1="30" y1={origin.y} x2="370" y2={origin.y} stroke="#e2e8f0" strokeWidth="1.5" />
            <line x1={origin.x} y1="275" x2={origin.x} y2="35" stroke="#e2e8f0" strokeWidth="1.5" />
            <text x="365" y={origin.y - 9} textAnchor="end" fill="#e2e8f0" fontSize="10">{copy.realAxis}</text>
            <text x={origin.x + 8} y="32" fill="#e2e8f0" fontSize="10">{copy.imaginaryAxis}</text>

            <line
              x1={origin.x}
              y1={origin.y}
              x2={firstPoint.x}
              y2={firstPoint.y}
              stroke="#22d3ee"
              strokeWidth="3"
              markerEnd="url(#argand-arrow-cyan)"
              style={{ transition: "x2 350ms ease, y2 350ms ease" }}
            />
            {mode === "add" || mode === "subtract" ? (
              <line
                x1={firstPoint.x}
                y1={firstPoint.y}
                x2={resultPoint.x}
                y2={resultPoint.y}
                stroke="#a78bfa"
                strokeWidth="3"
                strokeDasharray={mode === "subtract" ? "6 4" : undefined}
                markerEnd="url(#argand-arrow-violet)"
              />
            ) : mode === "multiply" ? (
              <line
                x1={origin.x}
                y1={origin.y}
                x2={secondPoint.x}
                y2={secondPoint.y}
                stroke="#a78bfa"
                strokeWidth="2.5"
                markerEnd="url(#argand-arrow-violet)"
              />
            ) : null}
            <line
              x1={origin.x}
              y1={origin.y}
              x2={resultPoint.x}
              y2={resultPoint.y}
              stroke="#fb7185"
              strokeWidth="3.5"
              strokeDasharray="5 4"
              markerEnd="url(#argand-arrow-rose)"
            />
            <circle cx={firstPoint.x} cy={firstPoint.y} r="5" fill="#22d3ee">
              <animate attributeName="r" values="4;6;4" dur="1.6s" repeatCount="indefinite" />
            </circle>
            {mode === "multiply" && (
              <circle cx={secondPoint.x} cy={secondPoint.y} r="5" fill="#a78bfa" />
            )}
            <circle cx={resultPoint.x} cy={resultPoint.y} r="7" fill="#fb7185" stroke="#fff1f2" strokeWidth="2">
              <animate attributeName="r" values="6;8;6" dur="1.4s" repeatCount="indefinite" />
            </circle>
          </svg>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-200">
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-cyan-400" />{copy.firstLegend}</span>
            {mode !== "rotate" && <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-violet-400" />{copy.secondLegend}</span>}
            <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" />{copy.resultLegend}</span>
          </div>
        </div>

        <div className="space-y-4">
          {([
            { label: copy.firstNumber, realKey: "a" as const, imaginaryKey: "b" as const, color: "text-cyan-200" },
            { label: copy.secondNumber, realKey: "c" as const, imaginaryKey: "d" as const, color: "text-violet-200" },
          ]).map(({ label, realKey, imaginaryKey, color }) => (
            <fieldset key={label} className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <legend className={`px-1 text-sm font-black ${color}`}>{label}</legend>
              {([
                { key: realKey, name: copy.realCoefficient },
                { key: imaginaryKey, name: copy.imaginaryCoefficient },
              ]).map(({ key, name }) => (
                <label key={key} className="block text-xs text-slate-300">
                  <span className="mb-1 flex justify-between gap-2">
                    <span>{name}</span>
                    <output className="font-bold text-white">{values[key]}</output>
                  </span>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="1"
                    value={values[key]}
                    onChange={(event) => updateValue(key, Number(event.currentTarget.value))}
                    aria-label={`${label}: ${name}`}
                    className="w-full accent-cyan-300"
                  />
                </label>
              ))}
            </fieldset>
          ))}
          <div className="rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-rose-200">{copy.resultLabel}</p>
            <BlockMath math={localizeFormula(`z=${formatComplex(result.real, result.imaginary)}`, language)} />
            <p className="text-center text-sm text-slate-200">
              ({Number(result.real.toFixed(2))}, {Number(result.imaginary.toFixed(2))})
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setMode("add");
              setValues({ a: 2, b: 1, c: 1, d: 3 });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 transition-colors hover:bg-white/10"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {copy.reset}
          </button>
        </div>
      </div>
    </section>
  );
};

const ExampleCard = ({
  example,
  index,
  copy,
  language,
}: {
  example: ExampleCopy;
  index: number;
  copy: LessonCopy;
  language: Language;
}) => {
  const levels = [copy.easyLabel, copy.mediumLabel, copy.hardLabel];
  const difficultyStyles = [
    "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
    "border-amber-300/25 bg-amber-300/10 text-amber-100",
    "border-rose-300/25 bg-rose-300/10 text-rose-100",
  ];

  return (
    <article className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg shadow-black/10 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-lg font-black text-white">{example.title}</h3>
        <span className={`rounded-full border px-3 py-1 text-xs font-black ${difficultyStyles[index]}`}>
          {levels[index]}
        </span>
      </div>
      <p className="mb-2 text-sm leading-6 text-slate-300">{copy.questionLabel}: {example.prompt}</p>
      <div className="mb-4 overflow-x-auto rounded-2xl border border-sky-300/15 bg-sky-300/5 px-2 py-1 text-sky-50">
        <BlockMath math={localizeFormula(example.questionMath, language)} />
      </div>
      <div className="mb-4 rounded-2xl border border-violet-300/15 bg-violet-300/5 p-4">
        <p className="mb-3 text-xs font-black uppercase tracking-wider text-violet-200">{copy.solutionLabel}</p>
        <ol className="space-y-3">
          {example.steps.map((step, stepIndex) => (
            <li key={`${example.title}-${stepIndex}`} className="rounded-xl bg-slate-950/50 p-3">
              <p className="mb-1 text-sm leading-6 text-slate-200">{stepIndex + 1}. {step.text}</p>
              <div className="overflow-x-auto text-violet-50">
                <BlockMath math={localizeFormula(step.math, language)} />
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4">
        <p className="mb-1 text-xs font-black uppercase tracking-wider text-emerald-200">{copy.answerLabel}</p>
        <div className="mb-2 overflow-x-auto text-emerald-50">
          <BlockMath math={localizeFormula(example.answerMath, language)} />
        </div>
        <p className="text-sm leading-6 text-slate-200">{example.conclusion}</p>
      </div>
    </article>
  );
};

const SmaBidangKompleksArgandPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(translations, language);
  const sectionFormulas = [
    "z=a+bi\\quad\\longleftrightarrow\\quad(a,b),\\quad |z|=\\sqrt{a^2+b^2}",
    "(a+bi)+(c+di)=(a+c)+(b+d)i,\\quad (a+bi)-(c+di)=(a-c)+(b-d)i",
    "i(a+bi)=-b+ai,\\quad (a+bi)(c+di)=(ac-bd)+(ad+bc)i",
  ];

  return (
    <div className="animation-submaterial-route sma-statistika-route relative min-h-[100dvh] overflow-hidden bg-[#080f1e] text-slate-100">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks" />
      <main className="relative z-10 mx-auto w-full max-w-5xl space-y-6 px-4 pb-14 pt-20 sm:px-6">
        <header className="relative overflow-hidden rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-cyan-950/80 p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
          <div className="absolute -right-7 -top-8 opacity-30" aria-hidden="true">
            <svg viewBox="0 0 180 140" className="w-44">
              <path d="M18 72 H155 M86 22 V122" stroke="#67e8f9" strokeWidth="3" />
              <path d="M86 72 L127 38 M127 38 L143 22" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
              <circle cx="127" cy="38" r="9" fill="#22d3ee">
                <animate attributeName="cy" values="38;49;38" dur="2.4s" repeatCount="indefinite" />
              </circle>
              <circle cx="143" cy="22" r="8" fill="#fb7185" />
              <circle cx="86" cy="72" r="11" fill="#facc15" />
              <circle cx="83" cy="70" r="1.5" fill="#713f12" />
              <circle cx="89" cy="70" r="1.5" fill="#713f12" />
              <path d="M82 76 Q86 80 90 76" fill="none" stroke="#713f12" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[0.16em] text-cyan-100 sm:text-xs">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </div>
            <h1 className="max-w-3xl font-display text-2xl font-black leading-tight text-white sm:text-4xl">{copy.title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{copy.intro}</p>
          </div>
        </header>

        <section className="rounded-3xl border border-violet-300/20 bg-violet-500/10 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-200" aria-hidden="true" />
            <h2 className="font-display text-xl font-black text-violet-100">{copy.summaryTitle}</h2>
          </div>
          <p className="mb-4 text-sm leading-7 text-slate-200">{copy.summary}</p>
          <div className="grid gap-3 md:grid-cols-2">
            <article className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4 text-center text-cyan-50">
              <h3 className="mb-2 font-bold">{copy.mapTitle}</h3>
              <BlockMath math="z=a+bi\\quad\\longleftrightarrow\\quad(a,b),\\quad |z|=\\sqrt{a^2+b^2}" />
              <p className="text-sm leading-6 text-slate-200">{copy.mapText}</p>
            </article>
            <article className="rounded-2xl border border-fuchsia-300/20 bg-fuchsia-400/10 p-4 text-center text-fuchsia-50">
              <h3 className="mb-2 font-bold">{copy.vectorTitle}</h3>
              <BlockMath math="(a,b)+(c,d)=(a+c,b+d),\\quad(a,b)-(c,d)=(a-c,b-d)" />
              <BlockMath math="i(a+bi)=-b+ai" />
              <p className="text-sm leading-6 text-slate-200">{copy.vectorText}</p>
            </article>
          </div>
        </section>

        <OperationExplorer copy={copy} language={language} />

        {copy.sections.map((section, sectionIndex) => (
          <section key={section.title} className="space-y-4">
            <div className={`rounded-3xl border p-5 sm:p-6 ${
              sectionIndex === 0
                ? "border-cyan-300/20 bg-cyan-500/10"
                : sectionIndex === 1
                  ? "border-violet-300/20 bg-violet-500/10"
                  : "border-amber-300/20 bg-amber-500/10"
            }`}>
              <h2 className="mb-2 font-display text-xl font-black text-white sm:text-2xl">{section.title}</h2>
              <p className="mb-4 text-sm leading-7 text-slate-200">{section.summary}</p>
              <p className="mb-2 text-xs font-black uppercase tracking-wider text-cyan-100">{copy.formulaLabel}</p>
              <div className="overflow-x-auto text-white">
                <BlockMath math={localizeFormula(sectionFormulas[sectionIndex], language)} />
              </div>
            </div>
            <h3 className="font-display text-lg font-black text-white">{copy.examplesTitle}</h3>
            <div className="grid gap-4">
              {section.examples.map((example, exampleIndex) => (
                <ExampleCard
                  key={example.title}
                  example={example}
                  index={exampleIndex}
                  copy={copy}
                  language={language}
                />
              ))}
            </div>
          </section>
        ))}

        <aside className="rounded-3xl border border-amber-300/20 bg-amber-400/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-lg font-black text-amber-100">{copy.tipTitle}</h2>
          <blockquote className="text-sm leading-7 text-amber-50">{copy.tip}</blockquote>
        </aside>
        <footer className="rounded-3xl border border-pink-300/20 bg-gradient-to-r from-pink-500/10 to-violet-500/10 p-5 sm:p-6">
          <h2 className="mb-2 font-display text-lg font-black text-white">{copy.outroTitle}</h2>
          <p className="text-sm leading-7 text-slate-200">{copy.outro}</p>
        </footer>
        <div className="flex justify-start">
          <a
            href="/ruang-untuk-guru/sma/buku-animasi/bilangan-kompleks"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {copy.back}
          </a>
        </div>
      </main>
    </div>
  );
};

const en: LessonCopy = {
  title: "The Complex Plane: Argand Diagrams and Geometric Operations",
  eyebrow: "COMPLEX NUMBERS · MATHEMATICS SPECIALIZATION · HIGH SCHOOL ANIMATED BOOK",
  intro:
    "Complex numbers are more than strings of symbols—each one has a point and a vector on a plane! Let’s plot numbers, move their vectors, and watch algebraic operations turn into geometric motion.",
  back: "Back to Complex Numbers",
  summaryTitle: "Key Takeaways",
  summary:
    "On an Argand diagram, the real component is the horizontal coordinate and the imaginary coefficient is the vertical coordinate. Addition and subtraction behave like vector operations, while multiplication can change length and direction.",
  mapTitle: "Mapping onto the Argand Plane",
  mapText:
    "Match a complex number with a point whose coordinates are its real and imaginary components. The point’s distance from the origin gives the number’s modulus.",
  vectorTitle: "Operations as Motion",
  vectorText:
    "Addition combines vectors. Subtraction adds the opposite vector. Multiplication by the imaginary unit rotates a vector a quarter-turn counterclockwise.",
  formulaLabel: "Core formulas",
  examplesTitle: "Examples and Solutions",
  questionLabel: "Question",
  solutionLabel: "Step-by-step solution",
  answerLabel: "Answer",
  easyLabel: "Easy",
  mediumLabel: "Medium",
  hardLabel: "Hard",
  visualTitle: "Complex Number Motion Studio",
  visualIntro:
    "Adjust two numbers, then choose an operation. Colored points show the first number, the second number or its opposite vector, and the result on the Argand plane.",
  chartAria:
    "Interactive Argand diagram showing two complex numbers and the geometric result of an operation.",
  realAxis: "Real axis",
  imaginaryAxis: "Imaginary axis",
  firstNumber: "First number",
  secondNumber: "Second number",
  realCoefficient: "Real component",
  imaginaryCoefficient: "Imaginary coefficient",
  addMode: "Add vectors",
  subtractMode: "Subtract vectors",
  rotateMode: "Rotate by i",
  multiplyMode: "Multiply numbers",
  resultLabel: "Result and coordinates",
  firstLegend: "z₁",
  secondLegend: "z₂ / −z₂",
  resultLegend: "Result",
  reset: "Reset",
  tipTitle: "Quick tip",
  tip:
    "For addition, imagine the first vector’s endpoint becoming the second vector’s starting point. For subtraction, reverse the second vector first. Multiplying by i swaps the coordinates and changes the sign of the real coordinate.",
  outroTitle: "Symbols can move!",
  outro:
    "Change the coefficients and choose an operation in the Motion Studio. Watch the endpoint—the different operations trace different paths. Next, we’ll measure distances and angles on the complex plane.",
  sections: [
    {
      title: "Reading Points on an Argand Diagram",
      summary:
        "A complex number can be viewed as both a point and a vector from the origin. Its real component sets the horizontal position, and its imaginary coefficient sets the vertical position.",
      examples: [
        {
          title: "Plotting a number",
          prompt: "Find the coordinates of the point represented by this complex number.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Read the real component as the horizontal coordinate.", math: "a=3" },
            { text: "Read the imaginary coefficient as the vertical coordinate.", math: "b=2" },
            { text: "Write the point’s coordinate pair.", math: "P=(a,b)=(3,2)" },
          ],
          answerMath: "z=3+2i\\quad\\longleftrightarrow\\quad P(3,2)",
          conclusion: "The point is 3 units to the right and 2 units above the origin.",
        },
        {
          title: "Finding a point’s location and distance",
          prompt: "Find the coordinates, quadrant, and modulus of this complex number.",
          questionMath: "z=-4+i",
          steps: [
            { text: "Use the real component and imaginary coefficient as coordinates.", math: "P=(-4,1)" },
            { text: "A negative horizontal coordinate and positive vertical coordinate place the point in quadrant II.", math: "x<0,\\quad y>0" },
            { text: "Use the Pythagorean theorem to find its distance from the origin.", math: "|z|=\\sqrt{(-4)^2+1^2}=\\sqrt{17}" },
          ],
          answerMath: "P=(-4,1),\\quad |z|=\\sqrt{17}",
          conclusion: "The point lies in quadrant II and is √17 units from the origin.",
        },
        {
          title: "Converting a point into a complex number",
          prompt: "Point P has coordinates (−2,−3). Write its complex number and the point representing its conjugate.",
          questionMath: "P=(-2,-3)",
          steps: [
            { text: "The horizontal coordinate is the real part; the vertical coordinate is the imaginary coefficient.", math: "z=-2-3i" },
            { text: "A conjugate keeps the real part and reverses the sign of the imaginary coefficient.", math: "\\overline{z}=-2+3i" },
            { text: "The conjugate point is reflected across the real axis.", math: "\\overline{P}=(-2,3)" },
          ],
          answerMath: "z=-2-3i,\\quad \\overline{P}=(-2,3)",
          conclusion: "The original point is in quadrant III; its conjugate is directly above it in quadrant II.",
        },
      ],
    },
    {
      title: "Addition and Subtraction as Vector Operations",
      summary:
        "Add or subtract corresponding coordinates. Geometrically, addition can be drawn by joining vectors head-to-tail; subtraction adds the opposite vector.",
      examples: [
        {
          title: "Adding two vectors",
          prompt: "Find the sum and the coordinates of the resulting vector.",
          questionMath: "(2+i)+(1+3i)",
          steps: [
            { text: "Group the real parts and imaginary coefficients.", math: "(2+1)+(1+3)i" },
            { text: "Add each component.", math: "3+4i" },
            { text: "Read the result’s components as vector coordinates.", math: "(2,1)+(1,3)=(3,4)" },
          ],
          answerMath: "z_1+z_2=3+4i\\quad\\longleftrightarrow\\quad(3,4)",
          conclusion: "The resulting vector ends at (3,4), following the head-to-tail rule.",
        },
        {
          title: "Subtracting with the opposite vector",
          prompt: "Find the difference and represent it geometrically as vector addition.",
          questionMath: "(4+2i)-(1-i)",
          steps: [
            { text: "Reverse the second vector by changing the signs of both components.", math: "-(1-i)=-1+i" },
            { text: "Add this opposite vector to the first one.", math: "(4+2i)+(-1+i)=3+3i" },
            { text: "Read the resulting coordinates.", math: "(4,2)-(1,-1)=(3,3)" },
          ],
          answerMath: "z_1-z_2=3+3i\\quad\\longleftrightarrow\\quad(3,3)",
          conclusion: "Subtracting z₂ means adding −z₂, so the resulting vector ends at (3,3).",
        },
        {
          title: "Finding the displacement between two points",
          prompt: "Points A=(1,2) and B=(4,−1). Find the complex number for the displacement from A to B and its length.",
          questionMath: "z_A=1+2i,\\quad z_B=4-i",
          steps: [
            { text: "The displacement from A to B is the final position minus the starting position.", math: "z_B-z_A=(4-i)-(1+2i)" },
            { text: "Subtract the real parts and imaginary coefficients.", math: "z_B-z_A=3-3i" },
            { text: "Calculate the displacement vector’s length.", math: "|z_B-z_A|=\\sqrt{3^2+(-3)^2}=3\\sqrt{2}" },
          ],
          answerMath: "z_B-z_A=3-3i,\\quad |z_B-z_A|=3\\sqrt{2}",
          conclusion: "The vector from A to B moves 3 units right and 3 units down.",
        },
      ],
    },
    {
      title: "Multiplication as Rotation and Scaling",
      summary:
        "Multiplication by i rotates a vector a quarter-turn counterclockwise without changing its length. Multiplication by a real number changes its scale; general complex multiplication combines component changes.",
      examples: [
        {
          title: "Rotating a vector with the imaginary unit",
          prompt: "Multiply this number by i and describe how its coordinates change.",
          questionMath: "z=2-3i",
          steps: [
            { text: "Multiply each term by the imaginary unit.", math: "iz=2i-3i^2" },
            { text: "Use the fact that the square of the imaginary unit is negative one.", math: "iz=3+2i" },
            { text: "Compare the coordinates before and after the rotation.", math: "(2,-3)\\longrightarrow(3,2)" },
          ],
          answerMath: "iz=3+2i",
          conclusion: "The vector rotates 90° counterclockwise while its length, √13, stays the same.",
        },
        {
          title: "A half-turn rotation",
          prompt: "Find the product by −1 and describe the change in position.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Multiply both components by −1.", math: "-z=-(3+2i)" },
            { text: "Simplify the two components.", math: "-z=-3-2i" },
            { text: "Read the point’s movement on the diagram.", math: "(3,2)\\longrightarrow(-3,-2)" },
          ],
          answerMath: "-z=-3-2i",
          conclusion: "Multiplication by −1 rotates the vector 180° about the origin without changing its length.",
        },
        {
          title: "Analyzing a general complex product",
          prompt: "Multiply the two complex numbers and find the coordinates and modulus of the result.",
          questionMath: "(1+i)(3+2i)",
          steps: [
            { text: "Use the distributive property to multiply each term.", math: "3+2i+3i+2i^2" },
            { text: "Replace the square of the imaginary unit with −1, then combine like terms.", math: "1+5i" },
            { text: "Find the resulting point and its modulus.", math: "(1,5),\\quad |1+5i|=\\sqrt{26}" },
          ],
          answerMath: "(1+i)(3+2i)=1+5i,\\quad |1+5i|=\\sqrt{26}",
          conclusion: "The result is at (1,5). Its modulus is √26, the product of the moduli of both factors.",
        },
      ],
    },
  ],
};

const msMY: LessonCopy = {
  title: "Satah Kompleks: Rajah Argand dan Perwakilan Geometri Operasi",
  eyebrow: "NOMBOR KOMPLEKS · PENGKHUSUSAN MATEMATIK · BUKU ANIMASI SEKOLAH MENENGAH",
  intro:
    "Nombor kompleks bukan sekadar simbol—setiap satu mempunyai titik dan vektor pada satah! Jom petakan nombor, gerakkan vektornya dan lihat bagaimana operasi algebra menjadi gerakan geometri.",
  back: "Kembali ke Nombor Kompleks",
  summaryTitle: "Inti Pati",
  summary:
    "Pada rajah Argand, komponen nyata menjadi koordinat mendatar dan pekali imajiner menjadi koordinat tegak. Penambahan dan penolakan menyerupai operasi vektor, manakala pendaraban boleh mengubah panjang dan arah.",
  mapTitle: "Pemetaan pada Satah Argand",
  mapText:
    "Padankan nombor kompleks dengan titik yang koordinatnya ialah komponen nyata dan imajinernya. Jarak titik dari asalan memberikan modulus nombor tersebut.",
  vectorTitle: "Operasi sebagai Gerakan",
  vectorText:
    "Penambahan menggabungkan vektor. Penolakan menambah vektor lawan. Pendaraban dengan unit imajiner memutarkan vektor suku pusingan lawan arah jam.",
  formulaLabel: "Rumus utama",
  examplesTitle: "Contoh dan Penyelesaian",
  questionLabel: "Soalan",
  solutionLabel: "Penyelesaian langkah demi langkah",
  answerLabel: "Jawapan",
  easyLabel: "Mudah",
  mediumLabel: "Sederhana",
  hardLabel: "Sukar",
  visualTitle: "Studio Gerakan Nombor Kompleks",
  visualIntro:
    "Laraskan dua nombor, kemudian pilih operasinya. Titik berwarna menunjukkan nombor pertama, nombor kedua atau vektor lawannya, serta hasil pada satah Argand.",
  chartAria:
    "Rajah Argand interaktif yang memaparkan dua nombor kompleks dan hasil geometri sesuatu operasi.",
  realAxis: "Paksi nyata",
  imaginaryAxis: "Paksi imajiner",
  firstNumber: "Nombor pertama",
  secondNumber: "Nombor kedua",
  realCoefficient: "Komponen nyata",
  imaginaryCoefficient: "Pekali imajiner",
  addMode: "Tambah vektor",
  subtractMode: "Tolak vektor",
  rotateMode: "Putar dengan i",
  multiplyMode: "Darab nombor",
  resultLabel: "Hasil dan koordinat",
  firstLegend: "z₁",
  secondLegend: "z₂ / −z₂",
  resultLegend: "Hasil",
  reset: "Tetapkan semula",
  tipTitle: "Petua pantas",
  tip:
    "Untuk penambahan, bayangkan hujung vektor pertama menjadi pangkal vektor kedua. Untuk penolakan, songsangkan arah vektor kedua dahulu. Pendaraban dengan i menukar tempat koordinat dan menukar tanda koordinat nyata.",
  outroTitle: "Simbol pun boleh bergerak!",
  outro:
    "Ubah pekali dan pilih operasi di Studio Gerakan. Perhatikan titik hujungnya—operasi yang berlainan menghasilkan laluan yang berlainan. Seterusnya, kita akan mengukur jarak dan sudut pada satah kompleks.",
  sections: [
    {
      title: "Membaca Titik pada Rajah Argand",
      summary:
        "Nombor kompleks boleh dilihat sebagai titik dan juga vektor dari asalan. Komponen nyata menentukan kedudukan mendatar, manakala pekali imajiner menentukan kedudukan tegak.",
      examples: [
        {
          title: "Memetakan nombor kepada titik",
          prompt: "Cari koordinat titik yang mewakili nombor kompleks ini.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Baca komponen nyata sebagai koordinat mendatar.", math: "a=3" },
            { text: "Baca pekali imajiner sebagai koordinat tegak.", math: "b=2" },
            { text: "Tuliskan pasangan koordinat titik itu.", math: "P=(a,b)=(3,2)" },
          ],
          answerMath: "z=3+2i\\quad\\longleftrightarrow\\quad P(3,2)",
          conclusion: "Titik itu berada 3 unit ke kanan dan 2 unit ke atas dari asalan.",
        },
        {
          title: "Menentukan kedudukan dan jarak titik",
          prompt: "Cari koordinat, kuadran dan modulus nombor kompleks ini.",
          questionMath: "z=-4+i",
          steps: [
            { text: "Gunakan komponen nyata dan pekali imajiner sebagai koordinat.", math: "P=(-4,1)" },
            { text: "Koordinat mendatar negatif dan koordinat tegak positif meletakkan titik di kuadran II.", math: "x<0,\\quad y>0" },
            { text: "Gunakan teorem Pythagoras untuk mencari jarak dari asalan.", math: "|z|=\\sqrt{(-4)^2+1^2}=\\sqrt{17}" },
          ],
          answerMath: "P=(-4,1),\\quad |z|=\\sqrt{17}",
          conclusion: "Titik berada di kuadran II dan berjarak √17 unit dari asalan.",
        },
        {
          title: "Menukarkan titik kepada nombor kompleks",
          prompt: "Titik P mempunyai koordinat (−2,−3). Tuliskan nombor kompleks yang diwakilinya dan titik bagi konjugatnya.",
          questionMath: "P=(-2,-3)",
          steps: [
            { text: "Koordinat mendatar menjadi bahagian nyata dan koordinat tegak menjadi pekali imajiner.", math: "z=-2-3i" },
            { text: "Konjugat mengekalkan bahagian nyata dan menukar tanda pekali imajiner.", math: "\\overline{z}=-2+3i" },
            { text: "Titik konjugat ialah pantulan pada paksi nyata.", math: "\\overline{P}=(-2,3)" },
          ],
          answerMath: "z=-2-3i,\\quad \\overline{P}=(-2,3)",
          conclusion: "Titik asal berada di kuadran III, manakala konjugatnya berada tepat di atasnya pada kuadran II.",
        },
      ],
    },
    {
      title: "Penambahan dan Penolakan sebagai Operasi Vektor",
      summary:
        "Tambah atau tolak koordinat yang sepadan. Secara geometri, penambahan boleh dilukis dengan menyambungkan hujung ke pangkal; penolakan menambah vektor lawan.",
      examples: [
        {
          title: "Menambah dua vektor",
          prompt: "Cari jumlah dan koordinat vektor hasil.",
          questionMath: "(2+i)+(1+3i)",
          steps: [
            { text: "Kumpulkan bahagian nyata dan pekali imajiner.", math: "(2+1)+(1+3)i" },
            { text: "Tambah setiap komponen.", math: "3+4i" },
            { text: "Baca komponen hasil sebagai koordinat vektor.", math: "(2,1)+(1,3)=(3,4)" },
          ],
          answerMath: "z_1+z_2=3+4i\\quad\\longleftrightarrow\\quad(3,4)",
          conclusion: "Vektor hasil berakhir di (3,4), mengikut aturan hujung-ke-pangkal.",
        },
        {
          title: "Menolak menggunakan vektor lawan",
          prompt: "Cari beza dan wakilkannya secara geometri sebagai penambahan vektor.",
          questionMath: "(4+2i)-(1-i)",
          steps: [
            { text: "Songsangkan vektor kedua dengan menukar tanda kedua-dua komponennya.", math: "-(1-i)=-1+i" },
            { text: "Tambah vektor lawan itu kepada vektor pertama.", math: "(4+2i)+(-1+i)=3+3i" },
            { text: "Baca koordinat hasilnya.", math: "(4,2)-(1,-1)=(3,3)" },
          ],
          answerMath: "z_1-z_2=3+3i\\quad\\longleftrightarrow\\quad(3,3)",
          conclusion: "Menolak z₂ sama dengan menambah −z₂, maka hujung vektor hasil berada di (3,3).",
        },
        {
          title: "Mencari anjakan antara dua titik",
          prompt: "Titik A=(1,2) dan B=(4,−1). Cari nombor kompleks bagi anjakan dari A ke B serta panjangnya.",
          questionMath: "z_A=1+2i,\\quad z_B=4-i",
          steps: [
            { text: "Anjakan dari A ke B ialah kedudukan akhir ditolak kedudukan awal.", math: "z_B-z_A=(4-i)-(1+2i)" },
            { text: "Tolak bahagian nyata dan pekali imajiner.", math: "z_B-z_A=3-3i" },
            { text: "Hitung panjang vektor anjakan.", math: "|z_B-z_A|=\\sqrt{3^2+(-3)^2}=3\\sqrt{2}" },
          ],
          answerMath: "z_B-z_A=3-3i,\\quad |z_B-z_A|=3\\sqrt{2}",
          conclusion: "Vektor dari A ke B bergerak 3 unit ke kanan dan 3 unit ke bawah.",
        },
      ],
    },
    {
      title: "Pendaraban sebagai Putaran dan Perubahan Skala",
      summary:
        "Pendaraban dengan i memutarkan vektor suku pusingan lawan arah jam tanpa mengubah panjangnya. Pendaraban dengan nombor nyata mengubah skala; pendaraban kompleks umum menggabungkan perubahan komponen.",
      examples: [
        {
          title: "Memutarkan vektor dengan unit imajiner",
          prompt: "Darabkan nombor ini dengan i dan terangkan perubahan koordinatnya.",
          questionMath: "z=2-3i",
          steps: [
            { text: "Darabkan setiap sebutan dengan unit imajiner.", math: "iz=2i-3i^2" },
            { text: "Gunakan fakta bahawa kuasa dua unit imajiner bernilai negatif satu.", math: "iz=3+2i" },
            { text: "Bandingkan koordinat sebelum dan selepas putaran.", math: "(2,-3)\\longrightarrow(3,2)" },
          ],
          answerMath: "iz=3+2i",
          conclusion: "Vektor berputar 90° lawan arah jam dan panjangnya, √13, kekal sama.",
        },
        {
          title: "Putaran setengah pusingan",
          prompt: "Cari hasil darab dengan −1 dan gambarkan perubahan kedudukannya.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Darabkan kedua-dua komponen dengan −1.", math: "-z=-(3+2i)" },
            { text: "Ringkaskan kedua-dua komponen.", math: "-z=-3-2i" },
            { text: "Baca pergerakan titik pada rajah.", math: "(3,2)\\longrightarrow(-3,-2)" },
          ],
          answerMath: "-z=-3-2i",
          conclusion: "Pendaraban dengan −1 memutarkan vektor 180° terhadap asalan tanpa mengubah panjangnya.",
        },
        {
          title: "Menganalisis hasil darab kompleks umum",
          prompt: "Darabkan dua nombor kompleks dan cari koordinat serta modulus hasilnya.",
          questionMath: "(1+i)(3+2i)",
          steps: [
            { text: "Gunakan hukum taburan untuk mendarabkan setiap sebutan.", math: "3+2i+3i+2i^2" },
            { text: "Gantikan kuasa dua unit imajiner dengan −1, kemudian gabungkan sebutan sejenis.", math: "1+5i" },
            { text: "Cari titik hasil dan modulusnya.", math: "(1,5),\\quad |1+5i|=\\sqrt{26}" },
          ],
          answerMath: "(1+i)(3+2i)=1+5i,\\quad |1+5i|=\\sqrt{26}",
          conclusion: "Hasilnya berada di titik (1,5). Modulusnya √26, iaitu hasil darab modulus kedua-dua faktor.",
        },
      ],
    },
  ],
};

const ja: LessonCopy = {
  title: "複素平面：アルガン図と演算の幾何学的表現",
  eyebrow: "複素数 · 数学発展 · 高校アニメーション教材",
  intro:
    "複素数は記号の並びだけではありません。一つひとつが平面上の点やベクトルとして表せます！数を図に置き、ベクトルを動かしながら、代数演算がどんな幾何学的な動きになるか見てみましょう。",
  back: "複素数に戻る",
  summaryTitle: "要点まとめ",
  summary:
    "アルガン図では実部が横の座標、虚部の係数が縦の座標です。加法と減法はベクトルの演算として表され、乗法では長さや向きが変化します。",
  mapTitle: "アルガン平面への対応",
  mapText:
    "複素数の実部と虚部の係数を、それぞれ点の座標に対応させます。原点から点までの距離が、その複素数の絶対値です。",
  vectorTitle: "演算を動きとして見る",
  vectorText:
    "加法はベクトルをつなぎます。減法は反対向きのベクトルを加えます。虚数単位を掛けると、ベクトルは反時計回りに4分の1回転します。",
  formulaLabel: "基本公式",
  examplesTitle: "例題と解説",
  questionLabel: "問題",
  solutionLabel: "手順を追った解説",
  answerLabel: "答え",
  easyLabel: "基本",
  mediumLabel: "標準",
  hardLabel: "発展",
  visualTitle: "複素数モーションスタジオ",
  visualIntro:
    "二つの数を調整して、演算を選びましょう。色付きの点は、最初の数、二つ目の数またはその反対ベクトル、そしてアルガン平面上の結果を表します。",
  chartAria: "二つの複素数と演算結果を表示する操作可能なアルガン図。",
  realAxis: "実軸",
  imaginaryAxis: "虚軸",
  firstNumber: "1つ目の数",
  secondNumber: "2つ目の数",
  realCoefficient: "実部",
  imaginaryCoefficient: "虚部の係数",
  addMode: "ベクトルを足す",
  subtractMode: "ベクトルを引く",
  rotateMode: "i で回転",
  multiplyMode: "複素数を掛ける",
  resultLabel: "結果と座標",
  firstLegend: "z₁",
  secondLegend: "z₂ / −z₂",
  resultLegend: "結果",
  reset: "リセット",
  tipTitle: "計算のコツ",
  tip:
    "加法では、最初のベクトルの終点を次のベクトルの始点につなぐイメージです。減法では、先に二つ目のベクトルの向きを反転します。i を掛けると座標が入れ替わり、実部の符号が変わります。",
  outroTitle: "記号が動いて見える！",
  outro:
    "モーションスタジオで係数や演算を変えてみましょう。結果の点を観察すると、演算ごとに異なる動きが見つかります。次は複素平面上の距離と角度を学びます。",
  sections: [
    {
      title: "アルガン図上の点を読む",
      summary:
        "複素数は原点から伸びるベクトルであり、平面上の点でもあります。実部が横の位置を、虚部の係数が縦の位置を決めます。",
      examples: [
        {
          title: "複素数を点に表す",
          prompt: "この複素数を表す点の座標を求めましょう。",
          questionMath: "z=3+2i",
          steps: [
            { text: "実部を横の座標として読み取ります。", math: "a=3" },
            { text: "虚部の係数を縦の座標として読み取ります。", math: "b=2" },
            { text: "点の座標を書きます。", math: "P=(a,b)=(3,2)" },
          ],
          answerMath: "z=3+2i\\quad\\longleftrightarrow\\quad P(3,2)",
          conclusion: "点は原点から右へ3、上へ2進んだ位置にあります。",
        },
        {
          title: "点の位置と距離を求める",
          prompt: "次の複素数の座標、象限、絶対値を求めましょう。",
          questionMath: "z=-4+i",
          steps: [
            { text: "実部と虚部の係数を座標として表します。", math: "P=(-4,1)" },
            { text: "横の座標が負、縦の座標が正なので、第II象限です。", math: "x<0,\\quad y>0" },
            { text: "三平方の定理で原点からの距離を求めます。", math: "|z|=\\sqrt{(-4)^2+1^2}=\\sqrt{17}" },
          ],
          answerMath: "P=(-4,1),\\quad |z|=\\sqrt{17}",
          conclusion: "点は第II象限にあり、原点からの距離は √17 です。",
        },
        {
          title: "点を複素数に変換する",
          prompt: "点 P の座標は (−2,−3) です。対応する複素数と、その共役を表す点を求めましょう。",
          questionMath: "P=(-2,-3)",
          steps: [
            { text: "横の座標を実部、縦の座標を虚部の係数にします。", math: "z=-2-3i" },
            { text: "共役では実部を保ち、虚部の係数の符号を反転します。", math: "\\overline{z}=-2+3i" },
            { text: "共役の点は実軸に関して反射した位置です。", math: "\\overline{P}=(-2,3)" },
          ],
          answerMath: "z=-2-3i,\\quad \\overline{P}=(-2,3)",
          conclusion: "元の点は第III象限にあり、共役の点はその真上の第II象限にあります。",
        },
      ],
    },
    {
      title: "ベクトルとしての加法と減法",
      summary:
        "対応する座標を足したり引いたりします。図ではベクトルをつなぐと加法になり、減法では反対向きのベクトルを加えます。",
      examples: [
        {
          title: "二つのベクトルを足す",
          prompt: "和と、その結果のベクトルの座標を求めましょう。",
          questionMath: "(2+i)+(1+3i)",
          steps: [
            { text: "実部と虚部の係数をそれぞれまとめます。", math: "(2+1)+(1+3)i" },
            { text: "各成分を足します。", math: "3+4i" },
            { text: "結果の成分をベクトルの座標として読みます。", math: "(2,1)+(1,3)=(3,4)" },
          ],
          answerMath: "z_1+z_2=3+4i\\quad\\longleftrightarrow\\quad(3,4)",
          conclusion: "ベクトルの終点は (3,4) で、始点と終点をつなぐ規則に合っています。",
        },
        {
          title: "反対ベクトルを使った減法",
          prompt: "差を求め、ベクトルの加法として図形的に表しましょう。",
          questionMath: "(4+2i)-(1-i)",
          steps: [
            { text: "二つ目のベクトルの両成分の符号を変え、向きを反転します。", math: "-(1-i)=-1+i" },
            { text: "反対ベクトルを最初のベクトルに足します。", math: "(4+2i)+(-1+i)=3+3i" },
            { text: "結果の座標を読み取ります。", math: "(4,2)-(1,-1)=(3,3)" },
          ],
          answerMath: "z_1-z_2=3+3i\\quad\\longleftrightarrow\\quad(3,3)",
          conclusion: "z₂ を引くことは −z₂ を足すことなので、結果の終点は (3,3) です。",
        },
        {
          title: "二点間の変位を求める",
          prompt: "点 A=(1,2)、B=(4,−1) です。A から B への変位を表す複素数と長さを求めましょう。",
          questionMath: "z_A=1+2i,\\quad z_B=4-i",
          steps: [
            { text: "変位は終点の位置から始点の位置を引いて求めます。", math: "z_B-z_A=(4-i)-(1+2i)" },
            { text: "実部と虚部の係数を引きます。", math: "z_B-z_A=3-3i" },
            { text: "変位ベクトルの長さを計算します。", math: "|z_B-z_A|=\\sqrt{3^2+(-3)^2}=3\\sqrt{2}" },
          ],
          answerMath: "z_B-z_A=3-3i,\\quad |z_B-z_A|=3\\sqrt{2}",
          conclusion: "A から B へのベクトルは、右へ3、下へ3進みます。",
        },
      ],
    },
    {
      title: "回転と拡大・縮小としての乗法",
      summary:
        "i を掛けると長さを変えずに反時計回りに4分の1回転します。実数を掛けるとスケールが変わり、一般の複素数の乗法では成分が組み合わさります。",
      examples: [
        {
          title: "虚数単位でベクトルを回転する",
          prompt: "この数に i を掛け、座標の変化を説明しましょう。",
          questionMath: "z=2-3i",
          steps: [
            { text: "各項に虚数単位を掛けます。", math: "iz=2i-3i^2" },
            { text: "虚数単位の平方が負の1であることを使います。", math: "iz=3+2i" },
            { text: "回転の前後で座標を比べます。", math: "(2,-3)\\longrightarrow(3,2)" },
          ],
          answerMath: "iz=3+2i",
          conclusion: "ベクトルは反時計回りに90°回転し、長さ √13 は変わりません。",
        },
        {
          title: "半回転",
          prompt: "−1 を掛けた結果と、点の位置の変化を求めましょう。",
          questionMath: "z=3+2i",
          steps: [
            { text: "両方の成分に −1 を掛けます。", math: "-z=-(3+2i)" },
            { text: "二つの成分を整理します。", math: "-z=-3-2i" },
            { text: "図上で点の移動を読み取ります。", math: "(3,2)\\longrightarrow(-3,-2)" },
          ],
          answerMath: "-z=-3-2i",
          conclusion: "−1 を掛けると、長さを保ったまま原点を中心に180°回転します。",
        },
        {
          title: "一般の複素数の積を調べる",
          prompt: "二つの複素数を掛け、結果の座標と絶対値を求めましょう。",
          questionMath: "(1+i)(3+2i)",
          steps: [
            { text: "分配法則で各項を掛けます。", math: "3+2i+3i+2i^2" },
            { text: "虚数単位の平方を −1 に置き換え、同類項をまとめます。", math: "1+5i" },
            { text: "結果の点と絶対値を求めます。", math: "(1,5),\\quad |1+5i|=\\sqrt{26}" },
          ],
          answerMath: "(1+i)(3+2i)=1+5i,\\quad |1+5i|=\\sqrt{26}",
          conclusion: "結果は点 (1,5) に対応します。絶対値 √26 は二つの因数の絶対値の積です。",
        },
      ],
    },
  ],
};

const zhCN: LessonCopy = {
  title: "复平面：阿尔冈图与运算的几何表示",
  eyebrow: "复数 · 数学拓展 · 高中动画教材",
  intro:
    "复数不只是符号的组合，每个复数都能表示成平面上的点和向量！让我们描点、移动向量，看看代数运算怎样变成几何运动。",
  back: "返回复数专题",
  summaryTitle: "要点总结",
  summary:
    "在阿尔冈图中，实部是水平方向的坐标，虚部系数是竖直方向的坐标。加法和减法可以看作向量运算，乘法则可能改变长度和方向。",
  mapTitle: "映射到阿尔冈平面",
  mapText:
    "把复数的实部和虚部系数分别对应到点的坐标。点到原点的距离就是这个复数的模。",
  vectorTitle: "把运算看成运动",
  vectorText:
    "加法把向量连接起来，减法则加上反向向量。乘以虚数单位会使向量逆时针旋转四分之一圈。",
  formulaLabel: "核心公式",
  examplesTitle: "例题与解析",
  questionLabel: "题目",
  solutionLabel: "逐步解析",
  answerLabel: "答案",
  easyLabel: "简单",
  mediumLabel: "中等",
  hardLabel: "困难",
  visualTitle: "复数运动工作室",
  visualIntro:
    "调整两个复数并选择一种运算。彩色点表示第一个复数、第二个复数或它的反向向量，以及阿尔冈平面上的运算结果。",
  chartAria: "显示两个复数和几何运算结果的交互式阿尔冈图。",
  realAxis: "实轴",
  imaginaryAxis: "虚轴",
  firstNumber: "第一个复数",
  secondNumber: "第二个复数",
  realCoefficient: "实部分量",
  imaginaryCoefficient: "虚部系数",
  addMode: "向量相加",
  subtractMode: "向量相减",
  rotateMode: "乘以 i 旋转",
  multiplyMode: "复数相乘",
  resultLabel: "结果与坐标",
  firstLegend: "z₁",
  secondLegend: "z₂ / −z₂",
  resultLegend: "结果",
  reset: "重置",
  tipTitle: "计算小窍门",
  tip:
    "做加法时，可以把第一个向量的终点接到第二个向量的起点。做减法时，先反转第二个向量的方向。乘以 i 会交换坐标，并改变实部坐标的符号。",
  outroTitle: "符号也会动起来！",
  outro:
    "在运动工作室中调整系数并选择运算，观察结果点的变化。不同运算会产生不同的轨迹。下一课我们将学习复平面上的距离和角度。",
  sections: [
    {
      title: "读取阿尔冈图上的点",
      summary:
        "复数既可以看成从原点出发的向量，也可以看成平面上的点。实部决定水平位置，虚部系数决定竖直位置。",
      examples: [
        {
          title: "把复数描成一个点",
          prompt: "求表示下面复数的点的坐标。",
          questionMath: "z=3+2i",
          steps: [
            { text: "把实部读作水平坐标。", math: "a=3" },
            { text: "把虚部系数读作竖直坐标。", math: "b=2" },
            { text: "写出点的坐标。", math: "P=(a,b)=(3,2)" },
          ],
          answerMath: "z=3+2i\\quad\\longleftrightarrow\\quad P(3,2)",
          conclusion: "这个点位于原点右方3个单位、上方2个单位处。",
        },
        {
          title: "判断点的位置和距离",
          prompt: "求这个复数对应点的坐标、象限和模。",
          questionMath: "z=-4+i",
          steps: [
            { text: "把实部和虚部系数作为点的坐标。", math: "P=(-4,1)" },
            { text: "水平坐标为负、竖直坐标为正，因此点在第二象限。", math: "x<0,\\quad y>0" },
            { text: "用勾股定理求点到原点的距离。", math: "|z|=\\sqrt{(-4)^2+1^2}=\\sqrt{17}" },
          ],
          answerMath: "P=(-4,1),\\quad |z|=\\sqrt{17}",
          conclusion: "点位于第二象限，距离原点 √17 个单位。",
        },
        {
          title: "把点转换成复数",
          prompt: "点 P 的坐标是 (−2,−3)。写出它表示的复数，并找出共轭复数对应的点。",
          questionMath: "P=(-2,-3)",
          steps: [
            { text: "水平坐标作为实部，竖直坐标作为虚部系数。", math: "z=-2-3i" },
            { text: "共轭保留实部，并改变虚部系数的符号。", math: "\\overline{z}=-2+3i" },
            { text: "共轭点是关于实轴的对称点。", math: "\\overline{P}=(-2,3)" },
          ],
          answerMath: "z=-2-3i,\\quad \\overline{P}=(-2,3)",
          conclusion: "原点在第三象限，共轭点位于它正上方的第二象限。",
        },
      ],
    },
    {
      title: "把加法和减法看作向量运算",
      summary:
        "分别对对应坐标进行加减。几何上，加法可以把向量首尾相接；减法则需要加上反向向量。",
      examples: [
        {
          title: "两个向量相加",
          prompt: "求它们的和以及结果向量的坐标。",
          questionMath: "(2+i)+(1+3i)",
          steps: [
            { text: "分别归类实部和虚部系数。", math: "(2+1)+(1+3)i" },
            { text: "分别相加。", math: "3+4i" },
            { text: "把结果的分量读成向量坐标。", math: "(2,1)+(1,3)=(3,4)" },
          ],
          answerMath: "z_1+z_2=3+4i\\quad\\longleftrightarrow\\quad(3,4)",
          conclusion: "结果向量的终点是 (3,4)，符合首尾相接法则。",
        },
        {
          title: "利用反向向量做减法",
          prompt: "求差，并把它表示成向量加法。",
          questionMath: "(4+2i)-(1-i)",
          steps: [
            { text: "改变第二个向量两个分量的符号，使它反向。", math: "-(1-i)=-1+i" },
            { text: "把反向向量加到第一个向量上。", math: "(4+2i)+(-1+i)=3+3i" },
            { text: "读出结果坐标。", math: "(4,2)-(1,-1)=(3,3)" },
          ],
          answerMath: "z_1-z_2=3+3i\\quad\\longleftrightarrow\\quad(3,3)",
          conclusion: "减去 z₂ 等于加上 −z₂，因此结果向量的终点是 (3,3)。",
        },
        {
          title: "求两个点之间的位移",
          prompt: "点 A=(1,2)，点 B=(4,−1)。求从 A 到 B 的位移复数及其长度。",
          questionMath: "z_A=1+2i,\\quad z_B=4-i",
          steps: [
            { text: "位移等于终点位置减去起点位置。", math: "z_B-z_A=(4-i)-(1+2i)" },
            { text: "分别相减实部和虚部系数。", math: "z_B-z_A=3-3i" },
            { text: "计算位移向量的长度。", math: "|z_B-z_A|=\\sqrt{3^2+(-3)^2}=3\\sqrt{2}" },
          ],
          answerMath: "z_B-z_A=3-3i,\\quad |z_B-z_A|=3\\sqrt{2}",
          conclusion: "从 A 到 B 的向量向右移动3个单位，向下移动3个单位。",
        },
      ],
    },
    {
      title: "把乘法看作旋转和缩放",
      summary:
        "乘以 i 会让向量逆时针旋转四分之一圈，同时保持长度不变。乘以实数会改变比例；一般的复数乘法则组合了分量变化。",
      examples: [
        {
          title: "用虚数单位旋转向量",
          prompt: "把这个复数乘以 i，并说明坐标怎样变化。",
          questionMath: "z=2-3i",
          steps: [
            { text: "每一项都乘以虚数单位。", math: "iz=2i-3i^2" },
            { text: "利用虚数单位的平方等于负一。", math: "iz=3+2i" },
            { text: "比较旋转前后的坐标。", math: "(2,-3)\\longrightarrow(3,2)" },
          ],
          answerMath: "iz=3+2i",
          conclusion: "向量逆时针旋转90°，长度 √13 保持不变。",
        },
        {
          title: "旋转半圈",
          prompt: "求乘以 −1 的结果，并描述位置变化。",
          questionMath: "z=3+2i",
          steps: [
            { text: "两个分量都乘以 −1。", math: "-z=-(3+2i)" },
            { text: "化简两个分量。", math: "-z=-3-2i" },
            { text: "读出图上的位置变化。", math: "(3,2)\\longrightarrow(-3,-2)" },
          ],
          answerMath: "-z=-3-2i",
          conclusion: "乘以 −1 会让向量绕原点旋转180°，长度不变。",
        },
        {
          title: "分析一般的复数乘积",
          prompt: "计算两个复数的乘积，并求结果坐标和模。",
          questionMath: "(1+i)(3+2i)",
          steps: [
            { text: "使用分配律逐项相乘。", math: "3+2i+3i+2i^2" },
            { text: "把虚数单位的平方替换为 −1，再合并同类项。", math: "1+5i" },
            { text: "求结果点和它的模。", math: "(1,5),\\quad |1+5i|=\\sqrt{26}" },
          ],
          answerMath: "(1+i)(3+2i)=1+5i,\\quad |1+5i|=\\sqrt{26}",
          conclusion: "结果对应点 (1,5)。它的模 √26 等于两个因数的模的乘积。",
        },
      ],
    },
  ],
};

const ru: LessonCopy = {
  title: "Комплексная плоскость: диаграмма Аргана и геометрическое представление операций",
  eyebrow: "КОМПЛЕКСНЫЕ ЧИСЛА · УГЛУБЛЁННАЯ МАТЕМАТИКА · АНИМИРОВАННЫЙ УЧЕБНИК",
  intro:
    "Комплексные числа — это не только символы: каждое из них можно представить точкой и вектором на плоскости! Давайте отметим числа, переместим векторы и посмотрим, как алгебраические операции превращаются в геометрические движения.",
  back: "Назад к комплексным числам",
  summaryTitle: "Ключевые идеи",
  summary:
    "На диаграмме Аргана действительная часть задаёт горизонтальную координату, а коэффициент мнимой части — вертикальную. Сложение и вычитание работают как операции над векторами, а умножение может менять длину и направление.",
  mapTitle: "Отображение на плоскость Аргана",
  mapText:
    "Сопоставьте комплексному числу точку с координатами, равными его действительной и мнимой компонентам. Расстояние от точки до начала координат равно модулю числа.",
  vectorTitle: "Операции как движения",
  vectorText:
    "Сложение соединяет векторы. Вычитание прибавляет вектор противоположного направления. Умножение на мнимую единицу поворачивает вектор на четверть оборота против часовой стрелки.",
  formulaLabel: "Основные формулы",
  examplesTitle: "Примеры с решениями",
  questionLabel: "Задача",
  solutionLabel: "Решение по шагам",
  answerLabel: "Ответ",
  easyLabel: "Лёгкий",
  mediumLabel: "Средний",
  hardLabel: "Сложный",
  visualTitle: "Студия движения комплексных чисел",
  visualIntro:
    "Измените два числа и выберите операцию. Цветные точки показывают первое число, второе число или противоположный ему вектор, а также результат на плоскости Аргана.",
  chartAria:
    "Интерактивная диаграмма Аргана с двумя комплексными числами и геометрическим результатом операции.",
  realAxis: "Действительная ось",
  imaginaryAxis: "Мнимая ось",
  firstNumber: "Первое число",
  secondNumber: "Второе число",
  realCoefficient: "Действительная часть",
  imaginaryCoefficient: "Коэффициент мнимой части",
  addMode: "Сложить векторы",
  subtractMode: "Вычесть векторы",
  rotateMode: "Повернуть на i",
  multiplyMode: "Умножить числа",
  resultLabel: "Результат и координаты",
  firstLegend: "z₁",
  secondLegend: "z₂ / −z₂",
  resultLegend: "Результат",
  reset: "Сбросить",
  tipTitle: "Полезный совет",
  tip:
    "При сложении представьте, что конец первого вектора становится началом второго. При вычитании сначала разверните второй вектор. Умножение на i меняет координаты местами и меняет знак действительной координаты.",
  outroTitle: "Символы приходят в движение!",
  outro:
    "Измените коэффициенты и выберите операцию в студии. Наблюдайте за конечной точкой: разные операции задают разные траектории. Далее мы измерим расстояния и углы на комплексной плоскости.",
  sections: [
    {
      title: "Чтение точек на диаграмме Аргана",
      summary:
        "Комплексное число можно рассматривать и как точку, и как вектор из начала координат. Действительная часть задаёт горизонтальное положение, а коэффициент мнимой части — вертикальное.",
      examples: [
        {
          title: "Отображение числа точкой",
          prompt: "Найдите координаты точки, соответствующей этому комплексному числу.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Действительную часть считайте горизонтальной координатой.", math: "a=3" },
            { text: "Коэффициент мнимой части считайте вертикальной координатой.", math: "b=2" },
            { text: "Запишите координаты точки.", math: "P=(a,b)=(3,2)" },
          ],
          answerMath: "z=3+2i\\quad\\longleftrightarrow\\quad P(3,2)",
          conclusion: "Точка находится на 3 единицы правее и на 2 единицы выше начала координат.",
        },
        {
          title: "Положение и расстояние до точки",
          prompt: "Найдите координаты, четверть и модуль этого комплексного числа.",
          questionMath: "z=-4+i",
          steps: [
            { text: "Используйте действительную часть и коэффициент мнимой части как координаты.", math: "P=(-4,1)" },
            { text: "Горизонтальная координата отрицательна, а вертикальная положительна, значит точка лежит во II четверти.", math: "x<0,\\quad y>0" },
            { text: "По теореме Пифагора найдите расстояние до начала координат.", math: "|z|=\\sqrt{(-4)^2+1^2}=\\sqrt{17}" },
          ],
          answerMath: "P=(-4,1),\\quad |z|=\\sqrt{17}",
          conclusion: "Точка лежит во II четверти и находится на расстоянии √17 от начала координат.",
        },
        {
          title: "Переход от точки к комплексному числу",
          prompt: "Точка P имеет координаты (−2,−3). Запишите соответствующее число и точку для сопряжённого числа.",
          questionMath: "P=(-2,-3)",
          steps: [
            { text: "Горизонтальная координата становится действительной частью, вертикальная — коэффициентом мнимой части.", math: "z=-2-3i" },
            { text: "Сопряжение сохраняет действительную часть и меняет знак коэффициента мнимой части.", math: "\\overline{z}=-2+3i" },
            { text: "Сопряжённая точка является отражением относительно действительной оси.", math: "\\overline{P}=(-2,3)" },
          ],
          answerMath: "z=-2-3i,\\quad \\overline{P}=(-2,3)",
          conclusion: "Исходная точка находится в III четверти, а сопряжённая — прямо над ней во II четверти.",
        },
      ],
    },
    {
      title: "Сложение и вычитание как операции над векторами",
      summary:
        "Складывайте и вычитайте соответствующие координаты. Геометрически сложение изображается соединением векторов конец к началу, а вычитание — прибавлением противоположного вектора.",
      examples: [
        {
          title: "Сложение двух векторов",
          prompt: "Найдите сумму и координаты результирующего вектора.",
          questionMath: "(2+i)+(1+3i)",
          steps: [
            { text: "Сгруппируйте действительные части и коэффициенты мнимой части.", math: "(2+1)+(1+3)i" },
            { text: "Сложите соответствующие компоненты.", math: "3+4i" },
            { text: "Запишите компоненты результата как координаты вектора.", math: "(2,1)+(1,3)=(3,4)" },
          ],
          answerMath: "z_1+z_2=3+4i\\quad\\longleftrightarrow\\quad(3,4)",
          conclusion: "Конец результирующего вектора находится в точке (3,4), как и при правиле сложения векторов.",
        },
        {
          title: "Вычитание с помощью противоположного вектора",
          prompt: "Найдите разность и представьте её геометрически как сложение векторов.",
          questionMath: "(4+2i)-(1-i)",
          steps: [
            { text: "Измените знаки обеих компонент второго вектора, чтобы развернуть его.", math: "-(1-i)=-1+i" },
            { text: "Прибавьте противоположный вектор к первому.", math: "(4+2i)+(-1+i)=3+3i" },
            { text: "Запишите координаты результата.", math: "(4,2)-(1,-1)=(3,3)" },
          ],
          answerMath: "z_1-z_2=3+3i\\quad\\longleftrightarrow\\quad(3,3)",
          conclusion: "Вычесть z₂ — значит прибавить −z₂, поэтому конец вектора результата находится в (3,3).",
        },
        {
          title: "Перемещение между двумя точками",
          prompt: "Даны точки A=(1,2) и B=(4,−1). Найдите комплексное число для перемещения из A в B и его длину.",
          questionMath: "z_A=1+2i,\\quad z_B=4-i",
          steps: [
            { text: "Перемещение равно конечному положению минус начальному.", math: "z_B-z_A=(4-i)-(1+2i)" },
            { text: "Вычтите действительные части и коэффициенты мнимой части.", math: "z_B-z_A=3-3i" },
            { text: "Вычислите длину вектора перемещения.", math: "|z_B-z_A|=\\sqrt{3^2+(-3)^2}=3\\sqrt{2}" },
          ],
          answerMath: "z_B-z_A=3-3i,\\quad |z_B-z_A|=3\\sqrt{2}",
          conclusion: "Вектор из A в B перемещается на 3 единицы вправо и на 3 единицы вниз.",
        },
      ],
    },
    {
      title: "Умножение как поворот и изменение масштаба",
      summary:
        "Умножение на i поворачивает вектор на четверть оборота против часовой стрелки, не меняя длину. Умножение на действительное число меняет масштаб, а общее комплексное умножение объединяет изменения компонент.",
      examples: [
        {
          title: "Поворот вектора мнимой единицей",
          prompt: "Умножьте это число на i и опишите изменение координат.",
          questionMath: "z=2-3i",
          steps: [
            { text: "Умножьте каждое слагаемое на мнимую единицу.", math: "iz=2i-3i^2" },
            { text: "Используйте равенство квадрата мнимой единицы −1.", math: "iz=3+2i" },
            { text: "Сравните координаты до и после поворота.", math: "(2,-3)\\longrightarrow(3,2)" },
          ],
          answerMath: "iz=3+2i",
          conclusion: "Вектор поворачивается на 90° против часовой стрелки, а его длина √13 сохраняется.",
        },
        {
          title: "Поворот на половину оборота",
          prompt: "Найдите произведение на −1 и опишите изменение положения.",
          questionMath: "z=3+2i",
          steps: [
            { text: "Умножьте обе компоненты на −1.", math: "-z=-(3+2i)" },
            { text: "Упростите обе компоненты.", math: "-z=-3-2i" },
            { text: "Прочитайте перемещение точки на диаграмме.", math: "(3,2)\\longrightarrow(-3,-2)" },
          ],
          answerMath: "-z=-3-2i",
          conclusion: "Умножение на −1 поворачивает вектор на 180° вокруг начала координат, не меняя его длину.",
        },
        {
          title: "Анализ общего произведения комплексных чисел",
          prompt: "Перемножьте два комплексных числа и найдите координаты и модуль результата.",
          questionMath: "(1+i)(3+2i)",
          steps: [
            { text: "Примените распределительный закон к каждому слагаемому.", math: "3+2i+3i+2i^2" },
            { text: "Замените квадрат мнимой единицы на −1 и приведите подобные слагаемые.", math: "1+5i" },
            { text: "Найдите точку результата и его модуль.", math: "(1,5),\\quad |1+5i|=\\sqrt{26}" },
          ],
          answerMath: "(1+i)(3+2i)=1+5i,\\quad |1+5i|=\\sqrt{26}",
          conclusion: "Результат соответствует точке (1,5). Его модуль √26 равен произведению модулей множителей.",
        },
      ],
    },
  ],
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, LessonCopy>;

export default SmaBidangKompleksArgandPage;
