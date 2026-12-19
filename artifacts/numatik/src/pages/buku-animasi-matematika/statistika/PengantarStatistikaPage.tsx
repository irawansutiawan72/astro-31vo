import { pickLang } from "@/lib/pickLang";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, Lightbulb, Calculator, Target, Database } from "lucide-react";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { RangkumanSection } from "@/components/RangkumanSection";
import { useLanguage } from "@/contexts/LanguageContext";

const PengantarStatistikaPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const t = {
    pageTitle:  language === "ms-MY" ? "PENGENALAN STATISTIK" : language === "zh-CN" ? "统计学入门" : language === "ru" ? "ВВЕДЕНИЕ В СТАТИСТИКУ" : language === "id" ? "PENGANTAR STATISTIKA"               : language === "en" ? "INTRODUCTION TO STATISTICS"            : "統計学入門",
    breadcrumb: language === "ms-MY" ? "Gred 9 · Statistik · Matematik" : language === "zh-CN" ? "九年级 · 统计学 · 数学" : language === "ru" ? "9 класс · Статистика · Математика" : language === "id" ? "Kelas 9 · Statistika · Materi Matematika" : language === "en" ? "Grade 9 · Statistics · Mathematics" : "中学3年 · 統計学 · 数学",
    easy:       language === "ms-MY" ? "MUDAH" : language === "zh-CN" ? "简单" : language === "ru" ? "ЛЕГКО" : language === "id" ? "MUDAH"  : language === "en" ? "EASY"   : "基本",
    medium:     language === "ms-MY" ? "SEDERHANA" : language === "zh-CN" ? "中等" : language === "ru" ? "СРЕДНЕ" : language === "id" ? "SEDANG" : language === "en" ? "MEDIUM" : "標準",
    hard:       language === "ms-MY" ? "SUKAR" : language === "zh-CN" ? "困难" : language === "ru" ? "СЛОЖНО" : language === "id" ? "SULIT"  : language === "en" ? "HARD"   : "発展",
    example:    language === "ms-MY" ? "Contoh" : language === "zh-CN" ? "例题" : language === "ru" ? "Пример" : language === "id" ? "Contoh"        : language === "en" ? "Example"     : "例題",
    discussion: language === "ms-MY" ? "HURAIAN:" : language === "zh-CN" ? "解析：" : language === "ru" ? "РАЗБОР:" : language === "id" ? "PEMBAHASAN:"   : language === "en" ? "DISCUSSION:" : "解説：",
    total:      language === "ms-MY" ? "Jumlah" : language === "zh-CN" ? "合计" : language === "ru" ? "Итого" : language === "id" ? "Jumlah"    : language === "en" ? "Total"     : "合計",
    freq:       language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数",
    score:      language === "ms-MY" ? "Markah Ujian" : language === "zh-CN" ? "测验成绩" : language === "ru" ? "Балл за тест" : language === "id" ? "Nilai Ulangan" : language === "en" ? "Test Score" : "試験点数",
    backBtn:    language === "ms-MY" ? "← Kembali ke Statistik" : language === "zh-CN" ? "← 返回统计学" : language === "ru" ? "← Назад к статистике" : language === "id" ? "← Kembali ke Statistika" : language === "en" ? "← Back to Statistics" : "← 統計学に戻る",
    population: language === "ms-MY" ? "POPULASI" : language === "zh-CN" ? "总体" : language === "ru" ? "СОВОКУПНОСТЬ" : language === "id" ? "POPULASI"  : language === "en" ? "POPULATION" : "母集団",
    sample:     language === "ms-MY" ? "SAMPEL" : language === "zh-CN" ? "样本" : language === "ru" ? "ВЫБОРКА" : language === "id" ? "SAMPEL"    : language === "en" ? "SAMPLE"     : "標本",
    students:   (n: number) => language === "ms-MY" ? `${n} pelajar` : language === "zh-CN" ? `${n}名学生` : language === "ru" ? `${n} ${n % 10 === 1 && n % 100 !== 11 ? "ученик" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "ученика" : "учеников"}` : language === "id" ? `${n} siswa` : language === "en" ? `${n} students` : `${n}人`,
    selected:   language === "ms-MY" ? "Dipilih" : language === "zh-CN" ? "被选中的" : language === "ru" ? "Выбраны" : language === "id" ? "Yang dipilih"        : language === "en" ? "Selected"             : "選ばれた",
    allStudents:language === "ms-MY" ? "Semua pelajar sekolah menengah rendah" : language === "zh-CN" ? "全体初中学生" : language === "ru" ? "Все школьники основной школы" : language === "id" ? "Seluruh siswa SMP"   : language === "en" ? "All middle school students" : "中学生全員",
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
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-x-hidden overflow-y-auto">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 pt-20 pb-12">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t.pageTitle}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {t.breadcrumb}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ===== PENGANTAR ===== */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400"
              title={language === "ms-MY" ? "🌟 Mengapa Statistik Penting?" : language === "zh-CN" ? "🌟 为什么统计学很重要？" : language === "ru" ? "🌟 Почему статистика важна?" : language === "id" ? "🌟 Mengapa Statistika Penting?" : language === "en" ? "🌟 Why Is Statistics Important?" : "🌟 統計学はなぜ重要か？"} />
            <div className="px-5 pb-5 space-y-4">
              <p className="font-body text-sm text-white/80 leading-relaxed">
                {language === "ms-MY" ? ( <>Bayangkan anda ingin mengetahui markah purata rakan sekelas, atau berapa ramai pelajar yang meminati sesuatu sukan. Nah, untuk menjawab soalan seperti itu, anda memerlukan satu bidang yang dipanggil <strong className="text-cyan-300">statistik</strong>!</> ) : language === "zh-CN" ? ( <>想象一下，你想知道同学们的平均成绩，或者有多少同学喜欢某项运动。要回答这样的问题，你就需要一门叫作<strong className="text-cyan-300">统计学</strong>的学科！</> ) : language === "ru" ? ( <>Представьте, что вы хотите узнать средний балл одноклассников или сколько учеников любят определённый вид спорта. Чтобы ответить на такие вопросы, нужна наука под названием <strong className="text-cyan-300">статистика</strong>!</> ) : language === "id" ? (
                  <>Bayangkan kamu ingin tahu nilai rata-rata teman sekelasmu, atau ingin mengetahui berapa banyak siswa yang suka olahraga tertentu. Nah, untuk menjawab pertanyaan seperti itu, kamu butuh ilmu yang bernama <strong className="text-cyan-300">statistika</strong>!</>
                ) : language === "en" ? (
                  <>Imagine you want to know the average score of your classmates, or how many students like a certain sport. Well, to answer questions like that, you need a subject called <strong className="text-cyan-300">statistics</strong>!</>
                ) : (
                  <>クラスメートの平均点を知りたいとき、あるいはある特定のスポーツが好きな生徒が何人いるかを知りたいとき。そんな疑問に答えるために必要な学問が、<strong className="text-cyan-300">統計学</strong>です！</>
                )}
              </p>
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-cyan-200 leading-relaxed">
                  {language === "ms-MY" ? ( <>Statistik ada di mana-mana: laporan cuaca, keputusan tinjauan, keputusan peperiksaan kebangsaan, carta jualan, <strong className="text-cyan-300">harga saham</strong>, dan data vaksinasi. Menguasai statistik bermakna anda boleh membaca data dan membuat keputusan yang bijak! 📊🚀</> ) : language === "zh-CN" ? ( <>统计学无处不在：天气预报、调查结果、全国考试成绩、销售图表、<strong className="text-cyan-300">股票价格</strong>以及疫苗接种数据。掌握统计学，你就能读懂数据并做出明智的决策！📊🚀</> ) : language === "ru" ? ( <>Статистика повсюду: прогнозы погоды, результаты опросов, баллы национальных экзаменов, графики продаж, <strong className="text-cyan-300">курсы акций</strong> и данные о вакцинации. Освоив статистику, вы сможете читать данные и принимать разумные решения! 📊🚀</> ) : language === "id" ? (
                    <>Statistika ada di mana-mana: laporan cuaca, hasil survei, hasil ujian nasional, grafik penjualan, <strong className="text-cyan-300">harga saham</strong>, hingga data vaksinasi. Menguasai statistika berarti kamu mampu membaca dan mengambil keputusan dari data secara cerdas! 📊🚀</>
                  ) : language === "en" ? (
                    <>Statistics is everywhere: weather reports, survey results, national exam scores, sales charts, <strong className="text-cyan-300">stock prices</strong>, and vaccination data. Mastering statistics means you can read data and make smart decisions! 📊🚀</>
                  ) : (
                    <>統計学はいたるところにあります：天気予報、調査結果、全国テストの結果、売上グラフ、<strong className="text-cyan-300">株価</strong>、ワクチンデータ。統計学をマスターすれば、データを読んで賢明な意思決定ができるようになります！📊🚀</>
                  )}
                </p>
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-600/40 bg-slate-800/60">
                <img
                  src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795926713/Gemini_Generated_Image_719ttw719ttw719t_ksoaax.jpg"
                  alt={language === "ms-MY" ? "Carta Harga Saham BBCA — contoh statistik dalam kewangan dunia sebenar" : language === "zh-CN" ? "BBCA股价图——统计学在金融领域的实际应用示例" : language === "ru" ? "График курса акций BBCA — пример статистики в финансах" : language === "id" ? "Grafik Harga Saham BBCA — contoh nyata penggunaan statistika dalam dunia keuangan" : language === "en" ? "BBCA Stock Price Chart — real-world example of statistics in finance" : "BBCA株価チャート — 金融における統計の実例"}
                  className="w-full h-auto object-contain"
                />
                <div className="px-4 py-2 bg-slate-900/70">
                  <p className="font-body text-xs text-slate-400 text-center leading-relaxed">
                    📈{" "}
                    {language === "ms-MY" ? ( <><strong className="text-slate-300">Carta harga saham BBCA (Bank Central Asia)</strong> — contoh statistik dalam kewangan dunia sebenar.{" "}</> ) : language === "zh-CN" ? ( <><strong className="text-slate-300">BBCA（中亚银行）股价图</strong>——统计学在金融领域的实际应用示例。{" "}</> ) : language === "ru" ? ( <><strong className="text-slate-300">График курса акций BBCA (Bank Central Asia)</strong> — пример применения статистики в финансах.{" "}</> ) : language === "id" ? (
                      <><strong className="text-slate-300">Grafik harga saham BBCA (Bank Central Asia)</strong> — contoh nyata data statistika di dunia keuangan.{" "}</>
                    ) : language === "en" ? (
                      <><strong className="text-slate-300">BBCA (Bank Central Asia) stock price chart</strong> — a real-world example of statistics in finance.{" "}</>
                    ) : (
                      <><strong className="text-slate-300">BBCA（バンク・セントラル・アジア）株価チャート</strong> — 金融における統計の実例。{" "}</>
                    )}
                    <a href="https://pintarsaham.id/harga-wajar-saham-bbca-update-kuartal-1-2024/#google_vignette" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline hover:text-cyan-300 transition-colors">
                      {language === "ms-MY" ? "Sumber: pintarsaham.id" : language === "zh-CN" ? "来源：pintarsaham.id" : language === "ru" ? "Источник: pintarsaham.id" : language === "id" ? "Sumber: pintarsaham.id" : language === "en" ? "Source: pintarsaham.id" : "出典：pintarsaham.id"}
                    </a>
                  </p>
                </div>
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "ms-MY" ? ( <><strong>Nota:</strong> Statistik ialah topik penting dalam Gred 9. Kuasai konsep asas dahulu sebelum meneruskan kepada sukatan kecenderungan memusat dan serakan data!</> ) : language === "zh-CN" ? ( <><strong>注意：</strong>统计学是九年级的重要内容。请先掌握基本概念，再学习集中趋势的度量和数据的离散程度！</> ) : language === "ru" ? ( <><strong>Примечание:</strong> статистика — важная тема 9 класса. Сначала освойте базовые понятия, а затем переходите к мерам центральной тенденции и разброса данных!</> ) : language === "id" ? (
                    <><strong>Catatan:</strong> Statistika adalah materi penting di kelas 9. Kuasai konsep dasarnya dulu sebelum lanjut ke ukuran pemusatan dan penyebaran data!</>
                  ) : language === "en" ? (
                    <><strong>Note:</strong> Statistics is an important topic in Grade 9. Master the basic concepts first before moving on to measures of central tendency and data spread!</>
                  ) : (
                    <><strong>注意：</strong>統計学は中学3年生の重要な単元です。中心傾向の指標やデータの広がりに進む前に、まず基本的な概念をしっかり身につけましょう！</>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* ===== SUB-BAB 1: ISTILAH DASAR ===== */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Target className="w-5 h-5" />} iconColor="text-green-400"
              title={language === "ms-MY" ? "📘 Bab 1: Istilah Asas Statistik" : language === "zh-CN" ? "📘 第1章：统计学基本术语" : language === "ru" ? "📘 Глава 1: Основные статистические термины" : language === "id" ? "📘 Sub-Bab 1: Istilah Dasar dalam Statistika" : language === "en" ? "📘 Chapter 1: Basic Statistical Terminology" : "📘 第1節：統計学の基本用語"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">
                <p className="font-body text-sm font-semibold text-green-300">🎯 {language === "ms-MY" ? "Ringkasan Utama" : language === "zh-CN" ? "要点概述" : language === "ru" ? "Краткое содержание" : language === "id" ? "Ringkasan Intisari" : language === "en" ? "Key Summary" : "要点まとめ"}</p>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "ms-MY" ? "Sebelum mula mengira, kita perlu mengenali kosa kata utama dalam statistik. Terdapat beberapa istilah yang perlu anda hafal dengan baik:" : language === "zh-CN" ? "在开始计算之前，我们需要熟悉统计学中的主要词汇。以下几个术语需要牢牢记住：" : language === "ru" ? "Прежде чем переходить к вычислениям, нужно познакомиться с основными терминами статистики. Вот несколько терминов, которые стоит хорошо запомнить:" : language === "id" ? "Sebelum masuk ke perhitungan, kita perlu kenalan dulu dengan kosakata utama dalam statistika. Ada beberapa istilah yang perlu kamu hafal baik-baik:"
                  : language === "en" ? "Before diving into calculations, we need to get familiar with the main vocabulary in statistics. There are several terms you need to memorize well:"
                  : "計算に入る前に、統計学の主要な語彙に慣れ親しんでおく必要があります。しっかりと覚えておくべき用語がいくつかあります："}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">

                {/* Statistika vs Statistik */}
                <div className="bg-slate-800/60 border border-cyan-500/30 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-cyan-400 mb-2 uppercase tracking-wide">
                    📌 {language === "ms-MY" ? "Statistik lwn Nilai Statistik" : language === "zh-CN" ? "统计学与统计量" : language === "ru" ? "Статистика и статистический показатель" : language === "id" ? "Statistika vs Statistik" : language === "en" ? "Statistics vs Statistic" : "統計学 vs 統計量"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-cyan-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-cyan-300 mb-1">{language === "ms-MY" ? "Statistik" : language === "zh-CN" ? "统计学" : language === "ru" ? "Статистика" : language === "id" ? "Statistika" : language === "en" ? "Statistics" : "統計学"}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? "Ilmu yang mengumpul, menyusun, memproses dan menganalisis data, serta membuat kesimpulan daripada data tersebut." : language === "zh-CN" ? "收集、整理、处理和分析数据，并从数据中得出结论的科学。" : language === "ru" ? "Наука о сборе, организации, обработке и анализе данных и о формулировании выводов на их основе." : language === "id" ? "Ilmu yang mempelajari cara mengumpulkan, menyusun, mengolah, dan menganalisis data, serta menarik kesimpulan dari data tersebut."
                        : language === "en" ? "The science of collecting, organizing, processing, and analyzing data, and drawing conclusions from that data."
                        : "データを収集・整理・処理・分析し、そのデータから結論を導く学問。"}
                      </p>
                      <p className="font-body text-xs text-cyan-400 mt-2 italic">
                        {language === "ms-MY" ? "Contoh: Bidang Statistik digunakan oleh penyelidik dan kerajaan." : language === "zh-CN" ? "例如：研究人员和政府部门都会运用统计学。" : language === "ru" ? "Пример: статистикой пользуются исследователи и правительства." : language === "id" ? "Contoh: Bidang ilmu Statistika digunakan oleh peneliti dan pemerintah."
                        : language === "en" ? "Example: The field of Statistics is used by researchers and governments."
                        : "例：統計学という学問は、研究者や政府機関によって活用されています。"}
                      </p>
                    </div>
                    <div className="bg-indigo-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-indigo-300 mb-1">{language === "ms-MY" ? "Nilai Statistik" : language === "zh-CN" ? "统计量" : language === "ru" ? "Статистический показатель" : language === "id" ? "Statistik" : language === "en" ? "Statistic" : "統計量"}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? "Nilai atau nombor yang diperoleh daripada pemprosesan data, seperti min, median dan mod." : language === "zh-CN" ? "对数据进行处理后得到的数值，例如平均数、中位数和众数。" : language === "ru" ? "Значение, полученное в результате обработки данных, например среднее, медиана и мода." : language === "id" ? "Nilai atau angka yang dihasilkan dari pengolahan data, seperti rata-rata, median, dan modus."
                        : language === "en" ? "A value or number produced from processing data, such as the mean, median, and mode."
                        : "データの処理から得られる値や数（平均値、中央値、最頻値など）。"}
                      </p>
                      <p className="font-body text-xs text-indigo-400 mt-2 italic">
                        {language === "ms-MY" ? "Contoh: Min markah kuiz Gred 9A ialah 78. Nombor 78 ialah satu nilai statistik." : language === "zh-CN" ? "例如：九年级（A）班的测验平均分是78。数字78就是一个统计量。" : language === "ru" ? "Пример: средний балл за контрольную в 9А классе — 78. Число 78 — статистический показатель." : language === "id" ? "Contoh: Rata-rata nilai ulangan kelas 9A adalah 78. Angka 78 adalah statistik."
                        : language === "en" ? "Example: The average quiz score of Grade 9A is 78. The number 78 is a statistic."
                        : "例：9年Aクラスの小テストの平均点は78点。この78という数値が統計量です。"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Data & Datum */}
                <div className="bg-slate-800/60 border border-purple-500/30 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-purple-400 mb-2 uppercase tracking-wide">
                    📌 {language === "ms-MY" ? "Data & Datum" : language === "zh-CN" ? "数据与单个数据" : language === "ru" ? "Данные и отдельное значение" : language === "id" ? "Data & Datum" : language === "en" ? "Data & Datum" : "データ & データ個"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-purple-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-purple-300 mb-1">{language === "ms-MY" ? "Data" : language === "zh-CN" ? "数据" : language === "ru" ? "Данные" : language === "id" ? "Data" : language === "en" ? "Data" : "データ"}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? "Himpunan fakta atau maklumat (bentuk jamak bagi datum) yang dikumpulkan untuk tujuan tertentu." : language === "zh-CN" ? "为特定目的而收集的一组事实或信息（是“单个数据”的复数形式）。" : language === "ru" ? "Набор фактов или сведений, собранных с определённой целью (множественное число от datum)." : language === "id" ? "Kumpulan fakta atau informasi (jamak dari datum) yang dikumpulkan untuk suatu tujuan tertentu."
                        : language === "en" ? "A collection of facts or information (plural of datum) gathered for a specific purpose."
                        : "特定の目的のために収集された事実や情報の集まり（datumの複数形）。"}
                      </p>
                      <p className="font-body text-xs text-purple-400 mt-2 italic">
                        {language === "ms-MY" ? "Contoh: {70, 80, 75, 90, 85} ialah data markah kuiz." : language === "zh-CN" ? "例如：{70, 80, 75, 90, 85}是一组测验成绩数据。" : language === "ru" ? "Пример: {70, 80, 75, 90, 85} — данные о баллах за тест." : language === "id" ? "Contoh: {70, 80, 75, 90, 85} adalah data nilai ulangan."
                        : language === "en" ? "Example: {70, 80, 75, 90, 85} is quiz score data."
                        : "例：{70, 80, 75, 90, 85} は小テストの点数データです。"}
                      </p>
                    </div>
                    <div className="bg-pink-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-pink-300 mb-1">{language === "zh-CN" ? "单个数据" : language === "ru" ? "Отдельное значение" : "Datum"}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? "Satu nilai atau maklumat tunggal daripada keseluruhan data yang dikumpulkan." : language === "zh-CN" ? "所收集的全部数据中的单个数值或单条信息。" : language === "ru" ? "Одно значение или единица информации из всего собранного набора данных." : language === "id" ? "Satu buah nilai atau informasi tunggal dari keseluruhan data yang dikumpulkan."
                        : language === "en" ? "A single value or piece of information from the entire data collected."
                        : "収集された全データの中の1つの値または情報。"}
                      </p>
                      <p className="font-body text-xs text-pink-400 mt-2 italic">
                        {language === "ms-MY" ? "Contoh: Markah 80 ialah satu datum daripada data di atas." : language === "zh-CN" ? "例如：分数80是上面这组数据中的一个单个数据。" : language === "ru" ? "Пример: балл 80 — одно значение из приведённых выше данных." : language === "id" ? "Contoh: Nilai 80 adalah satu datum dari kumpulan data di atas."
                        : language === "en" ? "Example: The score 80 is one datum from the data above."
                        : "例：80という点数は上のデータの1つのデータ個です。"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Populasi & Sampel */}
                <div className="bg-slate-800/60 border border-orange-500/30 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-orange-400 mb-2 uppercase tracking-wide">
                    📌 {language === "ms-MY" ? "Populasi & Sampel" : language === "zh-CN" ? "总体与样本" : language === "ru" ? "Генеральная совокупность и выборка" : language === "id" ? "Populasi & Sampel" : language === "en" ? "Population & Sample" : "母集団 & 標本"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-orange-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-orange-300 mb-1">{language === "ms-MY" ? "Populasi" : language === "zh-CN" ? "总体" : language === "ru" ? "Генеральная совокупность" : language === "id" ? "Populasi" : language === "en" ? "Population" : "母集団"}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? "Keseluruhan set objek atau individu yang menjadi subjek penyelidikan atau pemerhatian." : language === "zh-CN" ? "作为研究或观察对象的全部对象或个体的集合。" : language === "ru" ? "Весь набор объектов или лиц, составляющих предмет исследования или наблюдения." : language === "id" ? "Keseluruhan objek atau individu yang menjadi subjek penelitian/pengamatan."
                        : language === "en" ? "The entire set of objects or individuals that are the subject of research or observation."
                        : "研究・観察の対象となるすべての物体や個人の集合。"}
                      </p>
                      <p className="font-body text-xs text-orange-400 mt-2 italic">
                        {language === "ms-MY" ? "Contoh: Semua pelajar sekolah menengah rendah setempat (cth. 600 pelajar) ialah populasi." : language === "zh-CN" ? "例如：当地初中的全体学生（如600名学生）就是总体。" : language === "ru" ? "Пример: все ученики местной школы (например, 600 человек) — это генеральная совокупность." : language === "id" ? "Contoh: Seluruh siswa SMP Negeri 1 (misalnya 600 siswa) adalah populasinya."
                        : language === "en" ? "Example: All students of the local middle school (e.g. 600 students) are the population."
                        : "例：ある中学校の全生徒（例えば600人）が母集団です。"}
                      </p>
                    </div>
                    <div className="bg-yellow-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-yellow-300 mb-1">{language === "ms-MY" ? "Sampel" : language === "zh-CN" ? "样本" : language === "ru" ? "Выборка" : language === "id" ? "Sampel" : language === "en" ? "Sample" : "標本"}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? "Sebahagian kecil populasi yang dipilih untuk mewakili seluruh populasi." : language === "zh-CN" ? "从总体中选取、用来代表整个总体的一小部分。" : language === "ru" ? "Небольшая часть генеральной совокупности, отобранная для представления всей совокупности." : language === "id" ? "Sebagian kecil anggota populasi yang dipilih untuk mewakili seluruh populasi."
                        : language === "en" ? "A small portion of the population selected to represent the entire population."
                        : "母集団全体を代表するために選ばれた母集団の一部。"}
                      </p>
                      <p className="font-body text-xs text-yellow-400 mt-2 italic">
                        {language === "ms-MY" ? "Contoh: 30 pelajar dipilih daripada 600 pelajar untuk mengisi borang soal selidik." : language === "zh-CN" ? "例如：从600名学生中选出30名学生填写调查问卷。" : language === "ru" ? "Пример: из 600 учеников выбрали 30, чтобы они заполнили анкету." : language === "id" ? "Contoh: 30 siswa yang dipilih dari 600 siswa untuk mengisi kuesioner."
                        : language === "en" ? "Example: 30 students chosen from 600 students to fill out a questionnaire."
                        : "例：600人の生徒の中から問診票記入のために選ばれた30人。"}
                      </p>
                    </div>
                  </div>
                  {/* Visual populasi vs sampel */}
                  <div className="mt-3 bg-slate-900/60 rounded-lg p-3 flex flex-col items-center gap-2">
                    <p className="font-body text-xs text-white/50 text-center">
                      {language === "ms-MY" ? "ILUSTRASI POPULASI DAN SAMPEL" : language === "zh-CN" ? "总体与样本示意图" : language === "ru" ? "ИЛЛЮСТРАЦИЯ: СОВОКУПНОСТЬ И ВЫБОРКА" : language === "id" ? "ILUSTRASI POPULASI DAN SAMPEL" : language === "en" ? "POPULATION AND SAMPLE ILLUSTRATION" : "母集団と標本のイラスト"}
                    </p>
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                      <div className="bg-orange-800/50 border-2 border-orange-500/60 rounded-xl px-6 py-3 text-center">
                        <p className="text-orange-300 font-bold text-xs">{t.population}</p>
                        <p className="text-white text-lg font-bold">{t.students(600)}</p>
                        <p className="text-white/50 text-xs">{t.allStudents}</p>
                      </div>
                      <div className="text-2xl text-primary">⊃</div>
                      <div className="bg-yellow-800/50 border-2 border-yellow-500/60 rounded-xl px-6 py-3 text-center">
                        <p className="text-yellow-300 font-bold text-xs">{t.sample}</p>
                        <p className="text-white text-lg font-bold">{t.students(30)}</p>
                        <p className="text-white/50 text-xs">{t.selected}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Data Kualitatif vs Kuantitatif */}
                <div className="bg-slate-800/60 border border-teal-500/30 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-teal-400 mb-2 uppercase tracking-wide">
                    📌 {language === "ms-MY" ? "Jenis Data: Kualitatif & Kuantitatif" : language === "zh-CN" ? "数据类型：定性数据与定量数据" : language === "ru" ? "Типы данных: качественные и количественные" : language === "id" ? "Jenis Data: Kualitatif & Kuantitatif" : language === "en" ? "Data Types: Qualitative & Quantitative" : "データの種類：定性的・定量的"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-teal-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-teal-300 mb-1">
                        {language === "ms-MY" ? "Data Kualitatif" : language === "zh-CN" ? "定性数据" : language === "ru" ? "Качественные данные" : language === "id" ? "Data Kualitatif" : language === "en" ? "Qualitative Data" : "定性的データ"}
                      </p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? <>Data yang <strong className="text-teal-300">bukan berbentuk nombor</strong>, tetapi terdiri daripada kategori, label atau huraian. Tidak boleh dikira secara matematik.</> : language === "zh-CN" ? <>不是<strong className="text-teal-300">数值</strong>，而是由类别、标签或描述构成的数据。无法进行数学运算。</> : language === "ru" ? <>Данные, которые <strong className="text-teal-300">не являются числами</strong>, а состоят из категорий, меток или описаний. С ними нельзя выполнять математические вычисления.</> : language === "id" ? <>Data yang <strong className="text-teal-300">tidak berupa angka</strong>, melainkan berupa kategori, label, atau deskripsi. Tidak bisa dihitung secara matematis.</>
                        : language === "en" ? <>Data that is <strong className="text-teal-300">not numerical</strong>, but consists of categories, labels, or descriptions. Cannot be calculated mathematically.</>
                        : <>数値ではなく、<strong className="text-teal-300">カテゴリー・ラベル・説明</strong>で表されるデータ。数学的に計算することはできない。</>}
                      </p>
                      <div className="mt-2 space-y-1">
                        {(language === "ms-MY" ? ["✔ Warna mata (hitam, coklat)", "✔ Jantina (lelaki, perempuan)", "✔ Jenis darah (A, B, AB, O)"] : language === "zh-CN" ? ["✔ 眼睛颜色（黑色、棕色）", "✔ 性别（男、女）", "✔ 血型（A、B、AB、O）"] : language === "ru" ? ["✔ Цвет глаз (чёрный, карий)", "✔ Пол (мужской, женский)", "✔ Группа крови (A, B, AB, O)"] : language === "id" ? ["✔ Warna mata (hitam, cokelat)", "✔ Jenis kelamin (laki-laki, perempuan)", "✔ Golongan darah (A, B, AB, O)"]
                        : language === "en" ? ["✔ Eye color (black, brown)", "✔ Gender (male, female)", "✔ Blood type (A, B, AB, O)"]
                        : ["✔ 目の色（黒、茶色）", "✔ 性別（男性、女性）", "✔ 血液型（A、B、AB、O）"]).map((s, i) => (
                          <p key={i} className="font-body text-xs text-teal-400">{s}</p>
                        ))}
                      </div>
                    </div>
                    <div className="bg-blue-900/30 rounded-lg p-3">
                      <p className="font-body text-sm font-bold text-blue-300 mb-1">
                        {language === "ms-MY" ? "Data Kuantitatif" : language === "zh-CN" ? "定量数据" : language === "ru" ? "Количественные данные" : language === "id" ? "Data Kuantitatif" : language === "en" ? "Quantitative Data" : "定量的データ"}
                      </p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">
                        {language === "ms-MY" ? <>Data yang <strong className="text-blue-300">berbentuk nombor</strong> dan boleh dikira atau diukur secara matematik.</> : language === "zh-CN" ? <>以<strong className="text-blue-300">数值</strong>表示、可以进行数学计数或测量的数据。</> : language === "ru" ? <>Данные, которые <strong className="text-blue-300">выражаются числами</strong> и могут быть сосчитаны или измерены.</> : language === "id" ? <>Data yang <strong className="text-blue-300">berupa angka</strong> dan bisa dihitung atau diukur secara matematis.</>
                        : language === "en" ? <>Data that <strong className="text-blue-300">is numerical</strong> and can be counted or measured mathematically.</>
                        : <>数値であり、<strong className="text-blue-300">数学的に計算または測定</strong>できるデータ。</>}
                      </p>
                      <div className="mt-2 space-y-1">
                        {(language === "ms-MY" ? ["✔ Tinggi: 165 cm", "✔ Markah ujian: 87", "✔ Bilangan pelajar: 32"] : language === "zh-CN" ? ["✔ 身高：165厘米", "✔ 考试成绩：87", "✔ 学生人数：32"] : language === "ru" ? ["✔ Рост: 165 см", "✔ Балл за тест: 87", "✔ Число учеников: 32"] : language === "id" ? ["✔ Tinggi badan: 165 cm", "✔ Nilai ujian: 87", "✔ Jumlah siswa: 32"]
                        : language === "en" ? ["✔ Height: 165 cm", "✔ Test score: 87", "✔ Number of students: 32"]
                        : ["✔ 身長：165 cm", "✔ 試験点数：87", "✔ 生徒数：32人"]).map((s, i) => (
                          <p key={i} className="font-body text-xs text-blue-400">{s}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 bg-blue-900/20 border border-blue-500/20 rounded-lg p-3">
                    <p className="font-body text-xs text-blue-200">
                      {language === "ms-MY" ? ( <><strong>Data Kuantitatif dibahagikan lagi:</strong><br />• <strong className="text-blue-300">Diskret</strong> → Nombor bulat (dibilang). Contoh: bilangan anak = 2<br />• <strong className="text-blue-300">Selanjar</strong> → Nombor nyata (diukur). Contoh: berat = 52.5 kg</> ) : language === "zh-CN" ? ( <><strong>定量数据还可进一步分为：</strong><br />• <strong className="text-blue-300">离散型</strong> → 整数（通过计数得到）。例如：孩子的人数 = 2<br />• <strong className="text-blue-300">连续型</strong> → 实数（通过测量得到）。例如：体重 = 52.5千克</> ) : language === "ru" ? ( <><strong>Количественные данные делятся на:</strong><br />• <strong className="text-blue-300">Дискретные</strong> → целые числа (получают подсчётом). Пример: число детей = 2<br />• <strong className="text-blue-300">Непрерывные</strong> → действительные числа (получают измерением). Пример: масса = 52,5 кг</> ) : language === "id" ? (
                        <><strong>Data Kuantitatif terbagi lagi:</strong><br />• <strong className="text-blue-300">Diskrit</strong> → Bilangan bulat (cacahan). Contoh: jumlah anak = 2<br />• <strong className="text-blue-300">Kontinu</strong> → Bilangan real (pengukuran). Contoh: berat badan = 52,5 kg</>
                      ) : language === "en" ? (
                        <><strong>Quantitative Data is further divided:</strong><br />• <strong className="text-blue-300">Discrete</strong> → Whole numbers (counted). Example: number of children = 2<br />• <strong className="text-blue-300">Continuous</strong> → Real numbers (measured). Example: weight = 52.5 kg</>
                      ) : (
                        <><strong>定量的データはさらに分類されます：</strong><br />• <strong className="text-blue-300">離散型</strong> → 整数（計測値）。例：子どもの数 = 2<br />• <strong className="text-blue-300">連続型</strong> → 実数（測定値）。例：体重 = 52.5 kg</>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "ms-MY" ? ( <><strong>Petua Membezakan:</strong> Tanya diri sendiri — "Bolehkah data ini dijumlahkan atau dipuratakan?" Jika ya → <strong>kuantitatif</strong>. Jika memuratakan tidak masuk akal (cth. memuratakan jenis darah?) → <strong>kualitatif</strong>.</> ) : language === "zh-CN" ? ( <><strong>区分小窍门：</strong>问问自己——“这些数据能求和或求平均数吗？”如果能 → <strong>定量</strong>。如果求平均数没有意义（例如求血型的平均值？）→ <strong>定性</strong>。</> ) : language === "ru" ? ( <><strong>Как различать:</strong> спросите себя: «Можно ли эти данные сложить или усреднить?» Если да → <strong>количественные</strong>. Если среднее не имеет смысла (например, средняя группа крови?) → <strong>качественные</strong>.</> ) : language === "id" ? (
                    <><strong>Tips Membedakan:</strong> Tanya diri sendiri — "Apakah data ini bisa dijumlahkan atau dirata-rata?" Jika ya → <strong>kuantitatif</strong>. Jika tidak masuk akal untuk dirata-rata (misal rata-rata golongan darah?) → <strong>kualitatif</strong>.</>
                  ) : language === "en" ? (
                    <><strong>Tip to Distinguish:</strong> Ask yourself — "Can this data be summed or averaged?" If yes → <strong>quantitative</strong>. If averaging doesn't make sense (e.g. averaging blood types?) → <strong>qualitative</strong>.</>
                  ) : (
                    <><strong>見分け方のコツ：</strong>自問してみましょう — 「このデータは合計したり平均を求めたりできるか？」はいなら → <strong>定量的</strong>。平均を求めても意味がない場合（例：血液型の平均？）→ <strong>定性的</strong>。</>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Contoh Soal Sub-Bab 1 */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Calculator className="w-5 h-5" />} iconColor="text-green-400"
              title={language === "ms-MY" ? "📝 Soalan Latihan — Istilah Asas Statistik" : language === "zh-CN" ? "📝 练习题——统计学基本术语" : language === "ru" ? "📝 Задачи для практики — основные статистические термины" : language === "id" ? "📝 Contoh Soal — Istilah Dasar Statistika" : language === "en" ? "📝 Practice Problems — Basic Statistical Terminology" : "📝 練習問題 — 統計学の基本用語"} />
            <div className="px-5 pb-5 space-y-6">

              {/* Mudah */}
              <div className="border-l-4 border-green-500 pl-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.easy}</span>
                  <span className="font-body font-semibold text-white">{t.example} 1</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="font-body text-sm text-white">
                    {language === "ms-MY" ? "Seorang guru merekod markah kuiz harian 5 orang pelajar: 70, 85, 90, 75, 80.\nTentukan: (a) Adakah data ini kualitatif atau kuantitatif? (b) Namakan satu datum daripada data ini!" : language === "zh-CN" ? "一位老师记录了5名学生的每日测验成绩：70、85、90、75、80。\n请判断：(a) 这组数据是定性数据还是定量数据？(b) 写出这组数据中的一个单个数据！" : language === "ru" ? "Учитель записал баллы 5 учеников за ежедневный тест: 70, 85, 90, 75, 80.\nОпределите: (a) Эти данные качественные или количественные? (b) Назовите одно значение из этих данных!" : language === "id" ? "Seorang guru mencatat nilai ulangan harian 5 siswa: 70, 85, 90, 75, 80.\nTentukan: (a) Apakah data tersebut kualitatif atau kuantitatif? (b) Sebutkan satu datum dari data tersebut!"
                    : language === "en" ? "A teacher records the daily quiz scores of 5 students: 70, 85, 90, 75, 80.\nDetermine: (a) Is this data qualitative or quantitative? (b) Name one datum from this data!"
                    : "ある先生が5人の生徒の日々の小テストの点数を記録しました：70、85、90、75、80。\n求めなさい：(a) このデータは定性的ですか、定量的ですか？(b) このデータから1つのデータ個を挙げなさい！"}
                  </p>
                </div>
                <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    {language === "ms-MY" ? ( <>
  <p><strong>(a)</strong> Markah kuiz ialah nombor yang boleh dikira (dipuratakan, dsb.).</p>
  <div className="bg-slate-900/50 rounded p-3"><p className="text-green-300 font-semibold">→ Data kuantitatif (diskret)</p></div>
  <p><strong>(b)</strong> Satu datum daripada data ini ialah markah <strong className="text-green-300">85</strong> (atau 70, 90, 75, 80 — pilih mana-mana satu).</p>
</> ) : language === "zh-CN" ? ( <>
  <p><strong>(a)</strong> 测验成绩是可以计算（如求平均数等）的数值。</p>
  <div className="bg-slate-900/50 rounded p-3"><p className="text-green-300 font-semibold">→ 定量数据（离散型）</p></div>
  <p><strong>(b)</strong> 这组数据中的一个单个数据是分数<strong className="text-green-300">85</strong>（也可以是70、90、75、80中的任意一个）。</p>
</> ) : language === "ru" ? ( <>
  <p><strong>(a)</strong> Баллы за тест — это числа, с которыми можно выполнять вычисления (находить среднее и т. д.).</p>
  <div className="bg-slate-900/50 rounded p-3"><p className="text-green-300 font-semibold">→ Количественные данные (дискретные)</p></div>
  <p><strong>(b)</strong> Одно значение из этих данных — балл <strong className="text-green-300">85</strong> (или 70, 90, 75, 80 — выберите любое одно).</p>
</> ) : language === "id" ? (
                      <>
                        <p><strong>(a)</strong> Data nilai ulangan berupa angka dan bisa dihitung (rata-rata, dsb).</p>
                        <div className="bg-slate-900/50 rounded p-3"><p className="text-green-300 font-semibold">→ Data kuantitatif (diskrit)</p></div>
                        <p><strong>(b)</strong> Salah satu datum dari data tersebut adalah nilai <strong className="text-green-300">85</strong> (atau 70, 90, 75, 80 — pilih salah satu).</p>
                      </>
                    ) : language === "en" ? (
                      <>
                        <p><strong>(a)</strong> Quiz scores are numbers that can be calculated (averaged, etc.).</p>
                        <div className="bg-slate-900/50 rounded p-3"><p className="text-green-300 font-semibold">→ Quantitative data (discrete)</p></div>
                        <p><strong>(b)</strong> One datum from this data is the score <strong className="text-green-300">85</strong> (or 70, 90, 75, 80 — pick any one).</p>
                      </>
                    ) : (
                      <>
                        <p><strong>(a)</strong> 小テストの点数は数値であり計算できます（平均など）。</p>
                        <div className="bg-slate-900/50 rounded p-3"><p className="text-green-300 font-semibold">→ 定量的データ（離散型）</p></div>
                        <p><strong>(b)</strong> このデータの1つのデータ個は<strong className="text-green-300">85</strong>（または70、90、75、80 — どれか1つを選ぶ）。</p>
                      </>
                    )}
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
                    {language === "ms-MY" ? "Satu kajian dijalankan ke atas semua pelajar Gred 9 Sekolah Menengah Bintang (populasi = 120 pelajar). Disebabkan kekangan masa, data hanya dikumpulkan daripada 30 pelajar. Kelaskan data berikut sebagai kualitatif atau kuantitatif:\n(i) Hobi pelajar (ii) Ketinggian pelajar (iii) Warna pakaian seragam (iv) PNGK pelajar" : language === "zh-CN" ? "对Bintang中学全体九年级学生（总体 = 120名学生）进行了一项调查。由于时间有限，只从30名学生中收集了数据。请判断下列数据是定性数据还是定量数据：\n(i) 学生的兴趣爱好 (ii) 学生的身高 (iii) 校服的颜色 (iv) 学生的平均绩点（GPA）" : language === "ru" ? "Было проведено исследование среди всех учеников 9 класса школы «Бинтанг» (генеральная совокупность = 120 учеников). Из-за нехватки времени данные собрали только у 30 учеников. Определите, какие из следующих данных качественные, а какие количественные:\n(i) Увлечения учеников (ii) Рост учеников (iii) Цвет формы (iv) Средний балл (GPA) учеников" : language === "id" ? "Sebuah penelitian dilakukan pada seluruh siswa kelas 9 SMP Bintang (populasi = 120 siswa). Karena keterbatasan waktu, hanya 30 siswa yang diambil datanya. Klasifikasikan data berikut sebagai kualitatif atau kuantitatif:\n(i) Hobi siswa   (ii) Tinggi badan siswa   (iii) Warna seragam   (iv) IPK siswa"
                    : language === "en" ? "A study was conducted on all Grade 9 students of Bintang Middle School (population = 120 students). Due to time constraints, data was collected from only 30 students. Classify the following data as qualitative or quantitative:\n(i) Students' hobbies   (ii) Students' heights   (iii) Color of uniform   (iv) Students' GPA"
                    : "ある中学校（母集団 = 生徒120人）の中学3年生全員を対象に研究が行われました。時間の制約から、30人の生徒のみデータが収集されました。以下のデータを定性的または定量的に分類しなさい：\n(i) 生徒の趣味   (ii) 生徒の身長   (iii) 制服の色   (iv) 生徒の成績評点"}
                  </p>
                </div>
                <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    {language === "ms-MY" ? ( <>
  <p><strong>Populasi:</strong> 120 pelajar Gred 9 di Sekolah Menengah Bintang.</p>
  <p><strong>Sampel:</strong> 30 pelajar yang dipilih.</p>
  <div className="bg-slate-900/50 rounded p-3 space-y-1">
    <p>(i) Hobi → kategori/label → <span className="text-teal-400 font-semibold">Kualitatif</span></p>
    <p>(ii) Ketinggian → nombor yang diukur → <span className="text-blue-400 font-semibold">Kuantitatif (Selanjar)</span></p>
    <p>(iii) Warna pakaian seragam → kategori → <span className="text-teal-400 font-semibold">Kualitatif</span></p>
    <p>(iv) PNGK → nombor, boleh dipuratakan → <span className="text-blue-400 font-semibold">Kuantitatif (Selanjar)</span></p>
  </div>
</> ) : language === "zh-CN" ? ( <>
  <p><strong>总体：</strong>Bintang中学的120名九年级学生。</p>
  <p><strong>样本：</strong>被选中的30名学生。</p>
  <div className="bg-slate-900/50 rounded p-3 space-y-1">
    <p>(i) 兴趣爱好 → 类别/标签 → <span className="text-teal-400 font-semibold">定性</span></p>
    <p>(ii) 身高 → 测量得到的数值 → <span className="text-blue-400 font-semibold">定量（连续型）</span></p>
    <p>(iii) 校服颜色 → 类别 → <span className="text-teal-400 font-semibold">定性</span></p>
    <p>(iv) 平均绩点 → 数值，可求平均数 → <span className="text-blue-400 font-semibold">定量（连续型）</span></p>
  </div>
</> ) : language === "ru" ? ( <>
  <p><strong>Генеральная совокупность:</strong> 120 учеников 9 класса школы «Бинтанг».</p>
  <p><strong>Выборка:</strong> 30 отобранных учеников.</p>
  <div className="bg-slate-900/50 rounded p-3 space-y-1">
    <p>(i) Увлечения → категория/метка → <span className="text-teal-400 font-semibold">Качественные</span></p>
    <p>(ii) Рост → измеренное число → <span className="text-blue-400 font-semibold">Количественные (непрерывные)</span></p>
    <p>(iii) Цвет формы → категория → <span className="text-teal-400 font-semibold">Качественные</span></p>
    <p>(iv) Средний балл (GPA) → число, можно усреднять → <span className="text-blue-400 font-semibold">Количественные (непрерывные)</span></p>
  </div>
</> ) : language === "id" ? (
                      <>
                        <p><strong>Populasi:</strong> 120 siswa kelas 9 SMP Bintang.</p>
                        <p><strong>Sampel:</strong> 30 siswa yang dipilih.</p>
                        <div className="bg-slate-900/50 rounded p-3 space-y-1">
                          <p>(i) Hobi → kategori/label → <span className="text-teal-400 font-semibold">Kualitatif</span></p>
                          <p>(ii) Tinggi badan → angka ukuran → <span className="text-blue-400 font-semibold">Kuantitatif Kontinu</span></p>
                          <p>(iii) Warna seragam → kategori → <span className="text-teal-400 font-semibold">Kualitatif</span></p>
                          <p>(iv) IPK → angka, bisa dirata-rata → <span className="text-blue-400 font-semibold">Kuantitatif Kontinu</span></p>
                        </div>
                      </>
                    ) : language === "en" ? (
                      <>
                        <p><strong>Population:</strong> 120 Grade 9 students at Bintang Middle School.</p>
                        <p><strong>Sample:</strong> 30 selected students.</p>
                        <div className="bg-slate-900/50 rounded p-3 space-y-1">
                          <p>(i) Hobby → category/label → <span className="text-teal-400 font-semibold">Qualitative</span></p>
                          <p>(ii) Height → measured number → <span className="text-blue-400 font-semibold">Quantitative (Continuous)</span></p>
                          <p>(iii) Uniform color → category → <span className="text-teal-400 font-semibold">Qualitative</span></p>
                          <p>(iv) GPA → number, can be averaged → <span className="text-blue-400 font-semibold">Quantitative (Continuous)</span></p>
                        </div>
                      </>
                    ) : (
                      <>
                        <p><strong>母集団：</strong>ある中学校の中学3年生120人。</p>
                        <p><strong>標本：</strong>選ばれた30人の生徒。</p>
                        <div className="bg-slate-900/50 rounded p-3 space-y-1">
                          <p>(i) 趣味 → カテゴリー/ラベル → <span className="text-teal-400 font-semibold">定性的</span></p>
                          <p>(ii) 身長 → 数値（測定値）→ <span className="text-blue-400 font-semibold">定量的（連続型）</span></p>
                          <p>(iii) 制服の色 → カテゴリー → <span className="text-teal-400 font-semibold">定性的</span></p>
                          <p>(iv) 成績評点 → 数値、平均可能 → <span className="text-blue-400 font-semibold">定量的（連続型）</span></p>
                        </div>
                      </>
                    )}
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
                    {language === "ms-MY" ? "Seorang penyelidik ingin mengetahui purata jam belajar mingguan pelajar sekolah menengah rendah di Bandar A yang berjumlah 5,000 orang. Beliau memilih sampel seramai 250 pelajar. Diberi jumlah jam belajar mingguan 250 pelajar itu ialah 3,750 jam, tentukan:\n(a) Purata jam belajar bagi sampel.\n(b) Adakah purata ini dipanggil 'nilai statistik' atau 'statistik'? Jelaskan." : language === "zh-CN" ? "一位研究人员想了解A市5000名初中学生的每周平均学习时间。他抽取了250名学生作为样本。已知这250名学生每周学习时间的总和为3750小时，求：\n(a) 样本的平均学习时间。\n(b) 这个平均数应称为“统计量”还是“统计学”？请说明。" : language === "ru" ? "Исследователь хочет узнать среднее недельное время учёбы школьников города A, всего их 5 000. Он отбирает выборку из 250 учеников. Известно, что суммарное недельное время учёбы этих 250 учеников равно 3 750 часам. Определите:\n(a) Среднее время учёбы в выборке.\n(b) Как называется это среднее — «статистический показатель» или «статистика»? Объясните." : language === "id" ? "Seorang peneliti ingin mengetahui rata-rata jam belajar siswa SMP di Kota A yang berjumlah 5.000 siswa. Ia mengambil sampel 250 siswa. Jika diketahui dari 250 siswa tersebut, total jam belajar per minggu adalah 3.750 jam, tentukan:\n(a) Rata-rata jam belajar sampel.\n(b) Apakah rata-rata ini disebut statistik atau statistika? Jelaskan."
                    : language === "en" ? "A researcher wants to find the average weekly study hours of middle school students in City A, totaling 5,000 students. They select a sample of 250 students. Given that the 250 students' total weekly study hours is 3,750 hours, determine:\n(a) The average study hours of the sample.\n(b) Is this average called a 'statistic' or 'statistics'? Explain."
                    : "ある研究者がA市の中学生（全5,000人）の週平均学習時間を調べたいと考えています。250人を標本として選びました。250人の生徒の1週間の合計学習時間が3,750時間であるとき、以下を求めなさい：\n(a) 標本の平均学習時間\n(b) この平均値は「統計量」と「統計学」のどちらと呼ばれますか？説明しなさい。"}
                  </p>
                </div>
                <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p><strong>{language === "ms-MY" ? "Langkah 1:" : language === "zh-CN" ? "步骤1：" : language === "ru" ? "Шаг 1:" : language === "id" ? "Langkah 1:" : language === "en" ? "Step 1:" : "ステップ1："}</strong>{" "}
                      {language === "ms-MY" ? "Hitung purata jam belajar bagi sampel:" : language === "zh-CN" ? "计算样本的平均学习时间：" : language === "ru" ? "Вычислим среднее время учёбы в выборке:" : language === "id" ? "Hitung rata-rata jam belajar sampel:" : language === "en" ? "Calculate the average study hours of the sample:" : "標本の平均学習時間を計算する："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <BlockMath math="\bar{x} = \frac{3750}{250} = 15" />
                      <p className="font-body text-xs text-white/50 text-center mt-1">
                        {language === "ms-MY" ? "= 15 jam/minggu" : language === "zh-CN" ? "= 15小时/周" : language === "ru" ? "= 15 ч/нед." : language === "id" ? "= 15 jam/minggu" : language === "en" ? "= 15 hours/week" : "= 週15時間"}
                      </p>
                    </div>
                    <p><strong>{language === "ms-MY" ? "Langkah 2:" : language === "zh-CN" ? "步骤2：" : language === "ru" ? "Шаг 2:" : language === "id" ? "Langkah 2:" : language === "en" ? "Step 2:" : "ステップ2："}</strong>{" "}
                      {language === "ms-MY" ? "Kenal pasti istilah yang betul:" : language === "zh-CN" ? "确定正确的术语：" : language === "ru" ? "Определим правильный термин:" : language === "id" ? "Identifikasi istilah yang tepat:" : language === "en" ? "Identify the correct term:" : "正しい用語を特定する："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3 space-y-1">
                      {language === "ms-MY" ? ( <>
  <p className="text-red-300">• Nombor <strong>15 jam/minggu</strong> ialah hasil pemprosesan data → dipanggil <strong className="text-yellow-300">Nilai Statistik</strong></p>
  <p className="text-red-300">• Proses mengumpul, memproses dan mentafsir data → dipanggil <strong className="text-cyan-300">Statistik</strong></p>
</> ) : language === "zh-CN" ? ( <>
  <p className="text-red-300">• 数值<strong>每周15小时</strong>是对数据进行处理后得到的结果 → 称为<strong className="text-yellow-300">统计量</strong></p>
  <p className="text-red-300">• 收集、处理和解释数据的过程 → 称为<strong className="text-cyan-300">统计学</strong></p>
</> ) : language === "ru" ? ( <>
  <p className="text-red-300">• Число <strong>15 ч/нед.</strong> — результат обработки данных → называется <strong className="text-yellow-300">статистическим показателем</strong></p>
  <p className="text-red-300">• Процесс сбора, обработки и интерпретации данных → называется <strong className="text-cyan-300">статистикой</strong></p>
</> ) : language === "id" ? (
                        <>
                          <p className="text-red-300">• Angka <strong>15 jam/minggu</strong> adalah hasil pengolahan data → disebut <strong className="text-yellow-300">Statistik</strong></p>
                          <p className="text-red-300">• Proses pengumpulan, pengolahan, dan interpretasi datanya → disebut <strong className="text-cyan-300">Statistika</strong></p>
                        </>
                      ) : language === "en" ? (
                        <>
                          <p className="text-red-300">• The number <strong>15 hours/week</strong> is a result of data processing → called a <strong className="text-yellow-300">Statistic</strong></p>
                          <p className="text-red-300">• The process of collecting, processing, and interpreting the data → called <strong className="text-cyan-300">Statistics</strong></p>
                        </>
                      ) : (
                        <>
                          <p className="text-red-300">• <strong>週15時間</strong>という数値はデータ処理の結果 → <strong className="text-yellow-300">統計量</strong>と呼ばれる</p>
                          <p className="text-red-300">• データの収集・処理・解釈のプロセス → <strong className="text-cyan-300">統計学</strong>と呼ばれる</p>
                        </>
                      )}
                    </div>
                    <p><strong className="text-primary">
                      {language === "ms-MY" ? "Purata = 15 jam/minggu; Nombor 15 dipanggil Nilai Statistik, bukan Statistik." : language === "zh-CN" ? "平均数 = 每周15小时；数字15称为统计量，而不是统计学。" : language === "ru" ? "Среднее = 15 ч/нед.; число 15 называется статистическим показателем, а не статистикой." : language === "id" ? "Rata-rata = 15 jam/minggu; Angka 15 disebut Statistik, bukan Statistika."
                      : language === "en" ? "Average = 15 hours/week; The number 15 is called a Statistic, not Statistics."
                      : "平均 = 週15時間；15という数値は「統計量」であり、「統計学」ではない。"}
                    </strong></p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ===== SUB-BAB 2: PENGUMPULAN DATA ===== */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Target className="w-5 h-5" />} iconColor="text-purple-400"
              title={language === "ms-MY" ? "📘 Bab 2: Kaedah Pengumpulan Data" : language === "zh-CN" ? "📘 第2章：数据收集方法" : language === "ru" ? "📘 Глава 2: Методы сбора данных" : language === "id" ? "📘 Sub-Bab 2: Cara-Cara Mengumpulkan Data" : language === "en" ? "📘 Chapter 2: Methods of Data Collection" : "📘 第2節：データの収集方法"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 space-y-2">
                <p className="font-body text-sm font-semibold text-purple-300">🎯 {language === "ms-MY" ? "Ringkasan Utama" : language === "zh-CN" ? "要点概述" : language === "ru" ? "Краткое содержание" : language === "id" ? "Ringkasan Intisari" : language === "en" ? "Key Summary" : "要点まとめ"}</p>
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "ms-MY" ? "Terdapat pelbagai cara untuk mengumpul data. Setiap kaedah mempunyai kelebihan dan kekurangan tersendiri. Memilih kaedah yang tepat sangat menentukan kualiti data yang anda perolehi!" : language === "zh-CN" ? "收集数据有多种方式，每种方法都有各自的优缺点。选择合适的方法在很大程度上决定了所得数据的质量！" : language === "ru" ? "Существует много способов собирать данные. У каждого метода есть свои достоинства и недостатки. От выбора подходящего метода во многом зависит качество полученных данных!" : language === "id" ? "Ada berbagai cara untuk mengumpulkan data. Setiap metode punya kelebihan dan kekurangannya masing-masing. Memilih metode yang tepat sangat menentukan kualitas data yang kamu dapatkan!"
                  : language === "en" ? "There are various ways to collect data. Each method has its own advantages and disadvantages. Choosing the right method greatly determines the quality of the data you obtain!"
                  : "データを収集する方法はさまざまです。それぞれの方法に長所と短所があります。適切な方法を選ぶことが、取得するデータの質を大きく左右します！"}
                </p>
              </div>

              {/* Table */}
              <div className="bg-slate-800/60 border border-purple-500/20 rounded-xl overflow-hidden">
                <div className="bg-purple-700/40 px-4 py-2">
                  <p className="font-body text-xs font-bold text-purple-200 uppercase tracking-wide">
                    📋 {language === "ms-MY" ? "Kaedah Pengumpulan Data" : language === "zh-CN" ? "数据收集方法" : language === "ru" ? "Методы сбора данных" : language === "id" ? "Metode Pengumpulan Data" : language === "en" ? "Data Collection Methods" : "データ収集方法"}
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-body">
                    <thead>
                      <tr className="bg-slate-700/50">
                        <th className="px-3 py-2 text-left text-purple-300 font-bold w-1/4">
                          {language === "ms-MY" ? "Kaedah" : language === "zh-CN" ? "方法" : language === "ru" ? "Метод" : language === "id" ? "Metode" : language === "en" ? "Method" : "方法"}
                        </th>
                        <th className="px-3 py-2 text-left text-white/70 font-semibold w-2/5">
                          {language === "ms-MY" ? "Penerangan" : language === "zh-CN" ? "说明" : language === "ru" ? "Описание" : language === "id" ? "Penjelasan" : language === "en" ? "Explanation" : "説明"}
                        </th>
                        <th className="px-3 py-2 text-left text-white/70 font-semibold">
                          {language === "ms-MY" ? "Contoh" : language === "zh-CN" ? "示例" : language === "ru" ? "Пример" : language === "id" ? "Contoh" : language === "en" ? "Example" : "例"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/40">
                      {(language === "ms-MY" ? [ ["📋 Soal Selidik / Tinjauan", "Senarai soalan bertulis yang diisi sendiri oleh responden", "Borang tinjauan kepuasan pembelajaran pelajar"], ["🗣️ Temu Bual", "Soal jawab secara langsung antara penyelidik dengan responden", "Menemu bual seorang guru tentang kaedah pengajaran"], ["👀 Pemerhatian", "Memerhati objek/peristiwa secara langsung dan merekod hasilnya", "Mengira bilangan kenderaan yang lalu"], ["📁 Dokumentasi", "Memperoleh data daripada rekod, arkib atau dokumen sedia ada", "Data gred pelajar daripada buku laporan sekolah"], ["🧪 Eksperimen", "Mengumpul data melalui percubaan dan keadaan rawatan khas", "Merekod pertumbuhan tumbuhan dengan baja yang berbeza"], ] : language === "zh-CN" ? [ ["📋 问卷调查", "由被调查者自行填写的书面问题清单", "学生学习满意度调查表"], ["🗣️ 访谈", "研究者与被调查者之间面对面的问答", "就教学方法访谈一位教师"], ["👀 观察", "直接观察对象或事件并记录结果", "统计路过车辆的数量"], ["📁 文献资料", "从现有的记录、档案或文件中获取数据", "从学校成绩册中获取学生成绩数据"], ["🧪 实验", "通过试验和特殊处理条件来收集数据", "记录使用不同肥料时植物的生长情况"], ] : language === "ru" ? [ ["📋 Анкетирование / опрос", "Письменный список вопросов, который респонденты заполняют самостоятельно", "Анкета об удовлетворённости учеников обучением"], ["🗣️ Интервью", "Прямой диалог в формате «вопрос — ответ» между исследователем и респондентом", "Интервью с учителем о методах преподавания"], ["👀 Наблюдение", "Непосредственное наблюдение за объектами или событиями и запись результатов", "Подсчёт числа проезжающих автомобилей"], ["📁 Анализ документов", "Получение данных из имеющихся записей, архивов или документов", "Данные об оценках учеников из школьных журналов"], ["🧪 Эксперимент", "Сбор данных с помощью опытов и особых условий воздействия", "Фиксация роста растений при разных удобрениях"], ] : language === "id" ? [
                        ["📋 Angket / Kuesioner", "Daftar pertanyaan tertulis yang diisi oleh responden secara mandiri", "Formulir survei kepuasan belajar siswa"],
                        ["🗣️ Wawancara", "Tanya jawab langsung antara peneliti dan narasumber", "Mewawancarai guru tentang metode mengajar"],
                        ["👀 Observasi", "Mengamati objek/peristiwa secara langsung dan mencatat hasilnya", "Menghitung jumlah kendaraan yang lewat"],
                        ["📁 Dokumentasi", "Mengambil data dari catatan, arsip, atau dokumen yang sudah ada", "Data nilai siswa dari buku raport sekolah"],
                        ["🧪 Eksperimen", "Mengumpulkan data dengan cara percobaan dan perlakuan khusus", "Mencatat pertumbuhan tanaman dengan pupuk berbeda"],
                      ] : language === "en" ? [
                        ["📋 Questionnaire / Survey", "A written list of questions filled out independently by respondents", "Student learning satisfaction survey form"],
                        ["🗣️ Interview", "Direct question-and-answer between researcher and respondent", "Interviewing a teacher about teaching methods"],
                        ["👀 Observation", "Directly observing objects/events and recording the results", "Counting the number of passing vehicles"],
                        ["📁 Documentation", "Obtaining data from existing records, archives, or documents", "Student grade data from school report books"],
                        ["🧪 Experiment", "Collecting data through trials and special treatment conditions", "Recording plant growth with different fertilizers"],
                      ] : [
                        ["📋 アンケート / 調査票", "回答者が自分で記入する質問票", "生徒の学習満足度調査票"],
                        ["🗣️ インタビュー", "研究者と回答者の直接的な質疑応答", "教授法について先生にインタビューする"],
                        ["👀 観察", "対象・出来事を直接観察して結果を記録する", "通過する車両の数を数える"],
                        ["📁 文書調査", "既存の記録・文書・アーカイブからデータを取得する", "学校の成績表から生徒の成績データを取得"],
                        ["🧪 実験", "試験や特殊な処理によってデータを収集する", "異なる肥料での植物の成長を記録する"],
                      ]).map(([method, desc, ex], i) => (
                        <tr key={i} className="hover:bg-slate-700/20">
                          <td className="px-3 py-3 font-bold" style={{ color: ["#22d3ee","#86efac","#fbbf24","#fb923c","#f472b6"][i] }}>{method}</td>
                          <td className="px-3 py-3 text-white/70">{desc}</td>
                          <td className="px-3 py-3 text-white/60">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Primer vs Sekunder */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-blue-900/30 border border-blue-500/30 rounded-xl p-4">
                  <p className="font-body text-sm font-bold text-blue-300 mb-2">
                    📤 {language === "ms-MY" ? "Data Primer" : language === "zh-CN" ? "一手数据" : language === "ru" ? "Первичные данные" : language === "id" ? "Data Primer" : language === "en" ? "Primary Data" : "一次データ"}
                  </p>
                  <p className="font-body text-xs text-white/70 leading-relaxed">
                    {language === "ms-MY" ? <>Data yang dikumpulkan <strong className="text-blue-200">secara langsung</strong> oleh penyelidik daripada sumbernya.</> : language === "zh-CN" ? <>由研究者<strong className="text-blue-200">直接</strong>从来源处收集的数据。</> : language === "ru" ? <>Данные, собранные исследователем <strong className="text-blue-200">непосредственно</strong> из источника.</> : language === "id" ? <>Data yang dikumpulkan <strong className="text-blue-200">langsung</strong> oleh peneliti dari sumbernya.</>
                    : language === "en" ? <>Data collected <strong className="text-blue-200">directly</strong> by the researcher from the source.</>
                    : <>研究者が情報源から<strong className="text-blue-200">直接</strong>収集したデータ。</>}
                  </p>
                  <p className="font-body text-xs text-blue-400 mt-2">
                    {language === "ms-MY" ? "Contoh: Menjalankan tinjauan sendiri dalam kalangan rakan sekelas." : language === "zh-CN" ? "例如：自己在同学中进行调查。" : language === "ru" ? "Пример: самостоятельный опрос среди одноклассников." : language === "id" ? "Contoh: Melakukan survei sendiri kepada teman-teman sekelas."
                    : language === "en" ? "Example: Conducting your own survey among classmates."
                    : "例：クラスメートに対して自分でアンケートを行う。"}
                  </p>
                </div>
                <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-xl p-4">
                  <p className="font-body text-sm font-bold text-indigo-300 mb-2">
                    📥 {language === "ms-MY" ? "Data Sekunder" : language === "zh-CN" ? "二手数据" : language === "ru" ? "Вторичные данные" : language === "id" ? "Data Sekunder" : language === "en" ? "Secondary Data" : "二次データ"}
                  </p>
                  <p className="font-body text-xs text-white/70 leading-relaxed">
                    {language === "ms-MY" ? <>Data yang diperoleh daripada <strong className="text-indigo-200">sumber lain</strong> (telah dikumpulkan oleh orang lain).</> : language === "zh-CN" ? <>从<strong className="text-indigo-200">其他来源</strong>获得的数据（已由他人收集）。</> : language === "ru" ? <>Данные, полученные из <strong className="text-indigo-200">другого источника</strong> (уже собранные кем-то другим).</> : language === "id" ? <>Data yang diperoleh dari <strong className="text-indigo-200">sumber lain</strong> (sudah dikumpulkan orang lain).</>
                    : language === "en" ? <>Data obtained from <strong className="text-indigo-200">another source</strong> (already collected by someone else).</>
                    : <>他者がすでに収集した<strong className="text-indigo-200">別の情報源</strong>から得たデータ。</>}
                  </p>
                  <p className="font-body text-xs text-indigo-400 mt-2">
                    {language === "ms-MY" ? "Contoh: Mengambil data penduduk daripada Badan Pusat Statistik (BPS)." : language === "zh-CN" ? "例如：从印度尼西亚中央统计局（BPS）获取人口数据。" : language === "ru" ? "Пример: использование данных о населении Центрального статистического управления (BPS)." : language === "id" ? "Contoh: Mengambil data penduduk dari Badan Pusat Statistik (BPS)."
                    : language === "en" ? "Example: Taking population data from the Central Statistics Agency."
                    : "例：中央統計局から人口データを取得する。"}
                  </p>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "ms-MY" ? <><strong>Petua:</strong> Pilih kaedah pengumpulan data mengikut keperluan anda. Soal selidik sesuai untuk responden yang ramai dengan masa terhad. Temu bual paling sesuai apabila penjelasan mendalam diperlukan. Pemerhatian sesuai apabila data tidak dapat diperoleh melalui soalan.</> : language === "zh-CN" ? <><strong>小提示：</strong>请根据需要选择数据收集方法。受访者人数多而时间有限时，问卷调查效果很好；需要深入说明时，访谈最合适；无法通过提问获得数据时，观察最为理想。</> : language === "ru" ? <><strong>Совет:</strong> выбирайте метод сбора данных в зависимости от задачи. Анкетирование хорошо подходит, когда респондентов много, а времени мало. Интервью лучше всего, когда нужны подробные объяснения. Наблюдение идеально, когда данные нельзя получить с помощью вопросов.</> : language === "id" ? <><strong>Tips:</strong> Pilih metode pengumpulan data sesuai kebutuhan. Angket cocok untuk data banyak responden dengan waktu terbatas. Wawancara cocok bila perlu penjelasan mendalam. Observasi tepat bila data tidak bisa diperoleh lewat pertanyaan.</>
                  : language === "en" ? <><strong>Tip:</strong> Choose a data collection method to suit your needs. Questionnaires work well for many respondents with limited time. Interviews are best when deep explanations are needed. Observation is ideal when data cannot be obtained through questioning.</>
                  : <><strong>ヒント：</strong>ニーズに合ったデータ収集方法を選びましょう。アンケートは時間が限られていて多くの回答者を対象とする場合に適しています。インタビューは詳しい説明が必要な場合に最適です。観察は質問では得られないデータに適しています。</>}
                </p>
              </div>
            </div>
          </div>

          {/* Contoh Soal Sub-Bab 2 */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Calculator className="w-5 h-5" />} iconColor="text-purple-400"
              title={language === "ms-MY" ? "📝 Soalan Latihan — Pengumpulan Data" : language === "zh-CN" ? "📝 练习题——数据收集" : language === "ru" ? "📝 Задачи для практики — сбор данных" : language === "id" ? "📝 Contoh Soal — Pengumpulan Data" : language === "en" ? "📝 Practice Problems — Data Collection" : "📝 練習問題 — データの収集"} />
            <div className="px-5 pb-5 space-y-6">

              {/* Mudah */}
              <div className="border-l-4 border-green-500 pl-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.easy}</span>
                  <span className="font-body font-semibold text-white">{t.example} 1</span>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <p className="font-body text-sm text-white">
                    {language === "ms-MY" ? "Rini ingin mengetahui mata pelajaran kegemaran rakan sekelasnya. Dia membuat senarai soalan yang diisi terus oleh 30 orang rakan sekelas. Apakah kaedah yang digunakan Rini? Adakah ini data primer atau sekunder?" : language === "zh-CN" ? "Rini想了解同学们最喜欢的科目。她编写了一份问题清单，让30位同学直接填写。Rini使用的是什么方法？这属于一手数据还是二手数据？" : language === "ru" ? "Рини хочет узнать, какие школьные предметы любят её одноклассники. Она составляет список вопросов, который напрямую заполняют 30 одноклассников. Какой метод использует Рини? Это первичные или вторичные данные?" : language === "id" ? "Rini ingin mengetahui mata pelajaran favorit teman-teman sekelasnya. Ia membuat daftar pertanyaan yang diisi langsung oleh 30 teman sekelasnya. Metode apa yang digunakan Rini? Termasuk data primer atau sekunder?"
                    : language === "en" ? "Rini wants to find out her classmates' favorite subjects. She creates a list of questions filled out directly by 30 classmates. What method is Rini using? Is this primary or secondary data?"
                    : "リニはクラスメートの好きな科目を知りたいと思っています。彼女は30人のクラスメートが直接記入する質問票を作りました。リニが使っている方法は何ですか？これは一次データですか、二次データですか？"}
                  </p>
                </div>
                <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p>
                      {language === "ms-MY" ? "Rini membuat senarai soalan bertulis yang diisi sendiri oleh responden." : language === "zh-CN" ? "Rini编写了一份由被调查者自行填写的书面问题清单。" : language === "ru" ? "Рини составляет письменный список вопросов, который респонденты заполняют самостоятельно." : language === "id" ? "Rini membuat daftar pertanyaan tertulis yang diisi sendiri oleh responden."
                      : language === "en" ? "Rini creates a written list of questions filled out independently by the respondents."
                      : "リニは回答者が自分で記入する筆記質問票を作成します。"}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <p className="text-green-300 font-semibold">
                        {language === "ms-MY" ? "Kaedah: Soal Selidik/Tinjauan" : language === "zh-CN" ? "方法：问卷调查" : language === "ru" ? "Метод: анкетирование / опрос" : language === "id" ? "Metode: Angket/Kuesioner" : language === "en" ? "Method: Questionnaire/Survey" : "方法：アンケート/調査票"}
                      </p>
                      <p className="text-green-300 font-semibold">
                        {language === "ms-MY" ? "Jenis: Data Primer (dikumpulkan sendiri secara langsung oleh Rini)" : language === "zh-CN" ? "类型：一手数据（由Rini本人直接收集）" : language === "ru" ? "Тип: первичные данные (собраны самой Рини напрямую)" : language === "id" ? "Jenis: Data Primer (dikumpulkan langsung oleh Rini sendiri)" : language === "en" ? "Type: Primary Data (collected directly by Rini herself)" : "種類：一次データ（リニ自身が直接収集）"}
                      </p>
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
                    {language === "ms-MY" ? "Seorang penyelidik ingin mengkaji kesan pembelajaran luar kelas terhadap tumpuan pelajar. Beliau duduk di belakang bilik darjah dan merekod tingkah laku pelajar tanpa pengetahuan mereka. Tentukan: (a) Kaedah pengumpulan data yang digunakan, (b) Mengapakah kaedah ini dipilih?" : language === "zh-CN" ? "一位研究人员想研究户外学习对学生注意力的影响。他坐在教室后排，在学生不知情的情况下记录学生的行为。请确定：(a) 所使用的数据收集方法；(b) 为什么选择这种方法？" : language === "ru" ? "Исследователь хочет изучить влияние занятий на свежем воздухе на концентрацию внимания учеников. Он сидит в конце класса и записывает поведение учеников, так что они об этом не знают. Определите: (a) какой метод сбора данных использован; (b) почему выбран именно этот метод?" : language === "id" ? "Seorang peneliti ingin meneliti pengaruh belajar di luar kelas terhadap konsentrasi siswa. Ia duduk di belakang kelas dan mencatat perilaku siswa tanpa diketahui siswanya. Tentukan: (a) Metode pengumpulan data yang digunakan, (b) Mengapa metode ini dipilih?"
                    : language === "en" ? "A researcher wants to study the effect of outdoor learning on student concentration. They sit at the back of the classroom and record student behavior without the students knowing. Determine: (a) The data collection method used, (b) Why was this method chosen?"
                    : "ある研究者が、課外学習が生徒の集中力に与える影響を研究したいと考えています。研究者は生徒に気づかれないよう、教室の後ろに座って生徒の行動を記録しました。求めなさい：(a) 使用したデータ収集方法、(b) なぜこの方法が選ばれたか？"}
                  </p>
                </div>
                <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p><strong>(a)</strong>{" "}
                      {language === "ms-MY" ? "Penyelidik memerhati dan merekod secara langsung tanpa bertanya soalan." : language === "zh-CN" ? "研究者直接观察并记录，不提问。" : language === "ru" ? "Исследователь наблюдает и записывает напрямую, не задавая вопросов." : language === "id" ? "Peneliti mengamati dan mencatat langsung tanpa bertanya."
                      : language === "en" ? "The researcher observes and records directly without asking questions."
                      : "研究者は質問せずに直接観察し、記録します。"}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <p className="text-yellow-300 font-semibold">
                        {language === "ms-MY" ? "Kaedah: Pemerhatian (pemerhatian langsung)" : language === "zh-CN" ? "方法：观察（直接观察）" : language === "ru" ? "Метод: наблюдение (непосредственное наблюдение)" : language === "id" ? "Metode: Observasi (pengamatan langsung)" : language === "en" ? "Method: Observation (direct observation)" : "方法：観察（直接観察）"}
                      </p>
                    </div>
                    <p><strong>(b)</strong>{" "}
                      {language === "ms-MY" ? "Kaedah pemerhatian dipilih kerana:" : language === "zh-CN" ? "选择观察法的原因：" : language === "ru" ? "Метод наблюдения выбран потому, что:" : language === "id" ? "Metode observasi dipilih karena:" : language === "en" ? "The observation method was chosen because:" : "観察法が選ばれた理由："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3">
                      {language === "ms-MY" ? ( <>
  <p>• Tingkah laku semula jadi pelajar hanya dapat diperhatikan secara langsung</p>
  <p>• Jika pelajar tahu mereka diperhatikan, tingkah laku mereka berubah (tidak semula jadi)</p>
  <p className="text-yellow-300 mt-1">→ Pemerhatian memberikan data yang lebih objektif untuk kes ini</p>
</> ) : language === "zh-CN" ? ( <>
  <p>• 只有通过直接观察，才能看到学生的自然行为</p>
  <p>• 如果学生知道自己被观察，行为就会改变（不再自然）</p>
  <p className="text-yellow-300 mt-1">→ 对于这种情况，观察能提供更客观的数据</p>
</> ) : language === "ru" ? ( <>
  <p>• Естественное поведение учеников можно увидеть только при непосредственном наблюдении</p>
  <p>• Если ученики знают, что за ними наблюдают, их поведение меняется (становится неестественным)</p>
  <p className="text-yellow-300 mt-1">→ В этом случае наблюдение даёт более объективные данные</p>
</> ) : language === "id" ? (
                        <>
                          <p>• Perilaku alami siswa hanya bisa diamati secara langsung</p>
                          <p>• Jika siswa tahu sedang diamati, perilaku mereka berubah (tidak alami)</p>
                          <p className="text-yellow-300 mt-1">→ Observasi memberikan data yang lebih objektif untuk kasus ini</p>
                        </>
                      ) : language === "en" ? (
                        <>
                          <p>• Students' natural behavior can only be observed directly</p>
                          <p>• If students know they are being observed, their behavior changes (not natural)</p>
                          <p className="text-yellow-300 mt-1">→ Observation provides more objective data for this case</p>
                        </>
                      ) : (
                        <>
                          <p>• 生徒の自然な行動は直接観察でしか見られない</p>
                          <p>• 観察されていることが分かると行動が変わる（不自然になる）</p>
                          <p className="text-yellow-300 mt-1">→ このケースでは観察法がより客観的なデータを提供する</p>
                        </>
                      )}
                    </div>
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
                    {language === "ms-MY" ? "Seorang penyelidik ingin mengumpul data kepuasan ibu bapa terhadap program sekolah. Populasinya ialah 800 orang ibu bapa. Beliau memilih 10% sebagai sampel dan menggunakan dua kaedah: soal selidik untuk data umum dan temu bual untuk penjelasan lanjut yang mendalam. Hitung saiz sampel, dan terangkan mengapa menggunakan dua kaedah serentak ialah pendekatan yang sesuai!" : language === "zh-CN" ? "一位研究人员想收集家长对学校各项活动的满意度数据。总体是800位家长。他抽取10%作为样本，并采用两种方法：用问卷收集一般数据，用访谈进行深入说明。请计算样本容量，并说明为什么同时使用两种方法是合适的做法！" : language === "ru" ? "Исследователь хочет собрать данные об удовлетворённости родителей школьными программами. Генеральная совокупность — 800 родителей. Он отбирает 10 % в качестве выборки и использует два метода: анкету для общих данных и интервью для углублённого уточнения. Вычислите объём выборки и объясните, почему одновременное использование двух методов — подходящий подход!" : language === "id" ? "Seorang peneliti ingin mengumpulkan data tentang tingkat kepuasan orang tua terhadap program sekolah. Populasi adalah 800 orang tua siswa. Ia memilih 10% sebagai sampel dan menggunakan dua metode: angket untuk data umum dan wawancara untuk klarifikasi mendalam. Hitunglah jumlah sampel, dan jelaskan mengapa menggunakan dua metode sekaligus merupakan pendekatan yang tepat!"
                    : language === "en" ? "A researcher wants to collect data on parent satisfaction with school programs. The population is 800 parents. They select 10% as a sample and use two methods: a questionnaire for general data and interviews for in-depth clarification. Calculate the sample size, and explain why using two methods at once is an appropriate approach!"
                    : "ある研究者が、学校のプログラムに対する保護者の満足度に関するデータを収集したいと考えています。母集団は保護者800人です。10%を標本として選び、一般データには調査票、詳細な確認にはインタビューの2種類の方法を使用します。標本サイズを計算し、2つの方法を同時に使用することがなぜ適切なアプローチであるかを説明しなさい！"}
                  </p>
                </div>
                <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                  <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.discussion}</p>
                  <div className="space-y-2 font-body text-sm text-white/80">
                    <p><strong>{language === "ms-MY" ? "Langkah 1:" : language === "zh-CN" ? "步骤1：" : language === "ru" ? "Шаг 1:" : language === "id" ? "Langkah 1:" : language === "en" ? "Step 1:" : "ステップ1："}</strong>{" "}
                      {language === "ms-MY" ? "Kira saiz sampel:" : language === "zh-CN" ? "计算样本容量：" : language === "ru" ? "Вычислим объём выборки:" : language === "id" ? "Hitung jumlah sampel:" : language === "en" ? "Calculate the sample size:" : "標本サイズを計算する："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <BlockMath math="\text{n} = 10\% \times 800 = \frac{10}{100} \times 800 = 80" />
                      <p className="font-body text-xs text-white/50 text-center mt-1">
                        {language === "ms-MY" ? "80 ibu bapa" : language === "zh-CN" ? "80位家长" : language === "ru" ? "80 родителей" : language === "id" ? "80 orang tua" : language === "en" ? "80 parents" : "80人の保護者"}
                      </p>
                    </div>
                    <p><strong>{language === "ms-MY" ? "Langkah 2:" : language === "zh-CN" ? "步骤2：" : language === "ru" ? "Шаг 2:" : language === "id" ? "Langkah 2:" : language === "en" ? "Step 2:" : "ステップ2："}</strong>{" "}
                      {language === "ms-MY" ? "Sebab menggunakan dua kaedah:" : language === "zh-CN" ? "使用两种方法的原因：" : language === "ru" ? "Причины использования двух методов:" : language === "id" ? "Alasan penggunaan dua metode:" : language === "en" ? "Reasons for using two methods:" : "2つの方法を使う理由："}
                    </p>
                    <div className="bg-slate-900/50 rounded p-3 space-y-1">
                      {language === "ms-MY" ? ( <>
  <p>• <strong className="text-cyan-300">Soal selidik:</strong> Cekap untuk 80 responden, menjimatkan masa, boleh diisi serentak</p>
  <p>• <strong className="text-cyan-300">Temu bual:</strong> Mendedahkan sebab yang lebih mendalam di sebalik jawapan soal selidik</p>
  <p>• Menggabungkan kedua-duanya → data menjadi lebih <strong className="text-yellow-300">menyeluruh</strong> (kuantitatif + kualitatif)</p>
</> ) : language === "zh-CN" ? ( <>
  <p>• <strong className="text-cyan-300">问卷调查：</strong>对80位受访者来说效率高、省时间，可以同时填写</p>
  <p>• <strong className="text-cyan-300">访谈：</strong>能够挖掘问卷答案背后更深层的原因</p>
  <p>• 将两者结合 → 数据更<strong className="text-yellow-300">全面</strong>（定量 + 定性）</p>
</> ) : language === "ru" ? ( <>
  <p>• <strong className="text-cyan-300">Анкета:</strong> эффективна для 80 респондентов, экономит время, её можно заполнять одновременно</p>
  <p>• <strong className="text-cyan-300">Интервью:</strong> выявляет более глубокие причины ответов в анкете</p>
  <p>• Сочетание обоих методов → данные становятся более <strong className="text-yellow-300">полными</strong> (количественные + качественные)</p>
</> ) : language === "id" ? (
                        <>
                          <p>• <strong className="text-cyan-300">Angket:</strong> Efisien untuk 80 responden, menghemat waktu, bisa diisi bersamaan</p>
                          <p>• <strong className="text-cyan-300">Wawancara:</strong> Menggali alasan mendalam di balik jawaban angket</p>
                          <p>• Kombinasi keduanya → data lebih <strong className="text-yellow-300">komprehensif</strong> (kuantitatif + kualitatif)</p>
                        </>
                      ) : language === "en" ? (
                        <>
                          <p>• <strong className="text-cyan-300">Questionnaire:</strong> Efficient for 80 respondents, saves time, can be filled simultaneously</p>
                          <p>• <strong className="text-cyan-300">Interview:</strong> Uncovers deeper reasons behind questionnaire answers</p>
                          <p>• Combining both → data is more <strong className="text-yellow-300">comprehensive</strong> (quantitative + qualitative)</p>
                        </>
                      ) : (
                        <>
                          <p>• <strong className="text-cyan-300">調査票：</strong>80人の回答者に効率的で、時間を節約でき、同時に記入可能</p>
                          <p>• <strong className="text-cyan-300">インタビュー：</strong>調査票の回答の背後にある深い理由を引き出す</p>
                          <p>• 両方の組み合わせ → データがより<strong className="text-yellow-300">包括的</strong>（定量的＋定性的）</p>
                        </>
                      )}
                    </div>
                    <p><strong className="text-primary">
                      {language === "ms-MY" ? "Sampel = 80 orang; dua kaedah digunakan untuk menjadikan data lebih lengkap dan sah." : language === "zh-CN" ? "样本 = 80人；采用两种方法，使数据更完整、更有效。" : language === "ru" ? "Выборка = 80 человек; два метода используются, чтобы данные были более полными и достоверными." : language === "id" ? "Sampel = 80 orang; dua metode digunakan agar data lebih lengkap dan valid."
                      : language === "en" ? "Sample = 80 people; two methods are used to make the data more complete and valid."
                      : "標本 = 80人；2つの方法を使うことでデータがより完全で有効になる。"}
                    </strong></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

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

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/buku-animasi-matematika/statistika")}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {t.backBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PengantarStatistikaPage;
