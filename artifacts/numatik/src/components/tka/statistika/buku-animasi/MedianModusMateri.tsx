import { pickLang } from "@/lib/pickLang";
import { useState, useEffect } from "react";
import { BookOpen, Lightbulb, Calculator, Target, BarChart2 } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";

/* ─────────────────────────────────────────────────────────────
   SHARED HELPERS
───────────────────────────────────────────────────────────── */

/** Ordinal position label, e.g. "ke-5" / "#5" / "5番目" */
const ord = (i: number, language: Language): string =>
  language === "ms-MY" ? `ke-${i}` : language === "zh-CN" ? `第${i}个` : language === "ru" ? `№${i}` : language === "id" ? `ke-${i}` : language === "en" ? `#${i}` : `${i}番目`;

const levelLabels: Record<string, Record<Language, string>> = {
  MUDAH: { id: "MUDAH", en: "EASY", ja: "基本", "ms-MY": "MUDAH", "zh-CN": "简单", ru: "ЛЕГКО" },
  SEDANG: { id: "SEDANG", en: "MEDIUM", ja: "標準", "ms-MY": "SEDERHANA", "zh-CN": "中等", ru: "СРЕДНЕ" },
  SULIT: { id: "SULIT", en: "HARD", ja: "発展", "ms-MY": "SUKAR", "zh-CN": "困难", ru: "СЛОЖНО" },
  DIAGRAM: { id: "DIAGRAM", en: "CHART", ja: "グラフ", "ms-MY": "CARTA", "zh-CN": "图表", ru: "ДИАГРАММА" },
  "DIAGRAM BATANG": { id: "DIAGRAM BATANG", en: "BAR CHART", ja: "棒グラフ", "ms-MY": "CARTA PALANG", "zh-CN": "条形图", ru: "СТОЛБЧАТАЯ ДИАГРАММА" },
};
function levelLabel(level: string, language: Language): string {
  return levelLabels[level]?.[language] ?? level;
}

function stepLabel(i: number, language: Language): string {
  return language === "ms-MY" ? `Langkah ${i}:` : language === "zh-CN" ? `步骤${i}：` : language === "ru" ? `Шаг ${i}:` : language === "id" ? `Langkah ${i}:` : language === "en" ? `Step ${i}:` : `ステップ${i}：`;
}

/* ─── Animasi Interaktif Penentuan Median ─── */


/* ─── Animasi Interaktif Modus Data Tunggal ─── */


/* ─────────────────────────────────────────────────────────────
   PAGE-LEVEL TRANSLATIONS
───────────────────────────────────────────────────────────── */

const pageTrans = {
  id: {
    h1: "UKURAN PEMUSATAN DATA",
    h2: "Median & Modus",
    ctx: "Kelas 9 · Statistika · Materi Matematika",
    back: "← Kembali ke Statistika",
    contohLabel: "Contoh",
    pembahasan: "PEMBAHASAN:",
    langkah: "Langkah",
  },
  en: {
    h1: "MEASURES OF CENTRAL TENDENCY",
    h2: "Median & Mode",
    ctx: "Grade 9 · Statistics · Math Material",
    back: "← Back to Statistics",
    contohLabel: "Example",
    pembahasan: "SOLUTION:",
    langkah: "Step",
  },
  ja: {
    h1: "データの中心を示す尺度",
    h2: "中央値と最頻値",
    ctx: "中学3年・統計・数学教材",
    back: "← 統計に戻る",
    contohLabel: "例題",
    pembahasan: "解説：",
    langkah: "ステップ",
  }, "ms-MY": {
    h1: "UKURAN KECENDERUNGAN MEMUSAT",
    h2: "Median & Mod",
    ctx: "Gred 9 · Statistik · Bahan Matematik",
    back: "← Kembali ke Statistik",
    contohLabel: "Contoh",
    pembahasan: "HURAIAN:",
    langkah: "Langkah",
  }, "zh-CN": {
    h1: "集中趋势的度量",
    h2: "中位数与众数",
    ctx: "九年级 · 统计学 · 数学教材",
    back: "← 返回统计学",
    contohLabel: "例题",
    pembahasan: "解析：",
    langkah: "步骤",
  }, ru: {
    h1: "МЕРЫ ЦЕНТРАЛЬНОЙ ТЕНДЕНЦИИ",
    h2: "Медиана и мода",
    ctx: "9 класс · Статистика · Материал по математике",
    back: "← Назад к статистике",
    contohLabel: "Пример",
    pembahasan: "РАЗБОР:",
    langkah: "Шаг",
  },
} as const;

const sectionTitles = {
  id: {
    intro: "🌟 Median & Modus — Dua Saudara Rata-Rata",
    konsep1: "6. Median Data Tunggal (Jumlah Data Ganjil)",
    contoh1: "📝 Contoh Soal — Median Data Ganjil",
    konsep2: "7. Median Data Tunggal (Jumlah Data Genap)",
    contoh2: "📝 Contoh Soal — Median Data Tunggal (Genap)",
    konsep4: "8. Modus Data Tunggal",
    contoh4: "📝 Contoh Soal — Modus Data Tunggal",
    rangkuman: "🏁 Rangkuman Median & Modus",
  },
  en: {
    intro: "🌟 Median & Mode — Two Siblings of the Average",
    konsep1: "📘 Sub-Topic 1: Median of Single Data (Odd Count)",
    contoh1: "📝 Examples — Median with Odd Data",
    konsep2: "📘 Sub-Topic 2: Median of Single Data (Even Count)",
    contoh2: "📝 Examples — Median of Single Data (Even)",
    konsep4: "📘 Sub-Topic 4: Mode of Single Data",
    contoh4: "📝 Examples — Mode of Single Data",
    rangkuman: "🏁 Summary — Median & Mode",
  },
  ja: {
    intro: "🌟 中央値と最頻値 — 平均のふたごの兄弟",
    konsep1: "📘 サブトピック1：単一データの中央値（データ数が奇数）",
    contoh1: "📝 例題 — 奇数個のデータの中央値",
    konsep2: "📘 サブトピック2：単一データの中央値（データ数が偶数）",
    contoh2: "📝 例題 — 単一データの中央値（偶数）",
    konsep4: "📘 サブトピック4：単一データの最頻値",
    contoh4: "📝 例題 — 単一データの最頻値",
    rangkuman: "🏁 まとめ — 中央値と最頻値",
  }, "ms-MY": {
    intro: "🌟 Median & Mod — Dua Adik-beradik Purata",
    konsep1: "📘 Subtopik 1: Median Data Tunggal (Bilangan Ganjil)",
    contoh1: "📝 Contoh — Median bagi Data Ganjil",
    konsep2: "📘 Subtopik 2: Median Data Tunggal (Bilangan Genap)",
    contoh2: "📝 Contoh — Median Data Tunggal (Genap)",
    konsep4: "📘 Subtopik 4: Mod Data Tunggal",
    contoh4: "📝 Contoh — Mod Data Tunggal",
    rangkuman: "🏁 Ringkasan — Median & Mod",
  }, "zh-CN": {
    intro: "🌟 中位数与众数——平均数的两个“兄弟”",
    konsep1: "📘 子主题1：单个数据的中位数（数据个数为奇数）",
    contoh1: "📝 例题——奇数个数据的中位数",
    konsep2: "📘 子主题2：单个数据的中位数（数据个数为偶数）",
    contoh2: "📝 例题——单个数据的中位数（偶数）",
    konsep4: "📘 子主题4：单个数据的众数",
    contoh4: "📝 例题——单个数据的众数",
    rangkuman: "🏁 小结——中位数与众数",
  }, ru: {
    intro: "🌟 Медиана и мода — два «брата» среднего",
    konsep1: "📘 Подтема 1: медиана индивидуальных данных (нечётное количество)",
    contoh1: "📝 Примеры — медиана для нечётного количества данных",
    konsep2: "📘 Подтема 2: медиана индивидуальных данных (чётное количество)",
    contoh2: "📝 Примеры — медиана индивидуальных данных (чётное)",
    konsep4: "📘 Подтема 4: мода индивидуальных данных",
    contoh4: "📝 Примеры — мода индивидуальных данных",
    rangkuman: "🏁 Итоги — медиана и мода",
  },
} as const;

const introTrans = {
  id: {
    lead: "Selain rata-rata, ada dua ukuran pemusatan data lain yang sering digunakan:",
    medianDesc: "Nilai tengah setelah data diurutkan. Tidak terpengaruh nilai ekstrem.",
    medianNote: "Cocok untuk data yang ada nilai sangat besar/kecil.",
    modusDesc: "Nilai yang paling sering muncul dalam data. Bisa lebih dari satu.",
    modusNote: "Cocok untuk data kategori atau nilai terpopuler.",
    compareLabel: "Perbandingan singkat:",
    compareText: " Gaji 5 karyawan = 3, 3, 4, 5, 100 juta. Rata-rata = 23 juta (tidak representatif karena terpengaruh angka 100). Median = 4 juta (lebih representatif). Modus = 3 juta (paling sering muncul). 🚀",
  },
  en: {
    lead: "Besides the mean, there are two other commonly used measures of central tendency:",
    medianDesc: "The middle value once the data is sorted. Unaffected by extreme values.",
    medianNote: "Great for data containing a very large or very small value.",
    modusDesc: "The value that appears most often in the data. There can be more than one.",
    modusNote: "Great for categorical data or the most popular value.",
    compareLabel: "Quick comparison:",
    compareText: " Salaries of 5 employees = 3, 3, 4, 5, 100 million. Mean = 23 million (not representative, skewed by the 100). Median = 4 million (more representative). Mode = 3 million (appears most often). 🚀",
  },
  ja: {
    lead: "平均値のほかに、よく使われるデータの中心を示す尺度が2つあります：",
    medianDesc: "データを並べ替えたあとの中央の値。極端な値の影響を受けません。",
    medianNote: "非常に大きい・小さい値があるデータに向いています。",
    modusDesc: "データの中で最も頻繁に出現する値。複数ある場合もあります。",
    modusNote: "カテゴリーデータや最も人気のある値に向いています。",
    compareLabel: "簡単な比較：",
    compareText: " 5人の従業員の給料 = 300万、300万、400万、500万、1億円。平均 = 2300万円（1億円に引っ張られ、代表的ではない）。中央値 = 400万円（より代表的）。最頻値 = 300万円（最も多く出現）。🚀",
  }, "ms-MY": {
    lead: "Selain min, terdapat dua lagi ukuran kecenderungan memusat yang kerap digunakan:",
    medianDesc: "Nilai tengah selepas data disusun. Tidak dipengaruhi oleh nilai ekstrem.",
    medianNote: "Sesuai untuk data yang mengandungi satu nilai yang sangat besar atau sangat kecil.",
    modusDesc: "Nilai yang paling kerap muncul dalam data. Boleh lebih daripada satu.",
    modusNote: "Sesuai untuk data kategori atau nilai yang paling popular.",
    compareLabel: "Perbandingan pantas:",
    compareText: " Gaji 5 orang pekerja = 3, 3, 4, 5, 100 juta. Min = 23 juta (tidak mewakili, terpesong oleh 100). Median = 4 juta (lebih mewakili). Mod = 3 juta (paling kerap muncul). 🚀",
  }, "zh-CN": {
    lead: "除了平均数，还有两种常用的集中趋势度量：",
    medianDesc: "将数据排序后位于中间的数值。不受极端值影响。",
    medianNote: "非常适合含有特别大或特别小数值的数据。",
    modusDesc: "数据中出现次数最多的数值，可以不止一个。",
    modusNote: "非常适合分类数据或找出最受欢迎的数值。",
    compareLabel: "快速比较：",
    compareText: " 5名员工的工资分别为3、3、4、5、100（单位：百万）。平均数 = 23百万（不具代表性，被100拉高了）。中位数 = 4百万（更具代表性）。众数 = 3百万（出现次数最多）。🚀",
  }, ru: {
    lead: "Помимо среднего, есть ещё две часто используемые меры центральной тенденции:",
    medianDesc: "Значение посередине после упорядочивания данных. Не зависит от экстремальных значений.",
    medianNote: "Отлично подходит для данных с одним очень большим или очень малым значением.",
    modusDesc: "Значение, которое встречается в данных чаще всего. Их может быть несколько.",
    modusNote: "Отлично подходит для категориальных данных или самого популярного значения.",
    compareLabel: "Быстрое сравнение:",
    compareText: " Зарплаты 5 сотрудников = 3, 3, 4, 5, 100 млн. Среднее = 23 млн (не показательно, сдвинуто значением 100). Медиана = 4 млн (более показательно). Мода = 3 млн (встречается чаще всего). 🚀",
  },
} as const;

const konsep1Trans = {
  id: {
    heading: "🎯 Ringkasan Intisari",
    intro1: "Ketika banyak data (", intro2: ") adalah ", intro3: "bilangan ganjil", intro4: ", ada tepat satu nilai di posisi tengah setelah data diurutkan. Nilai inilah yang menjadi median.",
    rumusLabel: "Rumus posisi median (n ganjil)",
    rumusNote1: "Median = nilai data pada urutan ke-",
    illustTitle: "📌 Ilustrasi Median Data Ganjil (n = 7)",
    illustData: "Data terurut: 12, 15, 18, ",
    illustExplainA: " (ganjil) → posisi median = ",
    illustResultA: "Median = data urutan ke-4 = ",
    tipsLabel: "Langkah mencari median:",
    tipsText1: " (1) Urutkan data dari kecil ke besar. (2) Hitung banyak data (", tipsText2: "). (3) Jika ", tipsText3: " ganjil, median = data urutan ke-",
    tryLabel: "🎮 Coba Sendiri — Animasi Penentuan Median",
    tryDesc: "Masukkan data kamu sendiri dan lihat proses penentuan median secara visual, langkah demi langkah. Berlaku untuk n ganjil maupun genap!",
  },
  en: {
    heading: "🎯 Key Summary",
    intro1: "When the amount of data (", intro2: ") is an ", intro3: "odd number", intro4: ", there is exactly one value at the middle position once the data is sorted. That value becomes the median.",
    rumusLabel: "Median position formula (n odd)",
    rumusNote1: "Median = the value at position ",
    illustTitle: "📌 Illustration of an Odd-Data Median (n = 7)",
    illustData: "Sorted data: 12, 15, 18, ",
    illustExplainA: " (odd) → median position = ",
    illustResultA: "Median = the value at position 4 = ",
    tipsLabel: "Steps to find the median:",
    tipsText1: " (1) Sort the data from smallest to largest. (2) Count the amount of data (", tipsText2: "). (3) If ", tipsText3: " is odd, the median = the value at position ",
    tryLabel: "🎮 Try It Yourself — Median Animation",
    tryDesc: "Enter your own data and watch the median-finding process visually, step by step. Works for both odd and even n!",
  },
  ja: {
    heading: "🎯 要点まとめ",
    intro1: "データの個数（", intro2: "）が", intro3: "奇数", intro4: "のとき、データを並べ替えた後、中央の位置にちょうど1つの値があります。この値が中央値になります。",
    rumusLabel: "中央値の位置の公式（nが奇数）",
    rumusNote1: "中央値 = 順位が",
    illustTitle: "📌 奇数データの中央値の例（n = 7）",
    illustData: "並べ替えたデータ：12, 15, 18, ",
    illustExplainA: "（奇数）→ 中央値の位置 = ",
    illustResultA: "中央値 = 順位4番目の値 = ",
    tipsLabel: "中央値を求めるステップ：",
    tipsText1: "（1）データを小さい順に並べ替える。（2）データの個数（", tipsText2: "）を数える。（3）", tipsText3: "が奇数の場合、中央値 = 順位が",
    tryLabel: "🎮 自分で試そう — 中央値決定アニメーション",
    tryDesc: "自分のデータを入力して、中央値を求める過程を1ステップずつ視覚的に確認しましょう。nが奇数でも偶数でも使えます！",
  }, "ms-MY": {
    heading: "🎯 Ringkasan Utama",
    intro1: "Apabila bilangan data (", intro2: ") ialah ", intro3: "nombor ganjil", intro4: ", terdapat tepat satu nilai pada kedudukan tengah selepas data disusun. Nilai itu ialah median.",
    rumusLabel: "Rumus kedudukan median (n ganjil)",
    rumusNote1: "Median = nilai pada kedudukan ",
    illustTitle: "📌 Ilustrasi Median Data Ganjil (n = 7)",
    illustData: "Data tersusun: 12, 15, 18, ",
    illustExplainA: " (ganjil) → kedudukan median = ",
    illustResultA: "Median = nilai pada kedudukan 4 = ",
    tipsLabel: "Langkah mencari median:",
    tipsText1: " (1) Susun data dari terkecil ke terbesar. (2) Kira bilangan data (", tipsText2: "). (3) Jika ", tipsText3: " ialah ganjil, median = nilai pada kedudukan ",
    tryLabel: "🎮 Cuba Sendiri — Animasi Median",
    tryDesc: "Masukkan data anda sendiri dan saksikan proses mencari median secara visual, langkah demi langkah. Berfungsi untuk n ganjil mahupun genap!",
  }, "zh-CN": {
    heading: "🎯 要点概述",
    intro1: "当数据个数（", intro2: "）是", intro3: "奇数", intro4: "时，数据排序后正中间恰好有一个数值，这个数值就是中位数。",
    rumusLabel: "中位数位置公式（n 为奇数）",
    rumusNote1: "中位数 = 位置为 ",
    illustTitle: "📌 奇数个数据的中位数示意（n = 7）",
    illustData: "排序后的数据：12, 15, 18, ",
    illustExplainA: "（奇数）→ 中位数位置 = ",
    illustResultA: "中位数 = 第4个位置上的数值 = ",
    tipsLabel: "求中位数的步骤：",
    tipsText1: " (1) 把数据从小到大排序。(2) 数出数据个数（", tipsText2: "）。(3) 若 ", tipsText3: " 为奇数，则中位数 = 位置为 ",
    tryLabel: "🎮 亲自试试——中位数动画",
    tryDesc: "输入你自己的数据，一步一步直观地观察求中位数的过程。n 为奇数或偶数都适用！",
  }, ru: {
    heading: "🎯 Краткое содержание",
    intro1: "Когда количество данных (", intro2: ") — ", intro3: "нечётное число", intro4: ", после упорядочивания данных в середине находится ровно одно значение. Это значение и есть медиана.",
    rumusLabel: "Формула позиции медианы (n нечётное)",
    rumusNote1: "Медиана = значение на позиции ",
    illustTitle: "📌 Иллюстрация: медиана при нечётном количестве данных (n = 7)",
    illustData: "Упорядоченные данные: 12, 15, 18, ",
    illustExplainA: " (нечётное) → позиция медианы = ",
    illustResultA: "Медиана = значение на позиции 4 = ",
    tipsLabel: "Шаги для нахождения медианы:",
    tipsText1: " (1) Упорядочьте данные по возрастанию. (2) Посчитайте количество данных (", tipsText2: "). (3) Если ", tipsText3: " нечётное, медиана = значение на позиции ",
    tryLabel: "🎮 Попробуйте сами — анимация медианы",
    tryDesc: "Введите собственные данные и наглядно, шаг за шагом, проследите за поиском медианы. Работает и для нечётного, и для чётного n!",
  },
} as const;

const konsep2Trans = {
  id: {
    heading: "🎯 Ringkasan Intisari",
    intro1: "Ketika banyak data (", intro2: ") adalah ", intro3: "bilangan genap", intro4: ", tidak ada satu nilai tepat di tengah. Median diperoleh dengan merata-ratakan dua nilai yang berada di posisi tengah.",
    rumusLabel: "Rumus Median (n genap)",
    rumusNote1: "Median = rata-rata data urutan ke-", rumusNote2: " dan ke-",
    illustTitle: "📌 Ilustrasi Median Data Genap (n = 8)",
    illustData: "Data terurut: 10, 14, 18, ",
    illustExplainA: " (genap) → dua nilai tengah = ke-4 dan ke-5",
    compareTitle: "🔍 Perbandingan: Ganjil vs Genap",
    colKondisi: "Kondisi", colGanjil: "n Ganjil", colGenap: "n Genap",
    rowPosisi: "Posisi tengah", rowNilai: "Nilai median",
    rowNilai1: "1 nilai langsung", rowNilai2: "Rata-rata 2 nilai tengah",
    rowContoh9: "Contoh (n=9)", rowContoh10: "Contoh (n=10)",
    dataKe5: "data ke-5", rata2: "rata2 data ke-5 & ke-6",
    tipsLabel: "Tips cepat:",
    tipsText: " Selalu urutkan data terlebih dahulu! Ini adalah langkah paling sering terlupakan yang menyebabkan kesalahan dalam mencari median.",
  },
  en: {
    heading: "🎯 Key Summary",
    intro1: "When the amount of data (", intro2: ") is an ", intro3: "even number", intro4: ", there is no single value exactly in the middle. The median is found by averaging the two values at the middle positions.",
    rumusLabel: "Median formula (n even)",
    rumusNote1: "Median = the average of the values at position ", rumusNote2: " and ",
    illustTitle: "📌 Illustration of an Even-Data Median (n = 8)",
    illustData: "Sorted data: 10, 14, 18, ",
    illustExplainA: " (even) → the two middle values = positions 4 and 5",
    compareTitle: "🔍 Comparison: Odd vs Even",
    colKondisi: "Condition", colGanjil: "n Odd", colGenap: "n Even",
    rowPosisi: "Middle position", rowNilai: "Median value",
    rowNilai1: "1 value directly", rowNilai2: "Average of 2 middle values",
    rowContoh9: "Example (n=9)", rowContoh10: "Example (n=10)",
    dataKe5: "value at position 5", rata2: "average of values at positions 5 & 6",
    tipsLabel: "Quick tip:",
    tipsText: " Always sort the data first! This is the most commonly forgotten step, and skipping it causes errors when finding the median.",
  },
  ja: {
    heading: "🎯 要点まとめ",
    intro1: "データの個数（", intro2: "）が", intro3: "偶数", intro4: "のとき、ちょうど中央にある値は1つもありません。中央値は、中央の位置にある2つの値の平均を取って求めます。",
    rumusLabel: "中央値の公式（nが偶数）",
    rumusNote1: "中央値 = 順位が", rumusNote2: "番目と",
    illustTitle: "📌 偶数データの中央値の例（n = 8）",
    illustData: "並べ替えたデータ：10, 14, 18, ",
    illustExplainA: "（偶数）→ 中央の2つの値 = 4番目と5番目",
    compareTitle: "🔍 比較：奇数 vs 偶数",
    colKondisi: "条件", colGanjil: "nが奇数", colGenap: "nが偶数",
    rowPosisi: "中央の位置", rowNilai: "中央値",
    rowNilai1: "1つの値がそのまま", rowNilai2: "中央の2つの値の平均",
    rowContoh9: "例（n=9）", rowContoh10: "例（n=10）",
    dataKe5: "5番目の値", rata2: "5番目と6番目の値の平均",
    tipsLabel: "クイックヒント：",
    tipsText: " 必ず先にデータを並べ替えましょう！これは最も忘れられがちなステップで、中央値の計算ミスの原因になります。",
  }, "ms-MY": {
    heading: "🎯 Ringkasan Utama",
    intro1: "Apabila bilangan data (", intro2: ") ialah ", intro3: "nombor genap", intro4: ", tiada satu nilai pun yang tepat di tengah. Median diperoleh dengan mengambil purata dua nilai pada kedudukan tengah.",
    rumusLabel: "Rumus median (n genap)",
    rumusNote1: "Median = purata nilai pada kedudukan ", rumusNote2: " dan ",
    illustTitle: "📌 Ilustrasi Median Data Genap (n = 8)",
    illustData: "Data tersusun: 10, 14, 18, ",
    illustExplainA: " (genap) → dua nilai tengah = kedudukan 4 dan 5",
    compareTitle: "🔍 Perbandingan: Ganjil lwn Genap",
    colKondisi: "Keadaan", colGanjil: "n Ganjil", colGenap: "n Genap",
    rowPosisi: "Kedudukan tengah", rowNilai: "Nilai median",
    rowNilai1: "1 nilai terus", rowNilai2: "Purata 2 nilai tengah",
    rowContoh9: "Contoh (n=9)", rowContoh10: "Contoh (n=10)",
    dataKe5: "nilai pada kedudukan 5", rata2: "purata nilai pada kedudukan 5 & 6",
    tipsLabel: "Petua pantas:",
    tipsText: " Sentiasa susun data dahulu! Ini ialah langkah yang paling kerap dilupakan, dan mengabaikannya menyebabkan kesilapan semasa mencari median.",
  }, "zh-CN": {
    heading: "🎯 要点概述",
    intro1: "当数据个数（", intro2: "）是", intro3: "偶数", intro4: "时，正中间没有恰好一个数值。中位数要取中间两个位置上数值的平均数。",
    rumusLabel: "中位数公式（n 为偶数）",
    rumusNote1: "中位数 = 下列两个位置上数值的平均数：", rumusNote2: " 和 ",
    illustTitle: "📌 偶数个数据的中位数示意（n = 8）",
    illustData: "排序后的数据：10, 14, 18, ",
    illustExplainA: "（偶数）→ 中间两个数据 = 第4个和第5个位置",
    compareTitle: "🔍 比较：奇数与偶数",
    colKondisi: "条件", colGanjil: "n 为奇数", colGenap: "n 为偶数",
    rowPosisi: "中间位置", rowNilai: "中位数的值",
    rowNilai1: "直接取1个数值", rowNilai2: "取中间2个数值的平均数",
    rowContoh9: "示例 (n=9)", rowContoh10: "示例 (n=10)",
    dataKe5: "第5个位置的数值", rata2: "第5和第6个位置数值的平均数",
    tipsLabel: "小提示：",
    tipsText: " 一定要先对数据排序！这是最常被忘记的步骤，漏掉它会导致求中位数出错。",
  }, ru: {
    heading: "🎯 Краткое содержание",
    intro1: "Когда количество данных (", intro2: ") — ", intro3: "чётное число", intro4: ", ровно посередине нет ни одного значения. Медиану находят как среднее двух значений на средних позициях.",
    rumusLabel: "Формула медианы (n чётное)",
    rumusNote1: "Медиана = среднее значений на позициях ", rumusNote2: " и ",
    illustTitle: "📌 Иллюстрация: медиана при чётном количестве данных (n = 8)",
    illustData: "Упорядоченные данные: 10, 14, 18, ",
    illustExplainA: " (чётное) → два средних значения = позиции 4 и 5",
    compareTitle: "🔍 Сравнение: нечётное и чётное",
    colKondisi: "Условие", colGanjil: "n нечётное", colGenap: "n чётное",
    rowPosisi: "Средняя позиция", rowNilai: "Значение медианы",
    rowNilai1: "Сразу 1 значение", rowNilai2: "Среднее 2 средних значений",
    rowContoh9: "Пример (n=9)", rowContoh10: "Пример (n=10)",
    dataKe5: "значение на позиции 5", rata2: "среднее значений на позициях 5 и 6",
    tipsLabel: "Быстрый совет:",
    tipsText: " Всегда сначала упорядочивайте данные! Этот шаг чаще всего забывают, и его пропуск приводит к ошибкам при поиске медианы.",
  },
} as const;

const konsep4Trans = {
  id: {
    heading: "🎯 Ringkasan Intisari",
    intro1: "Modus", intro2: " adalah nilai yang paling sering muncul dalam sekumpulan data. Berbeda dengan rata-rata dan median, modus ", intro3: "tidak perlu mengurutkan data", intro4: " — cukup cari nilai yang frekuensinya terbesar.",
    uniLabel: "Unimodal", uniDesc: "Hanya satu nilai terbanyak", uniData: "Data: 2, 3, ", uniResult: "Modus = ",
    biLabel: "Bimodal", biDesc: "Dua nilai terbanyak (sama frekuensi)", biData: "Data: 2, ", biResultLabel: "Modus = ", biResult: "3 dan 5",
    noneLabel: "Tidak Memiliki Modus", noneDesc: "Semua nilai frekuensinya sama", noneData: "Data: 2, 3, 5, 7, 8, 9", noneResultLabel: "Modus = ", noneResult: "tidak ada",
    exampleTitle: "📌 Contoh Mencari Modus",
    exampleData: "Data: 4, 7, 2, 7, 9, 7, 3, 5, 7, 2, 4",
    exampleResultA: "Angka 7 muncul 4 kali → Modus = ",
    tipsLabel: "Tips:",
    tipsText: " Cara paling mudah mencari modus data tunggal adalah membuat tabel frekuensi sederhana, lalu lihat nilai mana yang frekuensinya paling tinggi.",
    tryLabel: "🎮 Coba Sendiri — Animasi Penentuan Modus",
    tryDesc: "Masukkan data kamu dan lihat proses penghitungan frekuensi secara visual — modus akan ditemukan otomatis!",
  },
  en: {
    heading: "🎯 Key Summary",
    intro1: "Mode", intro2: " is the value that appears most often in a set of data. Unlike the mean and median, finding the mode ", intro3: "does not require sorting the data", intro4: " — you just need to find the value with the highest frequency.",
    uniLabel: "Unimodal", uniDesc: "Only one most-frequent value", uniData: "Data: 2, 3, ", uniResult: "Mode = ",
    biLabel: "Bimodal", biDesc: "Two most-frequent values (equal frequency)", biData: "Data: 2, ", biResultLabel: "Mode = ", biResult: "3 and 5",
    noneLabel: "No Mode", noneDesc: "Every value has the same frequency", noneData: "Data: 2, 3, 5, 7, 8, 9", noneResultLabel: "Mode = ", noneResult: "none",
    exampleTitle: "📌 Example: Finding the Mode",
    exampleData: "Data: 4, 7, 2, 7, 9, 7, 3, 5, 7, 2, 4",
    exampleResultA: "The number 7 appears 4 times → Mode = ",
    tipsLabel: "Tip:",
    tipsText: " The easiest way to find the mode of single data is to make a simple frequency table, then see which value has the highest frequency.",
    tryLabel: "🎮 Try It Yourself — Mode Animation",
    tryDesc: "Enter your own data and watch the frequency-counting process visually — the mode will be found automatically!",
  },
  ja: {
    heading: "🎯 要点まとめ",
    intro1: "最頻値", intro2: "とは、データの集まりの中で最も頻繁に出現する値です。平均値や中央値と異なり、最頻値を求めるには", intro3: "データを並べ替える必要はありません", intro4: "。頻度が最も高い値を探すだけです。",
    uniLabel: "単峰性（ユニモーダル）", uniDesc: "最多の値がひとつだけ", uniData: "データ：2, 3, ", uniResult: "最頻値 = ",
    biLabel: "双峰性（バイモーダル）", biDesc: "最多の値が2つ（同じ頻度）", biData: "データ：2, ", biResultLabel: "最頻値 = ", biResult: "3と5",
    noneLabel: "最頻値なし", noneDesc: "すべての値の頻度が同じ", noneData: "データ：2, 3, 5, 7, 8, 9", noneResultLabel: "最頻値 = ", noneResult: "なし",
    exampleTitle: "📌 最頻値を求める例",
    exampleData: "データ：4, 7, 2, 7, 9, 7, 3, 5, 7, 2, 4",
    exampleResultA: "数字7が4回出現 → 最頻値 = ",
    tipsLabel: "ヒント：",
    tipsText: " 単一データの最頻値を求める最も簡単な方法は、簡単な度数表を作り、どの値の頻度が最も高いかを見ることです。",
    tryLabel: "🎮 自分で試そう — 最頻値決定アニメーション",
    tryDesc: "自分のデータを入力して、度数を数える過程を視覚的に確認しましょう — 最頻値が自動的に見つかります！",
  }, "ms-MY": {
    heading: "🎯 Ringkasan Utama",
    intro1: "Mod", intro2: " ialah nilai yang paling kerap muncul dalam satu set data. Tidak seperti min dan median, mencari mod ", intro3: "tidak memerlukan data disusun", intro4: " — anda hanya perlu mencari nilai yang mempunyai kekerapan tertinggi.",
    uniLabel: "Unimodal", uniDesc: "Hanya satu nilai yang paling kerap", uniData: "Data: 2, 3, ", uniResult: "Mod = ",
    biLabel: "Bimodal", biDesc: "Dua nilai yang paling kerap (kekerapan sama)", biData: "Data: 2, ", biResultLabel: "Mod = ", biResult: "3 dan 5",
    noneLabel: "Tiada Mod", noneDesc: "Setiap nilai mempunyai kekerapan yang sama", noneData: "Data: 2, 3, 5, 7, 8, 9", noneResultLabel: "Mod = ", noneResult: "tiada",
    exampleTitle: "📌 Contoh: Mencari Mod",
    exampleData: "Data: 4, 7, 2, 7, 9, 7, 3, 5, 7, 2, 4",
    exampleResultA: "Nombor 7 muncul 4 kali → Mod = ",
    tipsLabel: "Petua:",
    tipsText: " Cara paling mudah untuk mencari mod data tunggal ialah membina jadual kekerapan ringkas, kemudian lihat nilai mana yang mempunyai kekerapan tertinggi.",
    tryLabel: "🎮 Cuba Sendiri — Animasi Mod",
    tryDesc: "Masukkan data anda sendiri dan saksikan proses mengira kekerapan secara visual — mod akan ditemui secara automatik!",
  }, "zh-CN": {
    heading: "🎯 要点概述",
    intro1: "众数", intro2: "是一组数据中出现次数最多的数值。与平均数和中位数不同，求众数", intro3: "不需要对数据排序", intro4: "——只需找出频数最高的数值即可。",
    uniLabel: "单峰", uniDesc: "只有一个出现最多的数值", uniData: "数据：2, 3, ", uniResult: "众数 = ",
    biLabel: "双峰", biDesc: "有两个出现最多的数值（频数相同）", biData: "数据：2, ", biResultLabel: "众数 = ", biResult: "3和5",
    noneLabel: "无众数", noneDesc: "每个数值的频数都相同", noneData: "数据：2, 3, 5, 7, 8, 9", noneResultLabel: "众数 = ", noneResult: "无",
    exampleTitle: "📌 示例：求众数",
    exampleData: "数据：4, 7, 2, 7, 9, 7, 3, 5, 7, 2, 4",
    exampleResultA: "数字7出现4次 → 众数 = ",
    tipsLabel: "小提示：",
    tipsText: " 求单个数据的众数，最简单的办法是先列一张简单的频数表，再看哪个数值的频数最高。",
    tryLabel: "🎮 亲自试试——众数动画",
    tryDesc: "输入你自己的数据，直观地观察统计频数的过程——众数会自动找出来！",
  }, ru: {
    heading: "🎯 Краткое содержание",
    intro1: "Мода", intro2: " — это значение, которое встречается в наборе данных чаще всего. В отличие от среднего и медианы, для нахождения моды ", intro3: "не нужно упорядочивать данные", intro4: " — достаточно найти значение с наибольшей частотой.",
    uniLabel: "Унимодальные", uniDesc: "Только одно наиболее частое значение", uniData: "Данные: 2, 3, ", uniResult: "Мода = ",
    biLabel: "Бимодальные", biDesc: "Два наиболее частых значения (одинаковая частота)", biData: "Данные: 2, ", biResultLabel: "Мода = ", biResult: "3 и 5",
    noneLabel: "Моды нет", noneDesc: "У каждого значения одинаковая частота", noneData: "Данные: 2, 3, 5, 7, 8, 9", noneResultLabel: "Мода = ", noneResult: "нет",
    exampleTitle: "📌 Пример: нахождение моды",
    exampleData: "Данные: 4, 7, 2, 7, 9, 7, 3, 5, 7, 2, 4",
    exampleResultA: "Число 7 встречается 4 раза → мода = ",
    tipsLabel: "Совет:",
    tipsText: " Проще всего найти моду индивидуальных данных, составив простую таблицу частот, а затем посмотрев, у какого значения частота наибольшая.",
    tryLabel: "🎮 Попробуйте сами — анимация моды",
    tryDesc: "Введите собственные данные и наглядно проследите за подсчётом частот — мода найдётся автоматически!",
  },
} as const;

const rangkumanTrans = {
  id: {
    rumusTitle: "⭐ Rumus-Rumus Kunci Median & Modus",
    medianLabel: "MEDIAN", modusLabel: "MODUS",
    dataTunggalGanjil: "Data tunggal — n ganjil:",
    dataTunggalGenap: "Data tunggal — n genap:",
    dataBerkelompok: "Data berkelompok:",
    modusFreqText: "Nilai dengan frekuensi terbesar",
    colUkuran: "Ukuran", colRata: "Rata-rata", colMedian: "Median", colModus: "Modus",
    rowEkstrem: "Dipengaruhi nilai ekstrem?", rowUrut: "Perlu diurutkan?", rowSatu: "Selalu ada 1 nilai?",
    ya: "Ya", tidak: "Tidak", bisaLebih: "Bisa lebih dari 1",
    footerLabel: "Selamat! 🎉",
    footerText: " Kamu sudah menguasai Median dan Modus. Lanjutkan ke materi berikutnya: Ukuran Letak Data (Kuartil) untuk belajar cara membagi data menjadi bagian-bagian yang lebih detail! 🚀",
  },
  en: {
    rumusTitle: "⭐ Key Formulas — Median & Mode",
    medianLabel: "MEDIAN", modusLabel: "MODE",
    dataTunggalGanjil: "Single data — n odd:",
    dataTunggalGenap: "Single data — n even:",
    dataBerkelompok: "Grouped data:",
    modusFreqText: "The value with the highest frequency",
    colUkuran: "Measure", colRata: "Mean", colMedian: "Median", colModus: "Mode",
    rowEkstrem: "Affected by extreme values?", rowUrut: "Needs sorting?", rowSatu: "Always exactly 1 value?",
    ya: "Yes", tidak: "No", bisaLebih: "Can be more than 1",
    footerLabel: "Congratulations! 🎉",
    footerText: " You've mastered Median and Mode. Move on to the next topic: Measures of Position (Quartiles), to learn how to divide data into more detailed parts! 🚀",
  },
  ja: {
    rumusTitle: "⭐ 中央値と最頻値の重要な公式",
    medianLabel: "中央値", modusLabel: "最頻値",
    dataTunggalGanjil: "単一データ — nが奇数：",
    dataTunggalGenap: "単一データ — nが偶数：",
    dataBerkelompok: "グループデータ：",
    modusFreqText: "頻度が最も高い値",
    colUkuran: "尺度", colRata: "平均値", colMedian: "中央値", colModus: "最頻値",
    rowEkstrem: "極端な値の影響を受ける？", rowUrut: "並べ替えが必要？", rowSatu: "必ず1つの値になる？",
    ya: "はい", tidak: "いいえ", bisaLebih: "2つ以上になることがある",
    footerLabel: "おめでとうございます！🎉",
    footerText: " 中央値と最頻値を習得しました。次のトピック「位置の尺度（四分位数）」に進んで、データをさらに細かく分ける方法を学びましょう！🚀",
  }, "ms-MY": {
    rumusTitle: "⭐ Rumus Utama — Median & Mod",
    medianLabel: "MEDIAN", modusLabel: "MOD",
    dataTunggalGanjil: "Data tunggal — n ganjil:",
    dataTunggalGenap: "Data tunggal — n genap:",
    dataBerkelompok: "Data terkumpul:",
    modusFreqText: "Nilai dengan kekerapan tertinggi",
    colUkuran: "Ukuran", colRata: "Min", colMedian: "Median", colModus: "Mod",
    rowEkstrem: "Dipengaruhi nilai ekstrem?", rowUrut: "Perlu disusun?", rowSatu: "Sentiasa tepat 1 nilai?",
    ya: "Ya", tidak: "Tidak", bisaLebih: "Boleh lebih daripada 1",
    footerLabel: "Tahniah! 🎉",
    footerText: " Anda telah menguasai Median dan Mod. Teruskan ke topik seterusnya: Ukuran Kedudukan (Kuartil), untuk belajar cara membahagikan data kepada bahagian yang lebih terperinci! 🚀",
  }, "zh-CN": {
    rumusTitle: "⭐ 主要公式——中位数与众数",
    medianLabel: "中位数", modusLabel: "众数",
    dataTunggalGanjil: "单个数据——n 为奇数：",
    dataTunggalGenap: "单个数据——n 为偶数：",
    dataBerkelompok: "分组数据：",
    modusFreqText: "频数最高的数值",
    colUkuran: "度量", colRata: "平均数", colMedian: "中位数", colModus: "众数",
    rowEkstrem: "受极端值影响？", rowUrut: "需要排序？", rowSatu: "始终恰好是1个值？",
    ya: "是", tidak: "否", bisaLebih: "可以多于1个",
    footerLabel: "恭喜你！🎉",
    footerText: " 你已经掌握了中位数和众数。接下来学习下一个主题：位置的度量（四分位数），了解如何把数据划分得更细！🚀",
  }, ru: {
    rumusTitle: "⭐ Основные формулы — медиана и мода",
    medianLabel: "МЕДИАНА", modusLabel: "МОДА",
    dataTunggalGanjil: "Индивидуальные данные — n нечётное:",
    dataTunggalGenap: "Индивидуальные данные — n чётное:",
    dataBerkelompok: "Сгруппированные данные:",
    modusFreqText: "Значение с наибольшей частотой",
    colUkuran: "Мера", colRata: "Среднее", colMedian: "Медиана", colModus: "Мода",
    rowEkstrem: "Зависит от экстремальных значений?", rowUrut: "Нужно упорядочивание?", rowSatu: "Всегда ровно 1 значение?",
    ya: "Да", tidak: "Нет", bisaLebih: "Может быть больше 1",
    footerLabel: "Поздравляем! 🎉",
    footerText: " Вы освоили медиану и моду. Переходите к следующей теме: меры положения (квартили), чтобы научиться делить данные на более мелкие части! 🚀",
  },
} as const;

const rangkumanSectionTrans = {
  id: {
    judul: "Rangkuman — Median & Modus",
    subjudul: "Dua alternatif rata-rata yang lebih kuat saat data memiliki nilai ekstrem!",
    ringkasan: [
      { emoji: "⬆️", judul: "Median Data Ganjil", isi: "Urutkan data, lalu ambil nilai tepat di posisi tengah. Posisi tengah = (n+1)/2. Contoh: n=7, posisi median = data ke-4 setelah diurutkan." },
      { emoji: "🔀", judul: "Median Data Genap", isi: "Tidak ada satu nilai tepat di tengah. Median = rata-rata dua nilai tengah. Posisi = data ke-(n/2) dan data ke-(n/2 + 1) setelah diurutkan." },
      { emoji: "👑", judul: "Modus", isi: "Nilai yang paling sering muncul (frekuensi tertinggi). Data bisa tidak memiliki modus jika semua nilai berbeda muncul sama sering, memiliki 1 modus (unimodal), 2 modus (bimodal), atau lebih (multimodal)." },
      { emoji: "⚖️", judul: "Perbandingan Ketiganya", isi: "Mean terpengaruh outlier. Median tahan outlier. Modus paling mudah dicari. Distribusi normal: Mean = Median = Modus. Gunakan sesuai karakteristik data!" },
    ],
    rumus: [
      { label: "Median — n Ganjil", rumus: "\\text{Me} = x_{\\left(\\frac{n+1}{2}\\right)}" },
      { label: "Median — n Genap", rumus: "\\text{Me} = \\frac{x_{\\left(\\frac{n}{2}\\right)} + x_{\\left(\\frac{n}{2}+1\\right)}}{2}" },
    ],
    tips: [
      { emoji: "⚠️", teks: "WAJIB urutkan data dari terkecil ke terbesar SEBELUM mencari median! Median yang dicari dari data tidak terurut akan menghasilkan jawaban salah." },
      { emoji: "🎯", teks: "Modus tidak memerlukan pengurutan — cukup temukan nilai yang paling sering muncul. Jika ada dua nilai sama-sama paling sering, keduanya adalah modus." },
      { emoji: "🛡️", teks: "Median tidak terpengaruh outlier. Contoh: data gaji 10 karyawan dengan 1 bos bergaji sangat tinggi — gunakan median bukan mean agar lebih adil!" },
      { emoji: "💡", teks: "Pada distribusi unimodal yang mendekati bentuk lonceng, Mean > Median > Modus sering mengindikasikan kemencengan ke kanan, sedangkan Mean < Median < Modus sering mengindikasikan kemencengan ke kiri. Ini bukan aturan mutlak." },
    ],
    kesimpulan: "Median dan Modus adalah pasangan sempurna rata-rata yang tahan terhadap nilai ekstrem. Median dipakai di statistik pendapatan nasional dan survei perumahan. Modus dipakai untuk analisis preferensi konsumen, tren fashion, dan hasil pemilihan umum. Tiga ukuran, satu tujuan: memahami pusat data!",
  },
  en: {
    judul: "Summary — Median & Mode",
    subjudul: "Two alternatives to the mean that hold up better when data has extreme values!",
    ringkasan: [
      { emoji: "⬆️", judul: "Median of Odd Data", isi: "Sort the data, then take the value exactly at the middle position. Middle position = (n+1)/2. Example: n=7, the median position is the 4th value once sorted." },
      { emoji: "🔀", judul: "Median of Even Data", isi: "There's no single value exactly in the middle. Median = average of the two middle values. Positions = the (n/2)-th and (n/2 + 1)-th values once sorted." },
      { emoji: "👑", judul: "Mode", isi: "The value that appears most often (highest frequency). A dataset has no mode when all distinct values occur equally often; it may have 1 mode (unimodal), 2 modes (bimodal), or more (multimodal)." },
      { emoji: "⚖️", judul: "Comparing All Three", isi: "The mean is affected by outliers. The median resists outliers. The mode is the easiest to find. In a normal distribution: Mean = Median = Mode. Use whichever fits your data's characteristics!" },
    ],
    rumus: [
      { label: "Median — n Odd", rumus: "\\text{Me} = x_{\\left(\\frac{n+1}{2}\\right)}" },
      { label: "Median — n Even", rumus: "\\text{Me} = \\frac{x_{\\left(\\frac{n}{2}\\right)} + x_{\\left(\\frac{n}{2}+1\\right)}}{2}" },
    ],
    tips: [
      { emoji: "⚠️", teks: "You MUST sort the data from smallest to largest BEFORE finding the median! Finding the median from unsorted data will give a wrong answer." },
      { emoji: "🎯", teks: "The mode doesn't need sorting — just find the value that appears most often. If two values are tied for most frequent, both are modes." },
      { emoji: "🛡️", teks: "The median is unaffected by outliers. Example: the salaries of 10 employees with one boss earning an extremely high salary — use the median, not the mean, for fairness!" },
      { emoji: "💡", teks: "For a roughly bell-shaped, unimodal distribution, Mean > Median > Mode often indicates right skew, while Mean < Median < Mode often indicates left skew. This is a guideline, not a universal rule." },
    ],
    kesimpulan: "Median and Mode are the perfect pair of averages that resist extreme values. The median is used in national income statistics and housing surveys. The mode is used to analyze consumer preferences, fashion trends, and election results. Three measures, one goal: understanding the center of data!",
  },
  ja: {
    judul: "まとめ — 中央値と最頻値",
    subjudul: "データに極端な値があるときに、より頼りになる平均の代替指標！",
    ringkasan: [
      { emoji: "⬆️", judul: "奇数データの中央値", isi: "データを並べ替えて、ちょうど中央の位置にある値を取ります。中央の位置 = (n+1)/2。例：n=7のとき、並べ替えた後の4番目の値が中央値の位置です。" },
      { emoji: "🔀", judul: "偶数データの中央値", isi: "ちょうど中央にある値は1つもありません。中央値 = 中央の2つの値の平均。位置 = 並べ替えた後の(n/2)番目と(n/2 + 1)番目の値。" },
      { emoji: "👑", judul: "最頻値", isi: "最も頻繁に出現する値（頻度が最も高い）。異なる値がすべて同じ回数出現する場合、最頻値はありません。最頻値が1つ（単峰性）、2つ（双峰性）、またはそれ以上（多峰性）の場合もあります。" },
      { emoji: "⚖️", judul: "3つの比較", isi: "平均値は外れ値の影響を受けます。中央値は外れ値に強いです。最頻値は最も求めやすいです。正規分布では：平均値 = 中央値 = 最頻値。データの特徴に合わせて使い分けましょう！" },
    ],
    rumus: [
      { label: "中央値 — nが奇数", rumus: "\\text{Me} = x_{\\left(\\frac{n+1}{2}\\right)}" },
      { label: "中央値 — nが偶数", rumus: "\\text{Me} = \\frac{x_{\\left(\\frac{n}{2}\\right)} + x_{\\left(\\frac{n}{2}+1\\right)}}{2}" },
    ],
    tips: [
      { emoji: "⚠️", teks: "中央値を求める前に、必ずデータを小さい順から大きい順に並べ替えましょう！並べ替えていないデータから中央値を求めると、間違った答えになります。" },
      { emoji: "🎯", teks: "最頻値は並べ替えが不要です — 最も頻繁に出現する値を見つけるだけです。2つの値が同じ最多頻度なら、両方が最頻値になります。" },
      { emoji: "🛡️", teks: "中央値は外れ値の影響を受けません。例：10人の従業員の給料のうち1人の上司が非常に高い給料をもらっている場合 — 公平にするため、平均値ではなく中央値を使いましょう！" },
      { emoji: "💡", teks: "おおむね釣鐘型の単峰分布では、平均値 > 中央値 > 最頻値は右への歪み、平均値 < 中央値 < 最頻値は左への歪みを示すことが多いですが、普遍的な規則ではありません。" },
    ],
    kesimpulan: "中央値と最頻値は、極端な値に強い平均の完璧なペアです。中央値は国民所得の統計や住宅調査で使われます。最頻値は消費者の好みの分析、ファッションの流行、選挙結果の分析に使われます。3つの尺度、1つの目的：データの中心を理解すること！",
  }, "ms-MY": {
    judul: "Ringkasan — Median & Mod",
    subjudul: "Dua alternatif kepada min yang lebih tahan apabila data mempunyai nilai ekstrem!",
    ringkasan: [
      { emoji: "⬆️", judul: "Median Data Ganjil", isi: "Susun data, kemudian ambil nilai tepat pada kedudukan tengah. Kedudukan tengah = (n+1)/2. Contoh: n=7, kedudukan median ialah nilai ke-4 selepas data disusun." },
      { emoji: "🔀", judul: "Median Data Genap", isi: "Tiada satu nilai pun yang tepat di tengah. Median = purata dua nilai tengah. Kedudukan = nilai ke-(n/2) dan ke-(n/2 + 1) selepas data disusun." },
      { emoji: "👑", judul: "Mod", isi: "Nilai yang paling kerap muncul (kekerapan tertinggi). Data tidak mempunyai mod jika semua nilai yang berbeza muncul dengan kekerapan yang sama; data juga boleh mempunyai 1 mod (unimodal), 2 mod (bimodal), atau lebih (multimodal)." },
      { emoji: "⚖️", judul: "Membandingkan Ketiga-tiganya", isi: "Min dipengaruhi oleh data terpencil. Median tahan terhadap data terpencil. Mod paling mudah dicari. Dalam taburan normal: Min = Median = Mod. Gunakan yang sesuai dengan ciri data anda!" },
    ],
    rumus: [
      { label: "Median — n Ganjil", rumus: "\\text{Me} = x_{\\left(\\frac{n+1}{2}\\right)}" },
      { label: "Median — n Genap", rumus: "\\text{Me} = \\frac{x_{\\left(\\frac{n}{2}\\right)} + x_{\\left(\\frac{n}{2}+1\\right)}}{2}" },
    ],
    tips: [
      { emoji: "⚠️", teks: "Anda MESTI menyusun data dari terkecil ke terbesar SEBELUM mencari median! Mencari median daripada data yang belum disusun akan memberikan jawapan yang salah." },
      { emoji: "🎯", teks: "Mod tidak memerlukan data disusun — cari sahaja nilai yang paling kerap muncul. Jika dua nilai sama-sama paling kerap, kedua-duanya ialah mod." },
      { emoji: "🛡️", teks: "Median tidak dipengaruhi oleh data terpencil. Contoh: gaji 10 orang pekerja dengan seorang bos bergaji sangat tinggi — gunakan median, bukan min, supaya adil!" },
      { emoji: "💡", teks: "Bagi taburan unimodal yang hampir berbentuk loceng, Min > Median > Mod sering menandakan kecondongan ke kanan, manakala Min < Median < Mod sering menandakan kecondongan ke kiri. Ini panduan, bukan hukum mutlak." },
    ],
    kesimpulan: "Median dan Mod ialah pasangan purata yang sempurna dan tahan terhadap nilai ekstrem. Median digunakan dalam statistik pendapatan negara dan tinjauan perumahan. Mod digunakan untuk menganalisis citarasa pengguna, trend fesyen dan keputusan pilihan raya. Tiga ukuran, satu matlamat: memahami pusat data!",
  }, "zh-CN": {
    judul: "小结——中位数与众数",
    subjudul: "平均数的两个替代指标，在数据含有极端值时更稳健！",
    ringkasan: [
      { emoji: "⬆️", judul: "奇数个数据的中位数", isi: "先把数据排序，再取正中间位置上的数值。中间位置 = (n+1)/2。例如：n=7，中位数位置就是排序后的第4个数值。" },
      { emoji: "🔀", judul: "偶数个数据的中位数", isi: "正中间没有恰好一个数值。中位数 = 中间两个数值的平均数。位置 = 排序后的第 (n/2) 个和第 (n/2 + 1) 个数值。" },
      { emoji: "👑", judul: "众数", isi: "出现次数最多（频数最高）的数值。如果所有不同数值出现的次数都相同，则没有众数；也可能有1个众数（单峰）、2个众数（双峰）或更多（多峰）。" },
      { emoji: "⚖️", judul: "三者比较", isi: "平均数受离群值影响，中位数不受离群值影响，众数最容易找。在正态分布中：平均数 = 中位数 = 众数。请根据数据的特点选用合适的度量！" },
    ],
    rumus: [
      { label: "中位数——n 为奇数", rumus: "\\text{Me} = x_{\\left(\\frac{n+1}{2}\\right)}" },
      { label: "中位数——n 为偶数", rumus: "\\text{Me} = \\frac{x_{\\left(\\frac{n}{2}\\right)} + x_{\\left(\\frac{n}{2}+1\\right)}}{2}" },
    ],
    tips: [
      { emoji: "⚠️", teks: "求中位数之前，你必须先把数据从小到大排序！用没有排序的数据求中位数会得到错误的答案。" },
      { emoji: "🎯", teks: "求众数不需要排序——找出出现次数最多的数值即可。如果有两个数值并列出现最多，它们都是众数。" },
      { emoji: "🛡️", teks: "中位数不受离群值影响。例如：10名员工中有一位老板的工资极高——为了公平，应该用中位数而不是平均数！" },
      { emoji: "💡", teks: "对于近似钟形的单峰分布，平均数 > 中位数 > 众数通常表示右偏，平均数 < 中位数 < 众数通常表示左偏；这只是经验提示，并非普遍规律。" },
    ],
    kesimpulan: "中位数和众数是一对抗极端值的完美“平均数”。中位数用于全国收入统计和住房调查；众数用于分析消费者偏好、时尚趋势和选举结果。三种度量，一个目标：理解数据的中心！",
  }, ru: {
    judul: "Итоги — медиана и мода",
    subjudul: "Две альтернативы среднему, более устойчивые при наличии в данных экстремальных значений!",
    ringkasan: [
      { emoji: "⬆️", judul: "Медиана при нечётном количестве данных", isi: "Упорядочьте данные и возьмите значение ровно на средней позиции. Средняя позиция = (n+1)/2. Пример: при n=7 позиция медианы — 4-е значение после упорядочивания." },
      { emoji: "🔀", judul: "Медиана при чётном количестве данных", isi: "Ровно посередине нет ни одного значения. Медиана = среднее двух средних значений. Позиции — (n/2)-е и (n/2 + 1)-е значения после упорядочивания." },
      { emoji: "👑", judul: "Мода", isi: "Значение с наибольшей частотой. Если все различные значения встречаются одинаково часто, мода отсутствует. В данных может быть одна мода (унимодальное распределение), две (бимодальное) или больше (мультимодальное)." },
      { emoji: "⚖️", judul: "Сравнение всех трёх", isi: "На среднее влияют выбросы. Медиана к выбросам устойчива. Моду проще всего найти. При нормальном распределении: среднее = медиана = мода. Используйте то, что подходит характеру ваших данных!" },
    ],
    rumus: [
      { label: "Медиана — n нечётное", rumus: "\\text{Me} = x_{\\left(\\frac{n+1}{2}\\right)}" },
      { label: "Медиана — n чётное", rumus: "\\text{Me} = \\frac{x_{\\left(\\frac{n}{2}\\right)} + x_{\\left(\\frac{n}{2}+1\\right)}}{2}" },
    ],
    tips: [
      { emoji: "⚠️", teks: "Данные НУЖНО упорядочить по возрастанию ДО нахождения медианы! Если искать медиану по неупорядоченным данным, ответ будет неверным." },
      { emoji: "🎯", teks: "Для моды упорядочивание не нужно — просто найдите значение, которое встречается чаще всего. Если два значения делят первое место по частоте, обе являются модами." },
      { emoji: "🛡️", teks: "Медиана не зависит от выбросов. Пример: зарплаты 10 сотрудников, среди которых один начальник с очень высокой зарплатой — для справедливости используйте медиану, а не среднее!" },
      { emoji: "💡", teks: "Для приблизительно колоколообразного одномодального распределения среднее > медиана > мода часто указывает на правостороннюю асимметрию, а среднее < медиана < мода — на левостороннюю. Это ориентир, а не универсальное правило." },
    ],
    kesimpulan: "Медиана и мода — идеальная пара средних, устойчивых к экстремальным значениям. Медиана используется в статистике национальных доходов и обследованиях рынка жилья. Мода применяется для анализа предпочтений потребителей, модных тенденций и результатов выборов. Три меры, одна цель: понять центр данных!",
  },
} as const;

const MedianModusMateri = () => {
  const { language } = useLanguage();
  const pt = pickLang(pageTrans, language);
  const st = pickLang(sectionTitles, language);
  const it = pickLang(introTrans, language);
  const k1 = pickLang(konsep1Trans, language);
  const k2 = pickLang(konsep2Trans, language);
  const k4 = pickLang(konsep4Trans, language);
  const rt = pickLang(rangkumanTrans, language);
  const rst = pickLang(rangkumanSectionTrans, language);

  const SectionHeader = ({
    id, icon, iconColor, title,
  }: { id: string; icon: React.ReactNode; iconColor?: string; title: string }) => (
    <div className="w-full flex items-center px-5 py-4">
      <div className="flex items-center gap-3">
        <span className={iconColor}>{icon}</span>
        <span className="font-body font-semibold text-white">{title}</span>
      </div>
    </div>
  );

  return (
    <div className="relative w-full">
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-4">
        <div className="flex flex-col gap-4 animate-slide-up">

          {/* SUB-BAB 1: MEDIAN DATA TUNGGAL (JUMLAH GANJIL) */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<Target className="w-5 h-5" />} iconColor="text-purple-400" title={st.konsep1} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {k1.intro1}<InlineMath math="n" />{k1.intro2}<strong className="text-purple-300">{k1.intro3}</strong>{k1.intro4}
                  </p>
                  <div className="bg-slate-900/60 rounded-lg p-4 text-center space-y-2">
                    <p className="font-body text-xs text-white/50 mb-1">{k1.rumusLabel}</p>
                    <BlockMath math="\text{Me} = x_{\left(\frac{n+1}{2}\right)}" />
                    <p className="font-body text-xs text-white/50">
                      {k1.rumusNote1}<InlineMath math="\dfrac{n+1}{2}" />
                    </p>
                  </div>
                </div>

                {/* Visual median ganjil */}
                <div className="bg-slate-800/60 border border-purple-500/20 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-slate-300 mb-3 uppercase tracking-wide">{k1.illustTitle}</p>
                  <p className="font-body text-xs text-white/50 mb-3">{k1.illustData}<span className="text-purple-300 font-bold">21</span>, 25, 30, 35</p>
                  <div className="flex items-center justify-center gap-2 flex-wrap mb-3">
                    {[12,15,18,21,25,30,35].map((v,i) => (
                      <div key={i} className={`rounded-lg px-3 py-2 text-center border ${i === 3 ? "bg-purple-700/60 border-purple-400 ring-2 ring-purple-400" : "bg-slate-700/50 border-slate-600/40"}`}>
                        <p className={`font-bold text-sm ${i === 3 ? "text-purple-200" : "text-white/70"}`}>{v}</p>
                        <p className="text-white/30 text-xs">{ord(i+1, language)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-slate-900/50 rounded p-3 text-center">
                    <p className="font-body text-xs text-white/50 mb-1"><InlineMath math="n = 7" />{k1.illustExplainA}<InlineMath math="\frac{7+1}{2} = 4" /></p>
                    <p className="font-body text-sm text-purple-300 font-bold">{k1.illustResultA}<strong>21</strong></p>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{k1.tipsLabel}</strong>{k1.tipsText1}<InlineMath math="n" />{k1.tipsText2}<InlineMath math="n" />{k1.tipsText3}<InlineMath math="\frac{n+1}{2}" />.
                  </p>
                </div>

              </div>
            )}
          </div>

          {/* Contoh Soal Sub-Bab 1 */}


          {/* SUB-BAB 2: MEDIAN DATA TUNGGAL (JUMLAH GENAP) */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep2" icon={<Target className="w-5 h-5" />} iconColor="text-indigo-400" title={st.konsep2} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {k2.intro1}<InlineMath math="n" />{k2.intro2}<strong className="text-indigo-300">{k2.intro3}</strong>{k2.intro4}
                  </p>
                  <div className="bg-slate-900/60 rounded-lg p-4 text-center space-y-2">
                    <p className="font-body text-xs text-white/50 mb-1">{k2.rumusLabel}</p>
                    <BlockMath math="\text{Me} = \frac{x_{\left(\frac{n}{2}\right)} + x_{\left(\frac{n}{2}+1\right)}}{2}" />
                    <p className="font-body text-xs text-white/50">
                      {k2.rumusNote1}<InlineMath math="\frac{n}{2}" />{k2.rumusNote2}<InlineMath math="\frac{n}{2}+1" />
                    </p>
                  </div>
                </div>

                {/* Visual median genap */}
                <div className="bg-slate-800/60 border border-indigo-500/20 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-slate-300 mb-3 uppercase tracking-wide">{k2.illustTitle}</p>
                  <p className="font-body text-xs text-white/50 mb-3">{k2.illustData}<span className="text-indigo-300 font-bold">20</span>, <span className="text-indigo-300 font-bold">24</span>, 28, 32, 36</p>
                  <div className="flex items-center justify-center gap-2 flex-wrap mb-3">
                    {[10,14,18,20,24,28,32,36].map((v,i) => (
                      <div key={i} className={`rounded-lg px-3 py-2 text-center border ${(i===3||i===4) ? "bg-indigo-700/60 border-indigo-400 ring-2 ring-indigo-400" : "bg-slate-700/50 border-slate-600/40"}`}>
                        <p className={`font-bold text-sm ${(i===3||i===4) ? "text-indigo-200" : "text-white/70"}`}>{v}</p>
                        <p className="text-white/30 text-xs">{ord(i+1, language)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-slate-900/50 rounded p-3 text-center">
                    <p className="font-body text-xs text-white/50 mb-1"><InlineMath math="n = 8" />{k2.illustExplainA}</p>
                    <BlockMath math="\text{Me} = \frac{20 + 24}{2} = \frac{44}{2} = 22" />
                  </div>
                </div>

                {/* Tabel ringkas perbandingan */}
                <div className="bg-slate-800/60 border border-slate-600/40 rounded-xl overflow-hidden">
                  <div className="bg-slate-700/40 px-4 py-2">
                    <p className="font-body text-xs font-bold text-slate-200 uppercase tracking-wide">{k2.compareTitle}</p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body">
                      <thead><tr className="bg-slate-700/30">
                        <th className="px-3 py-2 text-left text-white/50">{k2.colKondisi}</th>
                        <th className="px-3 py-2 text-center text-purple-300 font-bold">{k2.colGanjil}</th>
                        <th className="px-3 py-2 text-center text-indigo-300 font-bold">{k2.colGenap}</th>
                      </tr></thead>
                      <tbody className="divide-y divide-slate-700/30">
                        <tr><td className="px-3 py-2 text-white/70">{k2.rowPosisi}</td><td className="px-3 py-2 text-center text-purple-300"><InlineMath math="\frac{n+1}{2}" /></td><td className="px-3 py-2 text-center text-indigo-300"><InlineMath math="\frac{n}{2}" /> {language === "ms-MY" ? "dan" : language === "zh-CN" ? "和" : language === "ru" ? "и" : language === "id" ? "dan" : language === "en" ? "and" : "と"} <InlineMath math="\frac{n}{2}+1" /></td></tr>
                        <tr><td className="px-3 py-2 text-white/70">{k2.rowNilai}</td><td className="px-3 py-2 text-center text-purple-300">{k2.rowNilai1}</td><td className="px-3 py-2 text-center text-indigo-300">{k2.rowNilai2}</td></tr>
                        <tr><td className="px-3 py-2 text-white/70">{k2.rowContoh9}</td><td className="px-3 py-2 text-center text-purple-300">{k2.dataKe5}</td><td className="px-3 py-2 text-center text-indigo-300">—</td></tr>
                        <tr><td className="px-3 py-2 text-white/70">{k2.rowContoh10}</td><td className="px-3 py-2 text-center text-purple-300">—</td><td className="px-3 py-2 text-center text-indigo-300">{k2.rata2}</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{k2.tipsLabel}</strong>{k2.tipsText}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Contoh Soal Sub-Bab 2 */}


          {/* SUB-BAB 4: MODUS DATA TUNGGAL */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep4" icon={<Target className="w-5 h-5" />} iconColor="text-orange-400" title={st.konsep4} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    <strong className="text-orange-300">{k4.intro1}</strong>{k4.intro2}<em>{k4.intro3}</em>{k4.intro4}
                  </p>
                </div>

                {/* Jenis-jenis modus */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-gradient-to-br from-orange-900/40 to-red-900/40 border border-orange-500/30 rounded-xl p-3">
                    <p className="font-body text-xs font-bold text-orange-300 mb-1">{k4.uniLabel}</p>
                    <p className="font-body text-xs text-white/60 mb-2">{k4.uniDesc}</p>
                    <p className="font-body text-xs text-white/80">{k4.uniData}<strong className="text-orange-300">5</strong>, <strong className="text-orange-300">5</strong>, 7, 8</p>
                    <p className="font-body text-xs text-orange-400 mt-1">{k4.uniResult}<strong>5</strong></p>
                  </div>
                  <div className="bg-gradient-to-br from-yellow-900/40 to-orange-900/40 border border-yellow-500/30 rounded-xl p-3">
                    <p className="font-body text-xs font-bold text-yellow-300 mb-1">{k4.biLabel}</p>
                    <p className="font-body text-xs text-white/60 mb-2">{k4.biDesc}</p>
                    <p className="font-body text-xs text-white/80">{k4.biData}<strong className="text-yellow-300">3</strong>, <strong className="text-yellow-300">3</strong>, <strong className="text-yellow-300">5</strong>, <strong className="text-yellow-300">5</strong>, 8</p>
                    <p className="font-body text-xs text-yellow-400 mt-1">{k4.biResultLabel}<strong>{k4.biResult}</strong></p>
                  </div>
                  <div className="bg-gradient-to-br from-slate-800/60 to-slate-700/40 border border-slate-600/30 rounded-xl p-3">
                    <p className="font-body text-xs font-bold text-slate-300 mb-1">{k4.noneLabel}</p>
                    <p className="font-body text-xs text-white/60 mb-2">{k4.noneDesc}</p>
                    <p className="font-body text-xs text-white/80">{k4.noneData}</p>
                    <p className="font-body text-xs text-slate-400 mt-1">{k4.noneResultLabel}<strong>{k4.noneResult}</strong></p>
                  </div>
                </div>

                {/* Visual modus */}
                <div className="bg-slate-800/60 border border-orange-500/20 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-slate-300 mb-3 uppercase tracking-wide">{k4.exampleTitle}</p>
                  <div className="space-y-3">
                    <div className="bg-slate-900/60 rounded-lg p-3">
                      <p className="font-body text-xs text-white/50 mb-2">{k4.exampleData}</p>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {[4,7,2,7,9,7,3,5,7,2,4].map((v,i) => (
                          <div key={i} className={`rounded-md px-2 py-1 text-xs font-bold ${v===7 ? "bg-orange-600/50 text-orange-200 ring-1 ring-orange-500" : "bg-slate-700/50 text-white/60"}`}>{v}</div>
                        ))}
                      </div>
                      <p className="font-body text-xs text-orange-300 font-semibold">{k4.exampleResultA}<strong>7</strong></p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{k4.tipsLabel}</strong>{k4.tipsText}
                  </p>
                </div>

              </div>
            )}
          </div>

          {/* Contoh Soal Sub-Bab 4 */}


          {/* RANGKUMAN */}


        </div>




      </div>
    </div>
  );
};

export default MedianModusMateri;
