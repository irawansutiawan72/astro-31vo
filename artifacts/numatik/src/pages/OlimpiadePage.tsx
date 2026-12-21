import { Capacitor } from "@capacitor/core";
import { Link, useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import { useTheme } from "@/contexts/ThemeContext";
import { useJenjang } from "@/hooks/useJenjang";

/* ── Route map ────────────────────────────────────────── */
const routes: Record<string, string> = {
  "Bilangan Bulat": "/olimpiade/bilangan-bulat",
  "Bilangan Rasional": "/olimpiade/bilangan-rasional",
  "Bilangan Berpangkat": "/olimpiade/bilangan-berpangkat",
  "Bilangan Irasional": "/olimpiade/bilangan-irasional",
  "KPK dan FPB": "/olimpiade/kpk-fpb",
  "Modulo & Sisa Pembagian": "/olimpiade/modulo",
  "Himpunan": "/olimpiade/himpunan",
  "Relasi dan Fungsi": "/olimpiade/relasi-fungsi",
  "Perbandingan": "/olimpiade/perbandingan",
  "Aljabar": "/olimpiade/aljabar",
  "Persamaan & Pertidaksamaan LSV": "/olimpiade/plsv",
  "Persamaan Garis": "/olimpiade/persamaan-garis",
  "Persamaan Kuadrat": "/olimpiade/persamaan-kuadrat",
  "Fungsi Kuadrat": "/olimpiade/fungsi-kuadrat",
  "Aritmetika Sosial": "/olimpiade/aritmetika-sosial",
  "Pola Bilangan": "/olimpiade/pola-bilangan",
  "Sistem Persamaan Linear Dua Variabel": "/olimpiade/spldv",
  "Garis dan Sudut": "/olimpiade/garis-sudut",
  "Koordinat Kartesius": "/olimpiade/koordinat-cartesius",
  "Teorema Pythagoras": "/olimpiade/teorema-pythagoras",
  "Segitiga & Segiempat": "/olimpiade/segitiga-segiempat",
  "Lingkaran": "/olimpiade/lingkaran",
  "Bangun Ruang Sisi Datar": "/olimpiade/bangun-ruang-sisi-datar",
  "Bangun Ruang Sisi Lengkung": "/olimpiade/bangun-ruang-sisi-lengkung",
  "Kesebangunan & Kekongruenan": "/olimpiade/kesebangunan",
  "Transformasi Geometri": "/olimpiade/transformasi-geometri",
  "Statistika": "/olimpiade/statistika",
  "Peluang": "/olimpiade/peluang",
};

/* ── Category config ─────────────────────────────────── */
type Topic = { name: string; emoji: string; path?: string };
type Category = {
  label: string;
  emoji: string;
  gradient: string;
  border: string;
  headerGrad: string;
  dot: string;
  badge: string;
  bar: string;
  light: {
    surface: string;
    header: string;
    border: string;
    button: string;
    icon: string;
    badge: string;
    bar: string;
  };
  topics: Topic[];
};

const categories: Category[] = [
  {
    label: "Teori Bilangan",
    emoji: "🔢",
    gradient: "from-blue-900 to-blue-950",
    border: "border-blue-700",
    headerGrad: "from-blue-800 to-blue-900",
    dot: "bg-blue-400",
    badge: "bg-blue-700 text-blue-200 border-blue-500",
    bar: "bg-blue-400",
    light: {
      surface: "bg-blue-50/90",
      header: "bg-blue-100/80",
      border: "border-blue-200",
      button: "bg-white/85 border-blue-100 hover:bg-blue-100/80 hover:border-blue-300",
      icon: "bg-blue-50 border-blue-200",
      badge: "bg-blue-100 text-blue-800 border-blue-200",
      bar: "bg-blue-500",
    },
    topics: [
      { name: "Bilangan Bulat", emoji: "🔵" },
      { name: "Bilangan Rasional", emoji: "⅔" },
      { name: "Bilangan Berpangkat", emoji: "²ⁿ" },
      { name: "Bilangan Irasional", emoji: "√" },
      { name: "KPK dan FPB", emoji: "÷" },
      { name: "Modulo & Sisa Pembagian", emoji: "%" },
    ],
  },
  {
    label: "Aljabar & Fungsi",
    emoji: "📐",
    gradient: "from-violet-900 to-violet-950",
    border: "border-violet-700",
    headerGrad: "from-violet-800 to-violet-900",
    dot: "bg-violet-400",
    badge: "bg-violet-700 text-violet-200 border-violet-500",
    bar: "bg-violet-400",
    light: {
      surface: "bg-violet-50/90",
      header: "bg-violet-100/80",
      border: "border-violet-200",
      button: "bg-white/85 border-violet-100 hover:bg-violet-100/80 hover:border-violet-300",
      icon: "bg-violet-50 border-violet-200",
      badge: "bg-violet-100 text-violet-800 border-violet-200",
      bar: "bg-violet-500",
    },
    topics: [
      { name: "Himpunan", emoji: "⊂" },
      { name: "Relasi dan Fungsi", emoji: "↦" },
      { name: "Perbandingan", emoji: "∶" },
      { name: "Aljabar", emoji: "𝑥" },
      { name: "Persamaan & Pertidaksamaan LSV", emoji: "=" },
      { name: "Persamaan Garis", emoji: "📈" },
      { name: "Persamaan Kuadrat", emoji: "²" },
      { name: "Fungsi Kuadrat", emoji: "∪" },
      { name: "Aritmetika Sosial", emoji: "💰" },
      { name: "Pola Bilangan", emoji: "…" },
      { name: "Sistem Persamaan Linear Dua Variabel", emoji: "xy" },
    ],
  },
  {
    label: "Geometri",
    emoji: "📏",
    gradient: "from-emerald-900 to-emerald-950",
    border: "border-emerald-700",
    headerGrad: "from-emerald-800 to-emerald-900",
    dot: "bg-emerald-400",
    badge: "bg-emerald-700 text-emerald-200 border-emerald-500",
    bar: "bg-emerald-400",
    light: {
      surface: "bg-emerald-50/90",
      header: "bg-emerald-100/80",
      border: "border-emerald-200",
      button: "bg-white/85 border-emerald-100 hover:bg-emerald-100/80 hover:border-emerald-300",
      icon: "bg-emerald-50 border-emerald-200",
      badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
      bar: "bg-emerald-500",
    },
    topics: [
      { name: "Garis dan Sudut", emoji: "∠" },
      { name: "Koordinat Kartesius", emoji: "⊹" },
      { name: "Teorema Pythagoras", emoji: "△" },
      { name: "Segitiga & Segiempat", emoji: "◻" },
      { name: "Lingkaran", emoji: "○" },
      { name: "Bangun Ruang Sisi Datar", emoji: "⬡" },
      { name: "Bangun Ruang Sisi Lengkung", emoji: "⬤" },
      { name: "Kesebangunan & Kekongruenan", emoji: "≅" },
      { name: "Transformasi Geometri", emoji: "↻" },
    ],
  },
  {
    label: "Statistika & Peluang",
    emoji: "📊",
    gradient: "from-orange-900 to-orange-950",
    border: "border-orange-700",
    headerGrad: "from-orange-800 to-orange-900",
    dot: "bg-orange-400",
    badge: "bg-orange-700 text-orange-200 border-orange-500",
    bar: "bg-orange-400",
    light: {
      surface: "bg-orange-50/90",
      header: "bg-orange-100/80",
      border: "border-orange-200",
      button: "bg-white/85 border-orange-100 hover:bg-orange-100/80 hover:border-orange-300",
      icon: "bg-orange-50 border-orange-200",
      badge: "bg-orange-100 text-orange-800 border-orange-200",
      bar: "bg-orange-500",
    },
    topics: [
      { name: "Statistika", emoji: "📉" },
      { name: "Peluang", emoji: "🎲" },
    ],
  },
];

const smaCategories: Category[] = [
  {
    ...categories[0],
    label: "Teori Bilangan",
    topics: [
      { name: "Bilangan Bulat, Prima, dan Keterbagian", emoji: "ℤ", path: "/olimpiade/bilangan-bulat" },
      { name: "KPK dan FPB", emoji: "÷", path: "/olimpiade/kpk-fpb" },
      { name: "Modulo & Sisa Pembagian", emoji: "%", path: "/olimpiade/modulo" },
      { name: "Kongruensi dan Kelas Residu", emoji: "≡" },
      { name: "Persamaan Diophantine", emoji: "𝑥𝑦" },
    ],
  },
  {
    ...categories[1],
    label: "Aljabar dan Fungsi",
    topics: [
      { name: "Teknik Aljabar dan Polinomial", emoji: "𝑥", path: "/olimpiade/aljabar" },
      { name: "Persamaan dan Pertidaksamaan", emoji: "≤", path: "/olimpiade/plsv" },
      { name: "Persamaan Kuadrat", emoji: "𝑥²", path: "/olimpiade/persamaan-kuadrat" },
      { name: "Fungsi Kuadrat dan Grafik", emoji: "∪", path: "/olimpiade/fungsi-kuadrat" },
      { name: "Sistem Persamaan", emoji: "𝑥𝑦", path: "/olimpiade/spldv" },
      { name: "Persamaan Fungsional", emoji: "𝑓(𝑥)" },
      { name: "Polinomial Lanjut dan Identitas", emoji: "P(𝑥)" },
    ],
  },
  {
    ...categories[2],
    label: "Geometri",
    topics: [
      { name: "Geometri Segitiga dan Segiempat", emoji: "△", path: "/olimpiade/segitiga-segiempat" },
      { name: "Lingkaran dan Kuasa Titik", emoji: "◉", path: "/olimpiade/lingkaran" },
      { name: "Geometri Koordinat", emoji: "⊹", path: "/olimpiade/koordinat-cartesius" },
      { name: "Kesebangunan dan Kekongruenan", emoji: "≅", path: "/olimpiade/kesebangunan" },
      { name: "Transformasi Geometri", emoji: "↻", path: "/olimpiade/transformasi-geometri" },
      { name: "Geometri Ruang", emoji: "⬡", path: "/olimpiade/bangun-ruang-sisi-datar" },
      { name: "Ketaksamaan Geometri", emoji: "≥" },
    ],
  },
  {
    ...categories[3],
    label: "Kombinatorika dan Peluang",
    topics: [
      { name: "Pola Bilangan dan Barisan", emoji: "…" , path: "/olimpiade/pola-bilangan" },
      { name: "Peluang dan Pencacahan", emoji: "🎲", path: "/olimpiade/peluang" },
      { name: "Himpunan dan Prinsip Inklusi-Eksklusi", emoji: "⊂", path: "/olimpiade/himpunan" },
      { name: "Prinsip Pigeonhole", emoji: "▣" },
      { name: "Invarians dan Monovariants", emoji: "↔" },
      { name: "Graf dan Kombinatorika Lanjut", emoji: "⌘" },
    ],
  },
];

const sdCategories: Category[] = [
  {
    ...categories[0],
    label: "Bilangan dan Aritmetika",
    topics: [
      { name: "Bilangan dan Operasi Hitung", emoji: "🔢", path: "/olimpiade/bilangan-bulat" },
      { name: "Faktor, Kelipatan, FPB, dan KPK", emoji: "÷", path: "/olimpiade/kpk-fpb" },
      { name: "Pecahan dan Perbandingan", emoji: "⅔", path: "/olimpiade/bilangan-rasional" },
      { name: "Pola Bilangan", emoji: "…", path: "/olimpiade/pola-bilangan" },
    ],
  },
  {
    ...categories[2],
    label: "Geometri dan Pengukuran",
    topics: [
      { name: "Bangun Datar, Keliling, dan Luas", emoji: "◻", path: "/olimpiade/segitiga-segiempat" },
      { name: "Bangun Ruang dan Volume", emoji: "⬡", path: "/olimpiade/bangun-ruang-sisi-datar" },
      { name: "Sudut dan Geometri", emoji: "∠", path: "/olimpiade/garis-sudut" },
      { name: "Satuan dan Pengukuran", emoji: "📏", path: "/olimpiade/satuan-pengukuran" },
    ],
  },
  {
    ...categories[3],
    label: "Data, Logika, dan Kombinatorika",
    topics: [
      { name: "Data, Tabel, dan Diagram", emoji: "📊", path: "/olimpiade/statistika" },
      { name: "Pencacahan dan Peluang Sederhana", emoji: "🎲", path: "/olimpiade/peluang" },
      { name: "Logika dan Strategi Pemecahan Masalah", emoji: "💡", path: "/olimpiade/logika-strategi" },
    ],
  },
];

/* ── Medal SVG ───────────────────────────────────────── */
const MedalSVG = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14" fill="none">
    <defs>
      <linearGradient id="mg1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="mg2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>
    {/* Ribbon */}
    <path d="M22 5h8l2 18-6-4-6 4Z" fill="url(#mg2)" />
    <path d="M34 5h8l2 18-6-4-6 4Z" fill="url(#mg1)" />
    {/* Medal */}
    <circle cx="32" cy="39" r="17" fill="url(#mg1)" />
    <circle cx="32" cy="39" r="13" stroke="url(#mg2)" strokeWidth="2.5" fill="none" />
    {/* Star on medal */}
    <path d="M32 29l2.8 6.3 6.8.7-5 4.5 1.4 6.7-6-3.4-6 3.4 1.4-6.7-5-4.5 6.8-.7Z"
      fill="var(--icon-color)" fillOpacity="0.55" />
  </svg>
);

/* ── Star chip decoration ─────────────────────────────── */
const StarChip = ({ color }: { color: string }) => (
  <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full border font-body ${color}`}>
    ✦ MATERI & SOAL
  </span>
);

/* ── Page ─────────────────────────────────────────────── */
const OlimpiadePage = () => {
  const isNativeApp = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const [jenjang] = useJenjang();
  const isSd = jenjang === "sd";
  const isSma = jenjang === "sma";
  const { theme } = useTheme();
  const activeCategories = isSma ? smaCategories : isSd ? sdCategories : categories;
  const topicCount = activeCategories.reduce((total, category) => total + category.topics.length, 0);
  const activeTopicCount = activeCategories.reduce(
    (total, category) => total + category.topics.filter((topic) => topic.path || routes[topic.name]).length,
    0,
  );
  const isLight = ["light", "forest", "sunset", "pastel"].includes(theme);
  const pageGradient = theme === "pastel"
    ? "gradient-pastel"
    : theme === "forest"
      ? "gradient-forest"
      : theme === "sunset"
        ? "gradient-sunset"
        : isLight
          ? "gradient-snow"
          : "gradient-space";

  const handleClick = (path?: string) => {
    if (path) { playPopSound(); navigate(path); }
  };

  return (
    <div className={`olympiad-theme-route olympiad-index-route relative min-h-screen flex flex-col items-center ${pageGradient} overflow-hidden`}>
      <Starfield />
      <PageNavigation prevPath="/menu" />

      <div className="relative z-10 max-w-3xl w-full px-4 py-10">

        {/* ── Hero header ── */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500/20 to-yellow-400/10 border border-amber-400/30 flex items-center justify-center mb-5 shadow-[0_0_32px_rgba(251,191,36,0.2)]">
            <MedalSVG />
          </div>
          <h1 className={`font-display text-2xl md:text-3xl font-bold text-center mb-1 ${isLight ? "text-slate-900" : "text-white"}`}
            style={{ textShadow: isLight ? "0 2px 12px rgba(30,64,175,0.12)" : "0 0 40px rgba(251,191,36,0.5)" }}>
            OLIMPIADE MATEMATIKA
          </h1>
          <h2 className={`font-display text-sm md:text-base font-semibold text-center mb-2 ${isLight ? "text-amber-700" : "text-yellow-400"}`}
            style={{ textShadow: isLight ? "0 1px 5px rgba(180,83,9,0.14)" : "0 0 20px rgba(251,191,36,0.4)" }}>
            Oleh : Irawan Sutiawan, M.Pd
          </h2>
          <p className={`${isLight ? "text-slate-600" : "text-white/50"} text-sm text-center font-body mb-4`}>
            {isSma
              ? "Materi dan latihan Olimpiade Matematika SMA · Fase E–F"
              : isSd
                ? "Materi dan latihan Olimpiade Matematika SD · Fase A–C"
                : "Latihan soal & materi tingkat olimpiade SMP"}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { v: String(topicCount), l: "Topik", color: isLight ? "bg-amber-100 text-amber-800 border-amber-200" : "bg-amber-500/15 border-amber-400/30 text-amber-300" },
              { v: String(activeCategories.length), l: "Kategori", color: isLight ? "bg-blue-100 text-blue-800 border-blue-200" : "bg-blue-500/15 border-blue-400/30 text-blue-300" },
              {
                v: isSma ? String(activeTopicCount) : isSd ? "SD" : "OSN",
                l: isSma ? "Materi tersedia" : isSd ? "Jenjang" : "2003–2026",
                color: isLight ? "bg-emerald-100 text-emerald-800 border-emerald-200" : "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
              },
            ].map(({ v, l, color }) => (
              <div key={l} className={`flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-full border font-body ${color}`}>
                <span className="text-sm">{v}</span>
                <span className="opacity-70 font-normal">{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Category sections ── */}
        <div className="flex flex-col gap-5 animate-slide-up">
          {activeCategories.map((cat, ci) => (
            <div key={cat.label}
               className={`relative rounded-2xl overflow-hidden border ${isLight ? `${cat.light.surface} ${cat.light.border} shadow-lg shadow-slate-900/5` : cat.border}`}
              style={{
                animationDelay: `${ci * 0.06}s`,
              }}>
              {/* bg gradient — dark themes only */}
              {!isLight && <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient}`} />}

              {/* Category header */}
              <div
                className={`relative flex items-center gap-3 px-5 py-3.5 border-b ${isLight ? `${cat.light.header} ${cat.light.border}` : `bg-gradient-to-r ${cat.headerGrad} ${cat.border}`}`}>
                <span className="text-xl leading-none">{cat.emoji}</span>
                <div className="flex-1">
                  <p className="font-display text-sm font-bold" style={{ color: "var(--text-primary)" }}>{cat.label}</p>
                  <p className="font-body text-[10px]" style={{ color: "var(--text-secondary)" }}>{cat.topics.length} topik</p>
                </div>
                {isLight ? (
                    <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full font-body border ${cat.light.badge}`}>
                    ✦ MATERI & SOAL
                  </span>
                ) : (
                  <StarChip color={cat.badge} />
                )}
              </div>

              {/* Topic grid */}
              <div className="relative px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {cat.topics.map((topic, ti) => {
                  const path = topic.path ?? routes[topic.name];
                  const hasRoute = Boolean(path);
                  const className = `olympiad-topic-button group flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-200 shadow-md
                        ${hasRoute
                          ? isLight
                            ? `cursor-pointer hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 ${cat.light.button}`
                            : "bg-white/20 hover:bg-white/30 border border-white/40 hover:border-white/70 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                          : isLight
                            ? "bg-white/55 border border-slate-200 cursor-not-allowed opacity-50"
                            : "bg-white/5 border border-white/10 cursor-not-allowed opacity-40"
                        }`;
                  const tileContent = (
                    <>
                      {/* Colored left indicator */}
                      <div className={`w-1.5 h-9 rounded-full shrink-0 ${isLight ? cat.light.bar : cat.bar} opacity-80 group-hover:opacity-100 transition-opacity`} />

                      {/* Emoji badge */}
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-base group-hover:scale-110 transition-transform border ${isLight ? cat.light.icon : ""}`}
                        style={!isLight ? { background: "rgba(0,0,0,0.4)", borderColor: "rgba(255,255,255,0.1)" } : undefined}>
                        {topic.emoji}
                      </div>

                      {/* Name */}
                      <span className="font-body text-sm leading-snug flex-1 transition-colors font-medium"
                        style={{ color: "var(--text-primary)" }}>
                        {topic.name}
                      </span>

                      {/* Arrow */}
                      {hasRoute && (
                        <svg className="w-4 h-4 shrink-0 transition-all group-hover:translate-x-1 duration-200"
                          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                          style={{ color: "var(--text-secondary)" }}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      )}
                      {!hasRoute && (isSma || isSd) && (
                        <span className={`shrink-0 rounded-full border px-2 py-1 text-[9px] font-semibold ${isLight ? "border-slate-200 bg-slate-100 text-slate-500" : "border-white/10 bg-white/5 text-white/40"}`}>
                          {isSd ? "Belum tersedia" : "Segera hadir"}
                        </span>
                      )}
                    </>
                  );
                  const style = {
                    animationDelay: `${(ci * 0.06) + (ti * 0.025)}s`,
                  };
                  return hasRoute && path && !isNativeApp ? (
                    <Link
                      key={topic.name}
                      to={path}
                      onClick={playPopSound}
                      className={`${className} no-underline`}
                      style={style}
                    >
                      {tileContent}
                    </Link>
                  ) : (
                    <button
                      key={topic.name}
                      onClick={() => handleClick(path)}
                      disabled={!hasRoute}
                      aria-disabled={!hasRoute}
                      title={!hasRoute ? "Konten materi ini sedang disiapkan" : undefined}
                      className={className}
                      style={style}
                    >
                      {tileContent}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex flex-col items-center gap-3">
           <div className={`w-full rounded-xl px-4 py-3 flex items-start gap-3 border ${isLight ? "bg-amber-50/90 border-amber-200 shadow-sm" : "bg-amber-500/8 border-amber-400/20"}`}>
            <span className="text-lg shrink-0">🏅</span>
             <p className={`font-body text-xs leading-relaxed ${isLight ? "text-slate-700" : "text-white/55"}`}>
                {isSma
                  ? "Materi SMA dikelompokkan ke dalam teori bilangan, aljabar dan fungsi, geometri, serta kombinatorika dan peluang. Tombol “Segera hadir” belum memiliki konten aktif. Materi Modulo & Sisa Pembagian tetap tersedia beserta materi dan latihannya."
                  : isSd
                    ? "Materi olimpiade SD dikelompokkan ke dalam bilangan dan aritmetika, geometri dan pengukuran, serta data, logika, dan kombinatorika. Topik yang belum memiliki halaman materi ditandai sebagai belum tersedia."
                    : <>Setiap topik memuat <span className={`${isLight ? "text-amber-800" : "text-amber-300"} font-semibold`}>materi ringkas</span>,{" "}
                    <span className={`${isLight ? "text-amber-800" : "text-amber-300"} font-semibold`}>latihan dasar</span>, dan{" "}
                    <span className={`${isLight ? "text-amber-800" : "text-amber-300"} font-semibold`}>soal OSN 2003–2026</span> dari tingkat kota hingga nasional.</>}
            </p>
          </div>
          <button
            onClick={() => { playPopSound(); navigate("/menu"); }}
             className={`text-sm transition-colors cursor-pointer font-body mt-1 ${isLight ? "text-slate-600 hover:text-amber-700" : "text-white/30 hover:text-amber-400"}`}
          >
            ← Kembali ke Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default OlimpiadePage;
