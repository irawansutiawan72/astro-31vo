import { useLanguage } from "@/contexts/LanguageContext";
import MateriTopicPage from "@/components/MateriTopicPage";

const subtopicsId = [
  { label: "PENGANTAR STATISTIKA, PENGUMPULAN DATA DAN PENYAJIAN DATA", path: "/buku-animasi-matematika/statistika/pengantar", icon: "📚" },
  { label: "UKURAN PEMUSATAN DATA (RATA-RATA DAN RATA-RATA GABUNGAN)", path: "/buku-animasi-matematika/statistika/rata-rata", icon: "➕" },
  { label: "UKURAN PEMUSATAN DATA (MEDIAN DAN MODUS)", path: "/buku-animasi-matematika/statistika/median-modus", icon: "🎯" },
  { label: "UKURAN LETAK DATA (KUARTIL)", path: "/buku-animasi-matematika/statistika/kuartil", icon: "📐" },
  { label: "UKURAN PENYEBARAN DATA (JANGKAUAN, JANGKAUAN INTERKUARTIL, SIMPANGAN KUARTIL)", path: "/buku-animasi-matematika/statistika/penyebaran-data", icon: "📉" },
];

const subtopicsEn = [
  { label: "INTRODUCTION TO STATISTICS, DATA COLLECTION & PRESENTATION", path: "/buku-animasi-matematika/statistika/pengantar", icon: "📚" },
  { label: "MEASURES OF CENTRAL TENDENCY (MEAN & COMBINED MEAN)", path: "/buku-animasi-matematika/statistika/rata-rata", icon: "➕" },
  { label: "MEASURES OF CENTRAL TENDENCY (MEDIAN & MODE)", path: "/buku-animasi-matematika/statistika/median-modus", icon: "🎯" },
  { label: "MEASURES OF POSITION (QUARTILES)", path: "/buku-animasi-matematika/statistika/kuartil", icon: "📐" },
  { label: "MEASURES OF DISPERSION (RANGE, INTERQUARTILE RANGE, QUARTILE DEVIATION)", path: "/buku-animasi-matematika/statistika/penyebaran-data", icon: "📉" },
];

const subtopicsJa = [
  { label: "統計の導入、データ収集と提示", path: "/buku-animasi-matematika/statistika/pengantar", icon: "📚" },
  { label: "代表値（平均値・組み合わせ平均）", path: "/buku-animasi-matematika/statistika/rata-rata", icon: "➕" },
  { label: "代表値（中央値・最頻値）", path: "/buku-animasi-matematika/statistika/median-modus", icon: "🎯" },
  { label: "位置の尺度（四分位数）", path: "/buku-animasi-matematika/statistika/kuartil", icon: "📐" },
  { label: "散らばりの尺度（範囲・四分位範囲・四分位偏差）", path: "/buku-animasi-matematika/statistika/penyebaran-data", icon: "📉" },
];

const subtopicsMs = [
  { label: "PENGENALAN STATISTIK, PENGUMPULAN DATA DAN PEMBENTANGAN DATA", path: "/buku-animasi-matematika/statistika/pengantar", icon: "📚" },
  { label: "UKURAN KECENDERUNGAN MEMUSAT (MIN DAN MIN GABUNGAN)", path: "/buku-animasi-matematika/statistika/rata-rata", icon: "➕" },
  { label: "UKURAN KECENDERUNGAN MEMUSAT (MEDIAN DAN MOD)", path: "/buku-animasi-matematika/statistika/median-modus", icon: "🎯" },
  { label: "UKURAN KEDUDUKAN DATA (KUARTIL)", path: "/buku-animasi-matematika/statistika/kuartil", icon: "📐" },
  { label: "UKURAN SERAKAN DATA (JULAT, JULAT ANTARA KUARTIL, SISIHAN KUARTIL)", path: "/buku-animasi-matematika/statistika/penyebaran-data", icon: "📉" },
];

const subtopicsZh = [
  { label: "统计学入门、数据收集与数据呈现", path: "/buku-animasi-matematika/statistika/pengantar", icon: "📚" },
  { label: "集中趋势的度量（平均数与合并平均数）", path: "/buku-animasi-matematika/statistika/rata-rata", icon: "➕" },
  { label: "集中趋势的度量（中位数与众数）", path: "/buku-animasi-matematika/statistika/median-modus", icon: "🎯" },
  { label: "位置的度量（四分位数）", path: "/buku-animasi-matematika/statistika/kuartil", icon: "📐" },
  { label: "离散程度的度量（极差、四分位距、四分位偏差）", path: "/buku-animasi-matematika/statistika/penyebaran-data", icon: "📉" },
];

const subtopicsRu = [
  { label: "ВВЕДЕНИЕ В СТАТИСТИКУ, СБОР И ПРЕДСТАВЛЕНИЕ ДАННЫХ", path: "/buku-animasi-matematika/statistika/pengantar", icon: "📚" },
  { label: "МЕРЫ ЦЕНТРАЛЬНОЙ ТЕНДЕНЦИИ (СРЕДНЕЕ И ОБЪЕДИНЁННОЕ СРЕДНЕЕ)", path: "/buku-animasi-matematika/statistika/rata-rata", icon: "➕" },
  { label: "МЕРЫ ЦЕНТРАЛЬНОЙ ТЕНДЕНЦИИ (МЕДИАНА И МОДА)", path: "/buku-animasi-matematika/statistika/median-modus", icon: "🎯" },
  { label: "МЕРЫ ПОЛОЖЕНИЯ (КВАРТИЛИ)", path: "/buku-animasi-matematika/statistika/kuartil", icon: "📐" },
  { label: "МЕРЫ РАЗБРОСА (РАЗМАХ, МЕЖКВАРТИЛЬНЫЙ РАЗМАХ, КВАРТИЛЬНОЕ ОТКЛОНЕНИЕ)", path: "/buku-animasi-matematika/statistika/penyebaran-data", icon: "📉" },
];

const StatistikaPage = () => {
  const { language } = useLanguage();
  const subtopics =
    language === "ms-MY" ? subtopicsMs :
    language === "zh-CN" ? subtopicsZh :
    language === "ru" ? subtopicsRu :
    language === "en" ? subtopicsEn :
    language === "ja" ? subtopicsJa :
    subtopicsId;
  const title =
    language === "ms-MY" ? "STATISTIK" :
    language === "zh-CN" ? "统计学" :
    language === "ru" ? "СТАТИСТИКА" :
    language === "en" ? "STATISTICS" :
    language === "ja" ? "統計" :
    "STATISTIKA";
  const kelas =
    language === "ms-MY" ? "Gred 9" :
    language === "zh-CN" ? "九年级" :
    language === "ru" ? "9 класс" :
    language === "en" ? "Grade 9" :
    language === "ja" ? "中学3年" :
    "Kelas 9";
  const backLabel =
    language === "ms-MY" ? "Kembali ke Gred 9" :
    language === "zh-CN" ? "返回九年级" :
    language === "ru" ? "Назад к 9 классу" :
    language === "en" ? "Back to Grade 9" :
    language === "ja" ? "中学3年に戻る" :
    "Kembali ke Kelas 9";

  return (
    <MateriTopicPage
      title={title}
      emoji="📊"
      kelas={kelas}
      subtopics={subtopics}
      backPath="/buku-animasi-matematika/kelas-9"
      backLabel={backLabel}
      introSlug="statistika"
    />
  );
};

export default StatistikaPage;
