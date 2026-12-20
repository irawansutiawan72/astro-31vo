import { pickLang } from "@/lib/pickLang";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, Lightbulb, Calculator, Target, BarChart2 } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { RangkumanSection } from "@/components/RangkumanSection";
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
const MedianAnimator = () => {
  const { language } = useLanguage();
  const [screen, setScreen] = useState<"input" | "sort" | "sorted" | "median">("input");
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [original, setOriginal] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [isSorting, setIsSorting] = useState(false);
  const [sortRevealed, setSortRevealed] = useState(false);
  const [elimStep, setElimStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [medianDone, setMedianDone] = useState(false);

  const n = sorted.length;
  const maxElim = Math.floor(n / 2);
  const isOdd = n % 2 === 1;
  const medianIdx1 = isOdd ? Math.floor(n / 2) : n / 2 - 1;
  const medianIdx2 = isOdd ? Math.floor(n / 2) : n / 2;
  const medianValue = n > 0
    ? (isOdd ? sorted[medianIdx1] : (sorted[medianIdx1] + sorted[medianIdx2]) / 2)
    : 0;
  const fmt = (v: number) =>
    Number.isInteger(v) ? v.toString() : parseFloat(v.toFixed(2)).toString();

  const t = pickLang({
    id: {
      layar1: "Layar 1 / 4", inputTitle: "🔢 Input Data",
      inputDescA: "Masukkan data angka dipisah ", inputDescBold: "koma", inputDescB: ". Boleh ganjil atau genap.",
      contohLabel: "Contoh: ",
      errMin: "Masukkan minimal 3 angka!",
      errMax: "Maksimal 13 angka agar animasi optimal.",
      errInvalid: "Pastikan semua data adalah angka yang valid.",
      btnNext1: "Lanjut → Lihat Data",
      layar2: "Layar 2 / 4", sortTitle: "🔀 Urutkan Data", back: "← Kembali",
      dataAsli: "Data asli (belum terurut):",
      sorting: "⏳ Sedang mengurutkan...",
      sortBtn: "🔀 Urutkan dari Kecil ke Besar",
      sortedLabel: "✅ Data terurut:",
      btnNext2: "Lanjut → Lihat Data Terurut",
      layar3: "Layar 3 / 4", sortedTitle: "📋 Data Terurut",
      sortedFull: "Data terurut dari kecil ke besar:",
      n: "Banyak Data (n)", jenisN: "Jenis n", ganjil: "Ganjil", genap: "Genap",
      posisiMedian: "Posisi Median",
      startAnim: "🎯 Mulai Animasi Median →",
      layar4: "Layar 4 / 4", medianTitle: "🎯 Penentuan Median",
      refLabel: "📋 Data terurut (referensi):",
      ready: "Siap memulai animasi...",
      leftArrow: "← singkirkan", rightArrow: "singkirkan →",
      medianVal: "Median (Me)",
      retryBtn: "🔄 Coba Data Lain",
    },
    en: {
      layar1: "Screen 1 / 4", inputTitle: "🔢 Input Data",
      inputDescA: "Enter numbers separated by a ", inputDescBold: "comma", inputDescB: ". Works for odd or even amounts.",
      contohLabel: "Example: ",
      errMin: "Enter at least 3 numbers!",
      errMax: "Maximum 13 numbers for a smooth animation.",
      errInvalid: "Make sure all values are valid numbers.",
      btnNext1: "Next → View Data",
      layar2: "Screen 2 / 4", sortTitle: "🔀 Sort the Data", back: "← Back",
      dataAsli: "Original data (unsorted):",
      sorting: "⏳ Sorting...",
      sortBtn: "🔀 Sort from Smallest to Largest",
      sortedLabel: "✅ Sorted data:",
      btnNext2: "Next → View Sorted Data",
      layar3: "Screen 3 / 4", sortedTitle: "📋 Sorted Data",
      sortedFull: "Data sorted from smallest to largest:",
      n: "Data Count (n)", jenisN: "Type of n", ganjil: "Odd", genap: "Even",
      posisiMedian: "Median Position",
      startAnim: "🎯 Start Median Animation →",
      layar4: "Screen 4 / 4", medianTitle: "🎯 Finding the Median",
      refLabel: "📋 Sorted data (reference):",
      ready: "Ready to start the animation...",
      leftArrow: "← remove", rightArrow: "remove →",
      medianVal: "Median (Me)",
      retryBtn: "🔄 Try Other Data",
    },
    ja: {
      layar1: "画面 1 / 4", inputTitle: "🔢 データ入力",
      inputDescA: "数値を", inputDescBold: "カンマ", inputDescB: "で区切って入力してください。奇数個でも偶数個でもOKです。",
      contohLabel: "例：",
      errMin: "最低3つの数値を入力してください！",
      errMax: "アニメーションのため最大13個までです。",
      errInvalid: "すべてのデータが有効な数値であることを確認してください。",
      btnNext1: "次へ → データを見る",
      layar2: "画面 2 / 4", sortTitle: "🔀 データを並べ替える", back: "← 戻る",
      dataAsli: "元のデータ（未並べ替え）：",
      sorting: "⏳ 並べ替え中...",
      sortBtn: "🔀 小さい順に並べ替える",
      sortedLabel: "✅ 並べ替えたデータ：",
      btnNext2: "次へ → 並べ替えたデータを見る",
      layar3: "画面 3 / 4", sortedTitle: "📋 並べ替えたデータ",
      sortedFull: "小さい順から大きい順に並べたデータ：",
      n: "データの個数 (n)", jenisN: "nの種類", ganjil: "奇数", genap: "偶数",
      posisiMedian: "中央値の位置",
      startAnim: "🎯 中央値アニメーションを開始 →",
      layar4: "画面 4 / 4", medianTitle: "🎯 中央値の決定",
      refLabel: "📋 並べ替えたデータ（参考）：",
      ready: "アニメーション開始準備中...",
      leftArrow: "← 除外", rightArrow: "除外 →",
      medianVal: "中央値 (Me)",
      retryBtn: "🔄 別のデータで試す",
    }, "ms-MY": {
      layar1: "Skrin 1 / 4", inputTitle: "🔢 Masukkan Data",
      inputDescA: "Masukkan nombor yang dipisahkan dengan ", inputDescBold: "koma", inputDescB: ". Berfungsi untuk bilangan ganjil atau genap.",
      contohLabel: "Contoh: ",
      errMin: "Masukkan sekurang-kurangnya 3 nombor!",
      errMax: "Maksimum 13 nombor supaya animasi berjalan lancar.",
      errInvalid: "Pastikan semua nilai ialah nombor yang sah.",
      btnNext1: "Seterusnya → Lihat Data",
      layar2: "Skrin 2 / 4", sortTitle: "🔀 Susun Data", back: "← Kembali",
      dataAsli: "Data asal (belum disusun):",
      sorting: "⏳ Sedang menyusun...",
      sortBtn: "🔀 Susun dari Terkecil ke Terbesar",
      sortedLabel: "✅ Data yang telah disusun:",
      btnNext2: "Seterusnya → Lihat Data Tersusun",
      layar3: "Skrin 3 / 4", sortedTitle: "📋 Data Tersusun",
      sortedFull: "Data disusun dari terkecil ke terbesar:",
      n: "Bilangan Data (n)", jenisN: "Jenis n", ganjil: "Ganjil", genap: "Genap",
      posisiMedian: "Kedudukan Median",
      startAnim: "🎯 Mulakan Animasi Median →",
      layar4: "Skrin 4 / 4", medianTitle: "🎯 Mencari Median",
      refLabel: "📋 Data tersusun (rujukan):",
      ready: "Sedia untuk memulakan animasi...",
      leftArrow: "← keluarkan", rightArrow: "keluarkan →",
      medianVal: "Median (Me)",
      retryBtn: "🔄 Cuba Data Lain",
    }, "zh-CN": {
      layar1: "第1屏 / 共4屏", inputTitle: "🔢 输入数据",
      inputDescA: "输入数字，并用", inputDescBold: "逗号", inputDescB: "隔开。数据个数为奇数或偶数都可以。",
      contohLabel: "示例：",
      errMin: "请至少输入3个数字！",
      errMax: "最多13个数字，以保证动画流畅。",
      errInvalid: "请确保所有值都是有效的数字。",
      btnNext1: "下一步 → 查看数据",
      layar2: "第2屏 / 共4屏", sortTitle: "🔀 对数据排序", back: "← 返回",
      dataAsli: "原始数据（未排序）：",
      sorting: "⏳ 正在排序……",
      sortBtn: "🔀 从小到大排序",
      sortedLabel: "✅ 排序后的数据：",
      btnNext2: "下一步 → 查看排序后的数据",
      layar3: "第3屏 / 共4屏", sortedTitle: "📋 排序后的数据",
      sortedFull: "从小到大排列的数据：",
      n: "数据个数 (n)", jenisN: "n 的类型", ganjil: "奇数", genap: "偶数",
      posisiMedian: "中位数位置",
      startAnim: "🎯 开始中位数动画 →",
      layar4: "第4屏 / 共4屏", medianTitle: "🎯 求中位数",
      refLabel: "📋 排序后的数据（参考）：",
      ready: "准备开始动画……",
      leftArrow: "← 去掉", rightArrow: "去掉 →",
      medianVal: "中位数 (Me)",
      retryBtn: "🔄 换一组数据试试",
    }, ru: {
      layar1: "Экран 1 / 4", inputTitle: "🔢 Ввод данных",
      inputDescA: "Введите числа через ", inputDescBold: "запятую", inputDescB: ". Подходит для нечётного и чётного количества.",
      contohLabel: "Пример: ",
      errMin: "Введите не менее 3 чисел!",
      errMax: "Не более 13 чисел для плавной анимации.",
      errInvalid: "Убедитесь, что все значения — допустимые числа.",
      btnNext1: "Далее → Посмотреть данные",
      layar2: "Экран 2 / 4", sortTitle: "🔀 Сортировка данных", back: "← Назад",
      dataAsli: "Исходные данные (не упорядочены):",
      sorting: "⏳ Сортировка...",
      sortBtn: "🔀 Упорядочить по возрастанию",
      sortedLabel: "✅ Упорядоченные данные:",
      btnNext2: "Далее → Посмотреть упорядоченные данные",
      layar3: "Экран 3 / 4", sortedTitle: "📋 Упорядоченные данные",
      sortedFull: "Данные по возрастанию:",
      n: "Количество данных (n)", jenisN: "Тип n", ganjil: "Нечётное", genap: "Чётное",
      posisiMedian: "Позиция медианы",
      startAnim: "🎯 Запустить анимацию медианы →",
      layar4: "Экран 4 / 4", medianTitle: "🎯 Поиск медианы",
      refLabel: "📋 Упорядоченные данные (для справки):",
      ready: "Готово к запуску анимации...",
      leftArrow: "← убрать", rightArrow: "убрать →",
      medianVal: "Медиана (Me)",
      retryBtn: "🔄 Другие данные",
    },
  }, language);

  /* auto-step animasi eliminasi */
  useEffect(() => {
    if (!isAnimating) return;
    if (elimStep >= maxElim) {
      const tt = setTimeout(() => { setMedianDone(true); setIsAnimating(false); }, 700);
      return () => clearTimeout(tt);
    }
    const tt = setTimeout(() => {
      setElimStep(prev => prev + 1);
      playPopSound();
    }, 900);
    return () => clearTimeout(tt);
  }, [isAnimating, elimStep, maxElim]);

  const goToInput = () => {
    playPopSound();
    setScreen("input");
    setIsSorting(false);
    setSortRevealed(false);
    setElimStep(0);
    setIsAnimating(false);
    setMedianDone(false);
  };

  const handleSubmit = () => {
    playPopSound();
    setError("");
    const parts = input.split(",").map(s => s.trim()).filter(s => s !== "");
    if (parts.length < 3) { setError(t.errMin); return; }
    if (parts.length > 13) { setError(t.errMax); return; }
    const vals = parts.map(p => parseFloat(p.replace(",", ".")));
    if (vals.some(isNaN)) { setError(t.errInvalid); return; }
    setOriginal(vals);
    setSorted([...vals].sort((a, b) => a - b));
    setSortRevealed(false);
    setElimStep(0);
    setMedianDone(false);
    setIsAnimating(false);
    setScreen("sort");
  };

  const handleSort = () => {
    if (isSorting || sortRevealed) return;
    playPopSound();
    setIsSorting(true);
    setTimeout(() => { setIsSorting(false); setSortRevealed(true); playPopSound(); }, 1400);
  };

  const goToSorted = () => {
    playPopSound();
    setScreen("sorted");
  };

  const startMedianAnimation = () => {
    playPopSound();
    setElimStep(0);
    setMedianDone(false);
    setScreen("median");
    setTimeout(() => setIsAnimating(true), 500);
  };

  /* reusable chip row — data terurut (selalu tampil, tidak berubah) */
  const SortedReferenceRow = ({ label }: { label: string }) => (
    <div>
      <p className="font-body text-xs text-purple-300/70 mb-2 uppercase tracking-wide font-semibold">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {sorted.map((v, i) => {
          const isMedPos = isOdd ? i === medianIdx1 : i === medianIdx1 || i === medianIdx2;
          return (
            <div
              key={i}
              className={`rounded-lg px-2.5 py-1.5 text-center border ${
                isMedPos
                  ? "bg-purple-700/50 border-purple-400/60 ring-1 ring-purple-400/50"
                  : "bg-slate-700/40 border-slate-600/40"
              }`}
            >
              <p className={`font-bold text-xs font-body ${isMedPos ? "text-purple-200" : "text-white/60"}`}>{fmt(v)}</p>
              <p className="text-white/25 text-[10px] font-body">{ord(i + 1, language)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );

  /* ── Layar 1: Input ── */
  if (screen === "input") return (
    <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-4 space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="bg-purple-500/20 text-purple-300 text-xs font-bold px-2.5 py-1 rounded-full font-body">{t.layar1}</span>
        <p className="font-body text-sm font-bold text-purple-300">{t.inputTitle}</p>
      </div>
      <p className="font-body text-xs text-white/55 leading-relaxed">
        {t.inputDescA}<strong className="text-purple-300">{t.inputDescBold}</strong>{t.inputDescB}
        <br /><span className="text-white/35">{t.contohLabel}</span><span className="text-purple-300 font-mono">9, 3, 7, 5, 11, 1, 13</span>
      </p>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && handleSubmit()}
        placeholder="9, 3, 7, 5, 11, 1, 13"
        className="w-full bg-slate-900/80 border border-slate-600 text-white text-sm font-body rounded-lg px-3 py-2.5 outline-none focus:border-purple-500 placeholder:text-white/25"
      />
      {error && <p className="text-red-400 text-xs font-body">⚠️ {error}</p>}
      <button
        onClick={handleSubmit}
        className="w-full bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold font-body py-2.5 rounded-lg transition-colors cursor-pointer"
      >
        {t.btnNext1}
      </button>
    </div>
  );

  /* ── Layar 2: Urutkan ── */
  if (screen === "sort") return (
    <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-purple-500/20 text-purple-300 text-xs font-bold px-2.5 py-1 rounded-full font-body">{t.layar2}</span>
          <p className="font-body text-sm font-bold text-purple-300">{t.sortTitle}</p>
        </div>
        <button onClick={goToInput} className="text-xs text-white/40 hover:text-white/70 font-body cursor-pointer transition-colors">{t.back}</button>
      </div>

      <div>
        <p className="font-body text-xs text-white/40 mb-2 uppercase tracking-wide font-semibold">{t.dataAsli}</p>
        <div className="flex flex-wrap gap-2">
          {original.map((v, i) => (
            <div
              key={i}
              className="bg-slate-700/60 border border-slate-500/50 rounded-lg px-3 py-2 text-center transition-all duration-500"
              style={{ opacity: isSorting ? 0.25 : 1, transform: isSorting ? "scale(0.85)" : "scale(1)" }}
            >
              <p className="text-white/80 font-bold text-sm font-body">{fmt(v)}</p>
            </div>
          ))}
        </div>
      </div>

      {!sortRevealed ? (
        <button
          onClick={handleSort}
          disabled={isSorting}
          className={`w-full text-sm font-bold font-body py-2.5 rounded-lg transition-all cursor-pointer ${
            isSorting ? "bg-purple-800/50 text-purple-400" : "bg-purple-600 hover:bg-purple-500 text-white"
          }`}
        >
          {isSorting ? t.sorting : t.sortBtn}
        </button>
      ) : (
        <div className="space-y-3">
          <div>
            <p className="font-body text-xs text-purple-300 mb-2 uppercase tracking-wide font-bold">{t.sortedLabel}</p>
            <div className="flex flex-wrap gap-2">
              {sorted.map((v, i) => (
                <div
                  key={i}
                  className="bg-purple-800/50 border border-purple-500/50 rounded-lg px-3 py-2 text-center transition-all duration-500"
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <p className="text-purple-200 font-bold text-sm font-body">{fmt(v)}</p>
                  <p className="text-purple-400/60 text-xs font-body">{ord(i + 1, language)}</p>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={goToSorted}
            className="w-full bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold font-body py-2.5 rounded-lg transition-colors cursor-pointer"
          >
            {t.btnNext2}
          </button>
        </div>
      )}
    </div>
  );

  /* ── Layar 3: Data Terurut (permanen) ── */
  if (screen === "sorted") return (
    <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-purple-500/20 text-purple-300 text-xs font-bold px-2.5 py-1 rounded-full font-body">{t.layar3}</span>
          <p className="font-body text-sm font-bold text-purple-300">{t.sortedTitle}</p>
        </div>
        <button
          onClick={() => { playPopSound(); setScreen("sort"); setSortRevealed(true); }}
          className="text-xs text-white/40 hover:text-white/70 font-body cursor-pointer transition-colors"
        >
          {t.back}
        </button>
      </div>

      {/* Chips terurut — ukuran penuh, label lengkap */}
      <div>
        <p className="font-body text-xs text-purple-300 mb-3 uppercase tracking-wide font-bold">{t.sortedFull}</p>
        <div className="flex flex-wrap gap-2">
          {sorted.map((v, i) => (
            <div
              key={i}
              className="bg-purple-800/50 border border-purple-500/50 rounded-lg px-3 py-2 text-center"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <p className="text-purple-200 font-bold text-sm font-body">{fmt(v)}</p>
              <p className="text-purple-400/60 text-xs font-body">{ord(i + 1, language)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Info n dan posisi median */}
      <div className="bg-slate-800/60 rounded-xl p-4 space-y-2">
        <div className="grid grid-cols-3 gap-2 text-xs font-body text-center">
          <div className="bg-slate-900/60 rounded-lg p-2.5">
            <p className="text-white/40 mb-1">{t.n}</p>
            <p className="text-white font-bold text-lg">{n}</p>
          </div>
          <div className="bg-slate-900/60 rounded-lg p-2.5">
            <p className="text-white/40 mb-1">{t.jenisN}</p>
            <p className={`font-bold text-lg ${isOdd ? "text-purple-300" : "text-cyan-300"}`}>
              {isOdd ? t.ganjil : t.genap}
            </p>
          </div>
          <div className="bg-purple-900/40 border border-purple-500/30 rounded-lg p-2.5">
            <p className="text-white/40 mb-1">{t.posisiMedian}</p>
            <p className="text-purple-300 font-bold text-xs leading-tight">
              {isOdd ? ord(medianIdx1 + 1, language) : `${ord(medianIdx1 + 1, language)} & ${ord(medianIdx2 + 1, language)}`}
            </p>
          </div>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3 text-center">
          {isOdd ? (
            <p className="font-body text-xs text-white/60">
              {language === "ms-MY" ? <>n = {n} (ganjil) → kedudukan tengah = <strong className="text-purple-300">{`(${n}+1)/2 = ${medianIdx1 + 1}`}</strong> → nilai {ord(medianIdx1 + 1, language)} = <strong className="text-purple-300">{fmt(sorted[medianIdx1])}</strong></> : language === "zh-CN" ? <>n = {n}（奇数）→ 中间位置 = <strong className="text-purple-300">{`(${n}+1)/2 = ${medianIdx1 + 1}`}</strong> → {ord(medianIdx1 + 1, language)}数据的值 = <strong className="text-purple-300">{fmt(sorted[medianIdx1])}</strong></> : language === "ru" ? <>n = {n} (нечётное) → средняя позиция = <strong className="text-purple-300">{`(${n}+1)/2 = ${medianIdx1 + 1}`}</strong> → значение {ord(medianIdx1 + 1, language)} = <strong className="text-purple-300">{fmt(sorted[medianIdx1])}</strong></> : language === "id"
                ? <>n = {n} (ganjil) → posisi tengah = <strong className="text-purple-300">{`(${n}+1)/2 = ${medianIdx1 + 1}`}</strong> → nilai {ord(medianIdx1 + 1, language)} = <strong className="text-purple-300">{fmt(sorted[medianIdx1])}</strong></>
                : language === "en"
                ? <>n = {n} (odd) → middle position = <strong className="text-purple-300">{`(${n}+1)/2 = ${medianIdx1 + 1}`}</strong> → value {ord(medianIdx1 + 1, language)} = <strong className="text-purple-300">{fmt(sorted[medianIdx1])}</strong></>
                : <>n = {n}（奇数）→ 中央の位置 = <strong className="text-purple-300">{`(${n}+1)/2 = ${medianIdx1 + 1}`}</strong> → {ord(medianIdx1 + 1, language)}の値 = <strong className="text-purple-300">{fmt(sorted[medianIdx1])}</strong></>}
            </p>
          ) : (
            <p className="font-body text-xs text-white/60">
              {language === "ms-MY" ? <>n = {n} (genap) → dua nilai tengah = <strong className="text-purple-300">{ord(medianIdx1 + 1, language)}</strong> dan <strong className="text-purple-300">{ord(medianIdx2 + 1, language)}</strong> → ambil purata kedua-duanya</> : language === "zh-CN" ? <>n = {n}（偶数）→ 中间两个数据 = <strong className="text-purple-300">{ord(medianIdx1 + 1, language)}</strong>和<strong className="text-purple-300">{ord(medianIdx2 + 1, language)}</strong> → 求它们的平均数</> : language === "ru" ? <>n = {n} (чётное) → два средних значения = <strong className="text-purple-300">{ord(medianIdx1 + 1, language)}</strong> и <strong className="text-purple-300">{ord(medianIdx2 + 1, language)}</strong> → найдём их среднее</> : language === "id"
                ? <>n = {n} (genap) → dua nilai tengah = <strong className="text-purple-300">{ord(medianIdx1 + 1, language)}</strong> dan <strong className="text-purple-300">{ord(medianIdx2 + 1, language)}</strong> → rata-ratakan keduanya</>
                : language === "en"
                ? <>n = {n} (even) → the two middle values = <strong className="text-purple-300">{ord(medianIdx1 + 1, language)}</strong> and <strong className="text-purple-300">{ord(medianIdx2 + 1, language)}</strong> → average them</>
                : <>n = {n}（偶数）→ 中央の2つの値 = <strong className="text-purple-300">{ord(medianIdx1 + 1, language)}</strong> と <strong className="text-purple-300">{ord(medianIdx2 + 1, language)}</strong> → その平均を取る</>}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={startMedianAnimation}
        className="w-full bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold font-body py-2.5 rounded-lg transition-colors cursor-pointer"
      >
        {t.startAnim}
      </button>
    </div>
  );

  /* ── Layar 4: Penentuan Median (Slow Motion) ── */
  return (
    <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-purple-500/20 text-purple-300 text-xs font-bold px-2.5 py-1 rounded-full font-body">{t.layar4}</span>
          <p className="font-body text-sm font-bold text-purple-300">{t.medianTitle}</p>
        </div>
        <button
          onClick={() => { playPopSound(); setScreen("sorted"); setIsAnimating(false); }}
          className="text-xs text-white/40 hover:text-white/70 font-body cursor-pointer transition-colors"
        >
          {t.back}
        </button>
      </div>

      {/* Baris referensi — data terurut SELALU tampil, tidak berubah */}
      <div className="bg-slate-800/50 border border-slate-600/30 rounded-xl p-3">
        <SortedReferenceRow label={t.refLabel} />
      </div>

      <div className="border-t border-slate-700/50 pt-3 space-y-3">
        {!medianDone && (
          <p className="font-body text-xs text-white/40 text-center">
            {isAnimating
              ? `⬅️ ${language === "ms-MY" ? "Mengeluarkan data dari kedua-dua hujung..." : language === "zh-CN" ? "正在从两端去掉数据……" : language === "ru" ? "Удаляем данные с обоих концов..." : language === "id" ? "Menyingkirkan data dari ujung kiri & kanan..." : language === "en" ? "Removing data from both ends..." : "両端からデータを除外中..."} (${elimStep}/${maxElim}) ➡️`
              : t.ready}
          </p>
        )}

        {/* Chip animasi eliminasi */}
        <div className="flex flex-wrap gap-2 justify-center">
          {sorted.map((v, i) => {
            const isElim = elimStep > 0 && (i < elimStep || i >= n - elimStep);
            const isMid = medianDone && !isElim;
            const isActiveLeft = !medianDone && isAnimating && i === elimStep - 1;
            const isActiveRight = !medianDone && isAnimating && i === n - elimStep;
            return (
              <div
                key={i}
                className={`rounded-lg px-3 py-2 text-center border transition-all duration-500 ${
                  isMid
                    ? "bg-purple-700/70 border-purple-400 ring-2 ring-purple-400 scale-110 shadow-lg shadow-purple-500/40"
                    : isElim
                    ? "bg-slate-800/30 border-slate-700/30 opacity-20 scale-90"
                    : isActiveLeft || isActiveRight
                    ? "bg-red-900/40 border-red-500/60 scale-105"
                    : "bg-slate-700/60 border-slate-500/50"
                }`}
              >
                <p className={`font-bold text-sm font-body ${
                  isMid ? "text-purple-200" : isElim ? "text-white/30 line-through" : "text-white/80"
                }`}>
                  {fmt(v)}
                </p>
                <p className={`text-xs font-body ${isMid ? "text-purple-400" : "text-white/30"}`}>
                  {ord(i + 1, language)}
                </p>
              </div>
            );
          })}
        </div>

        {isAnimating && !medianDone && (
          <div className="flex justify-between text-xs font-body px-2">
            <span className="text-red-400 font-bold">{t.leftArrow}</span>
            <span className="text-red-400 font-bold">{t.rightArrow}</span>
          </div>
        )}

        {/* Hasil */}
        {medianDone && (
          <div className="space-y-3">
            <div className="bg-slate-900/70 rounded-lg p-3 text-center overflow-x-auto">
              {isOdd ? (
                <BlockMath math={`\\text{Me} = x_{\\left(\\frac{${n}+1}{2}\\right)} = x_{(${medianIdx1 + 1})} = ${fmt(sorted[medianIdx1])}`} />
              ) : (
                <BlockMath math={`\\text{Me} = \\frac{x_{(${medianIdx1 + 1})} + x_{(${medianIdx2 + 1})}}{2} = \\frac{${fmt(sorted[medianIdx1])} + ${fmt(sorted[medianIdx2])}}{2} = ${fmt(medianValue)}`} />
              )}
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs font-body text-center">
              <div className="bg-slate-800/60 rounded-lg p-2">
                <p className="text-white/40 mb-1">{t.n}</p>
                <p className="text-white font-bold text-base">{n}</p>
              </div>
              <div className="bg-slate-800/60 rounded-lg p-2">
                <p className="text-white/40 mb-1">{t.jenisN}</p>
                <p className={`font-bold text-base ${isOdd ? "text-purple-300" : "text-cyan-300"}`}>
                  {isOdd ? t.ganjil : t.genap}
                </p>
              </div>
              <div className="bg-purple-900/50 border border-purple-500/40 rounded-lg p-2">
                <p className="text-white/40 mb-1">{t.medianVal}</p>
                <p className="text-purple-300 font-bold text-base">{fmt(medianValue)}</p>
              </div>
            </div>
            <button
              onClick={goToInput}
              className="w-full bg-slate-700/60 hover:bg-slate-600/60 text-white text-sm font-bold font-body py-2 rounded-lg transition-colors cursor-pointer"
            >
              {t.retryBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── Animasi Interaktif Modus Data Tunggal ─── */
const ModusAnimator = () => {
  const { language } = useLanguage();
  const [screen, setScreen] = useState<"input" | "count" | "result">("input");
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [data, setData] = useState<number[]>([]);
  const [countStep, setCountStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [countDone, setCountDone] = useState(false);

  const fmt = (v: number) =>
    Number.isInteger(v) ? v.toString() : parseFloat(v.toFixed(2)).toString();

  const n = data.length;
  const uniqueVals = [...new Set(data)].sort((a, b) => a - b);

  const t = pickLang({
    id: {
      layar1: "Layar 1 / 3", inputTitle: "🔢 Input Data",
      inputDescA: "Masukkan data angka dipisah ", inputDescBold: "koma", inputDescB: ". Boleh ada nilai yang berulang.",
      contohLabel: "Contoh: ",
      errMin: "Masukkan minimal 3 angka!",
      errMax: "Maksimal 15 angka agar animasi optimal.",
      errInvalid: "Pastikan semua data adalah angka yang valid.",
      btnNext1: "Lanjut → Hitung Frekuensi",
      layar2: "Layar 2 / 3", countTitle: "📊 Hitung Frekuensi", back: "← Kembali",
      dataLabel: (n: number) => `Data (${n} nilai):`,
      freqTableLabel: "Tabel frekuensi:",
      countingBtn: (step: number, n: number) => `⏳ Menghitung... (${step}/${n})`,
      startCountBtn: "▶ Mulai Hitung Frekuensi",
      seeModeBtn: "🏆 Lihat Modus →",
      layar3: "Layar 3 / 3", resultTitle: "🏆 Modus Ditemukan!",
      chartLabel: "📊 Grafik Frekuensi:",
      modeBadge: "← MODUS",
      appearedA: "Nilai yang muncul ", appearedB: "× (terbanyak):",
      timesAppeared: "× muncul",
      modusEq: "Modus (Mo)",
      dan: " dan ",
      noModeA: "Semua nilai muncul ", noModeB: "× — tidak ada nilai yang dominan.",
      retryBtn: "🔄 Coba Data Lain",
      noMode: "Tidak Ada Modus",
    },
    en: {
      layar1: "Screen 1 / 3", inputTitle: "🔢 Input Data",
      inputDescA: "Enter numbers separated by a ", inputDescBold: "comma", inputDescB: ". Repeated values are allowed.",
      contohLabel: "Example: ",
      errMin: "Enter at least 3 numbers!",
      errMax: "Maximum 15 numbers for a smooth animation.",
      errInvalid: "Make sure all values are valid numbers.",
      btnNext1: "Next → Count Frequencies",
      layar2: "Screen 2 / 3", countTitle: "📊 Count Frequencies", back: "← Back",
      dataLabel: (n: number) => `Data (${n} values):`,
      freqTableLabel: "Frequency table:",
      countingBtn: (step: number, n: number) => `⏳ Counting... (${step}/${n})`,
      startCountBtn: "▶ Start Counting Frequencies",
      seeModeBtn: "🏆 View Mode →",
      layar3: "Screen 3 / 3", resultTitle: "🏆 Mode Found!",
      chartLabel: "📊 Frequency Chart:",
      modeBadge: "← MODE",
      appearedA: "Value(s) appearing ", appearedB: "× (the most):",
      timesAppeared: "× occurrences",
      modusEq: "Mode (Mo)",
      dan: " and ",
      noModeA: "Every value appears ", noModeB: "× — no value is dominant.",
      retryBtn: "🔄 Try Other Data",
      noMode: "No Mode",
    },
    ja: {
      layar1: "画面 1 / 3", inputTitle: "🔢 データ入力",
      inputDescA: "数値を", inputDescBold: "カンマ", inputDescB: "で区切って入力してください。同じ値が複数あってもOKです。",
      contohLabel: "例：",
      errMin: "最低3つの数値を入力してください！",
      errMax: "アニメーションのため最大15個までです。",
      errInvalid: "すべてのデータが有効な数値であることを確認してください。",
      btnNext1: "次へ → 度数を数える",
      layar2: "画面 2 / 3", countTitle: "📊 度数を数える", back: "← 戻る",
      dataLabel: (n: number) => `データ（${n}個）：`,
      freqTableLabel: "度数表：",
      countingBtn: (step: number, n: number) => `⏳ 数えています... (${step}/${n})`,
      startCountBtn: "▶ 度数を数え始める",
      seeModeBtn: "🏆 最頻値を見る →",
      layar3: "画面 3 / 3", resultTitle: "🏆 最頻値が見つかりました！",
      chartLabel: "📊 度数グラフ：",
      modeBadge: "← 最頻値",
      appearedA: "", appearedB: "回（最多）出現した値：",
      timesAppeared: "回出現",
      modusEq: "最頻値 (Mo)",
      dan: "と",
      noModeA: "すべての値が", noModeB: "回出現 — 支配的な値はありません。",
      retryBtn: "🔄 別のデータで試す",
      noMode: "最頻値なし",
    }, "ms-MY": {
      layar1: "Skrin 1 / 3", inputTitle: "🔢 Masukkan Data",
      inputDescA: "Masukkan nombor yang dipisahkan dengan ", inputDescBold: "koma", inputDescB: ". Nilai berulang dibenarkan.",
      contohLabel: "Contoh: ",
      errMin: "Masukkan sekurang-kurangnya 3 nombor!",
      errMax: "Maksimum 15 nombor supaya animasi berjalan lancar.",
      errInvalid: "Pastikan semua nilai ialah nombor yang sah.",
      btnNext1: "Seterusnya → Kira Kekerapan",
      layar2: "Skrin 2 / 3", countTitle: "📊 Kira Kekerapan", back: "← Kembali",
      dataLabel: (n: number) => `Data (${n} nilai):`,
      freqTableLabel: "Jadual kekerapan:",
      countingBtn: (step: number, n: number) => `⏳ Sedang mengira... (${step}/${n})`,
      startCountBtn: "▶ Mulakan Pengiraan Kekerapan",
      seeModeBtn: "🏆 Lihat Mod →",
      layar3: "Skrin 3 / 3", resultTitle: "🏆 Mod Ditemui!",
      chartLabel: "📊 Carta Kekerapan:",
      modeBadge: "← MOD",
      appearedA: "Nilai yang muncul ", appearedB: "× (paling kerap):",
      timesAppeared: "× kejadian",
      modusEq: "Mod (Mo)",
      dan: " dan ",
      noModeA: "Setiap nilai muncul ", noModeB: "× — tiada nilai yang dominan.",
      retryBtn: "🔄 Cuba Data Lain",
      noMode: "Tiada Mod",
    }, "zh-CN": {
      layar1: "第1屏 / 共3屏", inputTitle: "🔢 输入数据",
      inputDescA: "输入数字，并用", inputDescBold: "逗号", inputDescB: "隔开。允许有重复的数值。",
      contohLabel: "示例：",
      errMin: "请至少输入3个数字！",
      errMax: "最多15个数字，以保证动画流畅。",
      errInvalid: "请确保所有值都是有效的数字。",
      btnNext1: "下一步 → 统计频数",
      layar2: "第2屏 / 共3屏", countTitle: "📊 统计频数", back: "← 返回",
      dataLabel: (n: number) => `数据（${n}个数值）：`,
      freqTableLabel: "频数表：",
      countingBtn: (step: number, n: number) => `⏳ 正在统计……（${step}/${n}）`,
      startCountBtn: "▶ 开始统计频数",
      seeModeBtn: "🏆 查看众数 →",
      layar3: "第3屏 / 共3屏", resultTitle: "🏆 找到众数了！",
      chartLabel: "📊 频数图：",
      modeBadge: "← 众数",
      appearedA: "出现 ", appearedB: " 次（最多）的数值：",
      timesAppeared: "次出现",
      modusEq: "众数 (Mo)",
      dan: "和",
      noModeA: "每个数值都出现 ", noModeB: " 次——没有占优势的数值。",
      retryBtn: "🔄 换一组数据试试",
      noMode: "无众数",
    }, ru: {
      layar1: "Экран 1 / 3", inputTitle: "🔢 Ввод данных",
      inputDescA: "Введите числа через ", inputDescBold: "запятую", inputDescB: ". Повторяющиеся значения допускаются.",
      contohLabel: "Пример: ",
      errMin: "Введите не менее 3 чисел!",
      errMax: "Не более 15 чисел для плавной анимации.",
      errInvalid: "Убедитесь, что все значения — допустимые числа.",
      btnNext1: "Далее → Подсчитать частоты",
      layar2: "Экран 2 / 3", countTitle: "📊 Подсчёт частот", back: "← Назад",
      dataLabel: (n: number) => `Данные (${n} знач.):`,
      freqTableLabel: "Таблица частот:",
      countingBtn: (step: number, n: number) => `⏳ Подсчёт... (${step}/${n})`,
      startCountBtn: "▶ Начать подсчёт частот",
      seeModeBtn: "🏆 Посмотреть моду →",
      layar3: "Экран 3 / 3", resultTitle: "🏆 Мода найдена!",
      chartLabel: "📊 Диаграмма частот:",
      modeBadge: "← МОДА",
      appearedA: "Значения, встречающиеся ", appearedB: "× (чаще всего):",
      timesAppeared: "× раз",
      modusEq: "Мода (Mo)",
      dan: " и ",
      noModeA: "Каждое значение встречается ", noModeB: "× — доминирующего значения нет.",
      retryBtn: "🔄 Другие данные",
      noMode: "Моды нет",
    },
  }, language);

  /* frekuensi berjalan sampai countStep */
  const runningFreq: Record<string, number> = {};
  for (let i = 0; i < countStep; i++) {
    const k = fmt(data[i]);
    runningFreq[k] = (runningFreq[k] || 0) + 1;
  }

  /* frekuensi lengkap */
  const fullFreq: Record<string, number> = {};
  for (const v of data) {
    const k = fmt(v);
    fullFreq[k] = (fullFreq[k] || 0) + 1;
  }

  const maxFreq = uniqueVals.length > 0 ? Math.max(...uniqueVals.map(v => fullFreq[fmt(v)] || 0)) : 0;
  const modeVals = uniqueVals.filter(v => fullFreq[fmt(v)] === maxFreq);
  const hasMode = modeVals.length < uniqueVals.length;
  const modeType = !hasMode ? t.noMode
    : modeVals.length === 1 ? "Unimodal"
    : modeVals.length === 2 ? "Bimodal"
    : "Multimodal";

  /* auto-step animasi hitung */
  useEffect(() => {
    if (!isAnimating) return;
    if (countStep >= n) {
      const tt = setTimeout(() => { setCountDone(true); setIsAnimating(false); }, 500);
      return () => clearTimeout(tt);
    }
    const tt = setTimeout(() => {
      setCountStep(prev => prev + 1);
      playPopSound();
    }, 650);
    return () => clearTimeout(tt);
  }, [isAnimating, countStep, n]);

  const goToInput = () => {
    playPopSound();
    setScreen("input");
    setCountStep(0);
    setIsAnimating(false);
    setCountDone(false);
  };

  const handleSubmit = () => {
    playPopSound();
    setError("");
    const parts = input.split(",").map(s => s.trim()).filter(s => s !== "");
    if (parts.length < 3) { setError(t.errMin); return; }
    if (parts.length > 15) { setError(t.errMax); return; }
    const vals = parts.map(p => parseFloat(p.replace(",", ".")));
    if (vals.some(isNaN)) { setError(t.errInvalid); return; }
    setData(vals);
    setCountStep(0);
    setCountDone(false);
    setIsAnimating(false);
    setScreen("count");
  };

  const startCounting = () => {
    if (isAnimating) return;
    playPopSound();
    setCountStep(0);
    setCountDone(false);
    setTimeout(() => setIsAnimating(true), 300);
  };

  /* ── Layar 1: Input ── */
  if (screen === "input") return (
    <div className="bg-orange-950/40 border border-orange-500/30 rounded-xl p-4 space-y-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="bg-orange-500/20 text-orange-300 text-xs font-bold px-2.5 py-1 rounded-full font-body">{t.layar1}</span>
        <p className="font-body text-sm font-bold text-orange-300">{t.inputTitle}</p>
      </div>
      <p className="font-body text-xs text-white/55 leading-relaxed">
        {t.inputDescA}<strong className="text-orange-300">{t.inputDescBold}</strong>{t.inputDescB}
        <br /><span className="text-white/35">{t.contohLabel}</span><span className="text-orange-300 font-mono">4, 7, 2, 7, 9, 7, 3, 5, 7</span>
      </p>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && handleSubmit()}
        placeholder="4, 7, 2, 7, 9, 7, 3, 5, 7"
        className="w-full bg-slate-900/80 border border-slate-600 text-white text-sm font-body rounded-lg px-3 py-2.5 outline-none focus:border-orange-500 placeholder:text-white/25"
      />
      {error && <p className="text-red-400 text-xs font-body">⚠️ {error}</p>}
      <button
        onClick={handleSubmit}
        className="w-full bg-orange-600 hover:bg-orange-500 text-white text-sm font-bold font-body py-2.5 rounded-lg transition-colors cursor-pointer"
      >
        {t.btnNext1}
      </button>
    </div>
  );

  /* ── Layar 2: Hitung Frekuensi (Slow Motion) ── */
  if (screen === "count") return (
    <div className="bg-orange-950/40 border border-orange-500/30 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-orange-500/20 text-orange-300 text-xs font-bold px-2.5 py-1 rounded-full font-body">{t.layar2}</span>
          <p className="font-body text-sm font-bold text-orange-300">{t.countTitle}</p>
        </div>
        <button onClick={goToInput} className="text-xs text-white/40 hover:text-white/70 font-body cursor-pointer transition-colors">{t.back}</button>
      </div>

      {/* Chips data — chip aktif menyala oranye */}
      <div>
        <p className="font-body text-xs text-white/40 mb-2 uppercase tracking-wide font-semibold">
          {t.dataLabel(n)}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {data.map((v, i) => {
            const isPast = i < countStep;
            const isCurrent = i === countStep - 1;
            return (
              <div
                key={i}
                className={`rounded-lg px-2.5 py-1.5 text-center border transition-all duration-300 ${
                  isCurrent
                    ? "bg-orange-600/70 border-orange-400 ring-2 ring-orange-400 scale-110 shadow-md shadow-orange-500/30"
                    : isPast
                    ? "bg-orange-900/30 border-orange-700/40"
                    : "bg-slate-700/50 border-slate-600/40"
                }`}
              >
                <p className={`font-bold text-sm font-body ${
                  isCurrent ? "text-orange-200" : isPast ? "text-orange-300/60" : "text-white/50"
                }`}>
                  {fmt(v)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabel frekuensi terbentuk secara real-time */}
      <div>
        <p className="font-body text-xs text-white/40 mb-2 uppercase tracking-wide font-semibold">{t.freqTableLabel}</p>
        <div className="space-y-1.5">
          {uniqueVals.map(v => {
            const k = fmt(v);
            const freq = runningFreq[k] || 0;
            return (
              <div
                key={k}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 border transition-all duration-300 ${
                  freq > 0 ? "bg-orange-900/20 border-orange-700/30" : "bg-slate-800/30 border-slate-700/20 opacity-40"
                }`}
              >
                <div className="w-8 text-center">
                  <span className={`font-bold text-sm font-body ${freq > 0 ? "text-orange-300" : "text-white/30"}`}>
                    {fmt(v)}
                  </span>
                </div>
                <div className="flex gap-1 flex-1 flex-wrap min-h-[1.25rem]">
                  {Array.from({ length: freq }).map((_, ti) => (
                    <span key={ti} className="text-orange-400 text-base leading-none">●</span>
                  ))}
                </div>
                <div className="w-6 text-center">
                  <span className={`font-bold text-sm font-body ${freq > 0 ? "text-white" : "text-white/20"}`}>
                    {freq > 0 ? freq : ""}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {!countDone ? (
        <button
          onClick={startCounting}
          disabled={isAnimating}
          className={`w-full text-sm font-bold font-body py-2.5 rounded-lg transition-all cursor-pointer ${
            isAnimating ? "bg-orange-800/50 text-orange-400" : "bg-orange-600 hover:bg-orange-500 text-white"
          }`}
        >
          {isAnimating ? t.countingBtn(countStep, n) : t.startCountBtn}
        </button>
      ) : (
        <button
          onClick={() => { playPopSound(); setScreen("result"); }}
          className="w-full bg-orange-600 hover:bg-orange-500 text-white text-sm font-bold font-body py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          {t.seeModeBtn}
        </button>
      )}
    </div>
  );

  /* ── Layar 3: Hasil Modus ── */
  return (
    <div className="bg-orange-950/40 border border-orange-500/30 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-orange-500/20 text-orange-300 text-xs font-bold px-2.5 py-1 rounded-full font-body">{t.layar3}</span>
          <p className="font-body text-sm font-bold text-orange-300">{t.resultTitle}</p>
        </div>
        <button
          onClick={() => { playPopSound(); setScreen("count"); }}
          className="text-xs text-white/40 hover:text-white/70 font-body cursor-pointer transition-colors"
        >
          {t.back}
        </button>
      </div>

      {/* Bar chart frekuensi */}
      <div>
        <p className="font-body text-xs text-orange-300 mb-3 uppercase tracking-wide font-bold">{t.chartLabel}</p>
        <div className="space-y-2">
          {uniqueVals.map(v => {
            const k = fmt(v);
            const freq = fullFreq[k];
            const isMode = hasMode && freq === maxFreq;
            const barPct = Math.round((freq / maxFreq) * 100);
            return (
              <div
                key={k}
                className={`rounded-lg p-2.5 border transition-all duration-500 ${
                  isMode
                    ? "bg-orange-900/40 border-orange-400/60 ring-1 ring-orange-400/40 shadow-md shadow-orange-500/20"
                    : "bg-slate-800/40 border-slate-700/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 text-center font-bold text-sm font-body ${isMode ? "text-orange-300" : "text-white/60"}`}>
                    {fmt(v)}
                  </div>
                  <div className="flex-1 bg-slate-900/60 rounded-full h-4 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${isMode ? "bg-orange-500" : "bg-slate-600"}`}
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                  <div className={`w-6 text-center font-bold text-sm font-body ${isMode ? "text-orange-300" : "text-white/50"}`}>
                    {freq}×
                  </div>
                  {isMode && <span className="text-orange-400 text-xs font-bold">{t.modeBadge}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hasil & label tipe modus */}
      <div className={`rounded-xl p-4 space-y-3 border ${
        hasMode ? "bg-orange-900/30 border-orange-500/40" : "bg-slate-800/50 border-slate-600/40"
      }`}>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full font-body ${
            !hasMode ? "bg-slate-600/40 text-slate-300"
            : modeVals.length === 1 ? "bg-orange-500/20 text-orange-300"
            : modeVals.length === 2 ? "bg-yellow-500/20 text-yellow-300"
            : "bg-red-500/20 text-red-300"
          }`}>
            {modeType}
          </span>
        </div>

        {hasMode ? (
          <div className="space-y-2">
            <p className="font-body text-xs text-white/55">
              {t.appearedA}<strong className="text-orange-300">{maxFreq}</strong>{t.appearedB}
            </p>
            <div className="flex flex-wrap gap-2">
              {modeVals.map(v => (
                <div
                  key={fmt(v)}
                  className="bg-orange-600/40 border-2 border-orange-400 ring-2 ring-orange-400/50 rounded-lg px-4 py-2 text-center shadow-lg shadow-orange-500/20"
                >
                  <p className="text-orange-200 font-bold text-xl font-body">{fmt(v)}</p>
                  <p className="text-orange-400 text-xs font-body">{maxFreq}{t.timesAppeared}</p>
                </div>
              ))}
            </div>
            <div className="bg-slate-900/60 rounded-lg p-2.5 text-center">
              <p className="font-body text-xs text-white/60">
                <strong className="text-orange-300">{t.modusEq}</strong> ={" "}
                <strong className="text-white">{modeVals.map(v => fmt(v)).join(t.dan)}</strong>
              </p>
            </div>
          </div>
        ) : (
          <p className="font-body text-sm text-slate-400 text-center py-1">
            {t.noModeA}<strong className="text-white">{maxFreq}</strong>{t.noModeB}
          </p>
        )}
      </div>

      <button
        onClick={goToInput}
        className="w-full bg-slate-700/60 hover:bg-slate-600/60 text-white text-sm font-bold font-body py-2 rounded-lg transition-colors cursor-pointer"
      >
        {t.retryBtn}
      </button>
    </div>
  );
};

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
    konsep1: "📘 Sub-Bab 1: Median Data Tunggal (Jumlah Data Ganjil)",
    contoh1: "📝 Contoh Soal — Median Data Ganjil",
    konsep2: "📘 Sub-Bab 2: Median Data Tunggal (Jumlah Data Genap)",
    contoh2: "📝 Contoh Soal — Median Data Tunggal (Genap)",
    konsep4: "📘 Sub-Bab 4: Modus Data Tunggal",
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
      { emoji: "👑", judul: "Modus", isi: "Nilai yang paling sering muncul (frekuensi tertinggi). Data bisa punya: 0 modus (semua sama), 1 modus (unimodal), 2 modus (bimodal), atau lebih (multimodal)." },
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
      { emoji: "💡", teks: "Distribusi data: jika Mean > Median > Modus, data miring ke kanan (positif). Jika Mean < Median < Modus, data miring ke kiri (negatif)." },
    ],
    kesimpulan: "Median dan Modus adalah pasangan sempurna rata-rata yang tahan terhadap nilai ekstrem. Median dipakai di statistik pendapatan nasional dan survei perumahan. Modus dipakai untuk analisis preferensi konsumen, tren fashion, dan hasil pemilihan umum. Tiga ukuran, satu tujuan: memahami pusat data!",
  },
  en: {
    judul: "Summary — Median & Mode",
    subjudul: "Two alternatives to the mean that hold up better when data has extreme values!",
    ringkasan: [
      { emoji: "⬆️", judul: "Median of Odd Data", isi: "Sort the data, then take the value exactly at the middle position. Middle position = (n+1)/2. Example: n=7, the median position is the 4th value once sorted." },
      { emoji: "🔀", judul: "Median of Even Data", isi: "There's no single value exactly in the middle. Median = average of the two middle values. Positions = the (n/2)-th and (n/2 + 1)-th values once sorted." },
      { emoji: "👑", judul: "Mode", isi: "The value that appears most often (highest frequency). Data can have: 0 modes (all equal), 1 mode (unimodal), 2 modes (bimodal), or more (multimodal)." },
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
      { emoji: "💡", teks: "Data distribution: if Mean > Median > Mode, the data is skewed right (positive). If Mean < Median < Mode, the data is skewed left (negative)." },
    ],
    kesimpulan: "Median and Mode are the perfect pair of averages that resist extreme values. The median is used in national income statistics and housing surveys. The mode is used to analyze consumer preferences, fashion trends, and election results. Three measures, one goal: understanding the center of data!",
  },
  ja: {
    judul: "まとめ — 中央値と最頻値",
    subjudul: "データに極端な値があるときに、より頼りになる平均の代替指標！",
    ringkasan: [
      { emoji: "⬆️", judul: "奇数データの中央値", isi: "データを並べ替えて、ちょうど中央の位置にある値を取ります。中央の位置 = (n+1)/2。例：n=7のとき、並べ替えた後の4番目の値が中央値の位置です。" },
      { emoji: "🔀", judul: "偶数データの中央値", isi: "ちょうど中央にある値は1つもありません。中央値 = 中央の2つの値の平均。位置 = 並べ替えた後の(n/2)番目と(n/2 + 1)番目の値。" },
      { emoji: "👑", judul: "最頻値", isi: "最も頻繁に出現する値（頻度が最も高い）。データには、最頻値0個（すべて同じ）、1個（単峰性）、2個（双峰性）、それ以上（多峰性）の場合があります。" },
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
      { emoji: "💡", teks: "データの分布：平均値 > 中央値 > 最頻値なら右に偏っている（正の歪み）。平均値 < 中央値 < 最頻値なら左に偏っている（負の歪み）。" },
    ],
    kesimpulan: "中央値と最頻値は、極端な値に強い平均の完璧なペアです。中央値は国民所得の統計や住宅調査で使われます。最頻値は消費者の好みの分析、ファッションの流行、選挙結果の分析に使われます。3つの尺度、1つの目的：データの中心を理解すること！",
  }, "ms-MY": {
    judul: "Ringkasan — Median & Mod",
    subjudul: "Dua alternatif kepada min yang lebih tahan apabila data mempunyai nilai ekstrem!",
    ringkasan: [
      { emoji: "⬆️", judul: "Median Data Ganjil", isi: "Susun data, kemudian ambil nilai tepat pada kedudukan tengah. Kedudukan tengah = (n+1)/2. Contoh: n=7, kedudukan median ialah nilai ke-4 selepas data disusun." },
      { emoji: "🔀", judul: "Median Data Genap", isi: "Tiada satu nilai pun yang tepat di tengah. Median = purata dua nilai tengah. Kedudukan = nilai ke-(n/2) dan ke-(n/2 + 1) selepas data disusun." },
      { emoji: "👑", judul: "Mod", isi: "Nilai yang paling kerap muncul (kekerapan tertinggi). Data boleh mempunyai: 0 mod (semua sama), 1 mod (unimodal), 2 mod (bimodal), atau lebih (multimodal)." },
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
      { emoji: "💡", teks: "Taburan data: jika Min > Median > Mod, data condong ke kanan (positif). Jika Min < Median < Mod, data condong ke kiri (negatif)." },
    ],
    kesimpulan: "Median dan Mod ialah pasangan purata yang sempurna dan tahan terhadap nilai ekstrem. Median digunakan dalam statistik pendapatan negara dan tinjauan perumahan. Mod digunakan untuk menganalisis citarasa pengguna, trend fesyen dan keputusan pilihan raya. Tiga ukuran, satu matlamat: memahami pusat data!",
  }, "zh-CN": {
    judul: "小结——中位数与众数",
    subjudul: "平均数的两个替代指标，在数据含有极端值时更稳健！",
    ringkasan: [
      { emoji: "⬆️", judul: "奇数个数据的中位数", isi: "先把数据排序，再取正中间位置上的数值。中间位置 = (n+1)/2。例如：n=7，中位数位置就是排序后的第4个数值。" },
      { emoji: "🔀", judul: "偶数个数据的中位数", isi: "正中间没有恰好一个数值。中位数 = 中间两个数值的平均数。位置 = 排序后的第 (n/2) 个和第 (n/2 + 1) 个数值。" },
      { emoji: "👑", judul: "众数", isi: "出现次数最多（频数最高）的数值。一组数据可以有：0个众数（全部相同）、1个众数（单峰）、2个众数（双峰）或更多（多峰）。" },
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
      { emoji: "💡", teks: "数据分布：若 平均数 > 中位数 > 众数，数据右偏（正偏）；若 平均数 < 中位数 < 众数，数据左偏（负偏）。" },
    ],
    kesimpulan: "中位数和众数是一对抗极端值的完美“平均数”。中位数用于全国收入统计和住房调查；众数用于分析消费者偏好、时尚趋势和选举结果。三种度量，一个目标：理解数据的中心！",
  }, ru: {
    judul: "Итоги — медиана и мода",
    subjudul: "Две альтернативы среднему, более устойчивые при наличии в данных экстремальных значений!",
    ringkasan: [
      { emoji: "⬆️", judul: "Медиана при нечётном количестве данных", isi: "Упорядочьте данные и возьмите значение ровно на средней позиции. Средняя позиция = (n+1)/2. Пример: при n=7 позиция медианы — 4-е значение после упорядочивания." },
      { emoji: "🔀", judul: "Медиана при чётном количестве данных", isi: "Ровно посередине нет ни одного значения. Медиана = среднее двух средних значений. Позиции — (n/2)-е и (n/2 + 1)-е значения после упорядочивания." },
      { emoji: "👑", judul: "Мода", isi: "Значение, которое встречается чаще всего (наибольшая частота). В данных может быть: 0 мод (все значения равны по частоте), 1 мода (унимодальные), 2 моды (бимодальные) или больше (мультимодальные)." },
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
      { emoji: "💡", teks: "Распределение данных: если среднее > медиана > мода, данные скошены вправо (положительно). Если среднее < медиана < мода, данные скошены влево (отрицательно)." },
    ],
    kesimpulan: "Медиана и мода — идеальная пара средних, устойчивых к экстремальным значениям. Медиана используется в статистике национальных доходов и обследованиях рынка жилья. Мода применяется для анализа предпочтений потребителей, модных тенденций и результатов выборов. Три меры, одна цель: понять центр данных!",
  },
} as const;

const MedianModusPage = () => {
  const navigate = useNavigate();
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
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-x-hidden overflow-y-auto">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 pt-20 pb-12">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {pt.h1}
        </h1>
        <p className="font-display text-sm font-semibold text-purple-400 text-center mb-1">{pt.h2}</p>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {pt.ctx}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* PENGANTAR */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="intro" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title={st.intro} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {it.lead}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-purple-900/40 border border-purple-500/40 rounded-xl p-4">
                    <p className="font-display text-3xl font-bold text-purple-300 text-center mb-2">Me</p>
                    <p className="font-body text-sm font-bold text-white text-center mb-2">{rt.medianLabel}</p>
                    <p className="font-body text-xs text-white/60 text-center">{it.medianDesc}</p>
                    <p className="font-body text-xs text-purple-400 text-center mt-2 italic">{it.medianNote}</p>
                  </div>
                  <div className="bg-orange-900/40 border border-orange-500/40 rounded-xl p-4">
                    <p className="font-display text-3xl font-bold text-orange-300 text-center mb-2">Mo</p>
                    <p className="font-body text-sm font-bold text-white text-center mb-2">{rt.modusLabel}</p>
                    <p className="font-body text-xs text-white/60 text-center">{it.modusDesc}</p>
                    <p className="font-body text-xs text-orange-400 text-center mt-2 italic">{it.modusNote}</p>
                  </div>
                </div>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200">
                    <strong>{it.compareLabel}</strong>{it.compareText}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* SUB-BAB 1: MEDIAN DATA TUNGGAL (JUMLAH GANJIL) */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<Target className="w-5 h-5" />} iconColor="text-purple-400" title={st.konsep1} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-purple-300">{k1.heading}</p>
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

                {/* Animasi Interaktif */}
                <div className="space-y-2">
                  <p className="font-body text-xs font-bold text-purple-300 uppercase tracking-wide">{k1.tryLabel}</p>
                  <p className="font-body text-xs text-white/45 leading-relaxed">
                    {k1.tryDesc}
                  </p>
                  <MedianAnimator />
                </div>
              </div>
            )}
          </div>

          {/* Contoh Soal Sub-Bab 1 */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh1" icon={<Calculator className="w-5 h-5" />} iconColor="text-purple-400" title={st.contoh1} />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("MUDAH", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 1</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? "Cari median bagi data berikut: 9, 3, 7, 5, 11, 1, 13" : language === "zh-CN" ? "求下列数据的中位数：9, 3, 7, 5, 11, 1, 13" : language === "ru" ? "Найдите медиану следующих данных: 9, 3, 7, 5, 11, 1, 13" : language === "id" ? "Tentukan median dari data berikut: 9, 3, 7, 5, 11, 1, 13"
                        : language === "en" ? "Find the median of the following data: 9, 3, 7, 5, 11, 1, 13"
                        : "次のデータの中央値を求めなさい：9, 3, 7, 5, 11, 1, 13"}
                    </p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{stepLabel(1, language)}</strong> {language === "ms-MY" ? "Susun" : language === "zh-CN" ? "排序" : language === "ru" ? "Упорядочим" : language === "id" ? "Urutkan" : language === "en" ? "Sort" : "並べ替える"}: 1, 3, 5, <strong className="text-purple-300">7</strong>, 9, 11, 13</p>
                      <p><strong>{stepLabel(2, language)}</strong> <InlineMath math="n = 7" /> {language === "ms-MY" ? "(ganjil) → kedudukan tengah = " : language === "zh-CN" ? "（奇数）→ 中间位置 = " : language === "ru" ? "(нечётное) → средняя позиция = " : language === "id" ? "(ganjil) → posisi tengah = " : language === "en" ? "(odd) → middle position = " : "（奇数）→ 中央の位置 = "}<InlineMath math="\frac{7+1}{2} = 4" /></p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <p className="text-purple-300 font-semibold">
                          {language === "ms-MY" ? <>Median = nilai pada kedudukan {ord(4, language)} = <strong>7</strong></> : language === "zh-CN" ? <>中位数 = {ord(4, language)}数据的值 = <strong>7</strong></> : language === "ru" ? <>Медиана = значение на позиции {ord(4, language)} = <strong>7</strong></> : language === "id" ? <>Median = data urutan {ord(4, language)} = <strong>7</strong></>
                            : language === "en" ? <>Median = the value at position {ord(4, language)} = <strong>7</strong></>
                            : <>中央値 = {ord(4, language)}の値 = <strong>7</strong></>}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CONTOH 2 — Tabel Distribusi Frekuensi Data Tunggal */}
                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("SEDANG", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 2</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? "Jadual taburan kekerapan berikut menunjukkan markah kuiz Bahasa. Cari median markah itu!" : language === "zh-CN" ? "下面的频数分布表给出了语文测验的成绩。求成绩的中位数！" : language === "ru" ? "В следующей таблице распределения частот показаны баллы за тест по языку и литературе. Найдите медиану баллов!" : language === "id" ? "Tabel distribusi frekuensi nilai ulangan Bahasa Indonesia disajikan berikut. Tentukan median nilainya!"
                        : language === "en" ? "The following frequency distribution table shows Language Arts quiz scores. Find the median score!"
                        : "以下は国語の小テストの点数の度数分布表です。点数の中央値を求めなさい！"}
                    </p>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs font-body">
                        <thead><tr className="bg-slate-700/40"><th className="px-3 py-1.5 text-left text-white/70">{language === "ms-MY" ? "Markah (xᵢ)" : language === "zh-CN" ? "分数 (xᵢ)" : language === "ru" ? "Балл (xᵢ)" : language === "id" ? "Nilai (xᵢ)" : language === "en" ? "Score (xᵢ)" : "点数 (xᵢ)"}</th><th className="px-3 py-1.5 text-center text-white/70">{language === "ms-MY" ? "Kekerapan (fᵢ)" : language === "zh-CN" ? "频数 (fᵢ)" : language === "ru" ? "Частота (fᵢ)" : language === "id" ? "Frekuensi (fᵢ)" : language === "en" ? "Frequency (fᵢ)" : "度数 (fᵢ)"}</th></tr></thead>
                        <tbody className="divide-y divide-slate-700/30">
                          {[["70","2"],["75","4"],["80","5"],["85","3"],["90","1"]].map(([x,f]) => (
                            <tr key={x}><td className="px-3 py-1.5 text-white font-semibold">{x}</td><td className="px-3 py-1.5 text-center text-yellow-300">{f}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{stepLabel(1, language)}</strong> {language === "ms-MY" ? <>Hitung jumlah data <InlineMath math="n" /> dan bina kekerapan longgokan:</> : language === "zh-CN" ? <>计算数据总数 <InlineMath math="n" />，并列出累积频数：</> : language === "ru" ? <>Вычислим общее число данных <InlineMath math="n" /> и составим накопленные частоты:</> : language === "id" ? <>Hitung total data <InlineMath math="n" /> dan buat frekuensi kumulatif:</> : language === "en" ? <>Calculate the total data <InlineMath math="n" /> and build the cumulative frequency:</> : <>データの合計 <InlineMath math="n" /> を計算し、累積度数を作る：</>}</p>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-body">
                          <thead><tr className="bg-slate-700/30"><th className="px-2 py-1 text-left text-white/50">{language === "ms-MY" ? "Markah (xᵢ)" : language === "zh-CN" ? "分数 (xᵢ)" : language === "ru" ? "Балл (xᵢ)" : language === "id" ? "Nilai (xᵢ)" : language === "en" ? "Score (xᵢ)" : "点数 (xᵢ)"}</th><th className="px-2 py-1 text-center text-white/50">fᵢ</th><th className="px-2 py-1 text-center text-white/50">{language === "ms-MY" ? "Kekerapan Longgokan" : language === "zh-CN" ? "累积频数" : language === "ru" ? "Накопленная частота" : language === "id" ? "Frekuensi Kumulatif" : language === "en" ? "Cumulative Frequency" : "累積度数"}</th></tr></thead>
                          <tbody className="divide-y divide-slate-700/20">
                            {[["70","2","2"],["75","4","6"],["80","5","11"],["85","3","14"],["90","1","15"]].map(([x,f,fk], i) => (
                              <tr key={x} className={i===2 ? "bg-purple-900/30" : ""}>
                                <td className={`px-2 py-1 font-semibold ${i===2 ? "text-purple-300" : "text-white/70"}`}>{x}</td>
                                <td className="px-2 py-1 text-center text-yellow-300">{f}</td>
                                <td className={`px-2 py-1 text-center font-bold ${i===2 ? "text-purple-300" : "text-white/60"}`}>{fk}</td>
                              </tr>
                            ))}
                            <tr className="border-t border-slate-500/40 font-bold"><td className="px-2 py-1 text-white">{language === "ms-MY" ? "Jumlah" : language === "zh-CN" ? "合计" : language === "ru" ? "Итого" : language === "id" ? "Total" : language === "en" ? "Total" : "合計"}</td><td className="px-2 py-1 text-center text-yellow-400">15</td><td></td></tr>
                          </tbody>
                        </table>
                      </div>
                      <p><strong>{stepLabel(2, language)}</strong> <InlineMath math="n = 15" /> {language === "ms-MY" ? "(ganjil) → kedudukan median = " : language === "zh-CN" ? "（奇数）→ 中位数位置 = " : language === "ru" ? "(нечётное) → позиция медианы = " : language === "id" ? "(ganjil) → posisi median = " : language === "en" ? "(odd) → median position = " : "（奇数）→ 中央値の位置 = "}<InlineMath math="\frac{15+1}{2} = 8" /></p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p className="text-xs text-white/50">
                          {language === "ms-MY" ? <>Data {ord(1, language)} hingga {ord(2, language)} → Nilai <strong className="text-white">70</strong></> : language === "zh-CN" ? <>{ord(1, language)}至{ord(2, language)}数据 → 数值 <strong className="text-white">70</strong></> : language === "ru" ? <>Данные {ord(1, language)}–{ord(2, language)} → значение <strong className="text-white">70</strong></> : language === "id" ? <>Data {ord(1, language)} s.d. {ord(2, language)} → Nilai <strong className="text-white">70</strong></>
                            : language === "en" ? <>Data {ord(1, language)} through {ord(2, language)} → Value <strong className="text-white">70</strong></>
                            : <>{ord(1, language)}から{ord(2, language)}のデータ → 値 <strong className="text-white">70</strong></>}
                        </p>
                        <p className="text-xs text-white/50">
                          {language === "ms-MY" ? <>Data {ord(3, language)} hingga {ord(6, language)} → Nilai <strong className="text-white">75</strong></> : language === "zh-CN" ? <>{ord(3, language)}至{ord(6, language)}数据 → 数值 <strong className="text-white">75</strong></> : language === "ru" ? <>Данные {ord(3, language)}–{ord(6, language)} → значение <strong className="text-white">75</strong></> : language === "id" ? <>Data {ord(3, language)} s.d. {ord(6, language)} → Nilai <strong className="text-white">75</strong></>
                            : language === "en" ? <>Data {ord(3, language)} through {ord(6, language)} → Value <strong className="text-white">75</strong></>
                            : <>{ord(3, language)}から{ord(6, language)}のデータ → 値 <strong className="text-white">75</strong></>}
                        </p>
                        <p className="text-xs text-purple-300 font-semibold">
                          {language === "ms-MY" ? <>Data {ord(7, language)} hingga {ord(11, language)} → Nilai <strong>80</strong> ← kedudukan {ord(8, language)} berada di sini!</> : language === "zh-CN" ? <>{ord(7, language)}至{ord(11, language)}数据 → 数值 <strong>80</strong> ← {ord(8, language)}的位置就在这里！</> : language === "ru" ? <>Данные {ord(7, language)}–{ord(11, language)} → значение <strong>80</strong> ← позиция {ord(8, language)} находится здесь!</> : language === "id" ? <>Data {ord(7, language)} s.d. {ord(11, language)} → Nilai <strong>80</strong> ← posisi {ord(8, language)} ada di sini!</>
                            : language === "en" ? <>Data {ord(7, language)} through {ord(11, language)} → Value <strong>80</strong> ← position {ord(8, language)} is here!</>
                            : <>{ord(7, language)}から{ord(11, language)}のデータ → 値 <strong>80</strong> ← {ord(8, language)}の位置はここです！</>}
                        </p>
                      </div>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Median = 80" : language === "zh-CN" ? "中位数 = 80" : language === "ru" ? "Медиана = 80" : language === "id" ? "Median = 80" : language === "en" ? "Median = 80" : "中央値 = 80"}</strong></p>
                    </div>
                  </div>
                </div>

                {/* CONTOH 3 — Diagram Batang */}
                <div className="border-l-4 border-orange-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-orange-500/20 text-orange-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("DIAGRAM", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 3</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? "Carta palang berikut menunjukkan markah kuiz harian pelajar Gred 9A. Cari median markah kuiz itu!" : language === "zh-CN" ? "下面的条形图显示了九年级（A）班学生的每日测验成绩。求测验成绩的中位数！" : language === "ru" ? "На следующей столбчатой диаграмме показаны баллы за ежедневные тесты учеников 9А класса. Найдите медиану баллов!" : language === "id" ? "Diagram batang berikut menunjukkan nilai ulangan harian siswa kelas 9A. Tentukan median nilai ulangan tersebut!"
                        : language === "en" ? "The following bar chart shows the daily quiz scores of Grade 9A students. Find the median of the quiz scores!"
                        : "以下の棒グラフは9A組の生徒の日々の小テストの点数を示しています。この点数の中央値を求めなさい！"}
                    </p>
                    <div className="bg-slate-900/50 rounded-lg p-3">
                      <p className="font-body text-xs text-white/50 text-center mb-2">
                        {language === "ms-MY" ? "📊 Carta Palang Markah Kuiz Gred 9A" : language === "zh-CN" ? "📊 九年级（A）班测验成绩条形图" : language === "ru" ? "📊 Столбчатая диаграмма баллов за тесты 9А класса" : language === "id" ? "📊 Diagram Batang Nilai Ulangan Kelas 9A" : language === "en" ? "📊 Bar Chart of Grade 9A Quiz Scores" : "📊 9A組の小テストの点数の棒グラフ"}
                      </p>
                      <svg viewBox="0 0 260 140" className="w-full max-h-40">
                        {/* Grid lines & y-axis labels */}
                        {[0,2,4,6].map(v => (
                          <g key={v}>
                            <line x1="35" y1={115 - v*15} x2="250" y2={115 - v*15} stroke="#334155" strokeWidth="0.5"/>
                            <text x="30" y={115 - v*15 + 3} textAnchor="end" fontSize="7" fill="#64748b">{v}</text>
                          </g>
                        ))}
                        {/* Bars */}
                        {[
                          {val:"6", f:2, cx:60,  color:"#ef4444"},
                          {val:"7", f:5, cx:100, color:"#f59e0b"},
                          {val:"8", f:6, cx:140, color:"#22c55e"},
                          {val:"9", f:4, cx:180, color:"#3b82f6"},
                          {val:"10",f:2, cx:220, color:"#a855f7"},
                        ].map(({val,f,cx,color}) => (
                          <g key={val}>
                            <rect x={cx-14} y={115-f*15} width="28" height={f*15} fill={color} fillOpacity="0.8" rx="2"/>
                            <text x={cx} y="128" textAnchor="middle" fontSize="8" fill="#94a3b8">{val}</text>
                          </g>
                        ))}
                        {/* Axes */}
                        <line x1="35" y1="20" x2="35" y2="115" stroke="#475569" strokeWidth="1"/>
                        <line x1="35" y1="115" x2="250" y2="115" stroke="#475569" strokeWidth="1"/>
                        <text x="143" y="138" textAnchor="middle" fontSize="7" fill="#64748b">{language === "ms-MY" ? "Markah" : language === "zh-CN" ? "分数" : language === "ru" ? "Балл" : language === "id" ? "Nilai" : language === "en" ? "Score" : "点数"}</text>
                        <text x="12" y="72" textAnchor="middle" fontSize="7" fill="#64748b" transform="rotate(-90,12,72)">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</text>
                      </svg>
                    </div>
                  </div>
                  <div className="bg-orange-500/5 border border-orange-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-orange-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-3 font-body text-sm text-white/80">
                      <p><strong>{stepLabel(1, language)}</strong> {language === "ms-MY" ? "Baca data daripada carta palang dan bina jadual kekerapan longgokan:" : language === "zh-CN" ? "从条形图中读出数据，并列出累积频数表：" : language === "ru" ? "Считаем данные с диаграммы и составим таблицу накопленных частот:" : language === "id" ? "Baca data dari diagram batang dan buat tabel frekuensi kumulatif:" : language === "en" ? "Read the data from the bar chart and build a cumulative frequency table:" : "棒グラフからデータを読み取り、累積度数表を作る："}</p>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-body">
                          <thead><tr className="bg-slate-700/30"><th className="px-2 py-1 text-left text-white/50">{language === "ms-MY" ? "Markah" : language === "zh-CN" ? "分数" : language === "ru" ? "Балл" : language === "id" ? "Nilai" : language === "en" ? "Score" : "点数"}</th><th className="px-2 py-1 text-center text-white/50">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</th><th className="px-2 py-1 text-center text-white/50">{language === "ms-MY" ? "Kekerapan Longgokan" : language === "zh-CN" ? "累积频数" : language === "ru" ? "Накопленная частота" : language === "id" ? "Frekuensi Kumulatif" : language === "en" ? "Cumulative Frequency" : "累積度数"}</th></tr></thead>
                          <tbody className="divide-y divide-slate-700/20">
                            {[["6","2","2"],["7","5","7"],["8","6","13"],["9","4","17"],["10","2","19"]].map(([x,f,fk], i) => (
                              <tr key={x} className={i===2 ? "bg-purple-900/30" : ""}>
                                <td className={`px-2 py-1 font-semibold ${i===2 ? "text-purple-300" : "text-white/70"}`}>{x}</td>
                                <td className="px-2 py-1 text-center text-orange-300">{f}</td>
                                <td className={`px-2 py-1 text-center font-bold ${i===2 ? "text-purple-300" : "text-white/60"}`}>{fk}</td>
                              </tr>
                            ))}
                            <tr className="border-t border-slate-500/40 font-bold"><td className="px-2 py-1 text-white">{language === "ms-MY" ? "Jumlah" : language === "zh-CN" ? "合计" : language === "ru" ? "Итого" : language === "id" ? "Total" : language === "en" ? "Total" : "合計"}</td><td className="px-2 py-1 text-center text-orange-400">19</td><td></td></tr>
                          </tbody>
                        </table>
                      </div>
                      <p><strong>{stepLabel(2, language)}</strong> <InlineMath math="n = 19" /> {language === "ms-MY" ? "(ganjil) → kedudukan median = " : language === "zh-CN" ? "（奇数）→ 中位数位置 = " : language === "ru" ? "(нечётное) → позиция медианы = " : language === "id" ? "(ganjil) → posisi median = " : language === "en" ? "(odd) → median position = " : "（奇数）→ 中央値の位置 = "}<InlineMath math="\frac{19+1}{2} = 10" /></p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p className="text-xs text-white/50">
                          {language === "ms-MY" ? <>Data {ord(1, language)} hingga {ord(2, language)} → Nilai <strong className="text-white">6</strong></> : language === "zh-CN" ? <>{ord(1, language)}至{ord(2, language)}数据 → 数值 <strong className="text-white">6</strong></> : language === "ru" ? <>Данные {ord(1, language)}–{ord(2, language)} → значение <strong className="text-white">6</strong></> : language === "id" ? <>Data {ord(1, language)} s.d. {ord(2, language)} → Nilai <strong className="text-white">6</strong></>
                            : language === "en" ? <>Data {ord(1, language)} through {ord(2, language)} → Value <strong className="text-white">6</strong></>
                            : <>{ord(1, language)}から{ord(2, language)}のデータ → 値 <strong className="text-white">6</strong></>}
                        </p>
                        <p className="text-xs text-white/50">
                          {language === "ms-MY" ? <>Data {ord(3, language)} hingga {ord(7, language)} → Nilai <strong className="text-white">7</strong></> : language === "zh-CN" ? <>{ord(3, language)}至{ord(7, language)}数据 → 数值 <strong className="text-white">7</strong></> : language === "ru" ? <>Данные {ord(3, language)}–{ord(7, language)} → значение <strong className="text-white">7</strong></> : language === "id" ? <>Data {ord(3, language)} s.d. {ord(7, language)} → Nilai <strong className="text-white">7</strong></>
                            : language === "en" ? <>Data {ord(3, language)} through {ord(7, language)} → Value <strong className="text-white">7</strong></>
                            : <>{ord(3, language)}から{ord(7, language)}のデータ → 値 <strong className="text-white">7</strong></>}
                        </p>
                        <p className="text-xs text-purple-300 font-semibold">
                          {language === "ms-MY" ? <>Data {ord(8, language)} hingga {ord(13, language)} → Nilai <strong>8</strong> ← kedudukan {ord(10, language)} berada di sini!</> : language === "zh-CN" ? <>{ord(8, language)}至{ord(13, language)}数据 → 数值 <strong>8</strong> ← {ord(10, language)}的位置就在这里！</> : language === "ru" ? <>Данные {ord(8, language)}–{ord(13, language)} → значение <strong>8</strong> ← позиция {ord(10, language)} находится здесь!</> : language === "id" ? <>Data {ord(8, language)} s.d. {ord(13, language)} → Nilai <strong>8</strong> ← posisi {ord(10, language)} ada di sini!</>
                            : language === "en" ? <>Data {ord(8, language)} through {ord(13, language)} → Value <strong>8</strong> ← position {ord(10, language)} is here!</>
                            : <>{ord(8, language)}から{ord(13, language)}のデータ → 値 <strong>8</strong> ← {ord(10, language)}の位置はここです！</>}
                        </p>
                      </div>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Median = 8" : language === "zh-CN" ? "中位数 = 8" : language === "ru" ? "Медиана = 8" : language === "id" ? "Median = 8" : language === "en" ? "Median = 8" : "中央値 = 8"}</strong></p>
                    </div>
                  </div>
                </div>

                {/* CONTOH 4 — SULIT */}
                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("SULIT", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 4</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? <>Satu set data terdiri daripada 11 nombor yang sudah tersusun. Median = 45, dan semua data di bawah median ialah 20, 25, 28, 32, <InlineMath math="a" />. Jika min data di bawah median = 27, cari nilai <InlineMath math="a" />!</> : language === "zh-CN" ? <>一组数据由11个已经排好序的数组成。中位数 = 45，且中位数以下的所有数据为 20、25、28、32、<InlineMath math="a" />。如果中位数以下数据的平均数 = 27，求 <InlineMath math="a" /> 的值！</> : language === "ru" ? <>Набор данных состоит из 11 уже упорядоченных чисел. Медиана = 45, а все данные ниже медианы равны 20, 25, 28, 32, <InlineMath math="a" />. Если среднее данных ниже медианы равно 27, найдите значение <InlineMath math="a" />!</> : language === "id"
                        ? <>Data terdiri dari 11 bilangan yang sudah terurut. Diketahui median = 45, dan semua data di bawah median adalah 20, 25, 28, 32, <InlineMath math="a" />. Jika rata-rata data di bawah median = 27, tentukan nilai <InlineMath math="a" />!</>
                        : language === "en"
                        ? <>A dataset consists of 11 already-sorted numbers. The median = 45, and all the data below the median is 20, 25, 28, 32, <InlineMath math="a" />. If the mean of the data below the median = 27, find the value of <InlineMath math="a" />!</>
                        : <>すでに並べ替えられた11個の数からなるデータがあります。中央値 = 45で、中央値より下のデータはすべて20, 25, 28, 32, <InlineMath math="a" /> です。中央値より下のデータの平均が27のとき、<InlineMath math="a" />の値を求めなさい！</>}
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>
                        {language === "ms-MY" ? <><InlineMath math="n=11" /> ialah ganjil, median = nilai pada kedudukan {ord(6, language)} = 45. Data di bawah median: kedudukan 1–5 = 20, 25, 28, 32, <InlineMath math="a" /></> : language === "zh-CN" ? <><InlineMath math="n=11" /> 为奇数，中位数 = {ord(6, language)}数据的值 = 45。中位数以下的数据：第1–5个 = 20、25、28、32、<InlineMath math="a" /></> : language === "ru" ? <><InlineMath math="n=11" /> — нечётное, медиана = значение на позиции {ord(6, language)} = 45. Данные ниже медианы: позиции 1–5 = 20, 25, 28, 32, <InlineMath math="a" /></> : language === "id"
                          ? <><InlineMath math="n=11" /> ganjil, median = data {ord(6, language)} = 45. Data di bawah median: posisi 1–5 = 20, 25, 28, 32, <InlineMath math="a" /></>
                          : language === "en"
                          ? <><InlineMath math="n=11" /> is odd, median = the value at position {ord(6, language)} = 45. Data below the median: positions 1–5 = 20, 25, 28, 32, <InlineMath math="a" /></>
                          : <><InlineMath math="n=11" />は奇数、中央値 = {ord(6, language)}の値 = 45。中央値より下のデータ：位置1–5 = 20, 25, 28, 32, <InlineMath math="a" /></>}
                      </p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-2">
                        <BlockMath math={language === "ms-MY" ? "\\bar{x}_{\\text{bawah}} = \\frac{20+25+28+32+a}{5} = 27" : language === "zh-CN" ? "\\bar{x}_{\\text{下}} = \\frac{20+25+28+32+a}{5} = 27" : language === "ru" ? "\\bar{x}_{\\text{ниж}} = \\frac{20+25+28+32+a}{5} = 27" : language === "id" ? "\\bar{x}_{\\text{bawah}} = \\frac{20+25+28+32+a}{5} = 27" : language === "en" ? "\\bar{x}_{\\text{below}} = \\frac{20+25+28+32+a}{5} = 27" : "\\bar{x}_{\\text{下}} = \\frac{20+25+28+32+a}{5} = 27"} />
                        <BlockMath math="105 + a = 135" />
                        <BlockMath math="a = 30" />
                      </div>
                      <p>
                        {language === "ms-MY" ? "Semak susunan: 20, 25, 28, 30, 32 ✓ (menaik, semua < 45 ✓)" : language === "zh-CN" ? "检查顺序：20、25、28、30、32 ✓（递增，且都小于45 ✓）" : language === "ru" ? "Проверим порядок: 20, 25, 28, 30, 32 ✓ (по возрастанию, все < 45 ✓)" : language === "id" ? "Cek urutan: 20, 25, 28, 30, 32 ✓ (terurut naik, semua < 45 ✓)"
                          : language === "en" ? "Check the order: 20, 25, 28, 30, 32 ✓ (increasing, all < 45 ✓)"
                          : "順序を確認：20, 25, 28, 30, 32 ✓（昇順、すべて45未満 ✓）"}
                      </p>
                      <p><strong className="text-primary">a = 30</strong></p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* SUB-BAB 2: MEDIAN DATA TUNGGAL (JUMLAH GENAP) */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep2" icon={<Target className="w-5 h-5" />} iconColor="text-indigo-400" title={st.konsep2} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-indigo-300">{k2.heading}</p>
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
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh2" icon={<Calculator className="w-5 h-5" />} iconColor="text-indigo-400" title={st.contoh2} />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("MUDAH", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 1</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? "Cari median bagi data: 14, 8, 22, 5, 18, 11, 27, 3" : language === "zh-CN" ? "求数据的中位数：14, 8, 22, 5, 18, 11, 27, 3" : language === "ru" ? "Найдите медиану данных: 14, 8, 22, 5, 18, 11, 27, 3" : language === "id" ? "Tentukan median dari data: 14, 8, 22, 5, 18, 11, 27, 3"
                        : language === "en" ? "Find the median of the data: 14, 8, 22, 5, 18, 11, 27, 3"
                        : "次のデータの中央値を求めなさい：14, 8, 22, 5, 18, 11, 27, 3"}
                    </p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{stepLabel(1, language)}</strong> {language === "ms-MY" ? "Susun" : language === "zh-CN" ? "排序" : language === "ru" ? "Упорядочим" : language === "id" ? "Urutkan" : language === "en" ? "Sort" : "並べ替える"}: 3, 5, 8, <strong className="text-indigo-300">11</strong>, <strong className="text-indigo-300">14</strong>, 18, 22, 27</p>
                      <p><strong>{stepLabel(2, language)}</strong> <InlineMath math="n = 8" /> {language === "ms-MY" ? "(genap) → dua nilai tengah = kedudukan 4 dan 5" : language === "zh-CN" ? "（偶数）→ 中间两个数据 = 第4个和第5个位置" : language === "ru" ? "(чётное) → два средних значения = позиции 4 и 5" : language === "id" ? "(genap) → dua nilai tengah = ke-4 dan ke-5" : language === "en" ? "(even) → the two middle values = positions 4 and 5" : "（偶数）→ 中央の2つの値 = 4番目と5番目"}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="\text{Me} = \frac{11 + 14}{2} = \frac{25}{2} = 12{,}5" />
                      </div>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Median = 12.5" : language === "zh-CN" ? "中位数 = 12.5" : language === "ru" ? "Медиана = 12,5" : language === "id" ? "Median = 12,5" : language === "en" ? "Median = 12.5" : "中央値 = 12.5"}</strong></p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("SEDANG", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 2</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-3">
                      {language === "ms-MY" ? "Markah Matematik 12 orang pelajar ditunjukkan dalam jadual taburan kekerapan data tunggal berikut. Cari median!" : language === "zh-CN" ? "12名学生的数学成绩如下面的单个数据频数分布表所示。求中位数！" : language === "ru" ? "Баллы 12 учеников по математике показаны в следующей таблице распределения частот для отдельных значений. Найдите медиану!" : language === "id" ? "Data nilai matematika 12 siswa disajikan dalam tabel distribusi frekuensi tunggal berikut. Tentukan median data tersebut!"
                        : language === "en" ? "The math scores of 12 students are shown in the following single frequency distribution table. Find the median!"
                        : "12人の生徒の数学の点数が以下の単純度数分布表に示されています。データの中央値を求めなさい！"}
                    </p>
                    <div className="overflow-x-auto">
                      <table className="text-xs font-body border-collapse">
                        <thead>
                          <tr className="bg-indigo-800/40">
                            <td className="border border-indigo-500/40 px-3 py-2 text-indigo-300 font-bold text-center">{language === "ms-MY" ? "Markah" : language === "zh-CN" ? "分数" : language === "ru" ? "Балл" : language === "id" ? "Nilai" : language === "en" ? "Score" : "点数"}</td>
                            {[60,65,70,75,80,85].map(v => (
                              <td key={v} className="border border-indigo-500/40 px-4 py-2 text-white font-bold text-center">{v}</td>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-slate-700/30">
                            <td className="border border-indigo-500/40 px-3 py-2 text-indigo-300 font-bold text-center">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</td>
                            {[1,2,3,3,2,1].map((f,i) => (
                              <td key={i} className="border border-indigo-500/40 px-4 py-2 text-green-300 font-bold text-center">{f}</td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{stepLabel(1, language)}</strong> {language === "ms-MY" ? <>Hitung jumlah data: <InlineMath math="n = 1+2+3+3+2+1 = 12" /> (genap)</> : language === "zh-CN" ? <>计算数据总数：<InlineMath math="n = 1+2+3+3+2+1 = 12" />（偶数）</> : language === "ru" ? <>Вычислим общее число данных: <InlineMath math="n = 1+2+3+3+2+1 = 12" /> (чётное)</> : language === "id" ? <>Hitung total data: <InlineMath math="n = 1+2+3+3+2+1 = 12" /> (genap)</> : language === "en" ? <>Calculate the total data: <InlineMath math="n = 1+2+3+3+2+1 = 12" /> (even)</> : <>データの合計を計算：<InlineMath math="n = 1+2+3+3+2+1 = 12" />（偶数）</>}</p>
                      <p><strong>{stepLabel(2, language)}</strong> {language === "ms-MY" ? "Tuliskan data yang telah disusun berdasarkan jadual:" : language === "zh-CN" ? "根据表格写出排好序的数据：" : language === "ru" ? "Запишем упорядоченные данные по таблице:" : language === "id" ? "Susun data terurut dari tabel:" : language === "en" ? "Arrange the sorted data from the table:" : "表から並べ替えたデータを作る："}<br />
                        60, 65, 65, 70, 70, <strong className="text-indigo-300">70</strong>, <strong className="text-indigo-300">75</strong>, 75, 75, 80, 80, 85
                      </p>
                      <p><strong>{stepLabel(3, language)}</strong> <InlineMath math="n=12" /> {language === "ms-MY" ? <>(genap) → dua nilai tengah = data {ord(6, language)} dan {ord(7, language)}</> : language === "zh-CN" ? <>（偶数）→ 中间两个数据 = {ord(6, language)}和{ord(7, language)}数据</> : language === "ru" ? <>(чётное) → два средних значения = данные {ord(6, language)} и {ord(7, language)}</> : language === "id" ? <>(genap) → dua nilai tengah = data {ord(6, language)} dan {ord(7, language)}</> : language === "en" ? <>(even) → the two middle values = data {ord(6, language)} and {ord(7, language)}</> : <>（偶数）→ 中央の2つの値 = {ord(6, language)}と{ord(7, language)}のデータ</>}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="\text{Me} = \frac{x_{(6)} + x_{(7)}}{2} = \frac{70 + 75}{2} = \frac{145}{2} = 72{,}5" />
                      </div>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Median = 72.5" : language === "zh-CN" ? "中位数 = 72.5" : language === "ru" ? "Медиана = 72,5" : language === "id" ? "Median = 72,5" : language === "en" ? "Median = 72.5" : "中央値 = 72.5"}</strong></p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("DIAGRAM BATANG", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 3</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-3">
                      {language === "ms-MY" ? "Carta palang berikut menunjukkan bilangan buku yang dibaca oleh pelajar Gred 9A dalam tempoh sebulan. Cari median!" : language === "zh-CN" ? "下面的条形图显示了九年级（A）班学生一个月内阅读的书籍数量。求中位数！" : language === "ru" ? "На следующей столбчатой диаграмме показано число книг, прочитанных учениками 9А класса за месяц. Найдите медиану!" : language === "id" ? "Diagram batang berikut menunjukkan banyak buku yang dibaca siswa kelas 9A selama satu bulan. Tentukan median data tersebut!"
                        : language === "en" ? "The following bar chart shows the number of books read by Grade 9A students over one month. Find the median!"
                        : "以下の棒グラフは9A組の生徒が1か月間に読んだ本の冊数を示しています。データの中央値を求めなさい！"}
                    </p>
                    {/* Diagram Batang dengan sumbu tegak & datar */}
                    <div className="bg-slate-900/60 rounded-xl p-4">
                      <p className="font-body text-xs text-white/50 mb-2 text-center font-semibold">
                        {language === "ms-MY" ? "Bilangan Buku yang Dibaca oleh Pelajar Gred 9A" : language === "zh-CN" ? "九年级（A）班学生阅读书籍的数量" : language === "ru" ? "Число книг, прочитанных учениками 9А класса" : language === "id" ? "Banyak Buku yang Dibaca Siswa Kelas 9A" : language === "en" ? "Number of Books Read by Grade 9A Students" : "9A組の生徒が読んだ本の冊数"}
                      </p>
                      <svg viewBox="0 0 300 200" className="w-full max-w-xs mx-auto" aria-label={language === "ms-MY" ? "Carta palang buku yang dibaca" : language === "zh-CN" ? "阅读书籍数量条形图" : language === "ru" ? "Столбчатая диаграмма числа прочитанных книг" : language === "id" ? "Diagram batang banyak buku" : language === "en" ? "Bar chart of books read" : "読んだ本の冊数の棒グラフ"}>
                        {/* Grid lines + Y-axis ticks */}
                        {[0,1,2,3,4,5,6].map(v => {
                          const y = 155 - v * (135/6);
                          return (
                            <g key={v}>
                              <line x1="38" y1={y} x2="288" y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
                              <text x="33" y={y + 4} textAnchor="end" fontSize="9" fill="rgba(255,255,255,0.55)">{v}</text>
                            </g>
                          );
                        })}
                        {/* Sumbu tegak (Y) */}
                        <line x1="38" y1="15" x2="38" y2="155" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5"/>
                        {/* Sumbu datar (X) */}
                        <line x1="38" y1="155" x2="288" y2="155" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5"/>
                        {/* Batang */}
                        {[{val:1,f:3},{val:2,f:5},{val:3,f:4},{val:4,f:6},{val:5,f:2}].map(({val,f},i) => {
                          const slotW = 50;
                          const barW = 34;
                          const x = 38 + i * slotW + (slotW - barW) / 2;
                          const barH = f * (135/6);
                          const y = 155 - barH;
                          return (
                            <g key={val}>
                              <rect x={x} y={y} width={barW} height={barH} fill="rgba(99,102,241,0.7)" stroke="rgba(129,140,248,0.8)" strokeWidth="1" rx="2"/>
                              <text x={x + barW/2} y={y - 4} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#a5b4fc">{f}</text>
                              <text x={x + barW/2} y="169" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.65)">{val}</text>
                            </g>
                          );
                        })}
                        {/* Label sumbu datar */}
                        <text x="163" y="188" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.4)">{language === "ms-MY" ? "Bilangan Buku" : language === "zh-CN" ? "书籍数量" : language === "ru" ? "Число книг" : language === "id" ? "Banyak Buku" : language === "en" ? "Number of Books" : "本の冊数"}</text>
                        {/* Label sumbu tegak */}
                        <text x="10" y="85" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.4)" transform="rotate(-90,10,85)">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</text>
                      </svg>
                    </div>
                  </div>
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-blue-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{stepLabel(1, language)}</strong> {language === "ms-MY" ? "Baca data daripada carta palang:" : language === "zh-CN" ? "从条形图中读出数据：" : language === "ru" ? "Считаем данные с диаграммы:" : language === "id" ? "Baca data dari diagram batang:" : language === "en" ? "Read the data from the bar chart:" : "棒グラフからデータを読み取る："}</p>
                      <div className="overflow-x-auto">
                        <table className="text-xs font-body border-collapse w-full max-w-sm">
                          <thead>
                            <tr className="bg-indigo-800/40">
                              <td className="border border-indigo-500/40 px-3 py-2 text-indigo-300 font-bold text-center">{language === "ms-MY" ? "Buku" : language === "zh-CN" ? "书籍数量" : language === "ru" ? "Книг" : language === "id" ? "Banyak Buku" : language === "en" ? "Books" : "本の冊数"}</td>
                              {[1,2,3,4,5].map(v => <td key={v} className="border border-indigo-500/40 px-3 py-2 text-white font-bold text-center">{v}</td>)}
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="bg-slate-700/30">
                              <td className="border border-indigo-500/40 px-3 py-2 text-indigo-300 font-bold text-center">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</td>
                              {[3,5,4,6,2].map((f,i) => <td key={i} className="border border-indigo-500/40 px-3 py-2 text-green-300 font-bold text-center">{f}</td>)}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p><strong>{stepLabel(2, language)}</strong> {language === "ms-MY" ? <>Jumlah data: <InlineMath math="n = 3+5+4+6+2 = 20" /> (genap)</> : language === "zh-CN" ? <>数据总数：<InlineMath math="n = 3+5+4+6+2 = 20" />（偶数）</> : language === "ru" ? <>Общее число данных: <InlineMath math="n = 3+5+4+6+2 = 20" /> (чётное)</> : language === "id" ? <>Total data: <InlineMath math="n = 3+5+4+6+2 = 20" /> (genap)</> : language === "en" ? <>Total data: <InlineMath math="n = 3+5+4+6+2 = 20" /> (even)</> : <>データの合計：<InlineMath math="n = 3+5+4+6+2 = 20" />（偶数）</>}</p>
                      <p><strong>{stepLabel(3, language)}</strong> {language === "ms-MY" ? <>Cari kedudukan dua nilai tengah = {ord(10, language)} dan {ord(11, language)}.</> : language === "zh-CN" ? <>求中间两个数据的位置 = {ord(10, language)}和{ord(11, language)}。</> : language === "ru" ? <>Найдём позиции двух средних значений = {ord(10, language)} и {ord(11, language)}.</> : language === "id" ? <>Cari posisi dua nilai tengah = {ord(10, language)} dan {ord(11, language)}.</> : language === "en" ? <>Find the positions of the two middle values = {ord(10, language)} and {ord(11, language)}.</> : <>中央の2つの値の位置を求める = {ord(10, language)}と{ord(11, language)}。</>}</p>
                      <div className="bg-slate-900/50 rounded p-3 text-xs space-y-1">
                        <p>• {language === "ms-MY" ? "1 buku: kedudukan 1 – 3 (kekerapan longgokan = 3)" : language === "zh-CN" ? "1本书：第1 – 3个位置（累积频数 = 3）" : language === "ru" ? "1 книга: позиции 1 – 3 (накопленная частота = 3)" : language === "id" ? "Buku 1: posisi 1 – 3 (fk = 3)" : language === "en" ? "1 book: positions 1 – 3 (cf = 3)" : "本1冊：位置1～3（累積度数 = 3）"}</p>
                        <p>• {language === "ms-MY" ? "2 buku: kedudukan 4 – 8 (kekerapan longgokan = 8)" : language === "zh-CN" ? "2本书：第4 – 8个位置（累积频数 = 8）" : language === "ru" ? "2 книги: позиции 4 – 8 (накопленная частота = 8)" : language === "id" ? "Buku 2: posisi 4 – 8 (fk = 8)" : language === "en" ? "2 books: positions 4 – 8 (cf = 8)" : "本2冊：位置4～8（累積度数 = 8）"}</p>
                        <p>• {language === "ms-MY" ? <>3 buku: kedudukan 9 – 12 (kekerapan longgokan = 12) <span className="text-indigo-300">← {ord(10, language)} dan {ord(11, language)} berada di sini ✓</span></> : language === "zh-CN" ? <>3本书：第9 – 12个位置（累积频数 = 12）<span className="text-indigo-300">← {ord(10, language)}和{ord(11, language)}就在这里 ✓</span></> : language === "ru" ? <>3 книги: позиции 9 – 12 (накопленная частота = 12) <span className="text-indigo-300">← {ord(10, language)} и {ord(11, language)} находятся здесь ✓</span></> : language === "id" ? <>Buku 3: posisi 9 – 12 (fk = 12) <span className="text-indigo-300">← {ord(10, language)} dan {ord(11, language)} ada di sini ✓</span></> : language === "en" ? <>3 books: positions 9 – 12 (cf = 12) <span className="text-indigo-300">← {ord(10, language)} and {ord(11, language)} are here ✓</span></> : <>本3冊：位置9～12（累積度数 = 12） <span className="text-indigo-300">← {ord(10, language)}と{ord(11, language)}はここです ✓</span></>}</p>
                      </div>
                      <div className="bg-slate-900/50 rounded p-3">
                        <BlockMath math="\text{Me} = \frac{x_{(10)} + x_{(11)}}{2} = \frac{3 + 3}{2} = 3" />
                      </div>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Median = 3 buah buku" : language === "zh-CN" ? "中位数 = 3本书" : language === "ru" ? "Медиана = 3 книги" : language === "id" ? "Median = 3 buku" : language === "en" ? "Median = 3 books" : "中央値 = 3冊"}</strong></p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("SULIT", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 4</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? "Terdapat 12 nilai data yang telah disusun. Nilai terkecil ialah 40, nilai terbesar ialah 95. Median = 68. Jika setiap nilai di atas median ditambah 5, cari median baharu!" : language === "zh-CN" ? "有12个已排好序的数据。最小值为40，最大值为95。中位数 = 68。如果把中位数以上的每个数据都增加5，求新的中位数！" : language === "ru" ? "Есть 12 упорядоченных значений. Наименьшее равно 40, наибольшее — 95. Медиана = 68. Если каждое значение выше медианы увеличить на 5, найдите новую медиану!" : language === "id" ? "Terdapat 12 data terurut. Nilai terkecil 40, terbesar 95. Median = 68. Jika semua nilai di atas median dinaikkan 5, tentukan median yang baru!"
                        : language === "en" ? "There are 12 sorted data values. The smallest value is 40, the largest is 95. Median = 68. If every value above the median is increased by 5, find the new median!"
                        : "並べ替えられた12個のデータがあります。最小値は40、最大値は95です。中央値 = 68。中央値より上のすべての値を5増やすと、新しい中央値はどうなりますか？"}
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{language === "ms-MY" ? <><InlineMath math="n=12" /> (genap) → median = purata bagi data {ord(6, language)} dan {ord(7, language)}.</> : language === "zh-CN" ? <><InlineMath math="n=12" />（偶数）→ 中位数 = {ord(6, language)}和{ord(7, language)}数据的平均数。</> : language === "ru" ? <><InlineMath math="n=12" /> (чётное) → медиана = среднее данных {ord(6, language)} и {ord(7, language)}.</> : language === "id" ? <><InlineMath math="n=12" /> (genap) → median = rata-rata data {ord(6, language)} dan {ord(7, language)}.</> : language === "en" ? <><InlineMath math="n=12" /> (even) → median = the average of data {ord(6, language)} and {ord(7, language)}.</> : <><InlineMath math="n=12" />（偶数）→ 中央値 = {ord(6, language)}と{ord(7, language)}のデータの平均。</>}</p>
                      <p>{language === "ms-MY" ? <>Median asal = 68 bermaksud: <InlineMath math="\frac{x_6 + x_7}{2} = 68 \implies x_6 + x_7 = 136" /></> : language === "zh-CN" ? <>原来的中位数 = 68，意味着：<InlineMath math="\frac{x_6 + x_7}{2} = 68 \implies x_6 + x_7 = 136" /></> : language === "ru" ? <>Исходная медиана = 68 означает: <InlineMath math="\frac{x_6 + x_7}{2} = 68 \implies x_6 + x_7 = 136" /></> : language === "id" ? <>Median awal = 68 berarti: <InlineMath math="\frac{x_6 + x_7}{2} = 68 \implies x_6 + x_7 = 136" /></> : language === "en" ? <>The original median = 68 means: <InlineMath math="\frac{x_6 + x_7}{2} = 68 \implies x_6 + x_7 = 136" /></> : <>元の中央値 = 68とは：<InlineMath math="\frac{x_6 + x_7}{2} = 68 \implies x_6 + x_7 = 136" /></>}</p>
                      <p>{language === "ms-MY" ? <>Nilai di atas median = data {ord(7, language)} hingga {ord(12, language)}. Data {ord(7, language)} dimasukkan sebagai "di atas median" (nilai {ord(7, language)} ≥ nilai {ord(6, language)}).</> : language === "zh-CN" ? <>中位数以上的数据 = {ord(7, language)}至{ord(12, language)}数据。{ord(7, language)}数据被算作“高于中位数”（{ord(7, language)}的值 ≥ {ord(6, language)}的值）。</> : language === "ru" ? <>Значения выше медианы = данные {ord(7, language)}–{ord(12, language)}. Данные {ord(7, language)} считаются «выше медианы» (значение {ord(7, language)} ≥ значение {ord(6, language)}).</> : language === "id" ? <>Nilai di atas median = data {ord(7, language)} s.d. {ord(12, language)}. Data {ord(7, language)} termasuk "di atas median" (nilai {ord(7, language)} ≥ nilai {ord(6, language)}).</> : language === "en" ? <>Values above the median = data {ord(7, language)} through {ord(12, language)}. Data {ord(7, language)} is included as "above the median" (value {ord(7, language)} ≥ value {ord(6, language)}).</> : <>中央値より上の値 = {ord(7, language)}から{ord(12, language)}のデータ。{ord(7, language)}のデータは「中央値より上」に含まれます（{ord(7, language)}の値 ≥ {ord(6, language)}の値）。</>}</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-2">
                        <p>{language === "ms-MY" ? <>Selepas data {ord(7, language)} hingga {ord(12, language)} ditambah 5:</> : language === "zh-CN" ? <>把{ord(7, language)}至{ord(12, language)}数据都增加5之后：</> : language === "ru" ? <>После увеличения данных {ord(7, language)}–{ord(12, language)} на 5:</> : language === "id" ? <>Setelah data {ord(7, language)} s.d. {ord(12, language)} dinaikkan 5:</> : language === "en" ? <>After data {ord(7, language)} through {ord(12, language)} are increased by 5:</> : <>{ord(7, language)}から{ord(12, language)}のデータを5増やした後：</>}</p>
                        <p>• <InlineMath math="x_6" /> {language === "ms-MY" ? "kekal sama (tidak berubah)" : language === "zh-CN" ? "保持不变" : language === "ru" ? "остаётся прежним (не меняется)" : language === "id" ? "tetap (tidak berubah)" : language === "en" ? "stays the same (unchanged)" : "は変わらない（そのまま）"}</p>
                        <p>• <InlineMath math="x_7" /> {language === "ms-MY" ? "menjadi" : language === "zh-CN" ? "变为" : language === "ru" ? "становится" : language === "id" ? "menjadi" : language === "en" ? "becomes" : "は次のようになる："} <InlineMath math="x_7 + 5" /></p>
                        <BlockMath math={language === "ms-MY" ? "\\text{Me}_{\\text{baharu}} = \\frac{x_6 + (x_7+5)}{2} = \\frac{x_6+x_7}{2} + \\frac{5}{2} = 68 + 2.5 = 70.5" : language === "zh-CN" ? "\\text{Me}_{\\text{新}} = \\frac{x_6 + (x_7+5)}{2} = \\frac{x_6+x_7}{2} + \\frac{5}{2} = 68 + 2.5 = 70.5" : language === "ru" ? "\\text{Me}_{\\text{нов}} = \\frac{x_6 + (x_7+5)}{2} = \\frac{x_6+x_7}{2} + \\frac{5}{2} = 68 + 2{,}5 = 70{,}5" : language === "id" ? "\\text{Me}_{\\text{baru}} = \\frac{x_6 + (x_7+5)}{2} = \\frac{x_6+x_7}{2} + \\frac{5}{2} = 68 + 2{,}5 = 70{,}5" : language === "en" ? "\\text{Me}_{\\text{new}} = \\frac{x_6 + (x_7+5)}{2} = \\frac{x_6+x_7}{2} + \\frac{5}{2} = 68 + 2.5 = 70.5" : "\\text{Me}_{\\text{新}} = \\frac{x_6 + (x_7+5)}{2} = \\frac{x_6+x_7}{2} + \\frac{5}{2} = 68 + 2.5 = 70.5"} />
                      </div>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Median baharu = 70.5" : language === "zh-CN" ? "新的中位数 = 70.5" : language === "ru" ? "Новая медиана = 70,5" : language === "id" ? "Median baru = 70,5" : language === "en" ? "New median = 70.5" : "新しい中央値 = 70.5"}</strong></p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* SUB-BAB 4: MODUS DATA TUNGGAL */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep4" icon={<Target className="w-5 h-5" />} iconColor="text-orange-400" title={st.konsep4} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 space-y-3">
                  <p className="font-body text-sm font-semibold text-orange-300">{k4.heading}</p>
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

                {/* Animasi Interaktif Modus */}
                <div className="space-y-2">
                  <p className="font-body text-xs font-bold text-orange-300 uppercase tracking-wide">{k4.tryLabel}</p>
                  <p className="font-body text-xs text-white/45 leading-relaxed">
                    {k4.tryDesc}
                  </p>
                  <ModusAnimator />
                </div>
              </div>
            )}
          </div>

          {/* Contoh Soal Sub-Bab 4 */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh4" icon={<Calculator className="w-5 h-5" />} iconColor="text-orange-400" title={st.contoh4} />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                <div className="border-l-4 border-green-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("MUDAH", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 1</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? "Cari mod bagi markah kuiz berikut: 7, 8, 6, 9, 8, 7, 8, 6, 10, 8" : language === "zh-CN" ? "求下列测验成绩的众数：7, 8, 6, 9, 8, 7, 8, 6, 10, 8" : language === "ru" ? "Найдите моду следующих баллов за тест: 7, 8, 6, 9, 8, 7, 8, 6, 10, 8" : language === "id" ? "Tentukan modus dari data nilai ulangan berikut: 7, 8, 6, 9, 8, 7, 8, 6, 10, 8"
                        : language === "en" ? "Find the mode of the following quiz scores: 7, 8, 6, 9, 8, 7, 8, 6, 10, 8"
                        : "次の小テストの点数の最頻値を求めなさい：7, 8, 6, 9, 8, 7, 8, 6, 10, 8"}
                    </p>
                  </div>
                  <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-green-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{language === "ms-MY" ? "Kira kekerapan bagi setiap nilai:" : language === "zh-CN" ? "统计每个数值的频数：" : language === "ru" ? "Подсчитаем частоту каждого значения:" : language === "id" ? "Hitung frekuensi tiap nilai:" : language === "en" ? "Count the frequency of each value:" : "各値の頻度を数える："}</p>
                      <div className="bg-slate-900/50 rounded p-3">
                        <div className="flex flex-wrap gap-3 text-xs">
                          {[["6","2×"],["7","2×"],["8","4×"],["9","1×"],["10","1×"]].map(([v,f]) => (
                            <div key={v} className={`rounded-lg px-3 py-2 text-center border ${v==="8" ? "bg-orange-700/40 border-orange-400 ring-1 ring-orange-400" : "bg-slate-700/40 border-slate-600/40"}`}>
                              <p className={`font-bold text-sm ${v==="8" ? "text-orange-200" : "text-white/70"}`}>{v}</p>
                              <p className={v==="8" ? "text-orange-400" : "text-white/40"}>{f}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p>{language === "ms-MY" ? <>Nilai 8 paling kerap muncul (4 kali). <strong className="text-primary">Mod = 8</strong></> : language === "zh-CN" ? <>数值8出现次数最多（4次）。<strong className="text-primary">众数 = 8</strong></> : language === "ru" ? <>Значение 8 встречается чаще всего (4 раза). <strong className="text-primary">Мода = 8</strong></> : language === "id" ? <>Nilai 8 muncul paling banyak (4 kali). <strong className="text-primary">Modus = 8</strong></> : language === "en" ? <>Value 8 appears most often (4 times). <strong className="text-primary">Mode = 8</strong></> : <>値8が最も多く出現（4回）。<strong className="text-primary">最頻値 = 8</strong></>}</p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-yellow-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("SEDANG", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 2</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-3">
                      {language === "ms-MY" ? "Saiz kasut 20 orang pelajar Gred 9B ditunjukkan dalam jadual taburan kekerapan data tunggal berikut. Cari mod!" : language === "zh-CN" ? "20名九年级（B）班学生的鞋码如下面的单个数据频数分布表所示。求众数！" : language === "ru" ? "Размеры обуви 20 учеников 9Б класса показаны в следующей таблице распределения частот для отдельных значений. Найдите моду!" : language === "id" ? "Data ukuran sepatu 20 siswa kelas 9B disajikan dalam tabel distribusi frekuensi tunggal berikut. Tentukan modus data tersebut!"
                        : language === "en" ? "The shoe sizes of 20 Grade 9B students are shown in the following single frequency distribution table. Find the mode!"
                        : "9B組の生徒20人の靴のサイズが以下の単純度数分布表に示されています。データの最頻値を求めなさい！"}
                    </p>
                    <div className="overflow-x-auto">
                      <table className="text-xs font-body border-collapse">
                        <thead>
                          <tr className="bg-orange-800/40">
                            <td className="border border-orange-500/40 px-3 py-2 text-orange-300 font-bold text-center">{language === "ms-MY" ? "Saiz Kasut" : language === "zh-CN" ? "鞋码" : language === "ru" ? "Размер обуви" : language === "id" ? "Ukuran Sepatu" : language === "en" ? "Shoe Size" : "靴のサイズ"}</td>
                            {[37,38,39,40,41].map(v => (
                              <td key={v} className="border border-orange-500/40 px-4 py-2 text-white font-bold text-center">{v}</td>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-slate-700/30">
                            <td className="border border-orange-500/40 px-3 py-2 text-orange-300 font-bold text-center">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</td>
                            {[2,5,7,4,2].map((f,i) => (
                              <td key={i} className="border border-orange-500/40 px-4 py-2 text-green-300 font-bold text-center">{f}</td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{language === "ms-MY" ? "Baca kekerapan daripada jadual:" : language === "zh-CN" ? "从表中读出频数：" : language === "ru" ? "Считаем частоты по таблице:" : language === "id" ? "Baca frekuensi dari tabel:" : language === "en" ? "Read the frequencies from the table:" : "表から度数を読み取る："}</p>
                      <div className="flex flex-wrap gap-3 text-xs">
                        {[[37,2],[38,5],[39,7],[40,4],[41,2]].map(([v,f]) => (
                          <div key={v} className={`rounded-lg px-3 py-2 text-center border ${f===7 ? "bg-orange-700/40 border-orange-400 ring-1 ring-orange-400" : "bg-slate-700/40 border-slate-600/40"}`}>
                            <p className={`font-bold text-sm ${f===7 ? "text-orange-200" : "text-white/70"}`}>{language === "ms-MY" ? "Saiz" : language === "zh-CN" ? "尺码" : language === "ru" ? "Размер" : language === "id" ? "No." : language === "en" ? "Size" : "サイズ"} {v}</p>
                            <p className={f===7 ? "text-orange-400" : "text-white/40"}>{f}×</p>
                          </div>
                        ))}
                      </div>
                      <p>{language === "ms-MY" ? "Saiz 39 mempunyai kekerapan tertinggi (7 orang pelajar)." : language === "zh-CN" ? "39码的频数最高（7名学生）。" : language === "ru" ? "У размера 39 самая высокая частота (7 учеников)." : language === "id" ? "Ukuran 39 memiliki frekuensi tertinggi (7 siswa)." : language === "en" ? "Size 39 has the highest frequency (7 students)." : "サイズ39が最も高い頻度です（7人）。"}</p>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Mod = 39" : language === "zh-CN" ? "众数 = 39" : language === "ru" ? "Мода = 39" : language === "id" ? "Modus = 39" : language === "en" ? "Mode = 39" : "最頻値 = 39"}</strong></p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-blue-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("DIAGRAM BATANG", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 3</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white mb-3">
                      {language === "ms-MY" ? "Carta palang berikut menunjukkan markah kuiz Sains pelajar Gred 9C. Cari mod!" : language === "zh-CN" ? "下面的条形图显示了九年级（C）班学生的科学测验成绩。求众数！" : language === "ru" ? "На следующей столбчатой диаграмме показаны баллы учеников 9В класса за тест по естествознанию. Найдите моду!" : language === "id" ? "Diagram batang berikut menunjukkan nilai ulangan IPA siswa kelas 9C. Tentukan modus data tersebut!"
                        : language === "en" ? "The following bar chart shows the Science quiz scores of Grade 9C students. Find the mode!"
                        : "以下の棒グラフは9C組の生徒の理科の小テストの点数を示しています。データの最頻値を求めなさい！"}
                    </p>
                    {/* Diagram Batang dengan sumbu tegak & datar */}
                    <div className="bg-slate-900/60 rounded-xl p-4">
                      <p className="font-body text-xs text-white/50 mb-2 text-center font-semibold">
                        {language === "ms-MY" ? "Markah Kuiz Sains Gred 9C" : language === "zh-CN" ? "九年级（C）班科学测验成绩" : language === "ru" ? "Баллы за тест по естествознанию, 9В класс" : language === "id" ? "Nilai Ulangan IPA Kelas 9C" : language === "en" ? "Grade 9C Science Quiz Scores" : "9C組の理科の小テストの点数"}
                      </p>
                      <svg viewBox="0 0 320 210" className="w-full max-w-xs mx-auto" aria-label={language === "ms-MY" ? "Carta palang markah Sains" : language === "zh-CN" ? "科学成绩条形图" : language === "ru" ? "Столбчатая диаграмма баллов по естествознанию" : language === "id" ? "Diagram batang nilai IPA" : language === "en" ? "Bar chart of science scores" : "理科の点数の棒グラフ"}>
                        {/* Grid lines + Y-axis ticks: 0,2,4,6,8 */}
                        {[0,2,4,6,8].map(v => {
                          const y = 160 - v * (140/8);
                          return (
                            <g key={v}>
                              <line x1="38" y1={y} x2="308" y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth="1"/>
                              <text x="33" y={y + 4} textAnchor="end" fontSize="9" fill="rgba(255,255,255,0.55)">{v}</text>
                            </g>
                          );
                        })}
                        {/* Sumbu tegak (Y) */}
                        <line x1="38" y1="15" x2="38" y2="160" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5"/>
                        {/* Sumbu datar (X) */}
                        <line x1="38" y1="160" x2="308" y2="160" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5"/>
                        {/* Batang */}
                        {[{val:6,f:3},{val:7,f:8},{val:8,f:8},{val:9,f:5},{val:10,f:1}].map(({val,f},i) => {
                          const slotW = 54;
                          const barW = 36;
                          const x = 38 + i * slotW + (slotW - barW) / 2;
                          const barH = f * (140/8);
                          const y = 160 - barH;
                          const isModus = f === 8;
                          return (
                            <g key={val}>
                              <rect x={x} y={y} width={barW} height={barH}
                                fill={isModus ? "rgba(249,115,22,0.75)" : "rgba(100,116,139,0.6)"}
                                stroke={isModus ? "rgba(251,146,60,0.9)" : "rgba(148,163,184,0.5)"}
                                strokeWidth="1" rx="2"/>
                              <text x={x + barW/2} y={y - 4} textAnchor="middle" fontSize="9" fontWeight="bold"
                                fill={isModus ? "#fdba74" : "#94a3b8"}>{f}</text>
                              <text x={x + barW/2} y="174" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.65)">{val}</text>
                            </g>
                          );
                        })}
                        {/* Label sumbu datar */}
                        <text x="173" y="193" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.4)">{language === "ms-MY" ? "Markah" : language === "zh-CN" ? "分数" : language === "ru" ? "Балл" : language === "id" ? "Nilai" : language === "en" ? "Score" : "点数"}</text>
                        {/* Label sumbu tegak */}
                        <text x="10" y="88" textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.4)" transform="rotate(-90,10,88)">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</text>
                      </svg>
                    </div>
                  </div>
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-blue-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p><strong>{stepLabel(1, language)}</strong> {language === "ms-MY" ? "Baca data daripada carta palang:" : language === "zh-CN" ? "从条形图中读出数据：" : language === "ru" ? "Считаем данные с диаграммы:" : language === "id" ? "Baca data dari diagram batang:" : language === "en" ? "Read the data from the bar chart:" : "棒グラフからデータを読み取る："}</p>
                      <div className="overflow-x-auto">
                        <table className="text-xs font-body border-collapse w-full max-w-sm">
                          <thead>
                            <tr className="bg-orange-800/40">
                              <td className="border border-orange-500/40 px-3 py-2 text-orange-300 font-bold text-center">{language === "ms-MY" ? "Markah" : language === "zh-CN" ? "分数" : language === "ru" ? "Балл" : language === "id" ? "Nilai" : language === "en" ? "Score" : "点数"}</td>
                              {[6,7,8,9,10].map(v => <td key={v} className="border border-orange-500/40 px-3 py-2 text-white font-bold text-center">{v}</td>)}
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="bg-slate-700/30">
                              <td className="border border-orange-500/40 px-3 py-2 text-orange-300 font-bold text-center">{language === "ms-MY" ? "Kekerapan" : language === "zh-CN" ? "频数" : language === "ru" ? "Частота" : language === "id" ? "Frekuensi" : language === "en" ? "Frequency" : "度数"}</td>
                              {[3,8,8,5,1].map((f,i) => <td key={i} className="border border-orange-500/40 px-3 py-2 text-green-300 font-bold text-center">{f}</td>)}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <p><strong>{stepLabel(2, language)}</strong> {language === "ms-MY" ? "Cari kekerapan tertinggi." : language === "zh-CN" ? "找出最高的频数。" : language === "ru" ? "Найдём наибольшую частоту." : language === "id" ? "Cari frekuensi terbesar." : language === "en" ? "Find the highest frequency." : "最大の度数を見つける。"}</p>
                      <div className="bg-slate-900/50 rounded p-3 text-xs space-y-1">
                        <p>• {language === "ms-MY" ? "Markah 6 → 3 orang pelajar" : language === "zh-CN" ? "6分 → 3名学生" : language === "ru" ? "Балл 6 → 3 ученика" : language === "id" ? "Nilai 6 → 3 siswa" : language === "en" ? "Score 6 → 3 students" : "点数6 → 3人"}</p>
                        <p>• {language === "ms-MY" ? <>Markah 7 → <strong className="text-orange-300">8 orang pelajar</strong> ← sama tertinggi dengan markah 8</> : language === "zh-CN" ? <>7分 → <strong className="text-orange-300">8名学生</strong> ← 与8分并列最高</> : language === "ru" ? <>Балл 7 → <strong className="text-orange-300">8 учеников</strong> ← наибольшая частота, как и у балла 8</> : language === "id" ? <>Nilai 7 → <strong className="text-orange-300">8 siswa</strong> ← tertinggi bersama nilai 8</> : language === "en" ? <>Score 7 → <strong className="text-orange-300">8 students</strong> ← tied highest with score 8</> : <>点数7 → <strong className="text-orange-300">8人</strong> ← 点数8と並んで最多</>}</p>
                        <p>• {language === "ms-MY" ? <>Markah 8 → <strong className="text-orange-300">8 orang pelajar</strong> ← sama tertinggi dengan markah 7</> : language === "zh-CN" ? <>8分 → <strong className="text-orange-300">8名学生</strong> ← 与7分并列最高</> : language === "ru" ? <>Балл 8 → <strong className="text-orange-300">8 учеников</strong> ← наибольшая частота, как и у балла 7</> : language === "id" ? <>Nilai 8 → <strong className="text-orange-300">8 siswa</strong> ← tertinggi bersama nilai 7</> : language === "en" ? <>Score 8 → <strong className="text-orange-300">8 students</strong> ← tied highest with score 7</> : <>点数8 → <strong className="text-orange-300">8人</strong> ← 点数7と並んで最多</>}</p>
                        <p>• {language === "ms-MY" ? "Markah 9 → 5 orang pelajar" : language === "zh-CN" ? "9分 → 5名学生" : language === "ru" ? "Балл 9 → 5 учеников" : language === "id" ? "Nilai 9 → 5 siswa" : language === "en" ? "Score 9 → 5 students" : "点数9 → 5人"}</p>
                        <p>• {language === "ms-MY" ? "Markah 10 → 1 orang pelajar" : language === "zh-CN" ? "10分 → 1名学生" : language === "ru" ? "Балл 10 → 1 ученик" : language === "id" ? "Nilai 10 → 1 siswa" : language === "en" ? "Score 10 → 1 student" : "点数10 → 1人"}</p>
                      </div>
                      <p>{language === "ms-MY" ? "Markah 7 dan 8 sama-sama mempunyai kekerapan tertinggi (8 orang pelajar)." : language === "zh-CN" ? "7分和8分的频数并列最高（8名学生）。" : language === "ru" ? "Баллы 7 и 8 имеют одинаково наибольшую частоту (8 учеников)." : language === "id" ? "Nilai 7 dan 8 sama-sama memiliki frekuensi tertinggi (8 siswa)." : language === "en" ? "Scores 7 and 8 are tied for the highest frequency (8 students)." : "点数7と8は両方とも最も高い頻度です（8人）。"}</p>
                      <p><strong className="text-primary">{language === "ms-MY" ? "Mod = 7 dan 8 (data bimodal)" : language === "zh-CN" ? "众数 = 7和8（双峰数据）" : language === "ru" ? "Мода = 7 и 8 (бимодальные данные)" : language === "id" ? "Modus = 7 dan 8 (data bimodal)" : language === "en" ? "Mode = 7 and 8 (bimodal data)" : "最頻値 = 7と8（双峰性データ）"}</strong></p>
                    </div>
                  </div>
                </div>

                <div className="border-l-4 border-red-500 pl-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{levelLabel("SULIT", language)}</span>
                    <span className="font-body font-semibold text-white">{pt.contohLabel} 4</span>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className="font-body text-sm text-white">
                      {language === "ms-MY" ? <>Data: 5, 8, <InlineMath math="p" />, 8, 12, 5, 15, <InlineMath math="p" />, 8, 5. Jika mod data ini ialah 5, cari nilai <InlineMath math="p" /> yang mungkin, beserta penjelasan!</> : language === "zh-CN" ? <>数据：5, 8, <InlineMath math="p" />, 8, 12, 5, 15, <InlineMath math="p" />, 8, 5。如果这组数据的众数是5，求 <InlineMath math="p" /> 的可能取值，并说明理由！</> : language === "ru" ? <>Данные: 5, 8, <InlineMath math="p" />, 8, 12, 5, 15, <InlineMath math="p" />, 8, 5. Если мода этих данных равна 5, найдите возможные значения <InlineMath math="p" /> и объясните!</> : language === "id"
                        ? <>Data: 5, 8, <InlineMath math="p" />, 8, 12, 5, 15, <InlineMath math="p" />, 8, 5. Jika modus data tersebut adalah 5, tentukan nilai <InlineMath math="p" /> yang mungkin, disertai penjelasan!</>
                        : language === "en"
                        ? <>Data: 5, 8, <InlineMath math="p" />, 8, 12, 5, 15, <InlineMath math="p" />, 8, 5. If the mode of this data is 5, find the possible value(s) of <InlineMath math="p" />, with an explanation!</>
                        : <>データ：5, 8, <InlineMath math="p" />, 8, 12, 5, 15, <InlineMath math="p" />, 8, 5。このデータの最頻値が5であるとき、<InlineMath math="p" />としてありうる値を、説明とともに求めなさい！</>}
                    </p>
                  </div>
                  <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                    <p className="font-body text-xs font-semibold text-red-400 mb-3">{pt.pembahasan}</p>
                    <div className="space-y-2 font-body text-sm text-white/80">
                      <p>{language === "ms-MY" ? <>Kekerapan nilai yang diketahui: 5 muncul 3×, 8 muncul 3×, 12 muncul 1×, 15 muncul 1×. Nilai <InlineMath math="p" /> muncul 2×.</> : language === "zh-CN" ? <>已知数值的频数：5出现3次，8出现3次，12出现1次，15出现1次。数值 <InlineMath math="p" /> 出现2次。</> : language === "ru" ? <>Частоты известных значений: 5 встречается 3 раза, 8 — 3 раза, 12 — 1 раз, 15 — 1 раз. Значение <InlineMath math="p" /> встречается 2 раза.</> : language === "id" ? <>Frekuensi nilai yang sudah diketahui: 5 muncul 3×, 8 muncul 3×, 12 muncul 1×, 15 muncul 1×. Nilai <InlineMath math="p" /> muncul 2×.</> : language === "en" ? <>Frequency of the known values: 5 appears 3×, 8 appears 3×, 12 appears 1×, 15 appears 1×. The value <InlineMath math="p" /> appears 2×.</> : <>既知の値の頻度：5は3回、8は3回、12は1回、15は1回出現。<InlineMath math="p" />の値は2回出現。</>}</p>
                      <p>{language === "ms-MY" ? <>Supaya mod ialah 5, kekerapan 5 (=3) mesti <strong>lebih besar</strong> daripada setiap kekerapan yang lain.</> : language === "zh-CN" ? <>要使众数为5，5的频数（=3）必须<strong>大于</strong>其他所有频数。</> : language === "ru" ? <>Чтобы мода была равна 5, частота числа 5 (=3) должна быть <strong>больше</strong> всех остальных частот.</> : language === "id" ? <>Agar modus = 5, maka frekuensi 5 (=3) harus <strong>lebih besar</strong> dari semua frekuensi lain.</> : language === "en" ? <>For the mode to be 5, the frequency of 5 (=3) must be <strong>greater</strong> than every other frequency.</> : <>最頻値が5になるためには、5の頻度（=3）が他のすべての頻度より<strong>大きく</strong>なければなりません。</>}</p>
                      <div className="bg-slate-900/50 rounded p-3 space-y-1">
                        <p>• {language === "ms-MY" ? <>Nilai 8 sudah muncul 3× → sama dengan 5. Supaya 5 menjadi satu-satunya mod, kekerapan 8 tidak boleh bertambah. Jadi <InlineMath math="p \neq 8" />.</> : language === "zh-CN" ? <>数值8已经出现3次 → 与5并列。要使5成为唯一的众数，8的频数不能增加。所以 <InlineMath math="p \neq 8" />。</> : language === "ru" ? <>Значение 8 уже встречается 3 раза → как и 5. Чтобы 5 была единственной модой, частота 8 не должна увеличиваться. Значит, <InlineMath math="p \neq 8" />.</> : language === "id" ? <>Nilai 8 sudah 3× → sama dengan 5. Agar 5 satu-satunya modus, nilai 8 tidak boleh bertambah. Jadi <InlineMath math="p \neq 8" />.</> : language === "en" ? <>Value 8 is already 3× → tied with 5. For 5 to be the sole mode, 8's frequency must not increase. So <InlineMath math="p \neq 8" />.</> : <>値8はすでに3回 → 5と同じ。5だけが最頻値になるには、8の頻度が増えてはいけません。よって<InlineMath math="p \neq 8" />。</>}</p>
                        <p>• {language === "ms-MY" ? <>Nilai <InlineMath math="p" /> muncul 2×, sudah kurang daripada 3 → tiada masalah selagi <InlineMath math="p \neq 5" /> dan <InlineMath math="p \neq 8" />.</> : language === "zh-CN" ? <>数值 <InlineMath math="p" /> 出现2次，已经少于3次 → 只要 <InlineMath math="p \neq 5" /> 且 <InlineMath math="p \neq 8" /> 就没有问题。</> : language === "ru" ? <>Значение <InlineMath math="p" /> встречается 2 раза, это меньше 3 → всё в порядке, если <InlineMath math="p \neq 5" /> и <InlineMath math="p \neq 8" />.</> : language === "id" ? <>Nilai <InlineMath math="p" /> muncul 2×, sudah lebih kecil dari 3 → oke selama <InlineMath math="p \neq 5" /> dan <InlineMath math="p \neq 8" />.</> : language === "en" ? <>The value <InlineMath math="p" /> appears 2×, already less than 3 → fine as long as <InlineMath math="p \neq 5" /> and <InlineMath math="p \neq 8" />.</> : <><InlineMath math="p" />の値は2回出現し、すでに3より小さい → <InlineMath math="p \neq 5" />かつ<InlineMath math="p \neq 8" />である限り問題ありません。</>}</p>
                      </div>
                      <p><strong className="text-primary">{language === "ms-MY" ? "p boleh menjadi sebarang nilai kecuali 5 dan 8, contohnya p = 3, 7, 10, 11, dan sebagainya." : language === "zh-CN" ? "p 可以取除5和8以外的任何值，例如 p = 3、7、10、11 等。" : language === "ru" ? "p может быть любым значением, кроме 5 и 8, например p = 3, 7, 10, 11 и т. д." : language === "id" ? "p bisa berupa nilai apapun kecuali 5 dan 8, misalnya p = 3, 7, 10, 11, dll." : language === "en" ? "p can be any value except 5 and 8, for example p = 3, 7, 10, 11, etc." : "pは5と8以外の任意の値になれます。例：p = 3, 7, 10, 11など。"}</strong></p>
                      <p className="text-xs text-white/50">
                        {language === "ms-MY" ? "(Jika p=5, maka 5 muncul 5× → mod kekal 5 ✓. Jika p=8, maka 8 muncul 5× → mod menjadi 8, bukan 5 ✗)" : language === "zh-CN" ? "（若 p=5，则5出现5次 → 众数仍是5 ✓。若 p=8，则8出现5次 → 众数变为8，而不是5 ✗）" : language === "ru" ? "(Если p=5, то 5 встречается 5 раз → мода остаётся 5 ✓. Если p=8, то 8 встречается 5 раз → мода становится 8, а не 5 ✗)" : language === "id" ? "(Jika p=5, maka 5 muncul 5× → modus tetap 5 ✓. Jika p=8, maka 8 muncul 5× → modus menjadi 8, bukan 5 ✗)"
                          : language === "en" ? "(If p=5, then 5 appears 5× → the mode stays 5 ✓. If p=8, then 8 appears 5× → the mode becomes 8, not 5 ✗)"
                          : "（p=5の場合、5は5回出現 → 最頻値は5のままです ✓。p=8の場合、8は5回出現 → 最頻値は5ではなく8になります ✗）"}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* RANGKUMAN */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="rangkuman" icon={<BarChart2 className="w-5 h-5" />} iconColor="text-yellow-400" title={st.rangkuman} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-slate-800/60 border border-purple-500/20 rounded-xl p-4 space-y-4">
                  <p className="font-body text-sm font-bold text-purple-300 text-center mb-2">{rt.rumusTitle}</p>

                  <div className="space-y-3">
                    <div className="border border-purple-500/30 bg-purple-900/20 rounded-xl p-3">
                      <p className="font-body text-xs font-bold text-purple-300 mb-2">{rt.medianLabel}</p>
                      <div className="space-y-2">
                        <div className="bg-slate-900/50 rounded p-2">
                          <p className="font-body text-xs text-white/50 mb-1">{rt.dataTunggalGanjil}</p>
                          <BlockMath math="\text{Me} = x_{\left(\frac{n+1}{2}\right)}" />
                        </div>
                        <div className="bg-slate-900/50 rounded p-2">
                          <p className="font-body text-xs text-white/50 mb-1">{rt.dataTunggalGenap}</p>
                          <BlockMath math="\text{Me} = \frac{x_{\left(\frac{n}{2}\right)} + x_{\left(\frac{n}{2}+1\right)}}{2}" />
                        </div>
                        <div className="bg-slate-900/50 rounded p-2">
                          <p className="font-body text-xs text-white/50 mb-1">{rt.dataBerkelompok}</p>
                          <BlockMath math="\text{Me} = T_b + p \cdot \frac{\frac{n}{2} - F}{f}" />
                        </div>
                      </div>
                    </div>

                    <div className="border border-orange-500/30 bg-orange-900/20 rounded-xl p-3">
                      <p className="font-body text-xs font-bold text-orange-300 mb-2">{rt.modusLabel}</p>
                      <div className="space-y-2">
                        <div className="bg-slate-900/50 rounded p-2">
                          <p className="font-body text-xs text-white/50 mb-1">{rt.dataTunggalGanjil.replace(/ — n.*/, ":")}</p>
                          <p className="font-body text-xs text-orange-300">{rt.modusFreqText}</p>
                        </div>
                        <div className="bg-slate-900/50 rounded p-2">
                          <p className="font-body text-xs text-white/50 mb-1">{rt.dataBerkelompok}</p>
                          <BlockMath math="\text{Mo} = T_b + p \cdot \frac{d_1}{d_1+d_2}" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tabel perbandingan */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body">
                      <thead><tr className="bg-slate-700/40">
                        <th className="px-2 py-2 text-left text-white/50">{rt.colUkuran}</th>
                        <th className="px-2 py-2 text-center text-cyan-300">{rt.colRata}</th>
                        <th className="px-2 py-2 text-center text-purple-300">{rt.colMedian}</th>
                        <th className="px-2 py-2 text-center text-orange-300">{rt.colModus}</th>
                      </tr></thead>
                      <tbody className="divide-y divide-slate-700/30">
                        <tr>
                          <td className="px-2 py-2 text-white/70">{rt.rowEkstrem}</td>
                          <td className="px-2 py-2 text-center text-red-400">{rt.ya}</td>
                          <td className="px-2 py-2 text-center text-green-400">{rt.tidak}</td>
                          <td className="px-2 py-2 text-center text-green-400">{rt.tidak}</td>
                        </tr>
                        <tr>
                          <td className="px-2 py-2 text-white/70">{rt.rowUrut}</td>
                          <td className="px-2 py-2 text-center text-green-400">{rt.tidak}</td>
                          <td className="px-2 py-2 text-center text-red-400">{rt.ya}</td>
                          <td className="px-2 py-2 text-center text-green-400">{rt.tidak}</td>
                        </tr>
                        <tr>
                          <td className="px-2 py-2 text-white/70">{rt.rowSatu}</td>
                          <td className="px-2 py-2 text-center text-green-400">{rt.ya}</td>
                          <td className="px-2 py-2 text-center text-green-400">{rt.ya}</td>
                          <td className="px-2 py-2 text-center text-red-400">{rt.bisaLebih}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200">
                    <strong>{rt.footerLabel}</strong>{rt.footerText}
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

        <RangkumanSection
          gradientFrom="from-purple-900"
          gradientVia="via-violet-900"
          gradientTo="to-indigo-900"
          borderColor="border-purple-500/40"
          accentColor="text-purple-300"
          headerIcon="📍"
          judul={rst.judul}
          subjudul={rst.subjudul}
          ringkasan={rst.ringkasan.map((r, i) => ({
            ...r,
            bg: ["bg-purple-900/50", "bg-violet-900/50", "bg-indigo-900/50", "bg-fuchsia-900/50"][i],
            border: ["border-purple-500/40", "border-violet-500/40", "border-indigo-500/40", "border-fuchsia-500/40"][i],
            textColor: ["text-purple-200", "text-violet-200", "text-indigo-200", "text-fuchsia-200"][i],
          }))}
          rumus={rst.rumus.map((r, i) => ({
            ...r,
            bg: ["bg-purple-900/60", "bg-violet-900/60"][i],
            border: ["border-purple-400/40", "border-violet-400/40"][i],
            labelColor: ["text-purple-300", "text-violet-300"][i],
          }))}
          tips={[...rst.tips]}
          kesimpulan={rst.kesimpulan}
          kesimpulanBg="bg-gradient-to-r from-purple-900/80 to-violet-900/80"
          kesimpulanBorder="border-purple-400/50"
          kesimpulanTextColor="text-purple-100"
        />

        <div className="mt-8 text-center">
          <button
            onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/statistika"); }}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {pt.back}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedianModusPage;
