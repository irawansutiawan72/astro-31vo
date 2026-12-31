import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import GarisSudutRingkasanMateri from "@/components/tka/GarisSudutRingkasanMateri";
import { useTheme } from "@/contexts/ThemeContext";

// ─── Diagram SVG khusus untuk latihan Modul Pemantapan TKA ────────────────────
// Seluruh visual latihan didefinisikan di modul ini agar halaman tetap mandiri.
const materiSections: MateriSection[] = [
  { heading: "A. Ringkasan Materi Garis dan Sudut", renderContent: () => <GarisSudutRingkasanMateri /> },
];
const Soal1SVG = () => (
  <svg
    viewBox="0 0 420 220"
    className="w-full max-w-md mx-auto"
    style={{ background: "transparent" }}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Horizontal line passing through N – K – L */}
    <line x1="20" y1="175" x2="400" y2="175" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Triangle sides KM and ML */}
    <line x1="140" y1="175" x2="240" y2="35" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="240" y1="35"  x2="380" y2="175" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* Angle arcs (small accents to show the 3 angles) */}
    {/* Angle at M (apex) — opens downward, ~50° */}
    <path d="M 226,55 A 22,22 0 0,0 254,55" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
    {/* Angle at K — opens to the upper-right */}
    <path d="M 168,175 A 28,28 0 0,0 158,154" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
    {/* Angle at L — opens to the upper-left (sweep CW so it bulges into the triangle) */}
    <path d="M 352,175 A 28,28 0 0,1 360,155" fill="none" stroke="#fbbf24" strokeWidth="1.6" />

    {/* Vertex dots (red) */}
    <circle cx="40"  cy="175" r="3.5" fill="#ef4444" />
    <circle cx="140" cy="175" r="3.5" fill="#ef4444" />
    <circle cx="240" cy="35"  r="3.5" fill="#ef4444" />
    <circle cx="380" cy="175" r="3.5" fill="#ef4444" />

    {/* Vertex labels (cyan italic serif, like other figures in this file) */}
    <text x="32"  y="168" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">N</text>
    <text x="132" y="200" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">K</text>
    <text x="385" y="200" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">L</text>
    <text x="232" y="25"  fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">M</text>

    {/* Angle measurements */}
    {/* 50° at M (just below the apex, inside the triangle) */}
    <text x="240" y="80" textAnchor="middle" fill="#fbbf24" fontSize="13" fontFamily="serif">
      50°
    </text>
    {/* (6x + 20)° at K — inside, slightly up & right of K */}
    <text x="186" y="167" fill="#fbbf24" fontSize="13" fontFamily="serif">
      (6<tspan fontStyle="italic">x</tspan> + 20)°
    </text>
    {/* (4x)° at L — closer to the L vertex, just left of the arc */}
    <text x="348" y="170" textAnchor="end" fill="#fbbf24" fontSize="13" fontFamily="serif">
      (4<tspan fontStyle="italic">x</tspan>)°
    </text>
  </svg>
);

// ── Shared marker definitions for arrows on soal SVGs ────────────────────────
const ArrowDef = ({ id, color = "#ffffff" }: { id: string; color?: string }) => (
  <marker id={id} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
    <path d="M 0 0 L 7 4 L 0 8 Z" fill={color} />
  </marker>
);

// ── Soal 2: Two parallel lines a, b cut by horizontal transversal c ──────────
const Soal2SVG = () => (
  <svg viewBox="0 0 420 220" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs><ArrowDef id="ar-s2" /></defs>
    {/* Transversal c */}
    <line x1="20" y1="120" x2="400" y2="120" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s2)" />
    {/* Line a (left, ↗) */}
    <line x1="60" y1="200" x2="180" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s2)" />
    {/* Line b (right, ↗, parallel to a) */}
    <line x1="220" y1="200" x2="340" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s2)" />

    <text x="178" y="32" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">a</text>
    <text x="338" y="32" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">b</text>
    <text x="406" y="116" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">c</text>

    {/* Numbers around left intersection (120, 120). The narrow wedges (NE, SW)
        require pushing 2 and 4 further away so they don't sit on top of the
        diagonal line. */}
    <text x="94"  y="108" fill="#38bdf8" fontSize="13" fontWeight="bold">1</text>
    <text x="158" y="108" fill="#38bdf8" fontSize="13" fontWeight="bold">2</text>
    <text x="158" y="152" fill="#38bdf8" fontSize="13" fontWeight="bold">3</text>
    <text x="76"  y="152" fill="#38bdf8" fontSize="13" fontWeight="bold">4</text>

    {/* Numbers around right intersection (280, 120) */}
    <text x="254" y="108" fill="#38bdf8" fontSize="13" fontWeight="bold">5</text>
    <text x="318" y="108" fill="#38bdf8" fontSize="13" fontWeight="bold">6</text>
    <text x="318" y="152" fill="#38bdf8" fontSize="13" fontWeight="bold">7</text>
    <text x="236" y="152" fill="#38bdf8" fontSize="13" fontWeight="bold">8</text>

    <circle cx="120" cy="120" r="3" fill="#ef4444" />
    <circle cx="280" cy="120" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 3: Two parallel horizontal lines (A, B) cut by transversal ──────────
const Soal3SVG = () => (
  <svg viewBox="0 0 380 240" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="80" x2="360" y2="80" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="20" y1="180" x2="360" y2="180" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Transversal — slope 220/160 = 1.375; at y=80 x≈164, at y=180 x≈236 */}
    <line x1="120" y1="20" x2="280" y2="240" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="80" y="60" fill="#38bdf8" fontSize="16" fontFamily="serif" fontStyle="italic" fontWeight="bold">A</text>
    <text x="80" y="160" fill="#38bdf8" fontSize="16" fontFamily="serif" fontStyle="italic" fontWeight="bold">B</text>

    {/* Top intersection numbers (~164, 80). Transversal slope = 1.375, so the
        right-of-transversal positions need extra horizontal offset to clear
        the line, especially the lower half (number 3). */}
    <text x="138" y="70"  fill="#fbbf24" fontSize="13" fontWeight="bold">1</text>
    <text x="180" y="70"  fill="#fbbf24" fontSize="13" fontWeight="bold">2</text>
    <text x="192" y="102" fill="#fbbf24" fontSize="13" fontWeight="bold">3</text>
    <text x="138" y="102" fill="#fbbf24" fontSize="13" fontWeight="bold">4</text>

    {/* Bottom intersection numbers (~236, 180) */}
    <text x="210" y="170" fill="#fbbf24" fontSize="13" fontWeight="bold">1</text>
    <text x="252" y="170" fill="#fbbf24" fontSize="13" fontWeight="bold">2</text>
    <text x="264" y="202" fill="#fbbf24" fontSize="13" fontWeight="bold">3</text>
    <text x="210" y="202" fill="#fbbf24" fontSize="13" fontWeight="bold">4</text>

    <circle cx="164" cy="80" r="3" fill="#ef4444" />
    <circle cx="236" cy="180" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 4: Two parallel lines BD, EG; transversal AH; angles (3x)°, (x+40)° ─
const Soal4SVG = () => (
  <svg viewBox="0 0 360 300" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <line x1="40" y1="100" x2="320" y2="100" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="40" y1="220" x2="320" y2="220" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Transversal AH near vertical, slight tilt */}
    <line x1="160" y1="20" x2="200" y2="280" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* C ≈ (172, 100), F ≈ (190, 220) on the transversal */}
    <text x="186" y="14" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">A</text>
    <text x="22" y="106" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">B</text>
    <text x="328" y="106" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">D</text>
    <text x="146" y="92" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">C</text>
    <text x="22" y="226" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">E</text>
    <text x="328" y="226" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">G</text>
    <text x="174" y="240" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">F</text>
    <text x="208" y="294" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">H</text>

    {/* Angle labels — placed snug next to the vertices C and F */}
    <text x="180" y="116" fill="#fbbf24" fontSize="13" fontFamily="serif">(3<tspan fontStyle="italic">x</tspan>)°</text>
    <text x="198" y="212" fill="#fbbf24" fontSize="13" fontFamily="serif">(<tspan fontStyle="italic">x</tspan>+40)°</text>

    <circle cx="172" cy="100" r="3" fill="#ef4444" />
    <circle cx="190" cy="220" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 5: Line C-B-A horizontal, ray BD up; angles (2x+5)°, (3x-25)° ───────
const Soal5SVG = () => (
  <svg viewBox="0 0 380 200" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="150" x2="360" y2="150" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="200" y1="150" x2="290" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="20" y="170" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">C</text>
    <text x="194" y="172" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">B</text>
    <text x="350" y="170" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">A</text>
    <text x="294" y="38" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">D</text>

    <text x="148" y="138" fill="#fbbf24" fontSize="13" fontFamily="serif">(2<tspan fontStyle="italic">x</tspan>+5)°</text>
    <text x="218" y="142" fill="#fbbf24" fontSize="13" fontFamily="serif">(3<tspan fontStyle="italic">x</tspan>-25)°</text>

    <circle cx="200" cy="150" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 7: Triangle PQR with extension; ∠Q=72°, 7x at R, 6x exterior at Q ───
const Soal7SVG = () => (
  <svg viewBox="0 0 360 220" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs><ArrowDef id="ar-s7" /></defs>
    {/* Horizontal P-Q-extension */}
    <line x1="40" y1="170" x2="340" y2="170" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s7)" />
    {/* PR */}
    <line x1="60" y1="170" x2="180" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* QR */}
    <line x1="240" y1="170" x2="180" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="44" y="190" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">P</text>
    <text x="232" y="190" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">Q</text>
    <text x="184" y="38" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">R</text>

    {/* 7x at vertex R (interior angle of the triangle) */}
    <text x="172" y="68" fill="#fbbf24" fontSize="13" fontFamily="serif">7<tspan fontStyle="italic">x</tspan></text>
    {/* 72° at Q (interior, between QP and QR) */}
    <text x="208" y="162" fill="#fbbf24" fontSize="12" fontFamily="serif">72°</text>
    {/* 6x exterior at Q (between QR and Q-extension) — nudged left toward Q */}
    <text x="246" y="162" fill="#fbbf24" fontSize="13" fontFamily="serif">6<tspan fontStyle="italic">x</tspan></text>
  </svg>
);

// ── Soal 8: Triangle ABC with D on extension of AB; (3x-15)° at C, 2x and (5x+5)° at B ──
const Soal8SVG = () => (
  <svg viewBox="0 0 380 220" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs><ArrowDef id="ar-s8" /></defs>
    <line x1="20" y1="170" x2="360" y2="170" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s8)" />
    {/* AC */}
    <line x1="40" y1="170" x2="200" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* BC */}
    <line x1="240" y1="170" x2="200" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="32" y="190" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">A</text>
    <text x="232" y="190" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">B</text>
    <text x="350" y="190" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">D</text>
    <text x="194" y="34" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">C</text>

    <text x="165" y="78" fill="#fbbf24" fontSize="12" fontFamily="serif">(3<tspan fontStyle="italic">x</tspan>-15)°</text>
    <text x="218" y="160" fill="#fbbf24" fontSize="13" fontFamily="serif">2<tspan fontStyle="italic">x</tspan></text>
    <text x="246" y="162" fill="#fbbf24" fontSize="13" fontFamily="serif">(5<tspan fontStyle="italic">x</tspan>+5)°</text>
  </svg>
);

// ── Soal 9: Triangle ABC, E above C, D right of B; ∠A=40°, (4x-5)° at C, 5x° exterior at B ──
const Soal9SVG = () => (
  <svg viewBox="0 0 380 260" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs><ArrowDef id="ar-s9" /></defs>
    {/* A-B-D horizontal */}
    <line x1="20" y1="220" x2="360" y2="220" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s9)" />
    {/* AC and CE collinear: A(40,220) -> C(160,80) -> E(200,33) */}
    <line x1="40" y1="220" x2="200" y2="33" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* BC: B(220,220) -> C(160,80) */}
    <line x1="220" y1="220" x2="160" y2="80" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="32" y="240" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">A</text>
    <text x="212" y="240" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">B</text>
    <text x="350" y="240" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">D</text>
    <text x="144" y="82" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">C</text>
    <text x="206" y="30" fill="#38bdf8" fontSize="15" fontFamily="serif" fontStyle="italic" fontWeight="bold">E</text>

    <text x="60" y="212" fill="#fbbf24" fontSize="13" fontFamily="serif">40°</text>
    <text x="175" y="94" fill="#fbbf24" fontSize="13" fontFamily="serif">(4<tspan fontStyle="italic">x</tspan>-5)°</text>
    <text x="232" y="212" fill="#fbbf24" fontSize="13" fontFamily="serif">5<tspan fontStyle="italic">x</tspan>°</text>
  </svg>
);

// ── Soal 13: Cyclic quadrilateral inscribed in a circle with α, β, δ, θ ──────
const Soal13SVG = () => (
  <svg viewBox="0 0 280 280" className="w-full max-w-xs mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <circle cx="140" cy="140" r="110" stroke="var(--icon-stroke)" strokeWidth="2" fill="none" />
    {/* Vertices on circle: α(left), θ(top-right), δ(right), β(bottom) */}
    {/* Polar angles: α≈180°, θ≈55°, δ≈340°, β≈260° */}
    {/* α: (30,140), θ: (203,50), δ: (243,178), β: (121,248) */}
    <polygon points="30,140 203,50 243,178 121,248" fill="none" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* Arcs at each vertex — span between the two adjacent polygon edges */}
    {/* α(30,140): edges to θ(NE, -27.5°) and β(SE, 49.9°), interior opens east */}
    <path d="M 49.5,129.9 A 22,22 0 0,1 44.2,156.8" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
    {/* θ(203,50): edges to δ(SE, 72.6°) and α(WSW, 152.5°), interior opens south-southwest */}
    <path d="M 209,69 A 20,20 0 0,1 185.3,59.2" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
    {/* δ(243,178): edges to β(WSW, 150.2°) and θ(NW, 252.6°), interior opens west */}
    <path d="M 225.6,188 A 20,20 0 0,1 237,158.9" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
    {/* β(121,248): edges to α(NW, 229.9°) and δ(NE, 330.2°), interior opens north */}
    <path d="M 106.6,231.4 A 22,22 0 0,1 140,237" fill="none" stroke="#fbbf24" strokeWidth="1.6" />

    <text x="56" y="148" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">α</text>
    <text x="184" y="86" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">θ</text>
    <text x="212" y="174" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">δ</text>
    <text x="120" y="224" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">β</text>

    <circle cx="30" cy="140" r="3" fill="#ef4444" />
    <circle cx="203" cy="50" r="3" fill="#ef4444" />
    <circle cx="243" cy="178" r="3" fill="#ef4444" />
    <circle cx="121" cy="248" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 14: Three crossing lines (triangle) with angles a, b, y (left) and x (right) ──
const Soal14SVG = () => {
  // Endpoints (chosen so intersections are exact):
  //   V (near-vertical): (177,25) → (125,270), passes (160,105) and (140,200)
  //   B (upper-left to right vertex): (35,72) → (390,165), passes (160,105)
  //   C (lower-left to right vertex): (30,215) → (390,165), passes (140,200)
  return (
    <svg viewBox="0 0 420 300" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
      {/* Pink shaded angle wedges (drawn first, beneath the lines) */}
      {/* Angle a at (160,105) — between V going down and B going right */}
      <path d="M 160 105 L 155.47 126.53 A 22 22 0 0 0 181.29 110.55 Z" fill="#fde2e2" stroke="none" />
      {/* Angle b at (140,200) — between V going up and C going right */}
      <path d="M 140 200 L 144.53 178.46 A 22 22 0 0 1 161.79 196.95 Z" fill="#fde2e2" stroke="none" />
      {/* Angle y at (140,200) — between V going down and C going left */}
      <path d="M 140 200 L 135.39 221.51 A 22 22 0 0 1 118.20 202.97 Z" fill="#fde2e2" stroke="none" />
      {/* Angle x at (390,165) — between B going left-up and C going left-down */}
      <path d="M 390 165 L 368.71 159.45 A 22 22 0 0 0 368.21 168.05 Z" fill="#fde2e2" stroke="none" />

      {/* Lines (dark navy) */}
      <line x1="177" y1="25"  x2="125" y2="270" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="35"  y1="72"  x2="390" y2="165" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="30"  y1="215" x2="390" y2="165" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" />

      {/* Endpoint dots (red) */}
      <circle cx="177" cy="25"  r="3.5" fill="#b91c1c" />
      <circle cx="125" cy="270" r="3.5" fill="#b91c1c" />
      <circle cx="35"  cy="72"  r="3.5" fill="#b91c1c" />
      <circle cx="30"  cy="215" r="3.5" fill="#b91c1c" />
      <circle cx="390" cy="165" r="3.5" fill="#b91c1c" />

      {/* Angle labels (italic serif, dark navy) */}
      <text x="167" y="121" fill="#1e1b4b" fontSize="16" fontStyle="italic" fontFamily="'Times New Roman', serif">a</text>
      <text x="148" y="195" fill="#1e1b4b" fontSize="16" fontStyle="italic" fontFamily="'Times New Roman', serif">b</text>
      <text x="123" y="215" fill="#1e1b4b" fontSize="16" fontStyle="italic" fontFamily="'Times New Roman', serif">y</text>
      <text x="372" y="169" fill="#1e1b4b" fontSize="16" fontStyle="italic" fontFamily="'Times New Roman', serif">x</text>
    </svg>
  );
};

// ── Soal 15: 2 horizontal parallels l₁, l₂ cut by slanted transversal ────────
// Transversal: from (212,10) to (150,250). SVG y-down coordinates.
// Intersections: l₁ y=85 → x≈193; l₂ y=185 → x≈167
// Transversal up-unit from (193,85): toward (212,10) → (19,-75)/77.4 ≈ (0.245,-0.969)
// Transversal up-unit from (167,185): toward (193,85) → (26,-100)/103.3 ≈ (0.252,-0.968)
//
// Arc sweep rules (SVG y-down):
//   sweep=0 (CCW on screen) | sweep=1 (CW on screen)
//
// Top arc (x+39): centre≈(193,85), P1=(215,85) at 0°, P2≈(198,64) at 286° CW.
//   Short path = CCW 74° → sweep=0
// Bottom arc (2x – pelurus, upper-left): centre≈(167,185), P1=(145,185) at 180°,
//   P2≈(173,164) at 286° CW.  Short path = CW 106° → sweep=1
const Soal15SVG = () => (
  <svg viewBox="0 0 380 265" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    {/* l₁ and l₂ horizontal lines */}
    <line x1="30"  y1="85"  x2="335" y2="85"  stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="30"  y1="185" x2="335" y2="185" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Transversal (slanted: lower-left → upper-right) */}
    <line x1="212" y1="10"  x2="150" y2="250" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* Labels */}
    <text x="342" y="91"  fill="#fbbf24" fontSize="14" fontFamily="serif" fontStyle="italic">l₁</text>
    <text x="342" y="191" fill="#fbbf24" fontSize="14" fontFamily="serif" fontStyle="italic">l₂</text>

    {/* Top intersection (193,85):
        P1 = l₁-right  (215, 85)  [angle 0°]
        P2 = transversal-up (198, 64)  [angle 286° CW ≡ 74° CCW]
        Short arc = CCW 74° → sweep=0 → traces upper-right quadrant ✓ */}
    <path d="M 215,85 A 22,22 0 0,0 198,64" fill="none" stroke="#22c55e" strokeWidth="1.8" />
    <text x="208" y="60" fill="#fbbf24" fontSize="13" fontFamily="serif">
      <tspan fontStyle="italic">x</tspan> + 39
    </text>

    {/* Bottom intersection (167,185) – pelurus (sudut dalam kiri atas):
        P1 = l₂-left   (145,185)  [angle 180°]
        P2 = transversal-up (173,164)  [angle 286° CW]
        Short arc = CW 106° → sweep=1 → traces upper-left quadrant ✓ */}
    <path d="M 145,185 A 22,22 0 0,1 173,164" fill="none" stroke="#22c55e" strokeWidth="1.8" />
    <text x="120" y="170" fill="#fbbf24" fontSize="13" fontFamily="serif">
      2<tspan fontStyle="italic">x</tspan>
    </text>

    {/* Red endpoint dots */}
    <circle cx="212" cy="10"  r="4" fill="#ef4444" />
    <circle cx="150" cy="250" r="4" fill="#ef4444" />
    <circle cx="30"  cy="85"  r="4" fill="#ef4444" />
    <circle cx="335" cy="85"  r="4" fill="#ef4444" />
    <circle cx="30"  cy="185" r="4" fill="#ef4444" />
    <circle cx="335" cy="185" r="4" fill="#ef4444" />
  </svg>
);

// ── Soal 16: Two intersecting lines forming X with p, q, r, s ────────────────
const Soal16SVG = () => (
  <svg viewBox="0 0 420 240" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="60" x2="400" y2="180" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="20" y1="180" x2="400" y2="60" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* Center ≈ (210, 120) */}
    <circle cx="210" cy="120" r="3.5" fill="#ef4444" />

    <text x="206" y="100" fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">p</text>
    <text x="240" y="124" fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">q</text>
    <text x="206" y="148" fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">r</text>
    <text x="170" y="124" fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">s</text>
  </svg>
);

// ── Soal 17: Cube ABCD.EFGH with diagonals BG, GE, EB highlighted ────────────
const Soal17SVG = () => {
  // Cube vertices (front face A,B,F,E; back face D,C,G,H; depth offset = (-50,-40))
  const A = [80, 220], B = [220, 220], C = [270, 180], D = [130, 180];
  const E = [80, 100], F = [220, 100], G = [270, 60], H = [130, 60];
  return (
    <svg viewBox="0 0 320 280" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
      {/* Hidden edges (DA, DC, DH dashed) */}
      <line x1={D[0]} y1={D[1]} x2={A[0]} y2={A[1]} stroke="var(--icon-stroke)" strokeWidth="1.5" strokeDasharray="5,4" />
      <line x1={D[0]} y1={D[1]} x2={C[0]} y2={C[1]} stroke="var(--icon-stroke)" strokeWidth="1.5" strokeDasharray="5,4" />
      <line x1={D[0]} y1={D[1]} x2={H[0]} y2={H[1]} stroke="var(--icon-stroke)" strokeWidth="1.5" strokeDasharray="5,4" />

      {/* Visible edges */}
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={A[0]} y1={A[1]} x2={E[0]} y2={E[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={B[0]} y1={B[1]} x2={F[0]} y2={F[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={C[0]} y1={C[1]} x2={G[0]} y2={G[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={E[0]} y1={E[1]} x2={F[0]} y2={F[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={F[0]} y1={F[1]} x2={G[0]} y2={G[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={G[0]} y1={G[1]} x2={H[0]} y2={H[1]} stroke="var(--icon-stroke)" strokeWidth="2" />
      <line x1={H[0]} y1={H[1]} x2={E[0]} y2={E[1]} stroke="var(--icon-stroke)" strokeWidth="2" />

      {/* Diagonals BG, GE, EB highlighted */}
      <line x1={B[0]} y1={B[1]} x2={G[0]} y2={G[1]} stroke="#ef4444" strokeWidth="2.4" />
      <line x1={G[0]} y1={G[1]} x2={E[0]} y2={E[1]} stroke="#ef4444" strokeWidth="2.4" />
      <line x1={E[0]} y1={E[1]} x2={B[0]} y2={B[1]} stroke="#ef4444" strokeWidth="2.4" />

      {/* Vertex labels */}
      <text x={A[0] - 14} y={A[1] + 15} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">A</text>
      <text x={B[0] + 4} y={B[1] + 15} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">B</text>
      <text x={C[0] + 6} y={C[1] + 4} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">C</text>
      <text x={D[0] - 4} y={D[1] - 4} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">D</text>
      <text x={E[0] - 14} y={E[1] - 4} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">E</text>
      <text x={F[0] - 4} y={F[1] - 4} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">F</text>
      <text x={G[0] + 4} y={G[1] - 2} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">G</text>
      <text x={H[0] - 4} y={H[1] - 4} fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">H</text>
    </svg>
  );
};

// ── Soal 18: Cross at O with right angle, 7x° between vertical-up & diag,2x° between horiz-left & diag ──
// O = (200,140). Diagonal AB passes through O: A(40,180)→B(360,100).
// Diagonal angle from horizontal ≈ 14° above (slope -80/320 = -0.25).
// Quadrant I  (upper-right): 7x — between vertical-up and diagonal-toward-B
// Quadrant II (upper-left) : right-angle marker — between vertical-up and horizontal-left
// Quadrant III(lower-left) : 2x — between diagonal-toward-A and horizontal-left
const Soal18SVG = () => (
  <svg viewBox="0 0 380 240" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="140" x2="360" y2="140" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="200" y1="20" x2="200" y2="220" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Diagonal A(lower-left) → B(upper-right) through O(200,140) */}
    <line x1="40" y1="180" x2="360" y2="100" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* Right-angle marker in quadrant II (upper-left of O):
        vertical-up point (200,126) → left (186,126) → horizontal-left point (186,140) */}
    <polyline points="200,126 186,126 186,140" fill="none" stroke="var(--icon-stroke)" strokeWidth="1.5" />

    {/* O label — slightly right and below intersection */}
    <text x="204" y="155" fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif" fontWeight="bold">O</text>
    <text x="28"  y="198" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">A</text>
    <text x="4" y="136" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">B</text>

    {/* 7x in quadrant I (upper-right): moved down closer to the angle */}
    <text x="210" y="122" fill="#fbbf24" fontSize="13" fontFamily="serif">7<tspan fontStyle="italic">x</tspan>°</text>

    {/* 2x in quadrant III (lower-left): moved down away from the diagonal line above */}
    <text x="108" y="158" fill="#fbbf24" fontSize="13" fontFamily="serif">2<tspan fontStyle="italic">x</tspan>°</text>

    <circle cx="200" cy="140" r="3" fill="#ef4444" />
    <circle cx="40"  cy="180" r="3" fill="#ef4444" />
    <circle cx="360" cy="100" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 19 ────────────────────────────────────────────────────────────────────
// Geometry (viewBox 0 0 400 270):
//   P  = (220, 80)  — upper crossing of the two diagonals
//   L  = (75, 200)  — Diag1 meets the horizontal baseline
//   R  = (310, 200) — Diag2 meets the horizontal baseline
//
//   Diag1 (lower-left ↔ upper-right): (0,262) → (299,15)  unit dir=(0.770,−0.637)
//   Diag2 (upper-left ↔ lower-right): (171,15) → (359,265) unit dir=(0.600, 0.800)
//
// Angle sectors (r=22):
//   b  at P — blue,   RIGHT pocket: Diag1-upright(237,66) → Diag2-downright(233,98) CW (sweep=1, ~93°)
//   x  at L — green,  large angle: horiz-RIGHT (97,200) → Diag1-downleft (58,214) CW (sweep=1, ~140°)
//   a  at R — pink,   small angle: Diag2-upleft (297,182) → horiz-left (288,200) CCW (sweep=0)
//   y  at R — purple, LEFT-below pocket: Diag2-downright(323,218) → horiz-left(288,200) CW (sweep=1, ~127°)
const Soal19SVG = () => {
  const { isDark } = useTheme();

  // Lines: bright on space/dark themes, dark navy on light themes
  const lineColor  = isDark ? "#93c5fd" : "#1e3a8a";
  const line2Color = isDark ? "#bfdbfe" : "#2563eb";
  const dotColor   = isDark ? "#f87171" : "#dc2626";

  // Labels: light/vivid on dark, deep/saturated on light
  const lblB = isDark ? "#93c5fd" : "#1d4ed8";
  const lblX = isDark ? "#86efac" : "#15803d";
  const lblA = isDark ? "#fca5a5" : "#b91c1c";
  const lblY = isDark ? "#d8b4fe" : "#7e22ce";

  // Sector fills: lighter tint on dark (more visible against dark bg)
  const fillB = isDark ? "rgba(147,197,253,0.55)" : "rgba(59,130,246,0.45)";
  const fillX = isDark ? "rgba(134,239,172,0.50)" : "rgba(34,197,94,0.40)";
  const fillA = isDark ? "rgba(252,165,165,0.55)" : "rgba(239,68,68,0.40)";
  const fillY = isDark ? "rgba(216,180,254,0.55)" : "rgba(168,85,247,0.40)";

  return (
    <svg viewBox="0 0 400 270" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
      {/* ── Filled angle sectors (drawn first, behind lines) ── */}

      {/* b — blue sector at P(220,80): RIGHT pocket Diag1-upright(237,66) → Diag2-downright(233,98) CW */}
      <path d="M 237,66 A 22,22 0 0,1 233,98 L 220,80 Z"
        fill={fillB} stroke={lblB} strokeWidth="1.5" />

      {/* x — green sector at L(75,200): horiz-right(97,200) → Diag1-downleft(58,214) CW ~140° */}
      <path d="M 97,200 A 22,22 0 0,1 58,214 L 75,200 Z"
        fill={fillX} stroke={lblX} strokeWidth="1.5" />

      {/* a — pink sector at R(310,200): Diag2-upleft(297,182) → horiz-left(288,200) CCW */}
      <path d="M 297,182 A 22,22 0 0,0 288,200 L 310,200 Z"
        fill={fillA} stroke={lblA} strokeWidth="1.5" />

      {/* y — purple sector at R(310,200): LEFT-below pocket Diag2-downright(323,218) → horiz-left(288,200) CW */}
      <path d="M 323,218 A 22,22 0 0,1 288,200 L 310,200 Z"
        fill={fillY} stroke={lblY} strokeWidth="1.5" />

      {/* ── Lines ── */}
      {/* Horizontal baseline */}
      <line x1="15"  y1="200" x2="385" y2="200" stroke={lineColor}  strokeWidth="2.5" />
      {/* Diag1: lower-left → upper-right (through L and P) */}
      <line x1="0"   y1="262" x2="299" y2="15"  stroke={lineColor}  strokeWidth="2.5" />
      {/* Diag2: upper-left → lower-right (through P and R) */}
      <line x1="171" y1="15"  x2="359" y2="265" stroke={line2Color} strokeWidth="2.5" />

      {/* ── Vertex dots ── */}
      <circle cx="220" cy="80"  r="4" fill={dotColor} />
      <circle cx="75"  cy="200" r="4" fill={dotColor} />
      <circle cx="310" cy="200" r="4" fill={dotColor} />

      {/* ── Labels ── */}
      {/* b: right of P, inside the right pocket */}
      <text x="244" y="86"  fill={lblB} fontSize="16" fontStyle="italic" fontWeight="bold" fontFamily="'Times New Roman',serif">b</text>
      {/* x: centered at bisector of the green sector (midpoint ~70° CW from right, r=32 from L) */}
      <text x="82"  y="232" fill={lblX} fontSize="16" fontStyle="italic" fontWeight="bold" fontFamily="'Times New Roman',serif">x</text>
      {/* a: above the pink sector at R */}
      <text x="277" y="194" fill={lblA} fontSize="14" fontStyle="italic" fontFamily="'Times New Roman',serif">a</text>
      {/* y: lower-left of R, inside the left-below pocket */}
      <text x="272" y="226" fill={lblY} fontSize="16" fontStyle="italic" fontWeight="bold" fontFamily="'Times New Roman',serif">y</text>
    </svg>
  );
};

// ── Soal 20: AB ∥ CD; right-angle perpendicular + x-ray at A; 2x RIGHT of A; 120° at C ──
// Geometry (viewBox 0 0 480 230):
//   A=(80,80)  B_actual=(306,80) [label at B_actual]  C=(240,195)  D=(15,195)
//   Diagonal: A(80,80) → midpoint of DC (146,195) [dir (0.5,0.866), 60° below AB-right]
//   2x sector RIGHT side: AB-right(102,80) → diag-dir(91,99) CW 60° → x=30° ✓
//   BC: CB dir (0.5,−0.866) → interior angle at C = 120° CCW to CD-left ✓
//   Perpendicular at A: straight up to (80,35); x-ray at 30° left of perp → (53,32)
//   Sectors r=22 at A; r=26 at C
const Soal20SVG = () => {
  const { isDark } = useTheme();
  const lineColor = isDark ? "#93c5fd" : "#1e3a8a";
  const ptColor   = isDark ? "#f87171" : "#dc2626";
  const lblColor  = isDark ? "#93c5fd" : "#1e3a8a";
  const fillG     = isDark ? "rgba(134,239,172,0.55)" : "rgba(21,128,61,0.40)";
  const strkG     = isDark ? "#86efac" : "#15803d";
  const txtG      = isDark ? "#86efac" : "#15803d";
  return (
    <svg viewBox="0 0 480 230" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
      {/* ── Angle sectors (drawn behind lines) ── */}

      {/* x — 30° CCW from perp-up(80,58) to x-ray(69,61) */}
      <path d="M 80,58 A 22,22 0 0,0 69,61 L 80,80 Z"
        fill={fillG} stroke={strkG} strokeWidth="1" />

      {/* 2x — 60° CW from diag-right(91,99) to AD-left(69,99) — area DAC below AB */}
      <path d="M 91,99 A 22,22 0 0,1 69,99 L 80,80 Z"
        fill={fillG} stroke={strkG} strokeWidth="1.2" />

      {/* 120° — CCW from CB-dir(253,173) through top to CD-left(214,195) */}
      <path d="M 253,173 A 26,26 0 0,0 214,195 L 240,195 Z"
        fill={fillG} stroke={strkG} strokeWidth="1.2" />

      {/* ── Lines ── */}
      {/* Full-width top line AB */}
      <line x1="0"   y1="80"  x2="480" y2="80"  stroke={lineColor} strokeWidth="2.2" />
      {/* Full-width bottom line DC */}
      <line x1="0"   y1="195" x2="480" y2="195" stroke={lineColor} strokeWidth="2.2" />
      {/* AD: A(80,80) → D(15,195) */}
      <line x1="80"  y1="80"  x2="15"  y2="195" stroke={lineColor} strokeWidth="2" />
      {/* BC: B_actual(306,80) → C(240,195) */}
      <line x1="306" y1="80"  x2="240" y2="195" stroke={lineColor} strokeWidth="2" />
      {/* Diagonal A → midpoint of DC (146,195) [60° below AB-right, 2x=60°] */}
      <line x1="80"  y1="80"  x2="146" y2="195" stroke={lineColor} strokeWidth="2" />
      {/* Perpendicular at A going straight up */}
      <line x1="80"  y1="80"  x2="80"  y2="35"  stroke={lineColor} strokeWidth="2" />
      {/* x-ray: 30° left of perpendicular, dir=(−0.5,−0.866) */}
      <line x1="80"  y1="80"  x2="53"  y2="32"  stroke={lineColor} strokeWidth="2" />

      {/* ── Right angle marker at A (between AB-right and perpendicular-up) ── */}
      <polyline points="92,80 92,68 80,68" fill="none" stroke={lineColor} strokeWidth="1.5" />

      {/* ── Vertex dots ── */}
      <circle cx="80"  cy="80"  r="3.5" fill={ptColor} />
      <circle cx="240" cy="195" r="3.5" fill={ptColor} />

      {/* ── Vertex labels ── */}
      {/* A: shifted left to avoid collision with lines */}
      <text x="52"  y="76"  fill={lblColor} fontSize="14" fontStyle="italic" fontWeight="bold" fontFamily="'Times New Roman',serif">A</text>
      {/* B: at the B_actual intersection (306,80) */}
      <text x="308" y="76"  fill={lblColor} fontSize="14" fontStyle="italic" fontWeight="bold" fontFamily="'Times New Roman',serif">B</text>
      <text x="6"   y="212" fill={lblColor} fontSize="14" fontStyle="italic" fontWeight="bold" fontFamily="'Times New Roman',serif">D</text>
      <text x="244" y="212" fill={lblColor} fontSize="14" fontStyle="italic" fontWeight="bold" fontFamily="'Times New Roman',serif">C</text>

      {/* ── Angle labels ── */}
      {/* x: bisector between perp and x-ray above AB */}
      <text x="70"  y="54"  fill={txtG} fontSize="12" fontStyle="italic" fontFamily="'Times New Roman',serif">x</text>
      {/* 2x: bisector of DAC sector, straight down from A */}
      <text x="73"  y="120" fill={txtG} fontSize="13" fontFamily="'Times New Roman',serif">2<tspan fontStyle="italic">x</tspan></text>
      {/* 120°: inside sector at C */}
      <text x="205" y="163" fill={txtG} fontSize="12" fontFamily="'Times New Roman',serif">120°</text>
    </svg>
  );
};

// ── Soal 21: Right angle at Q, ray QS between QP (up) and QR (right) ─────────
// Q=(200,180); P=(200,20) up; R=right; S=298,119 at 32° above horizontal
// Right-angle marker on LEFT side; arcs at different radii so they look separate
const Soal21SVG = () => (
  <svg viewBox="0 0 400 220" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    {/* Horizontal line: full width */}
    <line x1="20" y1="180" x2="375" y2="180" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Vertical PQ */}
    <line x1="200" y1="20" x2="200" y2="180" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Diagonal QS: 32° above horizontal */}
    <line x1="200" y1="180" x2="298" y2="119" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* Right-angle marker — moved to LEFT side (between QP-up and left-horizontal) */}
    <polyline points="200,160 180,160 180,180" fill="none" stroke="var(--icon-stroke)" strokeWidth="1.5" />

    {/* Labels */}
    <text x="192" y="14"  fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">P</text>
    <text x="184" y="202" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">Q</text>
    <text x="358" y="174" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">R</text>
    <text x="302" y="113" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">S</text>

    {/* Arc ∠SQR (3x+5)°: r=35, from QR-right(235,180) → QS-dir(230,162) CCW */}
    <path d="M 235,180 A 35,35 0 0,0 230,162" fill="none" stroke="#a855f7" strokeWidth="2.4" />
    {/* Label at bisector 16°, r=44 from Q — just outside the arc */}
    <text x="241" y="169" fill="#a855f7" fontSize="11" fontFamily="serif">(3<tspan fontStyle="italic">x</tspan>+5)°</text>

    {/* Arc ∠PQS (6x+4)°: r=52, from QS-dir(244,152) → QP-up(200,128) CCW */}
    <path d="M 244,152 A 52,52 0 0,0 200,128" fill="none" stroke="#ef4444" strokeWidth="2.4" />
    {/* Label at bisector 61°, r=63 from Q — just outside the arc */}
    <text x="224" y="127" fill="#ef4444" fontSize="11" fontFamily="serif">(6<tspan fontStyle="italic">x</tspan>+4)°</text>

    {/* Dot at Q */}
    <circle cx="200" cy="180" r="3" fill="#facc15" />
  </svg>
);

// ── Soal 22: Two parallel lines l, m with diagonal & triangle (1..6 angles) ──
const Soal22SVG = ({
  upperRightLabel = "4",
  firstAngleLabel = "1",
  apexUpperLabel = "2",
  apexLowerLabel = "6",
  lowerIntersectionLabel = "5",
  triangleLabel = "3",
}: {
  upperRightLabel?: string;
  firstAngleLabel?: string;
  apexUpperLabel?: string;
  apexLowerLabel?: string;
  lowerIntersectionLabel?: string;
  triangleLabel?: string;
}) => (
  <svg viewBox="0 0 400 300" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs><ArrowDef id="ar-s22" /></defs>
    {/* Top horizontal l */}
    <line x1="20" y1="80" x2="380" y2="80" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s22)" />
    {/* Bottom horizontal m */}
    <line x1="20" y1="240" x2="380" y2="240" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s22)" />
    {/* Diagonal from upper-left going down-right, crossing both lines */}
    <line x1="200" y1="20" x2="120" y2="290" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Triangle: from (170, 130) on diagonal go to point on bottom line */}
    <line x1="170" y1="130" x2="320" y2="240" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="364" y="74" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">l</text>
    <text x="364" y="234" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">m</text>

    {/* Numbers at top intersection ≈ (180, 80) */}
    <text x="192" y="74" fill="#38bdf8" fontSize="13" fontWeight="bold">{upperRightLabel}</text>
    <text x="156" y="98" fill="#38bdf8" fontSize="13" fontWeight="bold">{firstAngleLabel}</text>

    {/* Numbers at triangle apex (170, 130) */}
    <text x="174" y="124" fill="#38bdf8" fontSize="13" fontWeight="bold">{apexUpperLabel}</text>
    <text x="172" y="148" fill="#38bdf8" fontSize="13" fontWeight="bold">{apexLowerLabel}</text>

    {/* Numbers at bottom intersection of diagonal & m ≈ (138, 240) */}
    <text x="148" y="234" fill="#38bdf8" fontSize="13" fontWeight="bold">{lowerIntersectionLabel}</text>
    {/* 3 inside triangle near bottom-right */}
    <text x="282" y="234" fill="#38bdf8" fontSize="13" fontWeight="bold">{triangleLabel}</text>

    <circle cx="180" cy="80" r="3" fill="#ef4444" />
    <circle cx="138" cy="240" r="3" fill="#ef4444" />
    <circle cx="320" cy="240" r="3" fill="#ef4444" />
    <circle cx="170" cy="130" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 23: Triangle ABC with D on extension of AC; ∠C=108° ext, ∠B=36° ────
const Soal23SVG = () => (
  <svg viewBox="0 0 380 280" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    {/* AB horizontal */}
    <line x1="40" y1="240" x2="340" y2="240" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* AD diagonal through C */}
    <line x1="40" y1="240" x2="220" y2="20" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* BC: B(300,240) -> C at intersection with AD ≈ (166,87) */}
    <line x1="300" y1="240" x2="166" y2="87" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="32" y="262" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">A</text>
    <text x="304" y="262" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">B</text>
    <text x="144" y="84" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">C</text>
    <text x="226" y="22" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">D</text>

    {/* 108° shifted to upper-right of C to avoid collision */}
    <text x="182" y="90" fill="#fbbf24" fontSize="13" fontFamily="serif">108°</text>
    {/* 36° at B (interior) */}
    <text x="262" y="232" fill="#fbbf24" fontSize="13" fontFamily="serif">36°</text>

    <circle cx="166" cy="87" r="3" fill="#ef4444" />
    <circle cx="40" cy="240" r="3" fill="#ef4444" />
    <circle cx="300" cy="240" r="3" fill="#ef4444" />
    <circle cx="220" cy="20" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 24: Parallelogram SPQR with PT (through U) and QT to T below; x at U ──
// Soal 24: parallelogram S(40,180)-P(140,40)-Q(380,40)-R(280,180)
// QRT collinear: Q→R→T where T=(180,320) [R is midpoint of QT, direction (-100,140) per unit]
// PT crosses SR at U=(160,180); angle x = ∠RUT ≈ 82° in lower-right area
const Soal24SVG = () => (
  <svg viewBox="0 0 440 360" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    {/* Top side PQ */}
    <line x1="140" y1="40" x2="380" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Left side PS */}
    <line x1="140" y1="40" x2="40" y2="180" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Bottom side SR */}
    <line x1="40" y1="180" x2="280" y2="180" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* QRT: Q→T passing through R(280,180) — one continuous collinear line */}
    <line x1="380" y1="40" x2="180" y2="320" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Diagonal PT: P(140,40)→T(180,320) passing through U(160,180) */}
    <line x1="140" y1="40" x2="180" y2="320" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* Labels */}
    <text x="22"  y="194" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">S</text>
    <text x="130" y="34"  fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">P</text>
    <text x="384" y="34"  fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">Q</text>
    <text x="284" y="196" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">R</text>
    <text x="165" y="338" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">T</text>
    {/* U: lower-left of intersection, away from angle x area (upper-right) */}
    <text x="140" y="196" fill="#38bdf8" fontSize="13" fontStyle="italic" fontFamily="serif" fontWeight="bold">U</text>

    {/* Filled wedge for x = ∠PUR at U(160,180) */}
    {/* UR direction: right → (182,180); UP direction: (-20,-140)/141.4 at r=22 → (157,158) */}
    {/* Arc goes CCW on screen (sweep=0) from UR to UP, spanning ≈98°, upper-right area */}
    <path d="M 160,180 L 182,180 A 22,22 0 0,0 157,158 Z"
          fill="#fbbf24" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="1.8" />
    {/* Label at bisector ~49° CCW from UR, r=30 from U */}
    <text x="178" y="156" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">x</text>

    <circle cx="160" cy="180" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 25: Horizontal line with one ray going up; angles x (left) y (right) ──
const Soal25SVG = () => (
  <svg viewBox="0 0 400 200" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="160" x2="380" y2="160" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="220" y1="160" x2="170" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* x arc: from left-horizontal (185,160) clockwise up to ray direction (207,128); r=35 */}
    <path d="M 185,160 A 35,35 0 0,1 207,128" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
    <text x="191" y="153" fill="#38bdf8" fontSize="14" fontStyle="italic" fontFamily="serif">x</text>

    {/* y arc: from ray direction (207,128) clockwise down to right-horizontal (255,160); r=35 */}
    <path d="M 207,128 A 35,35 0 0,1 255,160" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
    <text x="229" y="151" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">y</text>

    <circle cx="220" cy="160" r="3" fill="var(--icon-color)" />
  </svg>
);

// ── Soal 26: Two parallel lines AD (top), EG (bottom); triangle B-F-C ────────
const Soal26SVG = () => (
  <svg viewBox="0 0 400 240" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <ArrowDef id="ar-s26-l" color="#ffffff" />
      <marker id="ar-s26-l-start" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto">
        <path d="M 7 0 L 0 4 L 7 8 Z" fill="var(--icon-color)" />
      </marker>
    </defs>
    {/* Top line AD */}
    <line x1="20" y1="60" x2="380" y2="60" stroke="var(--icon-stroke)" strokeWidth="2" markerStart="url(#ar-s26-l-start)" markerEnd="url(#ar-s26-l)" />
    {/* Bottom line EG */}
    <line x1="20" y1="200" x2="380" y2="200" stroke="var(--icon-stroke)" strokeWidth="2" markerStart="url(#ar-s26-l-start)" markerEnd="url(#ar-s26-l)" />
    {/* B-F */}
    <line x1="120" y1="60" x2="200" y2="200" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* C-F */}
    <line x1="280" y1="60" x2="200" y2="200" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="20" y="50" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">A</text>
    <text x="116" y="50" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">B</text>
    <text x="276" y="50" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">C</text>
    <text x="364" y="50" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">D</text>
    <text x="20" y="222" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">E</text>
    <text x="194" y="222" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">F</text>
    <text x="364" y="222" fill="#38bdf8" fontSize="15" fontStyle="italic" fontFamily="serif" fontWeight="bold">G</text>

    <circle cx="120" cy="60" r="3" fill="#ef4444" />
    <circle cx="280" cy="60" r="3" fill="#ef4444" />
    <circle cx="200" cy="200" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 27: Two parallels with zigzag; 30° top, a° middle, 50° bottom ───────
const Soal27SVG = ({
  topAngle = "30°",
  middleLabel = "a",
  bottomAngle = "50°",
}: {
  topAngle?: string;
  middleLabel?: string;
  bottomAngle?: string;
}) => (
  <svg viewBox="0 0 380 280" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs><ArrowDef id="ar-s27" /></defs>
    <line x1="40" y1="40" x2="360" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s27)" />
    <line x1="40" y1="240" x2="360" y2="240" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s27)" />
    {/* Zigzag: top point (90,40) -> middle vertex (240,140) -> bottom (90,240) */}
    <line x1="90" y1="40" x2="240" y2="140" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="240" y1="140" x2="90" y2="240" stroke="var(--icon-stroke)" strokeWidth="2" />

    <text x="122" y="56" fill="#fbbf24" fontSize="13" fontFamily="serif">{topAngle}</text>
    <text x="206" y="148" fill="#fbbf24" fontSize="13" fontFamily="serif"><tspan fontStyle="italic">{middleLabel}</tspan>°</text>
    <text x="124" y="232" fill="#fbbf24" fontSize="13" fontFamily="serif">{bottomAngle}</text>

    <circle cx="90" cy="40" r="3" fill="#ef4444" />
    <circle cx="240" cy="140" r="3" fill="#ef4444" />
    <circle cx="90" cy="240" r="3" fill="#ef4444" />
  </svg>
);

// ── Soal 28: Two parallels with triangle apex; 30° top, x apex, 110° bottom ──
const Soal28SVG = ({
  topAngle = "30°",
  resultLabel = "x",
  bottomAngle = "110°",
}: {
  topAngle?: string;
  resultLabel?: string;
  bottomAngle?: string;
}) => (
  <svg viewBox="0 0 380 260" className="w-full max-w-md mx-auto" style={{ background: "transparent" }} xmlns="http://www.w3.org/2000/svg">
    <defs><ArrowDef id="ar-s28" /></defs>
    {/* Top horizontal */}
    <line x1="40" y1="60" x2="360" y2="60" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s28)" />
    {/* Bottom horizontal */}
    <line x1="40" y1="220" x2="360" y2="220" stroke="var(--icon-stroke)" strokeWidth="2" markerEnd="url(#ar-s28)" />
    {/* Long diagonal from lower-left up-right (passes from (60,220) up to (300,40)) */}
    <line x1="60" y1="220" x2="300" y2="40" stroke="var(--icon-stroke)" strokeWidth="2" />
    {/* Short top segment forming the small triangle: from (130, 60) down-right to apex (200, 130) */}
    <line x1="130" y1="60" x2="200" y2="130" stroke="var(--icon-stroke)" strokeWidth="2" />

    {/* 30° at top - moved right to clear short segment line */}
    <text x="156" y="78" fill="#fbbf24" fontSize="13" fontFamily="serif">{topAngle}</text>
    {/* x at left supplementary angle of apex (~191,121) */}
    <text x="176" y="124" fill="#fbbf24" fontSize="14" fontStyle="italic" fontFamily="serif">{resultLabel}</text>
    {/* 110° at bottom-left - moved right to clear diagonal line */}
    <text x="92" y="208" fill="#fbbf24" fontSize="13" fontFamily="serif">{bottomAngle}</text>
  </svg>
);

const latihanDasar: LatihanSoal[] = [
  {
    no: 1, type: "pgk",
    soal: "Perhatikan gambar berikut.\n\nPernyataan yang benar mengenai gambar berikut adalah …",
    gambar: <Soal1SVG />,
    pernyataan: [
      "Nilai $x = 11$",
      "Sudut $KLM = 44°$",
      "Sudut $MKL = 96°$",
      "Sudut $NKM = 84°$",
    ],
    jawabanPGK: [0, 1],
    jawaban: "Pernyataan (1) dan (2) BENAR",
    pembahasan: "Konsep: jumlah sudut dalam segitiga adalah $180°$.\n\n1. Pada segitiga KLM: $(6x+20)°+4x°+50°=180°$.\n2. $10x+70=180$, sehingga $10x=110$ dan $x=11$.\n3. Sudut $KLM=4x=(4\\times11)°=44°$.\n4. Sudut $MKL=(6\\times11+20)°=86°$, sedangkan sudut $NKM=180°-86°=94°$.\n\nPernyataan (3) dan (4) salah karena sudut MKL = 86° dan sudut NKM = 94°.\n\nJawaban: Pernyataan (1) dan (2) BENAR",
  },
  {
    no: 2, type: "pgk",
    soal: "Perhatikan gambar berikut!\n\nDari pernyataan berikut, tentukan pernyataan mana yang benar. Pernyataan benar lebih dari satu.",
    gambar: <Soal2SVG />,
    pernyataan: [
      "Sudut 1 dan sudut 7, sudut luar berseberangan",
      "Sudut 1 dan sudut 6, sudut luar sepihak",
      "Sudut 4 dan sudut 6, sudut bertolak belakang",
      "Sudut 3 dan sudut 7, sudut sehadap",
    ],
    jawabanPGK: [0, 1, 3],
    jawaban: "Pernyataan (1), (2), dan (4) BENAR",
    pembahasan: "Konsep: pada dua garis sejajar yang dipotong transversal terbentuk 8 sudut dengan berbagai hubungan: sehadap, luar berseberangan, luar sepihak, dan bertolak belakang.\n\n1. Sudut 1 dan 7 berada di luar dan saling bersilangan, sehingga merupakan sudut luar berseberangan. BENAR.\n2. Sudut 1 dan 6 sama-sama di luar dan berada di sisi yang sama dari transversal, sehingga merupakan sudut luar sepihak. BENAR.\n3. Sudut 4 dan 6 tidak bertolak belakang; keduanya merupakan sudut dalam berseberangan. SALAH.\n4. Sudut 3 dan 7 menempati posisi yang sama pada masing-masing garis, sehingga merupakan sudut sehadap. BENAR.\n\nJawaban: Pernyataan (1), (2), dan (4) BENAR",
  },
  {
    no: 3, type: "pgkbs",
    soal: "Perhatikan gambar berikut!\n\nDiketahui $\\angle A_1 = 103°$. Tentukan Benar atau Salah untuk setiap pernyataan berikut!",
    gambar: <Soal3SVG />,
    pernyataan: [
      "Sudut B4 = 103°",
      "Sudut A3 = 77°",
      "Sudut B3 = 103°",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Konsep: sudut sehadap pada dua garis sejajar besarnya sama; sudut berpelurus berjumlah $180°$.\n\n1. Sudut B4 sehadap dengan sudut A1, sehingga sudut B4 = 103°. Pernyataan (1) BENAR.\n2. Sudut A3 berpelurus dengan sudut A1, sehingga sudut A3 = 180° - 103° = 77°. Pernyataan (2) BENAR.\n3. Sudut B3 berada pada posisi yang berlawanan terhadap sudut B1 dan sehadap dengan sudut A3, sehingga sudut B3 = 77°, bukan 103°. Pernyataan (3) SALAH.\n\nRumus: sudut sehadap sama besar; sudut berpelurus berjumlah $180°$.\n\nJawaban: B, B, S",
  },
  {
    no: 4, type: "pgkbs",
    soal: "Perhatikan gambar berikut!\n\nPernyataan yang benar mengenai gambar berikut adalah …",
    gambar: <Soal4SVG />,
    pernyataan: [
      "Nilai $x = 35°$",
      "Sudut DCF = 75°",
      "Sudut GFH = 105°",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Konsep: pada gambar, sudut $(3x)°$ dan $(x+40)°$ merupakan sudut dalam sepihak sehingga jumlahnya $180°$.\n\n1. $3x+x+40=180$, sehingga $4x=140$ dan $x=35°$. Pernyataan (1) BENAR.\n2. Sudut DCF merupakan sudut berpelurus dari sudut bertanda $(3x)°$, sehingga $\\angle DCF=180°-105°=75°$. Pernyataan (2) BENAR.\n3. Sudut GFH berpelurus dengan sudut DCF, sehingga $\\angle GFH=75°$, bukan 105°. Pernyataan (3) SALAH.\n\nRumus: sudut sepihak dalam berjumlah $180°$; sudut berpelurus berjumlah $180°$.\n\nJawaban: B, B, S",
  },
  {
    no: 5, type: "pg",
    soal: "Perhatikan gambar\n[DIAGRAM]\nDiketahui besar $\\angle CBD = (2x + 5)°$ dan $\\angle ABD = (3x - 25)°$. Besar pelurus sudut CBD adalah ...",
    gambar: <Soal5SVG />,
    options: ["A. $82°$", "B. $85°$", "C. $95°$", "D. $104°$"],
    jawaban: "C",
    pembahasan: "Konsep: dua sudut berpelurus berjumlah $180°$; susun persamaan linear dari ekspresi sudut yang diberikan.\n\n1. $\\angle ABD$ dan $\\angle CBD$ saling berpelurus: $(3x-25)° + (2x+5)° = 180°$\n2. $5x - 20 = 180 \\Rightarrow 5x = 200 \\Rightarrow x = 40$\n3. $\\angle CBD = (2 \\times 40 + 5)° = 85°$\n4. Pelurus $\\angle CBD = 180° - 85° = 95°$\n\nRumus: sudut berpelurus $\\alpha + \\beta = 180°$\n\nJawaban: C",
  },
  {
    no: 6, type: "pg",
    soal: "Perhatikan gambar berikut.\n\nDari gambar di atas besar $\\angle QPR$ adalah ..",
    gambar: <Soal7SVG />,
    options: ["A. $18°$", "B. $36°$", "C. $45°$", "D. $54°$"],
    jawaban: "B",
    pembahasan: "Konsep: gabungkan sifat sudut berpelurus dan jumlah sudut dalam segitiga untuk mencari $\\angle QPR$.\n\n1. Tandai sudut-sudut yang diketahui pada gambar.\n2. Gunakan sifat sudut berpelurus untuk mengekspresikan sudut-sudut dalam segitiga.\n3. Terapkan jumlah sudut dalam segitiga $=180°$ untuk mendapatkan $\\angle QPR = 36°$.\n\nRumus: $\\angle A + \\angle B + \\angle C = 180°$; sudut berpelurus $=180°$\n\nJawaban: B",
  },
  {
    no: 7, type: "pgkbs",
    soal: "Perhatikan gambar berikut!\n\nTentukan Benar atau Salah untuk setiap pernyataan berikut!",
    gambar: <Soal8SVG />,
    pernyataan: [
      "Sudut ACB = 60°",
      "Sudut ABC = 50°",
      "Sudut CBD = 120°",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Konsep: sudut luar segitiga sama dengan jumlah dua sudut dalam yang tidak berpelurus dengannya, dan sudut pada garis lurus berjumlah $180°$.\n\n1. Dari $2x+(5x+5)=180°$, diperoleh $x=25°$. Sudut ABC = $2x=50°$, sudut ACB = $3x-15=60°$. Kedua pernyataan (1) dan (2) BENAR.\n2. Sudut CBD merupakan pelurus sudut ABC, sehingga $\\angle CBD=180°-50°=130°$, bukan 120°. Pernyataan (3) SALAH.\n\nRumus: sudut berpelurus berjumlah $180°$.\n\nJawaban: B, B, S",
  },
  {
    no: 8, type: "pgk",
    soal: "Perhatikan gambar berikut!\n\nPernyataan yang benar mengenai gambar berikut adalah …",
    gambar: <Soal9SVG />,
    pernyataan: [
      "Sudut CBD = 175°",
      "Sudut AEB = 135°",
      "Sudut ABC = 5°",
      "Sudut CBD = 125°",
    ],
    jawabanPGK: [0, 2],
    jawaban: "Pernyataan (1) dan (3) BENAR",
    pembahasan: "Konsep: sudut luar segitiga sama dengan jumlah dua sudut dalam yang tidak berpelurus dengannya.\n\n1. Sudut luar pada titik B adalah $5x°$. Dari $5x=40+(4x-5)$ diperoleh $x=35°$, sehingga sudut CBD = $5\\times35=175°$. Pernyataan (1) BENAR.\n2. Sudut AEB merupakan sudut luar di titik C setelah garis AC diperpanjang, sehingga tidak bernilai 135°. Pernyataan (2) SALAH.\n3. Sudut ABC = $180°-40°-(4\\times35-5)°=180°-40°-135°=5°$. Pernyataan (3) BENAR.\n4. Sudut CBD bukan 125°. Pernyataan (4) SALAH.\n\nJawaban: Pernyataan (1) dan (3) BENAR",
  },
  {
    no: 9, type: "pg",
    soal: "Besar sudut terkecil dari dua jarum jam pada pukul 22.10 adalah …",
    options: ["A. $145°$", "B. $125°$", "C. $115°$", "D. $95°$"],
    jawaban: "C",
    pembahasan: "Konsep: posisi jarum jam dinyatakan dalam derajat; sudut dihitung dari selisih posisi kedua jarum.\n\n1. Pukul 22.10 = pukul 10.10.\n2. Jarum jam: $10 \\times 30° + \\frac{10}{60}\\times30° = 300°+5°=305°$\n3. Jarum menit: $10\\times6°=60°$\n4. Selisih: $|305°-60°|=245°$. Sudut terkecil: $360°-245°=115°$\n\nRumus: jarum jam $=30°\\times h + 0{,}5°\\times m$; jarum menit $=6°\\times m$\n\nJawaban: C",
  },
  {
    no: 10, type: "pg",
    soal: "Besar sudut terkecil dari dua jarum jam pada pukul 07.20 adalah …",
    options: ["A. $90°$", "B. $100°$", "C. $105°$", "D. $110°$"],
    jawaban: "B",
    pembahasan: "Konsep: posisi jarum jam dinyatakan dalam derajat; sudut dihitung dari selisih posisi kedua jarum.\n\n1. Pukul 07.20.\n2. Jarum jam: $7\\times30° + \\frac{20}{60}\\times30° = 210°+10°=220°$\n3. Jarum menit: $20\\times6°=120°$\n4. Selisih: $|220°-120°|=100°$\n\nRumus: jarum jam $=30°\\times h + 0{,}5°\\times m$; jarum menit $=6°\\times m$\n\nJawaban: B",
  },
  {
    no: 11, type: "pg",
    soal: "Diketahui besar $\\angle A = (2x + 3)°$ dan $\\angle B = (3x - 8)°$ saling berpelurus, maka penyiku sudut A adalah....",
    options: ["A. $13°$", "B. $37°$", "C. $77°$", "D. $103°$"],
    jawaban: "A",
    pembahasan: "Konsep: gunakan sudut berpelurus untuk mencari $x$, lalu hitung penyiku sudut yang diperoleh.\n\n1. $\\angle A$ dan $\\angle B$ berpelurus: $(2x+3)°+(3x-8)°=180°$\n2. $5x-5=180 \\Rightarrow x=37$\n3. $\\angle A=(2\\times37+3)°=77°$\n4. Penyiku $\\angle A = 90°-77°=13°$\n\nRumus: berpelurus $\\alpha+\\beta=180°$; penyiku $90°-\\alpha$\n\nJawaban: A",
  },
  {
    no: 12, type: "pgkbs",
    soal: "Perhatikan gambar berikut!\n\nPernyataan yang benar mengenai gambar berikut adalah …",
    gambar: <Soal14SVG />,
    pernyataan: [
      "Nilai $x = 95°$",
      "Nilai $y = 70°$",
      "Selisih nilai $x$ dan $y$ adalah 15°",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Konsep: gunakan hubungan sudut sehadap dan sudut berpelurus pada konfigurasi tiga garis pada gambar.\n\n1. Sudut x sama besar dengan sudut a, sehingga $x=95°$. Pernyataan (1) BENAR.\n2. Sudut y sama besar dengan sudut b, sehingga $y=70°$. Pernyataan (2) BENAR.\n3. Selisih $x-y=95°-70°=25°$, bukan 15°. Pernyataan (3) SALAH.\n\nRumus: $|x-y|=|95°-70°|=25°$.\n\nJawaban: B, B, S",
  },
  {
    no: 13, type: "pg",
    soal: "Perhatikan gambar berikut:\n\nJika garis $l_1$ dan $l_2$ adalah dua garis yang sejajar, maka nilai x adalah...",
    gambar: <Soal15SVG />,
    options: ["A. $13°$", "B. $39°$", "C. $47°$", "D. $55°$"],
    jawaban: "B",
    pembahasan: "Konsep: garis-garis sejajar dipotong transversal; gunakan sudut sehadap/berseberangan untuk membentuk dan menyelesaikan persamaan.\n\n1. Garis $l_1 \\parallel l_2$ dipotong transversal. Tentukan pasangan sudut sehadap/berseberangan pada gambar.\n2. Bangun persamaan dari hubungan sudut-sudut tersebut.\n3. Selesaikan persamaan untuk mendapatkan $x=39°$.\n\nRumus: sudut sehadap sama besar; sudut dalam berseberangan sama besar\n\nJawaban: B",
  },
  {
    no: 14, type: "pgk",
    soal: "Empat sudut terbentuk oleh dua garis berpotongan seperti pada gambar berikut. Diketahui $q = 45°$. Pernyataan yang benar mengenai gambar berikut adalah …",
    gambar: <Soal16SVG />,
    pernyataan: [
      "$p = 135°$",
      "$r = 135°$",
      "$s = 45°$",
      "$q = 135°$",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) BENAR",
    pembahasan: "Sudut berpelurus berjumlah $180°$, sedangkan sudut bertolak belakang sama besar.\n\n1. $p$ berpelurus dengan $q$, sehingga $p=180°-45°=135°$. BENAR.\n2. $r$ bertolak belakang dengan $p$, sehingga $r=135°$. BENAR.\n3. $s$ bertolak belakang dengan $q$, sehingga $s=45°$. BENAR.\n4. Nilai $q$ diketahui $45°$, bukan $135°$. SALAH.\n\nJawaban: Pernyataan (1), (2), dan (3) BENAR",
  },
  {
    no: 15, type: "pg",
    soal: "Perhatikan gambar.\n\nBesar sudut AOB adalah ...",
    gambar: <Soal18SVG />,
    options: ["A. $20°$", "B. $70°$", "C. $120°$", "D. $140°$"],
    jawaban: "A",
    pembahasan: "Pada gambar, sudut siku-siku di O besarnya $90°$. Sudut $7x°$ bertolak belakang dengan bagian sudut di bawah garis vertikal, sehingga $7x°$ dan $2x°$ bersama-sama membentuk sudut siku-siku.\n\n1. $7x+2x=90$\n2. $9x=90$, sehingga $x=10°$.\n3. $\\angle AOB$ adalah sudut yang ditandai $2x°$, maka $\\angle AOB=2(10°)=20°$.\n\nJawaban: A",
  },
  {
    no: 16, type: "pgkbs",
    soal: "Perhatikan gambar berikut!\n\nDiketahui $a=35°$ dan $b=45°$. Pernyataan yang benar mengenai gambar berikut adalah …",
    gambar: <Soal19SVG />,
    pernyataan: [
      "$x=80°$",
      "$y=145°$",
      "Jumlah $x$ dan $y$ adalah $215°$",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Sudut dalam segitiga yang dibentuk oleh titik L, P, dan R berjumlah $180°$. Sudut di P sama dengan $b=45°$, sedangkan sudut di R sama dengan $a=35°$.\n\n1. Sudut dalam di L adalah $180°-45°-35°=100°$. Sudut $x$ berpelurus dengannya, sehingga $x=80°$. Pernyataan (1) BENAR.\n2. Sudut $y$ berpelurus dengan $a$, sehingga $y=180°-35°=145°$. Pernyataan (2) BENAR.\n3. $x+y=80°+145°=225°$, bukan $215°$. Pernyataan (3) SALAH.\n\nJawaban: B, B, S",
  },
  {
    no: 17, type: "pg",
    soal: "Perhatikan gambar berikut!\n\nJika diketahui AB sejajar CD, maka nilai x adalah ...",
    gambar: <Soal20SVG />,
    options: ["A. $15°$", "B. $30°$", "C. $40°$", "D. $45°$"],
    jawaban: "B",
    pembahasan: "Konsep: garis sejajar dipotong transversal: sudut sehadap sama besar, sudut dalam berseberangan sama besar.\n\n1. Karena $AB \\parallel CD$, gunakan sudut sehadap atau sudut dalam berseberangan untuk memindahkan sudut.\n2. Bentuk persamaan dari sudut-sudut yang sama besar.\n3. Selesaikan persamaan: diperoleh $x=30°$.\n\nRumus: sudut sehadap sama besar; sudut dalam berseberangan sama besar\n\nJawaban: B",
  },
  {
    no: 18, type: "pg",
    soal: "Perhatikan gambar berikut!\n\nBesar penyiku $\\angle SQR$ adalah ...",
    gambar: <Soal21SVG />,
    options: ["A. $9°$", "B. $32°$", "C. $48°$", "D. $58°$"],
    jawaban: "B",
    pembahasan: "Konsep: hitung sudut yang ditanya dengan sifat jumlah sudut segitiga/berpelurus, lalu ambil penyikunya.\n\n1. Hitung $\\angle SQR$ dari informasi pada gambar menggunakan sifat sudut berpelurus atau jumlah sudut segitiga.\n2. Penyiku $\\angle SQR = 90° - \\angle SQR$.\n3. Diperoleh penyiku $=32°$.\n\nRumus: penyiku $=90°-\\alpha$\n\nJawaban: B",
  },
  {
    no: 19, type: "pg",
    soal: "Perhatikan gambar berikut!\n\nBesar sudut nomor 1 adalah $95°$, dan sudut nomor 2 adalah $110°$. Besar sudut nomor 3 adalah ...",
    gambar: <Soal22SVG />,
    options: ["A. $5°$", "B. $15°$", "C. $25°$", "D. $35°$"],
    jawaban: "C",
    pembahasan: "Konsep: pada konfigurasi zig-zag antara dua garis sejajar, sudut tengah $=$ selisih dua sudut luar.\n\n1. Pada konfigurasi zig-zag dengan dua garis sejajar, sudut tengah memenuhi: $\\angle 3 = \\angle 1 - (180° - \\angle 2)$.\n2. $\\angle 3 = 95° - (180° - 110°) = 95° - 70° = 25°$.\n\nRumus: zig-zag $\\angle_{tengah} = \\angle_1 - (180° - \\angle_2)$\n\nJawaban: C",
  },
  {
    no: 20, type: "pg",
    soal: "Perhatikan gambar berikut.\n\nBesar $\\angle BAC$ adalah...",
    gambar: <Soal23SVG />,
    options: ["A. $24°$", "B. $48°$", "C. $72°$", "D. $98°$"],
    jawaban: "B",
    pembahasan: "Konsep: gunakan sifat sudut luar segitiga atau jumlah sudut dalam segitiga.\n\n1. Identifikasi segitiga dan sudut-sudut yang diketahui pada gambar.\n2. Gunakan sifat sudut luar segitiga atau jumlah sudut dalam $\\triangle ABC = 180°$.\n3. Diperoleh $\\angle BAC = 48°$.\n\nRumus: sudut luar $=\\alpha+\\beta$; $\\angle A+\\angle B+\\angle C=180°$\n\nJawaban: B",
  },
  {
    no: 21, type: "pg",
    soal: "Perhatikan gambar di bawah ini!\n[DIAGRAM]\nDiketahui sudut SPT $= 83°$ dan sudut PQT $= 41°$. Garis PQ dan RS sejajar, demikian juga garis PS dan QT sejajar. Maka besar x = …",
    gambar: <Soal24SVG />,
    options: ["A. $41°$", "B. $82°$", "C. $124°$", "D. $139°$"],
    jawaban: "C",
    pembahasan: "Konsep: gunakan dua pasang garis sejajar secara bertingkat untuk memindahkan sudut, lalu jumlahkan.\n\n1. Karena $PS \\parallel QT$, maka $\\angle SPT$ dan $\\angle PTQ$ saling berseberangan dalam: $\\angle PTQ = 83°$.\n2. Karena $PQ \\parallel RS$, maka $x = \\angle PTQ + \\angle PQT = 83° + 41° = 124°$.\n\nRumus: sudut dalam berseberangan sama besar; sudut luar segitiga $=\\alpha+\\beta$\n\nJawaban: C",
  },
  {
    no: 22, type: "pg",
    soal: "Dari gambar berikut, diketahui perbandingan x:y adalah 2:7. Besar sudut x adalah ...",
    gambar: <Soal25SVG />,
    options: ["A. $120°$", "B. $60°$", "C. $40°$", "D. $20°$"],
    jawaban: "C",
    pembahasan: "Konsep: sudut berpelurus berjumlah $180°$; gunakan perbandingan untuk mencari nilai masing-masing sudut.\n\n1. $x$ dan $y$ saling berpelurus: $x+y=180°$.\n2. Perbandingan $x:y=2:7$, sehingga $x=\\frac{2}{2+7}\\times180°=\\frac{2}{9}\\times180°=40°$.\n\nRumus: berpelurus $x+y=180°$; $x=\\frac{p}{p+q}\\times180°$\n\nJawaban: C",
  },
  {
    no: 23, type: "pg",
    soal: "Perhatikan gambar. Jika $\\angle EFB = 65°$ dan $\\angle FCD = 120°$, maka besar $\\angle BFC$ adalah...",
    gambar: <Soal26SVG />,
    options: ["A. $55°$", "B. $45°$", "C. $50°$", "D. $35°$"],
    jawaban: "A",
    pembahasan: "Konsep: gunakan sifat sudut luar segitiga: sudut luar $=$ jumlah dua sudut dalam yang tidak bersebelahan.\n\n1. Gunakan sifat sudut luar segitiga atau hubungan sudut-sudut pada garis sejajar di gambar.\n2. $\\angle BFC = \\angle FCD - \\angle EFB = 120° - 65° = 55°$.\n\nRumus: sudut luar segitiga $=\\alpha+\\beta$ (dua sudut dalam tidak bersebelahan)\n\nJawaban: A",
  },
  {
    no: 24, type: "pg",
    soal: "Perhatikan gambar berikut. Besar sudut a adalah ...",
    gambar: <Soal27SVG />,
    options: ["A. $30°$", "B. $50°$", "C. $80°$", "D. $100°$"],
    jawaban: "C",
    pembahasan: "Konsep: pindahkan sudut menggunakan sifat garis sejajar secara bertingkat sampai ke sudut yang ditanya.\n\n1. Gunakan sifat sudut sehadap dan berpelurus pada garis-garis sejajar di gambar untuk memindahkan sudut ke posisi $a$.\n2. Diperoleh $a=80°$.\n\nRumus: sehadap: sama besar; berpelurus: $180°$; berseberangan dalam: sama besar\n\nJawaban: C",
  },
  {
    no: 25, type: "pg",
    soal: "Perhatikan gambar di bawah ini!\n[DIAGRAM]\nNilai x adalah ...",
    gambar: <Soal28SVG />,
    options: ["A. $150°$", "B. $140°$", "C. $110°$", "D. $100°$"],
    jawaban: "B",
    pembahasan: "Konsep: gunakan sudut sehadap/berseberangan pada garis sejajar untuk menyusun dan menyelesaikan persamaan.\n\n1. Bangun persamaan dari sudut sehadap/berseberangan pada gambar yang memuat $x$.\n2. Setelah substitusi, diperoleh $x=140°$.\n\nRumus: sehadap: sama besar; berseberangan dalam: sama besar\n\nJawaban: B",
  },
];

type DiagramLabel = { x: number; y: number; text: string };

const GarisSejajarSVG = ({ labels, thirdLine = false }: { labels: DiagramLabel[]; thirdLine?: boolean }) => (
  <svg viewBox="0 0 360 200" className="w-full max-w-md mx-auto" role="img" aria-label="Dua garis sejajar dipotong garis transversal">
    <line x1="25" y1="50" x2="335" y2="50" stroke="var(--icon-stroke)" strokeWidth="2" />
    {thirdLine && <line x1="25" y1="100" x2="335" y2="100" stroke="var(--icon-stroke)" strokeWidth="2" />}
    <line x1="25" y1="150" x2="335" y2="150" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="95" y1="190" x2="260" y2="10" stroke="var(--icon-stroke)" strokeWidth="2" />
    <text x="310" y="43" fill="var(--icon-color)" fontSize="13" fontStyle="italic">l₁</text>
    <text x="310" y="143" fill="var(--icon-color)" fontSize="13" fontStyle="italic">l₂</text>
    <text x="80" y="188" fill="var(--icon-color)" fontSize="12" fontStyle="italic">t</text>
    {labels.map((label, index) => (
      <text key={`${label.text}-${index}`} x={label.x} y={label.y} fill="#9a3412" fontSize="11" fontWeight="bold">{label.text}</text>
    ))}
  </svg>
);

const SegitigaSudutSVG = ({
  left,
  right,
  apex,
  leftExterior,
  rightExterior,
  leftExteriorVertex,
  leftVertex = "A",
  rightVertex = "B",
  topVertex = "C",
}: {
  left: string;
  right: string;
  apex: string;
  leftExterior?: string;
  rightExterior?: string;
  leftExteriorVertex?: string;
  leftVertex?: string;
  rightVertex?: string;
  topVertex?: string;
}) => (
  <svg viewBox="0 0 360 210" className="w-full max-w-md mx-auto" role="img" aria-label="Segitiga dengan label besar sudut">
    {(leftExterior || rightExterior) && <line x1="20" y1="170" x2="340" y2="170" stroke="var(--icon-stroke)" strokeWidth="2" />}
    <path d="M 60 170 L 180 30 L 300 170 Z" fill="none" stroke="var(--icon-stroke)" strokeWidth="2" />
    <circle cx="60" cy="170" r="3" fill="#b45309" />
    <circle cx="300" cy="170" r="3" fill="#b45309" />
    <circle cx="180" cy="30" r="3" fill="#b45309" />
    <path d="M 82 170 A 22 22 0 0 0 73 153" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <path d="M 168 44 A 20 20 0 0 0 192 44" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <path d="M 278 170 A 22 22 0 0 1 287 153" fill="none" stroke="#b45309" strokeWidth="1.5" />
    {leftExterior && <path d="M 40 170 A 20 20 0 0 1 73 154.8" fill="none" stroke="#b45309" strokeWidth="1.5" />}
    {rightExterior && <path d="M 320 170 A 20 20 0 0 0 310 153" fill="none" stroke="#b45309" strokeWidth="1.5" />}
    <text x="44" y="192" fill="var(--icon-color)" fontSize="13" fontStyle="italic">{leftVertex}</text>
    {leftExteriorVertex && <text x="22" y="192" fill="var(--icon-color)" fontSize="13" fontStyle="italic">{leftExteriorVertex}</text>}
    <text x="302" y="192" fill="var(--icon-color)" fontSize="13" fontStyle="italic">{rightVertex}</text>
    <text x="176" y="23" fill="var(--icon-color)" fontSize="13" fontStyle="italic">{topVertex}</text>
    <text x="80" y="160" fill="#9a3412" fontSize="11" fontWeight="bold">{left}</text>
    <text x="264" y="160" fill="#9a3412" fontSize="11" fontWeight="bold">{right}</text>
    <text x="171" y="58" fill="#9a3412" fontSize="11" fontWeight="bold">{apex}</text>
    {leftExterior && <text x="48" y="146" fill="#9a3412" fontSize="11" fontWeight="bold">{leftExterior}</text>}
    {rightExterior && <text x="307" y="149" fill="#9a3412" fontSize="11" fontWeight="bold">{rightExterior}</text>}
  </svg>
);

const SudutBerpelurusSVG = ({ first, second }: { first: string; second: string }) => (
  <svg viewBox="0 0 360 160" className="w-full max-w-sm mx-auto" role="img" aria-label="Dua sudut berpelurus pada garis lurus">
    <line x1="25" y1="115" x2="335" y2="115" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="180" y1="115" x2="260" y2="30" stroke="var(--icon-stroke)" strokeWidth="2" />
    <circle cx="180" cy="115" r="3" fill="#b45309" />
    <path d="M 145 115 A 35 35 0 0 1 204 90" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <path d="M 204 90 A 35 35 0 0 1 215 115" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <text x="105" y="96" fill="#b45309" fontSize="12" fontWeight="bold">{first}</text>
    <text x="218" y="97" fill="#b45309" fontSize="12" fontWeight="bold">{second}</text>
    <text x="168" y="138" fill="var(--icon-color)" fontSize="12">O</text>
  </svg>
);

const DuaGarisPotongSVG = ({ p, q, r, s }: { p: string; q: string; r: string; s: string }) => (
  <svg viewBox="0 0 300 180" className="w-full max-w-sm mx-auto" role="img" aria-label="Dua garis berpotongan dengan empat sudut">
    <line x1="45" y1="155" x2="255" y2="25" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="45" y1="25" x2="255" y2="155" stroke="var(--icon-stroke)" strokeWidth="2" />
    <circle cx="150" cy="90" r="3" fill="#b45309" />
    <text x="128" y="61" fill="#9a3412" fontSize="11" fontWeight="bold">{p}</text>
    <text x="205" y="94" fill="#9a3412" fontSize="11" fontWeight="bold">{q}</text>
    <text x="128" y="124" fill="#9a3412" fontSize="11" fontWeight="bold">{r}</text>
    <text x="48" y="94" fill="#9a3412" fontSize="11" fontWeight="bold">{s}</text>
  </svg>
);

const SudutSikuBagiSVG = ({ first, second }: { first: string; second: string }) => (
  <svg viewBox="0 0 300 180" className="w-full max-w-sm mx-auto" role="img" aria-label="Sudut siku-siku dibagi menjadi dua sudut">
    <line x1="70" y1="145" x2="230" y2="145" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="70" y1="145" x2="70" y2="25" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="70" y1="145" x2="155" y2="60" stroke="var(--icon-stroke)" strokeWidth="2" />
    <path d="M 70 125 L 90 125 L 90 145" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <text x="61" y="20" fill="var(--icon-color)" fontSize="13" fontStyle="italic">A</text>
    <text x="234" y="150" fill="var(--icon-color)" fontSize="13" fontStyle="italic">C</text>
    <text x="151" y="55" fill="var(--icon-color)" fontSize="13" fontStyle="italic">B</text>
    <text x="83" y="65" fill="#b45309" fontSize="12" fontWeight="bold">{first}</text>
    <text x="105" y="132" fill="#b45309" fontSize="12" fontWeight="bold">{second}</text>
    <text x="57" y="162" fill="var(--icon-color)" fontSize="12">O</text>
  </svg>
);

const JamSVG = ({ hour, minute, time }: { hour: number; minute: number; time: string }) => {
  const minuteAngle = (minute * 6 * Math.PI) / 180;
  const hourAngle = ((hour % 12) * 30 + minute * 0.5) * Math.PI / 180;
  const handPoint = (angle: number, length: number) => ({
    x: 100 + Math.sin(angle) * length,
    y: 90 - Math.cos(angle) * length,
  });
  const m = handPoint(minuteAngle, 56);
  const h = handPoint(hourAngle, 38);
  return (
    <svg viewBox="0 0 200 140" className="w-full max-w-xs mx-auto" role="img" aria-label={`Jam menunjukkan pukul ${time}`}>
      <circle cx="100" cy="90" r="65" fill="none" stroke="var(--icon-stroke)" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => {
        const angle = (n * 30 * Math.PI) / 180;
        return <text key={n} x={100 + Math.sin(angle) * 51} y={90 - Math.cos(angle) * 51} textAnchor="middle" dominantBaseline="middle" fill="var(--icon-color)" fontSize="9">{n === 0 ? 12 : n}</text>;
      })}
      <line x1="100" y1="90" x2={m.x} y2={m.y} stroke="#b45309" strokeWidth="2" />
      <line x1="100" y1="90" x2={h.x} y2={h.y} stroke="#7c3aed" strokeWidth="4" />
      <circle cx="100" cy="90" r="3" fill="#b45309" />
      <text x="100" y="135" textAnchor="middle" fill="var(--icon-color)" fontSize="13" fontWeight="bold">{time}</text>
    </svg>
  );
};

const ZigZagParalelSVG = ({ first, second, result }: { first: string; second: string; result: string }) => (
  <svg viewBox="0 0 360 190" className="w-full max-w-md mx-auto" role="img" aria-label="Garis zig-zag memotong dua garis sejajar">
    <line x1="25" y1="35" x2="335" y2="35" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="25" y1="155" x2="335" y2="155" stroke="var(--icon-stroke)" strokeWidth="2" />
    <path d="M 70 155 L 180 35 L 290 155" fill="none" stroke="var(--icon-stroke)" strokeWidth="2" />
    <text x="82" y="140" fill="#b45309" fontSize="12" fontWeight="bold">{first}</text>
    <text x="250" y="140" fill="#b45309" fontSize="12" fontWeight="bold">{second}</text>
    <text x="155" y="72" fill="#9a3412" fontSize="11" fontWeight="bold">{result}</text>
  </svg>
);

const SegitigaPadaGarisSejajarSVG = ({ left, right, apex, apexExternal = false }: { left: string; right: string; apex: string; apexExternal?: boolean }) => (
  <svg viewBox="0 0 360 210" className="w-full max-w-md mx-auto" role="img" aria-label="Segitiga yang dibentuk oleh dua garis sejajar">
    <line x1="25" y1="45" x2="335" y2="45" stroke="var(--icon-stroke)" strokeWidth="2" />
    <line x1="25" y1="170" x2="335" y2="170" stroke="var(--icon-stroke)" strokeWidth="2" />
    <path d="M 82 170 L 180 45 L 290 170" fill="none" stroke="var(--icon-stroke)" strokeWidth="2" />
    <path d="M 101 170 A 20 20 0 0 0 96 152" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <path d="M 271 170 A 20 20 0 0 1 276 152" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <path d="M 165 64 A 20 20 0 0 0 195 64" fill="none" stroke="#b45309" strokeWidth="1.5" />
    <text x="103" y="151" fill="#9a3412" fontSize="11" fontWeight="bold">{left}</text>
    <text x="230" y="151" fill="#9a3412" fontSize="11" fontWeight="bold">{right}</text>
    <text x="158" y={apexExternal ? "34" : "78"} fill="#9a3412" fontSize="11" fontWeight="bold">{apex}</text>
    <text x="313" y="40" fill="var(--icon-color)" fontSize="12" fontStyle="italic">l₁</text>
    <text x="313" y="165" fill="var(--icon-color)" fontSize="12" fontStyle="italic">l₂</text>
  </svg>
);

const contohSoal: LatihanSoal[] = [
  {
    no: 1,
    type: "pgk",
    soal: "Pada segitiga $KLM$, titik $N$, $K$, dan $L$ terletak pada satu garis lurus. Sudut dalam di $K$, $L$, dan $M$ berturut-turut adalah $(4x+12)°$, $3x°$, dan $42°$. Pernyataan yang benar adalah ...",
    gambar: <SegitigaSudutSVG left="4x+12°" right="3x°" apex="42°" leftExterior="96°" leftVertex="K" rightVertex="L" topVertex="M" />,
    pernyataan: [
      "Nilai $x=18$.",
      "Besar $\\angle KLM=54°$.",
      "Besar $\\angle MKL=86°$.",
      "Besar sudut luar $\\angle NKM=96°$.",
    ],
    jawabanPGK: [0, 1, 3],
    jawaban: "Pernyataan (1), (2), dan (4) benar.",
    pembahasan: "Jumlah sudut segitiga adalah $180°$.\n$(4x+12)+3x+42=180$, sehingga $7x=126$ dan $x=18$.\nMaka $\\angle KLM=3(18)=54°$ dan $\\angle MKL=4(18)+12=84°$, bukan $86°$. Karena sudut luar di K berpelurus dengan $84°$, diperoleh $\\angle NKM=96°$.",
  },
  {
    no: 2,
    type: "pgk",
    soal: "Dua garis sejajar dipotong sebuah garis transversal. Pada kedua titik potong, sudut 1, 2, 3, dan 4 menempati posisi atas-kanan, bawah-kanan, bawah-kiri, dan atas-kiri secara berurutan. Diketahui sudut A1 pada titik potong pertama adalah $68°$. Pernyataan yang benar adalah ...",
    gambar: <GarisSejajarSVG labels={[
      { x: 228, y: 40, text: "A1 68°" }, { x: 232, y: 76, text: "A2 112°" },
      { x: 184, y: 70, text: "A3" }, { x: 187, y: 40, text: "A4" },
      { x: 145, y: 140, text: "B1 68°" }, { x: 149, y: 177, text: "B2" },
      { x: 96, y: 164, text: "B3" }, { x: 92, y: 139, text: "B4 112°" },
    ]} />,
    pernyataan: [
      "Sudut A3 bertolak belakang dengan A1 dan besarnya $68°$.",
      "Sudut A2 berpelurus dengan A1 dan besarnya $112°$.",
      "Sudut B1 sehadap dengan A1 dan besarnya $68°$.",
      "Sudut B4 sehadap dengan A1 dan besarnya $68°$.",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "Sudut bertolak belakang dan sudut sehadap besarnya sama. Sudut berpelurus berjumlah $180°$.\nA3=$68°$, A2=$180°-68°=112°$, dan B1=$68°$. B4 menempati posisi sehadap dengan A4, bukan A1; nilainya $112°$.",
  },
  {
    no: 3,
    type: "pgkbs",
    soal: "Dua garis sejajar dipotong transversal. Pada setiap titik potong, sudut 1, 2, 3, dan 4 menempati posisi atas-kanan, bawah-kanan, bawah-kiri, dan atas-kiri. Jika sudut A1=$116°$, tentukan Benar atau Salah.",
    gambar: <GarisSejajarSVG labels={[
      { x: 245, y: 43, text: "A1 = 116°" }, { x: 221, y: 70, text: "A2" },
      { x: 183, y: 70, text: "A3" }, { x: 203, y: 40, text: "A4" },
      { x: 156, y: 140, text: "B1" }, { x: 138, y: 165, text: "B2" },
      { x: 95, y: 165, text: "B3" }, { x: 119, y: 140, text: "B4" },
    ]} />,
    pernyataan: [
      "Sudut B1=$116°$.",
      "Sudut A2=$64°$.",
      "Sudut B4=$116°$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "B1 sehadap dengan A1, jadi B1=$116°$. A2 berpelurus dengan A1, jadi A2=$180°-116°=64°$. B4 sehadap dengan A4 yang berpelurus dengan A1, sehingga B4=$64°$, bukan $116°$.",
  },
  {
    no: 4,
    type: "pgkbs",
    soal: "Dua garis sejajar dipotong transversal. Sepasang sudut dalam sepihak berturut-turut besarnya $(2x+10)°$ dan $(3x+15)°$. Tentukan Benar atau Salah.",
    gambar: <GarisSejajarSVG labels={[
      { x: 228, y: 68, text: "2x+10°" }, { x: 156, y: 140, text: "3x+15°" },
    ]} />,
    pernyataan: [
      "Nilai $x=31$.",
      "Sudut pertama besarnya $72°$.",
      "Sudut kedua besarnya $102°$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Sudut dalam sepihak berjumlah $180°$.\n$(2x+10)+(3x+15)=180$, maka $5x=155$ dan $x=31$.\nSudut pertama $2(31)+10=72°$; sudut kedua $3(31)+15=108°$, bukan $102°$.",
  },
  {
    no: 5,
    type: "pg",
    soal: "Dua sudut berpelurus masing-masing berukuran $(2x+20)°$ dan $(3x+10)°$. Besar sudut pelurus dari sudut $(2x+20)°$ adalah ...",
    gambar: <SudutBerpelurusSVG first="2x+20°" second="3x+10°" />,
    options: ["A. $70°$", "B. $80°$", "C. $100°$", "D. $110°$"],
    jawaban: "C",
    pembahasan: "Karena berpelurus, $(2x+20)+(3x+10)=180$, sehingga $5x=150$ dan $x=30$.\nSudut yang ditanyakan adalah sudut lainnya: $3(30)+10=100°$.",
  },
  {
    no: 6,
    type: "pg",
    soal: "Pada segitiga $PQR$, besar sudut $QPR=(2x+10)°$, sudut $PQR=(x+20)°$, dan sudut $PRQ=60°$. Besar $\\angle QPR$ adalah ...",
    gambar: <SegitigaSudutSVG left="2x+10°" right="60°" apex="x+20°" leftVertex="P" rightVertex="R" topVertex="Q" />,
    options: ["A. $50°$", "B. $60°$", "C. $70°$", "D. $80°$"],
    jawaban: "C",
    pembahasan: "Jumlah sudut segitiga $180°$.\n$(2x+10)+(x+20)+60=180$, sehingga $3x=90$ dan $x=30$.\nMaka $\\angle QPR=2(30)+10=70°$.",
  },
  {
    no: 7,
    type: "pgkbs",
    soal: "Pada segitiga $ABC$, diketahui $\\angle BAC=48°$ dan $\\angle ACB=57°$. Sudut $CBD$ adalah sudut luar di titik B. Tentukan Benar atau Salah.",
    gambar: <SegitigaSudutSVG left="75°" right="57°" apex="48°" leftExterior="105°" leftVertex="B" rightVertex="C" topVertex="A" />,
    pernyataan: [
      "Besar $\\angle ACB=57°$.",
      "Besar $\\angle ABC=75°$.",
      "Besar $\\angle CBD=115°$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Jumlah sudut segitiga memberi $\\angle ABC=180°-48°-57°=75°$. Sudut luar $CBD$ berpelurus dengan sudut ABC, sehingga $CBD=180°-75°=105°$, bukan $115°$.",
  },
  {
    no: 8,
    type: "pgk",
    soal: "Pada segitiga $ABC$, titik $D$ terletak pada perpanjangan $BC$ melewati $B$. Sudut luar $ABD=4x°$, sedangkan sudut dalam yang tidak berdekatan dengannya adalah $42°$ dan $(3x-6)°$. Pernyataan yang benar adalah ...",
    gambar: <SegitigaSudutSVG left="" right="3x-6°" apex="42°" leftExterior="4x°" leftExteriorVertex="D" leftVertex="B" rightVertex="C" topVertex="A" />,
    pernyataan: [
      "Nilai $x=36$.",
      "Besar sudut luar $ABD=144°$.",
      "Besar sudut $ABC=40°$.",
      "Besar sudut $ACB=102°$.",
    ],
    jawabanPGK: [0, 1, 3],
    jawaban: "Pernyataan (1), (2), dan (4) benar.",
    pembahasan: "Sudut luar segitiga sama dengan jumlah dua sudut dalam yang tidak berdekatan.\n$4x=42+(3x-6)$, sehingga $x=36$. Jadi $ABD=4(36)=144°$ dan $ACB=3(36)-6=102°$. Sudut dalam ABC berpelurus dengan ABD, yaitu $36°$, bukan $40°$.",
  },
  {
    no: 9,
    type: "pg",
    soal: "Besar sudut terkecil antara jarum jam dan jarum menit pada pukul 22.20 adalah ...",
    gambar: <JamSVG hour={10} minute={20} time="22.20" />,
    options: ["A. $150°$", "B. $160°$", "C. $170°$", "D. $180°$"],
    jawaban: "C",
    pembahasan: "Pukul 22.20 sama dengan 10.20.\nPosisi jarum jam $=10(30°)+20(0{,}5°)=310°$. Posisi jarum menit $=20(6°)=120°$.\nSelisihnya $190°$, sehingga sudut terkecil $=360°-190°=170°$.",
  },
  {
    no: 10,
    type: "pg",
    soal: "Besar sudut terkecil antara jarum jam dan jarum menit pada pukul 08.10 adalah ...",
    options: ["A. $165°$", "B. $170°$", "C. $175°$", "D. $180°$"],
    jawaban: "C",
    pembahasan: "Posisi jarum jam $=8(30°)+10(0{,}5°)=245°$. Posisi jarum menit $=10(6°)=60°$.\nSelisihnya $185°$, maka sudut terkecil $=360°-185°=175°$.",
  },
  {
    no: 11,
    type: "pg",
    soal: "Sudut $A=(2x+5)°$ dan $B=(3x+10)°$ saling berpelurus. Besar penyiku sudut A adalah ...",
    gambar: <SudutBerpelurusSVG first="2x+5°" second="3x+10°" />,
    options: ["A. $19°$", "B. $33°$", "C. $71°$", "D. $109°$"],
    jawaban: "A",
    pembahasan: "$(2x+5)+(3x+10)=180$, maka $5x=165$ dan $x=33$.\nSudut A $=2(33)+5=71°$. Penyikunya $=90°-71°=19°$.",
  },
  {
    no: 12,
    type: "pgkbs",
    soal: "Pada konfigurasi garis sejajar, sudut $x$ sehadap dengan sudut $108°$ dan sudut $y$ sehadap dengan sudut $64°$. Tentukan Benar atau Salah.",
    gambar: <GarisSejajarSVG labels={[
      { x: 228, y: 40, text: "x = 108°" }, { x: 42, y: 140, text: "y = 64°" },
    ]} />,
    pernyataan: [
      "Nilai $x=108°$.",
      "Nilai $y=64°$.",
      "Selisih nilai $x$ dan $y$ adalah $40°$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Sudut sehadap pada dua garis sejajar sama besar, sehingga $x=108°$ dan $y=64°$. Selisihnya $108°-64°=44°$, bukan $40°$.",
  },
  {
    no: 13,
    type: "pg",
    soal: "Dua garis sejajar dipotong transversal. Sepasang sudut dalam berseberangan masing-masing berukuran $(4x+10)°$ dan $114°$. Nilai $x$ adalah ...",
    gambar: <GarisSejajarSVG labels={[
      { x: 228, y: 76, text: "4x+10°" }, { x: 63, y: 140, text: "114°" },
    ]} />,
    options: ["A. $18$", "B. $24$", "C. $26$", "D. $32$"],
    jawaban: "C",
    pembahasan: "Sudut dalam berseberangan besarnya sama.\n$4x+10=114$, sehingga $4x=104$ dan $x=26$.",
  },
  {
    no: 14,
    type: "pgk",
    soal: "Dua garis berpotongan membentuk sudut $q=58°$. Sudut $p$ berpelurus dengan $q$, sedangkan $r$ bertolak belakang dengan $p$ dan $s$ bertolak belakang dengan $q$. Pernyataan yang benar adalah ...",
    gambar: <DuaGarisPotongSVG p="p = 122°" q="q = 58°" r="r = 122°" s="s = 58°" />,
    pernyataan: [
      "$p=122°$.",
      "$r=122°$.",
      "$s=58°$.",
      "$q=122°$.",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "$p=180°-58°=122°$. Sudut bertolak belakang sama besar, sehingga $r=p=122°$ dan $s=q=58°$. Pernyataan terakhir salah karena $q=58°$.",
  },
  {
    no: 15,
    type: "pg",
    soal: "Sudut siku-siku $AOC$ dibagi oleh sinar $OB$ menjadi $\\angle AOB=(2x+10)°$ dan $\\angle BOC=(x+20)°$. Besar $\\angle AOB$ adalah ...",
    gambar: <SudutSikuBagiSVG first="2x+10°" second="x+20°" />,
    options: ["A. $40°$", "B. $50°$", "C. $60°$", "D. $130°$"],
    jawaban: "B",
    pembahasan: "Kedua sudut membentuk sudut siku-siku, jadi $(2x+10)+(x+20)=90$. Maka $3x=60$ dan $x=20$. Jadi $\\angle AOB=2(20)+10=50°$.",
  },
  {
    no: 16,
    type: "pgkbs",
    soal: "Dalam segitiga $LPR$, sudut di P adalah $37°$ dan sudut di R adalah $48°$. Sudut $x$ adalah sudut luar di L, sedangkan $y$ adalah sudut luar di R. Tentukan Benar atau Salah.",
    gambar: <SegitigaSudutSVG left="95°" right="48°" apex="37°" leftExterior="x=85°" rightExterior="y=132°" leftVertex="L" rightVertex="R" topVertex="P" />,
    pernyataan: [
      "$x=85°$.",
      "$y=132°$.",
      "Jumlah $x$ dan $y$ adalah $210°$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Sudut dalam di L adalah $180°-37°-48°=95°$, sehingga sudut luarnya $x=180°-95°=85°$. Sudut luar di R adalah $y=180°-48°=132°$. Jumlahnya $217°$, bukan $210°$.",
  },
  {
    no: 17,
    type: "pg",
    soal: "Dua garis sejajar dipotong transversal. Sepasang sudut sehadap berukuran $(5x-8)°$ dan $(4x+16)°$. Nilai $x$ adalah ...",
    gambar: <GarisSejajarSVG labels={[
      { x: 228, y: 40, text: "5x-8°" }, { x: 145, y: 140, text: "4x+16°" },
    ]} />,
    options: ["A. $20$", "B. $24$", "C. $36$", "D. $48$"],
    jawaban: "B",
    pembahasan: "Sudut sehadap sama besar, maka $5x-8=4x+16$. Diperoleh $x=24$.",
  },
  {
    no: 18,
    type: "pg",
    soal: "Pada segitiga $PQR$, $\\angle QPR=46°$ dan $\\angle PRQ=69°$. Besar penyiku $\\angle PQR$ adalah ...",
    gambar: <SegitigaSudutSVG left="46°" right="69°" apex="65°" leftVertex="P" rightVertex="R" topVertex="Q" />,
    options: ["A. $15°$", "B. $25°$", "C. $35°$", "D. $65°$"],
    jawaban: "B",
    pembahasan: "$\\angle PQR=180°-46°-69°=65°$. Penyikunya $=90°-65°=25°$.",
  },
  {
    no: 19,
    type: "pg",
    soal: "Pada pola zig-zag antara dua garis sejajar, sudut 1 adalah $112°$ dan sudut 2 adalah $148°$. Besar sudut 3 adalah ...",
    gambar: <ZigZagParalelSVG first="1 = 112°" second="2 = 148°" result="3 = 80°" />,
    options: ["A. $60°$", "B. $70°$", "C. $80°$", "D. $90°$"],
    jawaban: "C",
    pembahasan: "Sudut pelurus sudut 2 adalah $180°-148°=32°$. Pada pola zig-zag, sudut 3 merupakan selisih sudut 1 dan sudut tersebut: $112°-32°=80°$.",
  },
  {
    no: 20,
    type: "pg",
    soal: "Dalam segitiga $ABC$, besar $\\angle ABC=53°$ dan $\\angle BCA=71°$. Besar $\\angle BAC$ adalah ...",
    gambar: <SegitigaSudutSVG left="53°" right="71°" apex="56°" leftVertex="B" rightVertex="C" topVertex="A" />,
    options: ["A. $46°$", "B. $56°$", "C. $66°$", "D. $76°$"],
    jawaban: "B",
    pembahasan: "Jumlah sudut segitiga $180°$, sehingga $\\angle BAC=180°-53°-71°=56°$.",
  },
  {
    no: 21,
    type: "pg",
    soal: "Dua pasang garis sejajar membentuk bangun bertingkat. Sudut $SPT=76°$ dan $PQT=53°$. Jika hubungan garis sejajar memindahkan sudut $SPT$ menjadi sudut $PTQ$, besar sudut luar $x$ adalah ...",
    gambar: <SegitigaPadaGarisSejajarSVG left="76°" right="53°" apex="x=129°" apexExternal />,
    options: ["A. $107°$", "B. $119°$", "C. $129°$", "D. $143°$"],
    jawaban: "C",
    pembahasan: "Karena pasangan garis sejajar, $\\angle PTQ=\\angle SPT=76°$. Sudut luar $x$ merupakan jumlah sudut dalam yang tidak berdekatan: $x=76°+53°=129°$.",
  },
  {
    no: 22,
    type: "pg",
    soal: "Dua sudut $x$ dan $y$ saling berpelurus. Jika perbandingan $x:y=4:11$, besar sudut $x$ adalah ...",
    gambar: <SudutBerpelurusSVG first="4 bagian (x)" second="11 bagian (y)" />,
    options: ["A. $36°$", "B. $48°$", "C. $60°$", "D. $132°$"],
    jawaban: "B",
    pembahasan: "$x+y=180°$ dan perbandingannya $4:11$, jadi $x=\\frac{4}{4+11}\\times180°=48°$.",
  },
  {
    no: 23,
    type: "pg",
    soal: "Sebuah sudut luar segitiga besarnya $137°$. Salah satu sudut dalam yang tidak berdekatan dengannya adalah $52°$. Besar sudut dalam yang lain adalah ...",
    gambar: <SegitigaSudutSVG left="43°" right="52°" apex="85°" leftExterior="137°" />,
    options: ["A. $75°$", "B. $85°$", "C. $95°$", "D. $105°$"],
    jawaban: "B",
    pembahasan: "Sudut luar segitiga sama dengan jumlah dua sudut dalam yang tidak berdekatan. Maka sudut dalam yang lain $=137°-52°=85°$.",
  },
  {
    no: 24,
    type: "pg",
    soal: "Tiga garis sejajar dipotong sebuah transversal. Sudut sehadap dengan sudut $72°$ berpindah ke titik potong lain, dan sudut $a$ berpelurus dengannya. Besar $a$ adalah ...",
    gambar: <GarisSejajarSVG thirdLine labels={[
      { x: 228, y: 40, text: "72°" }, { x: 145, y: 110, text: "72°" },
      { x: 38, y: 177, text: "a = 108°" },
    ]} />,
    options: ["A. $72°$", "B. $98°$", "C. $108°$", "D. $118°$"],
    jawaban: "C",
    pembahasan: "Sudut sehadap tetap $72°$. Karena $a$ berpelurus dengan sudut tersebut, $a=180°-72°=108°$.",
  },
  {
    no: 25,
    type: "pg",
    soal: "Dua garis sejajar dipotong dua transversal yang membentuk segitiga. Sudut-sudut dalam yang berhadapan dengan sudut luar $x$ masing-masing adalah $42°$ dan $61°$. Besar $x$ adalah ...",
    gambar: <SegitigaPadaGarisSejajarSVG left="42°" right="61°" apex="x=103°" apexExternal />,
    options: ["A. $93°$", "B. $103°$", "C. $113°$", "D. $123°$"],
    jawaban: "B",
    pembahasan: "Sudut luar segitiga sama dengan jumlah dua sudut dalam yang tidak berdekatan. Jadi $x=42°+61°=103°$.",
  },
  {
    no: 26,
    type: "pg",
    soal: "Pada gambar, garis $l$ dan $m$ sejajar. Sudut $A=100°$ dan sudut $B=130°$. Besar sudut $C$ adalah ...",
    gambar: <Soal22SVG upperRightLabel="D" firstAngleLabel="A" apexUpperLabel="B" apexLowerLabel="F" lowerIntersectionLabel="E" triangleLabel="C" />,
    options: ["A. $30°$", "B. $40°$", "C. $50°$", "D. $60°$"],
    jawaban: "C",
    pembahasan: "Sudut pelurus sudut $B$ adalah $180°-130°=50°$. Pada konfigurasi garis sejajar, sudut $C=100°-50°=50°$.",
  },
  {
    no: 27,
    type: "pg",
    soal: "Dua garis horizontal pada gambar sejajar. Sudut pada bagian atas adalah $35°$ dan sudut pada bagian bawah adalah $55°$. Besar sudut $b$ di titik belok adalah ...",
    gambar: <Soal27SVG topAngle="35°" middleLabel="b" bottomAngle="55°" />,
    options: ["A. $80°$", "B. $90°$", "C. $100°$", "D. $110°$"],
    jawaban: "B",
    pembahasan: "Dengan menggunakan hubungan sudut pada garis-garis sejajar, sudut di titik belok merupakan jumlah kedua sudut tersebut. Jadi $b=35°+55°=90°$.",
  },
  {
    no: 28,
    type: "pg",
    soal: "Pada gambar, sudut yang diketahui adalah $40°$ dan $115°$. Jika garis-garis horizontal sejajar, besar sudut $y$ adalah ...",
    gambar: <Soal28SVG topAngle="40°" resultLabel="y" bottomAngle="115°" />,
    options: ["A. $145°$", "B. $150°$", "C. $155°$", "D. $165°$"],
    jawaban: "C",
    pembahasan: "Hubungan sudut pada gambar memberikan $y=40°+115°=155°$.",
  },
].filter((soal) => ![2, 5, 6, 7, 8, 9, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25].includes(soal.no))
  .map((soal, index) => ({ ...soal, no: index + 1 }));

const GarisSudutPage = () => (
  <TKAPemantapanLayout
    title="GARIS DAN SUDUT"
    materiSections={materiSections}
    contohSoal={contohSoal}
    latihanDasar={latihanDasar}
  />
);

export default GarisSudutPage;
