import { pickLang } from "@/lib/pickLang";
import { BookOpen, Lightbulb, Calculator, Target, Database } from "lucide-react";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";

const basicsId = {
  title: "Pengantar: data dan statistika",
  intro: "Data adalah fakta atau informasi yang dikumpulkan. Statistika mencakup cara mengumpulkan, mengolah, menyajikan, menganalisis, dan menarik kesimpulan dari data.",
  qualitativeTitle: "Data kualitatif",
  qualitativeDesc: "Data berupa kategori atau sifat, bukan hasil pengukuran angka, misalnya jenis transportasi.",
  quantitativeTitle: "Data kuantitatif",
  quantitativeDesc: "Data berupa angka yang dapat dihitung atau diukur, misalnya jumlah siswa atau tinggi badan.",
  populationTitle: "Populasi",
  populationDesc: "Seluruh objek atau individu yang menjadi sasaran penelitian.",
  sampleTitle: "Sampel",
  sampleDesc: "Sebagian anggota populasi yang dipilih untuk diteliti.",
  sampleNote: "Sampel sebaiknya mewakili populasi agar kesimpulan penelitian dapat dipercaya.",
  methodsTitle: "Cara mengumpulkan data",
  methods: "Wawancara: bertanya langsung; angket: meminta respon melalui pertanyaan tertulis; observasi: mengamati langsung; dokumentasi: memakai catatan atau sumber yang tersedia.",
};

type Basics = typeof basicsId;

const basicsEn: Basics = {
  title: "Introduction: data and statistics",
  intro: "Data are facts or information collected for a study. Statistics covers how data are collected, processed, presented, analyzed, and used to draw conclusions.",
  qualitativeTitle: "Qualitative data",
  qualitativeDesc: "Data expressed as categories or qualities rather than measurements, such as transportation type.",
  quantitativeTitle: "Quantitative data",
  quantitativeDesc: "Data expressed as numbers that can be counted or measured, such as student counts or height.",
  populationTitle: "Population",
  populationDesc: "The complete set of objects or individuals being studied.",
  sampleTitle: "Sample",
  sampleDesc: "A subset of the population selected for study.",
  sampleNote: "A sample should represent the population so the study's conclusions are reliable.",
  methodsTitle: "Ways to collect data",
  methods: "Interview: ask people directly; questionnaire: collect responses to written questions; observation: observe directly; documentation: use existing records or sources.",
};

const basicsMsMY: Basics = {
  title: "Pengenalan: data dan statistik",
  intro: "Data ialah fakta atau maklumat yang dikumpulkan untuk sesuatu kajian. Statistik merangkumi cara mengumpulkan, memproses, mempersembahkan dan menganalisis data serta membuat kesimpulan.",
  qualitativeTitle: "Data kualitatif",
  qualitativeDesc: "Data dalam bentuk kategori atau sifat, bukan hasil ukuran angka, seperti jenis pengangkutan.",
  quantitativeTitle: "Data kuantitatif",
  quantitativeDesc: "Data dalam bentuk angka yang boleh dihitung atau diukur, seperti bilangan murid atau ketinggian.",
  populationTitle: "Populasi",
  populationDesc: "Keseluruhan objek atau individu yang menjadi sasaran kajian.",
  sampleTitle: "Sampel",
  sampleDesc: "Sebahagian anggota populasi yang dipilih untuk dikaji.",
  sampleNote: "Sampel sepatutnya mewakili populasi supaya kesimpulan kajian boleh dipercayai.",
  methodsTitle: "Cara mengumpulkan data",
  methods: "Temu bual: bertanya secara langsung; soal selidik: mengumpulkan jawapan melalui soalan bertulis; pemerhatian: memerhati secara langsung; dokumentasi: menggunakan rekod atau sumber sedia ada.",
};

const basicsJa: Basics = {
  title: "導入：データと統計",
  intro: "データとは、調査のために集めた事実や情報です。統計学では、データの収集・処理・提示・分析を行い、結論を導きます。",
  qualitativeTitle: "質的データ",
  qualitativeDesc: "交通手段の種類など、数値の測定結果ではなく、分類や性質で表されるデータです。",
  quantitativeTitle: "量的データ",
  quantitativeDesc: "生徒数や身長など、数えたり測ったりできる数値データです。",
  populationTitle: "母集団",
  populationDesc: "調査対象となるすべての対象や人々です。",
  sampleTitle: "標本",
  sampleDesc: "調査のために母集団から選ばれた一部です。",
  sampleNote: "調査結果を信頼できるものにするため、標本は母集団を適切に代表する必要があります。",
  methodsTitle: "データの集め方",
  methods: "インタビュー：直接質問する。質問紙：書面の質問で回答を集める。観察：対象を直接観察する。資料調査：既存の記録や資料を使う。",
};

const basicsZhCN: Basics = {
  title: "导入：数据与统计学",
  intro: "数据是为研究收集的事实或信息。统计学涉及数据的收集、整理、呈现、分析以及据此得出结论。",
  qualitativeTitle: "定性数据",
  qualitativeDesc: "以类别或特征表示、而非通过数值测量得到的数据，例如交通方式。",
  quantitativeTitle: "定量数据",
  quantitativeDesc: "可以计数或测量的数值数据，例如学生人数或身高。",
  populationTitle: "总体",
  populationDesc: "研究所关注的全部对象或个体。",
  sampleTitle: "样本",
  sampleDesc: "从总体中选出用于研究的一部分个体。",
  sampleNote: "样本应能代表总体，这样研究结论才更可信。",
  methodsTitle: "数据收集方法",
  methods: "访谈：直接提问；问卷：通过书面问题收集回答；观察：直接观察对象；资料收集：使用已有记录或资料。",
};

const basicsRu: Basics = {
  title: "Введение: данные и статистика",
  intro: "Данные — это факты или сведения, собранные для исследования. Статистика охватывает сбор, обработку, представление и анализ данных, а также формулирование выводов.",
  qualitativeTitle: "Качественные данные",
  qualitativeDesc: "Данные в виде категорий или характеристик, а не числовых измерений, например вид транспорта.",
  quantitativeTitle: "Количественные данные",
  quantitativeDesc: "Числовые данные, которые можно подсчитать или измерить, например число учеников или рост.",
  populationTitle: "Генеральная совокупность",
  populationDesc: "Все объекты или люди, рассматриваемые в исследовании.",
  sampleTitle: "Выборка",
  sampleDesc: "Часть генеральной совокупности, отобранная для исследования.",
  sampleNote: "Выборка должна представлять генеральную совокупность, чтобы выводам исследования можно было доверять.",
  methodsTitle: "Способы сбора данных",
  methods: "Интервью: прямые вопросы; анкета: сбор ответов на письменные вопросы; наблюдение: непосредственное изучение объекта; документы: использование имеющихся записей и источников.",
};

const basicsTrans = {
  id: basicsId,
  en: basicsEn,
  "ms-MY": basicsMsMY,
  ja: basicsJa,
  "zh-CN": basicsZhCN,
  ru: basicsRu,
} satisfies Record<Language, Basics>;

const PengantarStatistikaMateri = () => {
  const { language } = useLanguage();
  const basics = pickLang(basicsTrans, language);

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


  /* ── Chart data (language-neutral numbers) ── */
  const DATA = [
    { nilai: 50,  f: 2,  pct: "6,7%",  deg: "24°",  color: "#818cf8", turus: "||" },
    { nilai: 60,  f: 5,  pct: "16,7%", deg: "60°",  color: "#22d3ee", turus: "|||||" },
    { nilai: 70,  f: 10, pct: "33,3%", deg: "120°", color: "#22c55e", turus: "||||| |||||" },
    { nilai: 80,  f: 8,  pct: "26,7%", deg: "96°",  color: "#f59e0b", turus: "||||| |||" },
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

          {/* ===== PENGANTAR ===== */}


          {/* ===== SUB-BAB 1: ISTILAH DASAR ===== */}


          {/* Contoh Soal Sub-Bab 1 */}


          {/* ===== SUB-BAB 2: PENGUMPULAN DATA ===== */}


          {/* Contoh Soal Sub-Bab 2 */}


          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Database className="w-5 h-5" />} iconColor="text-blue-400" title={basics.title} />
            <div className="px-5 pb-5 space-y-4">
              <p className="font-body text-sm text-white/80 leading-relaxed">{basics.intro}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: basics.qualitativeTitle, description: basics.qualitativeDesc },
                  { title: basics.quantitativeTitle, description: basics.quantitativeDesc },
                  { title: basics.populationTitle, description: basics.populationDesc },
                  { title: basics.sampleTitle, description: basics.sampleDesc },
                ].map(({ title, description }) => (
                  <div key={title} className="bg-slate-800/60 border border-blue-500/20 rounded-lg p-3">
                    <p className="font-body text-sm font-bold text-blue-300">{title}</p>
                    <p className="font-body text-xs text-white/70 mt-1">{description}</p>
                  </div>
                ))}
              </div>
              <p className="font-body text-xs text-yellow-200">{basics.sampleNote}</p>
              <div className="bg-slate-800/60 border border-cyan-500/20 rounded-lg p-3">
                <p className="font-body text-sm font-bold text-cyan-300">{basics.methodsTitle}</p>
                <p className="font-body text-xs text-white/70 mt-1">{basics.methods}</p>
              </div>
            </div>
          </div>

          {/* ===== SUB-BAB 3: PENYAJIAN DATA ===== */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Target className="w-5 h-5" />} iconColor="text-cyan-400"
              title={language === "ms-MY" ? "Bab 3: Kaedah Pembentangan Data" : language === "zh-CN" ? "第3章：数据的呈现方式" : language === "ru" ? "Глава 3: Способы представления данных" : language === "id" ? "Cara-Cara Menyajikan Data" : language === "en" ? "Chapter 3: Methods of Data Presentation" : "第3節：データの提示方法"} />
            <div className="px-5 pb-5 space-y-4">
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



            </div>
          </div>

          {/* Contoh Soal Sub-Bab 3 */}


          {/* ===== RANGKUMAN ===== */}


        </div>




      </div>
    </div>
  );
};

export default PengantarStatistikaMateri;
