import { useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Link, useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import Snowfall from "@/components/Snowfall";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, Gamepad2, ClipboardList } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import { useTheme } from "@/contexts/ThemeContext";
import { useTranslation } from "react-i18next";
import { useJenjang, type JenjangAktif } from "@/hooks/useJenjang";
import { resolveJenjangPath } from "@/lib/resolveJenjangPath";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import {
  SD_ANIMATED_BOOK_TOPICS,
  SD_ANIMATED_BOOK_TOPIC_ROUTES,
  SD_GRADE_2_CHAPTER_TRANSLATIONS,
  SD_GRADE_2_TOPIC_ROUTES,
  SD_GRADE_3_TOPIC_ROUTES,
  SD_GRADE_4_TOPIC_ROUTES,
  SD_GRADE_5_TOPIC_ROUTES,
  SD_GRADE_6_TOPIC_ROUTES,
} from "@/data/sdAnimatedBookTopics";

type MenuKind = "materi" | "latihan" | "game" | "lkpd";

const topics = [
  [7, "bilanganBulat", "Bilangan Bulat", "bilangan-bulat"],
  [7, "pecahan", "Bilangan Rasional / Pecahan", "bilangan-rasional"],
  [7, "aljabar", "Aljabar", "aljabar"],
  [
    7,
    "plsvPtlsv",
    "Persamaan dan Pertidaksamaan Linear Satu Variabel",
    "plsv-ptlsv",
  ],
  [7, "perbandingan", "Perbandingan", "perbandingan"],
  [7, "aritmetikaSosial", "Aritmetika Sosial", "aritmetika-sosial"],
  [7, "garisDanSudut", "Garis dan Sudut", "garis-dan-sudut"],
  [
    7,
    "segitigaDanSegiempat",
    "Segitiga dan Segiempat",
    "segitiga-dan-segiempat",
  ],
  [7, "himpunan", "Himpunan", "himpunan"],
  [8, "polaBilangan", "Pola Bilangan", "pola-bilangan"],
  [8, "koordinatKartesius", "Koordinat Cartesius", "koordinat-cartesius"],
  [8, "relasiFungsi", "Relasi dan Fungsi", "relasi-dan-fungsi"],
  [8, "spldv", "SPLDV", "spldv"],
  [8, "persamaanGarisLurus", "Persamaan Garis Lurus", "persamaan-garis-lurus"],
  [8, "teoremaPythagoras", "Teorema Pythagoras", "teorema-pythagoras"],
  [8, "lingkaran", "Lingkaran", "lingkaran"],
  [
    8,
    "garisSinggungLingkaran",
    "Garis Singgung Lingkaran",
    "garis-singgung-lingkaran",
  ],
  [
    8,
    "bangunRuangSisiDatar",
    "Bangun Ruang Sisi Datar",
    "bangun-ruang-sisi-datar",
  ],
  [9, "bilanganBerpangkat", "Bilangan Berpangkat", "bilangan-berpangkat"],
  [
    9,
    "kesebangunan",
    "Kesebangunan dan Kekongruenan",
    "kesebangunan-kekongruenan",
  ],
  [9, "transformasiGeometri", "Transformasi Geometri", "transformasi-geometri"],
  [
    9,
    "bangunRuangSisiLengkung",
    "Bangun Ruang Sisi Lengkung",
    "bangun-ruang-sisi-lengkung",
  ],
  [9, "statistika", "Statistika", "statistika"],
  [9, "peluang", "Peluang", "peluang"],
  [9, "persamaanKuadrat", "Persamaan Kuadrat", "persamaan-kuadrat"],
  [9, "fungsiKuadrat", "Fungsi Kuadrat", "fungsi-kuadrat"],
] as const;

export default function DirectTopicMenu({
  kind,
  jenjangOverride,
}: {
  kind: MenuKind;
  jenjangOverride?: JenjangAktif;
}) {
  const isNativeApp = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { theme } = useTheme();
  const [storedJenjang] = useJenjang();
  const jenjang = jenjangOverride ?? storedJenjang;
  const { language } = useLanguage();
  const [openSdChapters, setOpenSdChapters] = useState<Set<string>>(new Set());
  const grade2Chapters = pickLang(SD_GRADE_2_CHAPTER_TRANSLATIONS, language);
  const isSdAnimatedBook = kind === "materi" && jenjang === "sd";
  const isSdPractice = kind === "latihan" && jenjang === "sd";
  const isSdLkpd = kind === "lkpd" && jenjang === "sd";
  const isSdGame = kind === "game" && jenjang === "sd";
  const showSdHierarchy = isSdAnimatedBook || isSdPractice || isSdLkpd || isSdGame;
  const light = theme !== "dark" && theme !== "ocean";
  const base =
    kind === "materi"
      ? "/buku-animasi-matematika"
      : kind === "latihan"
        ? "/tugas-latihan-mandiri"
        : kind === "game"
          ? "/numatik-gamez"
          : "/lkpd";
  const resolvedBase = resolveJenjangPath(base, jenjang);
  const Icon =
    kind === "materi"
      ? BookOpen
      : kind === "latihan"
        ? ClipboardList
        : kind === "game"
          ? Gamepad2
          : ClipboardList;
  const title =
    kind === "materi"
      ? t("materiMatematika.title")
      : kind === "latihan"
        ? t("practice.title")
        : kind === "game"
          ? "NUMATIK GAMEZ"
          : "LKPD";
  const subtitle =
    kind === "materi"
      ? t("materiMatematika.topicSubtitle")
      : kind === "latihan"
        ? isSdPractice
          ? "Pilih kelas, bab, dan subtopik untuk berlatih."
          : t("practice.selectTopic")
        : isSdLkpd
          ? "Pilih kelas, bab, dan subtopik LKPD untuk mulai belajar."
          : isSdGame
            ? "Pilih kelas, bab, dan subtopik untuk memainkan game matematika."
            : "Pilih materi secara langsung.";
  const actionLabel =
    kind === "materi"
      ? t("materiMatematika.study")
      : kind === "latihan"
        ? t("practice.openButton")
        : "BUKA";
  const toggleSdChapter = (chapter: string) => {
    setOpenSdChapters((previous) => {
      const next = new Set(previous);
      if (next.has(chapter)) next.delete(chapter);
      else next.add(chapter);
      return next;
    });
  };
  return (
    <div
      className={`relative min-h-screen flex flex-col items-center overflow-hidden ${light && kind === "game" ? "gradient-snow" : "gradient-space"}`}
    >
      {light && kind === "game" ? <Snowfall /> : <Starfield />}
      <PageNavigation prevPath="/menu" />
      <main className="relative z-10 max-w-3xl w-full px-4 py-10">
        <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {title}
        </h1>
        <p
          className={`${light ? "text-slate-600" : "text-white/60"} text-sm text-center mb-8 font-body`}
        >
          {subtitle}
        </p>
        <div className="flex flex-col gap-3">
          {showSdHierarchy ? (
            <div className="space-y-6">
              <p className={`${light ? "text-slate-600" : "text-white/60"} text-center text-sm`}>
                {isSdLkpd
                  ? "Pilih kelas, bab, dan subtopik untuk membuka rangkuman serta LKPD interaktif."
                  : isSdPractice
                    ? "Pilih subtopik untuk memulai 10 soal latihan yang seru."
                    : isSdGame
                      ? "Setiap subtopik memiliki kuis game dan dua petualangan 3D dengan soal yang sesuai materi."
                      : "Pilih kelas dan submateri untuk mulai menjelajah matematika."}
              </p>
              {SD_ANIMATED_BOOK_TOPICS.map((gradeItem) => (
                <section key={gradeItem.grade} aria-labelledby={`sd-grade-${gradeItem.grade}`}>
                  <h2
                    id={`sd-grade-${gradeItem.grade}`}
                    className={`mb-3 text-lg font-bold ${light ? "text-slate-800" : "text-white"}`}
                  >
                    Kelas {gradeItem.grade}
                  </h2>
                  <div className="flex flex-col gap-3">
                    {(gradeItem.grade === 2 ? grade2Chapters : gradeItem.chapters).map((chapter, chapterIndex) => {
                        const isOpen = openSdChapters.has(chapter.title);
                        return (
                          <div key={chapter.title} className="flex flex-col gap-2">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleSdChapter(chapter.title)}
                              className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all ${light ? "border border-slate-200 bg-white/80 hover:border-cyan-300 hover:bg-cyan-50" : "border border-border bg-card/70 hover:border-primary/60"}`}
                            >
                              <BookOpen className="h-5 w-5 shrink-0 text-primary" />
                              <span className={`flex-1 font-body text-sm font-semibold ${light ? "text-slate-800" : "text-white"}`}>
                                {chapter.title}
                              </span>
                              <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] ${light ? "bg-slate-100 text-slate-500" : "bg-white/10 text-white/55"}`}>
                                {chapter.topics.length} submateri
                              </span>
                              <ChevronDown className={`h-4 w-4 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`} />
                            </button>
                            {isOpen && (
                              <div className="ml-3 flex flex-col gap-2 border-l pl-3">
                                {chapter.topics.map((topic, topicIndex) => {
                                  const bookTopicPath =
                                    gradeItem.grade === 2
                                      ? SD_GRADE_2_TOPIC_ROUTES[chapterIndex]?.[topicIndex]
                                      : gradeItem.grade === 1
                                        ? SD_ANIMATED_BOOK_TOPIC_ROUTES[topic]
                                        : gradeItem.grade === 3
                                          ? SD_GRADE_3_TOPIC_ROUTES[chapterIndex]?.[topicIndex]
                                          : gradeItem.grade === 4
                                            ? SD_GRADE_4_TOPIC_ROUTES[chapterIndex]?.[topicIndex]
                                            : gradeItem.grade === 5
                                              ? SD_GRADE_5_TOPIC_ROUTES[chapterIndex]?.[topicIndex]
                                              : gradeItem.grade === 6
                                                ? SD_GRADE_6_TOPIC_ROUTES[chapterIndex]?.[topicIndex]
                                                : undefined;
                                  const topicPath = isSdLkpd
                                    ? `/sd/lkpd/${gradeItem.grade}/${chapterIndex}/${topicIndex}`
                                    : isSdPractice
                                      ? `/sd/tugas-latihan-mandiri/${gradeItem.grade}/${chapterIndex}/${topicIndex}`
                                      : isSdGame
                                        ? `/sd/numatik-gamez/${gradeItem.grade}/${chapterIndex}/${topicIndex}`
                                        : bookTopicPath;
                                  const resolvedTopicPath = topicPath
                                    ? resolveJenjangPath(topicPath, jenjang)
                                    : undefined;
                                  const topicClassName = `group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left ${
                                    topicPath
                                        ? light
                                          ? "border border-cyan-200 bg-white hover:border-cyan-400 hover:bg-cyan-50"
                                          : "border border-primary/30 bg-card/70 hover:border-primary/60"
                                        : `opacity-60 cursor-not-allowed ${light ? "border border-slate-200 bg-slate-50" : "border border-white/10 bg-white/[0.04]"}`
                                  }`;
                                  const topicContent = (
                                    <>
                                        <span className={`h-2 w-2 shrink-0 rounded-full ${topicPath ? "bg-cyan-500" : light ? "bg-slate-300" : "bg-white/20"}`} />
                                        <span className={`flex-1 font-body text-xs leading-relaxed ${light ? "text-slate-700" : "text-white/75"}`}>
                                          {topic}
                                        </span>
                                        <span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold ${
                                          topicPath
                                            ? "bg-cyan-500/15 text-cyan-600"
                                            : light
                                              ? "bg-slate-100 text-slate-500"
                                              : "bg-white/10 text-white/55"
                                        }`}>
                                          {topicPath ? actionLabel : "Segera hadir"}
                                        </span>
                                    </>
                                  );
                                  return topicPath && !isNativeApp ? (
                                    <Link
                                        key={topic}
                                        to={resolvedTopicPath ?? topicPath}
                                        onClick={playPopSound}
                                        className={`${topicClassName} no-underline`}
                                    >
                                        {topicContent}
                                    </Link>
                                  ) : (
                                    <button
                                      key={topic}
                                      type="button"
                                      disabled={!topicPath}
                                      aria-disabled={!topicPath}
                                      onClick={() => {
                                        if (!topicPath) return;
                                        playPopSound();
                                        navigate(resolvedTopicPath ?? topicPath);
                                      }}
                                      className={topicClassName}
                                    >
                                      {topicContent}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                    })}
                  </div>
                </section>
              ))}
            </div>
          ) : topics.map(([grade, topicKey, label, slug]) => {
            const path = `${resolvedBase}/${slug}`;
            const topicLabel =
              kind === "materi" || kind === "latihan"
                ? t(`materiMatematika.topics.kelas${grade}.${topicKey}`)
                : label;
            const topicClassName = `group flex items-center gap-4 rounded-xl px-5 py-4 transition-all cursor-pointer text-left ${light ? "bg-white/90 border border-slate-200 shadow-sm hover:bg-cyan-50 hover:border-cyan-300" : "bg-card/80 backdrop-blur border border-border hover:border-primary/60"}`;
            const topicContent = (
              <>
                <Icon className="w-5 h-5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                <span
                  className={`font-body text-sm ${light ? "text-slate-800" : "text-white"}`}
                >
                  {topicLabel}
                </span>
                <span className="ml-auto text-xs text-primary font-display">
                  {actionLabel}
                </span>
              </>
            );
            return isNativeApp ? (
              <button
                key={slug}
                onClick={() => {
                  playPopSound();
                  navigate(path);
                }}
                className={topicClassName}
              >
                {topicContent}
              </button>
            ) : (
              <Link
                key={slug}
                to={path}
                onClick={playPopSound}
                className={`${topicClassName} no-underline`}
              >
                {topicContent}
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
