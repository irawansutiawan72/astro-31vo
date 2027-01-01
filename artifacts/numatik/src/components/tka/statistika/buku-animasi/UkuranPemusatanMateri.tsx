import { pickLang } from "@/lib/pickLang";
import { useState } from "react";
import { Calculator, Target } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";

/* ─── Kalkulator Rata-rata Interaktif ─── */


/* ─── Main Page ─── */
const UkuranPemusatanMateri = () => {
  const { language } = useLanguage();

  const t = {
    easy:   language === "id" ? "MUDAH"  : language === "en" ? "EASY"   : "基本",
    medium: language === "id" ? "SEDANG" : language === "en" ? "MEDIUM" : "標準",
    hard:   language === "id" ? "SULIT"  : language === "en" ? "HARD"   : "発展",
    example:    language === "id" ? "Contoh"       : language === "en" ? "Example"     : "例題",
    discussion: language === "id" ? "PEMBAHASAN:"  : language === "en" ? "DISCUSSION:" : "解説：",
    step: (n: number) => language === "id" ? `Langkah ${n}:` : language === "en" ? `Step ${n}:` : `ステップ${n}：`,
    total:      language === "id" ? "Total"        : language === "en" ? "Total"       : "合計",
    freq:       language === "id" ? "Frekuensi"    : language === "en" ? "Frequency"   : "度数",
    score:      language === "id" ? "Nilai"        : language === "en" ? "Score"       : "点数",
    backBtn:    language === "id" ? "← Kembali ke Statistika" : language === "en" ? "← Back to Statistics" : "← 統計学に戻る",
    mean:       language === "id" ? "Rata-rata"    : language === "en" ? "Mean"        : "平均",
    combinedMean: language === "id" ? "Rata-rata Gabungan" : language === "en" ? "Combined Mean" : "合成平均",
    weightedMean: language === "id" ? "Rata-rata Berbobot"  : language === "en" ? "Weighted Mean"  : "加重平均",
    students:   (n: number | string) => language === "id" ? `${n} siswa` : language === "en" ? `${n} students` : `${n}人`,
    kg:         language === "id" ? "kg" : language === "en" ? "kg" : "kg",
  };

  const SectionHeader = ({
    id: _id, icon, iconColor, title,
  }: { id: string; icon: React.ReactNode; iconColor?: string; title: string }) => (
    <div className="w-full flex items-center px-5 py-4 border-b border-border/30">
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

          {/* SUB-BAB 1: RATA-RATA DATA TUNGGAL */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<Target className="w-5 h-5" />} iconColor="text-green-400"
              title={language === "id" ? "1. Rata-Rata Data Tunggal" : language === "en" ? "1. Mean of Individual Data" : "1. 個別データの平均"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-3">

                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "id" ? <><strong className="text-green-300">Rata-rata (mean)</strong> adalah nilai yang diperoleh dengan menjumlahkan seluruh data lalu membaginya dengan banyaknya data. Ini cara paling umum dipakai untuk merangkum sekumpulan data menjadi satu angka representatif.</>
                  : language === "en" ? <><strong className="text-green-300">The mean</strong> is the value obtained by summing all data then dividing by the count. It is the most common way to summarize a dataset into one representative number.</>
                  : <><strong className="text-green-300">平均（Mean）</strong>は、すべてのデータを合計してデータ数で割ることで得られる値です。データセットを1つの代表的な数値に要約する最も一般的な方法です。</>}
                </p>
                <div className="bg-slate-900/60 rounded-lg p-4 text-center space-y-3">
                  <p className="font-body text-xs text-white/50 mb-1">
                    {language === "id" ? "Rumus Rata-rata Data Tunggal" : language === "en" ? "Mean Formula (Individual Data)" : "個別データの平均公式"}
                  </p>
                  <div className="bg-blue-900/30 border border-blue-500/40 rounded-lg px-4 py-2">
                    <p className="font-body text-sm text-white">
                      <span className="text-cyan-300 font-bold">{t.mean}</span>
                      <span className="text-white/60"> = </span>
                      <span className="text-yellow-300 font-bold">
                        {language === "id" ? "jumlah nilai (data)" : language === "en" ? "sum of values" : "値の合計"}
                      </span>
                      <span className="text-white/60"> ÷ </span>
                      <span className="text-green-300 font-bold">
                        {language === "id" ? "banyak nilai (data)" : language === "en" ? "count of values" : "データ数"}
                      </span>
                    </p>
                  </div>
                  <BlockMath math="\bar{x} = \frac{x_1 + x_2 + x_3 + \cdots + x_n}{n} = \frac{\sum_{i=1}^{n} x_i}{n}" />
                  <p className="font-body text-xs text-white/50">
                    <InlineMath math="\bar{x}" /> = {t.mean} &nbsp;|&nbsp; <InlineMath math="x_i" /> = {language === "id" ? "nilai data ke-" : language === "en" ? "value at index " : "i番目のデータ値"}<InlineMath math="i" /> &nbsp;|&nbsp; <InlineMath math="n" /> = {language === "id" ? "banyak data" : language === "en" ? "data count" : "データ数"}
                  </p>
                </div>
              </div>

              {/* Illustration */}




            </div>
          </div>

          {/* SUB-BAB 2: TABEL DISTRIBUSI FREKUENSI */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep2" icon={<Target className="w-5 h-5" />} iconColor="text-blue-400"
              title={language === "id" ? "2. Rata-Rata pada Tabel Distribusi Frekuensi" : language === "en" ? "2. Mean from a Frequency Distribution Table" : "2. 度数分布表からの平均"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 space-y-3">

                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "id" ? <>Ketika data disajikan dalam <strong className="text-blue-300">tabel distribusi frekuensi data tunggal</strong>, setiap baris menunjukkan satu nilai data (<InlineMath math="x_i" />) beserta berapa kali nilai itu muncul (frekuensinya). Untuk menghitung rata-rata, kalikan setiap nilai dengan frekuensinya, jumlahkan semuanya, lalu bagi dengan total frekuensi.</>
                  : language === "en" ? <>When data is presented in a <strong className="text-blue-300">frequency distribution table</strong>, each row shows one data value (<InlineMath math="x_i" />) along with how many times it appears (its frequency). To calculate the mean, multiply each value by its frequency, sum everything up, then divide by the total frequency.</>
                  : <>データが<strong className="text-blue-300">度数分布表</strong>で提示されている場合、各行は1つのデータ値（<InlineMath math="x_i" />）とその出現回数（度数）を示します。平均を計算するには、各値にその度数を掛け、すべてを合計してから総度数で割ります。</>}
                </p>
                <div className="bg-slate-900/60 rounded-lg p-4 text-center space-y-2">
                  <p className="font-body text-xs text-white/50 mb-1">
                    {language === "id" ? "Rumus Rata-rata dari Tabel Distribusi Frekuensi" : language === "en" ? "Mean Formula from Frequency Distribution Table" : "度数分布表からの平均公式"}
                  </p>
                  <BlockMath math="\bar{x} = \frac{\sum f_i \cdot x_i}{\sum f_i}" />
                  <div className="grid grid-cols-3 gap-2 text-xs font-body mt-2">
                    {[
                      { sym: "f_i", label: language === "id" ? "frekuensi nilai ke-i" : language === "en" ? "frequency of value i" : "i番目の値の度数" },
                      { sym: "x_i", label: language === "id" ? "nilai data ke-i" : language === "en" ? "value at index i" : "i番目のデータ値" },
                      { sym: "\\sum f_i", label: language === "id" ? "total frekuensi (n)" : language === "en" ? "total frequency (n)" : "総度数 (n)" },
                    ].map(({ sym, label }) => (
                      <div key={sym} className="bg-blue-900/30 rounded p-2 text-center">
                        <p className="text-blue-300 font-bold"><InlineMath math={sym} /></p>
                        <p className="text-white/50">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Example table */}
              <div className="bg-slate-800/60 border border-blue-500/20 rounded-xl overflow-hidden">
                <div className="bg-blue-800/30 px-4 py-2">
                  <p className="font-body text-xs font-bold text-blue-200 uppercase tracking-wide">
                    📋 {language === "id" ? "Contoh Tabel Distribusi Frekuensi Nilai Ulangan 40 Siswa" : language === "en" ? "Example: Frequency Distribution Table — Scores of 40 Students" : "例：40人の生徒の点数の度数分布表"}
                  </p>
                </div>
                <div className="p-3 overflow-x-auto">
                  <table className="w-full text-xs font-body">
                    <thead>
                      <tr className="bg-slate-700/40">
                        <th className="px-2 py-2 text-left text-blue-300 font-bold">
                          {language === "id" ? "Nilai (xᵢ)" : language === "en" ? "Score (xᵢ)" : "点数 (xᵢ)"}
                        </th>
                        <th className="px-2 py-2 text-center text-white/70">
                          {language === "id" ? "Frekuensi (fᵢ)" : language === "en" ? "Frequency (fᵢ)" : "度数 (fᵢ)"}
                        </th>
                        <th className="px-2 py-2 text-center text-white/70">fᵢ · xᵢ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/30">
                      {[["60","4","240"],["70","8","560"],["75","12","900"],["80","10","800"],["90","6","540"]].map(([x,f,fx]) => (
                        <tr key={x} className="hover:bg-slate-700/20">
                          <td className="px-2 py-2 text-white font-semibold">{x}</td>
                          <td className="px-2 py-2 text-center text-green-300">{f}</td>
                          <td className="px-2 py-2 text-center text-cyan-300">{fx}</td>
                        </tr>
                      ))}
                      <tr className="bg-slate-700/30 border-t border-slate-500/50">
                        <td className="px-2 py-2 text-white font-bold">{t.total}</td>
                        <td className="px-2 py-2 text-center text-green-400 font-bold">40</td>
                        <td className="px-2 py-2 text-center text-cyan-400 font-bold">3.040</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="px-4 pb-3">
                  <div className="bg-slate-900/60 rounded-lg p-3">
                    <BlockMath math="\bar{x} = \frac{3040}{40} = 76" />
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "id" ? <><strong>Tips:</strong> Tabel distribusi frekuensi data tunggal cocok digunakan saat banyak nilai yang <em>sama</em> muncul berulang kali — lebih ringkas daripada menulis satu per satu!</>
                  : language === "en" ? <><strong>Tip:</strong> A frequency distribution table is best used when many <em>identical</em> values appear repeatedly — more concise than listing them one by one!</>
                  : <><strong>ヒント：</strong>度数分布表は、同じ値が繰り返し現れる場合に最も適しています — 1つ1つ列挙するよりも簡潔です！</>}
                </p>
              </div>
            </div>
          </div>

          {/* SUB-BAB 3: RATA-RATA DARI DIAGRAM BATANG */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep3" icon={<Target className="w-5 h-5" />} iconColor="text-purple-400"
              title={language === "id" ? "3. Rata-Rata pada Diagram Batang" : language === "en" ? "3. Mean from a Bar Chart" : "3. 棒グラフからの平均"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 space-y-3">

                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "id" ? <>Kadang data disajikan dalam <strong className="text-purple-300">diagram batang</strong>, bukan tabel. Untuk menghitung rata-rata, kamu perlu terlebih dahulu <em>membaca nilai dan frekuensi</em> dari tiap batang, lalu menerapkan rumus rata-rata seperti biasa.</>
                  : language === "en" ? <>Sometimes data is presented in a <strong className="text-purple-300">bar chart</strong> rather than a table. To calculate the mean, you first need to <em>read the value and frequency</em> from each bar, then apply the mean formula as usual.</>
                  : <>データが表ではなく<strong className="text-purple-300">棒グラフ</strong>で提示されることもあります。平均を計算するには、まず各棒から<em>値と度数を読み取り</em>、通常通り平均公式を適用します。</>}
                </p>
                <div className="bg-purple-900/20 border border-purple-500/20 rounded-lg p-3">
                  <p className="font-body text-xs text-purple-200 space-y-1">
                    <strong>{language === "id" ? "Langkah-langkah:" : language === "en" ? "Steps:" : "手順："}</strong><br />
                    {language === "id" ? <>1. Baca setiap nilai kategori pada sumbu X<br />2. Baca tinggi batang (frekuensi) pada sumbu Y<br />3. Kalikan nilai × frekuensi untuk setiap batang<br />4. Jumlahkan semua hasil perkalian dan bagi dengan total frekuensi</>
                    : language === "en" ? <>1. Read each category value on the X-axis<br />2. Read the bar height (frequency) on the Y-axis<br />3. Multiply value × frequency for each bar<br />4. Sum all products and divide by total frequency</>
                    : <>1. X軸の各カテゴリー値を読む<br />2. Y軸の棒の高さ（度数）を読む<br />3. 各棒の値 × 度数を計算する<br />4. すべての積を合計して総度数で割る</>}
                  </p>
                </div>
              </div>

              {/* Bar chart example */}
              <div className="bg-slate-800/60 border border-purple-500/20 rounded-xl overflow-hidden">
                <div className="bg-purple-800/30 px-4 py-2">
                  <p className="font-body text-xs font-bold text-purple-200 uppercase tracking-wide">
                    📊 {language === "id" ? "Contoh Diagram Batang: Nilai Ujian Siswa" : language === "en" ? "Example Bar Chart: Student Exam Scores" : "例：棒グラフ — 生徒の試験点数"}
                  </p>
                </div>
                <div className="p-4">
                  <div className="relative h-40 flex items-end gap-4 px-8 pb-7">
                    <div className="absolute left-0 top-0 h-full flex flex-col justify-between pb-7 pt-2">
                      {[20,15,10,5,0].map(v => <span key={v} className="text-white/30 text-xs font-body">{v}</span>)}
                    </div>
                    <div className="absolute left-7 right-2 top-2 bottom-7">
                      {[0,1,2,3,4].map(i => <div key={i} className="absolute w-full border-t border-slate-700/30" style={{ top: `${(i/4)*100}%` }} />)}
                    </div>
                    {[{val:"60",f:5,color:"bg-red-500"},{val:"70",f:12,color:"bg-yellow-500"},{val:"80",f:18,color:"bg-green-500"},{val:"90",f:10,color:"bg-blue-500"},{val:"100",f:5,color:"bg-purple-500"}].map(({ val, f, color }) => (
                      <div key={val} className="flex flex-col items-center gap-1 flex-1 ml-7">
                        <span className="text-white/60 text-xs font-body">{f}</span>
                        <div className={`w-full ${color} rounded-t-sm`} style={{ height: `${(f / 20) * 120}px` }} />
                        <span className="text-white/40 text-xs font-body absolute bottom-0">{val}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 bg-slate-900/50 rounded-lg p-3">
                    <BlockMath math="\bar{x} = \frac{(60\times5)+(70\times12)+(80\times18)+(90\times10)+(100\times5)}{5+12+18+10+5}" />
                    <BlockMath math="= \frac{300+840+1440+900+500}{50} = \frac{3980}{50} = 79{,}6" />
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "id" ? <><strong>Tips:</strong> Saat membaca diagram batang, pastikan kamu membaca tinggi batang dengan teliti. Kalau tingginya di antara dua angka skala, perkirakan nilainya secara proporsional.</>
                  : language === "en" ? <><strong>Tip:</strong> When reading a bar chart, make sure you read the bar height carefully. If the height falls between two scale numbers, estimate the value proportionally.</>
                  : <><strong>ヒント：</strong>棒グラフを読む際は、棒の高さを注意深く読んでください。高さが2つの目盛りの間にある場合は、比例的に値を推定しましょう。</>}
                </p>
              </div>
            </div>
          </div>

          {/* SUB-BAB 4: RATA-RATA GABUNGAN DATA BARU MASUK */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep4" icon={<Target className="w-5 h-5" />} iconColor="text-cyan-400"
              title={language === "id" ? "4. Rata-Rata Gabungan — Data Baru Masuk" : language === "en" ? "4. Combined Mean — Adding New Data" : "4. 合成平均 — 新しいデータの追加"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 space-y-3">

                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "id" ? <>Dalam kehidupan nyata, data sering bertambah — misalnya ada siswa baru masuk kelas. Daripada menghitung ulang dari awal, kita gunakan <strong className="text-cyan-300">rumus rata-rata gabungan</strong> yang efisien.</>
                  : language === "en" ? <>In real life, data often grows — for example, new students join a class. Instead of recalculating from scratch, we use the efficient <strong className="text-cyan-300">combined mean formula</strong>.</>
                  : <>現実には、データが増えることがよくあります — 例えば、クラスに新しい生徒が加わる場合。最初から再計算する代わりに、効率的な<strong className="text-cyan-300">合成平均公式</strong>を使います。</>}
                </p>
                <div className="bg-slate-900/60 rounded-lg p-4 space-y-3">
                  <p className="font-body text-xs text-white/50 text-center mb-1">
                    {language === "id" ? "Rumus Rata-rata Gabungan (Penggabungan Dua Kelompok)" : language === "en" ? "Combined Mean Formula (Two Groups)" : "合成平均公式（2グループ）"}
                  </p>
                  <BlockMath math="\bar{x}_{\text{combined}} = \frac{n_1 \cdot \bar{x}_1 + n_2 \cdot \bar{x}_2}{n_1 + n_2}" />
                  <div className="grid grid-cols-2 gap-2 text-xs font-body">
                    <div className="bg-cyan-900/30 rounded p-2">
                      <p className="text-cyan-300 font-bold"><InlineMath math="n_1, \bar{x}_1" /></p>
                      <p className="text-white/50">
                        {language === "id" ? "banyak data & rata-rata kelompok lama" : language === "en" ? "count & mean of old group" : "既存グループのデータ数と平均"}
                      </p>
                    </div>
                    <div className="bg-cyan-900/30 rounded p-2">
                      <p className="text-cyan-300 font-bold"><InlineMath math="n_2, \bar{x}_2" /></p>
                      <p className="text-white/50">
                        {language === "id" ? "banyak data & rata-rata kelompok baru" : language === "en" ? "count & mean of new group" : "新グループのデータ数と平均"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Visual illustration */}
                <div className="bg-slate-800/60 border border-cyan-500/20 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-slate-300 mb-3 uppercase tracking-wide">
                    🔗 {language === "id" ? "Ilustrasi Penggabungan Data" : language === "en" ? "Data Combination Illustration" : "データ結合のイラスト"}
                  </p>
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <div className="bg-cyan-900/40 border border-cyan-500/40 rounded-xl p-3 text-center">
                      <p className="text-xs text-cyan-300 font-bold">
                        {language === "id" ? "Kelompok Lama" : language === "en" ? "Old Group" : "既存グループ"}
                      </p>
                      <p className="text-white text-sm font-bold"><InlineMath math="n_1 = 30, \; \bar{x}_1 = 75" /></p>
                    </div>
                    <div className="text-primary text-2xl font-bold">+</div>
                    <div className="bg-green-900/40 border border-green-500/40 rounded-xl p-3 text-center">
                      <p className="text-xs text-green-300 font-bold">
                        {language === "id" ? "Kelompok Baru" : language === "en" ? "New Group" : "新グループ"}
                      </p>
                      <p className="text-white text-sm font-bold"><InlineMath math="n_2 = 10, \; \bar{x}_2 = 85" /></p>
                    </div>
                    <div className="text-primary text-2xl font-bold">=</div>
                    <div className="bg-yellow-900/40 border-2 border-yellow-500/60 rounded-xl p-3 text-center">
                      <p className="text-xs text-yellow-300 font-bold">
                        {language === "id" ? "Gabungan" : language === "en" ? "Combined" : "合成"}
                      </p>
                      <p className="text-yellow-200 text-sm font-bold"><InlineMath math="\bar{x} = \frac{30(75)+10(85)}{40} = 77{,}5" /></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "id" ? <><strong>Perhatikan:</strong> Rata-rata gabungan sama dengan rata-rata sederhana dari kedua rata-rata kelompok (<InlineMath math="\frac{\bar{x}_1 + \bar{x}_2}{2}" />) jika <InlineMath math="n_1 = n_2" /> atau kedua rata-rata kelompok sama. Selain kondisi itu, gunakan rumus rata-rata berbobot dengan <InlineMath math="n_1" /> dan <InlineMath math="n_2" />.</>
                  : language === "en" ? <><strong>Note:</strong> The combined mean equals the simple average of the two group means (<InlineMath math="\frac{\bar{x}_1 + \bar{x}_2}{2}" />) if <InlineMath math="n_1 = n_2" /> or if the two group means are equal. Otherwise, use the weighted mean formula with <InlineMath math="n_1" /> and <InlineMath math="n_2" />.</>
                  : <><strong>注意：</strong>合成平均は、<InlineMath math="n_1 = n_2" />の場合、または2つのグループ平均が等しい場合に、2つの平均の単純平均（<InlineMath math="\frac{\bar{x}_1 + \bar{x}_2}{2}" />）と一致します。それ以外の場合は、<InlineMath math="n_1" />と<InlineMath math="n_2" />を用いた加重平均の公式を使いましょう。</>}
                </p>
              </div>
            </div>
          </div>

          {/* SUB-BAB 5: DATA LAMA KELUAR */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep5" icon={<Target className="w-5 h-5" />} iconColor="text-orange-400"
              title={language === "id" ? "5. Rata-Rata Gabungan — Data Lama Keluar" : language === "en" ? "5. Mean After Data is Removed" : "5. データが除外された後の平均"} />
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4 space-y-3">

                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {language === "id" ? "Sebaliknya, kadang ada data yang keluar/dihapus dari kumpulan data — misalnya ada siswa yang pindah sekolah. Untuk menghitung rata-rata setelah data dikeluarkan, gunakan pendekatan kebalikan dari penggabungan."
                  : language === "en" ? "Conversely, sometimes data is removed from a dataset — for example, a student transfers schools. To calculate the mean after data is removed, use the reverse approach of combination."
                  : "逆に、データセットからデータが除外されることがあります — 例えば、生徒が転校する場合。データが除外された後の平均を計算するには、結合の逆のアプローチを使います。"}
                </p>
                <div className="bg-slate-900/60 rounded-lg p-4 space-y-2">
                  <p className="font-body text-xs text-white/50 text-center mb-1">
                    {language === "id" ? "Rumus Setelah Data Dikeluarkan" : language === "en" ? "Formula After Data is Removed" : "データ除外後の公式"}
                  </p>
                  <BlockMath math="\bar{x}_{\text{remaining}} = \frac{n_{\text{initial}} \cdot \bar{x}_{\text{initial}} - \sum x_{\text{removed}}}{n_{\text{initial}} - n_{\text{removed}}}" />
                  <p className="font-body text-xs text-white/50 text-center">
                    {language === "id" ? "atau jika yang keluar adalah satu kelompok dengan rata-rata tertentu:" : language === "en" ? "or if the removed data is a group with a known mean:" : "または、除外されたデータが既知の平均を持つグループの場合："}
                  </p>
                  <BlockMath math="\bar{x}_{\text{remaining}} = \frac{n_1 \bar{x}_1 - n_2 \bar{x}_2}{n_1 - n_2}" />
                </div>

                {/* Visual illustration */}
                <div className="bg-slate-800/60 border border-orange-500/20 rounded-xl p-4">
                  <p className="font-body text-xs font-bold text-slate-300 mb-3 uppercase tracking-wide">
                    🔀 {language === "id" ? "Ilustrasi Data Keluar" : language === "en" ? "Data Removal Illustration" : "データ除外のイラスト"}
                  </p>
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <div className="bg-orange-900/40 border border-orange-500/40 rounded-xl p-3 text-center">
                      <p className="text-xs text-orange-300 font-bold">
                        {language === "id" ? "Data Awal" : language === "en" ? "Initial Data" : "初期データ"}
                      </p>
                      <p className="text-white text-sm font-bold"><InlineMath math="n=40, \bar{x}=80" /></p>
                    </div>
                    <div className="text-red-400 text-2xl font-bold">−</div>
                    <div className="bg-red-900/40 border border-red-500/40 rounded-xl p-3 text-center">
                      <p className="text-xs text-red-300 font-bold">
                        {language === "id" ? "Data Keluar" : language === "en" ? "Removed Data" : "除外データ"}
                      </p>
                      <p className="text-white text-sm font-bold"><InlineMath math="n=5, \bar{x}=90" /></p>
                    </div>
                    <div className="text-primary text-2xl font-bold">=</div>
                    <div className="bg-yellow-900/40 border-2 border-yellow-500/60 rounded-xl p-3 text-center">
                      <p className="text-xs text-yellow-300 font-bold">
                        {language === "id" ? "Data Sisa" : language === "en" ? "Remaining Data" : "残りデータ"}
                      </p>
                      <p className="text-yellow-200 text-sm font-bold"><InlineMath math="\bar{x} = \frac{40(80)-5(90)}{35} \approx 78{,}6" /></p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="font-body text-sm text-yellow-200">
                  {language === "id" ? <><strong>Logikanya:</strong> Total nilai semua data = rata-rata × banyak data. Kalau ada data yang keluar, kurangi total dengan nilai data yang keluar, lalu bagi dengan banyak data yang tersisa.</>
                  : language === "en" ? <><strong>The logic:</strong> Total of all data = mean × count. If some data is removed, subtract the removed total from the overall total, then divide by the remaining count.</>
                  : <><strong>論理：</strong>すべてのデータの合計 = 平均 × データ数。データが除外される場合、全体の合計から除外された合計を引き、残りのデータ数で割ります。</>}
                </p>
              </div>
            </div>
          </div>

        </div>




      </div>
    </div>
  );
};

export default UkuranPemusatanMateri;
