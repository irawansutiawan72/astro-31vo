import type { ReactNode } from "react";
import "katex/dist/katex.min.css";
import { InlineMath } from "react-katex";

type GraphInterceptProps = {
  line: { x1: number; y1: number; x2: number; y2: number };
  arrows: { start: string; end: string };
  first: { cx: number; cy: number; label: string; x: number; y: number };
  second: { cx: number; cy: number; label: string; x: number; y: number };
  color: string;
};

const GraphIntercept = ({ line, arrows, first, second, color }: GraphInterceptProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 220" width="280" height="220" className="my-3" style={{ display: "block", margin: "0 auto" }}>
    <line x1="20" y1="120" x2="258" y2="120" stroke="#94A3B8" strokeWidth="1.5" />
    <polygon points="260,120 252,116 252,124" fill="#94A3B8" />
    <line x1="100" y1="208" x2="100" y2="12" stroke="#94A3B8" strokeWidth="1.5" />
    <polygon points="100,10 96,18 104,18" fill="#94A3B8" />
    <line x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke={color} strokeWidth="1.5" />
    <polygon points={arrows.start} fill={color} />
    <polygon points={arrows.end} fill={color} />
    <circle cx={first.cx} cy={first.cy} r="2.5" fill={color} />
    <circle cx={second.cx} cy={second.cy} r="2.5" fill={color} />
    <text x={first.x} y={first.y} fill={color} fontSize="14" fontFamily="serif" fontStyle="italic">{first.label}</text>
    <text x={second.x} y={second.y} fill={color} fontSize="14" fontFamily="serif" fontStyle="italic">{second.label}</text>
  </svg>
);

const GrafikTitikPotong = () => (
  <GraphIntercept
    line={{ x1: 46, y1: 24, x2: 232, y2: 148 }}
    arrows={{ start: "46,24 51,33 56,26", end: "232,148 222,146 227,139" }}
    first={{ cx: 100, cy: 60, label: "b", x: 108, y: 65 }}
    second={{ cx: 190, cy: 120, label: "a", x: 186, y: 138 }}
    color="#22D3EE"
  />
);

const GrafikTitikPotong2 = () => (
  <GraphIntercept
    line={{ x1: 12, y1: 148, x2: 142, y2: 18 }}
    arrows={{ start: "12,148 21,144 16,139", end: "142,18 133,22 138,27" }}
    first={{ cx: 40, cy: 120, label: "-a", x: 28, y: 138 }}
    second={{ cx: 100, cy: 60, label: "b", x: 108, y: 65 }}
    color="#4ADE80"
  />
);

const GrafikTitikPotong3 = () => (
  <GraphIntercept
    line={{ x1: 12, y1: 92, x2: 121, y2: 201 }}
    arrows={{ start: "12,92 21,96 16,101", end: "121,201 112,197 117,192" }}
    first={{ cx: 40, cy: 120, label: "-a", x: 28, y: 115 }}
    second={{ cx: 100, cy: 180, label: "-b", x: 108, y: 185 }}
    color="#F472B6"
  />
);

const GrafikTitikPotong4 = () => (
  <GraphIntercept
    line={{ x1: 63, y1: 205, x2: 232, y2: 92 }}
    arrows={{ start: "63,205 72,203 68,197", end: "232,92 222,94 227,100" }}
    first={{ cx: 190, cy: 120, label: "a", x: 186, y: 138 }}
    second={{ cx: 100, cy: 180, label: "-b", x: 108, y: 185 }}
    color="#A78BFA"
  />
);

const TabelTitikGrafik = () => (
  <table
    aria-label="Tabel titik koordinat untuk menggambar grafik"
    className="my-3 mx-auto h-40 w-[200px] table-fixed border-collapse text-center text-white/90"
  >
    <thead>
      <tr>
        <th scope="col" className="border border-white/40 font-display">x</th>
        <th scope="col" className="border border-white/40 font-display">y</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border border-white/40 text-white/70">?</td>
        <td className="border border-white/40">0</td>
      </tr>
      <tr>
        <td className="border border-white/40">0</td>
        <td className="border border-white/40 text-white/70">?</td>
      </tr>
    </tbody>
  </table>
);

type SlopeDiagramProps = { negative?: boolean };

const SlopeDiagram = ({ negative = false }: SlopeDiagramProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 308 306" width="308" height="306" className="my-2" style={{ display: "block", margin: "0 auto" }}>
    <rect x="-13" y="-13" width="306" height="304" rx="10" ry="10" fill="none" stroke="#22C55E" strokeWidth="2" />
    {negative ? (
      <>
        <line x1="20" y1="18" x2="252" y2="178" stroke="var(--icon-stroke)" strokeWidth="2" />
        <polygon points="20,18 30,19 25,26" fill="var(--icon-color)" />
        <polygon points="252,178 241,176 247,169" fill="var(--icon-color)" />
        <line x1="70" y1="53" x2="70" y2="153" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="5,4" />
        <line x1="70" y1="153" x2="210" y2="153" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="5,4" />
        <polyline points="78,153 78,145 70,145" fill="none" stroke="#4ADE80" strokeWidth="1.5" />
        <text x="55" y="13" fill="#F472B6" fontSize="13" fontFamily="sans-serif" fontWeight="bold">m = -</text>
        <text x="2" y="100" fill="#93C5FD" fontSize="11" fontFamily="sans-serif">Panjang sisi</text>
        <text x="2" y="114" fill="#93C5FD" fontSize="11" fontFamily="sans-serif">tegak</text>
        <text x="108" y="169" fill="#93C5FD" fontSize="11" fontFamily="sans-serif">Panjang sisi datar</text>
        <line x1="10" y1="203" x2="270" y2="203" stroke="var(--icon-stroke)" strokeOpacity="0.2" strokeWidth="1" />
        <text x="97" y="234" fill="var(--icon-color)" fontSize="12" fontFamily="sans-serif" textAnchor="end" fontWeight="bold">m = −</text>
        <text x="160" y="225" fill="var(--icon-color)" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Panjang sisi tegak</text>
        <line x1="100" y1="230" x2="220" y2="230" stroke="var(--icon-stroke)" strokeWidth="1.2" />
        <text x="160" y="246" fill="var(--icon-color)" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Panjang sisi datar</text>
        <text x="140" y="268" fill="#F472B6" fontSize="11" fontFamily="sans-serif" textAnchor="middle" fontStyle="italic">(turun ke kanan)</text>
      </>
    ) : (
      <>
        <line x1="20" y1="182" x2="248" y2="32" stroke="var(--icon-stroke)" strokeWidth="2" />
        <polygon points="20,182 30,181 25,174" fill="var(--icon-color)" />
        <polygon points="248,32 242,40 238,34" fill="var(--icon-color)" />
        <line x1="210" y1="57" x2="210" y2="152" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="5,4" />
        <line x1="65" y1="152" x2="210" y2="152" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="5,4" />
        <polyline points="202,152 202,144 210,144" fill="none" stroke="#4ADE80" strokeWidth="1.5" />
        <text x="218" y="29" fill="#34D399" fontSize="13" fontFamily="sans-serif" fontWeight="bold">m = +</text>
        <text x="216" y="112" fill="#93C5FD" fontSize="11" fontFamily="sans-serif">Panjang sisi</text>
        <text x="216" y="126" fill="#93C5FD" fontSize="11" fontFamily="sans-serif">tegak</text>
        <text x="108" y="168" fill="#93C5FD" fontSize="11" fontFamily="sans-serif">Panjang sisi datar</text>
        <line x1="10" y1="203" x2="270" y2="203" stroke="var(--icon-stroke)" strokeOpacity="0.2" strokeWidth="1" />
        <text x="97" y="234" fill="var(--icon-color)" fontSize="12" fontFamily="sans-serif" textAnchor="end" fontWeight="bold">m = +</text>
        <text x="160" y="225" fill="var(--icon-color)" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Panjang sisi tegak</text>
        <line x1="100" y1="230" x2="220" y2="230" stroke="var(--icon-stroke)" strokeWidth="1.2" />
        <text x="160" y="246" fill="var(--icon-color)" fontSize="11" fontFamily="sans-serif" textAnchor="middle">Panjang sisi datar</text>
        <text x="140" y="268" fill="#34D399" fontSize="11" fontFamily="sans-serif" textAnchor="middle" fontStyle="italic">(naik ke kanan)</text>
      </>
    )}
  </svg>
);

type RelationDiagramProps = { relation: "parallel" | "perpendicular" | "intersecting" | "coincident" };

const RelationDiagram = ({ relation }: RelationDiagramProps) => {
  const isParallel = relation === "parallel";
  const isPerpendicular = relation === "perpendicular";
  const isIntersecting = relation === "intersecting";
  const isCoincident = relation === "coincident";
  const width = isParallel ? 220 : 230;
  const height = isParallel ? 190 : 195;
  const borderColor = isParallel ? "rgba(34,211,238,0.5)" : isPerpendicular ? "rgba(244,114,182,0.5)" : isIntersecting ? "rgba(74,222,128,0.5)" : "rgba(192,132,252,0.5)";
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${width} ${height}`} width={isParallel ? 180 : 190} height="160" className="my-2" style={{ display: "block", margin: "0 auto" }}>
      <rect x="1" y="1" width={width - 2} height={height - 2} rx="10" ry="10" fill="none" stroke={borderColor} strokeWidth="1.5" />
      {isParallel && (
        <>
          <line x1="50" y1="168" x2="100" y2="22" stroke="#FACC15" strokeWidth="2" />
          <polygon points="100,22 100.5,35 92.5,32" fill="#FACC15" /><polygon points="50,168 57.5,157 49.5,154" fill="#FACC15" />
          <line x1="122" y1="168" x2="172" y2="22" stroke="#FACC15" strokeWidth="2" />
          <polygon points="172,22 172.5,35 164.5,32" fill="#FACC15" /><polygon points="122,168 129.5,157 121.5,154" fill="#FACC15" />
          <text x="62" y="105" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">g</text>
          <text x="140" y="128" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">h</text>
        </>
      )}
      {isPerpendicular && (
        <>
          <line x1="40" y1="20" x2="185" y2="165" stroke="#FACC15" strokeWidth="2" />
          <polygon points="40,20 45,32 52,25" fill="#FACC15" /><polygon points="185,165 173,160 180,153" fill="#FACC15" />
          <line x1="185" y1="20" x2="40" y2="165" stroke="#FACC15" strokeWidth="2" />
          <polygon points="185,20 180,32 173,25" fill="#FACC15" /><polygon points="40,165 52,160 45,153" fill="#FACC15" />
          <polyline points="120,100 113,107 106,100" fill="none" stroke="var(--icon-stroke)" strokeWidth="1.5" />
          <text x="22" y="19" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">g</text>
          <text x="189" y="19" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">h</text>
        </>
      )}
      {isIntersecting && (
        <>
          <line x1="35" y1="22" x2="195" y2="168" stroke="#FACC15" strokeWidth="2" />
          <polygon points="35,22 40,32 46,26" fill="#FACC15" /><polygon points="195,168 190,164 184,158" fill="#FACC15" />
          <line x1="35" y1="168" x2="195" y2="55" stroke="#FACC15" strokeWidth="2" />
          <polygon points="35,168 46,165 42,159" fill="#FACC15" /><polygon points="195,55 188,65 184,58" fill="#FACC15" />
          <text x="18" y="22" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">h</text>
          <text x="18" y="182" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">g</text>
        </>
      )}
      {isCoincident && (
        <>
          <line x1="40" y1="168" x2="190" y2="27" stroke="#FACC15" strokeWidth="2.5" />
          <polygon points="40,168 52,163 46,157" fill="#FACC15" /><polygon points="190,27 185,39 179,33" fill="#FACC15" />
          <text x="58" y="148" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">g</text>
          <text x="138" y="72" fill="#67E8F9" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">h</text>
        </>
      )}
    </svg>
  );
};

type FormulaLine = string | { svg: string };
type SectionItem =
  | { t: "heading"; text: string; color: string }
  | { t: "text"; text: string; color?: string }
  | { t: "formula"; headline: string; headlineSuffix?: string; lines: FormulaLine[]; color: string }
  | { t: "svg"; name: string };

const colorMap: Record<string, { text: string; border: string; bg: string; dot: string }> = {
  cyan: { text: "text-cyan-300", border: "border-cyan-500/60", bg: "bg-cyan-950/40", dot: "bg-cyan-400" },
  green: { text: "text-green-300", border: "border-green-500/60", bg: "bg-green-950/40", dot: "bg-green-400" },
  purple: { text: "text-purple-300", border: "border-purple-500/60", bg: "bg-purple-950/40", dot: "bg-purple-400" },
  pink: { text: "text-pink-300", border: "border-pink-500/60", bg: "bg-pink-950/40", dot: "bg-pink-400" },
  blue: { text: "text-blue-300", border: "border-blue-500/60", bg: "bg-blue-950/40", dot: "bg-blue-400" },
  orange: { text: "text-orange-300", border: "border-orange-500/60", bg: "bg-orange-950/40", dot: "bg-orange-400" },
  teal: { text: "text-teal-300", border: "border-teal-500/60", bg: "bg-teal-950/40", dot: "bg-teal-400" },
};

const formulaSvgMap: Record<string, ReactNode> = {
  GRADIEN_POSITIF: <SlopeDiagram />,
  GRADIEN_NEGATIF: <SlopeDiagram negative />,
  GARIS_SEJAJAR: <RelationDiagram relation="parallel" />,
  GARIS_TEGAK_LURUS: <RelationDiagram relation="perpendicular" />,
  GARIS_BERPOTONGAN: <RelationDiagram relation="intersecting" />,
  GARIS_BERIMPIT: <RelationDiagram relation="coincident" />,
};

const svgMap: Record<string, ReactNode> = {
  TABLE_TITIK: <TabelTitikGrafik />,
  GRAFIK_TITIK: <GrafikTitikPotong />,
  GRAFIK2: <GrafikTitikPotong2 />,
  GRAFIK3: <GrafikTitikPotong3 />,
  GRAFIK4: <GrafikTitikPotong4 />,
  ...formulaSvgMap,
};

const renderWithLatex = (text: string) => {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, index) =>
    part.startsWith("$") && part.endsWith("$")
      ? <InlineMath key={index} math={part.slice(1, -1)} />
      : <span key={index}>{part}</span>
  );
};

const materiaSections: { heading: string; items: SectionItem[] }[] = [
  {
    heading: "A. Bentuk Umum Persamaan Garis Lurus",
    items: [
      { t: "formula", headline: "Bentuk Persamaan Garis Lurus", color: "cyan", lines: ["Eksplisit : $y = mx + c$", "Implisit : $ax + by + c = 0$"] },
      { t: "heading", text: "1. Menggambar Grafik", color: "cyan" },
      { t: "text", text: "Gunakan minimal 2 titik koordinat, yaitu ketika $x = 0$ atau ketika $y = 0$." },
      { t: "svg", name: "TABLE_TITIK" },
      { t: "text", text: "Misalkan titik potong sumbu x adalah (a, 0) dan titik potong sumbu y adalah (0, b):", color: "text-white/70" },
      { t: "svg", name: "GRAFIK_TITIK" },
      { t: "text", text: "Misalkan titik potong sumbu x adalah (-a, 0) dan titik potong sumbu y adalah (0, b):", color: "text-white/70" },
      { t: "svg", name: "GRAFIK2" },
      { t: "text", text: "Misalkan titik potong sumbu x adalah (-a, 0) dan titik potong sumbu y adalah (0, -b):", color: "text-white/70" },
      { t: "svg", name: "GRAFIK3" },
      { t: "text", text: "Misalkan titik potong sumbu x adalah (a, 0) dan titik potong sumbu y adalah (0, -b):", color: "text-white/70" },
      { t: "svg", name: "GRAFIK4" },
      { t: "heading", text: "2. Menentukan Gradien / Kemiringan Garis Lurus", color: "green" },
      { t: "formula", headline: "a. Diketahui Panjang Sisi Tegak dan Sisi Datar", color: "green", lines: [{ svg: "GRADIEN_POSITIF" }, { svg: "GRADIEN_NEGATIF" }] },
      { t: "formula", headline: "b. Diketahui 2 Titik yang Dilalui", color: "blue", lines: ["Garis melalui titik $A(x_1, y_1)$ dan $B(x_2, y_2)$", "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$, untuk $x_2 \\ne x_1$", "Jika $x_2 = x_1$, garis vertikal dan gradiennya tidak terdefinisi."] },
      { t: "formula", headline: "c. Diketahui Persamaan Garis", color: "pink", lines: ["$ax + by = c \\Rightarrow m = -\\dfrac{a}{b}$, untuk $b \\ne 0$", "$y = mx + c \\Rightarrow$ gradien adalah $m$ (koefisien $x$)", "Jika $b = 0$, garis vertikal dan gradiennya tidak terdefinisi."] },
    ],
  },
  {
    heading: "B. Menyusun Persamaan Garis Lurus",
    items: [
      { t: "formula", headline: "a. Melalui Titik (x₁, y₁) dan Bergradien m", color: "teal", lines: ["$y - y_1 = m(x - x_1)$"] },
      { t: "formula", headline: "b. Melalui 2 Titik: A(x₁, y₁) dan B(x₂, y₂)", color: "orange", lines: ["$\\dfrac{y - y_1}{y_2 - y_1} = \\dfrac{x - x_1}{x_2 - x_1}$, untuk $x_2 \\ne x_1$ dan $y_2 \\ne y_1$.", "Jika $x_2 = x_1$, garis vertikalnya adalah $x = x_1$; jika $y_2 = y_1$, garis horizontalnya adalah $y = y_1$."] },
      { t: "formula", headline: "C. Diketahui Intersep-x dan Intersep-y", color: "purple", lines: ["$\\dfrac{x}{a} + \\dfrac{y}{b} = 1$, dengan $a \\ne 0$ dan $b \\ne 0$"] },
    ],
  },
  {
    heading: "C. Hubungan Dua Garis Lurus",
    items: [
      { t: "formula", headline: "a. Garis Sejajar ", headlineSuffix: "(g // h)", color: "cyan", lines: [{ svg: "GARIS_SEJAJAR" }, "Jika kedua gradien terdefinisi dan $g // h$, maka $m_g = m_h$.", "Jika $g : ax + by + c = 0$ dan $g // h$ melalui $A(x_1, y_1)$:", "$h : ax + by = ax_1 + by_1$"] },
      { t: "formula", headline: "b. Garis Tegak Lurus ", headlineSuffix: "(g ⊥ h)", color: "pink", lines: [{ svg: "GARIS_TEGAK_LURUS" }, "Jika kedua gradien terdefinisi: $g \\perp h \\Rightarrow m_g \\cdot m_h = -1$. Garis vertikal dan horizontal juga saling tegak lurus.", "Jika $g : ax + by + c = 0$ dan tegak lurus $h$ melalui $A(x_1, y_1)$:", "$h : bx - ay = bx_1 - ay_1$"] },
      { t: "formula", headline: "c. Garis Berpotongan", color: "green", lines: [{ svg: "GARIS_BERPOTONGAN" }, "Titik potong garis $g$ dan $h$ adalah $A(x_1, y_1)$", "(diperoleh dengan substitusi - eliminasi)"] },
      { t: "formula", headline: "d. Garis Berimpit", color: "purple", lines: [{ svg: "GARIS_BERIMPIT" }, "Jika $g: ax + by + c = 0$, maka $h$ berimpit dengan $g$ bila $h: kax + kby + kc = 0$ untuk $k \\ne 0$."] },
    ],
  },
];

const FormulaCard = ({ headline, headlineSuffix, lines, color }: { headline: string; headlineSuffix?: string; lines: FormulaLine[]; color: string }) => {
  const styles = colorMap[color] ?? colorMap.cyan;
  return (
    <div className={`rounded-xl border ${styles.border} ${styles.bg} overflow-hidden my-3`}>
      <div className={`px-4 py-2 flex items-center gap-2 border-b ${styles.border}`}>
        <span className={`w-2 h-2 rounded-full ${styles.dot} shrink-0`} />
        <span className={`font-display text-xs font-bold ${styles.text} uppercase tracking-wide`}>
          {headline}{headlineSuffix && <span className="normal-case">{headlineSuffix}</span>}
        </span>
      </div>
      <div className="px-4 py-3 space-y-2">
        {lines.map((line, index) => (
          <div key={index} className={typeof line === "string" ? "font-body text-sm text-white/90 text-center" : "flex justify-center"}>
            {typeof line === "string" ? renderWithLatex(line) : formulaSvgMap[line.svg]}
          </div>
        ))}
      </div>
    </div>
  );
};

const PersamaanGarisOlimpiadeContent = () => (
  <div className="space-y-4 rounded-xl bg-slate-950 p-3 text-white">
    {materiaSections.map((section) => (
      <section key={section.heading} className="rounded-xl border border-white/10 bg-slate-800/70 p-3">
        <h2 className="font-display text-sm font-bold text-amber-300">{section.heading}</h2>
        {section.items.map((item, index) => {
          if (item.t === "formula") {
            return <FormulaCard key={index} headline={item.headline} headlineSuffix={item.headlineSuffix} lines={item.lines} color={item.color} />;
          }
          if (item.t === "heading") {
            const styles = colorMap[item.color] ?? colorMap.cyan;
            return <div key={index} className={`font-display text-sm font-bold ${styles.text} pt-3 pb-1`}>{item.text}</div>;
          }
          if (item.t === "text") {
            return <div key={index} className={`font-body text-sm ${item.color ?? "text-white/80"} leading-relaxed py-0.5`}>{renderWithLatex(item.text)}</div>;
          }
          return <div key={index} className="flex justify-center">{svgMap[item.name]}</div>;
        })}
      </section>
    ))}
  </div>
);

export default PersamaanGarisOlimpiadeContent;
