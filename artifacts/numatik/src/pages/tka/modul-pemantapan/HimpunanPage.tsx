import type { ReactNode } from "react";
import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import HimpunanOlimpiadeContent from "@/components/tka/HimpunanOlimpiadeContent";
import { getTkaContohSoal } from "@/data/tkaContohSoal";
import { latihanDasarHimpunanTka } from "@/data/tka/himpunanLatihanDasar";
import { useTheme } from "@/contexts/ThemeContext";

type VennOptionKind = "pInsideQ" | "qInsideP" | "disjoint" | "overlap";

const VennOptionSvg = ({ kind }: { kind: VennOptionKind }) => {
  const { theme } = useTheme();
  const isLightTheme = theme !== "dark" && theme !== "ocean";
  const blueText = isLightTheme ? "#1e40af" : "#dbeafe";
  const pinkText = isLightTheme ? "#9d174d" : "#fce7f3";
  const isPInsideQ = kind === "pInsideQ";
  const isQInsideP = kind === "qInsideP";
  const isDisjoint = kind === "disjoint";

  const circles = isPInsideQ ? (
    <>
      <circle cx="132" cy="69" r="43" fill="rgba(59,130,246,0.2)" stroke="#60a5fa" strokeWidth="2.5" />
      <circle cx="132" cy="69" r="22" fill="rgba(244,114,182,0.28)" stroke="#f9a8d4" strokeWidth="2.5" />
      <text x="132" y="74" textAnchor="middle" fill={pinkText} fontSize="14" fontWeight="700">P</text>
      <text x="132" y="31" textAnchor="middle" fill={blueText} fontSize="14" fontWeight="700">Q</text>
    </>
  ) : isQInsideP ? (
    <>
      <circle cx="132" cy="69" r="43" fill="rgba(244,114,182,0.2)" stroke="#f9a8d4" strokeWidth="2.5" />
      <circle cx="132" cy="69" r="22" fill="rgba(59,130,246,0.28)" stroke="#93c5fd" strokeWidth="2.5" />
      <text x="132" y="74" textAnchor="middle" fill={blueText} fontSize="14" fontWeight="700">Q</text>
      <text x="132" y="31" textAnchor="middle" fill={pinkText} fontSize="14" fontWeight="700">P</text>
    </>
  ) : isDisjoint ? (
    <>
      <circle cx="92" cy="69" r="29" fill="rgba(59,130,246,0.24)" stroke="#60a5fa" strokeWidth="2.5" />
      <circle cx="172" cy="69" r="29" fill="rgba(244,114,182,0.24)" stroke="#f9a8d4" strokeWidth="2.5" />
      <text x="92" y="74" textAnchor="middle" fill={blueText} fontSize="14" fontWeight="700">P</text>
      <text x="172" y="74" textAnchor="middle" fill={pinkText} fontSize="14" fontWeight="700">Q</text>
    </>
  ) : (
    <>
      <circle cx="108" cy="69" r="34" fill="rgba(59,130,246,0.24)" stroke="#60a5fa" strokeWidth="2.5" />
      <circle cx="156" cy="69" r="34" fill="rgba(244,114,182,0.24)" stroke="#f9a8d4" strokeWidth="2.5" />
      <text x="93" y="74" textAnchor="middle" fill={blueText} fontSize="14" fontWeight="700">P</text>
      <text x="171" y="74" textAnchor="middle" fill={pinkText} fontSize="14" fontWeight="700">Q</text>
    </>
  );

  return (
    <svg
      viewBox="0 0 264 132"
      role="img"
      aria-label={`Diagram Venn opsi ${kind}`}
      className="h-auto w-full max-w-[264px]"
    >
      <rect x="4" y="4" width="256" height="124" rx="12" fill={isLightTheme ? "#f8fafc" : "rgba(15,23,42,0.72)"} stroke={isLightTheme ? "#94a3b8" : "rgba(148,163,184,0.55)"} strokeWidth="2" />
      <text x="16" y="23" fill={isLightTheme ? "#475569" : "#cbd5e1"} fontSize="12" fontWeight="700">S</text>
      {circles}
    </svg>
  );
};

type HimpunanContohOption = "a" | "b" | "c" | "d";

const HimpunanContohOptionSvg = ({ option }: { option: HimpunanContohOption }) => {
  const optionDiagram = {
    a: (
      <>
        <circle cx="320" cy="188" r="118" fill="#fbcfe8" fillOpacity=".62" stroke="#be185d" strokeWidth="4" />
        <circle cx="320" cy="188" r="62" fill="#bfdbfe" fillOpacity=".8" stroke="#1d4ed8" strokeWidth="4" />
        <text x="320" y="181" textAnchor="middle" fill="#0f172a" fontSize="25" fontWeight="700">P</text>
        <text x="320" y="210" textAnchor="middle" fill="#1e3a8a" fontSize="20">2, 3, 5, 7</text>
        <text x="320" y="99" textAnchor="middle" fill="#9d174d" fontSize="25" fontWeight="700">Q</text>
        <text x="320" y="124" textAnchor="middle" fill="#831843" fontSize="19">2, 4, 6, 8, 10</text>
      </>
    ),
    b: (
      <>
        <circle cx="262" cy="188" r="112" fill="#bfdbfe" fillOpacity=".68" stroke="#1d4ed8" strokeWidth="4" />
        <circle cx="378" cy="188" r="112" fill="#fbcfe8" fillOpacity=".68" stroke="#be185d" strokeWidth="4" />
        <text x="202" y="171" textAnchor="middle" fill="#1e3a8a" fontSize="25" fontWeight="700">P</text>
        <text x="202" y="202" textAnchor="middle" fill="#1e3a8a" fontSize="19">3, 5, 7</text>
        <text x="320" y="176" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="700">2</text>
        <text x="438" y="171" textAnchor="middle" fill="#9d174d" fontSize="25" fontWeight="700">Q</text>
        <text x="438" y="202" textAnchor="middle" fill="#9d174d" fontSize="19">4, 6, 8, 10</text>
        <text x="94" y="296" fill="#475569" fontSize="18">1, 9, 11, 12</text>
      </>
    ),
    c: (
      <>
        <circle cx="224" cy="188" r="96" fill="#bfdbfe" fillOpacity=".72" stroke="#1d4ed8" strokeWidth="4" />
        <circle cx="416" cy="188" r="96" fill="#fbcfe8" fillOpacity=".72" stroke="#be185d" strokeWidth="4" />
        <text x="224" y="174" textAnchor="middle" fill="#1e3a8a" fontSize="25" fontWeight="700">P</text>
        <text x="224" y="207" textAnchor="middle" fill="#1e3a8a" fontSize="19">2, 3, 5, 7</text>
        <text x="416" y="174" textAnchor="middle" fill="#9d174d" fontSize="25" fontWeight="700">Q</text>
        <text x="416" y="207" textAnchor="middle" fill="#9d174d" fontSize="19">4, 6, 8, 10</text>
        <text x="92" y="296" fill="#475569" fontSize="18">1, 9, 11, 12</text>
      </>
    ),
    d: (
      <>
        <circle cx="262" cy="188" r="112" fill="#bfdbfe" fillOpacity=".68" stroke="#1d4ed8" strokeWidth="4" />
        <circle cx="378" cy="188" r="112" fill="#fbcfe8" fillOpacity=".68" stroke="#be185d" strokeWidth="4" />
        <text x="202" y="171" textAnchor="middle" fill="#1e3a8a" fontSize="25" fontWeight="700">P</text>
        <text x="202" y="202" textAnchor="middle" fill="#1e3a8a" fontSize="19">3, 5, 7</text>
        <text x="320" y="176" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="700">2, 4</text>
        <text x="438" y="171" textAnchor="middle" fill="#9d174d" fontSize="25" fontWeight="700">Q</text>
        <text x="438" y="202" textAnchor="middle" fill="#9d174d" fontSize="19">6, 8, 10</text>
        <text x="94" y="296" fill="#475569" fontSize="18">1, 9, 11, 12</text>
      </>
    ),
  }[option];

  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-label={`Diagram Venn opsi ${option.toUpperCase()}`}
      className="h-auto w-full max-w-[280px] rounded bg-white"
    >
      <rect width="640" height="360" fill="#ffffff" />
      <rect x="34" y="24" width="572" height="312" rx="18" fill="#f8fafc" stroke="#334155" strokeWidth="4" />
      <text x="58" y="63" fill="#0f172a" fontSize="24" fontWeight="700">S</text>
      {optionDiagram}
    </svg>
  );
};

const materiSections: MateriSection[] = [
  { heading: "A. Materi Himpunan", jsx: <HimpunanOlimpiadeContent /> },
];

const DiagramOperasiHimpunanSvg = () => (
  <svg
    viewBox="0 0 640 360"
    role="img"
    aria-label="Diagram Venn: bagian B saja berisi 1, 4, 7; irisan B dan C berisi 2, 6, 9; bagian C saja berisi 3, 5, 8; di luar keduanya 10 dan 11"
    className="mx-auto my-3 h-auto w-full max-w-xl rounded-lg border border-border bg-white"
  >
    <rect width="640" height="360" fill="#ffffff" />
    <rect x="30" y="24" width="580" height="312" rx="18" fill="#f8fafc" stroke="#334155" strokeWidth="4" />
    <text x="54" y="60" fill="#0f172a" fontSize="22" fontWeight="700">S</text>
    <circle cx="270" cy="180" r="128" fill="#bfdbfe" fillOpacity=".68" stroke="#1d4ed8" strokeWidth="4" />
    <circle cx="390" cy="180" r="128" fill="#fbcfe8" fillOpacity=".68" stroke="#be185d" strokeWidth="4" />
    <text x="220" y="105" textAnchor="middle" fill="#1e3a8a" fontSize="24" fontWeight="700">B</text>
    <text x="440" y="105" textAnchor="middle" fill="#9d174d" fontSize="24" fontWeight="700">C</text>
    <text x="195" y="184" textAnchor="middle" fill="#1e3a8a" fontSize="20">1, 4, 7</text>
    <text x="330" y="184" textAnchor="middle" fill="#0f172a" fontSize="20">2, 6, 9</text>
    <text x="465" y="184" textAnchor="middle" fill="#9d174d" fontSize="20">3, 5, 8</text>
    <text x="70" y="302" fill="#475569" fontSize="18">10, 11</text>
  </svg>
);

const latihanDasar: LatihanSoal[] = latihanDasarHimpunanTka.map((item) => ({
  no: item.no,
  soal: item.image ? `${item.soal}\n[IMAGE:${item.image}]` : item.soal,
  type: item.type,
  options: item.options,
  pernyataan: item.pernyataan,
  jawabanPGK: item.jawabanPGK,
  jawabanBS: item.jawabanBS,
  optionsJsx: item.no === 1
    ? ([
        <VennOptionSvg key="A" kind="pInsideQ" />,
        <VennOptionSvg key="B" kind="qInsideP" />,
        <VennOptionSvg key="C" kind="disjoint" />,
        <VennOptionSvg key="D" kind="overlap" />,
      ] satisfies ReactNode[])
    : undefined,
  jawaban: item.jawaban,
  pembahasan: typeof item.pembahasan === "string" ? item.pembahasan : item.pembahasan ? [item.pembahasan.konsep, ...item.pembahasan.langkah, item.pembahasan.rumus].filter(Boolean).join("\n") : "",
}));

const contohSoalAwal: LatihanSoal[] = getTkaContohSoal("himpunan")
  .slice(1, 2)
  .map((soal) => ({
    ...soal,
    no: 1,
    optionsJsx: soal.no === 2
      ? (["a", "b", "c", "d"] as const).map((option) => (
          <HimpunanContohOptionSvg key={option} option={option} />
        ))
      : soal.optionsJsx,
  }));

const contohSoal: LatihanSoal[] = [
  ...contohSoalAwal,
  {
    no: 2,
    type: "pgk",
    soal: "Perhatikan diagram Venn berikut!\n[DIAGRAM]\nPernyataan berikut yang benar adalah ...",
    gambar: <DiagramOperasiHimpunanSvg />,
    pernyataan: [
      "$B\\cup C=\\{1,2,3,4,5,6,7,8,9\\}$.",
      "$B\\cap C=\\{2,6,7\\}$.",
      "$B-C=\\{1,4,7\\}$.",
      "$C-B=\\{3,5,10\\}$.",
    ],
    jawabanPGK: [0, 2],
    pembahasan: "Dari diagram, bagian B saja adalah $\\{1,4,7\\}$, irisan $B\\cap C$ adalah $\\{2,6,9\\}$, dan bagian C saja adalah $\\{3,5,8\\}$.\nMaka $B\\cup C=\\{1,2,3,4,5,6,7,8,9\\}$ dan $B-C=\\{1,4,7\\}$. Pernyataan (1) dan (3) benar; pernyataan (2) dan (4) salah.",
  },
  {
    no: 3,
    type: "pg",
    soal: "Himpunan $A=\\{x\\mid 6\\leq x\\leq20,\\ x\\text{ bilangan prima}\\}$. Banyak himpunan bagian dari $A$ adalah ...",
    options: ["A. 16", "B. 32", "C. 64", "D. 128"],
    jawaban: "B",
    pembahasan: "Bilangan prima antara 6 dan 20 adalah $\\{7,11,13,17,19\\}$, jadi banyak anggota $A$ adalah 5.\nBanyak himpunan bagian dari himpunan dengan 5 anggota adalah $2^5=32$ → Jawaban B.",
  },
  {
    no: 4,
    type: "pg",
    soal: "Dari 36 anggota klub sains, 20 menyukai robotika, 15 menyukai astronomi, dan 6 tidak menyukai keduanya. Banyak anggota yang hanya menyukai astronomi adalah ...",
    options: ["A. 8", "B. 10", "C. 12", "D. 15"],
    jawaban: "B",
    pembahasan: "Banyak anggota yang menyukai setidaknya satu kegiatan adalah $36-6=30$.\nBanyak yang menyukai keduanya adalah $20+15-30=5$.\nJadi, yang hanya menyukai astronomi adalah $15-5=10$ orang → Jawaban B.",
  },
  {
    no: 5,
    type: "pg",
    soal: "Dalam pendataan relawan pantai, 34 orang memiliki sertifikat CPR, 29 orang memiliki sertifikat pertolongan pertama, 18 orang memiliki kedua sertifikat, dan 11 orang tidak memiliki keduanya. Berapa jumlah relawan yang didata?",
    options: ["A. 52 orang", "B. 56 orang", "C. 60 orang", "D. 63 orang"],
    jawaban: "B",
    pembahasan: "Banyak relawan yang memiliki setidaknya satu sertifikat adalah $34+29-18=45$ orang.\nTambahkan 11 orang yang tidak memiliki kedua sertifikat: $45+11=56$ orang → Jawaban B.",
  },
  {
    no: 6,
    type: "pg",
    soal: "Survei terhadap 80 pendengar menunjukkan 30 berlangganan StreamWave, 28 berlangganan NadaPlus, dan 26 berlangganan PodKita. Sebanyak 15 orang berlangganan StreamWave dan NadaPlus, 14 orang berlangganan StreamWave dan PodKita, 13 orang berlangganan NadaPlus dan PodKita, sedangkan 30 orang tidak berlangganan satu pun. Berapa orang yang berlangganan ketiga layanan tersebut?",
    options: ["A. 5 orang", "B. 7 orang", "C. 8 orang", "D. 10 orang"],
    jawaban: "C",
    pembahasan: "Banyak pendengar yang berlangganan setidaknya satu layanan adalah $80-30=50$.\nDengan prinsip inklusi-eksklusi, $50=30+28+26-15-14-13+x$, dengan $x$ banyak pendengar yang berlangganan ketiganya.\nMaka $50=42+x$, sehingga $x=8$ orang → Jawaban C.",
  },
  {
    no: 7,
    type: "pgk",
    soal: "Dari 60 anggota sanggar musik, $\\frac{2}{5}$ menyukai paduan suara, $\\frac{1}{6}$ menyukai paduan suara dan ansambel musik, dan $\\frac{1}{5}$ tidak menyukai kedua kegiatan tersebut. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Banyak anggota yang menyukai paduan suara adalah 24 orang.",
      "Banyak anggota yang menyukai ansambel musik adalah 34 orang.",
      "Banyak anggota yang menyukai paduan suara dan ansambel musik adalah 10 orang.",
      "Banyak anggota yang tidak menyukai paduan suara maupun ansambel musik adalah 12 orang.",
    ],
    jawabanPGK: [0, 1, 2, 3],
    pembahasan: "Banyak anggota yang menyukai paduan suara adalah $\\frac{2}{5}\\times60=24$ orang. Banyak yang menyukai kedua kegiatan adalah $\\frac{1}{6}\\times60=10$ orang, sedangkan yang tidak menyukai keduanya ada $\\frac{1}{5}\\times60=12$ orang.\nMaka banyak anggota yang menyukai setidaknya satu kegiatan adalah $60-12=48$. Dengan prinsip inklusi-eksklusi, banyak yang menyukai ansambel musik adalah $48-24+10=34$ orang.\nKeempat pernyataan benar.",
  },
];

const HimpunanPage = () => (
  <TKAPemantapanLayout
    title="HIMPUNAN"
    materiSections={materiSections}
    contohSoal={contohSoal}
  latihanDasar={latihanDasar}
  />
);

export default HimpunanPage;
