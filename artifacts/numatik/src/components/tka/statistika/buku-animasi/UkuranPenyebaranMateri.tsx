import { pickLang } from "@/lib/pickLang";
import { BookOpen, Lightbulb, Calculator, Target, TrendingUp } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";

const levelLabels = {
  id: { MUDAH: "MUDAH", SEDANG: "SEDANG", SULIT: "SULIT" },
  en: { MUDAH: "EASY", SEDANG: "MEDIUM", SULIT: "HARD" },
  ja: { MUDAH: "基本", SEDANG: "標準", SULIT: "発展" },
} as const;

const pageTrans = {
  id: {
    h1: "UKURAN PENYEBARAN DATA",
    h2: "Jangkauan · Jangkauan Interkuartil · Simpangan Kuartil",
    context: "Kelas 9 · Statistika · Materi Matematika",
    back: "← Kembali ke Statistika Kelas 9",
  },
  en: {
    h1: "MEASURES OF DISPERSION",
    h2: "Range · Interquartile Range · Quartile Deviation",
    context: "Grade 9 · Statistics · Math Material",
    back: "← Back to Grade 9 Statistics",
  },
  ja: {
    h1: "散らばりの尺度",
    h2: "範囲・四分位範囲・四分位偏差",
    context: "中学3年・統計・数学教材",
    back: "← 中学3年統計に戻る",
  },
} as const;

const sectionTitles = {
  id: {
    intro: "🌟 Apa Itu Ukuran Penyebaran Data?",
    konsep1: "📘 Sub-Bab 1: Ukuran Penyebaran Data Tunggal",
    contoh1: "📝 Contoh Soal — Penyebaran Data Tunggal",
    konsep2: "📘 Sub-Bab 2: Penyebaran Data pada Tabel Distribusi Frekuensi Tunggal",
    contoh2: "📝 Contoh Soal — Penyebaran Data Tabel Frekuensi Tunggal",
    rangkuman: "📋 Rangkuman — Ukuran Penyebaran Data",
  },
  en: {
    intro: "🌟 What Is a Measure of Dispersion?",
    konsep1: "📘 Sub-Topic 1: Dispersion of Single Data",
    contoh1: "📝 Example Problems — Single Data Dispersion",
    konsep2: "📘 Sub-Topic 2: Dispersion for Single Frequency Distribution Tables",
    contoh2: "📝 Example Problems — Frequency Table Dispersion",
    rangkuman: "📋 Summary — Measures of Dispersion",
  },
  ja: {
    intro: "🌟 散らばりの尺度とは？",
    konsep1: "📘 サブトピック1：単一データの散らばり",
    contoh1: "📝 例題 — 単一データの散らばり",
    konsep2: "📘 サブトピック2：単一データ度数分布表の散らばり",
    contoh2: "📝 例題 — 度数分布表の散らばり",
    rangkuman: "📋 まとめ — 散らばりの尺度",
  },
} as const;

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

const UkuranPenyebaranMateri = () => {
  const { language } = useLanguage();
  const pt = pickLang(pageTrans, language);
  const st = pickLang(sectionTitles, language);
  const lvl = pickLang(levelLabels, language);

  return (
    <div className="relative w-full">
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-4">
        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── PENGANTAR ──────────────────────────────────────────── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title={st.intro} />
            <div className="px-5 pb-5 space-y-4">
              {language === "id" ? (
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  Dua kelompok data bisa punya rata-rata yang sama, tapi karakter data-nya sangat berbeda. Nah, di sinilah <strong className="text-cyan-300">ukuran penyebaran data</strong> berperan — ia mengukur seberapa "menyebar" atau "rapat" data di sekitar pusatnya.
                </p>
              ) : language === "en" ? (
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  Two groups of data can have the same average, yet their character can be very different. This is where <strong className="text-cyan-300">measures of dispersion</strong> come in — they measure how "spread out" or "tightly clustered" data is around its center.
                </p>
              ) : (
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  2つのデータ群が同じ平均値を持っていても、データの性質は大きく異なることがあります。ここで役立つのが<strong className="text-cyan-300">散らばりの尺度</strong>です — データが中心のまわりでどれだけ「広がっている」か「集まっている」かを測ります。
                </p>
              )}

              <div className="bg-slate-800/60 border border-cyan-500/20 rounded-xl p-4 space-y-3">
                <p className="font-body text-xs font-bold text-cyan-300 uppercase tracking-wide">
                  {language === "id" ? "💡 Ilustrasi Pentingnya Penyebaran" : language === "en" ? "💡 Why Dispersion Matters — Illustration" : "💡 散らばりの重要性を示す例"}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-green-900/30 border border-green-500/40 rounded-lg p-3">
                    <p className="font-body text-xs font-bold text-green-300 mb-2">
                      {language === "id" ? "Tim A (Nilai Ujian)" : language === "en" ? "Team A (Exam Scores)" : "チームA（試験の点数）"}
                    </p>
                    <div className="flex gap-1 flex-wrap">
                      {["68","70","70","71","71"].map((v,i)=>(
                        <span key={i} className="bg-green-700/40 text-green-200 text-xs px-2 py-0.5 rounded font-bold">{v}</span>
                      ))}
                    </div>
                    <p className="text-xs text-white/50 mt-2">
                      {language === "id" ? "Rata-rata = 70 ✓" : language === "en" ? "Mean = 70 ✓" : "平均 = 70 ✓"}
                    </p>
                    <p className="text-xs text-green-300 font-semibold">
                      {language === "id" ? "Data RAPAT 🎯" : language === "en" ? "TIGHT Data 🎯" : "データは密集 🎯"}
                    </p>
                  </div>
                  <div className="bg-red-900/30 border border-red-500/40 rounded-lg p-3">
                    <p className="font-body text-xs font-bold text-red-300 mb-2">
                      {language === "id" ? "Tim B (Nilai Ujian)" : language === "en" ? "Team B (Exam Scores)" : "チームB（試験の点数）"}
                    </p>
                    <div className="flex gap-1 flex-wrap">
                      {["40","55","70","85","100"].map((v,i)=>(
                        <span key={i} className="bg-red-700/40 text-red-200 text-xs px-2 py-0.5 rounded font-bold">{v}</span>
                      ))}
                    </div>
                    <p className="text-xs text-white/50 mt-2">
                      {language === "id" ? "Rata-rata = 70 ✓" : language === "en" ? "Mean = 70 ✓" : "平均 = 70 ✓"}
                    </p>
                    <p className="text-xs text-red-300 font-semibold">
                      {language === "id" ? "Data MENYEBAR ⚡" : language === "en" ? "SPREAD Data ⚡" : "データは分散 ⚡"}
                    </p>
                  </div>
                </div>
                <p className="font-body text-xs text-white/60 text-center">
                  {language === "id" ? "Rata-ratanya sama, tapi sebarannya sangat berbeda!" : language === "en" ? "Same mean, but very different spread!" : "平均は同じですが、散らばりは大きく異なります！"}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {(language === "id" ? [
                  { simbol: "J", nama: "Jangkauan (Range)", desc: "Selisih nilai terbesar dan terkecil", color: "bg-emerald-900/40 border-emerald-500/40 text-emerald-300" },
                  { simbol: "JIK", nama: "Jangkauan Interkuartil", desc: "Selisih Q₃ dan Q₁ — mengukur sebaran 50% data tengah", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
                  { simbol: "Qd", nama: "Simpangan Kuartil", desc: "Setengah dari JIK — disebut juga semi-interkuartil", color: "bg-purple-900/40 border-purple-500/40 text-purple-300" },
                ] : language === "en" ? [
                  { simbol: "J", nama: "Range", desc: "Difference between the largest and smallest value", color: "bg-emerald-900/40 border-emerald-500/40 text-emerald-300" },
                  { simbol: "IQR", nama: "Interquartile Range", desc: "Difference between Q₃ and Q₁ — measures the spread of the middle 50% of data", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
                  { simbol: "QD", nama: "Quartile Deviation", desc: "Half of the IQR — also called the semi-interquartile range", color: "bg-purple-900/40 border-purple-500/40 text-purple-300" },
                ] : [
                  { simbol: "J", nama: "範囲（レンジ）", desc: "最大値と最小値の差", color: "bg-emerald-900/40 border-emerald-500/40 text-emerald-300" },
                  { simbol: "IQR", nama: "四分位範囲", desc: "Q₃とQ₁の差 — データ中央50%の散らばりを測る", color: "bg-blue-900/40 border-blue-500/40 text-blue-300" },
                  { simbol: "QD", nama: "四分位偏差", desc: "四分位範囲の半分 — 半四分位範囲とも呼ばれる", color: "bg-purple-900/40 border-purple-500/40 text-purple-300" },
                ]).map(({ simbol, nama, desc, color }) => (
                  <div key={simbol} className={`border ${color} rounded-xl p-3 flex items-center gap-4`}>
                    <p className="font-display text-xl font-bold min-w-[48px] text-center">{simbol}</p>
                    <div>
                      <p className="font-body text-xs font-bold text-white">{nama}</p>
                      <p className="font-body text-xs text-white/50">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── SUB-BAB 1: DATA TUNGGAL ────────────────────────────── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Target className="w-5 h-5" />} iconColor="text-emerald-400" title={st.konsep1} />
            <div className="px-5 pb-5 space-y-4">

              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 space-y-4">
                <p className="font-body text-sm font-semibold text-emerald-300">
                  {language === "id" ? "🎯 Ringkasan Intisari" : language === "en" ? "🎯 Core Summary" : "🎯 要点まとめ"}
                </p>
                {language === "id" ? (
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    Untuk data tunggal, kita terlebih dahulu cari <InlineMath math="Q_1" /> dan <InlineMath math="Q_3" /> (seperti materi sebelumnya), kemudian gunakan keduanya untuk menghitung ketiga ukuran penyebaran berikut:
                  </p>
                ) : language === "en" ? (
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    For single data, we first find <InlineMath math="Q_1" /> and <InlineMath math="Q_3" /> (as in the previous topic), then use both to calculate the following three measures of dispersion:
                  </p>
                ) : (
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    単一データの場合、まず<InlineMath math="Q_1" />と<InlineMath math="Q_3" />を求め（前の単元と同様）、それらを使って以下の3つの散らばりの尺度を計算します。
                  </p>
                )}

                <div className="space-y-3">
                  {/* Jangkauan */}
                  <div className="bg-emerald-900/30 border border-emerald-500/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2 py-1 rounded">1</span>
                      <p className="font-body text-sm font-bold text-emerald-300">
                        {language === "id" ? "Jangkauan (Range)" : language === "en" ? "Range" : "範囲（レンジ）"}
                      </p>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 text-center">
                      <BlockMath math="J = x_{\text{maks}} - x_{\text{min}}" />
                      <p className="text-xs text-white/50 font-body">
                        {language === "id" ? "selisih nilai terbesar dengan nilai terkecil" : language === "en" ? "difference between the largest and the smallest value" : "最大値と最小値の差"}
                      </p>
                    </div>
                  </div>


                  {/* Jangkauan Interkuartil */}
                  <div className="bg-blue-900/30 border border-blue-500/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-blue-500/20 text-blue-300 text-xs font-bold px-2 py-1 rounded">2</span>
                      <p className="font-body text-sm font-bold text-blue-300">
                        {language === "id" ? "Jangkauan Interkuartil (JIK)" : language === "en" ? "Interquartile Range (IQR)" : "四分位範囲（IQR）"}
                      </p>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 text-center">
                      <BlockMath math="\text{JIK} = Q_3 - Q_1" />
                      <p className="text-xs text-white/50 font-body">
                        {language === "id" ? "mengukur sebaran 50% data di bagian tengah" : language === "en" ? "measures the spread of the middle 50% of the data" : "データ中央50%の散らばりを測る"}
                      </p>
                    </div>
                  </div>

                  {/* Simpangan Kuartil */}
                  <div className="bg-purple-900/30 border border-purple-500/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-purple-500/20 text-purple-300 text-xs font-bold px-2 py-1 rounded">3</span>
                      <p className="font-body text-sm font-bold text-purple-300">
                        {language === "id" ? "Simpangan Kuartil (Qd)" : language === "en" ? "Quartile Deviation (QD)" : "四分位偏差（QD）"}
                      </p>
                    </div>
                    <div className="bg-slate-900/60 rounded-lg p-3 text-center">
                      <BlockMath math="Q_d = \frac{Q_3 - Q_1}{2} = \frac{\text{JIK}}{2}" />
                      <p className="text-xs text-white/50 font-body">
                        {language === "id" ? "setengah dari JIK — disebut juga semi-interkuartil range" : language === "en" ? "half of the IQR — also called the semi-interquartile range" : "四分位範囲の半分 — 半四分位範囲とも呼ばれる"}
                      </p>
                    </div>
                  </div>


                </div>
              </div>

              {/* Ilustrasi Visual Boxplot sederhana */}
              <div className="bg-slate-800/60 border border-emerald-500/20 rounded-xl p-4 space-y-3">
                <p className="font-body text-xs font-bold text-emerald-300 uppercase tracking-wide">
                  {language === "id" ? "📌 Visualisasi Lima Serangkai Data" : language === "en" ? "📌 Five-Number Summary Visualization" : "📌 5数要約の可視化"}
                </p>
                <p className="font-body text-xs text-white/60 mb-3">
                  {language === "id" ? "Data: 2, 5, 7, 8, 9, 12, 14, 16, 18, 20" : language === "en" ? "Data: 2, 5, 7, 8, 9, 12, 14, 16, 18, 20" : "データ：2, 5, 7, 8, 9, 12, 14, 16, 18, 20"}
                </p>

                {/* ── Boxplot (skala 0–20) ── */}
                <div className="relative" style={{ paddingTop: "28px", paddingBottom: "24px" }}>

                  {/* Label lima serangkai — sejajar dengan posisi data */}
                  <div className="absolute top-0 left-0 right-0 h-7 pointer-events-none">
                    <span className="absolute text-[10px] font-bold text-white/60"
                      style={{ left: "10%", transform: "translateX(-50%)" }}>{language === "id" ? "Min=2" : language === "en" ? "Min=2" : "最小=2"}</span>
                    <span className="absolute text-[10px] font-bold text-green-300"
                      style={{ left: "30%", transform: "translateX(-50%)" }}>Q₁=6</span>
                    <span className="absolute text-[10px] font-bold text-cyan-300"
                      style={{ left: "52.5%", transform: "translateX(-50%)" }}>Q₂={language === "en" ? "10.5" : "10,5"}</span>
                    <span className="absolute text-[10px] font-bold text-orange-300"
                      style={{ left: "75%", transform: "translateX(-50%)" }}>Q₃=15</span>
                    <span className="absolute text-[10px] font-bold text-white/60"
                      style={{ left: "100%", transform: "translateX(-50%)" }}>{language === "id" ? "Maks=20" : language === "en" ? "Max=20" : "最大=20"}</span>
                  </div>

                  {/* Boxplot drawing area */}
                  <div className="relative" style={{ height: "40px" }}>

                    {/* Garis whisker kiri: Min → Q₁ */}
                    <div className="absolute bg-slate-400"
                      style={{ top: "50%", left: "10%", width: "20%", height: "2px", transform: "translateY(-50%)" }} />

                    {/* Garis whisker kanan: Q₃ → Maks */}
                    <div className="absolute bg-slate-400"
                      style={{ top: "50%", left: "75%", width: "25%", height: "2px", transform: "translateY(-50%)" }} />

                    {/* Kotak IQR: Q₁ → Q₃ */}
                    <div className="absolute rounded border-2 border-blue-400/70 bg-blue-800/30"
                      style={{ top: "10%", bottom: "10%", left: "30%", width: "45%" }} />

                    {/* Garis median Q₂ */}
                    <div className="absolute bg-cyan-400 rounded"
                      style={{ top: "10%", bottom: "10%", left: "52.5%", width: "2px", transform: "translateX(-50%)" }} />

                    {/* Tanda tegak di Min */}
                    <div className="absolute bg-white/50 rounded"
                      style={{ top: "20%", bottom: "20%", left: "10%", width: "2px", transform: "translateX(-50%)" }} />

                    {/* Tanda tegak di Maks */}
                    <div className="absolute bg-white/50 rounded"
                      style={{ top: "20%", bottom: "20%", left: "100%", width: "2px", transform: "translateX(-50%)" }} />
                  </div>

                  {/* Sumbu skala 0–5–10–15–20 */}
                  <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
                    <div className="relative h-5">
                      {[0, 5, 10, 15, 20].map((v) => (
                        <span key={v}
                          className="absolute text-[10px] text-white/30"
                          style={{ left: `${(v / 20) * 100}%`, transform: "translateX(-50%)" }}>
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Keterangan warna */}
                  <div className="flex flex-wrap gap-3 mt-1 pt-1">
                    {(language === "id" ? [
                      { cls: "bg-blue-500/50 border-blue-400/60",  label: "Kotak IQR (Q₁–Q₃)" },
                      { cls: "bg-cyan-400",                        label: "Median (Q₂)" },
                      { cls: "bg-slate-400",                       label: "Whisker (Min–Maks)" },
                    ] : language === "en" ? [
                      { cls: "bg-blue-500/50 border-blue-400/60",  label: "IQR Box (Q₁–Q₃)" },
                      { cls: "bg-cyan-400",                        label: "Median (Q₂)" },
                      { cls: "bg-slate-400",                       label: "Whisker (Min–Max)" },
                    ] : [
                      { cls: "bg-blue-500/50 border-blue-400/60",  label: "四分位範囲の箱（Q₁–Q₃）" },
                      { cls: "bg-cyan-400",                        label: "中央値（Q₂）" },
                      { cls: "bg-slate-400",                       label: "ひげ（最小–最大）" },
                    ]).map(({ cls, label }) => (
                      <div key={label} className="flex items-center gap-1.5">
                        <span className={`w-3 h-3 rounded border inline-block ${cls}`} />
                        <span className="text-[10px] text-white/40">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-slate-900/50 rounded-lg p-3 space-y-1">
                  <BlockMath math="J = 20 - 2 = 18" />
                  <BlockMath math="\text{JIK} = Q_3 - Q_1 = 15 - 6 = 9" />
                  <BlockMath math={language === "en" ? "Q_d = \\frac{9}{2} = 4.5" : "Q_d = \\frac{9}{2} = 4{,}5"} />
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                {language === "id" ? (
                  <p className="font-body text-sm text-yellow-200">
                    <strong>Keunggulan JIK & Qd:</strong> Tidak terpengaruh oleh nilai ekstrem (outlier), karena hanya memperhitungkan 50% data di bagian tengah. Lebih stabil dibanding Jangkauan biasa.
                  </p>
                ) : language === "en" ? (
                  <p className="font-body text-sm text-yellow-200">
                    <strong>Advantage of IQR & QD:</strong> Unaffected by extreme values (outliers), since they only account for the middle 50% of the data. More stable than the plain Range.
                  </p>
                ) : (
                  <p className="font-body text-sm text-yellow-200">
                    <strong>四分位範囲・四分位偏差の利点：</strong> データ中央50%だけを考慮するため、極端な値（外れ値）の影響を受けません。単純な範囲より安定しています。
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ── SUB-BAB 2: TABEL DISTRIBUSI FREKUENSI TUNGGAL ───────── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader icon={<Target className="w-5 h-5" />} iconColor="text-blue-400" title={st.konsep2} />
            <div className="px-5 pb-5 space-y-4">

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 space-y-3">
                <p className="font-body text-sm font-semibold text-blue-300">
                  {language === "id" ? "🎯 Ringkasan Intisari" : language === "en" ? "🎯 Core Summary" : "🎯 要点まとめ"}
                </p>
                {language === "id" ? (
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    Ketika data disajikan dalam <strong className="text-blue-300">tabel distribusi frekuensi tunggal</strong>, cara menghitung J, JIK, dan Qd pada dasarnya sama — kita tetap butuh <InlineMath math="Q_1" /> dan <InlineMath math="Q_3" /> yang dicari via frekuensi kumulatif, kemudian menerapkan rumus yang sudah kita kenal.
                  </p>
                ) : language === "en" ? (
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    When data is presented in a <strong className="text-blue-300">single frequency distribution table</strong>, calculating J, IQR, and QD works basically the same way — we still need <InlineMath math="Q_1" /> and <InlineMath math="Q_3" />, found via cumulative frequency, then apply the formulas we already know.
                  </p>
                ) : (
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    データが<strong className="text-blue-300">単一データ度数分布表</strong>で提示されている場合、J、四分位範囲、四分位偏差の計算方法は基本的に同じです — 累積度数から<InlineMath math="Q_1" />と<InlineMath math="Q_3" />を求め、すでに学んだ公式を適用します。
                  </p>
                )}

                <div className="bg-slate-900/60 rounded-lg p-4 space-y-3">
                  <p className="font-body text-xs text-white/50 text-center">
                    {language === "id" ? "Alur Kerja Menghitung Penyebaran dari Tabel Frekuensi Tunggal" : language === "en" ? "Workflow for Calculating Dispersion from a Single Frequency Table" : "単一度数分布表から散らばりを計算する流れ"}
                  </p>
                  <div className="flex flex-col gap-2">
                    {(language === "id" ? [
                      { n: "1", t: "Buat kolom Frekuensi Kumulatif (FK)", c: "text-blue-300" },
                      { n: "2", t: "Cari Q₁ dan Q₃ menggunakan posisi k(n+1)/4", c: "text-blue-300" },
                      { n: "3", t: "Hitung J = x_maks − x_min dari nilai di tabel", c: "text-emerald-300" },
                      { n: "4", t: "Hitung JIK = Q₃ − Q₁", c: "text-purple-300" },
                      { n: "5", t: "Hitung Qd = JIK / 2", c: "text-pink-300" },
                    ] : language === "en" ? [
                      { n: "1", t: "Create a Cumulative Frequency (CF) column", c: "text-blue-300" },
                      { n: "2", t: "Find Q₁ and Q₃ using the position k(n+1)/4", c: "text-blue-300" },
                      { n: "3", t: "Calculate J = x_max − x_min from the values in the table", c: "text-emerald-300" },
                      { n: "4", t: "Calculate IQR = Q₃ − Q₁", c: "text-purple-300" },
                      { n: "5", t: "Calculate QD = IQR / 2", c: "text-pink-300" },
                    ] : [
                      { n: "1", t: "累積度数（FK）の列を作る", c: "text-blue-300" },
                      { n: "2", t: "位置 k(n+1)/4 を使ってQ₁とQ₃を求める", c: "text-blue-300" },
                      { n: "3", t: "表の値からJ = x_max − x_minを計算する", c: "text-emerald-300" },
                      { n: "4", t: "IQR = Q₃ − Q₁を計算する", c: "text-purple-300" },
                      { n: "5", t: "QD = IQR / 2を計算する", c: "text-pink-300" },
                    ]).map(({ n, t, c }) => (
                      <div key={n} className="flex items-center gap-3 bg-slate-800/40 rounded-lg px-3 py-2">
                        <span className="font-display font-bold text-white/30 text-sm">{n}</span>
                        <span className={`font-body text-xs ${c}`}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contoh tabel + perhitungan lengkap */}
              <div className="bg-slate-800/60 border border-blue-500/20 rounded-xl overflow-hidden">
                <div className="bg-blue-800/30 px-4 py-2">
                  <p className="font-body text-xs font-bold text-blue-200 uppercase tracking-wide">
                    {language === "id" ? "📋 Contoh Tabel — Jumlah Absensi 50 Siswa dalam Sebulan" : language === "en" ? "📋 Example Table — Number of Absences for 50 Students in a Month" : "📋 表の例 — 1ヶ月間の50人の生徒の欠席回数"}
                  </p>
                </div>
                <div className="p-3 overflow-x-auto">
                  <table className="w-full text-xs font-body">
                    <thead>
                      <tr className="bg-slate-700/40">
                        <th className="px-3 py-2 text-left text-blue-300 font-bold">
                          {language === "id" ? "Absensi (hari)" : language === "en" ? "Absences (days)" : "欠席（日）"}
                        </th>
                        <th className="px-3 py-2 text-center text-white/70">f</th>
                        <th className="px-3 py-2 text-center text-yellow-300 font-bold">FK</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/30">
                      {[
                        ["0","8","8"],
                        ["1","12","20"],
                        ["2","15","35"],
                        ["3","9","44"],
                        ["4","4","48"],
                        ["5","2","50"],
                      ].map(([x, f, fk]) => (
                        <tr key={x} className={`hover:bg-slate-700/20
                          ${parseInt(fk) === 20 ? "bg-green-900/20" : ""}
                          ${parseInt(fk) === 35 ? "bg-cyan-900/20" : ""}
                          ${parseInt(fk) === 44 ? "bg-orange-900/20" : ""}`}>
                          <td className="px-3 py-2 text-white font-semibold">{x}</td>
                          <td className="px-3 py-2 text-center text-green-300">{f}</td>
                          <td className="px-3 py-2 text-center text-yellow-300 font-bold">{fk}</td>
                        </tr>
                      ))}
                      <tr className="bg-slate-700/30 border-t border-slate-500/50">
                        <td className="px-3 py-2 text-white font-bold">
                          {language === "id" ? "Total" : language === "en" ? "Total" : "合計"}
                        </td>
                        <td className="px-3 py-2 text-center text-green-400 font-bold">50</td>
                        <td className="px-3 py-2 text-center text-yellow-400">—</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="px-4 pb-4 space-y-2">
                  <div className="bg-slate-900/60 rounded-lg p-3 space-y-2">
                    <p className="text-xs text-white/50">n = 50:</p>
                    {language === "id" ? (
                      <>
                        <p className="text-xs text-white/60">Posisi Q₁ = 51/4 = 12,75 → FK≥12,75 → FK=20 → Q₁ = 1</p>
                        <BlockMath math="Q_1 = 1" />
                        <p className="text-xs text-white/60">Posisi Q₃ = 153/4 = 38,25 → FK≥38,25 → FK=44 → Q₃ = 3</p>
                        <BlockMath math="Q_3 = 3" />
                        <BlockMath math="J = x_{\text{maks}} - x_{\text{min}} = 5 - 0 = 5 \,\mathrm{hari}" />
                        <BlockMath math="\text{JIK} = 3 - 1 = 2 \,\mathrm{hari}" />
                        <BlockMath math="Q_d = \frac{2}{2} = 1 \,\mathrm{hari}" />
                      </>
                    ) : language === "en" ? (
                      <>
                        <p className="text-xs text-white/60">Position of Q₁ = 51/4 = 12.75 → CF≥12.75 → CF=20 → Q₁ = 1</p>
                        <BlockMath math="Q_1 = 1" />
                        <p className="text-xs text-white/60">Position of Q₃ = 153/4 = 38.25 → CF≥38.25 → CF=44 → Q₃ = 3</p>
                        <BlockMath math="Q_3 = 3" />
                        <BlockMath math="J = x_{\text{max}} - x_{\text{min}} = 5 - 0 = 5 \,\mathrm{days}" />
                        <BlockMath math="\text{IQR} = 3 - 1 = 2 \,\mathrm{days}" />
                        <BlockMath math="Q_d = \frac{2}{2} = 1 \,\mathrm{day}" />
                      </>
                    ) : (
                      <>
                        <p className="text-xs text-white/60">Q₁の位置 = 51/4 = 12.75 → FK≥12.75 → FK=20 → Q₁ = 1</p>
                        <BlockMath math="Q_1 = 1" />
                        <p className="text-xs text-white/60">Q₃の位置 = 153/4 = 38.25 → FK≥38.25 → FK=44 → Q₃ = 3</p>
                        <BlockMath math="Q_3 = 3" />
                        <BlockMath math="J = x_{\text{max}} - x_{\text{min}} = 5 - 0 = 5 \,\mathrm{日}" />
                        <BlockMath math="\text{IQR} = 3 - 1 = 2 \,\mathrm{日}" />
                        <BlockMath math="Q_d = \frac{2}{2} = 1 \,\mathrm{日}" />
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                {language === "id" ? (
                  <p className="font-body text-sm text-yellow-200">
                    <strong>Catatan Penting:</strong> Untuk tabel distribusi frekuensi tunggal, <InlineMath math="x_{\text{maks}}" /> dan <InlineMath math="x_{\text{min}}" /> adalah nilai terbesar dan terkecil yang tertulis dalam kolom nilai, bukan frekuensinya.
                  </p>
                ) : language === "en" ? (
                  <p className="font-body text-sm text-yellow-200">
                    <strong>Important Note:</strong> For a single frequency distribution table, <InlineMath math="x_{\text{max}}" /> and <InlineMath math="x_{\text{min}}" /> are the largest and smallest values written in the value column, not their frequency.
                  </p>
                ) : (
                  <p className="font-body text-sm text-yellow-200">
                    <strong>重要な注意：</strong> 単一データ度数分布表では、<InlineMath math="x_{\text{max}}" />と<InlineMath math="x_{\text{min}}" />は値の列に書かれている最大値と最小値であり、度数ではありません。
                  </p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UkuranPenyebaranMateri;
