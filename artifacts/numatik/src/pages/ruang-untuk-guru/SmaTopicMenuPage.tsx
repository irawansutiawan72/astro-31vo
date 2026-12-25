import { useLayoutEffect } from "react";
import { Navigate, useNavigate, useParams, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, BookOpen, ClipboardList, GraduationCap } from "lucide-react";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import { getSmaTopicsForMode, type SmaLearningMode } from "@/data/smaTopics";
import {
  restoreSubmaterialScrollPosition,
  saveSubmaterialScrollPosition,
} from "@/lib/submaterialScrollPosition";

const BASE_PATH = "/sma";

const modeConfig: Record<SmaLearningMode, {
  title: string;
  subtitle: string;
  actionLabel: string;
  accentClass: string;
  icon: typeof BookOpen;
}> = {
  "buku-animasi": {
    title: "BUKU ANIMASI MATEMATIKA SMA",
    subtitle: "Pilih topik untuk melihat subtopik materi matematika SMA.",
    actionLabel: "PILIH TOPIK",
    accentClass: "text-primary",
    icon: BookOpen,
  },
  "tugas-latihan-mandiri": {
    title: "TUGAS-LATIHAN MANDIRI SMA",
    subtitle: "Pilih topik untuk melihat subtopik latihan matematika SMA.",
    actionLabel: "PILIH TOPIK",
    accentClass: "text-accent",
    icon: ClipboardList,
  },
  lkpd: {
    title: "LKPD MATEMATIKA SMA",
    subtitle: "Pilih materi untuk melihat submateri lembar kerja.",
    actionLabel: "PILIH MATERI",
    accentClass: "text-primary",
    icon: ClipboardList,
  },
};

const SmaTopicMenuPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const { mode: modeParam, topicSlug } = useParams<{ mode: string; topicSlug?: string }>();
  const mode =
    modeParam === "buku-animasi" || modeParam === "lkpd"
      ? modeParam
      : modeParam === "tugas-latihan-mandiri" || modeParam === "tugas-tugas-latihan-mandiri"
        ? "tugas-latihan-mandiri"
        : null;
  if (!mode) return <Navigate to={BASE_PATH} replace />;

  const config = modeConfig[mode];
  const Icon = config.icon;
  const topics = getSmaTopicsForMode(mode);
  const selectedTopic = topics.find((topic) => topic.slug === topicSlug);
  if (topicSlug && !selectedTopic) return <Navigate to={BASE_PATH} replace />;

  const availableItems = selectedTopic?.subtopics ?? topics;
  const isBookStyle = mode === "buku-animasi" || mode === "lkpd";
  const items =
    mode === "buku-animasi" && selectedTopic?.slug === "polinomial"
      ? availableItems.map((item) =>
          item.slug === "konsep-dasar-dan-operasi-polinomial"
            ? {
                ...item,
                title: "Konsep Dasar, Nilai Fungsi Polinomial, Polinomial Identik dan Faktor Dari Suatu Polinomial",
              }
            : item,
        )
      : mode === "buku-animasi" && selectedTopic?.slug === "peluang"
        ? availableItems
            .filter((item) => item.slug !== "komplemen-suatu-kejadian")
            .map((item) =>
              item.slug === "frekuensi-harapan"
                ? { ...item, title: "Frekuensi Harapan dan Komplemen Suatu Kejadian" }
                : item,
            )
        : availableItems;
  const heading = selectedTopic
    ? selectedTopic.title
    : mode === "lkpd"
      ? t("menu.smaLkpd.title")
      : config.title;
  const subtitle = selectedTopic
    ? mode === "lkpd"
      ? t("menu.smaLkpd.subtopicSubtitle")
      : `Pilih subtopik ${mode === "buku-animasi" ? "materi" : "latihan"} yang ingin dibuka.`
    : mode === "lkpd"
      ? t("menu.smaLkpd.subtitle")
      : config.subtitle;
  const lightThemeClassByTopic: Record<string, string> = {
    statistika: "animation-submaterial-route sma-statistika-route",
    "eksponen-dan-logaritma": "animation-submaterial-route sma-exponent-logarithm-route",
    "barisan-dan-deret": "animation-submaterial-route sma-barisan-deret-route",
    "vektor-dan-operasinya": "animation-submaterial-route sma-vektor-route",
    "geometri-analitik-vektor-dimensi-tiga": "animation-submaterial-route sma-vektor-route",
    "perbandingan-trigonometri": "animation-submaterial-route sma-trigonometry-route",
    "limit-dan-kontinuitas": "animation-submaterial-route sma-trigonometry-route",
    "sistem-persamaan-dan-pertidaksamaan-linear": "animation-submaterial-route sma-linear-systems-route",
  };
  const lightThemeRouteClass =
    isBookStyle && selectedTopic
      ? lightThemeClassByTopic[selectedTopic.slug] ?? ""
      : "";

  const handleClick = (path: string) => {
    playPopSound();
    if (pathname.startsWith("/sma/buku-animasi/") && path.startsWith(pathname + "/")) {
      saveSubmaterialScrollPosition(pathname);
    }
    navigate(path);
  };

  useLayoutEffect(() => {
    if (mode === "buku-animasi" && selectedTopic) {
      restoreSubmaterialScrollPosition(pathname);
    }
  }, [mode, pathname, selectedTopic]);

  return (
    <div className={`relative min-h-screen flex flex-col items-center overflow-hidden gradient-space ${lightThemeRouteClass}`}>
      <Starfield />
      <PageNavigation prevPath={selectedTopic ? `${BASE_PATH}/${mode}` : "/menu"} />
      <main className="relative z-10 max-w-3xl w-full px-4 py-10">
        <Icon className={`w-12 h-12 mx-auto mb-4 ${config.accentClass}`} />
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {heading}
        </h1>
        <p className="text-white/60 text-sm text-center mb-8 font-body">{subtitle}</p>

        <div className="flex flex-col gap-3 animate-slide-up">
          {items.map((item, i) => {
            const path = selectedTopic
              ? `${BASE_PATH}/${mode}/${selectedTopic.slug}/${item.slug}`
              : `${BASE_PATH}/${mode}/${item.slug}`;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => handleClick(path)}
                className="group flex items-center gap-4 bg-card/80 backdrop-blur border border-border rounded-xl px-5 py-4
                  hover:border-primary/60 transition-all duration-300 text-left animate-slide-up cursor-pointer"
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <Icon className={`w-5 h-5 shrink-0 ${config.accentClass} group-hover:scale-110 transition-transform`} />
                <span className="font-body text-sm text-white">{item.title}</span>
                <span className={`ml-auto text-xs font-display ${config.accentClass}`}>
                  {mode === "lkpd"
                    ? t(selectedTopic ? "menu.smaLkpd.open" : "menu.smaLkpd.chooseTopic")
                    : selectedTopic
                      ? "BUKA"
                      : config.actionLabel}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => handleClick(selectedTopic ? `${BASE_PATH}/${mode}` : "/menu")}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            <ArrowLeft className="w-4 h-4" />
            {mode === "lkpd"
              ? selectedTopic
                ? t("menu.smaLkpd.backToMaterials")
                : t("menu.backToHome")
              : selectedTopic
                ? "Kembali ke Daftar Topik"
                : "Kembali ke Beranda"}
          </button>
        </div>
      </main>
    </div>
  );
};

export default SmaTopicMenuPage;