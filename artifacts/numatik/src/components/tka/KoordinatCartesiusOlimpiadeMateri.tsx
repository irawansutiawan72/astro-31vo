import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';
import { useTheme } from "@/contexts/ThemeContext";

const useCoordinateDiagramColors = () => {
  const { isDark } = useTheme();
  return isDark
    ? {
        background: "bg-white/5",
        grid: "rgba(255,255,255,0.18)",
        text: "#e5e7eb",
        axis: "#fbbf24",
        accent: "#22d3ee",
      }
    : {
        background: "bg-white",
        grid: "#94a3b8",
        text: "#334155",
        axis: "#334155",
        accent: "#0e7490",
      };
};

// SVG: Diagram Kartesius dengan 4 kuadran (K1, K2, K3, K4)
const KoordinatKartesiusSVG = () => {
  const colors = useCoordinateDiagramColors();
  const unit = 28;
  const xMin = -4, xMax = 4;
  const yMin = -4, yMax = 4;
  const padX = 36, padY = 24;
  const width = (xMax - xMin) * unit + padX * 2;
  const height = (yMax - yMin) * unit + padY * 2;
  const ox = padX + (-xMin) * unit;
  const oy = padY + yMax * unit;
  const xPx = (x: number) => padX + (x - xMin) * unit;
  const yPx = (y: number) => padY + (yMax - y) * unit;

  const vlines = [];
  for (let x = xMin; x <= xMax; x++) {
    vlines.push(
      <line key={`v${x}`} x1={xPx(x)} y1={padY} x2={xPx(x)} y2={padY + (yMax - yMin) * unit} stroke={colors.grid} strokeWidth="1" />
    );
  }
  const hlines = [];
  for (let y = yMin; y <= yMax; y++) {
    hlines.push(
      <line key={`h${y}`} x1={padX} y1={yPx(y)} x2={padX + (xMax - xMin) * unit} y2={yPx(y)} stroke={colors.grid} strokeWidth="1" />
    );
  }

  const xLabels = [];
  for (let x = xMin; x <= xMax; x++) {
    if (x === 0) continue;
    xLabels.push(
      <text key={`xl${x}`} x={xPx(x)} y={oy + 14} fill={colors.text} fontSize="10" textAnchor="middle">{x}</text>
    );
  }
  const yLabels = [];
  for (let y = yMin; y <= yMax; y++) {
    if (y === 0) continue;
    yLabels.push(
      <text key={`yl${y}`} x={ox - 8} y={yPx(y) + 3} fill={colors.text} fontSize="10" textAnchor="end">{y}</text>
    );
  }

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${width} ${height}`} className={`w-full max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 ${colors.background}`} style={{ width: "50%" }}>
        {vlines}
        {hlines}
        {/* Sumbu X */}
        <line x1={padX - 8} y1={oy} x2={padX + (xMax - xMin) * unit + 12} y2={oy} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowX)" />
        {/* Sumbu Y */}
        <line x1={ox} y1={padY + (yMax - yMin) * unit + 8} x2={ox} y2={padY - 12} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowY)" />
        <defs>
          <marker id="arrowX" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L6,4 L0,8 Z" fill={colors.axis} />
          </marker>
          <marker id="arrowY" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L6,4 L0,8 Z" fill={colors.axis} />
          </marker>
        </defs>
        {xLabels}
        {yLabels}
        <text x={ox - 8} y={oy + 14} fill={colors.text} fontSize="10" textAnchor="end">0</text>
        {/* Sumbu labels */}
        <text x={padX + (xMax - xMin) * unit + 16} y={oy + 4} fill={colors.axis} fontSize="11" fontStyle="italic">x</text>
        <text x={ox + 6} y={padY - 6} fill={colors.axis} fontSize="11" fontStyle="italic">y</text>
        {/* Quadrant labels */}
        <text x={xPx(-3.5)} y={yPx(3.5)} fill={colors.accent} fontSize="11" fontWeight="bold" textAnchor="middle">K2</text>
        <text x={xPx(3.5)} y={yPx(3.5)} fill={colors.accent} fontSize="11" fontWeight="bold" textAnchor="middle">K1</text>
        <text x={xPx(-3.5)} y={yPx(-3.5)} fill={colors.accent} fontSize="11" fontWeight="bold" textAnchor="middle">K3</text>
        <text x={xPx(3.5)} y={yPx(-3.5)} fill={colors.accent} fontSize="11" fontWeight="bold" textAnchor="middle">K4</text>
      </svg>
    </div>
  );
};

// SVG: Kuadran I-IV dengan titik-titik (x, y), (-x, y), (-x, -y), (x, -y)
const KuadranAbsisOrdinatSVG = () => {
  const colors = useCoordinateDiagramColors();
  const W = 320, H = 280;
  const cx = W / 2, cy = H / 2;
  const dx = 70, dy = 50;

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className={`w-full max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 ${colors.background}`} style={{ width: "50%" }}>
        <defs>
          <marker id="arrowKuadran" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L6,4 L0,8 Z" fill={colors.axis} />
          </marker>
        </defs>
        {/* Sumbu Y */}
        <line x1={cx} y1={H - 10} x2={cx} y2={14} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowKuadran)" />
        {/* Sumbu X */}
        <line x1={10} y1={cy} x2={W - 14} y2={cy} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowKuadran)" />
        {/* Persegi panjang penghubung 4 titik */}
        <rect x={cx - dx} y={cy - dy} width={dx * 2} height={dy * 2} fill="none" stroke={colors.accent} strokeWidth="1.5" />
        {/* Titik-titik sudut */}
        <circle cx={cx + dx} cy={cy - dy} r="3" fill={colors.accent} />
        <circle cx={cx - dx} cy={cy - dy} r="3" fill={colors.accent} />
        <circle cx={cx - dx} cy={cy + dy} r="3" fill={colors.accent} />
        <circle cx={cx + dx} cy={cy + dy} r="3" fill={colors.accent} />
        {/* Label sumbu */}
        <text x={cx + 8} y={18} fill={colors.axis} fontSize="12" fontWeight="bold">Y</text>
        <text x={W - 16} y={cy - 6} fill={colors.axis} fontSize="12" fontWeight="bold">X</text>
        {/* Label kuadran */}
        <text x={20} y={28} fill={colors.text} fontSize="11" fontWeight="bold">Kuadran II</text>
        <text x={W - 20} y={28} fill={colors.text} fontSize="11" fontWeight="bold" textAnchor="end">Kuadran I</text>
        <text x={20} y={H - 10} fill={colors.text} fontSize="11" fontWeight="bold">Kuadran III</text>
        <text x={W - 20} y={H - 10} fill={colors.text} fontSize="11" fontWeight="bold" textAnchor="end">Kuadran IV</text>
        {/* Label koordinat titik */}
        <text x={cx - dx - 6} y={cy - dy - 6} fill={colors.accent} fontSize="11" textAnchor="end">(-x, y)</text>
        <text x={cx + dx + 6} y={cy - dy - 6} fill={colors.accent} fontSize="11">(x, y)</text>
        <text x={cx - dx - 6} y={cy + dy + 14} fill={colors.accent} fontSize="11" textAnchor="end">(-x, -y)</text>
        <text x={cx + dx + 6} y={cy + dy + 14} fill={colors.accent} fontSize="11">(x, -y)</text>
      </svg>
    </div>
  );
};

// SVG: Jarak antara 2 titik koordinat - Titik P(x1, y1) dan Q(x2, y2)
const JarakDuaTitikSVG = () => {
  const colors = useCoordinateDiagramColors();
  const W = 280, H = 220;
  const ox = 50, oy = H - 30;
  const x1Pos = 110, x2Pos = 220;
  const y2Pos = oy - 130;
  const y1Pos = oy + ((y2Pos - oy) * (x1Pos - ox)) / (x2Pos - ox);

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className={`w-full max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 ${colors.background}`} style={{ width: "50%" }}>
        <defs>
          <marker id="arrowJarak" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L6,4 L0,8 Z" fill={colors.axis} />
          </marker>
        </defs>
        {/* Sumbu Y */}
        <line x1={ox} y1={oy + 4} x2={ox} y2={20} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowJarak)" />
        {/* Sumbu X */}
        <line x1={ox - 4} y1={oy} x2={W - 14} y2={oy} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowJarak)" />
        {/* Garis diagonal dari origin melewati P dan Q */}
        <line x1={ox} y1={oy} x2={x2Pos + 18} y2={y2Pos - 14} stroke={colors.text} strokeWidth="1.2" />
        {/* Persegi panjang putus-putus untuk Q (besar) */}
        <line x1={ox} y1={y2Pos} x2={x2Pos} y2={y2Pos} stroke={colors.accent} strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={x2Pos} y1={y2Pos} x2={x2Pos} y2={oy} stroke={colors.accent} strokeWidth="1.2" strokeDasharray="4 3" />
        {/* Persegi panjang putus-putus untuk P (kecil) */}
        <line x1={ox} y1={y1Pos} x2={x1Pos} y2={y1Pos} stroke={colors.accent} strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={x1Pos} y1={y1Pos} x2={x1Pos} y2={oy} stroke={colors.accent} strokeWidth="1.2" strokeDasharray="4 3" />
        {/* Titik P dan Q */}
        <circle cx={x1Pos} cy={y1Pos} r="3.5" fill={colors.axis} />
        <circle cx={x2Pos} cy={y2Pos} r="3.5" fill={colors.axis} />
        {/* Label P dan Q */}
        <text x={x1Pos + 6} y={y1Pos + 12} fill={colors.axis} fontSize="12" fontWeight="bold">P</text>
        <text x={x2Pos + 6} y={y2Pos + 4} fill={colors.axis} fontSize="12" fontWeight="bold">Q</text>
        {/* Label sumbu */}
        <text x={x1Pos} y={oy + 14} fill={colors.text} fontSize="11" textAnchor="middle">x₁</text>
        <text x={x2Pos} y={oy + 14} fill={colors.text} fontSize="11" textAnchor="middle">x₂</text>
        <text x={ox - 8} y={y1Pos + 4} fill={colors.text} fontSize="11" textAnchor="end">y₁</text>
        <text x={ox - 8} y={y2Pos + 4} fill={colors.text} fontSize="11" textAnchor="end">y₂</text>
      </svg>
    </div>
  );
};

// SVG: Jarak titik A(x1, y1) ke garis ax + by + c = 0
const JarakTitikGarisSVG = () => {
  const colors = useCoordinateDiagramColors();
  const W = 320, H = 200;
  // Garis miring: dari kiri-bawah ke kanan-atas
  const gx1 = 70, gy1 = 165;
  const gx2 = 300, gy2 = 50;
  // Titik A di kiri-atas
  const Ax = 50, Ay = 35;
  // Titik D = proyeksi tegak lurus dari A ke garis
  const dx = gx2 - gx1;
  const dy = gy2 - gy1;
  const t = ((Ax - gx1) * dx + (Ay - gy1) * dy) / (dx * dx + dy * dy);
  const Dx = gx1 + t * dx;
  const Dy = gy1 + t * dy;
  // Vektor satuan sepanjang garis & normal untuk membentuk siku-siku kecil
  const len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const nx = -uy, ny = ux;
  const s = 8;
  const sq = [
    `${Dx},${Dy}`,
    `${Dx + s * ux},${Dy + s * uy}`,
    `${Dx + s * ux - s * nx},${Dy + s * uy - s * ny}`,
    `${Dx - s * nx},${Dy - s * ny}`,
  ].join(' ');

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className={`w-full max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 ${colors.background}`} style={{ width: "50%" }}>
        <defs>
          <marker id="arrowJTG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L6,4 L0,8 Z" fill={colors.axis} />
          </marker>
        </defs>
        {/* Garis ax + by + c = 0 dengan panah di kedua ujung */}
        <line x1={gx1} y1={gy1} x2={gx2} y2={gy2} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowJTG)" />
        <line x1={gx2} y1={gy2} x2={gx1} y2={gy1} stroke={colors.axis} strokeWidth="1.5" markerEnd="url(#arrowJTG)" />
        {/* Garis tegak lurus dari A ke D */}
        <line x1={Ax} y1={Ay} x2={Dx} y2={Dy} stroke={colors.text} strokeWidth="1.2" />
        {/* Persegi siku-siku di D */}
        <polygon points={sq} fill="none" stroke={colors.text} strokeWidth="1" />
        {/* Titik A dan D */}
        <circle cx={Ax} cy={Ay} r="3" fill={colors.accent} />
        <circle cx={Dx} cy={Dy} r="3" fill={colors.accent} />
        {/* Label */}
        <text x={Ax + 6} y={Ay - 4} fill={colors.accent} fontSize="12" fontWeight="bold">A(x₁, y₁)</text>
        <text x={Dx + 8} y={Dy + 18} fill={colors.accent} fontSize="12" fontWeight="bold">D</text>
        <text x={gx2 - 4} y={gy2 - 8} fill={colors.text} fontSize="11" textAnchor="end">garis ax + by + c = 0</text>
      </svg>
    </div>
  );
};

// SVG: Titik tengah segmen - A(x1, y1), B titik tengah, C(x2, y2)
const TitikTengahSVG = () => {
  const colors = useCoordinateDiagramColors();
  const W = 360, H = 110;
  const y = 60;
  const Ax = 30, Cx = W - 30;
  const Bx = (Ax + Cx) / 2;

  return (
    <div className="my-3 flex justify-center">
      <svg viewBox={`0 0 ${W} ${H}`} className={`w-full max-w-[10rem] sm:max-w-[12rem] rounded-lg border border-border/40 ${colors.background}`} style={{ width: "50%" }}>
        {/* Garis A-C */}
        <line x1={Ax} y1={y} x2={Cx} y2={y} stroke={colors.axis} strokeWidth="1.5" />
        {/* Titik A, B, C */}
        <circle cx={Ax} cy={y} r="3.5" fill={colors.accent} />
        <circle cx={Bx} cy={y} r="3.5" fill={colors.accent} />
        <circle cx={Cx} cy={y} r="3.5" fill={colors.accent} />
        {/* Label A */}
        <text x={Ax - 6} y={y - 8} fill={colors.accent} fontSize="12" fontWeight="bold" textAnchor="end">A</text>
        <text x={Ax + 6} y={y - 8} fill={colors.text} fontSize="11">(x₁, y₁)</text>
        {/* Label B (titik tengah) */}
        <text x={Bx - 4} y={y - 8} fill={colors.accent} fontSize="12" fontWeight="bold" textAnchor="end">B</text>
        <text x={Bx + 4} y={y - 12} fill={colors.text} fontSize="10">(</text>
        <text x={Bx + 10} y={y - 12} fill={colors.text} fontSize="10">
          <tspan>x₁ + x₂</tspan>
        </text>
        <text x={Bx + 48} y={y - 12} fill={colors.text} fontSize="10">,</text>
        <text x={Bx + 54} y={y - 12} fill={colors.text} fontSize="10">y₁ + y₂</text>
        <text x={Bx + 92} y={y - 12} fill={colors.text} fontSize="10">)</text>
        <line x1={Bx + 10} y1={y - 8} x2={Bx + 46} y2={y - 8} stroke={colors.text} strokeWidth="0.8" />
        <line x1={Bx + 54} y1={y - 8} x2={Bx + 90} y2={y - 8} stroke={colors.text} strokeWidth="0.8" />
        <text x={Bx + 26} y={y + 2} fill={colors.text} fontSize="10" textAnchor="middle">2</text>
        <text x={Bx + 70} y={y + 2} fill={colors.text} fontSize="10" textAnchor="middle">2</text>
        {/* Label C */}
        <text x={Cx - 6} y={y - 8} fill={colors.accent} fontSize="12" fontWeight="bold" textAnchor="end">C</text>
        <text x={Cx + 6} y={y - 8} fill={colors.text} fontSize="11">(x₂, y₂)</text>
      </svg>
    </div>
  );
};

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
  title: "MATERI - KOORDINAT KARTESIUS",
  sections: [
    {
      heading: "A. Sistem Koordinat Kartesius",
      content: `Sistem koordinat kartesius adalah sebuah sistem yang dapat memposisikan suatu benda dengan acuan sumbu-x dan sumbu-y.

Sumbu X dan Sumbu Y pada Diagram Kartesius:
Dua sumbu yang saling tegak lurus antar satu dengan yang lain. Kedua sumbu tersebut terletak dalam satu bidang (bidang xy). Sumbu horizontal (mendatar) diberi nama x, dan sumbu vertikal (tegak) diberi nama y. Titik potong sumbu X dan Y disebut titik asal. Titik ini dinyatakan sebagai titik nol. Pada sumbu X dan Y terletak titik yang berjarak sama.

Pada sumbu x dari titik nol ke kanan dan seterusnya merupakan bilangan positif, sedangkan dari titik nol ke kiri dan seterusnya merupakan bilangan negatif. Pada sumbu Y, dari titik nol ke atas merupakan bilangan positif, dan dari titik nol ke bawah merupakan bilangan negatif.

Untuk koordinat x disebut (absis) dan koordinat y disebut (ordinat).`
    },
    {
      heading: "B. Unsur-unsur pada Diagram Kartesius",
      content: `1. Pada diagram kartesius sumbu x disebut sumbu absis dan sumbu y disebut sumbu ordinat

2. Posisi titik pada koordinat Kartesius ditulis dalam pasangan berurut (x, y). Bilangan x menyatakan jarak titik itu dari sumbu-Y dan bilangan y menyatakan jarak titik itu dari sumbu-X.

3. Sumbu-X dan sumbu-Y membagi bidang koordinat Kartesius menjadi 4 kuadran, yaitu:
   - Kuadran I: koordinat-x positif dan koordinat-y positif
   - Kuadran II: koordinat-x negatif dan koordinat-y positif
   - Kuadran III: koordinat-x negatif dan koordinat-y negatif
   - Kuadran IV: koordinat-x positif dan koordinat-y negatif`
    },
    {
      heading: "C. Jarak Antara 2 Titik Koordinat",
      content: `Jarak antara 2 titik koordinat dari titik $P(x_1, y_1)$ ke $Q(x_2, y_2)$:

$|PQ| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$

$|PQ|$: Jarak titik P dan Q`
    },
    {
      heading: "D. Posisi Relatif Terhadap Sembarang Titik Acuan",
      content: `Posisi relatif setiap titik $T(x_2, y_2)$ terhadap sembarang titik acuan $D(x_1, y_1)$ adalah:

$T_D(x_2 - x_1, y_2 - y_1)$`
    },
    {
      heading: "E. Jarak Titik ke Garis",
      content: `Jarak titik A ke garis $ax + by + c = 0$ sama dengan jarak titik A ke titik D.

Rumus jarak $A(x_1, y_1)$ ke garis $ax + by + c = 0$ yaitu:

$jarak = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$`
    },
    {
      heading: "F. Rumus Titik Tengah Segmen",
      content: `Rumus titik tengah antara titik $A(x_1, y_1)$ dan $C(x_2, y_2)$ adalah:

$B\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$`
    }
  ]
};

const KoordinatCartesiusOlimpiadeMateri = ({ sectionIndex }: { sectionIndex: number }) => {
  const section = materiSection.sections[sectionIndex];

  return (
    <div className="font-body text-sm text-white/80 whitespace-pre-wrap leading-relaxed">
      {sectionIndex === 2 && <JarakDuaTitikSVG />}
      {sectionIndex === 4 && <JarakTitikGarisSVG />}
      {sectionIndex === 5 && <TitikTengahSVG />}
      {section.content.split('\n').map((line, i) => {
        const trimmed = line.trim();
        const renderedLine = (() => {
          if (/^\d+\. [A-Z]/.test(trimmed)) {
            return <div key={i} className="mt-4 mb-1 font-bold text-yellow-400 text-sm">{trimmed}</div>;
          }
          if (/^Rumus/.test(trimmed)) {
            return <div key={i} className="mt-3 mb-1 font-semibold text-yellow-300 text-xs uppercase tracking-wide">{renderWithLatex(trimmed)}</div>;
          }
          if (trimmed.startsWith('$') && trimmed.endsWith('$') && trimmed.length > 2) {
            return (
              <div key={i} className="my-3 px-4 py-3 rounded-xl border-2 border-cyan-400/60 bg-cyan-950/40 text-center font-bold text-white text-base shadow-lg shadow-cyan-900/30">
                <span className="block text-[10px] text-cyan-400 font-semibold uppercase tracking-widest mb-1">Rumus Penting</span>
                {renderWithLatex(trimmed)}
              </div>
            );
          }
          if (trimmed === '') return <div key={i} className="h-2" />;
          return <div key={i} className="mb-1">{renderWithLatex(line)}</div>;
        })();
        if (sectionIndex === 0 && i === 0) {
          return (
            <div key={`wrap-${i}`}>
              {renderedLine}
              <KoordinatKartesiusSVG />
            </div>
          );
        }
        if (sectionIndex === 0 && trimmed.includes('(absis) dan koordinat y disebut (ordinat)')) {
          return (
            <div key={`wrap-abs-${i}`}>
              {renderedLine}
              <KuadranAbsisOrdinatSVG />
            </div>
          );
        }
        return renderedLine;
      })}
    </div>
  );
};

export default KoordinatCartesiusOlimpiadeMateri;
