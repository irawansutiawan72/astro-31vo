import TKAPemantapanLayout from "@/components/tka/TKAPemantapanLayout";
import type { MateriSection, LatihanSoal } from "@/components/tka/TKAPemantapanLayout";
import { koordinatKartesiusDasarPembahasan } from "@/data/pembahasan/koordinatKartesiusDasar";
import KoordinatCartesiusOlimpiadeMateri from "@/components/tka/KoordinatCartesiusOlimpiadeMateri";
const petaPekaranganAyunda = "https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795947761/image_1792161242034_sfu9ly.png";
import type { ReactNode } from "react";

const materiSections: MateriSection[] = [
  { heading: "A. Sistem Koordinat Kartesius", renderContent: () => <KoordinatCartesiusOlimpiadeMateri sectionIndex={0} /> },
  { heading: "B. Unsur-unsur pada Diagram Kartesius", renderContent: () => <KoordinatCartesiusOlimpiadeMateri sectionIndex={1} /> },
  { heading: "C. Jarak Antara 2 Titik Koordinat", renderContent: () => <KoordinatCartesiusOlimpiadeMateri sectionIndex={2} /> },
  { heading: "D. Posisi Relatif Terhadap Sembarang Titik Acuan", renderContent: () => <KoordinatCartesiusOlimpiadeMateri sectionIndex={3} /> },
  { heading: "E. Jarak Titik ke Garis", renderContent: () => <KoordinatCartesiusOlimpiadeMateri sectionIndex={4} /> },
  { heading: "F. Rumus Titik Tengah Segmen", renderContent: () => <KoordinatCartesiusOlimpiadeMateri sectionIndex={5} /> },
];

const SoalSatuKoordinatSvg = () => {
  const originX = 275;
  const originY = 218;
  const unit = 36;
  const ticks = Array.from({ length: 11 }, (_, index) => index - 5);
  const points = [
    { name: "A", x: 1, y: 3, dx: 9, dy: -10 },
    { name: "B", x: -3, y: 2, dx: -18, dy: -10 },
    { name: "C", x: 3, y: 1, dx: 9, dy: -8 },
    { name: "D", x: -2, y: -2, dx: 9, dy: 18 },
  ];
  const toX = (x: number) => originX + x * unit;
  const toY = (y: number) => originY - y * unit;

  return (
    <div className="mx-auto my-3 w-full max-w-xl rounded-xl bg-white p-2">
      <svg
        viewBox="0 0 560 440"
        className="block h-auto w-full"
        role="img"
        aria-label="Bidang koordinat Kartesius dengan titik A di (1, 3), B di (-3, 2), C di (3, 1), dan D di (-2, -2)"
      >
        <defs>
          <marker id="koordinat-soal-1-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill="#334155" />
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="440" rx="10" fill="#ffffff" />
        {ticks.map((tick) => (
          <g key={`grid-${tick}`}>
            <line x1={toX(tick)} y1={38} x2={toX(tick)} y2={398} stroke="#94a3b8" strokeWidth="1" />
            <line x1={95} y1={toY(tick)} x2={455} y2={toY(tick)} stroke="#94a3b8" strokeWidth="1" />
          </g>
        ))}
        <line x1="79" y1={originY} x2="478" y2={originY} stroke="#334155" strokeWidth="2" markerEnd="url(#koordinat-soal-1-arrow)" />
        <line x1={originX} y1="414" x2={originX} y2="12" stroke="#334155" strokeWidth="2" markerEnd="url(#koordinat-soal-1-arrow)" />
        {ticks.map((tick) => (
          <g key={`x-tick-${tick}`}>
            <line x1={toX(tick)} y1={originY - 4} x2={toX(tick)} y2={originY + 4} stroke="#334155" strokeWidth="1.5" />
            <text x={toX(tick)} y={originY + 22} textAnchor="middle" fontSize="11" fill="#334155">{tick}</text>
          </g>
        ))}
        {ticks.map((tick) => (
          <g key={`y-tick-${tick}`}>
            <line x1={originX - 4} y1={toY(tick)} x2={originX + 4} y2={toY(tick)} stroke="#334155" strokeWidth="1.5" />
            {tick !== 0 && <text x={originX - 11} y={toY(tick) + 4} textAnchor="end" fontSize="11" fill="#334155">{tick}</text>}
          </g>
        ))}
        <text x="490" y={originY + 5} fontSize="14" fontWeight="700" fill="#0f172a">x</text>
        <text x={originX + 7} y="18" fontSize="14" fontWeight="700" fill="#0f172a">y</text>
        {points.map((point) => (
          <g key={point.name}>
            <circle cx={toX(point.x)} cy={toY(point.y)} r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
            <text
              x={toX(point.x) + point.dx}
              y={toY(point.y) + point.dy}
              fontSize="14"
              fontWeight="700"
              fill="#0f172a"
              paintOrder="stroke"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              {point.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

const SoalEmpatKoordinatSvg = ({ sideLabel = "a" }: { sideLabel?: string }) => (
  <div className="mx-auto my-3 w-full max-w-xl rounded-xl bg-white p-2">
    <svg
      viewBox="0 0 560 420"
      className="block h-auto w-full"
      role="img"
      aria-label="Persegi EFGH pada bidang koordinat. Titik E berada di titik asal dan sisi persegi sejajar dengan sumbu koordinat."
    >
      <defs>
        <marker id="koordinat-soal-4-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#334155" />
        </marker>
      </defs>
      <rect x="0" y="0" width="560" height="420" rx="10" fill="#ffffff" />
      <rect x="150" y="140" width="180" height="180" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
      <line x1="92" y1="320" x2="454" y2="320" stroke="#334155" strokeWidth="2" markerEnd="url(#koordinat-soal-4-arrow)" />
      <line x1="150" y1="378" x2="150" y2="42" stroke="#334155" strokeWidth="2" markerEnd="url(#koordinat-soal-4-arrow)" />
      <line x1="326" y1="320" x2="334" y2="320" stroke="#334155" strokeWidth="2" />
      <line x1="150" y1="136" x2="150" y2="144" stroke="#334155" strokeWidth="2" />
      <text x="140" y="344" textAnchor="end" fontSize="13" fill="#334155">0</text>
      <text x="330" y="344" textAnchor="middle" fontSize="13" fill="#334155">{sideLabel}</text>
      <text x="135" y="145" textAnchor="end" fontSize="13" fill="#334155">{sideLabel}</text>
      <text x="466" y="325" fontSize="14" fontWeight="700" fill="#0f172a">x</text>
      <text x="157" y="44" fontSize="14" fontWeight="700" fill="#0f172a">y</text>
      <g fill="#2563eb" stroke="#ffffff" strokeWidth="2">
        <circle cx="150" cy="320" r="5" />
        <circle cx="330" cy="320" r="5" />
        <circle cx="330" cy="140" r="5" />
        <circle cx="150" cy="140" r="5" />
      </g>
      <g fontSize="14" fontWeight="700" fill="#0f172a" paintOrder="stroke" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round">
        <text x="132" y="306">E</text>
        <text x="338" y="307">F</text>
        <text x="338" y="136">G</text>
        <text x="160" y="136">H</text>
      </g>
    </svg>
  </div>
);

type KoordinatTitik = { label: string; x: number; y: number };
type KoordinatSegmen = {
  from: [number, number];
  to: [number, number];
  dashed?: boolean;
  color?: string;
};

const KoordinatGridPembahasan = ({
  ariaLabel,
  points,
  polygon,
  segments = [],
  verticalLineX,
}: {
  ariaLabel: string;
  points: KoordinatTitik[];
  polygon?: string[];
  segments?: KoordinatSegmen[];
  verticalLineX?: number;
}) => {
  const plottedCoordinates = [
    ...points.map(({ x, y }) => [x, y] as [number, number]),
    ...segments.flatMap(({ from, to }) => [from, to]),
    ...(verticalLineX === undefined ? [] : [[verticalLineX, 0] as [number, number]]),
  ];
  const minX = Math.floor(Math.min(0, ...plottedCoordinates.map(([x]) => x))) - 1;
  const maxX = Math.ceil(Math.max(0, ...plottedCoordinates.map(([x]) => x))) + 1;
  const minY = Math.floor(Math.min(0, ...plottedCoordinates.map(([, y]) => y))) - 1;
  const maxY = Math.ceil(Math.max(0, ...plottedCoordinates.map(([, y]) => y))) + 1;
  const plot = { left: 42, right: 458, top: 20, bottom: 322 };
  const unit = Math.min(
    (plot.right - plot.left) / (maxX - minX),
    (plot.bottom - plot.top) / (maxY - minY),
  );
  const offsetX = plot.left + ((plot.right - plot.left) - (maxX - minX) * unit) / 2;
  const offsetY = plot.top + ((plot.bottom - plot.top) - (maxY - minY) * unit) / 2;
  const toX = (x: number) => offsetX + (x - minX) * unit;
  const toY = (y: number) => offsetY + (maxY - y) * unit;
  const pointByLabel = new Map(points.map((point) => [point.label, point]));
  const ticksX = Array.from({ length: maxX - minX + 1 }, (_, index) => minX + index);
  const ticksY = Array.from({ length: maxY - minY + 1 }, (_, index) => minY + index);
  const polygonPoints = polygon
    ?.map((label) => pointByLabel.get(label))
    .filter((point): point is KoordinatTitik => Boolean(point))
    .map(({ x, y }) => `${toX(x)},${toY(y)}`)
    .join(" ");

  return (
    <div className="mx-auto w-full max-w-lg overflow-hidden rounded-lg bg-white p-2">
      <svg viewBox="0 0 480 360" className="block h-auto w-full" role="img" aria-label={ariaLabel}>
        <rect width="480" height="360" rx="8" fill="#fff" />
        {ticksX.map((tick) => (
          <g key={`x-${tick}`}>
            <line x1={toX(tick)} y1={plot.top} x2={toX(tick)} y2={plot.bottom} stroke="#94a3b8" />
            <text x={toX(tick)} y={Math.min(plot.bottom + 17, 350)} textAnchor="middle" fontSize="10" fill="#475569">{tick}</text>
          </g>
        ))}
        {ticksY.map((tick) => (
          <g key={`y-${tick}`}>
            <line x1={plot.left} y1={toY(tick)} x2={plot.right} y2={toY(tick)} stroke="#94a3b8" />
            {tick !== 0 && <text x={plot.left - 7} y={toY(tick) + 3} textAnchor="end" fontSize="10" fill="#475569">{tick}</text>}
          </g>
        ))}
        {minY <= 0 && maxY >= 0 && <line x1={plot.left} y1={toY(0)} x2={plot.right} y2={toY(0)} stroke="#334155" strokeWidth="1.7" />}
        {minX <= 0 && maxX >= 0 && <line x1={toX(0)} y1={plot.top} x2={toX(0)} y2={plot.bottom} stroke="#334155" strokeWidth="1.7" />}
        {verticalLineX !== undefined && (
          <line x1={toX(verticalLineX)} y1={plot.top} x2={toX(verticalLineX)} y2={plot.bottom} stroke="#e11d48" strokeWidth="2" strokeDasharray="6 4" />
        )}
        {polygonPoints && <polygon points={polygonPoints} fill="#60a5fa" fillOpacity="0.2" stroke="#2563eb" strokeWidth="2.5" />}
        {segments.map((segment, index) => (
          <line
            key={`segment-${index}`}
            x1={toX(segment.from[0])}
            y1={toY(segment.from[1])}
            x2={toX(segment.to[0])}
            y2={toY(segment.to[1])}
            stroke={segment.color ?? "#7c3aed"}
            strokeWidth="2"
            strokeDasharray={segment.dashed ? "5 4" : undefined}
          />
        ))}
        <text x={plot.right + 8} y={toY(0) + 4} fontSize="12" fontWeight="700" fill="#0f172a">x</text>
        <text x={toX(0) + 5} y={plot.top + 1} fontSize="12" fontWeight="700" fill="#0f172a">y</text>
        {points.map((point) => (
          <g key={point.label}>
            <circle cx={toX(point.x)} cy={toY(point.y)} r="4.5" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />
            <text
              x={toX(point.x) + 7}
              y={toY(point.y) - 7}
              fontSize="12"
              fontWeight="700"
              fill="#0f172a"
              paintOrder="stroke"
              stroke="#fff"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              {point.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

type ContohKoordinatTitik = { label: string; x: number; y: number };

const ContohKoordinatGridSvg = ({
  ariaLabel,
  points,
  polygon,
}: {
  ariaLabel: string;
  points: ContohKoordinatTitik[];
  polygon?: string[];
}) => {
  const minX = Math.floor(Math.min(0, ...points.map(({ x }) => x))) - 1;
  const maxX = Math.ceil(Math.max(0, ...points.map(({ x }) => x))) + 1;
  const minY = Math.floor(Math.min(0, ...points.map(({ y }) => y))) - 1;
  const maxY = Math.ceil(Math.max(0, ...points.map(({ y }) => y))) + 1;
  const plot = { left: 42, right: 458, top: 20, bottom: 322 };
  const unit = Math.min(
    (plot.right - plot.left) / (maxX - minX),
    (plot.bottom - plot.top) / (maxY - minY),
  );
  const offsetX = plot.left + ((plot.right - plot.left) - (maxX - minX) * unit) / 2;
  const offsetY = plot.top + ((plot.bottom - plot.top) - (maxY - minY) * unit) / 2;
  const toX = (x: number) => offsetX + (x - minX) * unit;
  const toY = (y: number) => offsetY + (maxY - y) * unit;
  const pointByLabel = new Map(points.map((point) => [point.label, point]));
  const ticksX = Array.from({ length: maxX - minX + 1 }, (_, index) => minX + index);
  const ticksY = Array.from({ length: maxY - minY + 1 }, (_, index) => minY + index);
  const polygonPoints = polygon
    ?.map((label) => pointByLabel.get(label))
    .filter((point): point is ContohKoordinatTitik => Boolean(point))
    .map(({ x, y }) => `${toX(x)},${toY(y)}`)
    .join(" ");

  return (
    <div className="mx-auto w-full max-w-lg overflow-hidden rounded-lg bg-white p-2">
      <svg viewBox="0 0 480 360" className="block h-auto w-full" role="img" aria-label={ariaLabel}>
        <rect width="480" height="360" rx="8" fill="#fff" />
        {ticksX.map((tick) => (
          <g key={`x-${tick}`}>
            <line x1={toX(tick)} y1={plot.top} x2={toX(tick)} y2={plot.bottom} stroke="#94a3b8" />
            <text x={toX(tick)} y={Math.min(plot.bottom + 17, 350)} textAnchor="middle" fontSize="10" fill="#475569">{tick}</text>
          </g>
        ))}
        {ticksY.map((tick) => (
          <g key={`y-${tick}`}>
            <line x1={plot.left} y1={toY(tick)} x2={plot.right} y2={toY(tick)} stroke="#94a3b8" />
            {tick !== 0 && <text x={plot.left - 7} y={toY(tick) + 3} textAnchor="end" fontSize="10" fill="#475569">{tick}</text>}
          </g>
        ))}
        {minY <= 0 && maxY >= 0 && <line x1={plot.left} y1={toY(0)} x2={plot.right} y2={toY(0)} stroke="#334155" strokeWidth="1.7" />}
        {minX <= 0 && maxX >= 0 && <line x1={toX(0)} y1={plot.top} x2={toX(0)} y2={plot.bottom} stroke="#334155" strokeWidth="1.7" />}
        {polygonPoints && <polygon points={polygonPoints} fill="#60a5fa" fillOpacity="0.2" stroke="#2563eb" strokeWidth="2.5" />}
        <text x={plot.right + 8} y={toY(0) + 4} fontSize="12" fontWeight="700" fill="#0f172a">x</text>
        <text x={toX(0) + 5} y={plot.top + 1} fontSize="12" fontWeight="700" fill="#0f172a">y</text>
        {points.map((point) => (
          <g key={point.label}>
            <circle cx={toX(point.x)} cy={toY(point.y)} r="4.5" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />
            <text
              x={toX(point.x) + 7}
              y={toY(point.y) - 7}
              fontSize="12"
              fontWeight="700"
              fill="#0f172a"
              paintOrder="stroke"
              stroke="#fff"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              {point.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

const ContohSoalEmpatKoordinatSvg = ({ sideLabel = "b" }: { sideLabel?: string }) => (
  <div className="mx-auto my-3 w-full max-w-xl rounded-xl bg-white p-2">
    <svg
      viewBox="0 0 560 420"
      className="block h-auto w-full"
      role="img"
      aria-label="Persegi EFGH pada bidang koordinat. Titik E berada di titik asal dan sisi persegi sejajar dengan sumbu koordinat."
    >
      <defs>
        <marker id="koordinat-contoh-soal-4-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#334155" />
        </marker>
      </defs>
      <rect x="0" y="0" width="560" height="420" rx="10" fill="#ffffff" />
      <rect x="150" y="140" width="180" height="180" fill="#dbeafe" stroke="#2563eb" strokeWidth="3" />
      <line x1="92" y1="320" x2="454" y2="320" stroke="#334155" strokeWidth="2" markerEnd="url(#koordinat-contoh-soal-4-arrow)" />
      <line x1="150" y1="378" x2="150" y2="42" stroke="#334155" strokeWidth="2" markerEnd="url(#koordinat-contoh-soal-4-arrow)" />
      <line x1="326" y1="320" x2="334" y2="320" stroke="#334155" strokeWidth="2" />
      <line x1="150" y1="136" x2="150" y2="144" stroke="#334155" strokeWidth="2" />
      <text x="140" y="344" textAnchor="end" fontSize="13" fill="#334155">0</text>
      <text x="330" y="344" textAnchor="middle" fontSize="13" fill="#334155">{sideLabel}</text>
      <text x="135" y="145" textAnchor="end" fontSize="13" fill="#334155">{sideLabel}</text>
      <text x="466" y="325" fontSize="14" fontWeight="700" fill="#0f172a">x</text>
      <text x="157" y="44" fontSize="14" fontWeight="700" fill="#0f172a">y</text>
      <g fill="#2563eb" stroke="#ffffff" strokeWidth="2">
        <circle cx="150" cy="320" r="5" />
        <circle cx="330" cy="320" r="5" />
        <circle cx="330" cy="140" r="5" />
        <circle cx="150" cy="140" r="5" />
      </g>
      <g fontSize="14" fontWeight="700" fill="#0f172a" paintOrder="stroke" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round">
        <text x="132" y="306">E</text>
        <text x="338" y="307">F</text>
        <text x="338" y="136">G</text>
        <text x="160" y="136">H</text>
      </g>
    </svg>
  </div>
);

const pembahasanGridBySourceNo: Record<number, ReactNode> = {
  6: (
    <KoordinatGridPembahasan
      ariaLabel="Grid persegi panjang ABCD dengan titik A (0, -3), B (0, 1), C (6, 1), dan D (6, -3)"
      points={[{ label: "A", x: 0, y: -3 }, { label: "B", x: 0, y: 1 }, { label: "C", x: 6, y: 1 }, { label: "D", x: 6, y: -3 }]}
      polygon={["A", "B", "C", "D"]}
    />
  ),
  7: (
    <KoordinatGridPembahasan
      ariaLabel="Grid segitiga MNO dengan M (0, 3), N (0, -3), dan O (7, 0)"
      points={[{ label: "M", x: 0, y: 3 }, { label: "N", x: 0, y: -3 }, { label: "O", x: 7, y: 0 }]}
      polygon={["M", "N", "O"]}
    />
  ),
  8: (
    <KoordinatGridPembahasan
      ariaLabel="Grid segitiga siku-siku ABC dengan A (3, 1), B (3, 5), dan C (-2, 5)"
      points={[{ label: "A", x: 3, y: 1 }, { label: "B", x: 3, y: 5 }, { label: "C", x: -2, y: 5 }]}
      polygon={["A", "B", "C"]}
    />
  ),
  10: (
    <KoordinatGridPembahasan
      ariaLabel="Grid segiempat ABCD dengan A (-2, 5), B (-2, 1), C (4, 1), dan D (4, 5)"
      points={[{ label: "A", x: -2, y: 5 }, { label: "B", x: -2, y: 1 }, { label: "C", x: 4, y: 1 }, { label: "D", x: 4, y: 5 }]}
      polygon={["A", "B", "C", "D"]}
    />
  ),
  11: (
    <KoordinatGridPembahasan
      ariaLabel="Grid belah ketupat ABCD dengan A (-3, 5), B (-5, 1), C (-3, -3), dan D (-1, 1)"
      points={[{ label: "A", x: -3, y: 5 }, { label: "B", x: -5, y: 1 }, { label: "C", x: -3, y: -3 }, { label: "D", x: -1, y: 1 }]}
      polygon={["A", "B", "C", "D"]}
    />
  ),
  14: (
    <KoordinatGridPembahasan
      ariaLabel="Grid titik P (-4, -5) dengan garis bantu menuju sumbu-X dan sumbu-Y"
      points={[{ label: "P", x: -4, y: -5 }]}
      segments={[{ from: [-4, 0], to: [-4, -5], dashed: true }, { from: [0, -5], to: [-4, -5], dashed: true }]}
    />
  ),
  15: (
    <KoordinatGridPembahasan
      ariaLabel="Grid titik P (3, 5) dan garis vertikal x sama dengan minus dua, dengan ruas jarak terpendek"
      points={[{ label: "P", x: 3, y: 5 }]}
      verticalLineX={-2}
      segments={[{ from: [-2, 5], to: [3, 5], dashed: true }]}
    />
  ),
  17: (
    <KoordinatGridPembahasan
      ariaLabel="Grid titik P (-2, 5), Q (4, -11), dan titik tengah R (1, -3)"
      points={[{ label: "P", x: -2, y: 5 }, { label: "Q", x: 4, y: -11 }, { label: "R", x: 1, y: -3 }]}
      segments={[{ from: [-2, 5], to: [4, -11] }]}
    />
  ),
  18: (
    <KoordinatGridPembahasan
      ariaLabel="Grid titik A (2, 8), B (10, 4), dan titik tengah M (6, 6)"
      points={[{ label: "A", x: 2, y: 8 }, { label: "B", x: 10, y: 4 }, { label: "M", x: 6, y: 6 }]}
      segments={[{ from: [2, 8], to: [10, 4] }]}
    />
  ),
  22: (
    <KoordinatGridPembahasan
      ariaLabel="Grid segitiga sama kaki PQR dengan P (0, 0), Q (6, 0), dan R (3, 4)"
      points={[{ label: "P", x: 0, y: 0 }, { label: "Q", x: 6, y: 0 }, { label: "R", x: 3, y: 4 }]}
      polygon={["P", "Q", "R"]}
    />
  ),
};

const PekaranganContohSvg = () => {
  const ticks = Array.from({ length: 21 }, (_, index) => index - 10);
  const originX = 230;
  const originY = 230;
  const unit = 20;
  const toX = (x: number) => originX + x * unit;
  const toY = (y: number) => originY - y * unit;
  const flowerBeds = [
    { x: 2.5, y: 8 }, { x: 7.5, y: 8 },
    { x: 2.5, y: 5.5 }, { x: 7.5, y: 5.5 },
    { x: 2.5, y: 3 }, { x: 7.5, y: 3 },
  ];
  const lowerBeds = [
    { x: -8, y: -4 }, { x: -6, y: -4 }, { x: -4, y: -4 },
    { x: -8, y: -7.5 }, { x: -6, y: -7.5 }, { x: -4, y: -7.5 },
  ];
  const orchards = [
    { x: 3, y: -4 }, { x: 7, y: -4 },
    { x: 3, y: -8 }, { x: 7, y: -8 },
  ];

  return (
    <div className="mx-auto my-3 w-full max-w-3xl rounded-xl bg-white p-2">
      <svg viewBox="0 0 600 480" className="block h-auto w-full" role="img" aria-label="Peta kebun pada bidang koordinat dengan lokasi 1 sampai 4, petak bunga, dan pohon yang sudah ditanam">
        <rect width="600" height="480" rx="10" fill="#fff" />
        <rect x="30" y="30" width="200" height="200" fill="#fff176" />
        <rect x="230" y="30" width="200" height="200" fill="#f5dfcc" />
        <rect x="30" y="230" width="200" height="200" fill="#c9e7b5" />
        <rect x="230" y="230" width="200" height="200" fill="#a8e0eb" />
        {ticks.map((tick) => (
          <g key={`garden-grid-${tick}`}>
            <line x1={toX(tick)} y1="30" x2={toX(tick)} y2="430" stroke="#64748b" strokeOpacity=".65" strokeWidth=".8" />
            <line x1="30" y1={toY(tick)} x2="430" y2={toY(tick)} stroke="#64748b" strokeOpacity=".65" strokeWidth=".8" />
          </g>
        ))}
        {ticks.map((tick) => (
          <g key={`garden-label-${tick}`} fill="#334155" fontSize="9" textAnchor="middle">
            {tick !== 0 && <text x={toX(tick)} y="244">{tick}</text>}
            {tick !== 0 && <text x="222" y={toY(tick) + 3} textAnchor="end">{tick}</text>}
          </g>
        ))}
        <path d="M30 230 H430 M230 30 V430" stroke="#1e293b" strokeWidth="2" />
        <text x="438" y="234" fill="#0f172a" fontSize="13" fontWeight="700">x</text>
        <text x="234" y="22" fill="#0f172a" fontSize="13" fontWeight="700">y</text>
        <g>
          {[8, 6, 4, 2].map((y) => (
            <g key={`upper-bed-${y}`}>
              <rect x={toX(-9.5)} y={toY(y + 0.75)} width="106" height="30" rx="4" fill="#9a7049" stroke="#62452e" strokeWidth="1.5" />
              {[-8.7, -7.4, -6.1, -4.8].map((x, index) => (
                <circle key={`upper-plant-${y}-${index}`} cx={toX(x)} cy={toY(y)} r="7" fill={index % 2 ? "#3f6b35" : "#71875b"} stroke="#304b2b" strokeWidth="1" />
              ))}
            </g>
          ))}
        </g>
        {flowerBeds.map(({ x, y }, index) => (
          <g key={`flower-bed-${index}`}>
            <ellipse cx={toX(x)} cy={toY(y)} rx="45" ry="17" fill="#477a3d" stroke="#66452e" strokeWidth="2" />
            {[[-22, 1], [-10, -5], [5, 4], [20, -2]].map(([dx, dy], flowerIndex) => (
              <g key={`flower-${index}-${flowerIndex}`}>
                <circle cx={toX(x) + dx} cy={toY(y) + dy} r="5" fill="#facc15" />
                <circle cx={toX(x) + dx - 4} cy={toY(y) + dy} r="2.5" fill="#fef08a" />
              </g>
            ))}
          </g>
        ))}
        {lowerBeds.map(({ x, y }, index) => (
          <g key={`lower-bed-${index}`}>
            <rect x={toX(x - 0.75)} y={toY(y + 1.25)} width="30" height="50" rx="4" fill="#c9865c" stroke="#875332" strokeWidth="1.5" />
            {[[-7, -8], [6, -8], [-7, 7], [6, 7]].map(([dx, dy], plantIndex) => (
              <circle key={`lower-plant-${index}-${plantIndex}`} cx={toX(x) + dx} cy={toY(y) + dy} r="7" fill="#9ac66f" stroke="#527d3f" strokeWidth="1" />
            ))}
          </g>
        ))}
        {orchards.map(({ x, y }, index) => (
          <g key={`orchard-${index}`}>
            <circle cx={toX(x)} cy={toY(y)} r="22" fill="#356d35" stroke="#27512e" strokeWidth="2" />
            <circle cx={toX(x) - 8} cy={toY(y) - 5} r="10" fill="#4f8b3c" />
            <circle cx={toX(x) + 8} cy={toY(y) + 5} r="11" fill="#285c34" />
          </g>
        ))}
        <g fontSize="11" fontWeight="700" fill="#0f172a">
          <rect x="455" y="55" width="125" height="30" rx="15" fill="#f5dfcc" /><text x="470" y="75">Lokasi 1</text>
          <rect x="455" y="98" width="125" height="30" rx="15" fill="#fff176" /><text x="470" y="118">Lokasi 2</text>
          <rect x="455" y="141" width="125" height="30" rx="15" fill="#c9e7b5" /><text x="470" y="161">Lokasi 3</text>
          <rect x="455" y="184" width="125" height="30" rx="15" fill="#a8e0eb" /><text x="470" y="204">Lokasi 4</text>
        </g>
      </svg>
    </div>
  );
};

const contohSoalKoordinat: LatihanSoal[] = [
  {
    no: 1,
    type: "pg",
    soal: "Perhatikan titik-titik pada koordinat Kartesius berikut.\nTitik yang berkoordinat $(2, 4)$ adalah ....",
    gambar: (
      <ContohKoordinatGridSvg
        ariaLabel="Bidang koordinat dengan titik A (2, 4), B (-4, 1), C (4, 2), dan D (-1, -4)"
        points={[
          { label: "A", x: 2, y: 4 },
          { label: "B", x: -4, y: 1 },
          { label: "C", x: 4, y: 2 },
          { label: "D", x: -1, y: -4 },
        ]}
      />
    ),
    options: ["A. titik A", "B. titik B", "C. titik C", "D. titik D"],
    jawaban: "A",
    pembahasan: "Titik A berada pada koordinat $(2,4)$, sehingga jawaban yang benar adalah A.",
  },
  {
    no: 2,
    type: "pgk",
    soal: "Titik $Q(-4,2)$ berada pada bidang koordinat Kartesius. Pilih semua pernyataan yang benar.",
    gambar: (
      <ContohKoordinatGridSvg
        ariaLabel="Bidang koordinat dengan titik Q (-4, 2)"
        points={[{ label: "Q", x: -4, y: 2 }]}
      />
    ),
    pernyataan: [
      "Absis titik Q adalah -4.",
      "Ordinat titik Q adalah 2.",
      "Titik Q berada di kuadran IV.",
      "Titik Q berada di kuadran II.",
    ],
    jawabanPGK: [0, 1, 3],
    jawaban: "Pernyataan (1), (2), dan (4) benar.",
    pembahasan: "Pada titik $Q(-4,2)$, absisnya $-4$ dan ordinatnya $2$. Karena absis negatif dan ordinat positif, Q berada di kuadran II. Jadi pernyataan (1), (2), dan (4) benar.",
  },
  {
    no: 3,
    type: "pgkbs",
    soal: "Perhatikan gambar di samping!\nKoordinat-koordinat di bawah ini yang sesuai dengan gambar adalah....",
    gambar: (
      <ContohKoordinatGridSvg
        ariaLabel="Bidang koordinat dengan titik A (-4, -3), B (4, 5), C (-3, 2), dan D (3, -2)"
        points={[
          { label: "A", x: -4, y: -3 },
          { label: "B", x: 4, y: 5 },
          { label: "C", x: -3, y: 2 },
          { label: "D", x: 3, y: -2 },
        ]}
      />
    ),
    pernyataan: [
      "Titik C berada di kuadran IV.",
      "Titik B berada di kuadran I.",
      "Titik A berada di kuadran III.",
    ],
    jawabanBS: ["S", "B", "B"],
    pembahasan: "Titik C $(-3,2)$ berada di kuadran II, bukan kuadran IV. Titik B $(4,5)$ berada di kuadran I, sedangkan A $(-4,-3)$ berada di kuadran III. Jadi pernyataan (1) salah dan (2) serta (3) benar.",
  },
  {
    no: 4,
    type: "pg",
    soal: "Pada persegi EFGH di bawah ini, panjang sisinya $b$. Tentukan koordinat titik E dan G.\n[DIAGRAM]",
    gambar: <ContohSoalEmpatKoordinatSvg sideLabel="b" />,
    options: [
      "A. $E(0,0)$ dan $G(b,0)$",
      "B. $E(0,-1)$ dan $G(b,b)$",
      "C. $E(0,0)$ dan $G(b,b)$",
      "D. $E(0,-1)$ dan $G(b,0)$",
    ],
    jawaban: "C",
    pembahasan: "Titik E berada di titik asal $(0,0)$. Karena persegi memiliki sisi sejajar sumbu koordinat dan panjang sisi $b$, titik G berada di $(b,b)$. Jawaban C.",
  },
  {
    no: 5,
    type: "pgkbs",
    soal: "Pekarangan Rumah\n\nAyunda memanfaatkan lahan kosong di pekarangan rumahnya untuk menanam berbagai jenis tanaman. Ia berencana menanam pohon mangga di lahan tersebut. Peta pekarangan ditunjukkan pada gambar.\nDalam menentukan lokasi penanaman, Ayunda hanya akan menanam pohon mangga di lokasi 1, 3, dan 4, pada lahan yang masih kosong (belum ada tanaman lain).\nTentukan apakah pohon mangga bisa ditanam pada setiap koordinat berikut. Pilih Benar jika bisa ditanami dan Salah jika tidak bisa ditanami.",
    gambar: <PekaranganContohSvg />,
    pernyataan: [
      "Koordinat $(8,-1)$ bisa ditanami pohon mangga.",
      "Koordinat $(-2,8)$ bisa ditanami pohon mangga.",
      "Koordinat $(-8,-8)$ bisa ditanami pohon mangga.",
    ],
    jawabanBS: ["B", "S", "S"],
    pembahasan: "Koordinat $(8,-1)$ berada di lokasi 4 dan lahan itu kosong, jadi bisa ditanami. Koordinat $(-2,8)$ berada di lokasi 2 yang tidak diizinkan. Koordinat $(-8,-8)$ berada di lokasi 3 yang diizinkan, tetapi petaknya sudah ditanami. Jadi jawabannya Benar, Salah, Salah.",
  },
  {
    no: 6,
    type: "pgkbs",
    soal: "Diberikan persegi panjang ABCD dengan $A(2,-4)$, $B(2,2)$, $C(7,2)$, dan $D(7,-4)$. Tentukan Benar atau Salah.",
    gambar: (
      <ContohKoordinatGridSvg
        ariaLabel="Grid persegi panjang ABCD dengan A (2, -4), B (2, 2), C (7, 2), dan D (7, -4)"
        points={[
          { label: "A", x: 2, y: -4 },
          { label: "B", x: 2, y: 2 },
          { label: "C", x: 7, y: 2 },
          { label: "D", x: 7, y: -4 },
        ]}
        polygon={["A", "B", "C", "D"]}
      />
    ),
    pernyataan: [
      "Panjang CD adalah 6 satuan.",
      "Panjang AD adalah 5 satuan.",
      "Luas ABCD adalah 25 satuan luas.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "CD vertikal dengan panjang $2-(-4)=6$ satuan dan AD horizontal dengan panjang $7-2=5$ satuan. Luas ABCD adalah $5\\times6=30$ satuan luas, bukan 25. Jadi jawabannya Benar, Benar, Salah.",
  },
  {
    no: 7,
    type: "pg",
    soal: "Bangun yang terbentuk dari titik $M(0,4)$, $N(0,-4)$, dan $O(6,0)$ adalah bangun ....",
    options: ["A. Segitiga sama sisi", "B. Segitiga sembarang", "C. Segitiga sama kaki", "D. Segitiga siku-siku"],
    jawaban: "C",
    pembahasan: "Panjang $MO=\\sqrt{(6-0)^2+(0-4)^2}=\\sqrt{52}$ dan $NO=\\sqrt{(6-0)^2+(0+4)^2}=\\sqrt{52}$. Karena dua sisinya sama panjang, segitiga MNO adalah segitiga sama kaki. Jawaban C.",
  },
  {
    no: 8,
    type: "pgk",
    soal: "Diketahui titik $A(2,0)$, $B(2,6)$, dan $C(-4,6)$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Panjang AB adalah 6 satuan.",
      "Panjang BC adalah 6 satuan.",
      "AB tegak lurus BC.",
      "Segitiga ABC adalah segitiga sama sisi.",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "AB vertikal dengan panjang $6$ satuan, sedangkan BC horizontal dengan panjang $6$ satuan. Keduanya tegak lurus di B. Karena segitiga siku-siku, segitiga ABC bukan segitiga sama sisi. Jadi pernyataan (1), (2), dan (3) benar.",
  },
  {
    no: 9,
    type: "pg",
    soal: "Diketahui segiempat ABCD dengan koordinat titik $A(-3,6)$, $B(-3,1)$, $C(5,1)$, dan $D(5,6)$. Segiempat ABCD berbentuk....",
    options: ["A. persegi", "B. persegi panjang", "C. jajargenjang", "D. trapesium"],
    jawaban: "B",
    pembahasan: "Sisi AB dan CD vertikal, sedangkan BC dan DA horizontal, sehingga sudut-sudutnya siku-siku. Panjang sisi tegak 5 satuan dan sisi mendatar 8 satuan, jadi bangun tersebut adalah persegi panjang, bukan persegi. Jawaban B.",
  },
  {
    no: 10,
    type: "pgk",
    soal: "Diketahui titik $A(-2,6)$, $B(-5,2)$, $C(-2,-2)$, dan $D(1,2)$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Panjang AB adalah 5 satuan.",
      "Keempat sisi ABCD sama panjang.",
      "Diagonal AC berupa garis vertikal.",
      "Panjang diagonal AC adalah 4 satuan.",
    ],
    jawabanPGK: [0, 1, 2],
    jawaban: "Pernyataan (1), (2), dan (3) benar.",
    pembahasan: "Setiap sisi memiliki panjang $\\sqrt{3^2+4^2}=5$ satuan. Diagonal AC menghubungkan titik dengan absis sama, sehingga vertikal, dan panjangnya $6-(-2)=8$ satuan, bukan 4. Jadi (1), (2), dan (3) benar.",
  },
  {
    no: 11,
    type: "pg",
    soal: "Jarak antara titik $P(4,-2)$ dan garis $x=-4$ adalah...",
    options: ["A. 3 satuan", "B. 6 satuan", "C. 8 satuan", "D. 10 satuan"],
    jawaban: "C",
    pembahasan: "Jarak titik ke garis vertikal $x=-4$ adalah selisih absisnya: $|4-(-4)|=8$ satuan. Jawaban C.",
  },
  {
    no: 12,
    type: "pg",
    soal: "Jarak antara titik $A(-2,-1)$ dan $B(3,11)$ adalah...",
    options: ["A. 12 satuan", "B. 13 satuan", "C. 14 satuan", "D. 8 satuan"],
    jawaban: "B",
    pembahasan: "Selisih absis adalah $5$ dan selisih ordinat adalah $12$. Dengan rumus jarak dua titik, $AB=\\sqrt{5^2+12^2}=13$ satuan. Jawaban B.",
  },
  {
    no: 13,
    type: "pgkbs",
    soal: "Titik tengah segmen yang menghubungkan $A(-4,10)$ dan $B(8,2)$ adalah M. Tentukan Benar atau Salah.",
    pernyataan: [
      "Absis titik M adalah 2.",
      "Ordinat titik M adalah 6.",
      "Koordinat M adalah $(4,2)$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Titik tengahnya adalah $M=\\left(\\frac{-4+8}{2},\\frac{10+2}{2}\\right)=(2,6)$. Jadi (1) dan (2) benar, sedangkan (3) salah.",
  },
  {
    no: 14,
    type: "pg",
    soal: "Luas segitiga yang titik-titik sudutnya adalah $P(0,0)$, $Q(10,0)$, dan $R(5,12)$ adalah...",
    options: ["A. 50 satuan luas", "B. 55 satuan luas", "C. 60 satuan luas", "D. 65 satuan luas"],
    jawaban: "C",
    pembahasan: "Panjang alas $PQ=10$ satuan dan tinggi segitiga adalah 12 satuan. Maka luasnya $L=\\frac{1}{2}\\times10\\times12=60$ satuan luas. Jawaban C.",
  },
];

const latihanDasarTkaLama: LatihanSoal[] = [
  { no: 1, soal: "Perhatikan titik-titik pada koordinat Kartesius berikut.\nTitik yang berkoordinat $(1, 3)$ adalah ....", gambar: <SoalSatuKoordinatSvg />, options: ["A. titik A", "B. titik B", "C. titik C", "D. titik D"] },
  { no: 2, soal: "Perhatikan gambar berikut. Koordinat titik Q adalah....", options: ["A. $(3, 1)$", "B. $(3, -1)$", "C. $(1, 3)$", "D. $(-1, 3)$"] },
  { no: 3, soal: "Perhatikan gambar di samping!\nKoordinat-koordinat di bawah ini yang sesuai dengan gambar adalah....", options: ["A. $A(-2, -4)$", "B. $B(5, 4)$", "C. $C(-2, 6)$", "D. $D(1, -4)$"] },
  { no: 4, soal: "Pada persegi EFGH di bawah ini, tentukan koordinat titik E dan G.\n[DIAGRAM]", gambar: <SoalEmpatKoordinatSvg />, options: ["A. $E(0, 0)$ dan $G(a, 0)$", "B. $E(0, -1)$ dan $G(a, a)$", "C. $E(0, 0)$ dan $G(a, a)$", "D. $E(0, -1)$ dan $G(a, 0)$"] },
  {
    no: 26,
    soal: "Pekarangan Rumah\n\nAyunda mulai memanfaatkan lahan kosong di pekarangan rumahnya untuk menanam berbagai jenis tanaman. Setelah melihat tanamannya tumbuh subur, ia berencana untuk menanam pohon mangga di pekarangan tersebut. Berikut adalah peta pekarangan rumah Ayunda.\n[DIAGRAM]\nDalam menentukan lokasi penanaman, Ayunda harus mempertimbangkan ketersediaan sinar matahari dan kualitas tanah. Berdasarkan faktor tersebut, Ayunda hanya akan menanam pohon mangga di lokasi 1, 3, dan 4, pada lahan yang masih kosong (belum ada tanaman lain).\nTentukan apakah pohon mangga bisa ditanam pada setiap koordinat berikut. Pilih Benar jika bisa ditanami dan Salah jika tidak bisa ditanami.",
    gambar: <img src={petaPekaranganAyunda} alt="Peta pekarangan Ayunda dengan empat lokasi tanam pada bidang koordinat Kartesius" className="mx-auto my-2 h-auto max-h-[520px] w-full max-w-3xl rounded-lg bg-white object-contain" />,
    sourceLabel: "TKA Matematika 2026",
  },
  { no: 5, soal: "Titik $P(-5, 7)$ terletak di kuadran...", options: ["A. II", "B. IV", "C. I", "D. III"] },
  { no: 6, soal: "Perhatikan gambar di samping!\nKoordinat titik C dan D berturut-turut $C(4, -3)$ dan $D(4, 1)$, bangun ABCD disebut...", options: ["A. jajargenjang", "B. layang-layang", "C. persegi", "D. persegi panjang"] },
  { no: 7, soal: "Bangun yang terbentuk dari titik $M(0,3)$, $N(0,-3)$ dan $O(7,0)$ adalah bangun ....", options: ["A. Segitiga sama sisi", "B. Segitiga sembarang", "C. Segitiga sama kaki", "D. Segitiga siku-siku"] },
  { no: 8, soal: "Diketahui titik $A(3,1)$, $B(3, 5)$, $C(-2, 5)$. Jika ketiga titik tersebut dihubungkan akan membentuk", options: ["A. segitiga sama sisi", "B. segitiga sama kaki", "C. segitiga siku-siku", "D. segitiga sembarang"] },
  { no: 10, soal: "Diketahui segiempat ABCD dengan koordinat titik $A(-2, 5)$, $B(-2, 1)$, $C(4, 1)$, dan $D(4,5)$. Segiempat ABCD berbentuk....", options: ["A. persegi", "B. persegi panjang", "C. jajargenjang", "D. trapesium"] },
  { no: 11, soal: "Diketahui koordinat titik $A(-3, 5)$; $B(-5, 1)$; $C(-3, -3)$; dan $D(-1, 1)$. Jika keempat titik tersebut dihubungkan, ABCD membentuk bangun...", options: ["A. trapesium", "B. layang-layang", "C. jajargenjang", "D. belahketupat"] },
  { no: 13, soal: "Jarak titik $(-3, 5)$ terhadap sumbu-x adalah ...", options: ["A. 3 satuan", "B. 4 satuan", "C. 5 satuan", "D. 8 satuan"] },
  { no: 14, soal: "Jarak titik $(-4, -5)$ terhadap sumbu-y adalah ...", options: ["A. 4 satuan", "B. 5 satuan", "C. 8 satuan", "D. 9 satuan"] },
  { no: 15, soal: "Jarak antara titik $P(3, 5)$ dan garis $x = -2$ adalah...", options: ["A. 7", "B. 3", "C. 1", "D. 5"] },
  { no: 16, soal: "Jarak antara titik $A(2, 3)$ dan $B(10, -3)$ adalah...", options: ["A. 12", "B. 14", "C. 10", "D. 8"] },
  { no: 17, soal: "Koordinat titik R berada di tengah-tengah garis PQ. Jika titik $P(-2, 5)$ dan $Q(4, -11)$, koordinat titik R adalah ...", options: ["A. $(2, -6)$", "B. $(1, -6)$", "C. $(1, -3)$", "D. $(3, 1)$"] },
  { no: 18, soal: "Titik tengah dari segmen garis yang menghubungkan titik $A(2, 8)$ dan $B(10, 4)$ adalah...", options: ["A. $(4, 2)$", "B. $(6, 6)$", "C. $(12, 12)$", "D. $(8, 4)$"] },
  { no: 19, soal: "Titik $M(5, -2)$ adalah titik tengah dari segmen garis PQ. Jika koordinat titik P adalah $(8, 3)$, maka koordinat titik Q adalah...", options: ["A. $(3, -5)$", "B. $(2, -7)$", "C. $(6.5, 0.5)$", "D. $(11, -1)$"] },
  {
    no: 22,
    soal: "Luas segitiga yang titik-titik sudutnya adalah $P(0, 0)$, $Q(6, 0)$, dan $R(3, 4)$ adalah...",
    options: ["A. 12", "B. 10", "C. 14", "D. 20"],
    pembahasan: "Segitiga sama kaki karena $PR=QR=5$ satuan. Alas $PQ=6$ dan tinggi dari $R$ ke $PQ=4$.\n\n$L=\\dfrac{1}{2}\\times6\\times4=12$ satuan luas.",
  },
];

type ComplexVariant = {
  soal?: string;
  pernyataan: string[];
  pembahasan: string;
};

const kunciJawaban: Record<number, string> = {
  1: "A",
  2: "B",
  3: "B",
  4: "C",
  6: "D",
  7: "C",
  8: "C",
  10: "B",
  11: "D",
  15: "D",
  16: "C",
  17: "C",
  18: "B",
  22: "A",
};

const pgkVariants: Record<number, ComplexVariant & { jawabanPGK: number[] }> = {
  2: {
    soal: "Titik $Q(3,-1)$ berada pada bidang koordinat Kartesius. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Absis titik Q adalah 3.",
      "Ordinat titik Q adalah -1.",
      "Titik Q berada di kuadran IV.",
      "Titik Q berada di kuadran II.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "Pada titik $Q(3,-1)$, absisnya adalah 3 dan ordinatnya -1. Karena x positif dan y negatif, Q berada di kuadran IV. Jadi (1), (2), dan (3) benar.",
  },
  5: {
    soal: "Titik $P(-5,7)$ berada pada bidang koordinat Kartesius. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Absis titik P bernilai negatif.",
      "Ordinat titik P bernilai positif.",
      "Titik P berada di kuadran II.",
      "Titik P berada di kuadran IV.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "Titik $P(-5,7)$ memiliki x negatif dan y positif, sehingga berada di kuadran II. Jadi (1), (2), dan (3) benar.",
  },
  8: {
    soal: "Diketahui $A(3,1)$, $B(3,5)$, dan $C(-2,5)$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Panjang AB adalah 4 satuan.",
      "Panjang BC adalah 5 satuan.",
      "AB tegak lurus BC.",
      "Segitiga ABC adalah segitiga sama sisi.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "AB vertikal dengan panjang $|5-1|=4$, sedangkan BC horizontal dengan panjang $|3-(-2)|=5$. Keduanya tegak lurus di B, sehingga (1), (2), dan (3) benar.",
  },
  11: {
    soal: "Diketahui $A(-3,5)$, $B(-5,1)$, $C(-3,-3)$, dan $D(-1,1)$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Panjang AB adalah $\\sqrt{20}$.",
      "Keempat sisi ABCD sama panjang.",
      "Diagonal AC berupa garis vertikal.",
      "Panjang diagonal AC adalah 4 satuan.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "Setiap sisi memiliki panjang $\\sqrt{(2)^2+(4)^2}=\\sqrt{20}$. Diagonal AC menghubungkan $(-3,5)$ dan $(-3,-3)$ sehingga vertikal dan panjangnya 8, bukan 4. Jadi (1), (2), dan (3) benar.",
  },
  14: {
    soal: "Titik $P(-4,-5)$ berada pada bidang koordinat Kartesius. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Jarak titik P ke sumbu-Y adalah 4 satuan.",
      "Jarak titik P ke sumbu-X adalah 5 satuan.",
      "Jarak titik P ke sumbu-Y adalah 5 satuan.",
      "Titik P berada 4 satuan di sebelah kiri sumbu-Y.",
    ],
    jawabanPGK: [0, 1, 3],
    pembahasan: "Jarak titik ke sumbu-Y adalah $|x|=|-4|=4$ satuan, sedangkan jarak ke sumbu-X adalah $|y|=|-5|=5$ satuan. Tanda x negatif berarti P berada di sebelah kiri sumbu-Y. Jadi pernyataan (1), (2), dan (4) benar.",
  },
  17: {
    soal: "Titik R adalah titik tengah dari $P(-2,5)$ dan $Q(4,-11)$. Pilih semua pernyataan yang benar.",
    pernyataan: [
      "Absis titik R adalah 1.",
      "Ordinat titik R adalah -3.",
      "Koordinat R adalah $(1,-3)$.",
      "Koordinat R adalah $(2,-6)$.",
    ],
    jawabanPGK: [0, 1, 2],
    pembahasan: "Titik tengahnya adalah $R=\\left(\\frac{-2+4}{2},\\frac{5+(-11)}{2}\\right)=(1,-3)$. Jadi (1), (2), dan (3) benar.",
  },
};

const pgkbsVariants: Record<number, ComplexVariant & { jawabanBS: ("B" | "S")[] }> = {
  3: {
    soal: "Diberikan titik $A(-2,-4)$, $B(5,4)$, $C(-2,6)$, dan $D(1,-4)$. Tentukan Benar atau Salah.",
    pernyataan: [
      "Titik C berada pada kuadran IV.",
      "Titik B berada di kuadran I.",
      "Titik A berada di kuadran III.",
    ],
    jawabanBS: ["S", "B", "B"],
    pembahasan: "Titik $C(-2,6)$ memiliki absis negatif dan ordinat positif, sehingga berada di kuadran II, bukan kuadran IV. Titik $B(5,4)$ berada di kuadran I, sedangkan $A(-2,-4)$ berada di kuadran III. Jadi pernyataan (1) salah, sementara (2) dan (3) benar.",
  },
  6: {
    soal: "Diberikan persegi panjang ABCD dengan $A(0,-3)$, $B(0,1)$, $C(6,1)$, dan $D(6,-3)$. Tentukan Benar atau Salah.",
    pernyataan: [
      "Panjang CD adalah 4 satuan.",
      "Panjang AD adalah 6 satuan.",
      "Luas ABCD adalah 12 satuan luas.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "CD vertikal dengan panjang 4 satuan dan AD horizontal dengan panjang 6 satuan. Luas ABCD = $6\\times4=24$ satuan luas, bukan 12, sehingga pernyataan (3) salah.",
  },
  18: {
    soal: "Titik tengah segmen yang menghubungkan $A(2,8)$ dan $B(10,4)$ adalah M. Tentukan Benar atau Salah.",
    pernyataan: [
      "Absis titik M adalah 6.",
      "Ordinat titik M adalah 6.",
      "Koordinat M adalah $(4,2)$.",
    ],
    jawabanBS: ["B", "B", "S"],
    pembahasan: "Titik tengahnya adalah $M=((2+10)/2,(8+4)/2)=(6,6)$. Jadi (1) dan (2) benar, sedangkan (3) salah.",
  },
  26: {
    pernyataan: [
      "Koordinat $(9, -2)$ bisa ditanami pohon mangga.",
      "Koordinat $(-2, 9)$ bisa ditanami pohon mangga.",
      "Koordinat $(-9, -9)$ bisa ditanami pohon mangga.",
    ],
    jawabanBS: ["B", "S", "S"],
    pembahasan: "Koordinat $(9,-2)$ berada di lokasi 4 yang diizinkan dan lahannya kosong, jadi bisa ditanami. Koordinat $(-2,9)$ berada di lokasi 2 yang tidak diizinkan. Koordinat $(-9,-9)$ berada di lokasi 3 yang diizinkan, tetapi lahannya sudah ditanami. Jadi jawabannya Benar, Salah, Salah.",
  },
};

const deletedQuestionNumbers = new Set([6, 12, 18]);

const latihanDasar: LatihanSoal[] = latihanDasarTkaLama
  .map((soal, index) => ({ soal, originalDisplayNo: index + 1 }))
  .filter(({ originalDisplayNo }) => !deletedQuestionNumbers.has(originalDisplayNo))
  .map(({ soal }, index) => {
    const sourceNo = soal.no;
    const displayNo = index + 1;
    const type = pgkVariants[sourceNo] ? "pgk" : pgkbsVariants[sourceNo] ? "pgkbs" : "pg";
    const pgk = pgkVariants[sourceNo];
    const pgkbs = pgkbsVariants[sourceNo];

    if (type === "pgk" && pgk) {
      return {
        ...soal,
        no: displayNo,
        type,
        soal: pgk.soal ?? soal.soal,
        options: undefined,
        pernyataan: pgk.pernyataan,
        jawabanPGK: pgk.jawabanPGK,
        jawaban: undefined,
        pembahasan: pgk.pembahasan,
        pembahasanDiagram: pembahasanGridBySourceNo[sourceNo],
      };
    }

    if (type === "pgkbs" && pgkbs) {
      return {
        ...soal,
        no: displayNo,
        type,
        soal: pgkbs.soal ?? soal.soal,
        options: undefined,
        pernyataan: pgkbs.pernyataan,
        jawabanBS: pgkbs.jawabanBS,
        jawaban: undefined,
        pembahasan: pgkbs.pembahasan,
        pembahasanDiagram: pembahasanGridBySourceNo[sourceNo],
      };
    }

    const pembahasan = koordinatKartesiusDasarPembahasan[sourceNo];
    return {
      ...soal,
      no: displayNo,
      type: "pg" as const,
      jawaban: kunciJawaban[sourceNo],
      pembahasan: soal.pembahasan ?? (pembahasan ? JSON.stringify(pembahasan) : ""),
      pembahasanDiagram: pembahasanGridBySourceNo[sourceNo],
    };
  });

const KoordinatCartesiusPage = () => (
  <TKAPemantapanLayout
    title="KOORDINAT KARTESIUS"
    materiSections={materiSections}
    contohSoal={contohSoalKoordinat}
    latihanDasar={latihanDasar}
    imageScale="half"
  />
);

export default KoordinatCartesiusPage;
