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

const materiSections: MateriSection[] = [
  { heading: "A. Materi Himpunan", jsx: <HimpunanOlimpiadeContent /> },
];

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

const HimpunanPage = () => (
  <TKAPemantapanLayout
    title="HIMPUNAN"
    materiSections={materiSections}
    contohSoal={getTkaContohSoal("himpunan")}
  latihanDasar={latihanDasar}
  />
);

export default HimpunanPage;
