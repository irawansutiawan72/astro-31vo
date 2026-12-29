import { pickLang } from "@/lib/pickLang";
import React, { useState } from "react";
import { ChevronDown, ChevronUp, Lightbulb, Target, FlaskConical } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";

const PeluangEmpirikPage = () => {
  const { language } = useLanguage();
  const [expandedSections, setExpandedSections] = useState<string[]>([
    "intro", "konsep1", "contoh1", "rangkuman",
  ]);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  /* ── translations ── */
  const t = pickLang({
    id: {
      title: "PELUANG EMPIRIK & FREKUENSI RELATIF",
      subtitle: "Peluang Berbasis Data Nyata dari Percobaan",
      breadcrumb: "Kelas 9 · Peluang · Materi Matematika",
      imgAlt: "Melempar koin – ilustrasi peluang empirik",
      sec1Title: "🌟 Apa Itu Peluang Empirik?",
      sec2Title: "📘 Rumus & Konsep Peluang Empirik",
      sec3Title: "📝 Contoh Soal & Pembahasan",
      sec4Title: "📋 Rangkuman",
      tip: "Tips",
      tipText: "Peluang empirik disebut juga peluang <em>relatif</em> atau peluang <em>statistik</em> karena berasal dari data statistik percobaan, bukan dari perhitungan teori murni.",
      // intro cards
      c1Term: "Peluang Empirik", c1Desc: "Peluang yang dihitung berdasarkan data hasil percobaan yang sudah dilakukan secara nyata.",
      c2Term: "Frekuensi Relatif", c2Desc: "Perbandingan antara frekuensi munculnya suatu kejadian dengan banyaknya seluruh percobaan.",
      c3Term: "Frekuensi (f)", c3Desc: "Banyaknya suatu kejadian muncul dalam percobaan yang dilakukan berulang kali.",
      c4Term: "Banyak Percobaan (n)", c4Desc: "Total berapa kali percobaan dilakukan. Semakin besar n, semakin akurat nilai peluang empiriknya.",
      introBody: "Pernah iseng melempar koin 100 kali dan mencatat hasilnya? Dari percobaan nyata itulah lahir konsep",
      introBody2: "Berbeda dengan peluang yang dihitung dari teori, peluang empirik berangkat dari",
      introBody3: "data hasil percobaan sungguhan",
      introBody4: "Semakin banyak percobaan yang dilakukan, semakin dekat nilai peluang empirik mendekati nilai sebenarnya!",
      // konsep
      intisariLabel: "🎯 Ringkasan Intisari",
      intisariText: "Peluang empirik suatu kejadian A adalah hasil bagi antara frekuensi kemunculan kejadian tersebut dengan total percobaan yang dilakukan. Nilai peluang selalu berada di antara 0 dan 1.",
      formulaLabel: "📐 Rumus Peluang Empirik",
      fPA: "Peluang kejadian A", ffA: "Frekuensi kejadian A muncul", fn: "Total banyak percobaan",
      propertiesTitle: "📌 Sifat-Sifat Peluang",
      prop1: "Nilai peluang selalu di antara 0 dan 1",
      prop2: "Kejadian mustahil (tidak mungkin terjadi)",
      prop3: "Kejadian pasti (selalu terjadi)",
      tableTitle: "🪙 Ilustrasi: Pelemparan Koin 40 Kali",
      tHead1: "Hasil", tHead2: "Frekuensi", tHead3: "Peluang Empirik",
      tR1c1: "🪙 Angka (A)", tR2c1: "🪙 Gambar (G)", tTotal: "Total",
      tR1c3: "23/40 = 0,575", tR2c3: "17/40 = 0,425", tTotalc3: "1,000",
      tableTip: "💡 Secara teori, peluang muncul Angka = 0,5. Dari percobaan ini diperoleh 0,575 — <strong>semakin banyak percobaan, nilainya akan makin mendekati 0,5</strong>.",
      // contoh soal badges
      bMudah: "MUDAH", bSedang: "SEDANG",
      soal: "Soal", pembahasan: "✅ Pembahasan", diketahui: "Diketahui:",
      contohSoalPembahasan: "Contoh Soal dan Pembahasan",
      // soal 1
      s1q: "Sebuah dadu dilempar sebanyak 50 kali. Mata dadu 4 muncul sebanyak 8 kali. Tentukan peluang empirik muncul mata dadu 4!",
      s1d1: "Total percobaan:", s1d2: "Frekuensi muncul mata 4:",
      s1guide: "Gunakan rumus peluang empirik:",
      s1key: "🔑 Peluang empirik muncul mata dadu 4 adalah",
      s1keyOr: "atau",
      // soal 2
      s2q: "Dari 200 kali pelemparan koin, diperoleh hasil Angka sebanyak 94 kali dan Gambar sebanyak 106 kali. Hitunglah:\na. Peluang empirik muncul Angka\nb. Peluang empirik muncul Gambar\nc. Apakah jumlah keduanya sama dengan 1?",
      s2given: "Diketahui:",
      s2a: "a. Peluang empirik Angka:", s2b: "b. Peluang empirik Gambar:", s2c: "c. Jumlah keduanya:",
      s2tip: "💡 Jumlah seluruh peluang kejadian yang mungkin dalam satu percobaan selalu sama dengan 1. Ini berlaku untuk peluang empirik maupun teoretik!",
      // soal 3
      s3q: "Sebuah pabrik memproduksi 1.200 lampu. Setelah diuji kualitas, diperoleh data sebagai berikut: 36 lampu cacat, sisanya tidak cacat.\na. Tentukan peluang empirik terambilnya lampu cacat jika diambil satu secara acak.\nb. Tentukan peluang empirik terambilnya lampu tidak cacat.\nc. Jika pabrik memproduksi 5.000 lampu lagi, berapa lampu yang diperkirakan cacat?",
      s3d1: "Total lampu:", s3d2: "Lampu cacat:", s3d3: "Lampu tidak cacat:",
      s3a: "a. Peluang empirik lampu cacat:", s3b: "b. Peluang empirik lampu tidak cacat:",
      s3c: "c. Perkiraan lampu cacat dari 5.000 lampu:", s3cnote: "Gunakan peluang empirik sebagai dasar estimasi:",
      s3tip: "⚠️ Peluang empirik bisa digunakan untuk memperkirakan (memprediksi) kejadian di masa depan — itulah kegunaannya dalam dunia nyata seperti industri, kesehatan, dan bisnis!",
      // rangkuman
      rp1: "Peluang empirik dihitung dari data percobaan nyata, bukan dari teori.",
      rp2: "Rumus: P(A) = f/n, dengan f = frekuensi kejadian dan n = total percobaan.",
      rp3: "Nilai peluang selalu antara 0 dan 1: 0 ≤ P(A) ≤ 1.",
      rp4: "Semakin banyak percobaan dilakukan, nilai peluang empirik makin mendekati nilai peluang teoretik.",
      rp5: "Peluang empirik dapat digunakan untuk memprediksi kejadian di masa depan.",
      backBtn: "← Kembali ke Menu Peluang",
    },
    en: {
      title: "EMPIRICAL PROBABILITY & RELATIVE FREQUENCY",
      subtitle: "Probability Based on Real Experimental Data",
      breadcrumb: "Grade 9 · Probability · Mathematics",
      imgAlt: "Coin toss – empirical probability illustration",
      sec1Title: "🌟 What Is Empirical Probability?",
      sec2Title: "📘 Formula & Concept of Empirical Probability",
      sec3Title: "📝 Worked Examples",
      sec4Title: "📋 Summary",
      tip: "Tip",
      tipText: "Empirical probability is also called <em>relative</em> or <em>statistical</em> probability because it comes from statistical experimental data, not pure theoretical calculation.",
      c1Term: "Empirical Probability", c1Desc: "Probability calculated based on the results of actual experiments conducted.",
      c2Term: "Relative Frequency", c2Desc: "The ratio of the frequency of an event occurring to the total number of trials.",
      c3Term: "Frequency (f)", c3Desc: "The number of times an event occurs in repeated trials.",
      c4Term: "Number of Trials (n)", c4Desc: "The total number of times the experiment is conducted. The larger n, the more accurate the empirical probability.",
      introBody: "Have you ever tossed a coin 100 times and recorded the results? That real experiment is where the concept of",
      introBody2: "comes from. Unlike probability calculated from theory, empirical probability starts from",
      introBody3: "actual experimental result data",
      introBody4: "The more trials conducted, the closer the empirical probability approaches the true value!",
      intisariLabel: "🎯 Key Summary",
      intisariText: "The empirical probability of an event A is the quotient of the frequency of that event's occurrence and the total number of trials. Probability values always lie between 0 and 1.",
      formulaLabel: "📐 Empirical Probability Formula",
      fPA: "Probability of event A", ffA: "Frequency of event A occurring", fn: "Total number of trials",
      propertiesTitle: "📌 Properties of Probability",
      prop1: "Probability value always between 0 and 1",
      prop2: "Impossible event (cannot occur)",
      prop3: "Certain event (always occurs)",
      tableTitle: "🪙 Illustration: 40 Coin Tosses",
      tHead1: "Outcome", tHead2: "Frequency", tHead3: "Empirical Probability",
      tR1c1: "🪙 Heads (H)", tR2c1: "🪙 Tails (T)", tTotal: "Total",
      tR1c3: "23/40 = 0.575", tR2c3: "17/40 = 0.425", tTotalc3: "1.000",
      tableTip: "💡 Theoretically, the probability of Heads = 0.5. This experiment gave 0.575 — <strong>the more trials, the closer the value approaches 0.5</strong>.",
      bMudah: "EASY", bSedang: "MEDIUM",
      soal: "Problem", pembahasan: "✅ Solution", diketahui: "Given:",
      contohSoalPembahasan: "Example and Solution",
      s1q: "A die is rolled 50 times. Face 4 appears 8 times. Find the empirical probability of rolling face 4!",
      s1d1: "Total trials:", s1d2: "Frequency of face 4:",
      s1guide: "Use the empirical probability formula:",
      s1key: "🔑 The empirical probability of rolling face 4 is",
      s1keyOr: "or",
      s2q: "A coin is tossed 200 times. Heads appears 94 times and Tails 106 times. Calculate:\na. Empirical probability of Heads\nb. Empirical probability of Tails\nc. Does their sum equal 1?",
      s2given: "Given:",
      s2a: "a. Empirical probability of Heads:", s2b: "b. Empirical probability of Tails:", s2c: "c. Their sum:",
      s2tip: "💡 The sum of all possible outcome probabilities in a single experiment always equals 1. This applies to both empirical and theoretical probability!",
      s3q: "A factory produces 1,200 light bulbs. After quality testing, 36 bulbs are defective and the rest are good.\na. Find the empirical probability of drawing a defective bulb at random.\nb. Find the empirical probability of drawing a good bulb.\nc. If the factory produces another 5,000 bulbs, how many are expected to be defective?",
      s3d1: "Total bulbs:", s3d2: "Defective bulbs:", s3d3: "Good bulbs:",
      s3a: "a. Empirical probability of a defective bulb:", s3b: "b. Empirical probability of a good bulb:",
      s3c: "c. Expected defective bulbs out of 5,000:", s3cnote: "Use empirical probability as the basis for estimation:",
      s3tip: "⚠️ Empirical probability can be used to estimate (predict) future events — that is its utility in the real world such as industry, healthcare, and business!",
      rp1: "Empirical probability is calculated from real experimental data, not theory.",
      rp2: "Formula: P(A) = f/n, where f = frequency of the event and n = total trials.",
      rp3: "Probability values always lie between 0 and 1: 0 ≤ P(A) ≤ 1.",
      rp4: "The more trials conducted, the closer empirical probability gets to the theoretical value.",
      rp5: "Empirical probability can be used to predict future events.",
      backBtn: "← Back to Probability Menu",
    },
    ja: {
      title: "経験的確率と相対頻度",
      subtitle: "実験データに基づく確率",
      breadcrumb: "9年生 · 確率 · 数学",
      imgAlt: "コイン投げ – 経験的確率のイラスト",
      sec1Title: "🌟 経験的確率とは？",
      sec2Title: "📘 経験的確率の公式と概念",
      sec3Title: "📝 例題と解説",
      sec4Title: "📋 まとめ",
      tip: "ヒント",
      tipText: "経験的確率は、純粋な理論計算ではなく実験の統計データから得られるため、<em>相対</em>確率または<em>統計的</em>確率とも呼ばれます。",
      c1Term: "経験的確率", c1Desc: "実際の実験結果に基づいて計算される確率。",
      c2Term: "相対頻度", c2Desc: "ある事象が起こる頻度と全試行回数の比。",
      c3Term: "頻度 (f)", c3Desc: "繰り返し実験でその事象が起こる回数。",
      c4Term: "試行回数 (n)", c4Desc: "実験を行う合計回数。nが大きいほど、経験的確率はより正確になります。",
      introBody: "コインを100回投げて結果を記録したことはありますか？その実験から生まれた概念が",
      introBody2: "です。理論から計算する確率とは異なり、経験的確率は",
      introBody3: "実際の実験結果データ",
      introBody4: "から始まります。試行回数が多いほど、経験的確率は真の値に近づきます！",
      intisariLabel: "🎯 重要まとめ",
      intisariText: "事象Aの経験的確率は、その事象の出現頻度と総試行回数の商です。確率の値は常に0と1の間にあります。",
      formulaLabel: "📐 経験的確率の公式",
      fPA: "事象Aの確率", ffA: "事象Aの出現頻度", fn: "総試行回数",
      propertiesTitle: "📌 確率の性質",
      prop1: "確率の値は常に0と1の間",
      prop2: "不可能事象（絶対に起こらない）",
      prop3: "確実事象（必ず起こる）",
      tableTitle: "🪙 イラスト：コイン投げ40回",
      tHead1: "結果", tHead2: "頻度", tHead3: "経験的確率",
      tR1c1: "🪙 表 (H)", tR2c1: "🪙 裏 (T)", tTotal: "合計",
      tR1c3: "23/40 = 0.575", tR2c3: "17/40 = 0.425", tTotalc3: "1.000",
      tableTip: "💡 理論的には、表が出る確率 = 0.5です。この実験では0.575が得られました — <strong>試行回数が多いほど、0.5に近づきます</strong>。",
      bMudah: "やさしい", bSedang: "ふつう",
      soal: "問題", pembahasan: "✅ 解説", diketahui: "既知：",
      contohSoalPembahasan: "例題と解説",
      s1q: "サイコロを50回振ります。4の目が8回出ます。4の目が出る経験的確率を求めなさい。",
      s1d1: "総試行回数：", s1d2: "4の目の頻度：",
      s1guide: "経験的確率の公式を使います：",
      s1key: "🔑 4の目が出る経験的確率は",
      s1keyOr: "または",
      s2q: "コインを200回投げた結果、表が94回、裏が106回出ました。求めなさい：\na. 表が出る経験的確率\nb. 裏が出る経験的確率\nc. 両者の和は1に等しいか？",
      s2given: "既知：",
      s2a: "a. 表の経験的確率：", s2b: "b. 裏の経験的確率：", s2c: "c. 両者の和：",
      s2tip: "💡 一つの実験における全事象の確率の和は常に1です。これは経験的確率にも理論的確率にも適用されます！",
      s3q: "ある工場が電球を1,200個生産しました。品質検査後、36個が不良品で残りは良品でした。\na. 1個をランダムに取り出したとき、不良品を取り出す経験的確率を求めなさい。\nb. 良品を取り出す経験的確率を求めなさい。\nc. この工場がさらに5,000個生産する場合、不良品は何個と予測されますか？",
      s3d1: "電球合計：", s3d2: "不良品：", s3d3: "良品：",
      s3a: "a. 不良品の経験的確率：", s3b: "b. 良品の経験的確率：",
      s3c: "c. 5,000個中の不良品予測数：", s3cnote: "経験的確率を推定の基礎として使用します：",
      s3tip: "⚠️ 経験的確率は将来の事象を推定（予測）するために使用できます — これが産業、医療、ビジネスなどの現実世界での有用性です！",
      rp1: "経験的確率は理論ではなく、実際の実験データから計算されます。",
      rp2: "公式：P(A) = f/n、ここでf = 事象の頻度、n = 総試行回数。",
      rp3: "確率の値は常に0と1の間：0 ≤ P(A) ≤ 1。",
      rp4: "試行回数が増えるほど、経験的確率は理論的確率に近づきます。",
      rp5: "経験的確率は将来の事象を予測するために使用できます。",
      backBtn: "← 確率メニューへ戻る",
    },
  "ms-MY": {
      title: "KEBARANGKALIAN EMPIRIK & KEKERAPAN RELATIF",
      subtitle: "Kebarangkalian Berdasarkan Data Eksperimen Sebenar",
      breadcrumb: "Gred 9 · Kebarangkalian · Matematik",
      imgAlt: "Lambungan syiling – ilustrasi kebarangkalian empirik",
      sec1Title: "🌟 Apakah Kebarangkalian Empirik?",
      sec2Title: "📘 Rumus & Konsep Kebarangkalian Empirik",
      sec3Title: "📝 Contoh Berperingkat",
      sec4Title: "📋 Rumusan",
      tip: "Petua",
      tipText: "Kebarangkalian empirik juga dipanggil kebarangkalian <em>relatif</em> atau <em>statistik</em> kerana ia diperoleh daripada data eksperimen statistik, bukan pengiraan teori semata-mata.",
      c1Term: "Kebarangkalian Empirik", c1Desc: "Kebarangkalian yang dikira berdasarkan keputusan eksperimen sebenar yang dijalankan.",
      c2Term: "Kekerapan Relatif", c2Desc: "Nisbah kekerapan berlakunya suatu peristiwa kepada jumlah percubaan.",
      c3Term: "Kekerapan (f)", c3Desc: "Bilangan kali suatu peristiwa berlaku dalam percubaan yang berulang.",
      c4Term: "Bilangan Percubaan (n)", c4Desc: "Jumlah bilangan kali eksperimen dijalankan. Semakin besar n, semakin tepat kebarangkalian empirik.",
      introBody: "Pernahkah anda melambung syiling 100 kali dan mencatat keputusannya? Eksperimen sebenar itulah asal konsep",
      introBody2: "ini. Tidak seperti kebarangkalian yang dikira daripada teori, kebarangkalian empirik bermula daripada",
      introBody3: "data keputusan eksperimen sebenar",
      introBody4: "Semakin banyak percubaan dijalankan, semakin hampir kebarangkalian empirik dengan nilai yang sebenar!",
      intisariLabel: "🎯 Ringkasan Utama",
      intisariText: "Kebarangkalian empirik bagi peristiwa A ialah hasil bahagi kekerapan berlakunya peristiwa itu dengan jumlah percubaan. Nilai kebarangkalian sentiasa terletak antara 0 dengan 1.",
      formulaLabel: "📐 Rumus Kebarangkalian Empirik",
      fPA: "Kebarangkalian peristiwa A", ffA: "Kekerapan peristiwa A berlaku", fn: "Jumlah bilangan percubaan",
      propertiesTitle: "📌 Sifat Kebarangkalian",
      prop1: "Nilai kebarangkalian sentiasa antara 0 dengan 1",
      prop2: "Peristiwa mustahil (tidak boleh berlaku)",
      prop3: "Peristiwa pasti (sentiasa berlaku)",
      tableTitle: "🪙 Ilustrasi: 40 Kali Lambungan Syiling",
      tHead1: "Kesudahan", tHead2: "Kekerapan", tHead3: "Kebarangkalian Empirik",
      tR1c1: "🪙 Kepala (H)", tR2c1: "🪙 Ekor (T)", tTotal: "Jumlah",
      tR1c3: "23/40 = 0.575", tR2c3: "17/40 = 0.425", tTotalc3: "1.000",
      tableTip: "💡 Secara teori, kebarangkalian mendapat Kepala = 0.5. Eksperimen ini memberikan 0.575 — <strong>semakin banyak percubaan, semakin hampir nilainya kepada 0.5</strong>.",
      bMudah: "EASY", bSedang: "MEDIUM",
      soal: "Soalan", pembahasan: "✅ Penyelesaian", diketahui: "Given:",
      contohSoalPembahasan: "Contoh Soalan dan Penyelesaian",
      s1q: "Sebiji dadu digolek 50 kali. Muka 4 muncul sebanyak 8 kali. Cari kebarangkalian empirik mendapat muka 4!",
      s1d1: "Jumlah percubaan:", s1d2: "Kekerapan muka 4:",
      s1guide: "Gunakan rumus kebarangkalian empirik:",
      s1key: "🔑 Kebarangkalian empirik mendapat muka 4 ialah",
      s1keyOr: "or",
      s2q: "Sekeping syiling dilambung 200 kali. Kepala muncul 94 kali dan Ekor 106 kali. Hitung:\na. Kebarangkalian empirik Kepala\nb. Kebarangkalian empirik Ekor\nc. Adakah hasil tambah kedua-duanya sama dengan 1?",
      s2given: "Given:",
      s2a: "a. Kebarangkalian empirik Kepala:", s2b: "b. Kebarangkalian empirik Ekor:", s2c: "c. Hasil tambah kedua-duanya:",
      s2tip: "💡 Hasil tambah kebarangkalian semua kesudahan yang mungkin dalam satu eksperimen sentiasa sama dengan 1. Ini benar bagi kebarangkalian empirik dan teori!",
      s3q: "Sebuah kilang menghasilkan 1,200 biji mentol. Selepas ujian kualiti, 36 biji mentol didapati rosak dan selebihnya baik.\na. Cari kebarangkalian empirik memilih sebiji mentol rosak secara rawak.\nb. Cari kebarangkalian empirik memilih sebiji mentol baik.\nc. Jika kilang itu menghasilkan 5,000 biji mentol lagi, berapa biji yang dijangka rosak?",
      s3d1: "Jumlah mentol:", s3d2: "Mentol rosak:", s3d3: "Mentol baik:",
      s3a: "a. Kebarangkalian empirik mentol rosak:", s3b: "b. Kebarangkalian empirik mentol baik:",
      s3c: "c. Mentol rosak yang dijangka daripada 5,000 biji:", s3cnote: "Gunakan kebarangkalian empirik sebagai asas anggaran:",
      s3tip: "⚠️ Kebarangkalian empirik boleh digunakan untuk menganggar (meramal) peristiwa pada masa depan — itulah kegunaannya dalam dunia sebenar seperti industri, penjagaan kesihatan dan perniagaan!",
      rp1: "Kebarangkalian empirik dikira daripada data eksperimen sebenar, bukan teori.",
      rp2: "Rumus: P(A) = f/n, dengan f = kekerapan peristiwa dan n = jumlah percubaan.",
      rp3: "Nilai kebarangkalian sentiasa terletak antara 0 dengan 1: 0 ≤ P(A) ≤ 1.",
      rp4: "Semakin banyak percubaan dijalankan, semakin hampir kebarangkalian empirik dengan nilai teori.",
      rp5: "Kebarangkalian empirik boleh digunakan untuk meramal peristiwa pada masa depan.",
      backBtn: "← Kembali ke Menu Kebarangkalian",
    },
  "zh-CN": {
      title: "经验概率与相对频率",
      subtitle: "基于真实实验数据的概率",
      breadcrumb: "九年级 · 概率 · 数学",
      imgAlt: "抛硬币——经验概率示意图",
      sec1Title: "🌟 什么是经验概率?",
      sec2Title: "📘 经验概率的公式与概念",
      sec3Title: "📝 例题",
      sec4Title: "📋 总结",
      tip: "小提示",
      tipText: "经验概率也称为<em>相对</em>概率或<em>统计</em>概率,因为它来自统计实验数据,而不是纯粹的理论计算。",
      c1Term: "经验概率", c1Desc: "根据实际进行的实验结果计算出的概率。",
      c2Term: "相对频率", c2Desc: "事件发生的频数与试验总次数的比值。",
      c3Term: "频数 (f)", c3Desc: "在重复试验中某事件发生的次数。",
      c4Term: "试验次数 (n)", c4Desc: "实验进行的总次数。n 越大,经验概率就越准确。",
      introBody: "你有没有抛过100次硬币并记录结果?这个真实的实验,正是",
      introBody2: "这个概念的来源。与根据理论计算出的概率不同,经验概率从",
      introBody3: "实际实验结果的数据",
      introBody4: "出发。试验的次数越多,经验概率就越接近真实值!",
      intisariLabel: "🎯 重点总结",
      intisariText: "事件 A 的经验概率,等于该事件发生的频数与试验总次数之商。概率值总是介于 0 和 1 之间。",
      formulaLabel: "📐 经验概率公式",
      fPA: "事件 A 的概率", ffA: "事件 A 发生的频数", fn: "试验总次数",
      propertiesTitle: "📌 概率的性质",
      prop1: "概率值总是在 0 和 1 之间",
      prop2: "不可能事件(不会发生)",
      prop3: "必然事件(一定发生)",
      tableTitle: "🪙 示意:抛40次硬币",
      tHead1: "结果", tHead2: "频数", tHead3: "经验概率",
      tR1c1: "🪙 正面 (正)", tR2c1: "🪙 反面 (反)", tTotal: "合计",
      tR1c3: "23/40 = 0.575", tR2c3: "17/40 = 0.425", tTotalc3: "1.000",
      tableTip: "💡 理论上,出现正面的概率 = 0.5。这次实验得到 0.575 —— <strong>试验次数越多,这个值就越接近 0.5</strong>。",
      bMudah: "EASY", bSedang: "MEDIUM",
      soal: "题目", pembahasan: "✅ 解答", diketahui: "Given:",
      contohSoalPembahasan: "例题与解析",
      s1q: "一个骰子掷了50次,4点出现了8次。求掷出4点的经验概率!",
      s1d1: "试验总次数:", s1d2: "4点的频数:",
      s1guide: "使用经验概率公式:",
      s1key: "🔑 掷出4点的经验概率是",
      s1keyOr: "or",
      s2q: "一枚硬币抛了200次,正面出现94次,反面出现106次。计算:\na. 正面的经验概率\nb. 反面的经验概率\nc. 它们的和等于1吗?",
      s2given: "Given:",
      s2a: "a. 正面的经验概率:", s2b: "b. 反面的经验概率:", s2c: "c. 它们的和:",
      s2tip: "💡 在一次试验中,所有可能结果的概率之和总是等于1。这对经验概率和理论概率都成立!",
      s3q: "一家工厂生产了1,200个灯泡。经过质量检测,有36个灯泡是次品,其余是合格品。\na. 求随机抽取一个次品灯泡的经验概率。\nb. 求抽取一个合格灯泡的经验概率。\nc. 如果工厂再生产5,000个灯泡,预计有多少个是次品?",
      s3d1: "灯泡总数:", s3d2: "次品灯泡:", s3d3: "合格灯泡:",
      s3a: "a. 次品灯泡的经验概率:", s3b: "b. 合格灯泡的经验概率:",
      s3c: "c. 5,000个灯泡中预计的次品数:", s3cnote: "以经验概率作为估计的依据:",
      s3tip: "⚠️ 经验概率可以用来估计(预测)未来的事件——这正是它在现实世界中的用处,例如工业、医疗和商业!",
      rp1: "经验概率是根据真实的实验数据计算出来的,而不是靠理论。",
      rp2: "公式:P(A) = f/n,其中 f = 事件的频数,n = 试验总次数。",
      rp3: "概率值总是在 0 和 1 之间:0 ≤ P(A) ≤ 1。",
      rp4: "试验次数越多,经验概率就越接近理论值。",
      rp5: "经验概率可以用来预测未来的事件。",
      backBtn: "← 返回概率菜单",
    },
  "ru": {
      title: "ЭМПИРИЧЕСКАЯ ВЕРОЯТНОСТЬ И ОТНОСИТЕЛЬНАЯ ЧАСТОТА",
      subtitle: "Вероятность на основе реальных данных опыта",
      breadcrumb: "9 класс · Вероятность · Математика",
      imgAlt: "Бросание монеты – иллюстрация эмпирической вероятности",
      sec1Title: "🌟 Что такое эмпирическая вероятность?",
      sec2Title: "📘 Формула и понятие эмпирической вероятности",
      sec3Title: "📝 Разобранные примеры",
      sec4Title: "📋 Итоги",
      tip: "Подсказка",
      tipText: "Эмпирическую вероятность также называют <em>относительной</em> или <em>статистической</em> вероятностью, потому что она получается из статистических данных опыта, а не из чисто теоретических расчётов.",
      c1Term: "Эмпирическая вероятность", c1Desc: "Вероятность, вычисленная по результатам реально проведённых опытов.",
      c2Term: "Относительная частота", c2Desc: "Отношение частоты появления события к общему числу испытаний.",
      c3Term: "Частота (f)", c3Desc: "Число появлений события при повторных испытаниях.",
      c4Term: "Число испытаний (n)", c4Desc: "Общее число проведений опыта. Чем больше n, тем точнее эмпирическая вероятность.",
      introBody: "Приходилось ли вам подбрасывать монету 100 раз и записывать результаты? Именно из такого реального опыта родилось понятие",
      introBody2: "— оно появляется из реальных опытов. В отличие от вероятности, вычисленной по теории, эмпирическая вероятность исходит из",
      introBody3: "данных реального эксперимента",
      introBody4: "Чем больше проведено испытаний, тем ближе эмпирическая вероятность к истинному значению!",
      intisariLabel: "🎯 Главное",
      intisariText: "Эмпирическая вероятность события A — это частное от деления частоты появления этого события на общее число испытаний. Значения вероятности всегда лежат между 0 и 1.",
      formulaLabel: "📐 Формула эмпирической вероятности",
      fPA: "Вероятность события A", ffA: "Частота появления события A", fn: "Общее число испытаний",
      propertiesTitle: "📌 Свойства вероятности",
      prop1: "Значение вероятности всегда между 0 и 1",
      prop2: "Невозможное событие (не может наступить)",
      prop3: "Достоверное событие (наступает всегда)",
      tableTitle: "🪙 Иллюстрация: 40 бросаний монеты",
      tHead1: "Исход", tHead2: "Частота", tHead3: "Эмпирическая вероятность",
      tR1c1: "🪙 Орёл (О)", tR2c1: "🪙 Решка (Р)", tTotal: "Всего",
      tR1c3: "23/40 = 0.575", tR2c3: "17/40 = 0.425", tTotalc3: "1.000",
      tableTip: "💡 Теоретически вероятность выпадения орла = 0,5. В этом опыте получилось 0,575 — <strong>чем больше испытаний, тем ближе значение к 0,5</strong>.",
      bMudah: "EASY", bSedang: "MEDIUM",
      soal: "Задача", pembahasan: "✅ Решение", diketahui: "Given:",
      contohSoalPembahasan: "Пример и решение",
      s1q: "Кубик бросили 50 раз. Грань 4 выпала 8 раз. Найдите эмпирическую вероятность выпадения грани 4!",
      s1d1: "Всего испытаний:", s1d2: "Частота грани 4:",
      s1guide: "Используем формулу эмпирической вероятности:",
      s1key: "🔑 Эмпирическая вероятность выпадения грани 4 равна",
      s1keyOr: "or",
      s2q: "Монету подбросили 200 раз. Орёл выпал 94 раза, а решка — 106 раз. Вычислите:\nа. Эмпирическую вероятность орла\nб. Эмпирическую вероятность решки\nв. Равна ли их сумма 1?",
      s2given: "Given:",
      s2a: "а. Эмпирическая вероятность орла:", s2b: "б. Эмпирическая вероятность решки:", s2c: "в. Их сумма:",
      s2tip: "💡 Сумма вероятностей всех возможных исходов одного опыта всегда равна 1. Это верно и для эмпирической, и для теоретической вероятности!",
      s3q: "Завод выпускает 1 200 лампочек. После проверки качества 36 лампочек оказались бракованными, а остальные — годными.\nа. Найдите эмпирическую вероятность того, что наугад взятая лампочка бракованная.\nб. Найдите эмпирическую вероятность того, что лампочка годная.\nв. Если завод выпустит ещё 5 000 лампочек, сколько из них ожидаемо будут бракованными?",
      s3d1: "Всего лампочек:", s3d2: "Бракованных лампочек:", s3d3: "Годных лампочек:",
      s3a: "а. Эмпирическая вероятность бракованной лампочки:", s3b: "б. Эмпирическая вероятность годной лампочки:",
      s3c: "в. Ожидаемое число бракованных лампочек из 5 000:", s3cnote: "Используем эмпирическую вероятность как основу для оценки:",
      s3tip: "⚠️ Эмпирическую вероятность можно использовать для оценки (прогноза) будущих событий — в этом её польза в реальной жизни, например в промышленности, здравоохранении и бизнесе!",
      rp1: "Эмпирическая вероятность вычисляется по реальным данным опыта, а не по теории.",
      rp2: "Формула: P(A) = f/n, где f = частота события, а n = общее число испытаний.",
      rp3: "Значения вероятности всегда лежат между 0 и 1: 0 ≤ P(A) ≤ 1.",
      rp4: "Чем больше проведено испытаний, тем ближе эмпирическая вероятность к теоретическому значению.",
      rp5: "Эмпирическую вероятность можно использовать для прогнозирования будущих событий.",
      backBtn: "← Назад в меню «Вероятность»",
    },
  }, language);

  /* ── language-dependent KaTeX strings ── */
  const dc     = language === "ms-MY" ? "." : language === "zh-CN" ? "." : language === "ru" ? "." : language === "id" ? "{,}" : ".";       // decimal separator
  const th_sep = language === "ms-MY" ? "{,}" : language === "zh-CN" ? "{,}" : language === "ru" ? "{,}" : language === "id" ? "." : "{,}";       // thousands separator

  const pMata4  = language === "ms-MY" ? "P(\\text{muka 4})" : language === "zh-CN" ? "P(\\text{4点})" : language === "ru" ? "P(\\text{грань 4})" : language === "id" ? "P(\\text{mata 4})"    : language === "en" ? "P(\\text{face 4})"  : "P(\\text{4の目})";
  const fCacat  = language === "ms-MY" ? "f_{\\text{rosak}}" : language === "zh-CN" ? "f_{\\text{次品}}" : language === "ru" ? "f_{\\text{брак}}" : language === "id" ? "f_{\\text{cacat}}"       : language === "en" ? "f_{\\text{defective}}" : "f_{\\text{不良品}}";
  const fBaik   = language === "ms-MY" ? "f_{\\text{baik}}" : language === "zh-CN" ? "f_{\\text{合格品}}" : language === "ru" ? "f_{\\text{годн}}" : language === "id" ? "f_{\\text{baik}}"        : language === "en" ? "f_{\\text{good}}"      : "f_{\\text{良品}}";
  const pCacat  = language === "ms-MY" ? "P(\\text{rosak})" : language === "zh-CN" ? "P(\\text{次品})" : language === "ru" ? "P(\\text{брак})" : language === "id" ? "P(\\text{cacat})"        : language === "en" ? "P(\\text{defective})"  : "P(\\text{不良品})";
  const pBaik   = language === "ms-MY" ? "P(\\text{baik})" : language === "zh-CN" ? "P(\\text{合格品})" : language === "ru" ? "P(\\text{годн})" : language === "id" ? "P(\\text{baik})"         : language === "en" ? "P(\\text{good})"       : "P(\\text{良品})";
  const n1200   = language === "ms-MY" ? "1{,}200" : language === "zh-CN" ? "1{,}200" : language === "ru" ? "1{,}200" : language === "id" ? "1.200"  : "1{,}200";
  const n5000   = language === "ms-MY" ? "5{,}000" : language === "zh-CN" ? "5{,}000" : language === "ru" ? "5{,}000" : language === "id" ? "5.000"  : "5{,}000";
  const n1164   = language === "ms-MY" ? "1{,}164" : language === "zh-CN" ? "1{,}164" : language === "ru" ? "1{,}164" : language === "id" ? "1.164"  : "1{,}164";
  const lampu   = language === "ms-MY" ? "\\,\\mathrm{mentol}" : language === "zh-CN" ? "\\,\\mathrm{个灯泡}" : language === "ru" ? "\\,\\mathrm{ламп}" : language === "id" ? "\\,\\mathrm{lampu}" : language === "en" ? "\\,\\mathrm{bulbs}" : "\\,\\mathrm{個}";

  /* coin labels for Soal 2 (language-adaptive) */
  const coinA = language === "ms-MY" ? "H" : language === "zh-CN" ? "正" : language === "ru" ? "О" : language === "id" ? "A" : language === "en" ? "H" : "表";
  const coinG = language === "ms-MY" ? "T" : language === "zh-CN" ? "反" : language === "ru" ? "Р" : language === "id" ? "G" : language === "en" ? "T" : "裏";

  /* formula Soal 1 */
  const formulaS1 = `${pMata4} = \\frac{8}{50} = \\frac{4}{25} = 0${dc}16`;

  /* formula Soal 3 data bullets (InlineMath) */
  const fCacatEq = `${fCacat} = 36`;
  const fBaikEq  = `${fBaik} = ${n1200} - 36 = ${n1164}`;
  const formulaS3a = `${pCacat} = \\frac{36}{${n1200}} = \\frac{3}{100} = 0${dc}03`;
  const formulaS3b = `${pBaik}  = \\frac{${n1164}}{${n1200}} = \\frac{97}{100} = 0${dc}97`;
  const formulaS3c = `${pCacat} \\times ${n5000} = 0${dc}03 \\times ${n5000} = 150${lampu}`;

  /* ── helpers ── */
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

  /* ── definition cards ── */
  const defCards = [
    { term: t.c1Term, icon: "🔬", desc: t.c1Desc, color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
    { term: t.c2Term, icon: "📊", desc: t.c2Desc, color: "bg-green-900/40 border-green-500/40 text-green-300" },
    { term: t.c3Term, icon: "🔢", desc: t.c3Desc, color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
    { term: t.c4Term, icon: "🧮", desc: t.c4Desc, color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
  ];


  return (
    <div className="relative w-full">
      <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pb-4">
        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── PENGANTAR ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="intro" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title="" />
            {true && (
              <div className="px-5 pb-5 space-y-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {defCards.map(({ term, icon, desc, color }) => (
                    <div key={term} className={`border ${color} rounded-xl p-3`}>
                      <p className="font-display text-sm font-bold mb-1">{icon} {term}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{t.tip}:</strong>{" "}
                    <span dangerouslySetInnerHTML={{ __html: t.tipText }} />
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── KONSEP ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<FlaskConical className="w-5 h-5" />} iconColor="text-green-400" title={t.sec2Title} />
            {true && (
              <div className="px-5 pb-5 space-y-5">

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2">{t.intisariLabel}</p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">{t.intisariText}</p>
                </div>

                {/* Rumus Utama */}
                <div className="bg-slate-800/60 border border-cyan-500/30 rounded-xl p-4 space-y-3">
                  <p className="font-body text-xs font-bold text-cyan-300 uppercase tracking-wide">{t.formulaLabel}</p>
                  <BlockMath math="P(A) = \frac{f_A}{n}" />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-body">
                    <div className="bg-cyan-900/30 border border-cyan-500/20 rounded-lg p-2 text-center">
                      <p className="text-cyan-300 font-bold"><InlineMath math="P(A)" /></p>
                      <p className="text-white/60 mt-1">{t.fPA}</p>
                    </div>
                    <div className="bg-green-900/30 border border-green-500/20 rounded-lg p-2 text-center">
                      <p className="text-green-300 font-bold"><InlineMath math="f_A" /></p>
                      <p className="text-white/60 mt-1">{t.ffA}</p>
                    </div>
                    <div className="bg-violet-900/30 border border-violet-500/20 rounded-lg p-2 text-center">
                      <p className="text-violet-300 font-bold"><InlineMath math="n" /></p>
                      <p className="text-white/60 mt-1">{t.fn}</p>
                    </div>
                  </div>
                </div>

                {/* Sifat */}
                <div className="space-y-2">
                  <p className="font-body text-sm font-bold text-white">{t.propertiesTitle}</p>
                  <div className="space-y-2 font-body text-sm">
                    {[
                      { sifat: t.prop1, rumus: "0 \\leq P(A) \\leq 1", color: "border-cyan-500/20" },
                      { sifat: t.prop2, rumus: "P(A) = 0",              color: "border-red-500/20" },
                      { sifat: t.prop3, rumus: "P(A) = 1",              color: "border-green-500/20" },
                    ].map(({ sifat, rumus, color }) => (
                      <div key={sifat} className={`bg-slate-800/40 border ${color} rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2`}>
                        <p className="text-white/70 flex-1">{sifat}</p>
                        <div className="shrink-0"><InlineMath math={rumus} /></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tabel Koin */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.tableTitle}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body border-collapse">
                      <thead>
                        <tr className="bg-cyan-900/50">
                          <th className="border border-cyan-500/30 px-3 py-2 text-cyan-200 text-left">{t.tHead1}</th>
                          <th className="border border-cyan-500/30 px-3 py-2 text-cyan-200 text-center">{t.tHead2} <InlineMath math="(f)" /></th>
                          <th className="border border-cyan-500/30 px-3 py-2 text-cyan-200 text-center">{t.tHead3} <InlineMath math="P(A)" /></th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          [t.tR1c1, "23", t.tR1c3],
                          [t.tR2c1, "17", t.tR2c3],
                          [t.tTotal, "40", t.tTotalc3],
                        ].map(([h, f, p], i) => (
                          <tr key={i} className={i === 2 ? "bg-cyan-900/20 font-bold" : i % 2 === 0 ? "bg-white/5" : ""}>
                            <td className="border border-white/10 px-3 py-2 text-white">{h}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-green-300">{f}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-cyan-300">{p}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-slate-800/40 border border-yellow-500/20 rounded-lg p-3">
                    <p className="font-body text-xs text-yellow-200">
                      <span dangerouslySetInnerHTML={{ __html: t.tableTip }} />
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ── CONTOH SOAL ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh1" icon={<Target className="w-5 h-5" />} iconColor="text-yellow-400" title="" />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                <div className="space-y-3">
                  <p className="font-body text-sm font-semibold text-white">{t.contohSoalPembahasan}</p>
                  <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90" style={{ whiteSpace: "pre-line" }}>{t.s3q}</p>
                  </div>
                  <div className="bg-slate-900/60 border border-red-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-red-300 uppercase">{t.pembahasan}</p>
                    <div className="bg-slate-800/50 rounded-lg px-4 py-2 text-sm font-body text-white/80 space-y-1">
                      <p>• {t.s3d1} <InlineMath math={`n = ${n1200}`} /></p>
                      <p>• {t.s3d2} <InlineMath math={fCacatEq} /></p>
                      <p>• {t.s3d3} <InlineMath math={fBaikEq} /></p>
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s3a}</p>
                      <BlockMath math={formulaS3a} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s3b}</p>
                      <BlockMath math={formulaS3b} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s3c}</p>
                      <p className="font-body text-xs text-white/60 mb-1">{t.s3cnote}</p>
                      <BlockMath math={formulaS3c} />
                    </div>
                    <div className="bg-red-900/20 border border-red-500/20 rounded p-2">
                      <p className="font-body text-xs text-red-300">{t.s3tip}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default PeluangEmpirikPage;
