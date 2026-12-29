import React, { useState } from "react";
import { ChevronUp, Lightbulb, Target, Layers } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";

const RuangSampelPage = () => {
  const { language } = useLanguage();
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "intro",
    "konsep1", "contoh1a", "contoh1b", "contoh1c",
    "konsep2", "contoh2a", "contoh2b", "contoh2c",
    "rangkuman",
  ]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  // ── Coin labels (language-adaptive) ──────────────────────────────
  const coinH = language === "ms-MY" ? "H" : language === "zh-CN" ? "正" : language === "ru" ? "О" : language === "id" ? "A" : language === "en" ? "H" : "表";
  const coinT = language === "ms-MY" ? "T" : language === "zh-CN" ? "反" : language === "ru" ? "Р" : language === "id" ? "G" : language === "en" ? "T" : "裏";
  const coinHLabel = language === "ms-MY" ? "Kepala" : language === "zh-CN" ? "正面" : language === "ru" ? "Орёл" : language === "id" ? "Angka" : language === "en" ? "Heads" : "表面";
  const coinTLabel = language === "ms-MY" ? "Ekor" : language === "zh-CN" ? "反面" : language === "ru" ? "Решка" : language === "id" ? "Gambar" : language === "en" ? "Tails" : "裏面";

  // ── KaTeX units ──────────────────────────────────────────────────
  const kKartu = language === "ms-MY" ? "\\mathrm{kad}" : language === "zh-CN" ? "\\mathrm{张牌}" : language === "ru" ? "\\mathrm{карт}" : language === "id" ? "\\mathrm{kartu}" : language === "en" ? "\\mathrm{cards}" : "\\mathrm{枚}";
  const kSuit  = language === "ms-MY" ? "\\mathrm{jenis}" : language === "zh-CN" ? "\\mathrm{花色}" : language === "ru" ? "\\mathrm{мастей}" : language === "id" ? "\\mathrm{suit}"  : language === "en" ? "\\mathrm{suits}" : "\\mathrm{スート}";
  const kPasanganTerurut = language === "ms-MY" ? "\\mathrm{pasangan\\;tertib}" : language === "zh-CN" ? "\\mathrm{有序对}" : language === "ru" ? "\\mathrm{упорядоченных\\;пар}" : language === "id"
    ? "\\mathrm{pasangan\\;terurut}"
    : language === "en"
    ? "\\mathrm{ordered\\;pairs}"
    : "\\mathrm{順序対}";

  // ── Translations ─────────────────────────────────────────────────
  const t = {
    title:     language === "ms-MY" ? "RUANG SAMPEL & TITIK SAMPEL" : language === "zh-CN" ? "样本空间与样本点" : language === "ru" ? "ПРОСТРАНСТВО ИСХОДОВ И ЭЛЕМЕНТАРНЫЙ ИСХОД" : language === "id" ? "RUANG SAMPEL & TITIK SAMPEL"  : language === "en" ? "SAMPLE SPACE & SAMPLE POINT" : "標本空間と標本点",
    subtitle:  language === "ms-MY" ? "Peristiwa Mudah & Peristiwa Majmuk" : language === "zh-CN" ? "简单事件与复合事件" : language === "ru" ? "Простые и составные события" : language === "id" ? "Kejadian Tunggal & Kejadian Majemuk" : language === "en" ? "Simple Events & Compound Events" : "単純事象と複合事象",
    breadcrumb:language === "ms-MY" ? "Gred 9 · Kebarangkalian · Matematik" : language === "zh-CN" ? "九年级 · 概率 · 数学" : language === "ru" ? "9 класс · Вероятность · Математика" : language === "id" ? "Kelas 9 · Peluang · Materi Matematika" : language === "en" ? "Grade 9 · Probability · Mathematics" : "中学3年 · 確率 · 数学",
    imgAlt:    language === "ms-MY" ? "Melambung syiling – ilustrasi ruang sampel" : language === "zh-CN" ? "抛硬币——样本空间示意图" : language === "ru" ? "Бросание монеты – иллюстрация пространства исходов" : language === "id" ? "Melempar koin – ilustrasi ruang sampel" : language === "en" ? "Tossing a coin – sample space illustration" : "コイン投げ – 標本空間の図解",

    mudah: language === "ms-MY" ? "MUDAH" : language === "zh-CN" ? "简单" : language === "ru" ? "ЛЕГКО" : language === "id" ? "MUDAH"  : language === "en" ? "EASY"   : "基本",
    sedang:language === "ms-MY" ? "SEDERHANA" : language === "zh-CN" ? "中等" : language === "ru" ? "СРЕДНЕ" : language === "id" ? "SEDANG" : language === "en" ? "MEDIUM" : "標準",
    sulit: language === "ms-MY" ? "SUKAR" : language === "zh-CN" ? "困难" : language === "ru" ? "СЛОЖНО" : language === "id" ? "SULIT"  : language === "en" ? "HARD"   : "発展",
    soal:  language === "ms-MY" ? "Soalan" : language === "zh-CN" ? "题目" : language === "ru" ? "Задача" : language === "id" ? "Soal"   : language === "en" ? "Problem": "問題",
    pembahasan: language === "ms-MY" ? "✅ Penyelesaian" : language === "zh-CN" ? "✅ 解答" : language === "ru" ? "✅ Решение" : language === "id" ? "✅ Pembahasan" : language === "en" ? "✅ Solution" : "✅ 解答",

    // ── Intro ──────────────────────────────────────────────────────
    introTitle: language === "ms-MY" ? "Ruang Sampel" : language === "zh-CN" ? "样本空间" : language === "ru" ? "Пространство исходов" : language === "id" ? "Ruang Sampel" : language === "en" ? "Sample Space" : "標本空間",
    notasiTitle:language === "ms-MY" ? "📌 Tatatanda Utama" : language === "zh-CN" ? "📌 重要符号" : language === "ru" ? "📌 Основные обозначения" : language === "id" ? "📌 Notasi Penting" : language === "en" ? "📌 Key Notation" : "📌 重要な記号",
    notasiS:    language === "ms-MY" ? "= ruang sampel," : language === "zh-CN" ? "= 样本空间," : language === "ru" ? "= пространство исходов," : language === "id" ? "= ruang sampel," : language === "en" ? "= sample space," : "= 標本空間,",
    notasiNS:   language === "ms-MY" ? "= bilangan titik sampel" : language === "zh-CN" ? "= 样本点的个数" : language === "ru" ? "= число элементарных исходов" : language === "id" ? "= banyaknya titik sampel" : language === "en" ? "= number of sample points" : "= 標本点の個数",
    notasiK:    language === "ms-MY" ? "= suatu peristiwa tertentu," : language === "zh-CN" ? "= 某个事件," : language === "ru" ? "= некоторое событие," : language === "id" ? "= kejadian tertentu," : language === "en" ? "= a specific event," : "= 特定の事象,",
    notasiNK:   language === "ms-MY" ? "= bilangan ahli peristiwa" : language === "zh-CN" ? "= 事件所含元素的个数" : language === "ru" ? "= число элементов события" : language === "id" ? "= banyaknya anggota kejadian" : language === "en" ? "= number of members of event" : "= 事象の要素の個数",

    // ── Sub-bab 1 ──────────────────────────────────────────────────
    sub1Title: language === "ms-MY" ? "📘 Bab 1: Ruang Sampel — Peristiwa Mudah" : language === "zh-CN" ? "📘 第1章:样本空间——简单事件" : language === "ru" ? "📘 Глава 1: Пространство исходов — простые события" : language === "id" ? "📘 Sub-Bab 1: Ruang Sampel Kejadian Tunggal" : language === "en" ? "📘 Chapter 1: Sample Space — Simple Events" : "📘 第1節：単純事象の標本空間",
    summaryLabel: language === "ms-MY" ? "🎯 Konsep Utama" : language === "zh-CN" ? "🎯 核心概念" : language === "ru" ? "🎯 Ключевая идея" : language === "id" ? "🎯 Ringkasan Intisari" : language === "en" ? "🎯 Key Concept" : "🎯 重要概念",
    coinTitle: language === "ms-MY" ? "🪙 a. Syiling" : language === "zh-CN" ? "🪙 a. 硬币" : language === "ru" ? "🪙 а. Монета" : language === "id" ? "🪙 a. Uang Koin" : language === "en" ? "🪙 a. Coin" : "🪙 a. コイン",
    coinImgAlt:language === "ms-MY" ? "Syiling" : language === "zh-CN" ? "硬币" : language === "ru" ? "Монета" : language === "id" ? "Uang koin Rp1.000" : language === "en" ? "Coin" : "コイン",
    dieTitle:  language === "ms-MY" ? "🎲 b. Dadu Enam Sisi" : language === "zh-CN" ? "🎲 b. 六面骰子" : language === "ru" ? "🎲 б. Игральный кубик" : language === "id" ? "🎲 b. Dadu Bermuka Enam" : language === "en" ? "🎲 b. Six-Sided Die" : "🎲 b. 六面サイコロ",
    dieFace:   language === "ms-MY" ? "Muka Dadu" : language === "zh-CN" ? "骰子点数" : language === "ru" ? "Грань кубика" : language === "id" ? "Mata Dadu" : language === "en" ? "Die Face" : "目の数",
    dieEven:   language === "ms-MY" ? "Genap?" : language === "zh-CN" ? "偶数?" : language === "ru" ? "Чётное?" : language === "id" ? "Genap?" : language === "en" ? "Even?" : "偶数?",
    diePrime:  language === "ms-MY" ? "Perdana?" : language === "zh-CN" ? "质数?" : language === "ru" ? "Простое?" : language === "id" ? "Prima?" : language === "en" ? "Prime?" : "素数?",
    dieOdd:    language === "ms-MY" ? "Ganjil?" : language === "zh-CN" ? "奇数?" : language === "ru" ? "Нечётное?" : language === "id" ? "Ganjil?" : language === "en" ? "Odd?" : "奇数?",
    cardTitle: language === "ms-MY" ? "🃏 c. Kad Permainan" : language === "zh-CN" ? "🃏 c. 扑克牌" : language === "ru" ? "🃏 в. Игральные карты" : language === "id" ? "🃏 c. Kartu Bridge" : language === "en" ? "🃏 c. Playing Cards" : "🃏 c. トランプ",
    cardUnit:  language === "ms-MY" ? "kad" : language === "zh-CN" ? "张牌" : language === "ru" ? "карт" : language === "id" ? "kartu" : language === "en" ? "cards" : "枚",

    // ── Sub-bab 1 Examples ─────────────────────────────────────────

    // ── Sub-bab 2 ──────────────────────────────────────────────────
    sub2Title:     language === "ms-MY" ? "📗 Bab 2: Ruang Sampel — Peristiwa Majmuk" : language === "zh-CN" ? "📗 第2章:样本空间——复合事件" : language === "ru" ? "📗 Глава 2: Пространство исходов — составные события" : language === "id" ? "📗 Sub-Bab 2: Ruang Sampel Kejadian Majemuk" : language === "en" ? "📗 Chapter 2: Sample Space — Compound Events" : "📗 第2節：複合事象の標本空間",
    sub2Multiply:  language === "ms-MY" ? "Darabkan bilangan kesudahan bagi setiap objek!" : language === "zh-CN" ? "把每个对象的结果数相乘!" : language === "ru" ? "Перемножьте числа исходов для каждого объекта!" : language === "id" ? "Kalikan banyaknya kemungkinan masing-masing alat!" : language === "en" ? "Multiply the number of outcomes for each object!" : "各道具の場合の数を掛け合わせます！",
    twoCoinTitle:  language === "ms-MY" ? "🪙🪙 a. Melambung Dua Syiling" : language === "zh-CN" ? "🪙🪙 a. 抛两枚硬币" : language === "ru" ? "🪙🪙 а. Бросание двух монет" : language === "id" ? "🪙🪙 a. Pengetosan Dua Koin"   : language === "en" ? "🪙🪙 a. Tossing Two Coins"      : "🪙🪙 a. コインを2枚投げる",
    threeCoinTitle:language === "ms-MY" ? "🪙🪙🪙 b. Melambung Tiga Syiling" : language === "zh-CN" ? "🪙🪙🪙 b. 抛三枚硬币" : language === "ru" ? "🪙🪙🪙 б. Бросание трёх монет" : language === "id" ? "🪙🪙🪙 b. Pengetosan Tiga Koin" : language === "en" ? "🪙🪙🪙 b. Tossing Three Coins" : "🪙🪙🪙 b. コインを3枚投げる",
    treeDiagram:   language === "ms-MY" ? "🌳 Gambar Rajah Pokok" : language === "zh-CN" ? "🌳 树状图" : language === "ru" ? "🌳 Дерево возможных исходов" : language === "id" ? "🌳 Diagram Pohon" : language === "en" ? "🌳 Tree Diagram" : "🌳 樹形図",
    coin1:  language === "ms-MY" ? "Syiling 1" : language === "zh-CN" ? "硬币1" : language === "ru" ? "Монета 1" : language === "id" ? "Koin 1" : language === "en" ? "Coin 1" : "コイン1",
    coin2:  language === "ms-MY" ? "Syiling 2" : language === "zh-CN" ? "硬币2" : language === "ru" ? "Монета 2" : language === "id" ? "Koin 2" : language === "en" ? "Coin 2" : "コイン2",
    coin3:  language === "ms-MY" ? "Syiling 3" : language === "zh-CN" ? "硬币3" : language === "ru" ? "Монета 3" : language === "id" ? "Koin 3" : language === "en" ? "Coin 3" : "コイン3",
    hasil:  language === "ms-MY" ? "Kesudahan" : language === "zh-CN" ? "结果" : language === "ru" ? "Исход" : language === "id" ? "Hasil"  : language === "en" ? "Outcome" : "結果",
    twoDieTitle:   language === "ms-MY" ? "🎲🎲 c. Menggolek Dua Dadu" : language === "zh-CN" ? "🎲🎲 c. 掷两个骰子" : language === "ru" ? "🎲🎲 в. Бросание двух кубиков" : language === "id" ? "🎲🎲 c. Pengetosan Dua Dadu"      : language === "en" ? "🎲🎲 c. Rolling Two Dice"          : "🎲🎲 c. サイコロを2つ振る",
    coinDieTitle:  language === "ms-MY" ? "🪙🎲 d. Melambung Syiling dan Dadu" : language === "zh-CN" ? "🪙🎲 d. 抛一枚硬币并掷一个骰子" : language === "ru" ? "🪙🎲 г. Бросание монеты и кубика" : language === "id" ? "🪙🎲 d. Pengetosan Koin dan Dadu"  : language === "en" ? "🪙🎲 d. Tossing a Coin and a Die"   : "🪙🎲 d. コインとサイコロを投げる",
    coinDieHeader: language === "ms-MY" ? "Syiling \\ Dadu" : language === "zh-CN" ? "硬币 \\ 骰子" : language === "ru" ? "Монета \\ Кубик" : language === "id" ? "Koin \\ Dadu" : language === "en" ? "Coin \\ Die" : "コイン \\ サイコロ",
    orderedPairNote: language === "ms-MY" ? "Ditulis sebagai pasangan tertib (dadu1, dadu2)" : language === "zh-CN" ? "写成有序对 (骰子1, 骰子2)" : language === "ru" ? "Записано в виде упорядоченных пар (кубик 1, кубик 2)" : language === "id" ? "Ditulis sebagai pasangan terurut (dadu1, dadu2)" : language === "en" ? "Written as ordered pairs (die1, die2)" : "順序対 (サイコロ1, サイコロ2) として表す",
    sumHighlight: language === "ms-MY" ? "🟡 Sel kuning = pasangan yang hasil tambahnya 7 (6 pasangan)" : language === "zh-CN" ? "🟡 黄色格子 = 和为 7 的数对(共6对)" : language === "ru" ? "🟡 Жёлтые клетки = пары с суммой 7 (6 пар)" : language === "id" ? "🟡 Sel berwarna kuning = pasangan dengan jumlah 7 (ada 6 pasangan)" : language === "en" ? "🟡 Yellow cells = pairs that sum to 7 (6 pairs)" : "🟡 黄色のセル = 和が7になる組み合わせ（6通り）",

    // ── Sub-bab 2 Examples ─────────────────────────────────────────
    contoh2Title: language === "ms-MY" ? "📝 Soalan Latihan — Bab 2" : language === "zh-CN" ? "📝 练习题——第2章" : language === "ru" ? "📝 Задачи для практики — Глава 2" : language === "id" ? "📝 Contoh Soal Sub-Bab 2" : language === "en" ? "📝 Practice Problems — Chapter 2" : "📝 例題 — 第2節",

    percobaan:     language === "ms-MY" ? "Eksperimen" : language === "zh-CN" ? "试验" : language === "ru" ? "Опыт" : language === "id" ? "Percobaan" : language === "en" ? "Experiment" : "試行",
    caraMenghitung:language === "ms-MY" ? "Cara Mengira" : language === "zh-CN" ? "计数方法" : language === "ru" ? "Как считать" : language === "id" ? "Cara Menghitung" : language === "en" ? "How to Count" : "計算方法",
    rumusKunci: language === "ms-MY" ? "🧠 Rumus Utama" : language === "zh-CN" ? "🧠 核心公式" : language === "ru" ? "🧠 Главная формула" : language === "id" ? "🧠 Rumus Kunci" : language === "en" ? "🧠 Key Formula" : "🧠 重要な公式",
    rumusNote:  language === "ms-MY" ? "Terpakai untuk peristiwa majmuk yang tak bersandar" : language === "zh-CN" ? "适用于相互独立的复合事件" : language === "ru" ? "Применяется к независимым составным событиям" : language === "id" ? "Berlaku untuk kejadian majemuk yang saling bebas" : language === "en" ? "Applies to independent compound events" : "互いに独立な複合事象に適用される",
    backButton: language === "ms-MY" ? "Kembali ke Kebarangkalian" : language === "zh-CN" ? "返回概率" : language === "ru" ? "Назад к теме «Вероятность»" : language === "id" ? "Kembali ke Peluang" : language === "en" ? "Back to Probability" : "確率に戻る",
  };

  const introTerms = language === "ms-MY" ? [
    { term: "Eksperimen", icon: "🧪", desc: "Suatu aktiviti yang menghasilkan kesudahan tertentu, seperti melambung syiling, menggolek dadu, atau mengambil sekeping kad.", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
    { term: "Ruang Sampel (S)", icon: "🌐", desc: "Set semua kesudahan yang mungkin bagi suatu eksperimen. Dilambangkan dengan huruf S.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
    { term: "Titik Sampel", icon: "📍", desc: "Setiap ahli ruang sampel. Satu kesudahan daripada eksperimen dinamakan satu titik sampel.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
    { term: "Peristiwa (K)", icon: "🎯", desc: "Suatu subset ruang sampel yang memenuhi syarat tertentu. Contoh: mendapat nombor genap apabila dadu digolek.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
  ] : language === "zh-CN" ? [
    { term: "试验", icon: "🧪", desc: "能产生确定结果的活动,例如抛硬币、掷骰子或抽一张牌。", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
    { term: "样本空间 (S)", icon: "🌐", desc: "一个试验所有可能结果组成的集合,用字母 S 表示。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
    { term: "样本点", icon: "📍", desc: "样本空间中的每一个成员。试验的一个结果就称为一个样本点。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
    { term: "事件 (K)", icon: "🎯", desc: "样本空间中满足某些条件的子集。例如:掷骰子得到偶数点。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
  ] : language === "ru" ? [
    { term: "Опыт (эксперимент)", icon: "🧪", desc: "Действие, которое приводит к определённому результату, например бросание монеты, бросание кубика или вытаскивание карты.", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
    { term: "Пространство исходов (S)", icon: "🌐", desc: "Множество всех возможных исходов опыта. Обозначается буквой S.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
    { term: "Элементарный исход", icon: "📍", desc: "Каждый элемент пространства исходов. Один результат опыта называется одним элементарным исходом.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
    { term: "Событие (K)", icon: "🎯", desc: "Подмножество пространства исходов, удовлетворяющее определённым условиям. Пример: на кубике выпало чётное число.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
  ] : language === "id" ? [
    { term: "Percobaan (Eksperimen)", icon: "🧪", desc: "Kegiatan yang menghasilkan suatu hasil tertentu, misalnya melempar koin, melempar dadu, atau mengambil kartu.", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
    { term: "Ruang Sampel (S)", icon: "🌐", desc: "Himpunan semua hasil yang mungkin muncul dari suatu percobaan. Dilambangkan dengan huruf S.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
    { term: "Titik Sampel", icon: "📍", desc: "Setiap anggota dari ruang sampel. Satu hasil tunggal dari percobaan disebut satu titik sampel.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
    { term: "Kejadian (K)", icon: "🎯", desc: "Himpunan bagian dari ruang sampel yang memenuhi syarat tertentu. Contoh: muncul bilangan genap saat melempar dadu.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
  ] : language === "en" ? [
    { term: "Experiment", icon: "🧪", desc: "An activity that produces a definite outcome, such as tossing a coin, rolling a die, or drawing a card.", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
    { term: "Sample Space (S)", icon: "🌐", desc: "The set of all possible outcomes of an experiment. Denoted by the letter S.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
    { term: "Sample Point", icon: "📍", desc: "Each member of the sample space. A single outcome of the experiment is called one sample point.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
    { term: "Event (K)", icon: "🎯", desc: "A subset of the sample space satisfying certain conditions. Example: rolling an even number on a die.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
  ] : [
    { term: "実験（試行）", icon: "🧪", desc: "コインを投げる、サイコロを振る、カードを引くなど、特定の結果をもたらす活動。", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
    { term: "標本空間 (S)", icon: "🌐", desc: "ある試行で起こりうるすべての結果の集合。Sで表す。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
    { term: "標本点", icon: "📍", desc: "標本空間の各要素。試行の1つの結果を1つの標本点という。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
    { term: "事象 (K)", icon: "🎯", desc: "特定の条件を満たす標本空間の部分集合。例：サイコロで偶数が出る事象。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
  ];

  const cardSuits = language === "ms-MY" ? [
    { suit: "♠ Daun Hitam",  color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Hitam" },
    { suit: "♥ Hati",  color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Merah"   },
    { suit: "♦ Wajik",color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Merah"   },
    { suit: "♣ Daun Pokok",   color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Hitam" },
  ] : language === "zh-CN" ? [
    { suit: "♠ 黑桃",  color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "黑色" },
    { suit: "♥ 红桃",  color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "红色"   },
    { suit: "♦ 方块",color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "红色"   },
    { suit: "♣ 梅花",   color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "黑色" },
  ] : language === "ru" ? [
    { suit: "♠ Пики",  color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Чёрная" },
    { suit: "♥ Червы",  color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Красная"   },
    { suit: "♦ Бубны",color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Красная"   },
    { suit: "♣ Трефы",   color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Чёрная" },
  ] : language === "id" ? [
    { suit: "♠ Sekop",    color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Hitam" },
    { suit: "♥ Hati",    color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Merah" },
    { suit: "♦ Wajik",   color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Merah" },
    { suit: "♣ Keriting",color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Hitam" },
  ] : language === "en" ? [
    { suit: "♠ Spades",  color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Black" },
    { suit: "♥ Hearts",  color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Red"   },
    { suit: "♦ Diamonds",color: "bg-red-900/50 border-red-400/40 text-red-200",     count: 13, note: "Red"   },
    { suit: "♣ Clubs",   color: "bg-slate-700/70 border-slate-400/40 text-white",   count: 13, note: "Black" },
  ] : [
    { suit: "♠ スペード", color: "bg-slate-700/70 border-slate-400/40 text-white",  count: 13, note: "黒" },
    { suit: "♥ ハート",  color: "bg-red-900/50 border-red-400/40 text-red-200",    count: 13, note: "赤" },
    { suit: "♦ ダイヤ",  color: "bg-red-900/50 border-red-400/40 text-red-200",    count: 13, note: "赤" },
    { suit: "♣ クラブ",  color: "bg-slate-700/70 border-slate-400/40 text-white",  count: 13, note: "黒" },
  ];

  const cardStats = language === "ms-MY" ? [
    "• Kad merah: 26 (♥ + ♦)",   "• Kad hitam: 26 (♠ + ♣)",
    "• Kad As (A): 4 keping",        "• Kad bergambar (J/Q/K): 12 keping",
    "• Kad bernombor (2–10): 36 keping", "• Kad Raja: 4 keping",
  ] : language === "zh-CN" ? [
    "• 红色牌:26张(♥ + ♦)",   "• 黑色牌:26张(♠ + ♣)",
    "• A:4张",        "• 人头牌(J/Q/K):12张",
    "• 数字牌(2–10):36张", "• K:4张",
  ] : language === "ru" ? [
    "• Красных карт: 26 (♥ + ♦)",   "• Чёрных карт: 26 (♠ + ♣)",
    "• Тузы (A): 4 карты",        "• Картинки (J/Q/K): 12 карт",
    "• Числовые карты (2–10): 36 карт", "• Короли: 4 карты",
  ] : language === "id" ? [
    "• Kartu merah: 26 (♥ + ♦)", "• Kartu hitam: 26 (♠ + ♣)",
    "• Kartu As (A): 4 kartu",    "• Kartu gambar (J/Q/K): 12 kartu",
    "• Kartu bernomor (2–10): 36 kartu", "• Kartu King: 4 kartu",
  ] : language === "en" ? [
    "• Red cards: 26 (♥ + ♦)",   "• Black cards: 26 (♠ + ♣)",
    "• Aces (A): 4 cards",        "• Face cards (J/Q/K): 12 cards",
    "• Numbered cards (2–10): 36 cards", "• Kings: 4 cards",
  ] : [
    "• 赤のカード: 26枚 (♥ + ♦)", "• 黒のカード: 26枚 (♠ + ♣)",
    "• エース (A): 4枚",           "• 絵札 (J/Q/K): 12枚",
    "• 数札 (2–10): 36枚",         "• キング: 4枚",
  ];

;

  const SectionHeader = ({
    id, icon, iconColor, title,
  }: { id: string; icon: React.ReactNode; iconColor?: string; title: string }) => (
    <button
      onClick={() => toggleSection(id)}
      className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <span className={iconColor}>{icon}</span>
        <span className="font-body font-semibold text-white">{title}</span>
      </div>
      {true
        ? <ChevronUp className="w-5 h-5 text-primary" />
        : <ChevronDown className="w-5 h-5 text-primary" />}
    </button>
  );

  const Badge = ({ label, color }: { label: string; color: string }) => (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-bold font-body ${color}`}>{label}</span>
  );

  // ── Two-coin S string (language-adaptive) ────────────────────────
  const twoCoinS = `S = \\{${coinH}${coinH},\\; ${coinH}${coinT},\\; ${coinT}${coinH},\\; ${coinT}${coinT}\\},\\quad n(S) = 4`;
  const threeCoinS = `S = \\{${coinH}${coinH}${coinH},\\; ${coinH}${coinH}${coinT},\\; ${coinH}${coinT}${coinH},\\; ${coinH}${coinT}${coinT},\\; ${coinT}${coinH}${coinH},\\; ${coinT}${coinH}${coinT},\\; ${coinT}${coinT}${coinH},\\; ${coinT}${coinT}${coinT}\\}`;

  return (
    <div className="relative w-full">
      <div className="relative z-10 mx-auto max-w-3xl w-full px-4 pb-4">

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── PENGANTAR ──────────────────────────────────────────── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="intro" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title={t.introTitle} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {introTerms.map(({ term, icon, desc, color }) => (
                    <div key={term} className={`border ${color} rounded-xl p-3`}>
                      <p className="font-display text-sm font-bold mb-1">{icon} {term}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-800/60 border border-cyan-500/20 rounded-xl p-4 space-y-2">
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                  <p className="font-body text-sm text-yellow-200">
                    {language === "ms-MY" ? <><strong>Petua:</strong> Ruang sampel sentiasa ditulis dalam kurungan kerawang <InlineMath math="\{ \ldots \}" />, sama seperti set dalam matematik!</> : language === "zh-CN" ? <><strong>小提示:</strong>样本空间总是用花括号 <InlineMath math="\{ \ldots \}" /> 来表示,就像数学中的集合一样!</> : language === "ru" ? <><strong>Подсказка:</strong> пространство исходов всегда записывается в фигурных скобках <InlineMath math="\{ \ldots \}" />, как и множества в математике!</> : language === "id"
                      ? <><strong>Tips:</strong> Ruang sampel selalu ditulis dalam kurung kurawal <InlineMath math="\{ \ldots \}" />, sama seperti penulisan himpunan dalam matematika!</>
                      : language === "en"
                      ? <><strong>Tip:</strong> The sample space is always written in curly braces <InlineMath math="\{ \ldots \}" />, just like sets in mathematics!</>
                      : <><strong>ヒント:</strong> 標本空間は数学の集合と同じように常に波括弧 <InlineMath math="\{ \ldots \}" /> で表します！</>}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ═══════════════════════════════════════════════════════════
               SUB-BAB 1 — KEJADIAN TUNGGAL
          ════════════════════════════════════════════════════════════ */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<Target className="w-5 h-5" />} iconColor="text-green-400" title={t.sub1Title} />
            {true && (
              <div className="px-5 pb-5 space-y-5">

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {language === "ms-MY" ? <>Peristiwa <strong className="text-green-300">mudah</strong> bermaksud kita hanya menjalankan <em>satu jenis eksperimen</em> dengan <em>satu objek</em>, seperti melambung satu syiling, menggolek satu dadu, atau mengambil satu kad. Cara paling mudah untuk mencari ruang sampel ialah <strong className="text-green-300">menyenaraikan semua kemungkinan</strong> satu demi satu.</> : language === "zh-CN" ? <><strong className="text-green-300">简单</strong>事件是指只用<em>一个对象</em>做<em>一种试验</em>,例如抛一枚硬币、掷一个骰子或抽一张牌。求样本空间最简单的方法就是把<strong className="text-green-300">所有可能结果</strong>逐一列出来。</> : language === "ru" ? <><strong className="text-green-300">Простое</strong> событие означает, что мы выполняем только <em>один вид опыта</em> с <em>одним объектом</em>, например бросаем одну монету, один кубик или вытаскиваем одну карту. Самый простой способ найти пространство исходов — <strong className="text-green-300">перечислить все возможности</strong> одну за другой.</> : language === "id"
                      ? <>Kejadian <strong className="text-green-300">tunggal</strong> artinya kita hanya melakukan <em>satu jenis percobaan</em> dengan <em>satu alat</em>, misalnya melempar satu koin, melempar satu dadu, atau mengambil satu kartu. Cara paling mudah menentukan ruang sampelnya adalah dengan <strong className="text-green-300">mendaftar semua kemungkinan</strong> satu per satu.</>
                      : language === "en"
                      ? <>A <strong className="text-green-300">simple</strong> event means we perform only <em>one type of experiment</em> with <em>one object</em>, such as tossing one coin, rolling one die, or drawing one card. The easiest way to find the sample space is to <strong className="text-green-300">list all possibilities</strong> one by one.</>
                      : <>単純事象とは、<em>1種類の試行</em>を<em>1つの道具</em>で行うことです（コイン1枚を投げる、サイコロ1個を振る、カード1枚を引くなど）。標本空間を求める最も簡単な方法は、<strong className="text-green-300">すべての可能性を1つずつ列挙</strong>することです。</>}
                  </p>
                </div>

                {/* COIN */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.coinTitle}</p>
                  <div className="flex justify-center">
                    <img src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795934062/koin_fix_1776223721630_vjfoau.png" alt={t.coinImgAlt} className="w-44 rounded-lg" />
                  </div>
                  <div className="flex gap-3 justify-center">
                    {[
                      { sisi: coinH, label: coinHLabel, color: "bg-yellow-600/60 border-yellow-400/60 text-yellow-200" },
                      { sisi: coinT, label: coinTLabel, color: "bg-amber-800/60 border-amber-500/60 text-amber-200" },
                    ].map(({ sisi, label, color }) => (
                      <div key={sisi} className={`border ${color} rounded-full w-20 h-20 flex flex-col items-center justify-center`}>
                        <p className="font-display text-2xl font-bold">{sisi}</p>
                        <p className="font-body text-xs">{label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-slate-800/60 border border-yellow-500/20 rounded-lg p-3 text-sm font-body">
                    <BlockMath math={`S = \\{${coinH},\\; ${coinT}\\},\\quad n(S) = 2`} />
                    <p className="text-white/60 text-xs text-center">{coinH} = {coinHLabel}, {coinT} = {coinTLabel}</p>
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* DIE */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.dieTitle}</p>
                  <div className="flex justify-center">
                    <img src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795934062/image_1776223510131_lehqvu.png" alt={language === "ms-MY" ? "Dadu enam sisi" : language === "zh-CN" ? "六面骰子" : language === "ru" ? "Шестигранный кубик" : language === "id" ? "Dadu bermuka enam" : language === "en" ? "Six-sided die" : "六面サイコロ"} className="w-60 rounded-lg" />
                  </div>
                  <div className="flex gap-2 justify-center flex-wrap">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div key={n} className="w-12 h-12 bg-white/10 border border-white/30 rounded-xl flex items-center justify-center">
                        <span className="font-display text-xl font-bold text-white">{n}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-slate-800/60 border border-blue-500/20 rounded-lg p-3 text-sm font-body">
                    <BlockMath math="S = \{1,\; 2,\; 3,\; 4,\; 5,\; 6\},\quad n(S) = 6" />
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body border-collapse">
                      <thead>
                        <tr className="bg-blue-900/50">
                          <th className="border border-blue-500/30 px-3 py-2 text-blue-200 text-left">{t.dieFace}</th>
                          <th className="border border-blue-500/30 px-3 py-2 text-blue-200">{t.dieEven}</th>
                          <th className="border border-blue-500/30 px-3 py-2 text-blue-200">{t.diePrime}</th>
                          <th className="border border-blue-500/30 px-3 py-2 text-blue-200">{t.dieOdd}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          [1, "—", "—", "✓"],
                          [2, "✓", "✓", "—"],
                          [3, "—", "✓", "✓"],
                          [4, "✓", "—", "—"],
                          [5, "—", "✓", "✓"],
                          [6, "✓", "—", "—"],
                        ].map(([n, g, p, gj], i) => (
                          <tr key={i} className={i % 2 === 0 ? "bg-white/5" : ""}>
                            <td className="border border-white/10 px-3 py-2 font-bold text-white text-center">{n}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-green-400">{g}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-cyan-400">{p}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-orange-400">{gj}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* PLAYING CARDS */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.cardTitle}</p>
                  <div className="flex justify-center">
                    <img src="https://res.cloudinary.com/s4ge6not/image/upload/f_auto,q_auto,w_800,fl_progressive/v1795934061/image_1776224003366_odsvy2.png" alt={language === "ms-MY" ? "Jenis kad permainan" : language === "zh-CN" ? "扑克牌花色" : language === "ru" ? "Масти игральных карт" : language === "id" ? "Simbol kartu bridge" : language === "en" ? "Playing card suits" : "トランプのスート"} className="w-44 rounded-lg" />
                  </div>
                  <p className="font-body text-xs text-white/70 leading-relaxed">
                    {language === "ms-MY" ? <>Satu set kad piawai mempunyai <strong className="text-white">52 keping kad</strong> yang dibahagikan kepada 4 jenis, setiap satu mempunyai 13 keping: A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K.</> : language === "zh-CN" ? <>一副标准扑克牌有 <strong className="text-white">52张牌</strong>,分为4种花色,每种花色13张:A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K。</> : language === "ru" ? <>В стандартной колоде <strong className="text-white">52 карты</strong>, разделённые на 4 масти по 13 карт: A (туз), 2, 3, 4, 5, 6, 7, 8, 9, 10, J (валет), Q (дама), K (король).</> : language === "id"
                      ? <>Satu set kartu bridge terdiri dari <strong className="text-white">52 kartu</strong> yang dibagi menjadi 4 jenis (suit), masing-masing berisi 13 kartu bernomor A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K.</>
                      : language === "en"
                      ? <>A standard deck has <strong className="text-white">52 cards</strong> divided into 4 suits, each with 13 cards: A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K.</>
                      : <>トランプ1セットは<strong className="text-white">52枚</strong>で4つのスートに分けられ、それぞれA, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, Kの13枚からなります。</>}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {cardSuits.map(({ suit, color, count, note }) => (
                      <div key={suit} className={`border ${color} rounded-xl p-3 text-center`}>
                        <p className="font-display text-xl font-bold mb-1">{suit}</p>
                        <p className="font-body text-xs font-semibold">{count} {t.cardUnit} · {note}</p>
                        <p className="font-body text-xs text-white/50 mt-1">A 2 3 4 5 6 7 8 9 10 J Q K</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-slate-800/60 border border-purple-500/20 rounded-lg p-3">
                    <BlockMath math={`n(S) = 52\\,${kKartu}`} />
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-xs font-body text-white/70">
                      {cardStats.map((s, i) => <p key={i}>{s}</p>)}
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ── CONTOH SOAL SUB-BAB 1 ──────────────────────────────── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh1a" icon={<Target className="w-5 h-5" />} iconColor="text-green-400" title="" />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                {/* SOAL 2 — MEDIUM */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={t.sedang} color="bg-yellow-700/60 text-yellow-200" />
                    <p className="font-body text-sm font-semibold text-white">{t.soal} 2</p>
                  </div>
                  <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90">
                      {language === "ms-MY" ? <>Sebiji dadu enam sisi digolek sekali. Cari ruang sampel <InlineMath math="S" />, kemudian cari ahli dan <InlineMath math="n(K)" /> bagi:<br />a. <InlineMath math="K_1" /> = nombor perdana muncul<br />b. <InlineMath math="K_2" /> = nombor lebih besar daripada 4 muncul</> : language === "zh-CN" ? <>掷一个六面骰子一次。求样本空间 <InlineMath math="S" />,再求下列事件的成员及 <InlineMath math="n(K)" />:<br />a. <InlineMath math="K_1" /> = 出现质数<br />b. <InlineMath math="K_2" /> = 出现大于4的数</> : language === "ru" ? <>Игральный кубик бросили один раз. Найдите пространство исходов <InlineMath math="S" />, а затем элементы и <InlineMath math="n(K)" /> для событий:<br />а. <InlineMath math="K_1" /> = выпало простое число<br />б. <InlineMath math="K_2" /> = выпало число больше 4</> : language === "id"
                        ? <>Sebuah dadu bermuka enam dilempar satu kali. Tentukan ruang sampel <InlineMath math="S" />, kemudian tentukan anggota dan nilai <InlineMath math="n(K)" /> untuk kejadian berikut:<br />a. <InlineMath math="K_1" /> = muncul bilangan prima<br />b. <InlineMath math="K_2" /> = muncul bilangan lebih dari 4</>
                        : language === "en"
                        ? <>A six-sided die is rolled once. Find the sample space <InlineMath math="S" />, then find the members and <InlineMath math="n(K)" /> for:<br />a. <InlineMath math="K_1" /> = a prime number appears<br />b. <InlineMath math="K_2" /> = a number greater than 4 appears</>
                        : <>六面サイコロを1回振る。標本空間 <InlineMath math="S" /> を求め、次の事象の要素と <InlineMath math="n(K)" /> を求めよ：<br />a. <InlineMath math="K_1" /> = 素数が出る<br />b. <InlineMath math="K_2" /> = 4より大きい数が出る</>}
                    </p>
                  </div>
                  <div className="bg-slate-900/60 border border-yellow-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-yellow-300 uppercase">{t.pembahasan}</p>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">
                        {language === "ms-MY" ? "Ruang sampel dadu:" : language === "zh-CN" ? "骰子的样本空间:" : language === "ru" ? "Пространство исходов кубика:" : language === "id" ? "Ruang sampel dadu:" : language === "en" ? "Die sample space:" : "サイコロの標本空間："}
                      </p>
                      <BlockMath math="S = \{1, 2, 3, 4, 5, 6\},\quad n(S) = 6" />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">
                        {language === "ms-MY" ? "a. Nombor perdana daripada 1–6: 2, 3, 5" : language === "zh-CN" ? "a. 1–6 中的质数:2, 3, 5" : language === "ru" ? "а. Простые числа от 1 до 6: 2, 3, 5" : language === "id"
                          ? "a. Bilangan prima dari 1–6 adalah: 2, 3, 5"
                          : language === "en"
                          ? "a. Prime numbers from 1–6: 2, 3, 5"
                          : "a. 1〜6の素数：2, 3, 5"}
                      </p>
                      <BlockMath math="K_1 = \{2, 3, 5\},\quad n(K_1) = 3" />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">
                        {language === "ms-MY" ? "b. Nombor lebih besar daripada 4 daripada 1–6: 5, 6" : language === "zh-CN" ? "b. 1–6 中大于4的数:5, 6" : language === "ru" ? "б. Числа, большие 4, от 1 до 6: 5, 6" : language === "id"
                          ? "b. Bilangan lebih dari 4 dari 1–6 adalah: 5, 6"
                          : language === "en"
                          ? "b. Numbers greater than 4 from 1–6: 5, 6"
                          : "b. 1〜6で4より大きい数：5, 6"}
                      </p>
                      <BlockMath math="K_2 = \{5, 6\},\quad n(K_2) = 2" />
                    </div>
                    <div className="bg-yellow-900/20 border border-yellow-500/20 rounded p-2">
                      <p className="font-body text-xs text-yellow-300">
                        {language === "ms-MY" ? "💡 Ingat: 1 BUKAN nombor perdana! Nombor perdana bermula dari 2." : language === "zh-CN" ? "💡 记住:1不是质数!质数从2开始。" : language === "ru" ? "💡 Запомните: 1 НЕ является простым числом! Простые числа начинаются с 2." : language === "id"
                          ? "💡 Ingat: 1 bukan bilangan prima! Bilangan prima dimulai dari 2."
                          : language === "en"
                          ? "💡 Remember: 1 is NOT a prime number! Primes start from 2."
                          : "💡 注意：1は素数ではありません！素数は2から始まります。"}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ═══════════════════════════════════════════════════════════
               SUB-BAB 2 — KEJADIAN MAJEMUK
          ════════════════════════════════════════════════════════════ */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep2" icon={<Layers className="w-5 h-5" />} iconColor="text-cyan-400" title={t.sub2Title} />
            {true && (
              <div className="px-5 pb-5 space-y-5">

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {language === "ms-MY" ? <>Peristiwa <strong className="text-cyan-300">majmuk</strong> berlaku apabila eksperimen melibatkan <em>lebih daripada satu objek</em> serentak, seperti dua syiling, tiga syiling, dua dadu, atau sekeping syiling bersama sebiji dadu. Terdapat rumus yang berguna untuk <InlineMath math="n(S)" />:</> : language === "zh-CN" ? <>在<strong className="text-cyan-300">复合</strong>事件中,试验同时涉及<em>一个以上的对象</em>,例如两枚硬币、三枚硬币、两个骰子,或一枚硬币加一个骰子。求 <InlineMath math="n(S)" /> 有一个很方便的公式:</> : language === "ru" ? <><strong className="text-cyan-300">Составное</strong> событие возникает, когда в опыте участвует <em>больше одного объекта</em> сразу, например две монеты, три монеты, два кубика или монета с кубиком. Для <InlineMath math="n(S)" /> есть удобная формула:</> : language === "id"
                      ? <>Kejadian <strong className="text-cyan-300">majemuk</strong> terjadi saat percobaan melibatkan <em>lebih dari satu alat</em> sekaligus, misalnya dua koin, tiga koin, dua dadu, atau koin dengan dadu. Ada rumus praktis untuk menghitung <InlineMath math="n(S)" />:</>
                      : language === "en"
                      ? <>A <strong className="text-cyan-300">compound</strong> event occurs when the experiment involves <em>more than one object</em> at once, such as two coins, three coins, two dice, or a coin with a die. There is a handy formula for <InlineMath math="n(S)" />:</>
                      : <>複合事象とは、2枚のコイン、3枚のコイン、2つのサイコロ、コインとサイコロなど、<em>複数の道具</em>を同時に使う試行の事象です。<InlineMath math="n(S)" /> を計算する便利な公式があります：</>}
                  </p>
                  <div className="mt-3">
                    <BlockMath math="n(S) = n(S_1) \times n(S_2) \times \cdots" />
                  </div>
                  <p className="font-body text-xs text-cyan-200/60 text-center -mt-1">{t.sub2Multiply}</p>
                </div>

                {/* TWO COINS */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.twoCoinTitle}</p>
                  <p className="font-body text-xs text-white/70">
                    {language === "ms-MY" ? <>Setiap syiling mempunyai 2 kesudahan ({coinH} atau {coinT}), maka: <InlineMath math="n(S) = 2 \times 2 = 4" /></> : language === "zh-CN" ? <>每枚硬币有2种结果({coinH}或{coinT}),所以:<InlineMath math="n(S) = 2 \times 2 = 4" /></> : language === "ru" ? <>У каждой монеты 2 исхода ({coinH} или {coinT}), поэтому: <InlineMath math="n(S) = 2 \times 2 = 4" /></> : language === "id"
                      ? <>{coinHLabel} ({coinH}) {language === "id" ? "atau" : "or"} {coinTLabel} ({coinT}), jadi: <InlineMath math="n(S) = 2 \times 2 = 4" /></>
                      : language === "en"
                      ? <>Each coin has 2 outcomes ({coinH} or {coinT}), so: <InlineMath math="n(S) = 2 \times 2 = 4" /></>
                      : <>各コインに2通り（{coinH} または {coinT}）あるので：<InlineMath math="n(S) = 2 \times 2 = 4" /></>}
                  </p>
                  <div className="overflow-x-auto">
                    <table className="text-xs font-body border-collapse mx-auto">
                      <thead>
                        <tr>
                          <th className="border border-cyan-500/30 bg-cyan-900/50 px-4 py-2 text-cyan-200">
                            {t.coin1} \ {t.coin2}
                          </th>
                          <th className="border border-cyan-500/30 bg-cyan-900/50 px-4 py-2 text-cyan-200">{coinH}</th>
                          <th className="border border-cyan-500/30 bg-cyan-900/50 px-4 py-2 text-cyan-200">{coinT}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[[coinH, `${coinH}${coinH}`, `${coinH}${coinT}`], [coinT, `${coinT}${coinH}`, `${coinT}${coinT}`]].map(([row, c1, c2], i) => (
                          <tr key={i}>
                            <td className="border border-cyan-500/30 bg-cyan-900/30 px-4 py-2 font-bold text-cyan-200 text-center">{row}</td>
                            <td className="border border-white/10 px-4 py-2 text-white text-center bg-white/5">{c1}</td>
                            <td className="border border-white/10 px-4 py-2 text-white text-center">{c2}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-slate-800/60 border border-cyan-500/20 rounded-lg p-3">
                    <BlockMath math={twoCoinS} />
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* THREE COINS */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.threeCoinTitle}</p>
                  <p className="font-body text-xs text-white/70">
                    {language === "ms-MY" ? <><InlineMath math="n(S) = 2 \times 2 \times 2 = 8" /> — gunakan gambar rajah pokok untuk menyenaraikan semua kesudahan:</> : language === "zh-CN" ? <><InlineMath math="n(S) = 2 \times 2 \times 2 = 8" /> ——用树状图列出所有结果:</> : language === "ru" ? <><InlineMath math="n(S) = 2 \times 2 \times 2 = 8" /> — выпишем все исходы с помощью дерева:</> : language === "id"
                      ? <><InlineMath math="n(S) = 2 \times 2 \times 2 = 8" /> — gunakan diagram pohon untuk mendaftarnya:</>
                      : language === "en"
                      ? <><InlineMath math="n(S) = 2 \times 2 \times 2 = 8" /> — use a tree diagram to list all outcomes:</>
                      : <><InlineMath math="n(S) = 2 \times 2 \times 2 = 8" /> — 樹形図を使ってすべての結果を列挙します：</>}
                  </p>
                  <div className="bg-slate-800/60 border border-violet-500/20 rounded-xl p-4">
                    <p className="font-body text-xs font-bold text-violet-300 mb-3">{t.treeDiagram}</p>
                    <div className="grid grid-cols-4 gap-1 text-xs font-body text-center">
                      <div className="text-violet-300 font-bold text-left pl-1">{t.coin1}</div>
                      <div className="text-violet-300 font-bold">{t.coin2}</div>
                      <div className="text-violet-300 font-bold">{t.coin3}</div>
                      <div className="text-violet-300 font-bold">{t.hasil}</div>
                      {[
                        [coinH, coinH, coinH, `${coinH}${coinH}${coinH}`],
                        ["",    "",    coinT, `${coinH}${coinH}${coinT}`],
                        ["",    coinT, coinH, `${coinH}${coinT}${coinH}`],
                        ["",    "",    coinT, `${coinH}${coinT}${coinT}`],
                        [coinT, coinH, coinH, `${coinT}${coinH}${coinH}`],
                        ["",    "",    coinT, `${coinT}${coinH}${coinT}`],
                        ["",    coinT, coinH, `${coinT}${coinT}${coinH}`],
                        ["",    "",    coinT, `${coinT}${coinT}${coinT}`],
                      ].map(([k1, k2, k3, hasil], i) => (
                        <React.Fragment key={i}>
                          <div className={`py-1 text-left pl-1 ${k1 ? "text-yellow-300 font-bold" : "text-white/20"}`}>{k1 || "│"}</div>
                          <div className={`py-1 ${k2 ? "text-amber-300 font-bold" : "text-white/20"}`}>{k2 || "│"}</div>
                          <div className="py-1 text-orange-300 font-bold">{k3}</div>
                          <div className="py-1 text-white bg-white/5 rounded">{hasil}</div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-800/60 border border-violet-500/20 rounded-lg p-3">
                    <BlockMath math={threeCoinS} />
                    <BlockMath math="n(S) = 8" />
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* TWO DICE */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.twoDieTitle}</p>
                  <p className="font-body text-xs text-white/70">
                    {language === "ms-MY" ? <>Setiap dadu mempunyai 6 muka, maka: <InlineMath math="n(S) = 6 \times 6 = 36" /></> : language === "zh-CN" ? <>每个骰子有6个面,所以:<InlineMath math="n(S) = 6 \times 6 = 36" /></> : language === "ru" ? <>У каждого кубика 6 граней, поэтому: <InlineMath math="n(S) = 6 \times 6 = 36" /></> : language === "id"
                      ? <>Setiap dadu punya 6 sisi, jadi: <InlineMath math="n(S) = 6 \times 6 = 36" /></>
                      : language === "en"
                      ? <>Each die has 6 faces, so: <InlineMath math="n(S) = 6 \times 6 = 36" /></>
                      : <>各サイコロに6つの面があるので：<InlineMath math="n(S) = 6 \times 6 = 36" /></>}
                  </p>
                  <div className="overflow-x-auto">
                    <table className="text-xs font-body border-collapse">
                      <thead>
                        <tr>
                          <th className="border border-blue-500/30 bg-blue-900/50 px-2 py-2 text-blue-200">
                            {language === "ms-MY" ? "D1\\D2" : language === "zh-CN" ? "骰1\\骰2" : language === "ru" ? "К1\\К2" : language === "id" ? "D1\\D2" : language === "en" ? "D1\\D2" : "D1\\D2"}
                          </th>
                          {[1,2,3,4,5,6].map(n => (
                            <th key={n} className="border border-blue-500/30 bg-blue-900/50 px-2 py-2 text-blue-200">{n}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[1,2,3,4,5,6].map((d1) => (
                          <tr key={d1}>
                            <td className="border border-blue-500/30 bg-blue-900/30 px-2 py-2 font-bold text-blue-200 text-center">{d1}</td>
                            {[1,2,3,4,5,6].map((d2) => {
                              const jumlah = d1 + d2;
                              const isHighlight = jumlah === 7;
                              return (
                                <td key={d2} className={`border border-white/10 px-2 py-2 text-center ${isHighlight ? "bg-yellow-600/30 text-yellow-200 font-bold" : "bg-white/3 text-white/70"}`}>
                                  ({d1},{d2})
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="font-body text-xs text-yellow-300 text-center">{t.sumHighlight}</p>
                  <div className="bg-slate-800/60 border border-blue-500/20 rounded-lg p-3">
                    <BlockMath math={`n(S) = 36\\,${kPasanganTerurut}`} />
                    <p className="font-body text-xs text-white/60 text-center">{t.orderedPairNote}</p>
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* COIN + DIE */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.coinDieTitle}</p>
                  <p className="font-body text-xs text-white/70">
                    {language === "ms-MY" ? <>Syiling mempunyai 2 kesudahan, dadu mempunyai 6: <InlineMath math="n(S) = 2 \times 6 = 12" /></> : language === "zh-CN" ? <>硬币有2种结果,骰子有6种:<InlineMath math="n(S) = 2 \times 6 = 12" /></> : language === "ru" ? <>У монеты 2 исхода, у кубика 6: <InlineMath math="n(S) = 2 \times 6 = 12" /></> : language === "id"
                      ? <>Koin punya 2 kemungkinan, dadu punya 6: <InlineMath math="n(S) = 2 \times 6 = 12" /></>
                      : language === "en"
                      ? <>Coin has 2 outcomes, die has 6: <InlineMath math="n(S) = 2 \times 6 = 12" /></>
                      : <>コインは2通り、サイコロは6通り：<InlineMath math="n(S) = 2 \times 6 = 12" /></>}
                  </p>
                  <div className="overflow-x-auto">
                    <table className="text-xs font-body border-collapse mx-auto">
                      <thead>
                        <tr>
                          <th className="border border-teal-500/30 bg-teal-900/50 px-3 py-2 text-teal-200">{t.coinDieHeader}</th>
                          {[1,2,3,4,5,6].map(n => (
                            <th key={n} className="border border-teal-500/30 bg-teal-900/50 px-3 py-2 text-teal-200">{n}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {[coinH, coinT].map((k, i) => (
                          <tr key={k}>
                            <td className="border border-teal-500/30 bg-teal-900/30 px-3 py-2 font-bold text-teal-200 text-center">{k}</td>
                            {[1,2,3,4,5,6].map((d) => (
                              <td key={d} className={`border border-white/10 px-3 py-2 text-center ${i===0 ? "bg-yellow-900/20 text-yellow-200" : "bg-emerald-900/20 text-emerald-200"}`}>
                                ({k},{d})
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-slate-800/60 border border-teal-500/20 rounded-lg p-3">
                    <BlockMath math={`S = \\{(${coinH},1),(${coinH},2),(${coinH},3),(${coinH},4),(${coinH},5),(${coinH},6),(${coinT},1),(${coinT},2),(${coinT},3),(${coinT},4),(${coinT},5),(${coinT},6)\\}`} />
                    <BlockMath math="n(S) = 12" />
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ── CONTOH SOAL SUB-BAB 2 ──────────────────────────────── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh2a" icon={<Layers className="w-5 h-5" />} iconColor="text-cyan-400" title={t.contoh2Title} />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                {/* SOAL 1 — EASY */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={t.mudah} color="bg-green-700/60 text-green-200" />
                    <p className="font-body text-sm font-semibold text-white">{t.soal} 1</p>
                  </div>
                  <div className="bg-green-900/30 border border-green-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90">
                      {language === "ms-MY" ? <>Dua syiling dilambung serentak sekali. Tentukan:<br />a. <InlineMath math="n(S)" /><br />b. Peristiwa <InlineMath math="K" /> = tepat satu Kepala muncul, dan <InlineMath math="n(K)" /></> : language === "zh-CN" ? <>同时抛两枚硬币一次。求:<br />a. <InlineMath math="n(S)" /><br />b. 事件 <InlineMath math="K" /> = 恰好出现一个正面,以及 <InlineMath math="n(K)" /></> : language === "ru" ? <>Две монеты подбросили вместе один раз. Найдите:<br />а. <InlineMath math="n(S)" /><br />б. Событие <InlineMath math="K" /> = выпал ровно один орёл, и <InlineMath math="n(K)" /></> : language === "id"
                        ? <>Dua uang koin dilempar bersamaan satu kali. Tentukan:<br />a. <InlineMath math="n(S)" /><br />b. Kejadian <InlineMath math="K" /> = muncul tepat satu sisi Angka, serta <InlineMath math="n(K)" /></>
                        : language === "en"
                        ? <>Two coins are tossed together once. Determine:<br />a. <InlineMath math="n(S)" /><br />b. Event <InlineMath math="K" /> = exactly one Heads appears, and <InlineMath math="n(K)" /></>
                        : <>コインを2枚同時に1回投げる。次を求めよ：<br />a. <InlineMath math="n(S)" /><br />b. 事象 <InlineMath math="K" /> = ちょうど1枚表が出る、および <InlineMath math="n(K)" /></>}
                    </p>
                  </div>
                  <div className="bg-slate-900/60 border border-green-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-green-300 uppercase">{t.pembahasan}</p>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">
                        {language === "ms-MY" ? "a. Ruang sampel bagi dua syiling:" : language === "zh-CN" ? "a. 两枚硬币的样本空间:" : language === "ru" ? "а. Пространство исходов для двух монет:" : language === "id" ? "a. Ruang sampel dua koin:" : language === "en" ? "a. Sample space for two coins:" : "a. 2枚のコインの標本空間："}
                      </p>
                      <BlockMath math={twoCoinS} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">
                        {language === "ms-MY" ? `b. Tepat satu Kepala bermaksud hanya satu syiling menunjukkan ${coinH}:` : language === "zh-CN" ? `b. 恰好一个正面,意思是只有一枚硬币显示${coinH}:` : language === "ru" ? `б. Ровно один орёл означает, что только одна монета показывает ${coinH}:` : language === "id"
                          ? `b. Tepat satu Angka artinya hanya satu koin menunjukkan ${coinH}:`
                          : language === "en"
                          ? `b. Exactly one Heads means only one coin shows ${coinH}:`
                          : `b. ちょうど1枚表（${coinH}）が出る場合：`}
                      </p>
                      <BlockMath math={`K = \\{${coinH}${coinT},\\; ${coinT}${coinH}\\},\\quad n(K) = 2`} />
                    </div>
                    <div className="bg-green-900/20 border border-green-500/20 rounded p-2">
                      <p className="font-body text-xs text-green-300">
                        {language === "ms-MY" ? `🔑 ${coinH}${coinH} dikecualikan (dua Kepala). ${coinT}${coinT} dikecualikan (tiada Kepala).` : language === "zh-CN" ? `🔑 ${coinH}${coinH} 不符合(两个正面)。${coinT}${coinT} 不符合(没有正面)。` : language === "ru" ? `🔑 ${coinH}${coinH} исключается (два орла). ${coinT}${coinT} исключается (нет орлов).` : language === "id"
                          ? `🔑 ${coinH}${coinH} bukan karena ada DUA angka. ${coinT}${coinT} bukan karena tidak ada angka sama sekali.`
                          : language === "en"
                          ? `🔑 ${coinH}${coinH} is excluded (two Heads). ${coinT}${coinT} is excluded (no Heads).`
                          : `🔑 ${coinH}${coinH} は表が2枚なので除外。${coinT}${coinT} は表がないので除外。`}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ── RANGKUMAN TABLE ──────────────────────────────────────── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="rangkuman" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title="" />
            {true && (
              <div className="px-5 pb-5 space-y-4">

              </div>
            )}
          </div>

        </div>


      </div>
    </div>
  );
};

export default RuangSampelPage;
