import { useEffect, useLayoutEffect, useState, type MouseEvent } from "react";
import { Capacitor } from "@capacitor/core";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import {
  Brain,
  ChevronRight,
  FileText,
  BookOpen,
  Target,
  ChevronDown,
  Layers,
  Trophy,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { playPopSound } from "@/hooks/useAudio";
import { useTheme } from "@/contexts/ThemeContext";
import { useJenjang } from "@/hooks/useJenjang";

const packages = [
  { id: 1, label: "Prediksi TKA Matematika 1", path: "/smp/tka/paket-1", soal: 30 },
  { id: 2, label: "Prediksi TKA Matematika 2", path: "/smp/tka/paket-2", soal: 30 },
  {
    id: 3,
    label: "Prediksi TKA Matematika 3",
    path: "/smp/tka/paket-3",
    soal: 30,
  },
  { id: 4, label: "Prediksi TKA Matematika 4", path: "/smp/tka/paket-4", soal: 30 },
  {
    id: 5,
    label: "Prediksi TKA Matematika 5",
    path: "/smp/tka/paket-5",
    soal: 30,
  },
  {
    id: 6,
    label: "Prediksi TKA Matematika 6",
    path: "/smp/tka/paket-6",
    soal: 30,
  },
  {
    id: 7,
    label: "Prediksi TKA Matematika 7",
    path: "/smp/tka/paket-7",
    soal: 30,
  },
  {
    id: 8,
    label: "Prediksi TKA Matematika 8",
    path: "/smp/tka/paket-8",
    soal: 30,
  },
  {
    id: 9,
    label: "Prediksi TKA Matematika 9",
    path: "/smp/tka/paket-9",
    soal: 30,
  },
  {
    id: 10,
    label: "Prediksi TKA Matematika 10",
    path: "/smp/tka/paket-10",
    soal: 30,
  },
];

const tryOutPackages = [
  {
    id: 1,
    label: "Try Out TKA Matematika Paket 1",
    path: "/smp/tka/try-out-1",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 2,
    label: "Try Out TKA Matematika Paket 2",
    path: "/smp/tka/try-out-2",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 3,
    label: "Try Out TKA Matematika Paket 3",
    path: "/smp/tka/try-out-3",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 4,
    label: "Try Out TKA Matematika Paket 4",
    path: "/smp/tka/try-out-4",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 5,
    label: "Try Out TKA Matematika Paket 5",
    path: "/smp/tka/try-out-5",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 6,
    label: "Try Out TKA Matematika Paket 6",
    path: "/smp/tka/try-out-6",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 7,
    label: "Try Out TKA Matematika Paket 7",
    path: "/smp/tka/try-out-7",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 8,
    label: "Try Out TKA Matematika Paket 8",
    path: "/smp/tka/try-out-8",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 9,
    label: "Try Out TKA Matematika Paket 9",
    path: "/smp/tka/try-out-9",
    soal: 30,
    waktu: "75 menit",
  },
  {
    id: 10,
    label: "Try Out TKA Matematika Paket 10",
    path: "/smp/tka/try-out-10",
    soal: 30,
    waktu: "75 menit",
  },
];

const routes: Record<string, string> = {
  "Bilangan Bulat": "/smp/tka/modul-pemantapan/bilangan-bulat",
  "Bilangan Rasional": "/smp/tka/modul-pemantapan/bilangan-rasional",
  "Bentuk Aljabar": "/smp/tka/modul-pemantapan/aljabar",
  "Persamaan dan Pertidaksamaan Linear Satu Variabel":
    "/smp/tka/modul-pemantapan/plsv",
  Perbandingan: "/smp/tka/modul-pemantapan/perbandingan",
  "Aritmetika Sosial": "/smp/tka/modul-pemantapan/aritmetika-sosial",
  Himpunan: "/smp/tka/modul-pemantapan/himpunan",
  "Garis dan Sudut": "/smp/tka/modul-pemantapan/garis-sudut",
  "Segitiga & Segiempat": "/smp/tka/modul-pemantapan/segitiga-segiempat",
  "Pola Bilangan": "/smp/tka/modul-pemantapan/pola-bilangan",
  "Relasi dan Fungsi": "/smp/tka/modul-pemantapan/relasi-fungsi",
  "Sistem Persamaan Linear Dua Variabel": "/smp/tka/modul-pemantapan/spldv",
  "Teorema Pythagoras": "/smp/tka/modul-pemantapan/teorema-pythagoras",
  Lingkaran: "/smp/tka/modul-pemantapan/lingkaran",
  "Bangun Ruang Sisi Datar": "/smp/tka/modul-pemantapan/bangun-ruang-sisi-datar",
  "Bilangan Berpangkat dan Irasional":
    "/smp/tka/modul-pemantapan/bilangan-berpangkat-irasional",
  "Kesebangunan & Kekongruenan": "/smp/tka/modul-pemantapan/kesebangunan",
  "Transformasi Geometri": "/smp/tka/modul-pemantapan/transformasi-geometri",
  "Bangun Ruang Sisi Lengkung":
    "/smp/tka/modul-pemantapan/bangun-ruang-sisi-lengkung",
  "Persamaan Garis": "/smp/tka/modul-pemantapan/persamaan-garis",
  "Koordinat Kartesius": "/smp/tka/modul-pemantapan/koordinat-cartesius",
  Statistika: "/smp/tka/modul-pemantapan/statistika",
  Peluang: "/smp/tka/modul-pemantapan/peluang",
};

type Topic = { name: string; emoji: string };

const allTopics: Topic[] = [
  { name: "Bilangan Bulat", emoji: "🔵" },
  { name: "Bilangan Rasional", emoji: "⅔" },
  { name: "Perbandingan", emoji: "∶" },
  { name: "Bilangan Berpangkat dan Irasional", emoji: "√" },
  { name: "Persamaan dan Pertidaksamaan Linear Satu Variabel", emoji: "=" },
  { name: "Sistem Persamaan Linear Dua Variabel", emoji: "xy" },
  { name: "Bentuk Aljabar", emoji: "𝑥" },
  { name: "Relasi dan Fungsi", emoji: "↦" },
  { name: "Pola Bilangan", emoji: "…" },
  { name: "Aritmetika Sosial", emoji: "💰" },
  { name: "Himpunan", emoji: "⊂" },
  { name: "Persamaan Garis", emoji: "📈" },
  { name: "Garis dan Sudut", emoji: "∠" },
  { name: "Teorema Pythagoras", emoji: "△" },
  { name: "Segitiga & Segiempat", emoji: "◻" },
  { name: "Lingkaran", emoji: "○" },
  { name: "Bangun Ruang Sisi Datar", emoji: "⬡" },
  { name: "Bangun Ruang Sisi Lengkung", emoji: "⬤" },
  { name: "Kesebangunan & Kekongruenan", emoji: "≅" },
  { name: "Koordinat Kartesius", emoji: "⊹" },
  { name: "Transformasi Geometri", emoji: "↻" },
  { name: "Statistika", emoji: "📉" },
  { name: "Peluang", emoji: "🎲" },
];

const TKASDMenuPage = () => {
  const isNativeApp = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isDark, theme } = useTheme();
  const outerBg = isDark
    ? "gradient-space"
    : theme === "pastel"
      ? "bg-gradient-to-br from-purple-50 via-white to-pink-50"
      : theme === "forest"
        ? "bg-gradient-to-br from-green-50 via-white to-emerald-50"
        : theme === "sunset"
          ? "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"
          : "bg-gradient-to-br from-blue-50 via-white to-sky-50";

  return (
    <div className={`relative min-h-screen overflow-x-hidden ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/menu" />
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10">
        <header
          className={`relative mb-6 rounded-2xl border border-amber-500/30 p-5 text-center backdrop-blur ${isDark ? "bg-card/80" : "bg-white shadow-sm"}`}
        >
          <img
            src="/logo-numatik.png"
            alt="Numatik"
            className="absolute left-3 top-3 h-10 w-10 object-contain"
          />
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-amber-500">
            {isNativeApp ? "Tes Kemampuan Akademik" : t("menuItems.academic.webLabel")}
          </p>
          <h1 className="font-display text-xl font-bold text-amber-500">
            MATEMATIKA — SD/MI
          </h1>
          <p
            className={`mt-2 text-xs ${isDark ? "text-white/60" : "text-gray-500"}`}
          >
            Pilih paket soal dan pembahasan yang ingin dipelajari.
          </p>
        </header>

        <section aria-label="Submenu Tes Kemampuan Akademik SD">
          {isNativeApp ? (
            <button
              type="button"
              onClick={() => {
                playPopSound();
                navigate("/sd/tka/soal-pembahasan-2025-2026");
              }}
              className={`group flex w-full items-center gap-3 rounded-xl border p-4 text-left transition hover:-translate-y-0.5 ${
                isDark
                  ? "border-amber-500/35 bg-card/70 text-white hover:bg-amber-500/10"
                  : "border-amber-300 bg-white text-gray-800 shadow-sm hover:bg-amber-50"
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-sm font-bold leading-snug text-amber-600">
                  Soal dan Pembahasan TKA Matematika 2025 - 2026
                </span>
                <span
                  className={`mt-1 block text-xs ${isDark ? "text-white/55" : "text-gray-500"}`}
                >
                  30 soal · SD/MI
                </span>
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          ) : (
            <Link
              to="/sd/tka/soal-pembahasan-2025-2026"
              onClick={playPopSound}
              className={`group flex w-full items-center gap-3 rounded-xl border p-4 text-left transition hover:-translate-y-0.5 no-underline ${
              isDark
                ? "border-amber-500/35 bg-card/70 text-white hover:bg-amber-500/10"
                : "border-amber-300 bg-white text-gray-800 shadow-sm hover:bg-amber-50"
            }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-500">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-sm font-bold leading-snug text-amber-600">
                  Soal dan Pembahasan TKA Matematika 2025 - 2026
                </span>
                <span
                  className={`mt-1 block text-xs ${isDark ? "text-white/55" : "text-gray-500"}`}
                >
                  30 soal · SD/MI
                </span>
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-amber-500 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </section>

        <button
          type="button"
          onClick={() => navigate("/menu")}
          className={`mt-8 w-full rounded-xl border px-4 py-3 text-xs font-semibold transition ${
            isDark
              ? "border-white/10 bg-white/5 text-white/70 hover:border-amber-400"
              : "border-gray-200 bg-white text-gray-600 hover:border-amber-400"
          }`}
        >
          Kembali ke menu
        </button>
      </div>
    </div>
  );
};

const TKAPage = ({
  jenjangOverride,
}: {
  jenjangOverride?: "sd" | "smp" | "sma";
} = {}) => {
  const isNativeApp = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [storedJenjang] = useJenjang();
  const jenjang = jenjangOverride ?? storedJenjang;
  const { theme } = useTheme();
  const isWhite = theme !== "dark" && theme !== "ocean";
  const menuSurfaceStyle = {
    border: isWhite
      ? "1px solid rgba(0,119,182,0.2)"
      : "1px solid rgba(34,211,238,0.2)",
    boxShadow: isWhite
      ? "0 4px 24px rgba(0,119,182,0.08)"
      : "0 4px 24px rgba(34,211,238,0.08)",
    background: isWhite ? "var(--bg-card)" : "rgba(10,10,30,0.7)",
  };
  const menuItemStyle = {
    background: isWhite ? "var(--bg-secondary)" : "rgba(255,255,255,0.04)",
    border: isWhite
      ? "1px solid rgba(0,119,182,0.12)"
      : "1px solid rgba(255,255,255,0.07)",
  };
  const menuNumberStyle = isWhite
    ? {
        background: "rgba(30,58,138,0.08)",
        color: "#1e3a8a",
        border: "1px solid rgba(30,58,138,0.2)",
      }
    : {
        background: "rgba(34,211,238,0.1)",
        color: "#22d3ee",
        border: "1px solid rgba(34,211,238,0.2)",
      };
  const menuIconStyle = {
    background: isWhite ? "rgba(0,0,0,0.06)" : "rgba(0,0,0,0.3)",
    border: isWhite
      ? "1px solid rgba(0,0,0,0.08)"
      : "1px solid rgba(255,255,255,0.06)",
  };
  const menuItemIconStyle = { color: isWhite ? "#1e3a8a" : "#22d3ee" };
  const menuItemTextStyle = {
    color: isWhite ? "var(--text-primary)" : "rgba(255,255,255,0.8)",
  };
  const menuItemDetailStyle = {
    color: isWhite ? "var(--text-secondary)" : "rgba(255,255,255,0.5)",
  };
  const menuItemArrowStyle = {
    color: isWhite ? "#1e3a8a" : "#22d3ee",
    opacity: 0.5,
  };
  const handleMenuItemMouseEnter = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.background = isWhite
      ? "rgba(0,119,182,0.08)"
      : "rgba(34,211,238,0.08)";
    event.currentTarget.style.border = isWhite
      ? "1px solid rgba(0,119,182,0.3)"
      : "1px solid rgba(34,211,238,0.3)";
  };
  const handleMenuItemMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.background = menuItemStyle.background;
    event.currentTarget.style.border = menuItemStyle.border;
  };
  const [lastPackageId] = useState(() => {
    const storedId = Number(sessionStorage.getItem("tka_last_package_v2"));
    return Number.isInteger(storedId) && storedId > 0 ? storedId : null;
  });
  const [showModul, setShowModul] = useState(
    () => sessionStorage.getItem("tka_showModul") === "true",
  );
  const [showPaket, setShowPaket] = useState(
    () =>
      sessionStorage.getItem("tka_showPaket") === "true" ||
      lastPackageId !== null,
  );
  const [showTryOut, setShowTryOut] = useState(
    () => sessionStorage.getItem("tka_showTryOut") === "true",
  );
  const handleTopicClick = (name: string) => {
    const path = routes[name];
    if (path) {
      sessionStorage.setItem("tka_showModul", "true");
      playPopSound();
      if (isNativeApp) navigate(path);
    }
  };
  const handlePredictionClick = (pkg: (typeof packages)[number]) => {
    sessionStorage.setItem("tka_last_package_v2", String(pkg.id));
    playPopSound();
    if (isNativeApp) navigate(pkg.path);
  };
  const handleTryOutClick = (pkg: (typeof tryOutPackages)[number]) => {
    playPopSound();
    if (isNativeApp) navigate(pkg.path);
  };

  const toggleModul = () => {
    const next = !showModul;
    setShowModul(next);
    sessionStorage.setItem("tka_showModul", String(next));
    playPopSound();
  };

  useLayoutEffect(() => {
    if (jenjang === "sd" || lastPackageId === null) return;
    document
      .getElementById(`tka-prediction-package-${lastPackageId}`)
      ?.focus({ preventScroll: true });
    sessionStorage.removeItem("tka_last_package_v2");
  }, [jenjang, lastPackageId]);

  if (jenjang === "sd") return <TKASDMenuPage />;

  return (
    <div className="tka-menu-page relative min-h-screen flex flex-col items-center gradient-space overflow-x-hidden overflow-y-auto">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <div className="relative z-10 max-w-2xl w-full px-4 py-10">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-blue-600/20 border border-cyan-400/40 flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/10">
            <Brain className="w-8 h-8 text-cyan-400" />
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-primary text-glow-cyan mb-1 text-center tracking-wide">
            {isNativeApp ? "TES KEMAMPUAN AKADEMIK" : t("menuItems.academic.webLabel")}
          </h1>
          <p className="font-display text-xl md:text-2xl font-bold text-cyan-300 text-center tracking-wider mb-2 animate-pulse">
            TAHUN AJARAN 2026 - 2027
          </p>
          <p className="text-white/50 text-xs text-center font-body max-w-xs">
            Pemantapan &amp; Persiapan TKA — Matematika
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 items-center">
            <div className="flex items-center gap-1.5 text-white/40 text-xs font-body">
              <FileText className="w-3.5 h-3.5" />
              <span>10 Prediksi</span>
            </div>
            <span className="text-white/20">·</span>
            <div className="flex items-center gap-1.5 text-white/40 text-xs font-body">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>10 Try Out</span>
            </div>
            <span className="text-white/20">·</span>
            <div className="flex items-center gap-1.5 text-white/40 text-xs font-body">
              <Target className="w-3.5 h-3.5" />
              <span>600 Soal Total</span>
            </div>
            <span className="text-white/20">·</span>
            <div className="flex items-center gap-1.5 text-white/40 text-xs font-body">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Kelas IX</span>
            </div>
          </div>
        </div>

        {/* ── Modul Pemantapan (toggle) ── */}
        <div className="mb-6 animate-slide-up" style={{ animationDelay: "0s" }}>
          <button
            onClick={toggleModul}
            aria-expanded={showModul}
            aria-controls="tka-modul-panel"
            className="btn btn-module"
          >
            <span className="ic">
              <Layers aria-hidden="true" />
            </span>
            <span className="btn-copy">
              <span className="tt">Modul Pemantapan 2026 - 2027</span>
              <span className="chip">28 Topik</span>
            </span>
            <ChevronDown className="chev" aria-hidden="true" />
          </button>

          <div
            id="tka-modul-panel"
            className={`tka-accordion-panel${showModul ? " is-open" : ""}`}
            aria-hidden={!showModul}
          >
            <div className="tka-accordion-panel-inner">
              <div
                className="tka-menu-surface rounded-2xl overflow-hidden"
                style={menuSurfaceStyle}
              >
                <div className="px-2.5 py-2.5 flex flex-col gap-1">
                  {allTopics
                    .filter((topic) => routes[topic.name])
                    .map((topic, ti) => {
                      const path = routes[topic.name];
                      if (!path) return null;
                      const itemClassName = "tka-menu-item group flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-left transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:translate-y-0";
                      const itemContent = (
                        <>
                          <span
                            className="shrink-0 w-5 h-5 rounded-md flex items-center justify-center font-display font-bold text-[9px]"
                            style={menuNumberStyle}
                          >
                            {ti + 1}
                          </span>
                          <span
                            className="tka-menu-icon shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                            style={menuIconStyle}
                          >
                            {topic.emoji}
                          </span>
                          <span className="flex-1 font-body text-sm font-medium leading-snug text-white/80 group-hover:text-white transition-colors">
                            <span style={menuItemTextStyle}>{topic.name}</span>
                          </span>
                          <svg
                            className="w-3.5 h-3.5 shrink-0 transition-all duration-200 group-hover:translate-x-1"
                            style={menuItemArrowStyle}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </>
                      );
                      return isNativeApp ? (
                        <button
                          key={topic.name}
                          onClick={() => handleTopicClick(topic.name)}
                          className={itemClassName}
                          style={menuItemStyle}
                          onMouseEnter={handleMenuItemMouseEnter}
                          onMouseLeave={handleMenuItemMouseLeave}
                        >
                          {itemContent}
                        </button>
                      ) : (
                        <Link
                          key={topic.name}
                          to={path}
                          onClick={() => handleTopicClick(topic.name)}
                          className={`${itemClassName} no-underline`}
                          style={menuItemStyle}
                          onMouseEnter={handleMenuItemMouseEnter}
                          onMouseLeave={handleMenuItemMouseLeave}
                        >
                          {itemContent}
                        </Link>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Paket Latihan (toggle) ── */}
        <div
          className="mb-6 animate-slide-up"
          style={{ animationDelay: "0.10s" }}
        >
          <button
            onClick={() => {
              setShowPaket((value) => {
                const next = !value;
                sessionStorage.setItem("tka_showPaket", String(next));
                return next;
              });
              playPopSound();
            }}
            aria-expanded={showPaket}
            aria-controls="tka-prediksi-panel"
            className="btn btn-prediksi"
          >
            <span className="ic">
              <FileText aria-hidden="true" />
            </span>
            <span className="btn-copy">
              <span className="tt">PREDIKSI TKA MATEMATIKA 2026 - 2027</span>
              <span className="chip">10 Paket</span>
            </span>
            <ChevronDown className="chev" aria-hidden="true" />
          </button>

          <div
            id="tka-prediksi-panel"
            className={`tka-accordion-panel${showPaket ? " is-open" : ""}`}
            aria-hidden={!showPaket}
          >
            <div className="tka-accordion-panel-inner">
              <div
                className="tka-menu-surface rounded-2xl overflow-hidden"
                style={menuSurfaceStyle}
              >
                <div className="px-2.5 py-2.5 flex flex-col gap-1">
                  {packages.map((pkg) => {
                    const itemContent = (
                      <>
                      <span
                        className="shrink-0 w-5 h-5 rounded-md flex items-center justify-center font-display font-bold text-[9px]"
                        style={menuNumberStyle}
                      >
                        {pkg.id}
                      </span>
                      <span
                        className="tka-menu-icon shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                        style={menuIconStyle}
                      >
                        <FileText
                          className="w-4 h-4"
                          style={menuItemIconStyle}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="flex-1 min-w-0 font-body text-sm font-medium leading-snug">
                        <span className="block" style={menuItemTextStyle}>
                          {pkg.label}
                        </span>
                        <span
                          className="mt-0.5 block text-xs font-normal"
                          style={menuItemDetailStyle}
                        >
                          Jumlah Soal · {pkg.soal}
                        </span>
                      </span>
                      <ChevronRight
                        className="w-3.5 h-3.5 shrink-0 transition-all duration-200 group-hover:translate-x-1"
                        style={menuItemArrowStyle}
                        aria-hidden="true"
                      />
                      </>
                    );
                    const itemProps = {
                      id: `tka-prediction-package-${pkg.id}`,
                      onClick: () => handlePredictionClick(pkg),
                      style: menuItemStyle,
                      onMouseEnter: handleMenuItemMouseEnter,
                      onMouseLeave: handleMenuItemMouseLeave,
                    };
                    return isNativeApp ? (
                      <button
                        key={pkg.id}
                        {...itemProps}
                        className="tka-menu-item group flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-left transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
                      >
                        {itemContent}
                      </button>
                    ) : (
                      <Link
                        key={pkg.id}
                        to={pkg.path}
                        {...itemProps}
                        className="tka-menu-item group flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-left transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:translate-y-0 no-underline"
                      >
                        {itemContent}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Try Out resmi (mode ujian, toggle) ── */}
        <div
          className="mb-6 animate-slide-up"
          style={{ animationDelay: "0.15s" }}
        >
          <button
            onClick={() => {
              setShowTryOut((value) => {
                const next = !value;
                sessionStorage.setItem("tka_showTryOut", String(next));
                return next;
              });
              playPopSound();
            }}
            aria-expanded={showTryOut}
            aria-controls="tka-tryout-panel"
            className="btn btn-tryout"
          >
            <span className="ic">
              <ShieldCheck aria-hidden="true" />
            </span>
            <span className="btn-copy">
              <span className="tt">TRY OUT MATEMATIKA 2026 - 2027</span>
              <span className="chip">10 Paket</span>
            </span>
            <ChevronDown className="chev" aria-hidden="true" />
          </button>

          <div
            id="tka-tryout-panel"
            className={`tka-accordion-panel${showTryOut ? " is-open" : ""}`}
            aria-hidden={!showTryOut}
          >
            <div className="tka-accordion-panel-inner">
              <div
                className="tka-menu-surface rounded-2xl overflow-hidden"
                style={menuSurfaceStyle}
              >
                <div className="px-2.5 py-2.5 flex flex-col gap-1">
                  {tryOutPackages.map((pkg) => {
                    const itemContent = (
                      <>
                      <span
                        className="shrink-0 w-5 h-5 rounded-md flex items-center justify-center font-display font-bold text-[9px]"
                        style={menuNumberStyle}
                      >
                        {pkg.id}
                      </span>
                      <span
                        className="tka-menu-icon shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm"
                        style={menuIconStyle}
                      >
                        <ShieldCheck
                          className="w-4 h-4"
                          style={menuItemIconStyle}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="flex-1 min-w-0 font-body text-sm font-medium leading-snug">
                        <span className="block" style={menuItemTextStyle}>
                          {pkg.label}
                        </span>
                        <span
                          className="mt-0.5 block text-xs font-normal"
                          style={menuItemDetailStyle}
                        >
                          Simulasi ujian sesungguhnya · {pkg.soal} soal · Waktu{" "}
                          {pkg.waktu}
                        </span>
                      </span>
                      <ChevronRight
                        className="w-3.5 h-3.5 shrink-0 transition-all duration-200 group-hover:translate-x-1"
                        style={menuItemArrowStyle}
                        aria-hidden="true"
                      />
                      </>
                    );
                    const itemClassName = "tka-menu-item group flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-left transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:translate-y-0";
                    return isNativeApp ? (
                      <button
                        key={pkg.id}
                        onClick={() => handleTryOutClick(pkg)}
                        className={itemClassName}
                        style={menuItemStyle}
                        onMouseEnter={handleMenuItemMouseEnter}
                        onMouseLeave={handleMenuItemMouseLeave}
                      >
                        {itemContent}
                      </button>
                    ) : (
                      <Link
                        key={pkg.id}
                        to={pkg.path}
                        onClick={() => handleTryOutClick(pkg)}
                        className={`${itemClassName} no-underline`}
                        style={menuItemStyle}
                        onMouseEnter={handleMenuItemMouseEnter}
                        onMouseLeave={handleMenuItemMouseLeave}
                      >
                        {itemContent}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Soal TKA Asli 2025 ── */}
        <div
          className="mb-6 animate-slide-up"
          style={{ animationDelay: "0.20s" }}
        >
          {isNativeApp ? (
            <button
              onClick={() => {
                playPopSound();
                navigate("/smp/tka/soal-asli-2025");
              }}
              className="btn gold"
            >
              <span className="ic">
                <Trophy aria-hidden="true" />
              </span>
              <span className="gold-copy">
                <span className="tt gold-title">
                  SOAL DAN PEMBAHASAN TKA MATEMATIKA 2025 - 2026
                </span>
                <span className="gold-sub">
                  30 Soal · Soal Resmi · Tahun 2025 - 2026
                </span>
              </span>
              <span className="gold-badge">ASLI</span>
              <span className="gold-chevron">
                <ChevronRight aria-hidden="true" />
              </span>
            </button>
          ) : (
            <Link
              to="/smp/tka/soal-asli-2025"
              onClick={playPopSound}
              className="btn gold no-underline"
            >
              <span className="ic">
                <Trophy aria-hidden="true" />
              </span>
              <span className="gold-copy">
                <span className="tt gold-title">
                  SOAL DAN PEMBAHASAN TKA MATEMATIKA 2025 - 2026
                </span>
                <span className="gold-sub">
                  30 Soal · Soal Resmi · Tahun 2025 - 2026
                </span>
              </span>
              <span className="gold-badge">ASLI</span>
              <span className="gold-chevron">
                <ChevronRight aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => {
              playPopSound();
              navigate("/menu");
            }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            ← Kembali ke Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default TKAPage;
