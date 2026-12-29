import { pickLang } from "@/lib/pickLang";
import { Calculator, Target, Database } from "lucide-react";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { RangkumanSection } from "@/components/RangkumanSection";
import { useLanguage } from "@/contexts/LanguageContext";

const PengantarStatistikaMateri = () => {
  const { language } = useLanguage();

  const t = {
    easy:       language === "ms-MY" ? "MUDAH" : language === "zh-CN" ? "简单" : language === "ru" ? "ЛЕГКО" : language === "id" ? "MUDAH"  : language === "en" ? "EASY"   : "基本",
    medium:     language === "ms-MY" ? "SEDERHANA" : language === "zh-CN" ? "中等" : language === "ru" ? "СРЕДНЕ" : language === "id" ? "SEDANG" : language === "en" ? "MEDIUM" : "標準",
    hard:       language === "ms-MY" ? "SUKAR" : language === "zh-CN" ? "困难" : language === "ru" ? "СЛОЖНО" : language === "id" ? "SULIT"  : language === "en" ? "HARD"   : "発展",
    example:    language === "ms-MY" ? "Contoh" : language === "zh-CN" ? "例题" : language === "ru" ? "Пример" : language === "id" ? "Contoh"        : language === "en" ? "Example"     : "例題",
    discussion: language === "ms-MY" ? "HURAIAN:" : language === "zh-CN" ? "解析：" : language === "ru" ? "РАЗБОР:" : language === "id" ? "PEMBAHASAN:"   : language === "en" ? "DISCUSSION:" : "解説：",
    total:      language === "ms-MY" ? "Jumlah" : language === "zh-CN" ? "合计" : language === "ru" ? "Итого" : language === "id" ? "Jumlah"    : language === "en" ? "Total"     : "合計",
    freq:       language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数",
    score:      language === "ms-MY" ? "Markah Ujian" : language === "zh-CN" ? "测验成绩" : language === "ru" ? "Балл за тест" : language === "id" ? "Nilai Ulangan" : language === "en" ? "Test Score" : "試験点数",
    students:   (n: number) => language === "ms-MY" ? `${n} pelajar` : language === "zh-CN" ? `${n}名学生` : language === "ru" ? `${n} ${n % 10 === 1 && n % 100 !== 11 ? "ученик" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "ученика" : "учеников"}` : language === "id" ? `${n} siswa` : language === "en" ? `${n} students` : `${n}人`,
    stem:       language === "ms-MY" ? "Batang" : language === "zh-CN" ? "茎" : language === "ru" ? "Стебель" : language === "id" ? "Batang" : language === "en" ? "Stem" : "茎",
    leaf:       language === "ms-MY" ? "Daun (sa)" : language === "zh-CN" ? "叶（个位）" : language === "ru" ? "Лист (единицы)" : language === "id" ? "Daun (satuan)" : language === "en" ? "Leaf (units)" : "葉（一の位）",
    mode:       language === "ms-MY" ? "Mod" : language === "zh-CN" ? "众数" : language === "ru" ? "Мода" : language === "id" ? "Modus" : language === "en" ? "Mode" : "最頻値",
  };

  const SectionHeader = ({
    icon, iconColor, title,
  }: { icon: React.ReactNode; iconColor?: string; title: string }) => (
    <div className="w-full flex items-center px-5 py-4">
      <div className="flex items-center gap-3">
        <span className={iconColor}>{icon}</span>
        <span className="font-body font-semibold text-white">{title}</span>
      </div>
    </div>
  );

  /* ── Rangkuman data per language ── */
  const rangkumanData = {
    id: {
      judul: "Rangkuman — Pengantar Statistika",
      subjudul: "Konsep dasar ilmu pengolahan data yang mengubah angka menjadi informasi!",
      ringkasan: [
        { emoji: "📚", judul: "Statistika vs Statistik", isi: "Statistika = ilmu yang mempelajari data. Statistik = nilai/angka hasil pengolahan data (contoh: rata-rata, median). Satu ilmu, satu angka!", bg: "bg-teal-900/50", border: "border-teal-500/40", textColor: "text-teal-200" },
        { emoji: "👥", judul: "Populasi vs Sampel", isi: "Populasi = seluruh objek penelitian. Sampel = sebagian populasi yang dipilih mewakili keseluruhan. Sensus = ambil seluruh populasi.", bg: "bg-cyan-900/50", border: "border-cyan-500/40", textColor: "text-cyan-200" },
        { emoji: "🔢", judul: "Jenis Data", isi: "Kualitatif = data kategori/kualitas (warna, nama, jenis). Kuantitatif = data angka yang bisa dihitung. Diskrit = bulat. Kontinu = bisa desimal.", bg: "bg-sky-900/50", border: "border-sky-500/40", textColor: "text-sky-200" },
        { emoji: "🗂️", judul: "Pengumpulan Data", isi: "Cara: wawancara, angket/kuesioner, observasi, dokumentasi. Pilih metode sesuai tujuan dan sumber data yang tersedia.", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      ],
      rumus: [
        { label: "Rumus Rata-Rata (preview)", rumus: "\\bar{x} = \\frac{\\sum x_i}{n}", bg: "bg-teal-900/60", border: "border-teal-400/40", labelColor: "text-teal-300" },
        { label: "Sampel dari Populasi", rumus: "n_{\\text{sampel}} = \\frac{\\%}{100} \\times N_{\\text{populasi}}", bg: "bg-cyan-900/60", border: "border-cyan-400/40", labelColor: "text-cyan-300" },
      ],
      tips: [
        { emoji: "💡", teks: "Cara mudah bedakan data: Tanya diri sendiri 'Apakah bisa dirata-rata?' Jika ya = kuantitatif. Jika tidak masuk akal (misal rata-rata golongan darah?) = kualitatif." },
        { emoji: "🎯", teks: "Sampel yang baik harus representatif (mewakili populasi) dan diambil secara acak agar tidak bias." },
        { emoji: "📊", teks: "Pilih penyajian sesuai tujuan: batang untuk perbandingan, garis untuk tren, lingkaran untuk proporsi, tabel untuk data detail." },
        { emoji: "🔍", teks: "Statistika digunakan di mana-mana: riset medis, survei politik, analisis bisnis, kecerdasan buatan, dan sains olahraga." },
      ],
      kesimpulan: "Statistika adalah ilmu yang mengubah data mentah menjadi informasi berharga. Mulai dari memahami istilah, jenis data, cara mengumpulkan, hingga cara menyajikan — semua langkah ini membentuk fondasi analisis data modern yang digunakan di setiap bidang ilmu!",
    },
    en: {
      judul: "Summary — Introduction to Statistics",
      subjudul: "The fundamental concepts of data science that turn numbers into information!",
      ringkasan: [
        { emoji: "📚", judul: "Statistics (field) vs Statistic (value)", isi: "Statistics = the science that studies data. Statistic = a value produced from processing data (e.g. mean, median). One is a field of study; one is a number!", bg: "bg-teal-900/50", border: "border-teal-500/40", textColor: "text-teal-200" },
        { emoji: "👥", judul: "Population vs Sample", isi: "Population = all objects in a study. Sample = a portion of the population chosen to represent the whole. Census = using the entire population.", bg: "bg-cyan-900/50", border: "border-cyan-500/40", textColor: "text-cyan-200" },
        { emoji: "🔢", judul: "Types of Data", isi: "Qualitative = category/descriptive data (colors, names, types). Quantitative = numerical data that can be computed. Discrete = whole numbers. Continuous = can be decimal.", bg: "bg-sky-900/50", border: "border-sky-500/40", textColor: "text-sky-200" },
        { emoji: "🗂️", judul: "Data Collection", isi: "Methods: interview, questionnaire/survey, observation, documentation. Choose the method that fits your goal and available data sources.", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      ],
      rumus: [
        { label: "Mean Formula (preview)", rumus: "\\bar{x} = \\frac{\\sum x_i}{n}", bg: "bg-teal-900/60", border: "border-teal-400/40", labelColor: "text-teal-300" },
        { label: "Sample from Population", rumus: "n_{\\text{sample}} = \\frac{\\%}{100} \\times N_{\\text{population}}", bg: "bg-cyan-900/60", border: "border-cyan-400/40", labelColor: "text-cyan-300" },
      ],
      tips: [
        { emoji: "💡", teks: "Easy way to distinguish data: Ask yourself 'Can this be averaged?' If yes = quantitative. If averaging doesn't make sense (e.g. average blood type?) = qualitative." },
        { emoji: "🎯", teks: "A good sample must be representative (of the population) and chosen randomly to avoid bias." },
        { emoji: "📊", teks: "Choose a presentation to fit your goal: bar chart for comparison, line chart for trends, pie chart for proportions, table for detailed data." },
        { emoji: "🔍", teks: "Statistics is used everywhere: medical research, political surveys, business analytics, artificial intelligence, and sports science." },
      ],
      kesimpulan: "Statistics is the science that turns raw data into valuable information. From understanding terminology, types of data, collection methods, to presentation formats — all these steps form the foundation of modern data analysis used in every field of study!",
    },
    ja: {
      judul: "まとめ — 統計学入門",
      subjudul: "数字を情報に変えるデータ処理の基本的な概念！",
      ringkasan: [
        { emoji: "📚", judul: "統計学 vs 統計量", isi: "統計学 = データを研究する学問。統計量 = データの処理から得られる値（例：平均値、中央値）。一方は学問分野、もう一方は数値！", bg: "bg-teal-900/50", border: "border-teal-500/40", textColor: "text-teal-200" },
        { emoji: "👥", judul: "母集団 vs 標本", isi: "母集団 = 研究対象のすべての要素。標本 = 全体を代表するために選ばれた母集団の一部。全数調査 = 母集団全体を使う。", bg: "bg-cyan-900/50", border: "border-cyan-500/40", textColor: "text-cyan-200" },
        { emoji: "🔢", judul: "データの種類", isi: "定性的 = カテゴリー・記述的データ（色、名前、種類）。定量的 = 計算できる数値データ。離散型 = 整数。連続型 = 小数になりうる。", bg: "bg-sky-900/50", border: "border-sky-500/40", textColor: "text-sky-200" },
        { emoji: "🗂️", judul: "データの収集", isi: "方法：インタビュー、アンケート/調査票、観察、文書調査。目的と利用可能なデータソースに合った方法を選ぶ。", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      ],
      rumus: [
        { label: "平均の公式（プレビュー）", rumus: "\\bar{x} = \\frac{\\sum x_i}{n}", bg: "bg-teal-900/60", border: "border-teal-400/40", labelColor: "text-teal-300" },
        { label: "母集団からの標本", rumus: "n_{\\text{sample}} = \\frac{\\%}{100} \\times N_{\\text{population}}", bg: "bg-cyan-900/60", border: "border-cyan-400/40", labelColor: "text-cyan-300" },
      ],
      tips: [
        { emoji: "💡", teks: "データを見分ける簡単な方法：「これを平均できるか？」と自問しましょう。はいなら = 定量的。平均を求めても意味がない場合（例：血液型の平均？）= 定性的。" },
        { emoji: "🎯", teks: "良い標本は代表性があり（母集団を代表している）、偏りを避けるためにランダムに選ばれる必要があります。" },
        { emoji: "📊", teks: "目的に合った提示形式を選びましょう：比較には棒グラフ、傾向には折れ線グラフ、割合には円グラフ、詳細なデータには表。" },
        { emoji: "🔍", teks: "統計学はいたるところで使われています：医学研究、政治調査、ビジネス分析、人工知能、スポーツ科学。" },
      ],
      kesimpulan: "統計学は生データを価値ある情報に変える学問です。用語の理解から、データの種類、収集方法、提示方法まで — これらすべての手順が、あらゆる学問分野で使われる現代的なデータ分析の基盤を形成しています！",
    },
    "ms-MY": {
      judul: "Ringkasan — Pengenalan Statistik",
      subjudul: "Konsep asas sains data yang mengubah nombor menjadi maklumat!",
      ringkasan: [
        { emoji: "📚", judul: "Statistik (bidang) lwn Nilai statistik", isi: "Statistik = ilmu yang mengkaji data. Nilai statistik = nilai yang diperoleh daripada pemprosesan data (cth. min, median). Yang satu ialah bidang ilmu; yang satu lagi ialah nombor!", bg: "bg-teal-900/50", border: "border-teal-500/40", textColor: "text-teal-200" },
        { emoji: "👥", judul: "Populasi lwn Sampel", isi: "Populasi = semua objek dalam sesuatu kajian. Sampel = sebahagian populasi yang dipilih untuk mewakili keseluruhan. Banci = menggunakan seluruh populasi.", bg: "bg-cyan-900/50", border: "border-cyan-500/40", textColor: "text-cyan-200" },
        { emoji: "🔢", judul: "Jenis Data", isi: "Kualitatif = data kategori/deskriptif (warna, nama, jenis). Kuantitatif = data berangka yang boleh dikira. Diskret = nombor bulat. Selanjar = boleh berupa perpuluhan.", bg: "bg-sky-900/50", border: "border-sky-500/40", textColor: "text-sky-200" },
        { emoji: "🗂️", judul: "Pengumpulan Data", isi: "Kaedah: temu bual, soal selidik/tinjauan, pemerhatian, dokumentasi. Pilih kaedah yang sesuai dengan tujuan dan sumber data yang ada.", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      ],
      rumus: [
        { label: "Rumus Min (pratonton)", rumus: "\\bar{x} = \\frac{\\sum x_i}{n}", bg: "bg-teal-900/60", border: "border-teal-400/40", labelColor: "text-teal-300" },
        { label: "Sampel daripada Populasi", rumus: "n_{\\text{sampel}} = \\frac{\\%}{100} \\times N_{\\text{populasi}}", bg: "bg-cyan-900/60", border: "border-cyan-400/40", labelColor: "text-cyan-300" },
      ],
      tips: [
        { emoji: "💡", teks: "Cara mudah membezakan data: Tanya diri sendiri 'Bolehkah ini dipuratakan?' Jika ya = kuantitatif. Jika memuratakan tidak masuk akal (cth. purata jenis darah?) = kualitatif." },
        { emoji: "🎯", teks: "Sampel yang baik mestilah mewakili (populasi) dan dipilih secara rawak untuk mengelakkan bias." },
        { emoji: "📊", teks: "Pilih pembentangan yang sesuai dengan tujuan: carta palang untuk perbandingan, carta garis untuk trend, carta pai untuk perkadaran, jadual untuk data terperinci." },
        { emoji: "🔍", teks: "Statistik digunakan di mana-mana: penyelidikan perubatan, tinjauan politik, analisis perniagaan, kecerdasan buatan, dan sains sukan." },
      ],
      kesimpulan: "Statistik ialah ilmu yang mengubah data mentah menjadi maklumat bernilai. Daripada memahami istilah, jenis data, kaedah pengumpulan, hingga format pembentangan — semua langkah ini membentuk asas analisis data moden yang digunakan dalam setiap bidang ilmu!",
    },
    "zh-CN": {
      judul: "小结——统计学入门",
      subjudul: "把数字变成信息的数据科学基本概念！",
      ringkasan: [
        { emoji: "📚", judul: "统计学（学科）与统计量（数值）", isi: "统计学 = 研究数据的科学。统计量 = 对数据进行处理后得到的数值（如平均数、中位数）。一个是学科，一个是数值！", bg: "bg-teal-900/50", border: "border-teal-500/40", textColor: "text-teal-200" },
        { emoji: "👥", judul: "总体与样本", isi: "总体 = 研究中的全部对象。样本 = 为代表整体而从总体中选出的一部分。普查 = 使用整个总体。", bg: "bg-cyan-900/50", border: "border-cyan-500/40", textColor: "text-cyan-200" },
        { emoji: "🔢", judul: "数据类型", isi: "定性 = 类别/描述性数据（颜色、姓名、类型）。定量 = 可以计算的数值数据。离散型 = 整数。连续型 = 可以是小数。", bg: "bg-sky-900/50", border: "border-sky-500/40", textColor: "text-sky-200" },
        { emoji: "🗂️", judul: "数据收集", isi: "方法：访谈、问卷调查、观察、文献资料。选择符合目标和可用数据来源的方法。", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      ],
      rumus: [
        { label: "平均数公式（预览）", rumus: "\\bar{x} = \\frac{\\sum x_i}{n}", bg: "bg-teal-900/60", border: "border-teal-400/40", labelColor: "text-teal-300" },
        { label: "从总体中抽取样本", rumus: "n_{\\text{样本}} = \\frac{\\%}{100} \\times N_{\\text{总体}}", bg: "bg-cyan-900/60", border: "border-cyan-400/40", labelColor: "text-cyan-300" },
      ],
      tips: [
        { emoji: "💡", teks: "区分数据的简便方法：问问自己“这能求平均数吗？”如果能 = 定量。如果求平均数没有意义（例如血型的平均数？）= 定性。" },
        { emoji: "🎯", teks: "好的样本必须具有代表性（代表总体），并且随机抽取以避免偏差。" },
        { emoji: "📊", teks: "根据目标选择呈现方式：比较用条形图，趋势用折线图，比例用扇形图，详细数据用表格。" },
        { emoji: "🔍", teks: "统计学应用无处不在：医学研究、政治调查、商业分析、人工智能和体育科学。" },
      ],
      kesimpulan: "统计学是把原始数据转化为有价值信息的科学。从理解术语、数据类型、收集方法，到呈现形式——所有这些步骤共同构成了现代数据分析的基础，而数据分析应用于每一个学科领域！",
    },
    ru: {
      judul: "Итоги — введение в статистику",
      subjudul: "Основные понятия науки о данных, превращающие числа в информацию!",
      ringkasan: [
        { emoji: "📚", judul: "Статистика (наука) и статистический показатель (значение)", isi: "Статистика = наука, изучающая данные. Статистический показатель = значение, полученное при обработке данных (например, среднее, медиана). Одно — область знаний, другое — число!", bg: "bg-teal-900/50", border: "border-teal-500/40", textColor: "text-teal-200" },
        { emoji: "👥", judul: "Генеральная совокупность и выборка", isi: "Генеральная совокупность = все объекты исследования. Выборка = часть совокупности, отобранная для представления целого. Перепись (сплошное наблюдение) = использование всей совокупности.", bg: "bg-cyan-900/50", border: "border-cyan-500/40", textColor: "text-cyan-200" },
        { emoji: "🔢", judul: "Типы данных", isi: "Качественные = категориальные/описательные данные (цвета, имена, типы). Количественные = числовые данные, с которыми можно выполнять вычисления. Дискретные = целые числа. Непрерывные = могут быть десятичными.", bg: "bg-sky-900/50", border: "border-sky-500/40", textColor: "text-sky-200" },
        { emoji: "🗂️", judul: "Сбор данных", isi: "Методы: интервью, анкетирование/опрос, наблюдение, анализ документов. Выбирайте метод, подходящий для вашей цели и доступных источников данных.", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      ],
      rumus: [
        { label: "Формула среднего (предварительный просмотр)", rumus: "\\bar{x} = \\frac{\\sum x_i}{n}", bg: "bg-teal-900/60", border: "border-teal-400/40", labelColor: "text-teal-300" },
        { label: "Выборка из генеральной совокупности", rumus: "n_{\\text{выб}} = \\frac{\\%}{100} \\times N_{\\text{ген}}", bg: "bg-cyan-900/60", border: "border-cyan-400/40", labelColor: "text-cyan-300" },
      ],
      tips: [
        { emoji: "💡", teks: "Простой способ различать данные: спросите себя: «Можно ли это усреднить?» Если да — количественные. Если среднее не имеет смысла (например, средняя группа крови?) — качественные." },
        { emoji: "🎯", teks: "Хорошая выборка должна быть репрезентативной (представлять совокупность) и выбираться случайно, чтобы избежать смещения." },
        { emoji: "📊", teks: "Выбирайте способ представления по цели: столбчатая диаграмма — для сравнения, линейный график — для тенденций, круговая диаграмма — для долей, таблица — для подробных данных." },
        { emoji: "🔍", teks: "Статистика применяется повсюду: в медицинских исследованиях, политических опросах, бизнес-аналитике, искусственном интеллекте и спортивной науке." },
      ],
      kesimpulan: "Статистика — это наука, превращающая сырые данные в ценную информацию. От понимания терминов, типов данных и методов сбора до способов представления — все эти шаги составляют основу современного анализа данных, который применяется во всех областях знаний!",
    },
  };
  const rst = pickLang(rangkumanData, language);

  /* ── Chart data (language-neutral numbers) ── */
  const DATA = [
    { nilai: 50,  f: 2,  pct: "6,7%",  deg: "24°",  color: "#818cf8", turus: "||" },
    { nilai: 60,  f: 5,  pct: "16,7%", deg: "60°",  color: "#22d3ee", turus: "||||" },
    { nilai: 70,  f: 10, pct: "33,3%", deg: "120°", color: "#22c55e", turus: "|||| |||||" },
    { nilai: 80,  f: 8,  pct: "26,7%", deg: "96°",  color: "#f59e0b", turus: "|||| |||" },
    { nilai: 90,  f: 4,  pct: "13,3%", deg: "48°",  color: "#f472b6", turus: "||||" },
    { nilai: 100, f: 1,  pct: "3,3%",  deg: "12°",  color: "#f87171", turus: "|" },
  ];
  const barXs = [45, 88, 131, 174, 217, 260];
  const bw = 28;
  const scaleY = (f: number) => 140 - (f / 12) * 115;

  /* Pie chart */
  const cx = 108, cy = 88, r = 72;
  const toXY = (angleDeg: number) => ({
    x: cx + r * Math.sin(angleDeg * Math.PI / 180),
    y: cy - r * Math.cos(angleDeg * Math.PI / 180),
  });
  let cumAngle = 0;
  const slices = DATA.map(d => {
    const startAngle = cumAngle;
    const sweep = (d.f / 30) * 360;
    cumAngle += sweep;
    const p1 = toXY(startAngle);
    const p2 = toXY(cumAngle);
    const largeArc = sweep > 180 ? 1 : 0;
    return { ...d, p1, p2, largeArc };
  });

  return (
    <div className="relative w-full">
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-4">




        <div className="flex flex-col gap-4 animate-slide-up">











          {/* ===== SUB-BAB 3: PENYAJIAN DATA ===== */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Target className="w-5 h-5" />} iconColor="text-cyan-400"
              title={language === "ms-MY" ? "📘 Bab 3: Kaedah Pembentangan Data" : language === "zh-CN" ? "📘 第3章：数据的呈现方式" : language === "ru" ? "📘 Глава 3: Способы представления данных" : language === "id" ? "📘 Sub-Bab 3: Cara-Cara Menyajikan Data" : language === "en" ? "📘 Chapter 3: Methods of Data Presentation" : "📘 第3節：データの提示方法"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 space-y-2">
                <p className="font-body text-sm font-semibold text-cyan-300">🎯 {language === "ms-MY" ? "Ringkasan Utama" : language === "zh-CN" ? "要点概述" : language === "ru" ? "Краткое содержание" : language === "id" ? "Ringkasan Intisari" : language === "en" ? "Key Summary" : "要点まとめ"}</p>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "ms-MY" ? <>Selepas data dikumpulkan, langkah seterusnya ialah <strong className="text-cyan-300">membentangkan data</strong> supaya mudah dibaca dan difahami. Terdapat beberapa format biasa untuk pembentangan data:</> : language === "zh-CN" ? <>数据收集完毕后，下一步是<strong className="text-cyan-300">呈现数据</strong>，使其便于阅读和理解。数据呈现有几种常见的形式：</> : language === "ru" ? <>После сбора данных следующий шаг — <strong className="text-cyan-300">представить данные</strong> так, чтобы их было легко читать и понимать. Есть несколько распространённых форматов представления данных:</> : language === "id" ? <>Setelah data dikumpulkan, langkah berikutnya adalah <strong className="text-cyan-300">menyajikan data</strong> agar mudah dibaca dan dipahami. Ada beberapa bentuk penyajian data yang umum digunakan:</>
                  : language === "en" ? <>After data is collected, the next step is to <strong className="text-cyan-300">present the data</strong> so it is easy to read and understand. There are several common formats for data presentation:</>
                  : <>データが収集されたら、次のステップはデータを読みやすく理解しやすい形で<strong className="text-cyan-300">提示</strong>することです。一般的に使われるデータ提示形式がいくつかあります：</>}
                </p>
              </div>

              {(() => {
                const maxF = 10;
                const pts: [number, number][] = DATA.map((d, i) => [barXs[i] + bw / 2, scaleY(d.f)]);
                const polyline = pts.map(p => p.join(",")).join(" ");
                const area = `M${pts[0][0]},140 ` + pts.map(p => `L${p[0]},${p[1]}`).join(" ") + ` L${pts[pts.length-1][0]},140 Z`;

                return (
                  <div className="flex flex-col gap-4">

                    {/* 1. TABEL */}
                    <div className="bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border border-cyan-500/30 rounded-xl p-4 space-y-3">
                      <div>
                        <p className="font-body text-sm font-bold text-cyan-300 mb-1">
                          📋 {language === "ms-MY" ? "Jadual Taburan Kekerapan (Data Tunggal)" : language === "zh-CN" ? "频数分布表（单个数据）" : language === "ru" ? "Таблица распределения частот (индивидуальные данные)" : language === "id" ? "Tabel Distribusi Frekuensi (Data Tunggal)" : language === "en" ? "Frequency Distribution Table (Individual Data)" : "度数分布表（個別データ）"}
                        </p>
                        <p className="font-body text-xs text-white/70">
                          {language === "ms-MY" ? "Data disusun dalam baris dan lajur berdasarkan nilai individu. Setiap nilai mempunyai kekerapannya sendiri (bilangan kejadian)." : language === "zh-CN" ? "数据按各个数值排列在行和列中。每个数值都有各自的频数（出现的次数）。" : language === "ru" ? "Данные располагаются в строках и столбцах по отдельным значениям. У каждого значения есть своя частота (число появлений)." : language === "id" ? "Data disusun dalam baris dan kolom berdasarkan nilai tunggal. Setiap nilai memiliki frekuensi (banyak kemunculan) masing-masing."
                          : language === "en" ? "Data is arranged in rows and columns based on individual values. Each value has its own frequency (number of occurrences)."
                          : "データは個々の値に基づいて行と列に整理されます。各値には固有の度数（出現回数）があります。"}
                        </p>
                      </div>
                      <div className="overflow-x-auto rounded-lg border border-cyan-500/20">
                        <table className="w-full text-xs font-body">
                          <thead>
                            <tr className="bg-cyan-800/40">
                              <th className="px-3 py-2 text-cyan-200 font-bold text-center">
                                {language === "ms-MY" ? "Markah (x)" : language === "zh-CN" ? "分数 (x)" : language === "ru" ? "Балл (x)" : language === "id" ? "Nilai (x)" : language === "en" ? "Score (x)" : "点数 (x)"}
                              </th>
                              <th className="px-3 py-2 text-cyan-200 font-bold text-center">
                                {language === "ms-MY" ? "Tanda Kiraan" : language === "zh-CN" ? "划记" : language === "ru" ? "Отметки" : language === "id" ? "Turus" : language === "en" ? "Tally" : "集計"}
                              </th>
                              <th className="px-3 py-2 text-cyan-200 font-bold text-center">
                                {language === "ms-MY" ? "Kekerapan (f)" : language === "zh-CN" ? "频数 (f)" : language === "ru" ? "Частота (f)" : language === "id" ? "Frekuensi (f)" : language === "en" ? "Frequency (f)" : "度数 (f)"}
                              </th>
                              <th className="px-3 py-2 text-cyan-200 font-bold text-center">
                                {language === "ms-MY" ? "Peratusan" : language === "zh-CN" ? "百分比" : language === "ru" ? "Процент" : language === "id" ? "Persentase" : language === "en" ? "Percentage" : "パーセント"}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-cyan-500/10">
                            {DATA.map((row, i) => (
                              <tr key={i} className={i % 2 === 0 ? "bg-cyan-900/20" : "bg-slate-900/30"}>
                                <td className="px-3 py-2 text-center font-bold" style={{ color: row.color }}>{row.nilai}</td>
                                <td className="px-3 py-2 text-cyan-300 text-center tracking-widest">{row.turus}</td>
                                <td className="px-3 py-2 text-white text-center font-bold">{row.f}</td>
                                <td className="px-3 py-2 text-cyan-200 text-center">{row.pct}</td>
                              </tr>
                            ))}
                            <tr className="bg-cyan-700/30">
                              <td className="px-3 py-2 text-cyan-200 font-bold text-center">{t.total}</td>
                              <td className="px-3 py-2 text-center">—</td>
                              <td className="px-3 py-2 text-yellow-300 font-bold text-center">30</td>
                              <td className="px-3 py-2 text-yellow-300 font-bold text-center">100%</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p className="font-body text-xs text-cyan-400 italic">
                        📌 {language === "ms-MY" ? "Data: Markah ujian Matematik 30 orang pelajar Gred 9A" : language === "zh-CN" ? "数据：九年级（A）班30名学生的数学测验成绩" : language === "ru" ? "Данные: баллы за тест по математике 30 учеников 9А класса" : language === "id" ? "Data: Nilai ulangan matematika 30 siswa Kelas 9A" : language === "en" ? "Data: Math test scores of 30 Grade 9A students" : "データ：9年Aクラス30人の数学の試験点数"}
                      </p>
                    </div>

                    {/* 2. DIAGRAM BATANG */}
                    <div className="bg-gradient-to-br from-green-900/40 to-teal-900/40 border border-green-500/30 rounded-xl p-4 space-y-3">
                      <div>
                        <p className="font-body text-sm font-bold text-green-300 mb-1">
                          📊 {language === "ms-MY" ? "Carta Palang" : language === "zh-CN" ? "条形图" : language === "ru" ? "Столбчатая диаграмма" : language === "id" ? "Diagram Batang" : language === "en" ? "Bar Chart" : "棒グラフ"}
                        </p>
                        <p className="font-body text-xs text-white/70">
                          {language === "ms-MY" ? "Palang menegak mewakili setiap nilai data. Ketinggian palang = kekerapan. Sesuai untuk membandingkan bilangan pelajar bagi setiap markah." : language === "zh-CN" ? "用竖直的条形表示每个数据值，条形的高度 = 频数。适合比较每个分数对应的学生人数。" : language === "ru" ? "Вертикальные столбцы изображают каждое значение данных. Высота столбца = частота. Хорошо подходит для сравнения числа учеников по каждому баллу." : language === "id" ? "Batang tegak mewakili setiap nilai data. Tinggi batang = frekuensi. Cocok untuk membandingkan banyaknya siswa per nilai."
                          : language === "en" ? "Vertical bars represent each data value. Bar height = frequency. Ideal for comparing the number of students per score."
                          : "縦棒が各データ値を表します。棒の高さ = 度数。各点数の生徒数を比較するのに最適です。"}
                        </p>
                      </div>
                      <svg viewBox="0 0 310 175" className="w-full">
                        <rect width="310" height="175" fill="transparent" />
                        {[0,2,4,6,8,10].map(v => {
                          const y = scaleY(v);
                          return (
                            <g key={v}>
                              <line x1="36" y1={y} x2="295" y2={y} stroke="#22c55e" strokeOpacity="0.12" strokeWidth="1" />
                              <text x="32" y={y + 3} fontSize="8" fill="#86efac" textAnchor="end">{v}</text>
                            </g>
                          );
                        })}
                        {DATA.map((d, i) => {
                          const x = barXs[i];
                          const h = (d.f / 12) * 115;
                          const y = 140 - h;
                          return (
                            <g key={i}>
                              <rect x={x} y={y} width={bw} height={h} fill={d.color} fillOpacity="0.8" rx="3" />
                              <text x={x + bw / 2} y={y - 4} fontSize="9" fill={d.color} textAnchor="middle" fontWeight="bold">{d.f}</text>
                              <text x={x + bw / 2} y="158" fontSize="8" fill="#cbd5e1" textAnchor="middle">{d.nilai}</text>
                            </g>
                          );
                        })}
                        <line x1="36" y1="140" x2="295" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
                        <line x1="36" y1="10" x2="36" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
                        <text x="10" y="80" fontSize="8" fill="#94a3b8" textAnchor="middle" transform="rotate(-90,10,80)">{t.freq}</text>
                        <text x="165" y="171" fontSize="8" fill="#94a3b8" textAnchor="middle">{t.score}</text>
                      </svg>
                      <p className="font-body text-xs text-green-400 italic">
                        📌 {language === "ms-MY" ? "Data: Markah ujian Matematik 30 orang pelajar Gred 9A" : language === "zh-CN" ? "数据：九年级（A）班30名学生的数学测验成绩" : language === "ru" ? "Данные: баллы за тест по математике 30 учеников 9А класса" : language === "id" ? "Data: Nilai ulangan matematika 30 siswa Kelas 9A" : language === "en" ? "Data: Math test scores of 30 Grade 9A students" : "データ：9年Aクラス30人の数学の試験点数"}
                      </p>
                    </div>

                    {/* 3. DIAGRAM GARIS */}
                    <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 rounded-xl p-4 space-y-3">
                      <div>
                        <p className="font-body text-sm font-bold text-purple-300 mb-1">
                          📈 {language === "ms-MY" ? "Carta Garis" : language === "zh-CN" ? "折线图" : language === "ru" ? "Линейный график" : language === "id" ? "Diagram Garis" : language === "en" ? "Line Chart" : "折れ線グラフ"}
                        </p>
                        <p className="font-body text-xs text-white/70">
                          {language === "ms-MY" ? "Titik-titik disambungkan dengan garis. Menunjukkan corak taburan markah — meningkat, memuncak, kemudian menurun." : language === "zh-CN" ? "用线段把各点连接起来，显示分数的分布规律——上升、达到峰值，然后下降。" : language === "ru" ? "Точки соединены линией. Показывает характер распределения баллов: рост, пик, затем спад." : language === "id" ? "Titik-titik dihubungkan dengan garis. Menunjukkan pola distribusi nilai — naik, puncak, lalu turun."
                          : language === "en" ? "Points connected by a line. Shows the score distribution pattern — rising, peak, then falling."
                          : "点を線で結んだグラフ。点数の分布パターンを示します — 上昇、ピーク、そして下降。"}
                        </p>
                      </div>
                      <svg viewBox="0 0 310 175" className="w-full">
                        <rect width="310" height="175" fill="transparent" />
                        {[0,2,4,6,8,10].map(v => {
                          const y = scaleY(v);
                          return (
                            <g key={v}>
                              <line x1="36" y1={y} x2="295" y2={y} stroke="#a855f7" strokeOpacity="0.12" strokeWidth="1" />
                              <text x="32" y={y + 3} fontSize="8" fill="#c084fc" textAnchor="end">{v}</text>
                            </g>
                          );
                        })}
                        <defs>
                          <linearGradient id="lineGrad2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <path d={area} fill="url(#lineGrad2)" />
                        <polyline points={polyline} fill="none" stroke="#a855f7" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                        {pts.map(([x, y], i) => (
                          <g key={i}>
                            <circle cx={x} cy={y} r="5" fill={DATA[i].color} stroke="#1e1b4b" strokeWidth="1.5" />
                            <text x={x} y={y - 9} fontSize="9" fill={DATA[i].color} textAnchor="middle" fontWeight="bold">{DATA[i].f}</text>
                            <text x={x} y="158" fontSize="8" fill="#cbd5e1" textAnchor="middle">{DATA[i].nilai}</text>
                          </g>
                        ))}
                        <line x1="36" y1="140" x2="295" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
                        <line x1="36" y1="10" x2="36" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
                        <text x="10" y="80" fontSize="8" fill="#94a3b8" textAnchor="middle" transform="rotate(-90,10,80)">{t.freq}</text>
                        <text x="165" y="171" fontSize="8" fill="#94a3b8" textAnchor="middle">{t.score}</text>
                      </svg>
                      <p className="font-body text-xs text-purple-400 italic">
                        📌 {language === "ms-MY" ? "Data: Markah ujian Matematik 30 orang pelajar Gred 9A" : language === "zh-CN" ? "数据：九年级（A）班30名学生的数学测验成绩" : language === "ru" ? "Данные: баллы за тест по математике 30 учеников 9А класса" : language === "id" ? "Data: Nilai ulangan matematika 30 siswa Kelas 9A" : language === "en" ? "Data: Math test scores of 30 Grade 9A students" : "データ：9年Aクラス30人の数学の試験点数"}
                      </p>
                    </div>

                    {/* 4. DIAGRAM LINGKARAN */}
                    <div className="bg-gradient-to-br from-orange-900/40 to-red-900/40 border border-orange-500/30 rounded-xl p-4 space-y-3">
                      <div>
                        <p className="font-body text-sm font-bold text-orange-300 mb-1">
                          🥧 {language === "ms-MY" ? "Carta Pai" : language === "zh-CN" ? "扇形图" : language === "ru" ? "Круговая диаграмма" : language === "id" ? "Diagram Lingkaran (Pie Chart)" : language === "en" ? "Pie Chart" : "円グラフ"}
                        </p>
                        <p className="font-body text-xs text-white/70">
                          {language === "ms-MY" ? <>Bulatan dibahagikan kepada sektor. Sudut sektor = <span className="text-yellow-300 font-semibold">kekerapan ÷ jumlah × 360°</span>.</> : language === "zh-CN" ? <>圆被分成若干扇形。扇形的圆心角 = <span className="text-yellow-300 font-semibold">频数 ÷ 总数 × 360°</span>。</> : language === "ru" ? <>Круг делится на секторы. Угол сектора = <span className="text-yellow-300 font-semibold">частота ÷ сумма × 360°</span>.</> : language === "id" ? <>Lingkaran dibagi menjadi sektor-sektor. Besar sudut tiap sektor = <span className="text-yellow-300 font-semibold">frekuensi ÷ total × 360°</span>.</>
                          : language === "en" ? <>A circle divided into sectors. Sector angle = <span className="text-yellow-300 font-semibold">frequency ÷ total × 360°</span>.</>
                          : <>円をセクターに分割します。各セクターの角度 = <span className="text-yellow-300 font-semibold">度数 ÷ 合計 × 360°</span>。</>}
                        </p>
                      </div>
                      <svg viewBox="0 0 310 185" className="w-full">
                        <rect width="310" height="185" fill="transparent" />
                        {slices.map((s, i) => (
                          <path key={i}
                            d={`M${cx},${cy} L${s.p1.x.toFixed(1)},${s.p1.y.toFixed(1)} A${r},${r} 0 ${s.largeArc},1 ${s.p2.x.toFixed(1)},${s.p2.y.toFixed(1)} Z`}
                            fill={s.color} fillOpacity="0.85"
                          />
                        ))}
                        <circle cx={cx} cy={cy} r="24" fill="#0f172a" />
                        <text x={cx} y={cy - 5} fontSize="8" fill="#e2e8f0" textAnchor="middle" fontWeight="bold">{t.total}</text>
                        <text x={cx} y={cy + 7} fontSize="9" fill="#22d3ee" textAnchor="middle" fontWeight="bold">
                          {t.students(30)}
                        </text>
                        {DATA.map((d, i) => (
                          <g key={i}>
                            <rect x="196" y={8 + i * 28} width="12" height="12" rx="2" fill={d.color} fillOpacity="0.85" />
                            <text x="212" y={19 + i * 28} fontSize="9" fill="#e2e8f0">{d.nilai}</text>
                            <text x="310" y={19 + i * 28} fontSize="9" fill={d.color} textAnchor="end" fontWeight="bold">
                              {d.f} {language === "ms-MY" ? "pelajar" : language === "zh-CN" ? "名学生" : language === "ru" ? "уч." : language === "id" ? "siswa" : language === "en" ? "students" : "人"}
                            </text>
                          </g>
                        ))}
                      </svg>
                      {/* Conversion table */}
                      <div>
                        <p className="font-body text-xs font-bold text-orange-300 mb-2">
                          🔢 {language === "ms-MY" ? "Penukaran: Kekerapan → Peratus → Darjah" : language === "zh-CN" ? "换算：频数 → 百分比 → 度数" : language === "ru" ? "Преобразование: частота → процент → градусы" : language === "id" ? "Konversi Frekuensi → Persen → Derajat" : language === "en" ? "Conversion: Frequency → Percent → Degrees" : "換算：度数 → パーセント → 度数（角度）"}
                        </p>
                        <div className="overflow-x-auto rounded-lg border border-orange-500/20">
                          <table className="w-full text-xs font-body">
                            <thead>
                              <tr className="bg-orange-900/40">
                                {(language === "ms-MY" ? ["Markah","Kekerapan","Rumus %","%","Rumus °","Sudut"] : language === "zh-CN" ? ["分数","频数","百分比公式","%","度数公式","角度"] : language === "ru" ? ["Балл","Частота","Формула %","%","Формула °","Угол"] : language === "id" ? ["Nilai","Frekuensi","Rumus %","%","Rumus °","Sudut"]
                                : language === "en" ? ["Score","Frequency","Formula %","%","Formula °","Angle"]
                                : ["点数","度数","計算式 %","%","計算式 °","角度"]).map((h, i) => (
                                  <th key={i} className="px-2 py-2 text-orange-200 font-bold text-center">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-orange-500/10">
                              {DATA.map((row, i) => (
                                <tr key={i} className={i % 2 === 0 ? "bg-orange-900/15" : "bg-slate-900/30"}>
                                  <td className="px-2 py-1.5 text-center font-bold" style={{ color: row.color }}>{row.nilai}</td>
                                  <td className="px-2 py-1.5 text-white text-center font-bold">{row.f}</td>
                                  <td className="px-2 py-1.5 text-white/60 text-center">{row.f}/30 × 100</td>
                                  <td className="px-2 py-1.5 text-center font-bold" style={{ color: row.color }}>{row.pct}</td>
                                  <td className="px-2 py-1.5 text-white/60 text-center">{row.f}/30 × 360</td>
                                  <td className="px-2 py-1.5 text-center font-bold" style={{ color: row.color }}>{row.deg}</td>
                                </tr>
                              ))}
                              <tr className="bg-orange-700/25">
                                <td className="px-2 py-1.5 text-orange-200 font-bold text-center">{t.total}</td>
                                <td className="px-2 py-1.5 text-yellow-300 font-bold text-center">30</td>
                                <td className="px-2 py-1.5 text-center">—</td>
                                <td className="px-2 py-1.5 text-yellow-300 font-bold text-center">100%</td>
                                <td className="px-2 py-1.5 text-center">—</td>
                                <td className="px-2 py-1.5 text-yellow-300 font-bold text-center">360°</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <p className="font-body text-xs text-orange-400 italic">
                        📌 {language === "ms-MY" ? "Data: Markah ujian Matematik 30 orang pelajar Gred 9A" : language === "zh-CN" ? "数据：九年级（A）班30名学生的数学测验成绩" : language === "ru" ? "Данные: баллы за тест по математике 30 учеников 9А класса" : language === "id" ? "Data: Nilai ulangan matematika 30 siswa Kelas 9A" : language === "en" ? "Data: Math test scores of 30 Grade 9A students" : "データ：9年Aクラス30人の数学の試験点数"}
                      </p>
                    </div>

                    {/* 5. DIAGRAM BATANG DAUN */}
                    <div className="bg-gradient-to-br from-indigo-900/40 to-blue-900/40 border border-indigo-500/30 rounded-xl p-4 space-y-3">
                      <div>
                        <p className="font-body text-sm font-bold text-indigo-300 mb-1">
                          🌿 {language === "ms-MY" ? "Plot Batang dan Daun" : language === "zh-CN" ? "茎叶图" : language === "ru" ? "Диаграмма «стебель — листья»" : language === "id" ? "Diagram Batang Daun" : language === "en" ? "Stem-and-Leaf Plot" : "茎葉図"}
                        </p>
                        <p className="font-body text-xs text-white/70">
                          {language === "ms-MY" ? <>Digit dipisahkan: <span className="text-yellow-300">batang</span> = puluh, <span className="text-green-300">daun</span> = sa. Mengekalkan semua data asal.</> : language === "zh-CN" ? <>将数字拆分：<span className="text-yellow-300">茎</span> = 十位，<span className="text-green-300">叶</span> = 个位。保留了全部原始数据。</> : language === "ru" ? <>Число разбивается на цифры: <span className="text-yellow-300">стебель</span> = десятки, <span className="text-green-300">листья</span> = единицы. Сохраняются все исходные данные.</> : language === "id" ? <>Angka dipisah: <span className="text-yellow-300">batang</span> = puluhan, <span className="text-green-300">daun</span> = satuan. Mempertahankan semua data asli.</>
                          : language === "en" ? <>Digits split: <span className="text-yellow-300">stem</span> = tens, <span className="text-green-300">leaf</span> = units. Preserves all original data.</>
                          : <>数字を分割：<span className="text-yellow-300">茎</span> = 十の位、<span className="text-green-300">葉</span> = 一の位。すべての元データを保持します。</>}
                        </p>
                      </div>
                      <div className="bg-slate-900/60 rounded-lg p-4">
                        <p className="font-body text-xs text-indigo-300 font-bold mb-3 text-center">
                          {language === "ms-MY" ? "Markah Ujian Matematik — 30 Pelajar" : language === "zh-CN" ? "数学测验成绩——30名学生" : language === "ru" ? "Баллы за тест по математике — 30 учеников" : language === "id" ? "Nilai Ulangan Matematika 30 Siswa" : language === "en" ? "Math Test Scores — 30 Students" : "数学の試験点数（30人）"}
                        </p>
                        <div className="font-mono">
                          <div className="flex items-center gap-0 mb-2">
                            <div className="w-16 text-right pr-3 text-yellow-400 font-bold text-xs border-r-2 border-indigo-500/50">{t.stem}</div>
                            <div className="pl-3 text-slate-400 text-xs italic">{t.leaf}</div>
                          </div>
                          {[
                            { stem: "5", leaves: "0  0", count: 2, color: "text-indigo-300" },
                            { stem: "6", leaves: "0  0  0  0  0", count: 5, color: "text-cyan-300" },
                            { stem: "7", leaves: "0  0  0  0  0  0  0  0  0  0", count: 10, color: "text-green-300" },
                            { stem: "8", leaves: "0  0  0  0  0  0  0  0", count: 8, color: "text-yellow-300" },
                            { stem: "9", leaves: "0  0  0  0", count: 4, color: "text-pink-300" },
                            { stem: "10", leaves: "0", count: 1, color: "text-red-300" },
                          ].map((row, i) => (
                            <div key={i} className="flex items-center gap-0 py-1.5 border-b border-slate-700/30 last:border-0">
                              <div className={`w-16 text-right pr-3 font-bold text-base border-r-2 border-indigo-500/50 ${row.color}`}>{row.stem}</div>
                              <div className="pl-3 text-white tracking-widest font-mono text-sm flex-1">{row.leaves}</div>
                              <div className={`text-xs font-bold pl-2 ${row.color}`}>({row.count})</div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-body">
                          <div className="bg-indigo-900/30 rounded p-2 text-center">
                            <p className="text-indigo-300 font-bold">{language === "zh-CN" ? "最小值" : language === "ru" ? "Мин" : "Min"}</p>
                            <p className="text-white font-bold text-base">50</p>
                          </div>
                          <div className="bg-green-900/30 rounded p-2 text-center">
                            <p className="text-green-300 font-bold">{t.mode}</p>
                            <p className="text-white font-bold text-base">70</p>
                          </div>
                          <div className="bg-indigo-900/30 rounded p-2 text-center">
                            <p className="text-indigo-300 font-bold">{language === "ms-MY" ? "Maks" : language === "zh-CN" ? "最大值" : language === "ru" ? "Макс" : "Max"}</p>
                            <p className="text-white font-bold text-base">100</p>
                          </div>
                        </div>
                      </div>
                      <p className="font-body text-xs text-indigo-400 italic">
                        📌 {language === "ms-MY" ? "Oleh sebab semua markah ialah gandaan 10, semua daun ialah 0. Bilangan kejadian ditunjukkan dalam kurungan." : language === "zh-CN" ? "由于所有分数都是10的倍数，所有叶都是0。出现的次数标在括号中。" : language === "ru" ? "Так как все баллы кратны 10, все листья равны 0. Число появлений указано в скобках." : language === "id" ? "Karena semua nilai kelipatan 10, daun semuanya 0. Banyak kemunculan ditunjukkan di tanda kurung."
                        : language === "en" ? "Since all scores are multiples of 10, all leaves are 0. Occurrence counts are shown in parentheses."
                        : "すべての点数が10の倍数なので、葉はすべて0です。出現回数はカッコ内に示されています。"}
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* Selection guide */}
              <div className="bg-slate-800/60 border border-slate-600/40 rounded-xl overflow-hidden">
                <div className="bg-slate-700/50 px-4 py-2">
                  <p className="font-body text-xs font-bold text-slate-200 uppercase tracking-wide">
                    🔍 {language === "ms-MY" ? "Panduan Memilih Format Pembentangan" : language === "zh-CN" ? "选择呈现形式的指南" : language === "ru" ? "Как выбрать способ представления" : language === "id" ? "Panduan Memilih Jenis Penyajian" : language === "en" ? "Guide to Choosing a Presentation Format" : "提示形式の選び方ガイド"}
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-body">
                    <thead>
                      <tr className="bg-slate-700/30">
                        <th className="px-3 py-2 text-left text-cyan-300 font-bold">
                          {language === "ms-MY" ? "Tujuan Pembentangan" : language === "zh-CN" ? "呈现目的" : language === "ru" ? "Цель представления" : language === "id" ? "Tujuan Penyajian" : language === "en" ? "Presentation Goal" : "提示目的"}
                        </th>
                        <th className="px-3 py-2 text-left text-white/70 font-semibold">
                          {language === "ms-MY" ? "Pilihan Terbaik" : language === "zh-CN" ? "最佳选择" : language === "ru" ? "Лучший выбор" : language === "id" ? "Pilihan Terbaik" : language === "en" ? "Best Choice" : "最適な形式"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/40">
                      {(language === "ms-MY" ? [ ["Membandingkan beberapa kategori","Carta Palang","text-green-400"], ["Menunjukkan perubahan mengikut masa","Carta Garis","text-purple-400"], ["Memaparkan perkadaran/bahagian daripada keseluruhan","Carta Pai","text-orange-400"], ["Menunjukkan data mentah dengan terperinci","Plot Batang dan Daun","text-indigo-400"], ["Membentangkan set data yang besar secara berstruktur","Jadual Taburan Kekerapan","text-cyan-400"], ] : language === "zh-CN" ? [ ["比较多个类别","条形图","text-green-400"], ["显示随时间的变化","折线图","text-purple-400"], ["显示各部分占整体的比例","扇形图","text-orange-400"], ["详细展示原始数据","茎叶图","text-indigo-400"], ["有条理地呈现大量数据","频数分布表","text-cyan-400"], ] : language === "ru" ? [ ["Сравнение нескольких категорий","Столбчатая диаграмма","text-green-400"], ["Показ изменений во времени","Линейный график","text-purple-400"], ["Показ долей / частей целого","Круговая диаграмма","text-orange-400"], ["Подробный показ исходных данных","Диаграмма «стебель — листья»","text-indigo-400"], ["Структурированное представление больших наборов данных","Таблица распределения частот","text-cyan-400"], ] : language === "id" ? [
                        ["Membandingkan beberapa kategori","Diagram Batang","text-green-400"],
                        ["Menunjukkan perubahan dari waktu ke waktu","Diagram Garis","text-purple-400"],
                        ["Menampilkan proporsi/bagian dari keseluruhan","Diagram Lingkaran","text-orange-400"],
                        ["Menampilkan data mentah secara detail","Diagram Batang Daun","text-indigo-400"],
                        ["Menyajikan data banyak secara terstruktur","Tabel Distribusi Frekuensi","text-cyan-400"],
                      ] : language === "en" ? [
                        ["Comparing multiple categories","Bar Chart","text-green-400"],
                        ["Showing changes over time","Line Chart","text-purple-400"],
                        ["Displaying proportions/parts of a whole","Pie Chart","text-orange-400"],
                        ["Showing raw data in detail","Stem-and-Leaf Plot","text-indigo-400"],
                        ["Presenting large data sets in a structured way","Frequency Distribution Table","text-cyan-400"],
                      ] : [
                        ["複数のカテゴリーの比較","棒グラフ","text-green-400"],
                        ["時間の経過に伴う変化の表示","折れ線グラフ","text-purple-400"],
                        ["全体に対する割合や部分の表示","円グラフ","text-orange-400"],
                        ["生データの詳細な表示","茎葉図","text-indigo-400"],
                        ["大量のデータを整理して提示","度数分布表","text-cyan-400"],
                      ]).map(([goal, choice, color], i) => (
                        <tr key={i} className="hover:bg-slate-700/20">
                          <td className="px-3 py-2 text-white/80">{goal}</td>
                          <td className={`px-3 py-2 font-semibold ${color}`}>{choice}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "ms-MY" ? <><strong>Ingat:</strong> Pembentangan data yang baik membolehkan pembaca terus memahami maklumat tanpa perlu berfikir terlalu keras. Pilih format yang paling sesuai dengan jenis data anda!</> : language === "zh-CN" ? <><strong>记住：</strong>好的数据呈现能让读者一眼就看懂信息，无需费力思考。请选择最适合你的数据类型的形式！</> : language === "ru" ? <><strong>Запомните:</strong> хорошее представление данных позволяет читателю сразу уловить суть, не прилагая лишних усилий. Выбирайте способ, который лучше всего подходит для вашего типа данных!</> : language === "id" ? <><strong>Ingat:</strong> Penyajian data yang baik membuat pembaca langsung menangkap isi informasi tanpa perlu berpikir keras. Pilih bentuk yang paling sesuai dengan jenis datamu!</>
                  : language === "en" ? <><strong>Remember:</strong> Good data presentation allows readers to immediately grasp the information without having to think too hard. Choose the format that best suits your type of data!</>
                  : <><strong>覚えておこう：</strong>良いデータ提示は、読者が考えなくてもすぐに情報を把握できるようにします。データの種類に最も適した形式を選びましょう！</>}
                </p>
              </div>
            </div>
          </div>

          {/* Contoh Soal Sub-Bab 3 */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Calculator className="w-5 h-5" />} iconColor="text-cyan-400"
              title={language === "ms-MY" ? "📝 Soalan Latihan — Format Pembentangan Data" : language === "zh-CN" ? "📝 练习题——数据的呈现形式" : language === "ru" ? "📝 Задачи для практики — способы представления данных" : language === "id" ? "📝 Contoh Soal — Jenis Penyajian Data" : language === "en" ? "📝 Practice Problems — Data Presentation Formats" : "📝 練習問題 — データの提示形式"} />
            <div className="px-5 pb-5 space-y-6">

              {/* Mudah */}
              <div className="border-l-4 border-green-500 pl-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.easy}</span>
                  <span className="font-body font-semibold text-white">{t.example} 1</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="font-body text-sm text-white">
                    {language === "ms-MY" ? "Tentukan format pembentangan data yang paling sesuai bagi setiap situasi berikut:\n(a) Pertumbuhan bilangan pengguna internet di sesebuah negara dari 2018–2024.\n(b) Peratusan pelajar yang meminati bola keranjang, bola sepak, renang dan bola tampar." : language === "zh-CN" ? "请为下列每种情形选择最合适的数据呈现形式：\n(a) 某国2018–2024年互联网用户数量的增长。\n(b) 喜欢篮球、足球、游泳和排球的学生所占的百分比。" : language === "ru" ? "Определите наиболее подходящий способ представления данных для каждой из следующих ситуаций:\n(a) Рост числа интернет-пользователей в стране в 2018–2024 годах.\n(b) Доля учеников, которым нравятся баскетбол, футбол, плавание и волейбол." : language === "id" ? "Tentukan jenis penyajian data yang paling tepat untuk masing-masing situasi berikut:\n(a) Perkembangan jumlah pengguna internet di Indonesia dari tahun 2018–2024.\n(b) Persentase siswa yang menyukai olahraga basket, sepak bola, renang, dan voli."
                    : language === "en" ? "Determine the most appropriate data presentation format for each of the following situations:\n(a) The growth in the number of internet users in a country from 2018–2024.\n(b) The percentage of students who like basketball, soccer, swimming, and volleyball."
                    : "以下の各状況に最も適したデータ提示形式を決めなさい：\n(a) 2018年〜2024年にかけてある国のインターネット利用者数の推移。\n(b) バスケットボール、サッカー、水泳、バレーボールが好きな生徒の割合。"}
                  </p>
                </div>
                <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <div className="bg-slate-900/50 rounded p-3 space-y-2">
                      {language === "ms-MY" ? ( <>
  <p>(a) Data berubah mengikut masa (2018–2024) → <span className="text-purple-400 font-semibold">📈 Carta Garis</span></p>
  <p>(b) Data menunjukkan perkadaran/peratusan kategori → <span className="text-orange-400 font-semibold">🥧 Carta Pai</span></p>
</> ) : language === "zh-CN" ? ( <>
  <p>(a) 数据随时间变化（2018–2024年）→ <span className="text-purple-400 font-semibold">📈 折线图</span></p>
  <p>(b) 数据表示各类别所占的比例/百分比 → <span className="text-orange-400 font-semibold">🥧 扇形图</span></p>
</> ) : language === "ru" ? ( <>
  <p>(a) Данные меняются со временем (2018–2024) → <span className="text-purple-400 font-semibold">📈 Линейный график</span></p>
  <p>(b) Данные показывают доли/проценты категорий → <span className="text-orange-400 font-semibold">🥧 Круговая диаграмма</span></p>
</> ) : language === "id" ? (
                        <>
                          <p>(a) Data berubah seiring waktu (2018–2024) → <span className="text-purple-400 font-semibold">📈 Diagram Garis</span></p>
                          <p>(b) Data berupa proporsi/persentase kategori → <span className="text-orange-400 font-semibold">🥧 Diagram Lingkaran</span></p>
                        </>
                      ) : language === "en" ? (
                        <>
                          <p>(a) Data changes over time (2018–2024) → <span className="text-purple-400 font-semibold">📈 Line Chart</span></p>
                          <p>(b) Data shows proportions/percentages of categories → <span className="text-orange-400 font-semibold">🥧 Pie Chart</span></p>
                        </>
                      ) : (
                        <>
                          <p>(a) 時間の経過に伴ってデータが変化する（2018年〜2024年）→ <span className="text-purple-400 font-semibold">📈 折れ線グラフ</span></p>
                          <p>(b) データがカテゴリーの割合/パーセントを示す → <span className="text-orange-400 font-semibold">🥧 円グラフ</span></p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Sedang */}
              <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.medium}</span>
                  <span className="font-body font-semibold text-white">{t.example} 2</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="font-body text-sm text-white">
                    {language === "ms-MY" ? "Data aktiviti kokurikulum 40 orang pelajar adalah seperti berikut:\nPengakap: 12, Muzik: 8, Futsal: 14, Tarian: 6.\nJika dibentangkan sebagai carta pai, cari sudut sektor bagi setiap aktiviti!" : language === "zh-CN" ? "40名学生的课外活动数据如下：\n童子军：12，音乐：8，五人制足球：14，舞蹈：6。\n如果用扇形图表示，求每项活动对应的扇形圆心角！" : language === "ru" ? "Данные о внеклассных занятиях 40 учеников таковы:\nСкауты: 12, музыка: 8, футзал: 14, танцы: 6.\nЕсли представить их круговой диаграммой, найдите угол сектора для каждого занятия!" : language === "id" ? "Data ekskul yang diikuti 40 siswa adalah sebagai berikut:\nPramuka: 12 siswa, Seni Musik: 8 siswa, Futsal: 14 siswa, Tari: 6 siswa.\nJika ingin disajikan dalam diagram lingkaran, tentukan besar sudut sektor untuk masing-masing ekskul!"
                    : language === "en" ? "Data on extracurricular activities for 40 students is as follows:\nScouts: 12, Music: 8, Futsal: 14, Dance: 6.\nIf presented as a pie chart, find the sector angle for each activity!"
                    : "40人の生徒が参加している課外活動のデータは以下の通りです：\n奉仕活動：12人、音楽：8人、フットサル：14人、ダンス：6人。\n円グラフで表示する場合、各活動のセクターの角度を求めなさい！"}
                  </p>
                </div>
                <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p>
                      <strong>{language === "ms-MY" ? "Rumus:" : language === "zh-CN" ? "公式：" : language === "ru" ? "Формула:" : language === "id" ? "Rumus:" : language === "en" ? "Formula:" : "公式："}</strong>{" "}
                      <InlineMath math={`\\text{${language === "ms-MY" ? "sudut sektor" : language === "zh-CN" ? "扇形圆心角" : language === "ru" ? "угол сектора" : "sector angle"}} = \\dfrac{f}{n} \\times 360°`} />
                    </p>
                    <div className="bg-slate-900/50 rounded p-3 space-y-2">
                      {language === "ms-MY" ? ( <>
  <BlockMath math="\text{Pengakap: } \frac{12}{40} \times 360° = 108°" />
  <BlockMath math="\text{Muzik: } \frac{8}{40} \times 360° = 72°" />
  <BlockMath math="\text{Futsal: } \frac{14}{40} \times 360° = 126°" />
  <BlockMath math="\text{Tarian: } \frac{6}{40} \times 360° = 54°" />
</> ) : language === "zh-CN" ? ( <>
  <BlockMath math="\text{童子军：} \frac{12}{40} \times 360° = 108°" />
  <BlockMath math="\text{音乐：} \frac{8}{40} \times 360° = 72°" />
  <BlockMath math="\text{五人制足球：} \frac{14}{40} \times 360° = 126°" />
  <BlockMath math="\text{舞蹈：} \frac{6}{40} \times 360° = 54°" />
</> ) : language === "ru" ? ( <>
  <BlockMath math="\text{Скауты: } \frac{12}{40} \times 360° = 108°" />
  <BlockMath math="\text{Музыка: } \frac{8}{40} \times 360° = 72°" />
  <BlockMath math="\text{Футзал: } \frac{14}{40} \times 360° = 126°" />
  <BlockMath math="\text{Танцы: } \frac{6}{40} \times 360° = 54°" />
</> ) : language === "id" ? (
                        <>
                          <BlockMath math="\text{Pramuka: } \frac{12}{40} \times 360° = 108°" />
                          <BlockMath math="\text{Seni Musik: } \frac{8}{40} \times 360° = 72°" />
                          <BlockMath math="\text{Futsal: } \frac{14}{40} \times 360° = 126°" />
                          <BlockMath math="\text{Tari: } \frac{6}{40} \times 360° = 54°" />
                        </>
                      ) : language === "en" ? (
                        <>
                          <BlockMath math="\text{Scouts: } \frac{12}{40} \times 360° = 108°" />
                          <BlockMath math="\text{Music: } \frac{8}{40} \times 360° = 72°" />
                          <BlockMath math="\text{Futsal: } \frac{14}{40} \times 360° = 126°" />
                          <BlockMath math="\text{Dance: } \frac{6}{40} \times 360° = 54°" />
                        </>
                      ) : (
                        <>
                          <BlockMath math="\text{奉仕活動: } \frac{12}{40} \times 360° = 108°" />
                          <BlockMath math="\text{音楽: } \frac{8}{40} \times 360° = 72°" />
                          <BlockMath math="\text{フットサル: } \frac{14}{40} \times 360° = 126°" />
                          <BlockMath math="\text{ダンス: } \frac{6}{40} \times 360° = 54°" />
                        </>
                      )}
                    </div>
                    <p className="text-yellow-300">{language === "ms-MY" ? "Semak:" : language === "zh-CN" ? "检验：" : language === "ru" ? "Проверка:" : language === "id" ? "Cek:" : language === "en" ? "Check:" : "確認："} <InlineMath math="108° + 72° + 126° + 54° = 360°" /> ✓</p>
                  </div>
                </div>
              </div>

              {/* Sulit */}
              <div className="border-l-4 border-red-500 pl-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.hard}</span>
                  <span className="font-body font-semibold text-white">{t.example} 3</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="font-body text-sm text-white">
                    {language === "ms-MY" ? "Daripada carta pai, 25% pelajar meminati Matematik, 30% Bahasa Indonesia, 20% Sains, 15% Pengajian Sosial, dan selebihnya meminati Seni. Jika terdapat 200 orang pelajar kesemuanya, tentukan:\n(a) Peratusan pelajar yang meminati Seni.\n(b) Bilangan pelajar yang meminati setiap mata pelajaran.\n(c) Sudut sektor bagi Seni dalam carta pai." : language === "zh-CN" ? "根据扇形图，25%的学生喜欢数学，30%喜欢印尼语，20%喜欢科学，15%喜欢社会学科，其余的喜欢艺术。如果一共有200名学生，求：\n(a) 喜欢艺术的学生所占的百分比。\n(b) 喜欢每个科目的学生人数。\n(c) 艺术在扇形图中对应的圆心角。" : language === "ru" ? "По круговой диаграмме 25 % учеников любят математику, 30 % — индонезийский язык, 20 % — естествознание, 15 % — обществознание, а остальные — искусство. Если всего 200 учеников, определите:\n(a) Процент учеников, которым нравится искусство.\n(b) Число учеников, любящих каждый предмет.\n(c) Угол сектора для искусства на круговой диаграмме." : language === "id" ? "Dari diagram lingkaran diketahui bahwa 25% siswa menyukai Matematika, 30% Bahasa Indonesia, 20% IPA, 15% IPS, dan sisanya menyukai Seni. Jika jumlah seluruh siswa adalah 200, tentukan:\n(a) Persentase siswa yang menyukai Seni.\n(b) Jumlah siswa yang menyukai setiap mata pelajaran.\n(c) Besar sudut sektor Seni pada diagram lingkaran."
                    : language === "en" ? "From a pie chart, 25% of students like Math, 30% Indonesian, 20% Science, 15% Social Studies, and the rest like Arts. If there are 200 students total, determine:\n(a) The percentage of students who like Arts.\n(b) The number of students who like each subject.\n(c) The sector angle for Arts in the pie chart."
                    : "円グラフから、生徒の25%が数学、30%が国語、20%が理科、15%が社会を好み、残りが芸術を好むことが分かっています。生徒が全部で200人いる場合、以下を求めなさい：\n(a) 芸術が好きな生徒の割合。\n(b) 各科目が好きな生徒の人数。\n(c) 円グラフにおける芸術のセクターの角度。"}
                  </p>
                </div>
                <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p><strong>{language === "ms-MY" ? "Langkah 1:" : language === "zh-CN" ? "步骤1：" : language === "ru" ? "Шаг 1:" : language === "id" ? "Langkah 1:" : language === "en" ? "Step 1:" : "ステップ1："}</strong>{" "}
                      {language === "ms-MY" ? "Kira peratusan Seni:" : language === "zh-CN" ? "计算艺术所占的百分比：" : language === "ru" ? "Вычислим процент для искусства:" : language === "id" ? "Hitung persentase Seni:" : language === "en" ? "Calculate the Arts percentage:" : "芸術のパーセントを計算する："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <BlockMath math={`\\%_{\\text{${language === "ms-MY" ? "Seni" : language === "zh-CN" ? "艺术" : language === "ru" ? "искусство" : "Arts"}}} = 100\\% - (25+30+20+15)\\% = 10\\%`} />
                    </div>
                    <p><strong>{language === "ms-MY" ? "Langkah 2:" : language === "zh-CN" ? "步骤2：" : language === "ru" ? "Шаг 2:" : language === "id" ? "Langkah 2:" : language === "en" ? "Step 2:" : "ステップ2："}</strong>{" "}
                      {language === "ms-MY" ? "Kira bilangan pelajar bagi setiap mata pelajaran:" : language === "zh-CN" ? "计算每个科目的学生人数：" : language === "ru" ? "Вычислим число учеников по каждому предмету:" : language === "id" ? "Hitung jumlah siswa tiap mapel:" : language === "en" ? "Calculate the number of students per subject:" : "各科目の生徒数を計算する："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3 space-y-1 text-xs">
                      {(language === "ms-MY" ? [["Matematik","25"],["Bahasa Indonesia","30"],["Sains","20"],["Pengajian Sosial","15"],["Seni","10"]] : language === "zh-CN" ? [["数学","25"],["印尼语","30"],["科学","20"],["社会学科","15"],["艺术","10"]] : language === "ru" ? [["Математика","25"],["Индонезийский язык","30"],["Естествознание","20"],["Обществознание","15"],["Искусство","10"]] : language === "id" ? [["Matematika","25"],["Bhs. Indonesia","30"],["IPA","20"],["IPS","15"],["Seni","10"]]
                      : language === "en" ? [["Math","25"],["Indonesian","30"],["Science","20"],["Social Studies","15"],["Arts","10"]]
                      : [["数学","25"],["国語","30"],["理科","20"],["社会","15"],["芸術","10"]]).map(([name, pct]) => (
                        <p key={name}>{name}: <InlineMath math={`${pct}\\% \\times 200 = ${parseInt(pct)*2}`} />{" "}{language === "ms-MY" ? "pelajar" : language === "zh-CN" ? "名学生" : language === "ru" ? "уч." : language === "id" ? "siswa" : language === "en" ? "students" : "人"}</p>
                      ))}
                    </div>
                    <p><strong>{language === "ms-MY" ? "Langkah 3:" : language === "zh-CN" ? "步骤3：" : language === "ru" ? "Шаг 3:" : language === "id" ? "Langkah 3:" : language === "en" ? "Step 3:" : "ステップ3："}</strong>{" "}
                      {language === "ms-MY" ? "Sudut sektor bagi Seni:" : language === "zh-CN" ? "艺术对应的圆心角：" : language === "ru" ? "Угол сектора для искусства:" : language === "id" ? "Sudut sektor Seni:" : language === "en" ? "Sector angle for Arts:" : "芸術のセクターの角度："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <BlockMath math={`\\text{${language === "ms-MY" ? "Sudut" : language === "zh-CN" ? "角" : language === "ru" ? "Угол" : "Angle"}}_{\\text{${language === "ms-MY" ? "Seni" : language === "zh-CN" ? "艺术" : language === "ru" ? "искусство" : "Arts"}}} = \\frac{10}{100} \\times 360° = 36°`} />
                    </div>
                    <p><strong className="text-primary">
                      {language === "ms-MY" ? "Seni = 10%; 20 orang pelajar; sudut sektor = 36°" : language === "zh-CN" ? "艺术 = 10%；20名学生；圆心角 = 36°" : language === "ru" ? "Искусство = 10 %; 20 учеников; угол сектора = 36°" : language === "id" ? "Seni = 10%; 20 siswa; sudut sektor = 36°"
                      : language === "en" ? "Arts = 10%; 20 students; sector angle = 36°"
                      : "芸術 = 10%；20人；セクターの角度 = 36°"}
                    </strong></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== RANGKUMAN ===== */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Database className="w-5 h-5" />} iconColor="text-yellow-400"
              title={language === "ms-MY" ? "🏁 Ringkasan Topik" : language === "zh-CN" ? "🏁 内容小结" : language === "ru" ? "🏁 Итоги темы" : language === "id" ? "🏁 Rangkuman Materi" : language === "en" ? "🏁 Material Summary" : "🏁 まとめ"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-cyan-500/20 rounded-xl p-4 space-y-3">
                <p className="font-body text-sm font-bold text-cyan-300 text-center mb-3">
                  ⭐ {language === "ms-MY" ? "Perkara Penting untuk Diingat" : language === "zh-CN" ? "需要记住的要点" : language === "ru" ? "Ключевые моменты, которые нужно запомнить" : language === "id" ? "Poin-Poin Kunci yang Harus Diingat" : language === "en" ? "Key Points to Remember" : "覚えておくべき重要ポイント"}
                </p>
                <div className="space-y-2 font-body text-sm text-white/80">
                  {(language === "ms-MY" ? [ <><strong className="text-cyan-300">Statistik</strong> (bidang) = satu ilmu; <strong className="text-cyan-300">Nilai statistik</strong> = nombor daripada data yang telah diproses.</>, <><strong className="text-green-300">Data</strong> = himpunan fakta; <strong className="text-green-300">Datum</strong> = satu titik data tunggal.</>, <><strong className="text-orange-300">Populasi</strong> = semua objek; <strong className="text-orange-300">Sampel</strong> = sebahagian yang mewakili populasi.</>, <><strong className="text-teal-300">Kualitatif</strong> = bukan nombor (kategori); <strong className="text-blue-300">Kuantitatif</strong> = berbentuk nombor (diskret/selanjar).</>, <>Kaedah pengumpulan: soal selidik, temu bual, pemerhatian, dokumentasi, eksperimen.</>, <>Format pembentangan: jadual, carta palang, carta garis, carta pai, plot batang dan daun.</>, ] : language === "zh-CN" ? [ <><strong className="text-cyan-300">统计学</strong>（学科）= 一门科学；<strong className="text-cyan-300">统计量</strong> = 由处理后的数据得到的数值。</>, <><strong className="text-green-300">数据</strong> = 事实的集合；<strong className="text-green-300">单个数据</strong> = 一个数据点。</>, <><strong className="text-orange-300">总体</strong> = 全部对象；<strong className="text-orange-300">样本</strong> = 用来代表总体的一部分。</>, <><strong className="text-teal-300">定性</strong> = 非数值（类别）；<strong className="text-blue-300">定量</strong> = 数值（离散型/连续型）。</>, <>收集方法：问卷调查、访谈、观察、文献资料、实验。</>, <>呈现形式：表格、条形图、折线图、扇形图、茎叶图。</>, ] : language === "ru" ? [ <><strong className="text-cyan-300">Статистика</strong> (наука) = область знания; <strong className="text-cyan-300">статистический показатель</strong> = число, полученное из обработанных данных.</>, <><strong className="text-green-300">Данные</strong> = набор фактов; <strong className="text-green-300">отдельное значение</strong> = одна точка данных.</>, <><strong className="text-orange-300">Генеральная совокупность</strong> = все объекты; <strong className="text-orange-300">выборка</strong> = часть, представляющая совокупность.</>, <><strong className="text-teal-300">Качественные</strong> = нечисловые (категории); <strong className="text-blue-300">количественные</strong> = числовые (дискретные/непрерывные).</>, <>Методы сбора: анкетирование, интервью, наблюдение, анализ документов, эксперимент.</>, <>Способы представления: таблица, столбчатая диаграмма, линейный график, круговая диаграмма, диаграмма «стебель — листья».</>, ] : language === "id" ? [
                    <><strong className="text-cyan-300">Statistika</strong> = ilmu; <strong className="text-cyan-300">Statistik</strong> = nilai/angka hasil pengolahan data.</>,
                    <><strong className="text-green-300">Data</strong> = kumpulan fakta; <strong className="text-green-300">Datum</strong> = satu buah data.</>,
                    <><strong className="text-orange-300">Populasi</strong> = seluruh objek; <strong className="text-orange-300">Sampel</strong> = sebagian yang mewakili populasi.</>,
                    <><strong className="text-teal-300">Kualitatif</strong> = non-angka (kategori); <strong className="text-blue-300">Kuantitatif</strong> = angka (diskrit/kontinu).</>,
                    <>Metode pengumpulan: angket, wawancara, observasi, dokumentasi, eksperimen.</>,
                    <>Bentuk penyajian: tabel, diagram batang, diagram garis, diagram lingkaran, batang daun.</>,
                  ] : language === "en" ? [
                    <><strong className="text-cyan-300">Statistics</strong> (field) = a science; <strong className="text-cyan-300">Statistic</strong> (value) = a number from processed data.</>,
                    <><strong className="text-green-300">Data</strong> = a collection of facts; <strong className="text-green-300">Datum</strong> = a single data point.</>,
                    <><strong className="text-orange-300">Population</strong> = all objects; <strong className="text-orange-300">Sample</strong> = a portion representing the population.</>,
                    <><strong className="text-teal-300">Qualitative</strong> = non-numerical (categories); <strong className="text-blue-300">Quantitative</strong> = numerical (discrete/continuous).</>,
                    <>Collection methods: questionnaire, interview, observation, documentation, experiment.</>,
                    <>Presentation formats: table, bar chart, line chart, pie chart, stem-and-leaf plot.</>,
                  ] : [
                    <><strong className="text-cyan-300">統計学</strong>（学問） = 科学の一分野；<strong className="text-cyan-300">統計量</strong>（値）= データの処理で得られた数値。</>,
                    <><strong className="text-green-300">データ</strong> = 事実の集まり；<strong className="text-green-300">データ個</strong> = 1つのデータ点。</>,
                    <><strong className="text-orange-300">母集団</strong> = すべての対象；<strong className="text-orange-300">標本</strong> = 母集団を代表する一部。</>,
                    <><strong className="text-teal-300">定性的</strong> = 非数値（カテゴリー）；<strong className="text-blue-300">定量的</strong> = 数値（離散型/連続型）。</>,
                    <>収集方法：アンケート、インタビュー、観察、文書調査、実験。</>,
                    <>提示形式：表、棒グラフ、折れ線グラフ、円グラフ、茎葉図。</>,
                  ]).map((item, i) => (
                    <div key={i} className="flex gap-2"><span className="text-cyan-400 shrink-0">✅</span><p>{item}</p></div>
                  ))}
                </div>
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-cyan-200">
                  {language === "ms-MY" ? <><strong>Siap untuk meneruskan?</strong> Anda telah menguasai asas statistik. Topik seterusnya akan membincangkan pembentangan data dengan lebih mendalam, termasuk membaca dan membina plot batang dan daun, carta garis, dan jadual taburan kekerapan! 🚀</> : language === "zh-CN" ? <><strong>准备好继续了吗？</strong>你已经掌握了统计学的基础。接下来的内容将更深入地讲解数据的呈现，包括读懂和制作茎叶图、折线图和频数分布表！🚀</> : language === "ru" ? <><strong>Готовы продолжить?</strong> Вы освоили основы статистики. В следующей теме данные будут рассматриваться глубже: мы научимся читать и строить диаграммы «стебель — листья», линейные графики и таблицы распределения частот! 🚀</> : language === "id" ? <><strong>Siap lanjut?</strong> Kamu sudah menguasai fondasi statistika. Materi berikutnya akan membahas cara menyajikan data secara lebih mendalam, termasuk membaca dan membuat diagram batang daun, diagram garis, dan tabel distribusi frekuensi! 🚀</>
                  : language === "en" ? <><strong>Ready to continue?</strong> You've mastered the foundations of statistics. The next topic will cover presenting data in more depth, including reading and creating stem-and-leaf plots, line charts, and frequency distribution tables! 🚀</>
                  : <><strong>続ける準備はできていますか？</strong>統計学の基礎をマスターしました。次の単元では、茎葉図、折れ線グラフ、度数分布表の読み方と作り方を含む、より詳しいデータの提示方法を学びます！🚀</>}
                </p>
              </div>
            </div>
          </div>

        </div>

        <RangkumanSection
          gradientFrom="from-teal-900"
          gradientVia="via-cyan-900"
          gradientTo="to-sky-900"
          borderColor="border-teal-500/40"
          accentColor="text-teal-300"
          headerIcon="📊"
          judul={rst.judul}
          subjudul={rst.subjudul}
          ringkasan={rst.ringkasan}
          rumus={rst.rumus}
          tips={rst.tips}
          kesimpulan={rst.kesimpulan}
          kesimpulanBg="bg-gradient-to-r from-teal-900/80 to-cyan-900/80"
          kesimpulanBorder="border-teal-400/50"
          kesimpulanTextColor="text-teal-100"
        />

              </div>
    </div>
  );
};

export default PengantarStatistikaMateri;
