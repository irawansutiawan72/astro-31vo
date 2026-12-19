import { pickLang } from "@/lib/pickLang";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, ChevronDown, ChevronUp, Lightbulb, Target, Calculator } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { RangkumanSection } from "@/components/RangkumanSection";
import { useLanguage } from "@/contexts/LanguageContext";

const PeluangTeoretikPage = () => {
  const navigate = useNavigate();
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
      title: "PELUANG TEORETIK",
      subtitle: "Peluang Berdasarkan Penalaran Logis & Matematika",
      breadcrumb: "Kelas 9 · Peluang · Materi Matematika",
      sec1Title: "🌟 Apa Itu Peluang Teoretik?",
      sec2Title: "📘 Rumus & Konsep Peluang Teoretik",
      sec3Title: "📝 Contoh Soal & Pembahasan",
      sec4Title: "📋 Rangkuman",
      intro: (
        <>
          Bayangkan kamu punya dadu sempurna yang benar-benar seimbang. Tanpa perlu melemparnya
          ribuan kali, kamu bisa langsung bilang: "Peluang muncul angka 3 adalah{" "}
          <InlineMath math="\frac{1}{6}" />." Inilah{" "}
          <strong className="text-cyan-300">Peluang Teoretik</strong> — peluang yang dihitung
          berdasarkan logika dan matematika, dengan asumsi semua kemungkinan memiliki kesempatan
          yang <em>sama besar</em> untuk terjadi.
        </>
      ),
      defCards: [
        { term: "Kejadian Sama Mungkin", icon: "⚖️", desc: "Syarat utama peluang teoretik: setiap hasil percobaan harus memiliki peluang yang sama untuk terjadi.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
        { term: "n(A)", icon: "🎯", desc: "Banyaknya anggota kejadian A — hasil yang kita inginkan dari percobaan.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
        { term: "n(S)", icon: "🌐", desc: "Banyaknya anggota ruang sampel — semua kemungkinan hasil yang bisa terjadi.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
        { term: "P(A)", icon: "📊", desc: "Peluang kejadian A — nilai antara 0 dan 1 yang menyatakan seberapa mungkin A terjadi.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
      ],
      tipKey: "Perbedaan Kunci:",
      tipText: "Peluang empirik butuh percobaan nyata. Peluang teoretik cukup dengan menghitung kemungkinan secara logis, tanpa harus melakukan percobaan!",
      intisariLabel: "🎯 Ringkasan Intisari",
      intisariText: "Peluang teoretik dihitung dengan membandingkan banyaknya hasil yang kita inginkan",
      intisariText2: "terhadap total semua kemungkinan hasil yang ada",
      formulaLabel: "📐 Rumus Peluang Teoretik",
      fPA: "Peluang kejadian A", fnA: "Banyak anggota kejadian A", fnS: "Banyak anggota ruang sampel",
      diceIllTitle: "🎲 Ilustrasi: Peluang Pada Dadu",
      diceIllNote: "Angka biru = bilangan genap (kejadian yang dicari)",
      tableTitle: "📊 Tabel Peluang Teoretik Dadu",
      tKejadian: "Kejadian", tAnggota: "Anggota",
      tableRows: [
        ["Bilangan Genap", "{2, 4, 6}", "3", "3/6 = 1/2"],
        ["Bilangan Ganjil", "{1, 3, 5}", "3", "3/6 = 1/2"],
        ["Bilangan Prima", "{2, 3, 5}", "3", "3/6 = 1/2"],
        ["Bilangan > 4", "{5, 6}", "2", "2/6 = 1/3"],
        ["Bilangan = 7", "{ }", "0", "0 (mustahil)"],
        ["Bilangan ≤ 6", "{1,2,3,4,5,6}", "6", "6/6 = 1 (pasti)"],
      ] as [string, string, string, string][],
      bMudah: "MUDAH", bSedang: "SEDANG", bSulit: "SULIT",
      soal: "Soal", pembahasan: "✅ Pembahasan",
      // Soal 1
      s1q: "Sebuah dadu bermuka enam dilempar satu kali. Tentukan peluang muncul mata dadu bilangan ganjil!",
      s1step1: "Langkah 1 — Tentukan ruang sampel:",
      s1step2: "Langkah 2 — Tentukan anggota kejadian (bilangan ganjil):",
      s1step3: "Langkah 3 — Hitung peluang teoretik:",
      s1key: "🔑 Peluang muncul bilangan ganjil adalah",
      s1keyOr: "atau",
      // Soal 2
      s2q: "Dari satu set kartu bridge (52 kartu), diambil satu kartu secara acak. Tentukan peluang terambil:\na. Kartu As (A)\nb. Kartu berwarna merah\nc. Kartu King berwarna hitam",
      s2a: "a. Kartu As ada 4 (♠A, ♥A, ♦A, ♣A):",
      s2b: "b. Kartu merah = ♥ dan ♦ = 26 kartu:",
      s2c: "c. King hitam = K♠ dan K♣ = 2 kartu:",
      s2tip: "💡 Pastikan kamu menghitung",
      s2tip2: "dengan teliti sebelum memasukkan ke rumus!",
      // Soal 3
      s3q: "Dua buah dadu dilempar bersama-sama satu kali. Tentukan peluang:\na. Jumlah kedua mata dadu sama dengan 7\nb. Selisih kedua mata dadu sama dengan 2\nc. Jumlah kedua mata dadu merupakan bilangan prima",
      s3ns: "Dua dadu:",
      s3a: "a. Jumlah = 7: pasangan yang memenuhi:",
      s3aPairs: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 pasangan",
      s3b: "b. Selisih = 2 (|dadu1 − dadu2| = 2):",
      s3bPairs: "(1,3),(2,4),(3,5),(4,6),(3,1),(4,2),(5,3),(6,4) → 8 pasangan",
      s3c: "c. Jumlah prima (2, 3, 5, 7, 11):",
      s3cRows: ["Jumlah 2: (1,1) → 1 pasangan", "Jumlah 3: (1,2),(2,1) → 2 pasangan", "Jumlah 5: (1,4),(2,3),(3,2),(4,1) → 4 pasangan", "Jumlah 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6 pasangan", "Jumlah 11: (5,6),(6,5) → 2 pasangan", "Total: 1+2+4+6+2 = 15 pasangan"],
      s3tip: "⚠️ Untuk dua dadu, susunlah semua kemungkinan secara sistematis agar tidak ada yang terlewat. Tabel pasangan dadu sangat membantu!",
      // Rangkuman points
      rPoints: [
        { poin: "Peluang teoretik dihitung menggunakan logika, tanpa perlu melakukan percobaan nyata.", icon: "🧠" },
        { poin: "Rumus: P(A) = n(A) / n(S), dengan syarat setiap hasil memiliki kesempatan yang sama.", icon: "📐" },
        { poin: "Nilai peluang selalu antara 0 (mustahil) dan 1 (pasti terjadi).", icon: "📏" },
        { poin: "Semakin besar n(A) dibanding n(S), semakin besar peluang kejadian A.", icon: "📈" },
        { poin: "Untuk dua alat atau lebih, n(S) = perkalian kemungkinan masing-masing alat.", icon: "✖️" },
      ],
      backBtn: "← Kembali ke Menu Peluang",
    },
    en: {
      title: "THEORETICAL PROBABILITY",
      subtitle: "Probability Based on Logic & Mathematics",
      breadcrumb: "Grade 9 · Probability · Mathematics",
      sec1Title: "🌟 What Is Theoretical Probability?",
      sec2Title: "📘 Formula & Concept of Theoretical Probability",
      sec3Title: "📝 Worked Examples",
      sec4Title: "📋 Summary",
      intro: (
        <>
          Imagine you have a perfectly balanced die. Without rolling it thousands of times, you can
          immediately say: "The probability of rolling 3 is{" "}
          <InlineMath math="\frac{1}{6}" />." This is{" "}
          <strong className="text-cyan-300">Theoretical Probability</strong> — probability
          calculated through logic and mathematics, assuming all outcomes have an{" "}
          <em>equally likely</em> chance of occurring.
        </>
      ),
      defCards: [
        { term: "Equally Likely Outcomes", icon: "⚖️", desc: "The key requirement for theoretical probability: every outcome must have an equal chance of occurring.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
        { term: "n(A)", icon: "🎯", desc: "The number of elements in event A — the outcomes we want from the experiment.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
        { term: "n(S)", icon: "🌐", desc: "The number of elements in the sample space — all possible outcomes that can occur.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
        { term: "P(A)", icon: "📊", desc: "Probability of event A — a value between 0 and 1 expressing how likely A is to occur.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
      ],
      tipKey: "Key Difference:",
      tipText: "Empirical probability requires real experiments. Theoretical probability only needs logical counting — no experiment required!",
      intisariLabel: "🎯 Key Summary",
      intisariText: "Theoretical probability is calculated by comparing the number of desired outcomes",
      intisariText2: "against the total number of all possible outcomes",
      formulaLabel: "📐 Theoretical Probability Formula",
      fPA: "Probability of event A", fnA: "Number of elements in event A", fnS: "Number of elements in sample space",
      diceIllTitle: "🎲 Illustration: Probability on a Die",
      diceIllNote: "Blue numbers = even numbers (the target event)",
      tableTitle: "📊 Theoretical Probability Table for a Die",
      tKejadian: "Event", tAnggota: "Members",
      tableRows: [
        ["Even Numbers", "{2, 4, 6}", "3", "3/6 = 1/2"],
        ["Odd Numbers", "{1, 3, 5}", "3", "3/6 = 1/2"],
        ["Prime Numbers", "{2, 3, 5}", "3", "3/6 = 1/2"],
        ["Numbers > 4", "{5, 6}", "2", "2/6 = 1/3"],
        ["Number = 7", "{ }", "0", "0 (impossible)"],
        ["Numbers ≤ 6", "{1,2,3,4,5,6}", "6", "6/6 = 1 (certain)"],
      ] as [string, string, string, string][],
      bMudah: "EASY", bSedang: "MEDIUM", bSulit: "HARD",
      soal: "Problem", pembahasan: "✅ Solution",
      // Soal 1
      s1q: "A standard six-sided die is rolled once. Find the probability of rolling an odd number!",
      s1step1: "Step 1 — Determine the sample space:",
      s1step2: "Step 2 — Determine the event elements (odd numbers):",
      s1step3: "Step 3 — Calculate the theoretical probability:",
      s1key: "🔑 The probability of rolling an odd number is",
      s1keyOr: "or",
      // Soal 2
      s2q: "One card is drawn at random from a standard deck of 52 playing cards. Find the probability of drawing:\na. An Ace\nb. A red card\nc. A Black King",
      s2a: "a. There are 4 Aces (♠A, ♥A, ♦A, ♣A):",
      s2b: "b. Red cards = ♥ and ♦ = 26 cards:",
      s2c: "c. Black Kings = K♠ and K♣ = 2 cards:",
      s2tip: "💡 Make sure you carefully count",
      s2tip2: "before substituting into the formula!",
      // Soal 3
      s3q: "Two dice are rolled together once. Find the probability that:\na. The sum of both dice equals 7\nb. The difference of both dice equals 2\nc. The sum of both dice is a prime number",
      s3ns: "Two dice:",
      s3a: "a. Sum = 7: pairs that satisfy:",
      s3aPairs: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 pairs",
      s3b: "b. Difference = 2 (|die1 − die2| = 2):",
      s3bPairs: "(1,3),(2,4),(3,5),(4,6),(3,1),(4,2),(5,3),(6,4) → 8 pairs",
      s3c: "c. Prime sum (2, 3, 5, 7, 11):",
      s3cRows: ["Sum 2: (1,1) → 1 pair", "Sum 3: (1,2),(2,1) → 2 pairs", "Sum 5: (1,4),(2,3),(3,2),(4,1) → 4 pairs", "Sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6 pairs", "Sum 11: (5,6),(6,5) → 2 pairs", "Total: 1+2+4+6+2 = 15 pairs"],
      s3tip: "⚠️ For two dice, list all possibilities systematically so none are missed. A dice-pair table is very helpful!",
      // Rangkuman points
      rPoints: [
        { poin: "Theoretical probability is calculated using logic, without needing real experiments.", icon: "🧠" },
        { poin: "Formula: P(A) = n(A) / n(S), provided every outcome has an equal chance.", icon: "📐" },
        { poin: "Probability values always lie between 0 (impossible) and 1 (certain).", icon: "📏" },
        { poin: "The larger n(A) is relative to n(S), the higher the probability of event A.", icon: "📈" },
        { poin: "For two or more items, n(S) = product of the individual possibilities.", icon: "✖️" },
      ],
      backBtn: "← Back to Probability Menu",
    },
    ja: {
      title: "理論的確率",
      subtitle: "論理と数学に基づく確率",
      breadcrumb: "9年生 · 確率 · 数学",
      sec1Title: "🌟 理論的確率とは？",
      sec2Title: "📘 理論的確率の公式と概念",
      sec3Title: "📝 例題と解説",
      sec4Title: "📋 まとめ",
      intro: (
        <>
          完全に均等なサイコロを持っていると想像してください。何千回も投げることなく、すぐに「3の目が出る確率は{" "}
          <InlineMath math="\frac{1}{6}" />」と言えます。これが{" "}
          <strong className="text-cyan-300">理論的確率</strong> —
          すべての結果が<em>同様に確からしい</em>と仮定して、論理と数学で計算する確率です。
        </>
      ),
      defCards: [
        { term: "同様に確からしい", icon: "⚖️", desc: "理論的確率の基本条件：各実験結果が起こる確率が等しい必要があります。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
        { term: "n(A)", icon: "🎯", desc: "事象Aの要素数 — 実験で求めたい結果の個数。", color: "bg-green-900/40 border-green-500/40 text-green-300" },
        { term: "n(S)", icon: "🌐", desc: "標本空間の要素数 — 起こりうるすべての結果の個数。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
        { term: "P(A)", icon: "📊", desc: "事象Aの確率 — Aが起こる可能性を示す0から1の値。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
      ],
      tipKey: "重要な違い：",
      tipText: "経験的確率は実際の実験が必要です。理論的確率は論理的な数え上げだけで求められます — 実験不要！",
      intisariLabel: "🎯 重要まとめ",
      intisariText: "理論的確率は、求める結果の数",
      intisariText2: "をすべての起こりうる結果の総数と比較して計算します",
      formulaLabel: "📐 理論的確率の公式",
      fPA: "事象Aの確率", fnA: "事象Aの要素数", fnS: "標本空間の要素数",
      diceIllTitle: "🎲 イラスト：サイコロの確率",
      diceIllNote: "青の数字 = 偶数（求めたい事象）",
      tableTitle: "📊 サイコロの理論的確率表",
      tKejadian: "事象", tAnggota: "要素",
      tableRows: [
        ["偶数", "{2, 4, 6}", "3", "3/6 = 1/2"],
        ["奇数", "{1, 3, 5}", "3", "3/6 = 1/2"],
        ["素数", "{2, 3, 5}", "3", "3/6 = 1/2"],
        ["4より大きい数", "{5, 6}", "2", "2/6 = 1/3"],
        ["7に等しい数", "{ }", "0", "0（不可能）"],
        ["6以下の数", "{1,2,3,4,5,6}", "6", "6/6 = 1（確実）"],
      ] as [string, string, string, string][],
      bMudah: "基本", bSedang: "標準", bSulit: "発展",
      soal: "問題", pembahasan: "✅ 解説",
      // Soal 1
      s1q: "標準的な6面サイコロを1回投げます。奇数の目が出る確率を求めなさい。",
      s1step1: "ステップ1 — 標本空間を決める：",
      s1step2: "ステップ2 — 事象の要素（奇数）を決める：",
      s1step3: "ステップ3 — 理論的確率を計算する：",
      s1key: "🔑 奇数が出る確率は",
      s1keyOr: "または",
      // Soal 2
      s2q: "52枚の標準的なトランプから1枚をランダムに引きます。次の確率を求めなさい：\na. エースを引く\nb. 赤いカードを引く\nc. 黒のキングを引く",
      s2a: "a. エースは4枚（♠A, ♥A, ♦A, ♣A）：",
      s2b: "b. 赤いカード = ♥と♦ = 26枚：",
      s2c: "c. 黒のキング = K♠とK♣ = 2枚：",
      s2tip: "💡 公式に代入する前に",
      s2tip2: "を正確に数えることを忘れずに！",
      // Soal 3
      s3q: "2つのサイコロを同時に1回投げます。次の確率を求めなさい：\na. 2つのサイコロの和が7になる\nb. 2つのサイコロの差が2になる\nc. 2つのサイコロの和が素数になる",
      s3ns: "2つのサイコロ：",
      s3a: "a. 和 = 7：条件を満たす組み合わせ：",
      s3aPairs: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6組",
      s3b: "b. 差 = 2（|サイコロ1 − サイコロ2| = 2）：",
      s3bPairs: "(1,3),(2,4),(3,5),(4,6),(3,1),(4,2),(5,3),(6,4) → 8組",
      s3c: "c. 素数の和（2, 3, 5, 7, 11）：",
      s3cRows: ["和2：(1,1) → 1組", "和3：(1,2),(2,1) → 2組", "和5：(1,4),(2,3),(3,2),(4,1) → 4組", "和7：(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6組", "和11：(5,6),(6,5) → 2組", "合計：1+2+4+6+2 = 15組"],
      s3tip: "⚠️ 2つのサイコロの場合、見落としがないよう系統的にすべての組み合わせを書き出しましょう。対の表が大変役立ちます！",
      // Rangkuman points
      rPoints: [
        { poin: "理論的確率は、実際の実験をせずに論理だけで計算されます。", icon: "🧠" },
        { poin: "公式：P(A) = n(A) / n(S)、各結果が等しい確率を持つことが条件。", icon: "📐" },
        { poin: "確率の値は常に0（不可能）から1（確実）の間にあります。", icon: "📏" },
        { poin: "n(S)に対するn(A)が大きいほど、事象Aの確率は高くなります。", icon: "📈" },
        { poin: "2つ以上の試行では、n(S) = それぞれの可能性の積。", icon: "✖️" },
      ],
      backBtn: "← 確率メニューへ戻る",
    },
  "ms-MY": {
      title: "KEBARANGKALIAN TEORI",
      subtitle: "Kebarangkalian Berdasarkan Logik & Matematik",
      breadcrumb: "Gred 9 · Kebarangkalian · Matematik",
      sec1Title: "🌟 Apakah Kebarangkalian Teori?",
      sec2Title: "📘 Rumus & Konsep Kebarangkalian Teori",
      sec3Title: "📝 Contoh Berperingkat",
      sec4Title: "📋 Rumusan",
      intro: (
        <>
          Bayangkan anda mempunyai sebiji dadu yang seimbang sempurna. Tanpa menggolek dadu itu beribu-ribu kali, anda boleh terus berkata:\n          "Kebarangkalian mendapat 3 ialah{" "}
          <InlineMath math="\frac{1}{6}" />." Ini ialah{" "}
          <strong className="text-cyan-300">Kebarangkalian Teori</strong> — kebarangkalian yang\n          dikira melalui logik dan matematik, dengan andaian semua kesudahan mempunyai{" "}
          <em>peluang yang sama</em> untuk berlaku.
        </>
      ),
      defCards: [
        { term: "Kesudahan Sama Mungkin", icon: "⚖️", desc: "Syarat utama kebarangkalian teori: setiap kesudahan mesti mempunyai peluang yang sama untuk berlaku.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
        { term: "n(A)", icon: "🎯", desc: "Bilangan unsur dalam peristiwa A — kesudahan yang kita kehendaki daripada eksperimen.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
        { term: "n(S)", icon: "🌐", desc: "Bilangan unsur dalam ruang sampel — semua kesudahan yang mungkin berlaku.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
        { term: "P(A)", icon: "📊", desc: "Kebarangkalian peristiwa A — nilai antara 0 dengan 1 yang menyatakan sejauh mana kemungkinan A berlaku.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
      ],
      tipKey: "Perbezaan Utama:",
      tipText: "Kebarangkalian empirik memerlukan eksperimen sebenar. Kebarangkalian teori hanya memerlukan pengiraan logik — tiada eksperimen diperlukan!",
      intisariLabel: "🎯 Ringkasan Utama",
      intisariText: "Kebarangkalian teori dikira dengan membandingkan bilangan kesudahan yang dikehendaki",
      intisariText2: "dengan jumlah semua kesudahan yang mungkin",
      formulaLabel: "📐 Rumus Kebarangkalian Teori",
      fPA: "Kebarangkalian peristiwa A", fnA: "Bilangan unsur dalam peristiwa A", fnS: "Bilangan unsur dalam ruang sampel",
      diceIllTitle: "🎲 Ilustrasi: Kebarangkalian pada Dadu",
      diceIllNote: "Nombor biru = nombor genap (peristiwa sasaran)",
      tableTitle: "📊 Jadual Kebarangkalian Teori bagi Dadu",
      tKejadian: "Peristiwa", tAnggota: "Ahli",
      tableRows: [
        ["Nombor Genap", "{2, 4, 6}", "3", "3/6 = 1/2"],
        ["Nombor Ganjil", "{1, 3, 5}", "3", "3/6 = 1/2"],
        ["Nombor Perdana", "{2, 3, 5}", "3", "3/6 = 1/2"],
        ["Nombor > 4", "{5, 6}", "2", "2/6 = 1/3"],
        ["Nombor = 7", "{ }", "0", "0 (mustahil)"],
        ["Nombor ≤ 6", "{1,2,3,4,5,6}", "6", "6/6 = 1 (pasti)"],
      ] as [string, string, string, string][],
      bMudah: "EASY", bSedang: "MEDIUM", bSulit: "HARD",
      soal: "Soalan", pembahasan: "✅ Penyelesaian",
      // Soal 1
      s1q: "Sebiji dadu enam sisi yang piawai digolek sekali. Cari kebarangkalian mendapat nombor ganjil!",
      s1step1: "Langkah 1 — Tentukan ruang sampel:",
      s1step2: "Langkah 2 — Tentukan unsur peristiwa (nombor ganjil):",
      s1step3: "Langkah 3 — Hitung kebarangkalian teori:",
      s1key: "🔑 Kebarangkalian mendapat nombor ganjil ialah",
      s1keyOr: "or",
      // Soal 2
      s2q: "Sekeping kad dipilih secara rawak daripada satu set 52 keping kad permainan piawai. Cari kebarangkalian memilih:\na. Kad As\nb. Kad merah\nc. Kad Raja Hitam",
      s2a: "a. Terdapat 4 kad As (♠A, ♥A, ♦A, ♣A):",
      s2b: "b. Kad merah = ♥ dan ♦ = 26 keping:",
      s2c: "c. Raja Hitam = K♠ dan K♣ = 2 keping:",
      s2tip: "💡 Pastikan anda mengira dengan teliti",
      s2tip2: "sebelum menggantikan ke dalam rumus!",
      // Soal 3
      s3q: "Dua dadu digolek serentak sekali. Cari kebarangkalian bahawa:\na. Hasil tambah kedua-dua dadu ialah 7\nb. Beza kedua-dua dadu ialah 2\nc. Hasil tambah kedua-dua dadu ialah nombor perdana",
      s3ns: "Dua dadu:",
      s3a: "a. Hasil tambah = 7: pasangan yang memenuhi:",
      s3aPairs: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 pasangan",
      s3b: "b. Beza = 2 (|dadu1 − dadu2| = 2):",
      s3bPairs: "(1,3),(2,4),(3,5),(4,6),(3,1),(4,2),(5,3),(6,4) → 8 pasangan",
      s3c: "c. Hasil tambah perdana (2, 3, 5, 7, 11):",
      s3cRows: ["Hasil tambah 2: (1,1) → 1 pasangan", "Hasil tambah 3: (1,2),(2,1) → 2 pasangan", "Hasil tambah 5: (1,4),(2,3),(3,2),(4,1) → 4 pasangan", "Hasil tambah 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6 pasangan", "Hasil tambah 11: (5,6),(6,5) → 2 pasangan", "Jumlah: 1+2+4+6+2 = 15 pasangan"],
      s3tip: "⚠️ Bagi dua dadu, senaraikan semua kemungkinan secara sistematik supaya tiada yang tertinggal. Jadual pasangan dadu sangat membantu!",
      // Rangkuman points
      rPoints: [
        { poin: "Kebarangkalian teori dikira menggunakan logik, tanpa memerlukan eksperimen sebenar.", icon: "🧠" },
        { poin: "Rumus: P(A) = n(A) / n(S), dengan syarat setiap kesudahan mempunyai peluang yang sama.", icon: "📐" },
        { poin: "Nilai kebarangkalian sentiasa terletak antara 0 (mustahil) dengan 1 (pasti).", icon: "📏" },
        { poin: "Semakin besar n(A) berbanding n(S), semakin tinggi kebarangkalian peristiwa A.", icon: "📈" },
        { poin: "Bagi dua atau lebih item, n(S) = hasil darab kemungkinan setiap item.", icon: "✖️" },
      ],
      backBtn: "← Kembali ke Menu Kebarangkalian",
    },
  "zh-CN": {
      title: "理论概率",
      subtitle: "基于逻辑与数学的概率",
      breadcrumb: "九年级 · 概率 · 数学",
      sec1Title: "🌟 什么是理论概率?",
      sec2Title: "📘 理论概率的公式与概念",
      sec3Title: "📝 例题",
      sec4Title: "📋 总结",
      intro: (
        <>
          想象你有一个完全均匀的骰子。不用把它掷上几千次,你就可以立刻说:\n          “掷出3点的概率是{" "}
          <InlineMath math="\frac{1}{6}" />。”这就是{" "}
          <strong className="text-cyan-300">理论概率</strong> ——概率\n          通过逻辑和数学计算得出,假定所有结果发生的可能性{" "}
          <em>相等</em> 。
        </>
      ),
      defCards: [
        { term: "等可能结果", icon: "⚖️", desc: "理论概率的关键要求:每个结果出现的机会必须相等。", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
        { term: "n(A)", icon: "🎯", desc: "事件 A 的元素个数——即我们想要从试验中得到的结果。", color: "bg-green-900/40 border-green-500/40 text-green-300" },
        { term: "n(S)", icon: "🌐", desc: "样本空间的元素个数——即可能出现的所有结果。", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
        { term: "P(A)", icon: "📊", desc: "事件 A 的概率——一个介于 0 和 1 之间的值,表示 A 发生的可能性大小。", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
      ],
      tipKey: "主要区别:",
      tipText: "经验概率需要做真实的实验;理论概率只需要逻辑计数——不需要做实验!",
      intisariLabel: "🎯 重点总结",
      intisariText: "理论概率是通过比较所需结果的个数",
      intisariText2: "与所有可能结果的总数来计算的",
      formulaLabel: "📐 理论概率公式",
      fPA: "事件 A 的概率", fnA: "事件 A 的元素个数", fnS: "样本空间的元素个数",
      diceIllTitle: "🎲 示意:骰子的概率",
      diceIllNote: "蓝色数字 = 偶数(目标事件)",
      tableTitle: "📊 骰子的理论概率表",
      tKejadian: "事件", tAnggota: "成员",
      tableRows: [
        ["偶数", "{2, 4, 6}", "3", "3/6 = 1/2"],
        ["奇数", "{1, 3, 5}", "3", "3/6 = 1/2"],
        ["质数", "{2, 3, 5}", "3", "3/6 = 1/2"],
        ["大于4的数", "{5, 6}", "2", "2/6 = 1/3"],
        ["点数 = 7", "{ }", "0", "0(不可能)"],
        ["点数 ≤ 6", "{1,2,3,4,5,6}", "6", "6/6 = 1(必然)"],
      ] as [string, string, string, string][],
      bMudah: "EASY", bSedang: "MEDIUM", bSulit: "HARD",
      soal: "题目", pembahasan: "✅ 解答",
      // Soal 1
      s1q: "一个标准六面骰子掷一次。求掷出奇数点的概率!",
      s1step1: "第1步——确定样本空间:",
      s1step2: "第2步——确定事件的元素(奇数):",
      s1step3: "第3步——计算理论概率:",
      s1key: "🔑 掷出奇数点的概率是",
      s1keyOr: "or",
      // Soal 2
      s2q: "从一副52张的标准扑克牌中随机抽取一张。求抽到下列牌的概率:\na. A\nb. 红色牌\nc. 黑色K",
      s2a: "a. 共有4张 A(♠A, ♥A, ♦A, ♣A):",
      s2b: "b. 红色牌 = ♥ 和 ♦ = 26张:",
      s2c: "c. 黑色K = K♠ 和 K♣ = 2张:",
      s2tip: "💡 代入公式之前,一定要仔细数清",
      s2tip2: "再代入公式!",
      // Soal 3
      s3q: "同时掷两个骰子一次。求下列事件的概率:\na. 两个骰子点数之和等于7\nb. 两个骰子点数之差等于2\nc. 两个骰子点数之和是质数",
      s3ns: "两个骰子:",
      s3a: "a. 和 = 7:满足条件的数对:",
      s3aPairs: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6对",
      s3b: "b. 差 = 2(|骰子1 − 骰子2| = 2):",
      s3bPairs: "(1,3),(2,4),(3,5),(4,6),(3,1),(4,2),(5,3),(6,4) → 8对",
      s3c: "c. 和为质数(2, 3, 5, 7, 11):",
      s3cRows: ["和为2:(1,1) → 1对", "和为3:(1,2),(2,1) → 2对", "和为5:(1,4),(2,3),(3,2),(4,1) → 4对", "和为7:(1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6对", "和为11:(5,6),(6,5) → 2对", "合计:1+2+4+6+2 = 15对"],
      s3tip: "⚠️ 对于两个骰子,要系统地列出所有可能结果,这样才不会遗漏。骰子数对表格非常有帮助!",
      // Rangkuman points
      rPoints: [
        { poin: "理论概率是运用逻辑来计算的,不需要真实的实验。", icon: "🧠" },
        { poin: "公式:P(A) = n(A) / n(S),前提是每个结果出现的机会相等。", icon: "📐" },
        { poin: "概率值总是在 0(不可能)和 1(必然)之间。", icon: "📏" },
        { poin: "相对于 n(S),n(A) 越大,事件 A 的概率就越高。", icon: "📈" },
        { poin: "对于两个或更多的物品,n(S) = 各自可能结果数的乘积。", icon: "✖️" },
      ],
      backBtn: "← 返回概率菜单",
    },
  "ru": {
      title: "ТЕОРЕТИЧЕСКАЯ ВЕРОЯТНОСТЬ",
      subtitle: "Вероятность на основе логики и математики",
      breadcrumb: "9 класс · Вероятность · Математика",
      sec1Title: "🌟 Что такое теоретическая вероятность?",
      sec2Title: "📘 Формула и понятие теоретической вероятности",
      sec3Title: "📝 Разобранные примеры",
      sec4Title: "📋 Итоги",
      intro: (
        <>
          Представьте, что у вас есть идеально симметричный кубик. Не бросая его тысячи раз, вы можете\n          сразу сказать: «Вероятность выпадения 3 равна{" "}
          <InlineMath math="\frac{1}{6}" />». Это{" "}
          <strong className="text-cyan-300">теоретическая вероятность</strong> — вероятность,\n          вычисленная с помощью логики и математики в предположении, что все исходы{" "}
          <em>равновозможны</em> (то есть имеют равные шансы наступить).
        </>
      ),
      defCards: [
        { term: "Равновозможные исходы", icon: "⚖️", desc: "Главное условие теоретической вероятности: у каждого исхода должен быть равный шанс наступить.", color: "bg-cyan-900/40 border-cyan-500/40 text-cyan-300" },
        { term: "n(A)", icon: "🎯", desc: "Число элементов события A — исходов, которые нам нужны в опыте.", color: "bg-green-900/40 border-green-500/40 text-green-300" },
        { term: "n(S)", icon: "🌐", desc: "Число элементов пространства исходов — всех возможных исходов, которые могут произойти.", color: "bg-violet-900/40 border-violet-500/40 text-violet-300" },
        { term: "P(A)", icon: "📊", desc: "Вероятность события A — значение от 0 до 1, показывающее, насколько возможно наступление A.", color: "bg-orange-900/40 border-orange-500/40 text-orange-300" },
      ],
      tipKey: "Главное отличие:",
      tipText: "Эмпирическая вероятность требует реальных опытов. Теоретической вероятности нужен лишь логический подсчёт — опыт не нужен!",
      intisariLabel: "🎯 Главное",
      intisariText: "Теоретическая вероятность вычисляется сравнением числа благоприятных исходов",
      intisariText2: "с общим числом всех возможных исходов",
      formulaLabel: "📐 Формула теоретической вероятности",
      fPA: "Вероятность события A", fnA: "Число элементов события A", fnS: "Число элементов пространства исходов",
      diceIllTitle: "🎲 Иллюстрация: вероятность на кубике",
      diceIllNote: "Синие числа = чётные числа (нужное событие)",
      tableTitle: "📊 Таблица теоретической вероятности для кубика",
      tKejadian: "Событие", tAnggota: "Элементы",
      tableRows: [
        ["Чётные числа", "{2, 4, 6}", "3", "3/6 = 1/2"],
        ["Нечётные числа", "{1, 3, 5}", "3", "3/6 = 1/2"],
        ["Простые числа", "{2, 3, 5}", "3", "3/6 = 1/2"],
        ["Числа > 4", "{5, 6}", "2", "2/6 = 1/3"],
        ["Число = 7", "{ }", "0", "0 (невозможное)"],
        ["Числа ≤ 6", "{1,2,3,4,5,6}", "6", "6/6 = 1 (достоверное)"],
      ] as [string, string, string, string][],
      bMudah: "EASY", bSedang: "MEDIUM", bSulit: "HARD",
      soal: "Задача", pembahasan: "✅ Решение",
      // Soal 1
      s1q: "Стандартный шестигранный кубик бросили один раз. Найдите вероятность выпадения нечётного числа!",
      s1step1: "Шаг 1 — Определяем пространство исходов:",
      s1step2: "Шаг 2 — Определяем элементы события (нечётные числа):",
      s1step3: "Шаг 3 — Вычисляем теоретическую вероятность:",
      s1key: "🔑 Вероятность выпадения нечётного числа равна",
      s1keyOr: "or",
      // Soal 2
      s2q: "Из стандартной колоды в 52 игральные карты наугад вытащили одну карту. Найдите вероятность того, что вытащен:\nа. Туз\nб. Красная карта\nв. Чёрный король",
      s2a: "а. В колоде 4 туза (♠A, ♥A, ♦A, ♣A):",
      s2b: "б. Красные карты = ♥ и ♦ = 26 карт:",
      s2c: "в. Чёрные короли = K♠ и K♣ = 2 карты:",
      s2tip: "💡 Обязательно внимательно посчитайте",
      s2tip2: "прежде чем подставлять в формулу!",
      // Soal 3
      s3q: "Два кубика бросили вместе один раз. Найдите вероятность того, что:\nа. Сумма очков на обоих кубиках равна 7\nб. Разность очков на кубиках равна 2\nв. Сумма очков на обоих кубиках — простое число",
      s3ns: "Два кубика:",
      s3a: "а. Сумма = 7: подходящие пары:",
      s3aPairs: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 пар",
      s3b: "б. Разность = 2 (|кубик 1 − кубик 2| = 2):",
      s3bPairs: "(1,3),(2,4),(3,5),(4,6),(3,1),(4,2),(5,3),(6,4) → 8 пар",
      s3c: "в. Простая сумма (2, 3, 5, 7, 11):",
      s3cRows: ["Сумма 2: (1,1) → 1 пара", "Сумма 3: (1,2),(2,1) → 2 пары", "Сумма 5: (1,4),(2,3),(3,2),(4,1) → 4 пары", "Сумма 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6 пар", "Сумма 11: (5,6),(6,5) → 2 пары", "Всего: 1+2+4+6+2 = 15 пар"],
      s3tip: "⚠️ Для двух кубиков выписывайте все возможности систематически, чтобы ничего не пропустить. Очень помогает таблица пар!",
      // Rangkuman points
      rPoints: [
        { poin: "Теоретическая вероятность вычисляется с помощью логики, реальные опыты не нужны.", icon: "🧠" },
        { poin: "Формула: P(A) = n(A) / n(S), если у каждого исхода равный шанс.", icon: "📐" },
        { poin: "Значения вероятности всегда лежат между 0 (невозможное) и 1 (достоверное).", icon: "📏" },
        { poin: "Чем больше n(A) по сравнению с n(S), тем выше вероятность события A.", icon: "📈" },
        { poin: "Для двух и более предметов n(S) = произведение числа возможностей каждого из них.", icon: "✖️" },
      ],
      backBtn: "← Назад в меню «Вероятность»",
    },
  }, language);

  /* ── decimal separator ── */
  const dc = language === "ms-MY" ? "." : language === "zh-CN" ? "." : language === "ru" ? "." : language === "id" ? "{,}" : ".";

  /* ── language-adaptive KaTeX \text{} labels ── */
  const kGenap     = language === "ms-MY" ? "\\text{genap}" : language === "zh-CN" ? "\\text{偶数}" : language === "ru" ? "\\text{чётное}" : language === "id" ? "\\text{genap}"      : language === "en" ? "\\text{even}"       : "\\text{偶数}";
  const kAs        = language === "ms-MY" ? "\\text{As}" : language === "zh-CN" ? "\\text{A}" : language === "ru" ? "\\text{туз}" : language === "id" ? "\\text{As}"         : language === "en" ? "\\text{Ace}"        : "\\text{エース}";
  const kMerah     = language === "ms-MY" ? "\\text{merah}" : language === "zh-CN" ? "\\text{红色}" : language === "ru" ? "\\text{красный}" : language === "id" ? "\\text{merah}"      : language === "en" ? "\\text{red}"        : "\\text{赤}";
  const kKingHitam = language === "ms-MY" ? "\\text{Raja Hitam}" : language === "zh-CN" ? "\\text{黑色K}" : language === "ru" ? "\\text{чёрный король}" : language === "id" ? "\\text{King hitam}" : language === "en" ? "\\text{Black King}" : "\\text{黒のキング}";
  const kJumlah7   = language === "ms-MY" ? "\\text{hasil tambah}=7" : language === "zh-CN" ? "\\text{和}=7" : language === "ru" ? "\\text{сумма}=7" : language === "id" ? "\\text{jumlah}=7"   : language === "en" ? "\\text{sum}=7"      : "\\text{和}=7";
  const kSelisih2  = language === "ms-MY" ? "\\text{beza}=2" : language === "zh-CN" ? "\\text{差}=2" : language === "ru" ? "\\text{разность}=2" : language === "id" ? "\\text{selisih}=2"  : language === "en" ? "\\text{difference}=2" : "\\text{差}=2";
  const kJumlahP   = language === "ms-MY" ? "\\text{hasil tambah perdana}" : language === "zh-CN" ? "\\text{和为质数}" : language === "ru" ? "\\text{простая сумма}" : language === "id" ? "\\text{jumlah prima}" : language === "en" ? "\\text{prime sum}" : "\\text{素数の和}";

  /* ── RangkumanSection data ── */
  const rangkumanData = language === "ms-MY" ? {
    judul: "Rumusan — Kebarangkalian Teori",
    subjudul: "Kebarangkalian berdasarkan logik semata-mata — tidak perlu eksperimen!",
    ringkasan: [
      { emoji: "🧠", judul: "Apakah Kebarangkalian Teori?", isi: "Kebarangkalian yang dikira menggunakan logik matematik, dengan andaian semua kesudahan mempunyai peluang yang sama. Tiada eksperimen sebenar diperlukan.", bg: "bg-blue-900/50", border: "border-blue-500/40", textColor: "text-blue-200" },
      { emoji: "📐", judul: "Rumus Asas", isi: "P(A) = n(A)/n(S). n(A) = bilangan kesudahan yang dikehendaki (unsur peristiwa A). n(S) = jumlah kesudahan yang mungkin (unsur ruang sampel).", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      { emoji: "✅", judul: "Peristiwa Pasti & Mustahil", isi: "Peristiwa pasti: P(A) = 1 (sentiasa berlaku). Peristiwa mustahil: P(A) = 0 (tidak pernah berlaku). Semua kebarangkalian lain terletak antara 0 dengan 1.", bg: "bg-violet-900/50", border: "border-violet-500/40", textColor: "text-violet-200" },
      { emoji: "🎯", judul: "Hubungan dengan Empirik", isi: "Kebarangkalian empirik menghampiri kebarangkalian teori apabila bilangan percubaan bertambah. Kedua-duanya saling melengkapi — teori memberi ramalan, empirik memberi pengesahan.", bg: "bg-purple-900/50", border: "border-purple-500/40", textColor: "text-purple-200" },
    ],
    tips: [
      { emoji: "🔢", teks: "Langkah sistematik: (1) Tentukan ruang sampel S, (2) Kenal pasti peristiwa A, (3) Kira n(A) dan n(S), (4) Bahagikan n(A)/n(S)." },
      { emoji: "💡", teks: "Kebarangkalian sentiasa antara 0 dengan 1. Jika hasil anda melebihi 1 atau negatif, pasti ada kesilapan! Jadikan ini semakan wajib selepas mengira." },
      { emoji: "🎲", teks: "Dadu seimbang: P(setiap muka) = 1/6. Syiling adil: P(H) = P(T) = 1/2. Kad bridge: P(setiap kad) = 1/52. Hafal fakta asas ini!" },
      { emoji: "🃏", teks: "Petua pantas: dalam satu set kad bridge, terdapat 4 As, 13 hati, 12 kad bergambar (J+Q+K ×4), dan 26 kad merah (hati+wajik). Ini sangat kerap muncul dalam soalan!" },
    ],
    kesimpulan: "Kebarangkalian teori ialah kuasa matematik untuk meramal masa depan tanpa perlu mengalaminya. Daripada mengira peluang hadiah utama loteri hingga menganggar keberkesanan vaksin — semuanya bermula daripada rumus mudah P(A) = n(A)/n(S)!",
  } : language === "zh-CN" ? {
    judul: "总结——理论概率",
    subjudul: "基于纯粹逻辑的概率——不需要做实验!",
    ringkasan: [
      { emoji: "🧠", judul: "什么是理论概率?", isi: "运用数学逻辑,在假定所有结果等可能的前提下计算出的概率,不需要真实的实验。", bg: "bg-blue-900/50", border: "border-blue-500/40", textColor: "text-blue-200" },
      { emoji: "📐", judul: "基本公式", isi: "P(A) = n(A)/n(S)。n(A) = 所需结果的个数(事件 A 的元素个数)。n(S) = 所有可能结果的总数(样本空间的元素个数)。", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      { emoji: "✅", judul: "必然事件与不可能事件", isi: "必然事件:P(A) = 1(一定发生)。不可能事件:P(A) = 0(绝不会发生)。其他所有概率都介于 0 和 1 之间。", bg: "bg-violet-900/50", border: "border-violet-500/40", textColor: "text-violet-200" },
      { emoji: "🎯", judul: "与经验概率的关系", isi: "随着试验次数增加,经验概率会趋近于理论概率。两者相辅相成——理论概率提供预测,经验概率提供验证。", bg: "bg-purple-900/50", border: "border-purple-500/40", textColor: "text-purple-200" },
    ],
    tips: [
      { emoji: "🔢", teks: "系统的步骤:(1) 确定样本空间 S,(2) 找出事件 A,(3) 数出 n(A) 和 n(S),(4) 计算 n(A)/n(S)。" },
      { emoji: "💡", teks: "概率总是在 0 和 1 之间。如果你的结果大于 1 或是负数,那一定是算错了!算完之后一定要做这项检查。" },
      { emoji: "🎲", teks: "均匀的骰子:P(每一面) = 1/6。公平的硬币:P(正) = P(反) = 1/2。桥牌:P(每张牌) = 1/52。请记住这些基本事实!" },
      { emoji: "🃏", teks: "小窍门:一副桥牌中有4张 A、13张红桃、12张人头牌(J+Q+K ×4)和26张红色牌(红桃+方块)。这些在题目中经常出现!" },
    ],
    kesimpulan: "理论概率是数学无需亲身经历就能预测未来的力量。从计算彩票头奖的中奖机会到估计疫苗的有效性——一切都始于简单的公式 P(A) = n(A)/n(S)!",
  } : language === "ru" ? {
    judul: "Итоги — теоретическая вероятность",
    subjudul: "Вероятность на основе чистой логики — опыт не нужен!",
    ringkasan: [
      { emoji: "🧠", judul: "Что такое теоретическая вероятность?", isi: "Вероятность, вычисленная с помощью математической логики в предположении, что все исходы равновозможны. Реальный опыт не требуется.", bg: "bg-blue-900/50", border: "border-blue-500/40", textColor: "text-blue-200" },
      { emoji: "📐", judul: "Основная формула", isi: "P(A) = n(A)/n(S). n(A) = число благоприятных исходов (элементов события A). n(S) = общее число возможных исходов (элементов пространства исходов).", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      { emoji: "✅", judul: "Достоверное и невозможное события", isi: "Достоверное событие: P(A) = 1 (происходит всегда). Невозможное событие: P(A) = 0 (не может произойти никогда). Все остальные вероятности лежат между 0 и 1.", bg: "bg-violet-900/50", border: "border-violet-500/40", textColor: "text-violet-200" },
      { emoji: "🎯", judul: "Связь с эмпирической вероятностью", isi: "Эмпирическая вероятность приближается к теоретической с ростом числа испытаний. Они дополняют друг друга: теоретическая даёт прогноз, эмпирическая — проверку.", bg: "bg-purple-900/50", border: "border-purple-500/40", textColor: "text-purple-200" },
    ],
    tips: [
      { emoji: "🔢", teks: "Порядок действий: (1) определите пространство исходов S, (2) определите событие A, (3) найдите n(A) и n(S), (4) разделите n(A)/n(S)." },
      { emoji: "💡", teks: "Вероятность всегда лежит между 0 и 1. Если у вас получилось больше 1 или отрицательное число, значит, точно есть ошибка! Сделайте эту проверку обязательной после вычислений." },
      { emoji: "🎲", teks: "Симметричный кубик: P(каждой грани) = 1/6. Правильная монета: P(О) = P(Р) = 1/2. Колода для бриджа: P(каждой карты) = 1/52. Запомните эти основные факты!" },
      { emoji: "🃏", teks: "Быстрая подсказка: в колоде для бриджа 4 туза, 13 червей, 12 картинок (валет + дама + король ×4) и 26 красных карт (червы + бубны). Они очень часто встречаются в задачах!" },
    ],
    kesimpulan: "Теоретическая вероятность — это сила математики предсказывать будущее, не дожидаясь его. От расчёта шансов на джекпот в лотерее до оценки эффективности вакцин — всё начинается с простой формулы P(A) = n(A)/n(S)!",
  } : language === "id" ? {
    judul: "Rangkuman — Peluang Teoretik",
    subjudul: "Peluang berdasarkan logika murni — tanpa perlu satu pun percobaan nyata!",
    ringkasan: [
      { emoji: "🧠", judul: "Apa Itu Peluang Teoretik?", isi: "Peluang yang dihitung menggunakan logika matematika dengan asumsi semua kemungkinan memiliki kesempatan sama besar (equally likely). Tidak perlu melakukan percobaan nyata.", bg: "bg-blue-900/50", border: "border-blue-500/40", textColor: "text-blue-200" },
      { emoji: "📐", judul: "Rumus Dasar", isi: "P(A) = n(A)/n(S). n(A) = banyak hasil yang diinginkan (anggota kejadian A). n(S) = banyak semua kemungkinan (anggota ruang sampel).", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      { emoji: "✅", judul: "Kejadian Pasti & Mustahil", isi: "Kejadian pasti: P(A) = 1 (pasti terjadi). Kejadian mustahil: P(A) = 0 (tidak mungkin terjadi). Semua peluang lain berada di antara 0 dan 1.", bg: "bg-violet-900/50", border: "border-violet-500/40", textColor: "text-violet-200" },
      { emoji: "🎯", judul: "Hubungan dengan Empirik", isi: "Peluang empirik mendekati peluang teoretik seiring bertambahnya percobaan. Keduanya saling melengkapi — teoretik memberi prediksi, empirik memberi verifikasi.", bg: "bg-purple-900/50", border: "border-purple-500/40", textColor: "text-purple-200" },
    ],
    tips: [
      { emoji: "🔢", teks: "Langkah sistematis: (1) Tentukan ruang sampel S, (2) Tentukan kejadian A yang diinginkan, (3) Hitung n(A) dan n(S), (4) Bagi n(A)/n(S)." },
      { emoji: "💡", teks: "Peluang selalu antara 0 dan 1. Jika hasilmu lebih dari 1 atau negatif, pasti ada kesalahan! Jadikan ini cek wajib setelah menghitung." },
      { emoji: "🎲", teks: "Dadu seimbang: P(tiap angka) = 1/6. Koin seimbang: P(G) = P(A) = 1/2. Kartu bridge: P(tiap kartu) = 1/52. Hafal fakta dasar ini!" },
      { emoji: "🃏", teks: "Trik cepat: untuk kartu bridge, ada 4 As, 13 kartu hati, 12 kartu gambar (J+Q+K x4), dan 26 kartu merah (hati+wajik). Sangat sering muncul di soal!" },
    ],
    kesimpulan: "Peluang teoretik adalah kekuatan matematika untuk memprediksi masa depan tanpa harus mengalaminya. Dari menghitung peluang jackpot lotere hingga memperkirakan efektivitas vaksin — semuanya bermula dari rumus sederhana P(A) = n(A)/n(S)!",
  } : language === "en" ? {
    judul: "Summary — Theoretical Probability",
    subjudul: "Probability based on pure logic — no experiment needed!",
    ringkasan: [
      { emoji: "🧠", judul: "What Is Theoretical Probability?", isi: "Probability calculated using mathematical logic, assuming all outcomes are equally likely. No real experiment is required.", bg: "bg-blue-900/50", border: "border-blue-500/40", textColor: "text-blue-200" },
      { emoji: "📐", judul: "Basic Formula", isi: "P(A) = n(A)/n(S). n(A) = number of desired outcomes (elements of event A). n(S) = total number of possible outcomes (elements of sample space).", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      { emoji: "✅", judul: "Certain & Impossible Events", isi: "Certain event: P(A) = 1 (always occurs). Impossible event: P(A) = 0 (can never occur). All other probabilities lie between 0 and 1.", bg: "bg-violet-900/50", border: "border-violet-500/40", textColor: "text-violet-200" },
      { emoji: "🎯", judul: "Relationship with Empirical", isi: "Empirical probability approaches theoretical probability as the number of trials increases. Both complement each other — theoretical gives predictions, empirical gives verification.", bg: "bg-purple-900/50", border: "border-purple-500/40", textColor: "text-purple-200" },
    ],
    tips: [
      { emoji: "🔢", teks: "Systematic steps: (1) Determine sample space S, (2) Identify event A, (3) Count n(A) and n(S), (4) Divide n(A)/n(S)." },
      { emoji: "💡", teks: "Probability is always between 0 and 1. If your result exceeds 1 or is negative, there's definitely a mistake! Make this a mandatory check after calculating." },
      { emoji: "🎲", teks: "Balanced die: P(each face) = 1/6. Fair coin: P(H) = P(T) = 1/2. Bridge cards: P(each card) = 1/52. Memorize these basic facts!" },
      { emoji: "🃏", teks: "Quick tip: in a bridge deck, there are 4 Aces, 13 hearts, 12 face cards (J+Q+K ×4), and 26 red cards (hearts+diamonds). These come up very often in problems!" },
    ],
    kesimpulan: "Theoretical probability is mathematics' power to predict the future without having to experience it. From calculating lottery jackpot odds to estimating vaccine effectiveness — it all starts from the simple formula P(A) = n(A)/n(S)!",
  } : {
    judul: "まとめ — 理論的確率",
    subjudul: "純粋な論理に基づく確率 — 実験は一切不要！",
    ringkasan: [
      { emoji: "🧠", judul: "理論的確率とは？", isi: "すべての結果が同様に確からしいという仮定のもと、数学的論理を使って計算される確率。実際の実験は不要です。", bg: "bg-blue-900/50", border: "border-blue-500/40", textColor: "text-blue-200" },
      { emoji: "📐", judul: "基本公式", isi: "P(A) = n(A)/n(S)。n(A) = 求めたい結果の数（事象Aの要素数）。n(S) = 起こりうる全結果の数（標本空間の要素数）。", bg: "bg-indigo-900/50", border: "border-indigo-500/40", textColor: "text-indigo-200" },
      { emoji: "✅", judul: "確実事象と不可能事象", isi: "確実事象：P(A) = 1（必ず起こる）。不可能事象：P(A) = 0（絶対に起こらない）。他のすべての確率は0と1の間。", bg: "bg-violet-900/50", border: "border-violet-500/40", textColor: "text-violet-200" },
      { emoji: "🎯", judul: "経験的確率との関係", isi: "試行回数が増えるにつれ、経験的確率は理論的確率に近づきます。両者は補い合う関係 — 理論が予測を与え、経験が検証を与えます。", bg: "bg-purple-900/50", border: "border-purple-500/40", textColor: "text-purple-200" },
    ],
    tips: [
      { emoji: "🔢", teks: "体系的な手順：(1)標本空間Sを決める、(2)事象Aを特定する、(3)n(A)とn(S)を数える、(4)n(A)/n(S)を計算する。" },
      { emoji: "💡", teks: "確率は常に0と1の間です。結果が1を超えたり負になったりした場合は必ず間違いがあります！計算後の必須チェックにしましょう。" },
      { emoji: "🎲", teks: "均等なサイコロ：P(各目) = 1/6。均等なコイン：P(表) = P(裏) = 1/2。トランプ：P(各カード) = 1/52。これらの基本事実を覚えましょう！" },
      { emoji: "🃏", teks: "早見メモ：トランプには4枚のエース、13枚のハート、12枚の絵札(J+Q+K×4)、26枚の赤いカード（ハート+ダイヤ）があります。問題に頻出です！" },
    ],
    kesimpulan: "理論的確率は、経験しなくても未来を予測できる数学の力です。宝くじの当選確率の計算からワクチンの有効性の推定まで — すべては簡単な公式P(A) = n(A)/n(S)から始まります！",
  };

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

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-x-hidden overflow-y-auto">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 pt-20 pb-12">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t.title}
        </h1>
        <p className="font-display text-sm font-semibold text-cyan-400 text-center mb-1">
          {t.subtitle}
        </p>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {t.breadcrumb}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">

          {/* ── PENGANTAR ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="intro" icon={<Lightbulb className="w-5 h-5" />} iconColor="text-yellow-400" title={t.sec1Title} />
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <p className="font-body text-sm text-white/80 leading-relaxed">
                  {t.intro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.defCards.map(({ term, icon, desc, color }) => (
                    <div key={term} className={`border ${color} rounded-xl p-3`}>
                      <p className="font-display text-sm font-bold mb-1">{icon} {term}</p>
                      <p className="font-body text-xs text-white/70 leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                  <p className="font-body text-sm text-yellow-200">
                    <strong>{t.tipKey}</strong>{" "}{t.tipText}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ── KONSEP & RUMUS ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="konsep1" icon={<Calculator className="w-5 h-5" />} iconColor="text-blue-400" title={t.sec2Title} />
            {true && (
              <div className="px-5 pb-5 space-y-5">

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-blue-300 mb-2">{t.intisariLabel}</p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {t.intisariText}{" "}
                    (<InlineMath math="n(A)" />){" "}
                    {t.intisariText2}{" "}
                    (<InlineMath math="n(S)" />).
                  </p>
                </div>

                {/* Rumus Utama */}
                <div className="bg-slate-800/60 border border-blue-500/30 rounded-xl p-4 space-y-3">
                  <p className="font-body text-xs font-bold text-blue-300 uppercase tracking-wide">{t.formulaLabel}</p>
                  <BlockMath math="P(A) = \frac{n(A)}{n(S)}" />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-body">
                    <div className="bg-blue-900/30 border border-blue-500/20 rounded-lg p-2 text-center">
                      <p className="text-blue-300 font-bold"><InlineMath math="P(A)" /></p>
                      <p className="text-white/60 mt-1">{t.fPA}</p>
                    </div>
                    <div className="bg-green-900/30 border border-green-500/20 rounded-lg p-2 text-center">
                      <p className="text-green-300 font-bold"><InlineMath math="n(A)" /></p>
                      <p className="text-white/60 mt-1">{t.fnA}</p>
                    </div>
                    <div className="bg-violet-900/30 border border-violet-500/20 rounded-lg p-2 text-center">
                      <p className="text-violet-300 font-bold"><InlineMath math="n(S)" /></p>
                      <p className="text-white/60 mt-1">{t.fnS}</p>
                    </div>
                  </div>
                </div>

                {/* Contoh Visual: Dadu */}
                <div className="space-y-3">
                  <p className="font-body text-sm font-bold text-white">{t.diceIllTitle}</p>
                  <div className="flex gap-2 justify-center flex-wrap">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <div key={n} className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 font-display text-xl font-bold
                        ${[2, 4, 6].includes(n) ? "bg-cyan-800/60 border-cyan-400 text-cyan-200" : "bg-white/10 border-white/20 text-white/60"}`}>
                        {n}
                      </div>
                    ))}
                  </div>
                  <p className="font-body text-xs text-center text-cyan-300">{t.diceIllNote}</p>
                  <div className="bg-slate-800/40 border border-cyan-500/20 rounded-lg p-3 text-sm font-body">
                    <BlockMath math={`P(${kGenap}) = \\frac{n(\\{2,4,6\\})}{n(\\{1,2,3,4,5,6\\})} = \\frac{3}{6} = \\frac{1}{2}`} />
                  </div>
                </div>

                {/* Tabel Peluang */}
                <div className="space-y-2">
                  <p className="font-body text-sm font-bold text-white">{t.tableTitle}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-body border-collapse">
                      <thead>
                        <tr className="bg-violet-900/50">
                          <th className="border border-violet-500/30 px-3 py-2 text-violet-200 text-left">{t.tKejadian}</th>
                          <th className="border border-violet-500/30 px-3 py-2 text-violet-200 text-center">{t.tAnggota}</th>
                          <th className="border border-violet-500/30 px-3 py-2 text-violet-200 text-center"><InlineMath math="n(A)" /></th>
                          <th className="border border-violet-500/30 px-3 py-2 text-violet-200 text-center"><InlineMath math="P(A)" /></th>
                        </tr>
                      </thead>
                      <tbody>
                        {t.tableRows.map(([k, a, n, p], i) => (
                          <tr key={i} className={i % 2 === 0 ? "bg-white/5" : ""}>
                            <td className="border border-white/10 px-3 py-2 text-white">{k}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-cyan-300">{a}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-green-300">{n}</td>
                            <td className="border border-white/10 px-3 py-2 text-center text-yellow-300">{p}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* ── CONTOH SOAL ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="contoh1" icon={<Target className="w-5 h-5" />} iconColor="text-yellow-400" title={t.sec3Title} />
            {true && (
              <div className="px-5 pb-5 space-y-6">

                {/* SOAL 1 — MUDAH */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={t.bMudah} color="bg-green-700/60 text-green-200" />
                    <p className="font-body text-sm font-semibold text-white">{t.soal} 1</p>
                  </div>
                  <div className="bg-green-900/30 border border-green-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90">{t.s1q}</p>
                  </div>
                  <div className="bg-slate-900/60 border border-green-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-green-300 uppercase">{t.pembahasan}</p>
                    <p className="font-body text-sm text-white/80">{t.s1step1}</p>
                    <BlockMath math="S = \{1, 2, 3, 4, 5, 6\},\quad n(S) = 6" />
                    <p className="font-body text-sm text-white/80">{t.s1step2}</p>
                    <BlockMath math="A = \{1, 3, 5\},\quad n(A) = 3" />
                    <p className="font-body text-sm text-white/80">{t.s1step3}</p>
                    <BlockMath math="P(A) = \frac{n(A)}{n(S)} = \frac{3}{6} = \frac{1}{2}" />
                    <div className="bg-green-900/20 border border-green-500/20 rounded p-2">
                      <p className="font-body text-xs text-green-300">
                        {t.s1key}{" "}
                        <InlineMath math="\frac{1}{2}" /> {t.s1keyOr} <InlineMath math={`0${dc}5`} />.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* SOAL 2 — SEDANG */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={t.bSedang} color="bg-yellow-700/60 text-yellow-200" />
                    <p className="font-body text-sm font-semibold text-white">{t.soal} 2</p>
                  </div>
                  <div className="bg-yellow-900/30 border border-yellow-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90" style={{ whiteSpace: "pre-line" }}>{t.s2q}</p>
                  </div>
                  <div className="bg-slate-900/60 border border-yellow-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-yellow-300 uppercase">{t.pembahasan}</p>
                    <BlockMath math="n(S) = 52" />
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s2a}</p>
                      <BlockMath math={`P(${kAs}) = \\frac{4}{52} = \\frac{1}{13}`} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s2b}</p>
                      <BlockMath math={`P(${kMerah}) = \\frac{26}{52} = \\frac{1}{2}`} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s2c}</p>
                      <BlockMath math={`P(${kKingHitam}) = \\frac{2}{52} = \\frac{1}{26}`} />
                    </div>
                    <div className="bg-yellow-900/20 border border-yellow-500/20 rounded p-2">
                      <p className="font-body text-xs text-yellow-300">
                        {t.s2tip} <InlineMath math="n(A)" /> {t.s2tip2}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10" />

                {/* SOAL 3 — SULIT */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge label={t.bSulit} color="bg-red-700/60 text-red-200" />
                    <p className="font-body text-sm font-semibold text-white">{t.soal} 3</p>
                  </div>
                  <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-4">
                    <p className="font-body text-sm text-white/90" style={{ whiteSpace: "pre-line" }}>{t.s3q}</p>
                  </div>
                  <div className="bg-slate-900/60 border border-red-500/20 rounded-lg p-4 space-y-3">
                    <p className="font-body text-xs font-bold text-red-300 uppercase">{t.pembahasan}</p>
                    <p className="font-body text-sm text-white/80">{t.s3ns} <InlineMath math="n(S) = 6 \times 6 = 36" /></p>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s3a}</p>
                      <div className="bg-slate-800/50 rounded-lg px-3 py-2 text-xs font-body text-white/70 mb-1">
                        {t.s3aPairs}
                      </div>
                      <BlockMath math={`P(${kJumlah7}) = \\frac{6}{36} = \\frac{1}{6}`} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s3b}</p>
                      <div className="bg-slate-800/50 rounded-lg px-3 py-2 text-xs font-body text-white/70 mb-1">
                        {t.s3bPairs}
                      </div>
                      <BlockMath math={`P(${kSelisih2}) = \\frac{8}{36} = \\frac{2}{9}`} />
                    </div>
                    <div>
                      <p className="font-body text-sm text-white/80 mb-1">{t.s3c}</p>
                      <div className="bg-slate-800/50 rounded-lg px-3 py-2 text-xs font-body text-white/70 mb-1 space-y-1">
                        {t.s3cRows.map((row, i) => (
                          <p key={i} className={i === t.s3cRows.length - 1 ? "font-bold text-white/90" : ""}>{row}</p>
                        ))}
                      </div>
                      <BlockMath math={`P(${kJumlahP}) = \\frac{15}{36} = \\frac{5}{12}`} />
                    </div>
                    <div className="bg-red-900/20 border border-red-500/20 rounded p-2">
                      <p className="font-body text-xs text-red-300">{t.s3tip}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ── RANGKUMAN ── */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <SectionHeader id="rangkuman" icon={<BookOpen className="w-5 h-5" />} iconColor="text-primary" title={t.sec4Title} />
            {true && (
              <div className="px-5 pb-5 space-y-3">
                <div className="grid grid-cols-1 gap-2 font-body text-sm">
                  {t.rPoints.map(({ poin, icon }) => (
                    <div key={poin} className="flex items-start gap-3 bg-slate-800/40 border border-white/10 rounded-lg px-4 py-3">
                      <span className="text-lg shrink-0">{icon}</span>
                      <p className="text-white/80">{poin}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mt-2">
                  <BlockMath math="P(A) = \frac{n(A)}{n(S)} \quad,\quad 0 \leq P(A) \leq 1" />
                </div>
              </div>
            )}
          </div>

          <RangkumanSection
            gradientFrom="from-blue-900"
            gradientVia="via-indigo-900"
            gradientTo="to-violet-900"
            borderColor="border-blue-500/40"
            accentColor="text-blue-300"
            headerIcon="⚖️"
            judul={rangkumanData.judul}
            subjudul={rangkumanData.subjudul}
            ringkasan={rangkumanData.ringkasan}
            rumus={[
              {
                label: language === "ms-MY" ? "Kebarangkalian Teori" : language === "zh-CN" ? "理论概率" : language === "ru" ? "Теоретическая вероятность" : language === "id" ? "Peluang Teoretik" : language === "en" ? "Theoretical Probability" : "理論的確率",
                rumus: "P(A) = \\frac{n(A)}{n(S)}",
                bg: "bg-blue-900/60",
                border: "border-blue-400/40",
                labelColor: "text-blue-300",
              },
              {
                label: language === "ms-MY" ? "Julat Kebarangkalian" : language === "zh-CN" ? "概率的取值范围" : language === "ru" ? "Диапазон вероятности" : language === "id" ? "Rentang Nilai Peluang" : language === "en" ? "Probability Range" : "確率の範囲",
                rumus: "0 \\leq P(A) \\leq 1",
                bg: "bg-indigo-900/60",
                border: "border-indigo-400/40",
                labelColor: "text-indigo-300",
              },
            ]}
            tips={rangkumanData.tips}
            kesimpulan={rangkumanData.kesimpulan}
            kesimpulanBg="bg-gradient-to-r from-blue-900/80 to-indigo-900/80"
            kesimpulanBorder="border-blue-400/50"
            kesimpulanTextColor="text-blue-100"
          />

          <div className="mt-4 text-center">
            <button
              onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/peluang"); }}
              className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
            >
              {t.backBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PeluangTeoretikPage;
