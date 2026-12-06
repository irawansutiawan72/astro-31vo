import type { Language } from "@/contexts/LanguageContext";

const id = {
  title: "BANK SOAL BANGUN RUANG SISI DATAR",
  subtitle: "Kubus · Balok · Prisma · Limas",
  summary:
    "100 Soal · UN / TKA / HOTS / ANBK / Literasi Matematika · PG + MCMA + Benar/Salah · Dengan Pembahasan",
  filter: "Filter Soal",
  difficultyLabel: "Tingkat Kesulitan:",
  typeLabel: "Tipe Soal:",
  showing: "Menampilkan",
  of: "dari",
  questions: "soal",
  total: "Total:",
  back: "Kembali ke Bank Soal",
  difficulty: {
    Mudah: "Mudah",
    Sedang: "Sedang",
    Sulit: "Sulit",
  },
  type: {
    PG: "Pilihan Ganda",
    MCMA: "PG Kompleks MCMA",
    "Benar/Salah": "PG Kompleks B/S",
  },
  filters: {
    Semua: "Semua",
    PG: "PG",
  },
  card: {
    hideDiscussion: "Sembunyikan Pembahasan",
    showDiscussion: "Lihat Pembahasan",
    answer: "Jawaban",
    trueFalseCorrect: "Benar",
    trueFalseIncorrect: "Salah",
    concept: "Konsep & Trik",
    steps: "Step by Step Penyelesaian",
    tips: "Tips",
    conclusion: "Kesimpulan",
    defaultTip:
      "Kuasai konsep utama dan latih langkah penyelesaian secara berurutan. Verifikasi jawaban dengan substitusi kembali ke soal.",
    conclusionPrefix: "Jadi, jawaban yang tepat adalah",
    conclusionFallback: "lihat kunci jawaban di atas",
  },
};

type T = typeof id;

const en: T = {
  title: "FLAT-SIDED 3D SHAPE QUESTION BANK",
  subtitle: "Cube · Cuboid · Prism · Pyramid",
  summary:
    "100 Questions · UN / TKA / HOTS / ANBK / Mathematics Literacy · PG + MCMA + True/False · With Discussions",
  filter: "Filter Questions",
  difficultyLabel: "Difficulty:",
  typeLabel: "Question Type:",
  showing: "Showing",
  of: "of",
  questions: "questions",
  total: "Total:",
  back: "Back to Question Bank",
  difficulty: {
    Mudah: "Easy",
    Sedang: "Medium",
    Sulit: "Hard",
  },
  type: {
    PG: "Multiple Choice",
    MCMA: "Complex MCMA",
    "Benar/Salah": "Complex True/False",
  },
  filters: {
    Semua: "All",
    PG: "PG",
  },
  card: {
    hideDiscussion: "Hide Discussion",
    showDiscussion: "View Discussion",
    answer: "Answer",
    trueFalseCorrect: "True",
    trueFalseIncorrect: "False",
    concept: "Concept & Tips",
    steps: "Step-by-Step Solution",
    tips: "Tips",
    conclusion: "Conclusion",
    defaultTip:
      "Master the main concept and practice the solution steps in order. Verify the answer by substituting it back into the question.",
    conclusionPrefix: "Therefore, the correct answer is",
    conclusionFallback: "see the answer key above",
  },
};

const ja: T = {
  title: "平面で囲まれた立体 問題バンク",
  subtitle: "立方体 · 直方体 · 三角柱 · 四角錐",
  summary:
    "100問 · UN / TKA / HOTS / ANBK / 数学的リテラシー · 選択問題・複合問題・正誤問題 · 解説付き",
  filter: "問題を絞り込む",
  difficultyLabel: "難易度：",
  typeLabel: "問題形式：",
  showing: "表示中",
  of: "/",
  questions: "問",
  total: "合計：",
  back: "問題バンクに戻る",
  difficulty: { Mudah: "基本", Sedang: "標準", Sulit: "発展" },
  type: {
    PG: "選択問題",
    MCMA: "複合選択問題",
    "Benar/Salah": "正誤問題",
  },
  filters: { Semua: "すべて", PG: "選択問題" },
  card: {
    hideDiscussion: "解説を隠す",
    showDiscussion: "解説を見る",
    answer: "答え",
    trueFalseCorrect: "正しい",
    trueFalseIncorrect: "誤り",
    concept: "概念とヒント",
    steps: "ステップごとの解法",
    tips: "ヒント",
    conclusion: "結論",
    defaultTip:
      "主要な概念を理解し、解法を順番に練習してください。答えを問題に代入して確認しましょう。",
    conclusionPrefix: "したがって、正しい答えは",
    conclusionFallback: "上記の答えを参照",
  },
};

const msMY: T = {
  title: "BANK SOALAN BENTUK TIGA DIMENSI BERSISI DATAR",
  subtitle: "Kubus · Kuboid · Prisma · Piramid",
  summary:
    "100 Soalan · UN / TKA / HOTS / ANBK / Literasi Matematik · PG + MCMA + Betul/Salah · Dengan Pembahasan",
  filter: "Tapis Soalan",
  difficultyLabel: "Tahap Kesukaran:",
  typeLabel: "Jenis Soalan:",
  showing: "Memaparkan",
  of: "daripada",
  questions: "soalan",
  total: "Jumlah:",
  back: "Kembali ke Bank Soalan",
  difficulty: { Mudah: "Mudah", Sedang: "Sederhana", Sulit: "Sukar" },
  type: {
    PG: "Pilihan Ganda",
    MCMA: "PG Kompleks MCMA",
    "Benar/Salah": "PG Kompleks Betul/Salah",
  },
  filters: { Semua: "Semua", PG: "PG" },
  card: {
    hideDiscussion: "Sembunyikan Pembahasan",
    showDiscussion: "Lihat Pembahasan",
    answer: "Jawapan",
    trueFalseCorrect: "Betul",
    trueFalseIncorrect: "Salah",
    concept: "Konsep & Tips",
    steps: "Langkah demi Langkah Penyelesaian",
    tips: "Petua",
    conclusion: "Kesimpulan",
    defaultTip:
      "Kuasi konsep utama dan latih langkah penyelesaian secara berurutan. Sahkan jawapan dengan menggantikannya semula ke dalam soalan.",
    conclusionPrefix: "Jadi, jawapan yang betul ialah",
    conclusionFallback: "lihat kunci jawapan di atas",
  },
};

const zhCN: T = {
  title: "直面立体图形题库",
  subtitle: "正方体 · 长方体 · 棱柱 · 棱锥",
  summary:
    "100题 · UN / TKA / HOTS / ANBK / 数学素养 · 单选题 + 多选题 + 判断题 · 含解析",
  filter: "筛选题目",
  difficultyLabel: "难度：",
  typeLabel: "题型：",
  showing: "显示",
  of: "/",
  questions: "题",
  total: "总计：",
  back: "返回题库",
  difficulty: { Mudah: "简单", Sedang: "中等", Sulit: "困难" },
  type: {
    PG: "选择题",
    MCMA: "复杂多选题",
    "Benar/Salah": "复杂判断题",
  },
  filters: { Semua: "全部", PG: "选择题" },
  card: {
    hideDiscussion: "隐藏解析",
    showDiscussion: "查看解析",
    answer: "答案",
    trueFalseCorrect: "正确",
    trueFalseIncorrect: "错误",
    concept: "概念与技巧",
    steps: "逐步解题",
    tips: "提示",
    conclusion: "结论",
    defaultTip: "掌握主要概念并按顺序练习解题步骤。将答案代回题目进行验证。",
    conclusionPrefix: "因此，正确答案是",
    conclusionFallback: "请查看上面的答案",
  },
};

const ru: T = {
  title: "БАНК ЗАДАЧ ПО МНОГОГРАННИКАМ",
  subtitle: "Куб · Параллелепипед · Призма · Пирамида",
  summary:
    "100 задач · UN / TKA / HOTS / ANBK / математическая грамотность · выбор/множественный выбор/верно-неверно · с решениями",
  filter: "Фильтр задач",
  difficultyLabel: "Сложность:",
  typeLabel: "Тип задачи:",
  showing: "Показано",
  of: "из",
  questions: "задач",
  total: "Всего:",
  back: "Назад к банку задач",
  difficulty: { Mudah: "Лёгкий", Sedang: "Средний", Sulit: "Сложный" },
  type: {
    PG: "Выбор ответа",
    MCMA: "Множественный выбор",
    "Benar/Salah": "Верно/Неверно",
  },
  filters: { Semua: "Все", PG: "Выбор" },
  card: {
    hideDiscussion: "Скрыть решение",
    showDiscussion: "Показать решение",
    answer: "Ответ",
    trueFalseCorrect: "Верно",
    trueFalseIncorrect: "Неверно",
    concept: "Понятия и приём",
    steps: "Пошаговое решение",
    tips: "Совет",
    conclusion: "Вывод",
    defaultTip:
      "Освойте основной принцип и тренируйте шаги решения по порядку. Проверьте ответ, подставив его обратно в задачу.",
    conclusionPrefix: "Следовательно, правильный ответ:",
    conclusionFallback: "см. ключ ответа выше",
  },
};

export const BANGUN_RUANG_SISI_DATAR_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;
