import { pickLang } from "@/lib/pickLang";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { BookOpen, Lightbulb, Calculator, Target, Layers, Percent, ArrowRightLeft } from "lucide-react";
import { playPopSound } from "@/hooks/useAudio";
import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";
import { useLanguage } from "@/contexts/LanguageContext";

const translations = {
  id: {
    pageTitle: "PECAHAN CAMPURAN DAN PERSEN",
    pageSubtitle: "Kelas 7 - Bilangan Rasional - Materi Matematika",
    summaryLabel: "Ringkasan Intisari",
    examplesLabel: "Contoh Soal dan Pembahasan",
    step: (n: number) => `Langkah ${n}:`,
    discuss: "PEMBAHASAN:",
    badgeEasy: "MUDAH", badgeMedium: "SEDANG", badgeHard: "SULIT",
    ex: (n: number) => `Contoh ${n}`,

    sec1Title: "Pecahan Campuran",
    sec1Summary: <><strong className="text-primary">Pecahan campuran</strong> adalah gabungan antara bilangan bulat dengan pecahan murni. Bayangkan kamu punya 2 pizza utuh ditambah setengah pizza lagi - itulah bentuk pecahan campuran <InlineMath math="2\frac{1}{2}" />!</>,
    sec1Desc: <>Pecahan campuran muncul ketika pembilang suatu pecahan <strong className="text-cyan-300">lebih besar</strong> dari penyebutnya. Misalnya <InlineMath math="\frac{7}{3}" /> dapat diubah menjadi pecahan campuran.</>,
    sec1PartA: <><InlineMath math="a" /> = <strong>Bilangan bulat</strong></>,
    sec1PartB: <><InlineMath math="\frac{b}{c}" /> = <strong>Pecahan murni</strong> (pembilang lebih kecil dari penyebut)</>,
    sec1VisualTitle: "Contoh Visual:",
    sec1Visual: <>Pecahan <InlineMath math="\frac{7}{3}" /> artinya 7 bagian dari keseluruhan yang masing-masing dibagi 3. Karena <InlineMath math="7 \div 3 = 2" /> sisa 1, maka <InlineMath math="\frac{7}{3} = 2\frac{1}{3}" /> (2 bulat dan <InlineMath math="\frac{1}{3}" /> sisa).</>,
    sec1StepsTitle: "Cara Mengubah Pecahan Biasa ke Pecahan Campuran:",
    sec1Step1: "Bagi pembilang dengan penyebut",
    sec1Step2: "Hasil bagi menjadi bilangan bulat",
    sec1Step3: "Sisa pembagian menjadi pembilang baru, penyebut tetap",
    sec1Formula: "\\frac{a}{b} = \\text{hasil bagi} + \\frac{\\text{sisa}}{b}",
    sec1Tip: <><strong>Tips:</strong> Pecahan campuran lebih mudah dibayangkan dalam kehidupan sehari-hari karena menggambarkan "berapa banyak utuh" ditambah "berapa sisa bagiannya".</>,

    ex1Q: <>Nyatakan <InlineMath math="\frac{8}{3}" /> sebagai pecahan campuran!</>,
    ex1s1: "Bagi pembilang dengan penyebut",
    ex1katex1: "8 \\div 3 = 2 \\text{ sisa } 2",
    ex1s2: "Tulis dalam bentuk pecahan campuran",
    ex1ans: <>Jadi, <InlineMath math="\frac{8}{3} = 2\frac{2}{3}" /></>,

    ex2Q: <>Nyatakan <InlineMath math="\frac{17}{5}" /> sebagai pecahan campuran, lalu nyatakan kembali dalam bentuk pecahan biasa untuk memverifikasi!</>,
    ex2s1: "Ubah ke pecahan campuran",
    ex2katex1: "17 \\div 5 = 3 \\text{ sisa } 2",
    ex2s2: "Verifikasi dengan mengubah kembali ke pecahan biasa",
    ex2ans: <>Jadi, <InlineMath math="\frac{17}{5} = 3\frac{2}{5}" /> (terverifikasi!)</>,

    ex3NegQ: <>Nyatakan <InlineMath math="-\frac{8}{3}" /> sebagai pecahan campuran!</>,
    ex3Negs1: "Pisahkan tanda negatif, lalu bagi nilai mutlaknya",
    ex3Negkatex1: "-(8 \\div 3) = -(2 \\text{ sisa } 2)",
    ex3Negs2: "Tulis dalam bentuk pecahan campuran dengan tanda negatif di depan",
    ex3Negans: <>Jadi, <InlineMath math="-\frac{8}{3} = -2\frac{2}{3}" /></>,

    ex4NegQ: <>Nyatakan <InlineMath math="-\frac{19}{4}" /> sebagai pecahan campuran!</>,
    ex4Negs1: "Pisahkan tanda negatif, lalu bagi nilai mutlaknya",
    ex4Negkatex1: "-(19 \\div 4) = -(4 \\text{ sisa } 3)",
    ex4Negs2: "Tulis dalam bentuk pecahan campuran dengan tanda negatif di depan",
    ex4Negans: <>Jadi, <InlineMath math="-\frac{19}{4} = -4\frac{3}{4}" /></>,

    sec2Title: "Konversi Pecahan Campuran dan Pecahan Biasa",
    sec2Summary: "Pecahan campuran dan pecahan biasa dapat saling dikonversi. Kemampuan ini sangat berguna saat melakukan operasi hitung seperti penjumlahan, pengurangan, perkalian, dan pembagian pecahan.",
    sec2ImpTitle: "Pecahan Biasa ke Campuran:",
    sec2ImpNote: "Hasil bagi = bulat, sisa = pembilang baru",
    sec2MixTitle: "Pecahan Campuran ke Biasa:",
    sec2MixNote: "Penyebut x bulat + pembilang",
    sec2Tip: <><strong>Tips Mudah Mengingat:</strong> Untuk mengubah pecahan campuran ke biasa, bayangkan "penyebut naik ke atas mengalikan bilangan bulat, lalu hasilnya ditambah pembilang".</>,

    ex4Q: <>Nyatakan <InlineMath math="2\frac{5}{6}" /> sebagai pecahan biasa!</>,
    ex4s1: "Gunakan rumus konversi",
    ex4s2: "Hitung pembilang baru",
    ex4ans: <>Jadi, <InlineMath math="2\frac{5}{6} = \frac{17}{6}" /></>,

    ex5Q: <>Nyatakan <InlineMath math="\frac{126}{12}" /> sebagai pecahan campuran dalam bentuk paling sederhana!</>,
    ex5s1: "Bagi pembilang dengan penyebut",
    ex5katex1: "126 \\div 12 = 10 \\text{ sisa } 6",
    ex5s2: "Tulis dalam bentuk pecahan campuran",
    ex5s3: "Sederhanakan pecahan (FPB 6 dan 12 adalah 6)",
    ex5ans: <>Jadi, <InlineMath math="\frac{126}{12} = 10\frac{1}{2}" /></>,

    convEx3Q: <>Nyatakan <InlineMath math="-2\frac{5}{6}" /> sebagai pecahan biasa!</>,
    convEx3s1: "Perhatikan bahwa tanda negatif berlaku untuk seluruh pecahan campuran",
    convEx3katex1: "-\\left(2\\frac{5}{6}\\right) = -\\frac{(6 \\times 2) + 5}{6}",
    convEx3s2: "Hitung pembilang lalu pertahankan tanda negatif",
    convEx3katex2: "= -\\frac{12 + 5}{6} = -\\frac{17}{6}",
    convEx3ans: <>Jadi, <InlineMath math="-2\frac{5}{6} = -\frac{17}{6}" /></>,

    convEx4Q: <>Nyatakan <InlineMath math="-4\frac{3}{7}" /> sebagai pecahan biasa!</>,
    convEx4s1: "Gunakan rumus konversi pada nilai positifnya, lalu pertahankan tanda negatif",
    convEx4katex1: "-\\left(4\\frac{3}{7}\\right) = -\\frac{(7 \\times 4) + 3}{7}",
    convEx4s2: "Hitung pembilang baru",
    convEx4katex2: "= -\\frac{28 + 3}{7} = -\\frac{31}{7}",
    convEx4ans: <>Jadi, <InlineMath math="-4\frac{3}{7} = -\frac{31}{7}" /></>,

    sec3Title: "Persen",
    sec3Summary: <><strong className="text-primary">Persen (%)</strong> adalah cara menyatakan pecahan dengan penyebut 100. Kata "persen" berasal dari bahasa Latin "per centum" yang berarti "per seratus". Persen sangat umum digunakan dalam kehidupan sehari-hari seperti diskon, pajak, dan statistik.</>,
    sec3Example: <>Contoh: <InlineMath math="25\% = \frac{25}{100} = \frac{1}{4}" /></>,
    sec3FormulaTitle: "Cara Mengubah Pecahan ke Persen:",
    sec3FormulaDesc: "Cara 1 — ubah pecahan menjadi pecahan senilai dengan penyebut 100. Pilih k sehingga b × k = 100, lalu tulis hasilnya sebagai persen. Cara 2 — kalikan pecahan dengan 100% lalu sederhanakan hasilnya.",

    ex7Q: <>Nyatakan <InlineMath math="\frac{7}{20}" /> dalam bentuk persen!</>,
    ex7s1: "Cara 1 — ubah menjadi pecahan senilai dengan penyebut 100",
    ex7s2: "Cara 2 — gunakan rumus dengan mengalikan 100%",
    ex7ans: <>Jadi, <InlineMath math="\frac{7}{20} = 35\%" /></>,

    ex8Q: <>Nyatakan <InlineMath math="\frac{2}{15}" /> dalam bentuk persen!</>,
    ex8s1: "Kalikan pecahan dengan 100%",
    ex8s2: "Sederhanakan hasilnya",
    ex8s3: "Mengapa tidak menggunakan pecahan senilai berpenyebut 100?",
    ex8Why: "Karena 15 bukan faktor dari 100, 100 ÷ 15 bukan bilangan bulat. Jadi, pecahan 2/15 tidak dapat diubah menjadi pecahan senilai dengan penyebut tepat 100.",
    ex8ans: <>Jadi, <InlineMath math="\frac{2}{15} = 13\frac{1}{3}\%" /></>,

    ex9Q: <>Dalam sebuah kelas terdapat 18 siswa putra dan 22 siswa putri. Pada suatu hari, 3 orang tidak masuk karena sakit. Berapa persen siswa yang tidak masuk sekolah?</>,
    ex9s1: "Hitung total siswa",
    ex9s2: "Nyatakan dalam pecahan",
    ex9s3: "Ubah ke persen",
    ex9katex1: "\\text{Total siswa} = 18 + 22 = 40 \\text{ siswa}",
    ex9katex2: "\\text{Siswa tidak masuk} = \\frac{3}{40}",
    ex9katex3: "\\frac{3}{40} \\times 100\\% = \\frac{300}{40}\\% = 7{,}5\\%",
    ex9ans: "Jadi, persentase siswa yang tidak masuk adalah 7,5%.",

    bonusTitle: "Aplikasi Persen dalam Kehidupan Sehari-hari:",
    bonus1: <><strong>Diskon:</strong> "Diskon 30%" artinya harga dikurangi <InlineMath math="\frac{30}{100}" /> dari harga asli.</>,
    bonus2: <><strong>Pajak:</strong> PPN 11% berarti membayar tambahan <InlineMath math="\frac{11}{100}" /> dari harga barang.</>,
    bonus3: <><strong>Bunga:</strong> Bunga tabungan 5% per tahun berarti tabungan bertambah <InlineMath math="\frac{5}{100}" /> dari saldo.</>,

    sumTitle: "🔀 RANGKUMAN LENGKAP",
    sumSubtitle: "Pecahan Campuran, Persen & Konversi — Kelas 7",
    sumSec1Label: "Pecahan Campuran & Persen — Konsep Utama",
    sumCards: [
      { label: "Pecahan Campuran: a b/c", desc: "Terdiri dari bagian bulat (a) dan bagian pecahan (b/c). Contoh: 2¾ = 2 + 3/4. Selalu ubah ke biasa untuk operasi!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      { label: "Campuran → Biasa: (a×c + b)/c", desc: "2¾ = (2×4 + 3)/4 = 11/4. Kalikan bagian bulat dengan penyebut, tambahkan pembilang, letakkan di atas penyebut.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Biasa → Campuran: bagi dan sisa", desc: "11 ÷ 4 = 2 sisa 3 → 2¾. Hasil bagi = bagian bulat, sisa = pembilang, penyebut tetap.", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Persen (%) = per seratus", desc: "75% = 75/100 = 3/4 = 0,75. Konversi: % → desimal (÷100), % → pecahan (/100 lalu sederhanakan).", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
      { label: "Menghitung Persen dari Suatu Nilai", desc: "p% dari n = (p/100) × n. Contoh: 25% dari 80 = (25/100) × 80 = 20.", color: "from-teal-900/70 to-teal-800/30 border-teal-500/50 text-teal-200" },
    ],
    sumSec2Label: "Tips & Trik Jitu",
    sumTips: [
      { icon: "🔄", tip: "Selalu ubah campuran ke biasa sebelum operasi", detail: "2¾ + 1½ → ubah ke 11/4 + 3/2 terlebih dahulu, baru jumlahkan. Jangan operasikan bagian bulat dan pecahan secara terpisah!", color: "bg-violet-900/30 border-violet-500/30" },
      { icon: "💯", tip: "Hafal konversi persen-pecahan umum", detail: "10%=1/10 | 20%=1/5 | 25%=1/4 | 33%≈1/3 | 50%=1/2 | 75%=3/4 | 100%=1. Hafal ini untuk perhitungan cepat!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "🎯", tip: "Persen dari n: kalikan n dengan persen/100", detail: "30% dari 150 = 150 × 30/100 = 150 × 3/10 = 45. Atau cepat: 10% dari 150 = 15, jadi 30% = 15 × 3 = 45!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "📊", tip: "Diskon, pajak, bunga semuanya pakai persen", detail: "Diskon 20% dari Rp 150.000 = 150.000 × 20/100 = Rp 30.000. Harga bayar = 150.000 − 30.000 = Rp 120.000.", color: "bg-cyan-900/30 border-cyan-500/30" },
    ],
    conclusionTitle: "KESIMPULAN",
    conclusionBody: <>Pecahan campuran, desimal, dan persen adalah <strong className="text-violet-300">tiga wajah dari satu konsep yang sama</strong>. Ketiganya bisa saling dikonversi! Kuasai cara mengubah antar bentuk ini, dan kamu akan siap menghadapi soal matematika maupun situasi kehidupan nyata — dari menghitung diskon belanja hingga memahami statistik dan grafik!</>,
    tags: ["Campuran ↔ Biasa", "% = /100", "Sederhanakan FPB", "p% dari n = n×p/100", "Diskon & Pajak"],
    doneLabel: "🏆 Selesai! Kamu sudah menguasai semua bentuk pecahan!",
    backBtn: "Kembali ke Bilangan Rasional",
  },
  en: {
    pageTitle: "MIXED NUMBERS AND PERCENTAGES",
    pageSubtitle: "Grade 7 - Rational Numbers - Mathematics",
    summaryLabel: "Key Summary",
    examplesLabel: "Examples and Solutions",
    step: (n: number) => `Step ${n}:`,
    discuss: "SOLUTION:",
    badgeEasy: "EASY", badgeMedium: "MEDIUM", badgeHard: "HARD",
    ex: (n: number) => `Example ${n}`,

    sec1Title: "Mixed Numbers",
    sec1Summary: <>A <strong className="text-primary">mixed number</strong> is a combination of a whole number and a proper fraction. Imagine you have 2 whole pizzas plus half a pizza — that's the mixed number <InlineMath math="2\frac{1}{2}" />!</>,
    sec1Desc: <>Mixed numbers appear when a fraction's numerator is <strong className="text-cyan-300">greater than</strong> its denominator. For example, <InlineMath math="\frac{7}{3}" /> can be expressed as a mixed number.</>,
    sec1PartA: <><InlineMath math="a" /> = <strong>Whole number part</strong></>,
    sec1PartB: <><InlineMath math="\frac{b}{c}" /> = <strong>Proper fraction part</strong> (numerator less than denominator)</>,
    sec1VisualTitle: "Visual Example:",
    sec1Visual: <>The fraction <InlineMath math="\frac{7}{3}" /> means 7 parts where each whole is divided into 3. Since <InlineMath math="7 \div 3 = 2" /> remainder 1, we get <InlineMath math="\frac{7}{3} = 2\frac{1}{3}" /> (2 wholes and <InlineMath math="\frac{1}{3}" /> left over).</>,
    sec1StepsTitle: "How to Convert an Improper Fraction to a Mixed Number:",
    sec1Step1: "Divide the numerator by the denominator",
    sec1Step2: "The quotient becomes the whole number part",
    sec1Step3: "The remainder becomes the new numerator; the denominator stays the same",
    sec1Formula: "\\frac{a}{b} = \\text{quotient} + \\frac{\\text{remainder}}{b}",
    sec1Tip: <><strong>Tip:</strong> Mixed numbers are easier to visualise in everyday life because they show "how many whole ones" plus "how much is left over".</>,

    ex1Q: <>Express <InlineMath math="\frac{8}{3}" /> as a mixed number!</>,
    ex1s1: "Divide the numerator by the denominator",
    ex1katex1: "8 \\div 3 = 2 \\text{ remainder } 2",
    ex1s2: "Write in mixed number form",
    ex1ans: <>So, <InlineMath math="\frac{8}{3} = 2\frac{2}{3}" /></>,

    ex2Q: <>Express <InlineMath math="\frac{17}{5}" /> as a mixed number, then convert it back to an improper fraction to verify!</>,
    ex2s1: "Convert to a mixed number",
    ex2katex1: "17 \\div 5 = 3 \\text{ remainder } 2",
    ex2s2: "Verify by converting back to an improper fraction",
    ex2ans: <>So, <InlineMath math="\frac{17}{5} = 3\frac{2}{5}" /> (verified!)</>,

    ex3NegQ: <>Express <InlineMath math="-\frac{8}{3}" /> as a mixed number!</>,
    ex3Negs1: "Separate the negative sign, then divide the absolute value",
    ex3Negkatex1: "-(8 \\div 3) = -(2 \\text{ remainder } 2)",
    ex3Negs2: "Write in mixed number form with the negative sign in front",
    ex3Negans: <>So, <InlineMath math="-\frac{8}{3} = -2\frac{2}{3}" /></>,

    ex4NegQ: <>Express <InlineMath math="-\frac{19}{4}" /> as a mixed number!</>,
    ex4Negs1: "Separate the negative sign, then divide the absolute value",
    ex4Negkatex1: "-(19 \\div 4) = -(4 \\text{ remainder } 3)",
    ex4Negs2: "Write in mixed number form with the negative sign in front",
    ex4Negans: <>So, <InlineMath math="-\frac{19}{4} = -4\frac{3}{4}" /></>,

    sec2Title: "Converting Mixed Numbers and Improper Fractions",
    sec2Summary: "Mixed numbers and improper fractions can be converted into each other. This skill is very useful when performing operations such as addition, subtraction, multiplication, and division of fractions.",
    sec2ImpTitle: "Improper Fraction to Mixed Number:",
    sec2ImpNote: "Quotient = whole part, remainder = new numerator",
    sec2MixTitle: "Mixed Number to Improper Fraction:",
    sec2MixNote: "Denominator × whole + numerator",
    sec2Tip: <><strong>Easy Memory Tip:</strong> To convert a mixed number to an improper fraction, think "the denominator goes up to multiply the whole number, then add the numerator".</>,

    ex4Q: <>Express <InlineMath math="2\frac{5}{6}" /> as an improper fraction!</>,
    ex4s1: "Apply the conversion formula",
    ex4s2: "Calculate the new numerator",
    ex4ans: <>So, <InlineMath math="2\frac{5}{6} = \frac{17}{6}" /></>,

    ex5Q: <>Express <InlineMath math="\frac{126}{12}" /> as a mixed number in its simplest form!</>,
    ex5s1: "Divide the numerator by the denominator",
    ex5katex1: "126 \\div 12 = 10 \\text{ remainder } 6",
    ex5s2: "Write in mixed number form",
    ex5s3: "Simplify the fraction (GCD of 6 and 12 is 6)",
    ex5ans: <>So, <InlineMath math="\frac{126}{12} = 10\frac{1}{2}" /></>,

    convEx3Q: <>Express <InlineMath math="-2\frac{5}{6}" /> as an improper fraction!</>,
    convEx3s1: "Note that the negative sign applies to the entire mixed number",
    convEx3katex1: "-\\left(2\\frac{5}{6}\\right) = -\\frac{(6 \\times 2) + 5}{6}",
    convEx3s2: "Calculate the numerator while keeping the negative sign",
    convEx3katex2: "= -\\frac{12 + 5}{6} = -\\frac{17}{6}",
    convEx3ans: <>So, <InlineMath math="-2\frac{5}{6} = -\frac{17}{6}" /></>,

    convEx4Q: <>Express <InlineMath math="-4\frac{3}{7}" /> as an improper fraction!</>,
    convEx4s1: "Apply the conversion formula to the positive value, then keep the negative sign",
    convEx4katex1: "-\\left(4\\frac{3}{7}\\right) = -\\frac{(7 \\times 4) + 3}{7}",
    convEx4s2: "Calculate the new numerator",
    convEx4katex2: "= -\\frac{28 + 3}{7} = -\\frac{31}{7}",
    convEx4ans: <>So, <InlineMath math="-4\frac{3}{7} = -\frac{31}{7}" /></>,

    sec3Title: "Percentages",
    sec3Summary: <><strong className="text-primary">Percent (%)</strong> is a way to express a fraction with a denominator of 100. The word "percent" comes from the Latin "per centum" meaning "per hundred". Percentages are widely used in everyday life — discounts, tax, and statistics.</>,
    sec3Example: <>Example: <InlineMath math="25\% = \frac{25}{100} = \frac{1}{4}" /></>,
    sec3FormulaTitle: "How to Convert a Fraction to a Percentage:",
    sec3FormulaDesc: "Method 1 — rewrite the fraction as an equivalent fraction with denominator 100. Choose k so that b × k = 100, then write the result as a percentage. Method 2 — multiply the fraction by 100% and simplify the result.",

    ex7Q: <>Express <InlineMath math="\frac{7}{20}" /> as a percentage!</>,
    ex7s1: "Method 1 — rewrite as an equivalent fraction with denominator 100",
    ex7s2: "Method 2 — use the formula by multiplying by 100%",
    ex7ans: <>So, <InlineMath math="\frac{7}{20} = 35\%" /></>,

    ex8Q: <>Express <InlineMath math="\frac{2}{15}" /> as a percentage!</>,
    ex8s1: "Multiply the fraction by 100%",
    ex8s2: "Simplify the result",
    ex8s3: "Why not use an equivalent fraction with denominator 100?",
    ex8Why: "Because 15 is not a factor of 100, 100 ÷ 15 is not a whole number. Therefore, 2/15 cannot be rewritten as an equivalent fraction with exactly 100 as its denominator.",
    ex8ans: <>So, <InlineMath math="\frac{2}{15} = 13\frac{1}{3}\%" /></>,

    ex9Q: <>A class has 18 male students and 22 female students. One day, 3 students were absent due to illness. What percentage of students were absent?</>,
    ex9s1: "Calculate the total number of students",
    ex9s2: "Express as a fraction",
    ex9s3: "Convert to a percentage",
    ex9katex1: "\\text{Total students} = 18 + 22 = 40 \\text{ students}",
    ex9katex2: "\\text{Absent students} = \\frac{3}{40}",
    ex9katex3: "\\frac{3}{40} \\times 100\\% = \\frac{300}{40}\\% = 7.5\\%",
    ex9ans: "So, 7.5% of students were absent.",

    bonusTitle: "Everyday Applications of Percentages:",
    bonus1: <><strong>Discount:</strong> "30% off" means the price is reduced by <InlineMath math="\frac{30}{100}" /> of the original price.</>,
    bonus2: <><strong>Tax:</strong> 11% VAT means paying an extra <InlineMath math="\frac{11}{100}" /> of the item's price.</>,
    bonus3: <><strong>Interest:</strong> 5% annual savings interest means the balance grows by <InlineMath math="\frac{5}{100}" /> per year.</>,

    sumTitle: "🔀 COMPLETE SUMMARY",
    sumSubtitle: "Mixed Numbers, Percentages & Conversion — Grade 7",
    sumSec1Label: "Mixed Numbers & Percentages — Key Concepts",
    sumCards: [
      { label: "Mixed Number: a b/c", desc: "Consists of a whole part (a) and a fraction part (b/c). Example: 2¾ = 2 + 3/4. Always convert to improper before operations!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      { label: "Mixed → Improper: (a×c + b)/c", desc: "2¾ = (2×4 + 3)/4 = 11/4. Multiply the whole part by the denominator, add the numerator, put over the denominator.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Improper → Mixed: divide and remainder", desc: "11 ÷ 4 = 2 remainder 3 → 2¾. Quotient = whole part, remainder = numerator, denominator stays.", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Percent (%) = per hundred", desc: "75% = 75/100 = 3/4 = 0.75. Convert: % → decimal (÷100), % → fraction (/100 then simplify).", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
      { label: "Calculating a Percentage of a Value", desc: "p% of n = (p/100) × n. Example: 25% of 80 = (25/100) × 80 = 20.", color: "from-teal-900/70 to-teal-800/30 border-teal-500/50 text-teal-200" },
    ],
    sumSec2Label: "Tips & Tricks",
    sumTips: [
      { icon: "🔄", tip: "Always convert mixed to improper before operations", detail: "2¾ + 1½ → convert to 11/4 + 3/2 first, then add. Never operate on the whole-number and fraction parts separately!", color: "bg-violet-900/30 border-violet-500/30" },
      { icon: "💯", tip: "Memorise common percent–fraction conversions", detail: "10%=1/10 | 20%=1/5 | 25%=1/4 | 33%≈1/3 | 50%=1/2 | 75%=3/4 | 100%=1. Know these for quick calculations!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "🎯", tip: "Percent of n: multiply n by percent/100", detail: "30% of 150 = 150 × 30/100 = 45. Quick way: 10% of 150 = 15, so 30% = 15 × 3 = 45!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "📊", tip: "Discounts, tax, interest all use percentages", detail: "20% off $150 = $150 × 20/100 = $30. Price to pay = $150 − $30 = $120.", color: "bg-cyan-900/30 border-cyan-500/30" },
    ],
    conclusionTitle: "CONCLUSION",
    conclusionBody: <>Mixed numbers, decimals, and percentages are <strong className="text-violet-300">three faces of the same concept</strong>. They can all be converted into each other! Master how to move between these forms, and you'll be ready for math problems and real-life situations — from calculating shopping discounts to understanding statistics and charts!</>,
    tags: ["Mixed ↔ Improper", "% = /100", "Simplify with GCD", "p% of n = n×p/100", "Discount & Tax"],
    doneLabel: "🏆 Done! You've mastered all fraction forms!",
    backBtn: "Back to Rational Numbers",
  },
  ja: {
    pageTitle: "帯分数とパーセント",
    pageSubtitle: "中学1年 - 有理数 - 数学",
    summaryLabel: "要点まとめ",
    examplesLabel: "例題と解説",
    step: (n: number) => `手順 ${n}：`,
    discuss: "解説：",
    badgeEasy: "基本", badgeMedium: "標準", badgeHard: "発展",
    ex: (n: number) => `例題 ${n}`,

    sec1Title: "帯分数",
    sec1Summary: <><strong className="text-primary">帯分数</strong>とは、整数と真分数の組み合わせです。ピザを2枚まるごと＋半分持っているとイメージしてください。それが帯分数 <InlineMath math="2\frac{1}{2}" /> です！</>,
    sec1Desc: <>分子が分母より<strong className="text-cyan-300">大きい</strong>分数（仮分数）は帯分数に変換できます。例えば <InlineMath math="\frac{7}{3}" /> は帯分数で表せます。</>,
    sec1PartA: <><InlineMath math="a" /> = <strong>整数部分</strong></>,
    sec1PartB: <><InlineMath math="\frac{b}{c}" /> = <strong>真分数部分</strong>（分子が分母より小さい）</>,
    sec1VisualTitle: "視覚的な例：",
    sec1Visual: <>分数 <InlineMath math="\frac{7}{3}" /> は、全体を3等分したものが7個分という意味です。<InlineMath math="7 \div 3 = 2" /> 余り1なので、<InlineMath math="\frac{7}{3} = 2\frac{1}{3}" />（整数2つと<InlineMath math="\frac{1}{3}" />の余り）になります。</>,
    sec1StepsTitle: "仮分数を帯分数に変換する方法：",
    sec1Step1: "分子を分母で割る",
    sec1Step2: "商が整数部分になる",
    sec1Step3: "余りが新しい分子になり、分母はそのまま",
    sec1Formula: "\\frac{a}{b} = \\text{商} + \\frac{\\text{余り}}{b}",
    sec1Tip: <><strong>ヒント：</strong>帯分数は「何個まるごと」＋「余りの分」という形なので、日常生活でイメージしやすいです。</>,

    ex1Q: <><InlineMath math="\frac{8}{3}" /> を帯分数で表せ！</>,
    ex1s1: "分子を分母で割る",
    ex1katex1: "8 \\div 3 = 2 \\text{ 余り } 2",
    ex1s2: "帯分数の形で書く",
    ex1ans: <>よって、<InlineMath math="\frac{8}{3} = 2\frac{2}{3}" /></>,

    ex2Q: <><InlineMath math="\frac{17}{5}" /> を帯分数で表し、仮分数に戻して確認せよ！</>,
    ex2s1: "帯分数に変換する",
    ex2katex1: "17 \\div 5 = 3 \\text{ 余り } 2",
    ex2s2: "仮分数に戻して確認する",
    ex2ans: <>よって、<InlineMath math="\frac{17}{5} = 3\frac{2}{5}" />（確認済み！）</>,

    ex3NegQ: <><InlineMath math="-\frac{8}{3}" /> を帯分数で表せ！</>,
    ex3Negs1: "負の符号を分け、絶対値を割る",
    ex3Negkatex1: "-(8 \\div 3) = -(2 \\text{ 余り } 2)",
    ex3Negs2: "負の符号を前に置いて帯分数の形で書く",
    ex3Negans: <>よって、<InlineMath math="-\frac{8}{3} = -2\frac{2}{3}" /></>,

    ex4NegQ: <><InlineMath math="-\frac{19}{4}" /> を帯分数で表せ！</>,
    ex4Negs1: "負の符号を分け、絶対値を割る",
    ex4Negkatex1: "-(19 \\div 4) = -(4 \\text{ 余り } 3)",
    ex4Negs2: "負の符号を前に置いて帯分数の形で書く",
    ex4Negans: <>よって、<InlineMath math="-\frac{19}{4} = -4\frac{3}{4}" /></>,

    sec2Title: "帯分数と仮分数の変換",
    sec2Summary: "帯分数と仮分数は相互に変換できます。この能力は分数の足し算・引き算・掛け算・割り算を行う際に非常に役立ちます。",
    sec2ImpTitle: "仮分数 → 帯分数：",
    sec2ImpNote: "商 = 整数部分、余り = 新しい分子",
    sec2MixTitle: "帯分数 → 仮分数：",
    sec2MixNote: "分母 × 整数 ＋ 分子",
    sec2Tip: <><strong>覚え方のコツ：</strong>帯分数を仮分数に変換するとき、「分母が上に上がって整数と掛け算し、その結果に分子を足す」とイメージしましょう。</>,

    ex4Q: <><InlineMath math="2\frac{5}{6}" /> を仮分数で表せ！</>,
    ex4s1: "変換公式を使う",
    ex4s2: "新しい分子を計算する",
    ex4ans: <>よって、<InlineMath math="2\frac{5}{6} = \frac{17}{6}" /></>,

    ex5Q: <><InlineMath math="\frac{126}{12}" /> を最も簡単な形の帯分数で表せ！</>,
    ex5s1: "分子を分母で割る",
    ex5katex1: "126 \\div 12 = 10 \\text{ 余り } 6",
    ex5s2: "帯分数の形で書く",
    ex5s3: "分数を約分する（6と12の最大公約数は6）",
    ex5ans: <>よって、<InlineMath math="\frac{126}{12} = 10\frac{1}{2}" /></>,

    convEx3Q: <><InlineMath math="-2\frac{5}{6}" /> を仮分数で表せ！</>,
    convEx3s1: "負の符号は帯分数全体にかかっていることに注意する",
    convEx3katex1: "-\\left(2\\frac{5}{6}\\right) = -\\frac{(6 \\times 2) + 5}{6}",
    convEx3s2: "負の符号を保ったまま分子を計算する",
    convEx3katex2: "= -\\frac{12 + 5}{6} = -\\frac{17}{6}",
    convEx3ans: <>よって、<InlineMath math="-2\frac{5}{6} = -\frac{17}{6}" /></>,

    convEx4Q: <><InlineMath math="-4\frac{3}{7}" /> を仮分数で表せ！</>,
    convEx4s1: "正の値に変換公式を使い、負の符号を保つ",
    convEx4katex1: "-\\left(4\\frac{3}{7}\\right) = -\\frac{(7 \\times 4) + 3}{7}",
    convEx4s2: "新しい分子を計算する",
    convEx4katex2: "= -\\frac{28 + 3}{7} = -\\frac{31}{7}",
    convEx4ans: <>よって、<InlineMath math="-4\frac{3}{7} = -\frac{31}{7}" /></>,

    sec3Title: "パーセント",
    sec3Summary: <><strong className="text-primary">パーセント（%）</strong>とは、分母を100とした分数の表し方です。"percent"はラテン語の"per centum"（100あたり）に由来します。パーセントは割引、税金、統計など日常生活で広く使われています。</>,
    sec3Example: <>例：<InlineMath math="25\% = \frac{25}{100} = \frac{1}{4}" /></>,
    sec3FormulaTitle: "分数をパーセントに変換する方法：",
    sec3FormulaDesc: "方法1 — 分母が100になるように同値分数に直します。b × k = 100となるkを選び、結果をパーセントで表します。方法2 — 分数に100%を掛けて計算します。",

    ex7Q: <><InlineMath math="\frac{7}{20}" /> をパーセントで表せ！</>,
    ex7s1: "方法1 — 分母が100の同値分数に直す",
    ex7s2: "方法2 — 公式を使って100%を掛ける",
    ex7ans: <>よって、<InlineMath math="\frac{7}{20} = 35\%" /></>,

    ex8Q: <><InlineMath math="\frac{2}{15}" /> をパーセントで表せ！</>,
    ex8s1: "分数に100%を掛ける",
    ex8s2: "結果を簡単にする",
    ex8s3: "なぜ分母が100の同値分数を使わないのか？",
    ex8Why: "15は100の約数ではなく、100 ÷ 15は整数になりません。そのため、2/15を分母がちょうど100の同値分数に直すことはできません。",
    ex8ans: <>よって、<InlineMath math="\frac{2}{15} = 13\frac{1}{3}\%" /></>,

    ex9Q: <>あるクラスに男子18人と女子22人がいます。ある日、3人が病気で欠席しました。欠席した生徒の割合は何パーセントですか？</>,
    ex9s1: "生徒の合計数を求める",
    ex9s2: "分数で表す",
    ex9s3: "パーセントに変換する",
    ex9katex1: "\\text{生徒数合計} = 18 + 22 = 40 \\text{ 人}",
    ex9katex2: "\\text{欠席生徒} = \\frac{3}{40}",
    ex9katex3: "\\frac{3}{40} \\times 100\\% = \\frac{300}{40}\\% = 7.5\\%",
    ex9ans: "よって、欠席した生徒の割合は7.5%です。",

    bonusTitle: "パーセントの日常生活への応用：",
    bonus1: <><strong>割引：</strong>「30%オフ」とは、元の価格から <InlineMath math="\frac{30}{100}" /> 分引かれることです。</>,
    bonus2: <><strong>税金：</strong>消費税11%とは、商品の価格の <InlineMath math="\frac{11}{100}" /> が追加されることです。</>,
    bonus3: <><strong>利息：</strong>年利5%とは、残高が毎年 <InlineMath math="\frac{5}{100}" /> ずつ増えることです。</>,

    sumTitle: "🔀 完全まとめ",
    sumSubtitle: "帯分数・パーセント・変換 — 中学1年",
    sumSec1Label: "帯分数とパーセント — 主要概念",
    sumCards: [
      { label: "帯分数：a b/c", desc: "整数部分(a)と分数部分(b/c)からなる。例：2¾ = 2 + 3/4。計算するときは必ず仮分数に変換！", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      { label: "帯分数 → 仮分数：(a×c + b)/c", desc: "2¾ = (2×4 + 3)/4 = 11/4。整数部分に分母を掛け、分子を足し、分母の上に置く。", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "仮分数 → 帯分数：割り算と余り", desc: "11 ÷ 4 = 2 余り 3 → 2¾。商 = 整数部分、余り = 分子、分母はそのまま。", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "パーセント(%) = 100分の〇", desc: "75% = 75/100 = 3/4 = 0.75。変換：% → 小数(÷100)、% → 分数(/100で約分)。", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
      { label: "ある値のパーセントを求める", desc: "n の p% = (p/100) × n。例：80の25% = (25/100) × 80 = 20。", color: "from-teal-900/70 to-teal-800/30 border-teal-500/50 text-teal-200" },
    ],
    sumSec2Label: "ヒントとコツ",
    sumTips: [
      { icon: "🔄", tip: "計算前に帯分数を必ず仮分数に変換する", detail: "2¾ + 1½ → まず11/4 + 3/2に変換してから計算する。整数部分と分数部分を別々に計算しないこと！", color: "bg-violet-900/30 border-violet-500/30" },
      { icon: "💯", tip: "よく使うパーセント・分数の変換を覚える", detail: "10%=1/10 | 20%=1/5 | 25%=1/4 | 33%≈1/3 | 50%=1/2 | 75%=3/4 | 100%=1。素早い計算のために暗記しよう！", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "🎯", tip: "n のパーセント：n にパーセント/100を掛ける", detail: "150の30% = 150 × 30/100 = 45。簡単な方法：150の10% = 15、30% = 15 × 3 = 45！", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "📊", tip: "割引・税金・利息はすべてパーセントを使う", detail: "$150の20%オフ = $150 × 20/100 = $30引き。支払額 = $150 − $30 = $120。", color: "bg-cyan-900/30 border-cyan-500/30" },
    ],
    conclusionTitle: "まとめ",
    conclusionBody: <>帯分数・小数・パーセントは<strong className="text-violet-300">同じ概念の3つの顔</strong>です。すべて相互に変換できます！これらの形式を使い分ける方法をマスターすれば、数学の問題だけでなく、ショッピングの割引計算から統計やグラフの理解まで、実生活でも活躍できます！</>,
    tags: ["帯分数↔仮分数", "% = /100", "GCDで約分", "n の p% = n×p/100", "割引・税金"],
    doneLabel: "🏆 完了！分数のすべての形式をマスターしました！",
    backBtn: "有理数に戻る",
  },
  "ms-MY": {
    pageTitle: "NOMBOR BERCAMPUR DAN PERATUS",
    pageSubtitle: "Tingkatan 1 - Nombor Rasional - Matematik",
    summaryLabel: "Ringkasan Utama",
    examplesLabel: "Contoh dan Penyelesaian",
    step: (n: number) => `Langkah ${n}:`,
    discuss: "PENYELESAIAN:",
    badgeEasy: "MUDAH", badgeMedium: "SEDERHANA", badgeHard: "SUKAR",
    ex: (n: number) => `Contoh ${n}`,

    sec1Title: "Nombor Bercampur",
    sec1Summary: <><strong className="text-primary">nombor bercampur</strong> ialah gabungan nombor bulat dan pecahan wajar. Bayangkan anda ada 2 biji piza penuh serta setengah piza — itulah nombor bercampur <InlineMath math="2\frac{1}{2}" />!</>,
    sec1Desc: <>Nombor bercampur wujud apabila pengangka sesuatu pecahan <strong className="text-cyan-300">lebih besar daripada</strong> penyebutnya. Sebagai contoh, <InlineMath math="\frac{7}{3}" /> boleh dinyatakan sebagai nombor bercampur.</>,
    sec1PartA: <><InlineMath math="a" /> = <strong>Bahagian nombor bulat</strong></>,
    sec1PartB: <><InlineMath math="\frac{b}{c}" /> = <strong>Bahagian pecahan wajar</strong> (pengangka lebih kecil daripada penyebut)</>,
    sec1VisualTitle: "Contoh Visual:",
    sec1Visual: <>Pecahan <InlineMath math="\frac{7}{3}" /> bermaksud 7 bahagian dengan setiap satu keseluruhan dibahagi 3. Oleh sebab <InlineMath math="7 \div 3 = 2" /> baki 1, kita peroleh <InlineMath math="\frac{7}{3} = 2\frac{1}{3}" /> (2 keseluruhan dan <InlineMath math="\frac{1}{3}" /> lagi sebagai baki).</>,
    sec1StepsTitle: "Cara Menukar Pecahan Tak Wajar kepada Nombor Bercampur:",
    sec1Step1: "Bahagikan pengangka dengan penyebut",
    sec1Step2: "Hasil bahagi menjadi bahagian nombor bulat",
    sec1Step3: "Baki menjadi pengangka baharu; penyebut kekal sama",
    sec1Formula: "\\frac{a}{b} = \\text{hasil bahagi} + \\frac{\\text{baki}}{b}",
    sec1Tip: <><strong>Petua:</strong> Nombor bercampur lebih mudah dibayangkan dalam kehidupan harian kerana menunjukkan "berapa yang penuh" serta "berapa bakinya".</>,

    ex1Q: <>Nyatakan <InlineMath math="\frac{8}{3}" /> sebagai nombor bercampur!</>,
    ex1s1: "Bahagikan pengangka dengan penyebut",
    ex1katex1: "8 \\div 3 = 2 \\text{ baki } 2",
    ex1s2: "Tulis dalam bentuk nombor bercampur",
    ex1ans: <>Jadi, <InlineMath math="\frac{8}{3} = 2\frac{2}{3}" /></>,

    ex2Q: <>Nyatakan <InlineMath math="\frac{17}{5}" /> sebagai nombor bercampur, kemudian tukar semula kepada pecahan tak wajar untuk menyemak!</>,
    ex2s1: "Tukar kepada nombor bercampur",
    ex2katex1: "17 \\div 5 = 3 \\text{ baki } 2",
    ex2s2: "Semak dengan menukar semula kepada pecahan tak wajar",
    ex2ans: <>Jadi, <InlineMath math="\frac{17}{5} = 3\frac{2}{5}" /> (disahkan!)</>,

    ex3NegQ: <>Nyatakan <InlineMath math="-\frac{8}{3}" /> sebagai nombor bercampur!</>,
    ex3Negs1: "Asingkan tanda negatif, kemudian bahagikan nilai mutlak",
    ex3Negkatex1: "-(8 \\div 3) = -(2 \\text{ baki } 2)",
    ex3Negs2: "Tulis dalam bentuk nombor bercampur dengan tanda negatif di hadapan",
    ex3Negans: <>Jadi, <InlineMath math="-\frac{8}{3} = -2\frac{2}{3}" /></>,

    ex4NegQ: <>Nyatakan <InlineMath math="-\frac{19}{4}" /> sebagai nombor bercampur!</>,
    ex4Negs1: "Asingkan tanda negatif, kemudian bahagikan nilai mutlak",
    ex4Negkatex1: "-(19 \\div 4) = -(4 \\text{ baki } 3)",
    ex4Negs2: "Tulis dalam bentuk nombor bercampur dengan tanda negatif di hadapan",
    ex4Negans: <>Jadi, <InlineMath math="-\frac{19}{4} = -4\frac{3}{4}" /></>,

    sec2Title: "Menukar Nombor Bercampur dan Pecahan Tak Wajar",
    sec2Summary: "Nombor bercampur dan pecahan tak wajar boleh ditukar antara satu sama lain. Kemahiran ini sangat berguna semasa melakukan operasi tambah, tolak, darab dan bahagi pecahan.",
    sec2ImpTitle: "Pecahan Tak Wajar kepada Nombor Bercampur:",
    sec2ImpNote: "Hasil bahagi = nombor bulat, baki = pengangka baharu",
    sec2MixTitle: "Nombor Bercampur kepada Pecahan Tak Wajar:",
    sec2MixNote: "Penyebut × nombor bulat + pengangka",
    sec2Tip: <><strong>Petua Mudah Ingat:</strong> Untuk menukar nombor bercampur kepada pecahan tak wajar, ingat "penyebut naik mendarab nombor bulat, kemudian tambah pengangka".</>,

    ex4Q: <>Nyatakan <InlineMath math="2\frac{5}{6}" /> sebagai pecahan tak wajar!</>,
    ex4s1: "Gunakan rumus penukaran",
    ex4s2: "Kira pengangka baharu",
    ex4ans: <>Jadi, <InlineMath math="2\frac{5}{6} = \frac{17}{6}" /></>,

    ex5Q: <>Nyatakan <InlineMath math="\frac{126}{12}" /> sebagai nombor bercampur dalam bentuk termudah!</>,
    ex5s1: "Bahagikan pengangka dengan penyebut",
    ex5katex1: "126 \\div 12 = 10 \\text{ baki } 6",
    ex5s2: "Tulis dalam bentuk nombor bercampur",
    ex5s3: "Permudahkan pecahan (FSTB bagi 6 dan 12 ialah 6)",
    ex5ans: <>Jadi, <InlineMath math="\frac{126}{12} = 10\frac{1}{2}" /></>,

    convEx3Q: <>Nyatakan <InlineMath math="-2\frac{5}{6}" /> sebagai pecahan tak wajar!</>,
    convEx3s1: "Perhatikan bahawa tanda negatif terpakai pada keseluruhan nombor bercampur",
    convEx3katex1: "-\\left(2\\frac{5}{6}\\right) = -\\frac{(6 \\times 2) + 5}{6}",
    convEx3s2: "Kira pengangka dengan mengekalkan tanda negatif",
    convEx3katex2: "= -\\frac{12 + 5}{6} = -\\frac{17}{6}",
    convEx3ans: <>Jadi, <InlineMath math="-2\frac{5}{6} = -\frac{17}{6}" /></>,

    convEx4Q: <>Nyatakan <InlineMath math="-4\frac{3}{7}" /> sebagai pecahan tak wajar!</>,
    convEx4s1: "Gunakan rumus penukaran pada nilai positif, kemudian kekalkan tanda negatif",
    convEx4katex1: "-\\left(4\\frac{3}{7}\\right) = -\\frac{(7 \\times 4) + 3}{7}",
    convEx4s2: "Kira pengangka baharu",
    convEx4katex2: "= -\\frac{28 + 3}{7} = -\\frac{31}{7}",
    convEx4ans: <>Jadi, <InlineMath math="-4\frac{3}{7} = -\frac{31}{7}" /></>,

    sec3Title: "Peratus",
    sec3Summary: <><strong className="text-primary">Peratus (%)</strong> ialah cara menyatakan pecahan dengan penyebut 100. Perkataan "peratus" berasal daripada bahasa Latin "per centum" yang bermaksud "bagi setiap seratus". Peratus banyak digunakan dalam kehidupan harian — diskaun, cukai dan statistik.</>,
    sec3Example: <>Contoh: <InlineMath math="25\% = \frac{25}{100} = \frac{1}{4}" /></>,
    sec3FormulaTitle: "Cara Menukar Pecahan kepada Peratus:",
    sec3FormulaDesc: "Cara 1 — tulis semula pecahan sebagai pecahan setara dengan penyebut 100. Pilih k supaya b × k = 100, kemudian tulis hasilnya sebagai peratus. Cara 2 — darabkan pecahan dengan 100% dan permudahkan hasilnya.",

    ex7Q: <>Nyatakan <InlineMath math="\frac{7}{20}" /> sebagai peratus!</>,
    ex7s1: "Cara 1 — tulis semula sebagai pecahan setara dengan penyebut 100",
    ex7s2: "Cara 2 — gunakan rumus dengan mendarab 100%",
    ex7ans: <>Jadi, <InlineMath math="\frac{7}{20} = 35\%" /></>,

    ex8Q: <>Nyatakan <InlineMath math="\frac{2}{15}" /> sebagai peratus!</>,
    ex8s1: "Darabkan pecahan dengan 100%",
    ex8s2: "Permudahkan hasilnya",
    ex8s3: "Mengapa tidak guna pecahan setara berpenyebut 100?",
    ex8Why: "Kerana 15 bukan faktor bagi 100, 100 ÷ 15 bukan nombor bulat. Oleh itu, 2/15 tidak boleh ditulis sebagai pecahan setara dengan penyebut tepat 100.",
    ex8ans: <>Jadi, <InlineMath math="\frac{2}{15} = 13\frac{1}{3}\%" /></>,

    ex9Q: <>Sebuah kelas mempunyai 18 murid lelaki dan 22 murid perempuan. Pada suatu hari, 3 murid tidak hadir kerana sakit. Berapa peratus murid yang tidak hadir?</>,
    ex9s1: "Kira jumlah murid",
    ex9s2: "Nyatakan sebagai pecahan",
    ex9s3: "Tukar kepada peratus",
    ex9katex1: "\\text{Jumlah murid} = 18 + 22 = 40 \\text{ orang}",
    ex9katex2: "\\text{Murid tidak hadir} = \\frac{3}{40}",
    ex9katex3: "\\frac{3}{40} \\times 100\\% = \\frac{300}{40}\\% = 7.5\\%",
    ex9ans: "Jadi, 7.5% murid tidak hadir.",

    bonusTitle: "Aplikasi Peratus dalam Kehidupan Harian:",
    bonus1: <><strong>Diskaun:</strong> "Diskaun 30%" bermaksud harga dikurangkan sebanyak <InlineMath math="\frac{30}{100}" /> daripada harga asal.</>,
    bonus2: <><strong>Cukai:</strong> Cukai 11% bermaksud membayar tambahan <InlineMath math="\frac{11}{100}" /> daripada harga barang.</>,
    bonus3: <><strong>Faedah:</strong> Faedah simpanan 5% setahun bermaksud baki bertambah sebanyak <InlineMath math="\frac{5}{100}" /> setiap tahun.</>,

    sumTitle: "🔀 RINGKASAN LENGKAP",
    sumSubtitle: "Nombor Bercampur, Peratus & Penukaran — Tingkatan 1",
    sumSec1Label: "Nombor Bercampur & Peratus — Konsep Utama",
    sumCards: [
      { label: "Nombor Bercampur: a b/c", desc: "Terdiri daripada bahagian bulat (a) dan bahagian pecahan (b/c). Contoh: 2¾ = 2 + 3/4. Sentiasa tukar kepada pecahan tak wajar sebelum operasi!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      { label: "Bercampur → Tak Wajar: (a×c + b)/c", desc: "2¾ = (2×4 + 3)/4 = 11/4. Darab nombor bulat dengan penyebut, tambah pengangka, letak atas penyebut.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Tak Wajar → Bercampur: bahagi dan baki", desc: "11 ÷ 4 = 2 baki 3 → 2¾. Hasil bahagi = nombor bulat, baki = pengangka, penyebut kekal.", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Peratus (%) = bagi setiap seratus", desc: "75% = 75/100 = 3/4 = 0.75. Tukar: % → perpuluhan (÷100), % → pecahan (/100 lalu permudahkan).", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
      { label: "Mengira Peratus daripada Suatu Nilai", desc: "p% daripada n = (p/100) × n. Contoh: 25% daripada 80 = (25/100) × 80 = 20.", color: "from-teal-900/70 to-teal-800/30 border-teal-500/50 text-teal-200" },
    ],
    sumSec2Label: "Petua & Helah",
    sumTips: [
      { icon: "🔄", tip: "Sentiasa tukar nombor bercampur kepada pecahan tak wajar sebelum operasi", detail: "2¾ + 1½ → tukar kepada 11/4 + 3/2 dahulu, kemudian tambah. Jangan operasikan bahagian bulat dan pecahan secara berasingan!", color: "bg-violet-900/30 border-violet-500/30" },
      { icon: "💯", tip: "Hafal penukaran peratus–pecahan yang lazim", detail: "10%=1/10 | 20%=1/5 | 25%=1/4 | 33%≈1/3 | 50%=1/2 | 75%=3/4 | 100%=1. Kuasai ini untuk pengiraan pantas!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "🎯", tip: "Peratus daripada n: darab n dengan peratus/100", detail: "30% daripada 150 = 150 × 30/100 = 45. Cara pantas: 10% daripada 150 = 15, jadi 30% = 15 × 3 = 45!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "📊", tip: "Diskaun, cukai, faedah semuanya menggunakan peratus", detail: "Diskaun 20% daripada RM150 = RM150 × 20/100 = RM30. Harga perlu dibayar = RM150 − RM30 = RM120.", color: "bg-cyan-900/30 border-cyan-500/30" },
    ],
    conclusionTitle: "KESIMPULAN",
    conclusionBody: <>Nombor bercampur, perpuluhan dan peratus ialah <strong className="text-violet-300">tiga wajah bagi konsep yang sama</strong>. Semuanya boleh ditukar antara satu sama lain! Kuasai cara bertukar antara bentuk ini, dan anda akan bersedia menghadapi soalan matematik serta situasi sebenar — daripada mengira diskaun membeli-belah hingga memahami statistik dan carta!</>,
    tags: ["Bercampur ↔ Tak Wajar", "% = /100", "Permudahkan dengan FSTB", "p% daripada n = n×p/100", "Diskaun & Cukai"],
    doneLabel: "🏆 Selesai! Anda sudah menguasai semua bentuk pecahan!",
    backBtn: "Kembali ke Nombor Rasional",
  },
  "zh-CN": {
    pageTitle: "带分数与百分数",
    pageSubtitle: "七年级 - 有理数 - 数学",
    summaryLabel: "要点总结",
    examplesLabel: "例题与解答",
    step: (n: number) => `第${n}步：`,
    discuss: "解答：",
    badgeEasy: "简单", badgeMedium: "中等", badgeHard: "困难",
    ex: (n: number) => `例题 ${n}`,

    sec1Title: "带分数",
    sec1Summary: <><strong className="text-primary">带分数</strong>是整数与真分数的组合。想象你有2个完整的比萨加上半个比萨——这就是带分数 <InlineMath math="2\frac{1}{2}" />!</>,
    sec1Desc: <>当分数的分子 <strong className="text-cyan-300">大于</strong> 分母时，就会出现带分数。例如， <InlineMath math="\frac{7}{3}" /> 可以表示为带分数。</>,
    sec1PartA: <><InlineMath math="a" /> = <strong>整数部分</strong></>,
    sec1PartB: <><InlineMath math="\frac{b}{c}" /> = <strong>真分数部分</strong> （分子小于分母）</>,
    sec1VisualTitle: "直观示例：",
    sec1Visual: <>分数 <InlineMath math="\frac{7}{3}" /> 表示7份，每个整体被分成3份。因为 <InlineMath math="7 \div 3 = 2" /> 余1，所以得到 <InlineMath math="\frac{7}{3} = 2\frac{1}{3}" /> （2个整体，还剩 <InlineMath math="\frac{1}{3}" /> ）。</>,
    sec1StepsTitle: "如何把假分数化为带分数：",
    sec1Step1: "用分子除以分母",
    sec1Step2: "商作为整数部分",
    sec1Step3: "余数作为新的分子，分母不变",
    sec1Formula: "\\frac{a}{b} = \\text{商} + \\frac{\\text{余数}}{b}",
    sec1Tip: <><strong>小技巧：</strong> 带分数在日常生活中更容易想象，因为它表示“有几个完整的”加上“还剩多少”。</>,

    ex1Q: <>把 <InlineMath math="\frac{8}{3}" /> 表示为带分数！</>,
    ex1s1: "用分子除以分母",
    ex1katex1: "8 \\div 3 = 2 \\text{ 余 } 2",
    ex1s2: "写成带分数形式",
    ex1ans: <>所以， <InlineMath math="\frac{8}{3} = 2\frac{2}{3}" /></>,

    ex2Q: <>把 <InlineMath math="\frac{17}{5}" /> 化为带分数，再化回假分数进行验证！</>,
    ex2s1: "化为带分数",
    ex2katex1: "17 \\div 5 = 3 \\text{ 余 } 2",
    ex2s2: "化回假分数进行验证",
    ex2ans: <>所以， <InlineMath math="\frac{17}{5} = 3\frac{2}{5}" /> （验证正确！）</>,

    ex3NegQ: <>把 <InlineMath math="-\frac{8}{3}" /> 表示为带分数！</>,
    ex3Negs1: "先分出负号，再对绝对值做除法",
    ex3Negkatex1: "-(8 \\div 3) = -(2 \\text{ 余 } 2)",
    ex3Negs2: "写成带分数，负号放在前面",
    ex3Negans: <>所以， <InlineMath math="-\frac{8}{3} = -2\frac{2}{3}" /></>,

    ex4NegQ: <>把 <InlineMath math="-\frac{19}{4}" /> 表示为带分数！</>,
    ex4Negs1: "先分出负号，再对绝对值做除法",
    ex4Negkatex1: "-(19 \\div 4) = -(4 \\text{ 余 } 3)",
    ex4Negs2: "写成带分数，负号放在前面",
    ex4Negans: <>所以， <InlineMath math="-\frac{19}{4} = -4\frac{3}{4}" /></>,

    sec2Title: "带分数与假分数的互化",
    sec2Summary: "带分数和假分数可以互相转换。在进行分数的加、减、乘、除运算时，这项技能非常有用。",
    sec2ImpTitle: "假分数化带分数：",
    sec2ImpNote: "商 = 整数部分，余数 = 新分子",
    sec2MixTitle: "带分数化假分数：",
    sec2MixNote: "分母 × 整数 + 分子",
    sec2Tip: <><strong>记忆口诀：</strong> 把带分数化为假分数时，记住“分母上去乘整数，再加上分子”。</>,

    ex4Q: <>把 <InlineMath math="2\frac{5}{6}" /> 化为假分数！</>,
    ex4s1: "套用互化公式",
    ex4s2: "计算新的分子",
    ex4ans: <>所以， <InlineMath math="2\frac{5}{6} = \frac{17}{6}" /></>,

    ex5Q: <>把 <InlineMath math="\frac{126}{12}" /> 化为最简形式的带分数！</>,
    ex5s1: "用分子除以分母",
    ex5katex1: "126 \\div 12 = 10 \\text{ 余 } 6",
    ex5s2: "写成带分数形式",
    ex5s3: "约分（6和12的最大公因数是6）",
    ex5ans: <>所以， <InlineMath math="\frac{126}{12} = 10\frac{1}{2}" /></>,

    convEx3Q: <>把 <InlineMath math="-2\frac{5}{6}" /> 化为假分数！</>,
    convEx3s1: "注意负号作用于整个带分数",
    convEx3katex1: "-\\left(2\\frac{5}{6}\\right) = -\\frac{(6 \\times 2) + 5}{6}",
    convEx3s2: "保留负号，计算分子",
    convEx3katex2: "= -\\frac{12 + 5}{6} = -\\frac{17}{6}",
    convEx3ans: <>所以， <InlineMath math="-2\frac{5}{6} = -\frac{17}{6}" /></>,

    convEx4Q: <>把 <InlineMath math="-4\frac{3}{7}" /> 化为假分数！</>,
    convEx4s1: "先对正数套用公式，再保留负号",
    convEx4katex1: "-\\left(4\\frac{3}{7}\\right) = -\\frac{(7 \\times 4) + 3}{7}",
    convEx4s2: "计算新的分子",
    convEx4katex2: "= -\\frac{28 + 3}{7} = -\\frac{31}{7}",
    convEx4ans: <>所以， <InlineMath math="-4\frac{3}{7} = -\frac{31}{7}" /></>,

    sec3Title: "百分数",
    sec3Summary: <><strong className="text-primary">百分数 (%)</strong> 是把分数表示成分母为100的一种方式。“百分”来自拉丁语“per centum”，意思是“每一百”。百分数在日常生活中应用广泛——折扣、税款和统计。</>,
    sec3Example: <>例如： <InlineMath math="25\% = \frac{25}{100} = \frac{1}{4}" /></>,
    sec3FormulaTitle: "如何把分数化为百分数：",
    sec3FormulaDesc: "方法一——把分数改写成分母为100的等值分数。选取k使得 b × k = 100，再写成百分数。方法二——将分数乘以100%并化简结果。",

    ex7Q: <>把 <InlineMath math="\frac{7}{20}" /> 化为百分数！</>,
    ex7s1: "方法一——改写成分母为100的等值分数",
    ex7s2: "方法二——用公式乘以100%",
    ex7ans: <>所以， <InlineMath math="\frac{7}{20} = 35\%" /></>,

    ex8Q: <>把 <InlineMath math="\frac{2}{15}" /> 化为百分数！</>,
    ex8s1: "将分数乘以100%",
    ex8s2: "化简结果",
    ex8s3: "为什么不用分母为100的等值分数？",
    ex8Why: "因为15不是100的因数，100 ÷ 15 不是整数。所以 2/15 无法改写成分母恰好为100的等值分数。",
    ex8ans: <>所以， <InlineMath math="\frac{2}{15} = 13\frac{1}{3}\%" /></>,

    ex9Q: <>某班有18名男生和22名女生。某天有3名学生因病缺席。缺席学生占百分之几？</>,
    ex9s1: "计算学生总人数",
    ex9s2: "表示为分数",
    ex9s3: "化为百分数",
    ex9katex1: "\\text{学生总数} = 18 + 22 = 40 \\text{ 人}",
    ex9katex2: "\\text{缺席学生} = \\frac{3}{40}",
    ex9katex3: "\\frac{3}{40} \\times 100\\% = \\frac{300}{40}\\% = 7.5\\%",
    ex9ans: "所以，缺席学生占7.5%。",

    bonusTitle: "百分数在生活中的应用：",
    bonus1: <><strong>折扣：</strong> “减价30%”表示价格降低了原价的 <InlineMath math="\frac{30}{100}" /> 。</>,
    bonus2: <><strong>税款：</strong> 11%的增值税表示需额外支付商品价格的 <InlineMath math="\frac{11}{100}" /> 。</>,
    bonus3: <><strong>利息：</strong> 年利率5%表示存款余额每年增加 <InlineMath math="\frac{5}{100}" /> 。</>,

    sumTitle: "🔀 完整总结",
    sumSubtitle: "带分数、百分数与互化 — 七年级",
    sumSec1Label: "带分数与百分数 — 核心概念",
    sumCards: [
      { label: "带分数：a b/c", desc: "由整数部分 (a) 和分数部分 (b/c) 组成。例如：2¾ = 2 + 3/4。运算前一定要先化为假分数！", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      { label: "带分数 → 假分数：(a×c + b)/c", desc: "2¾ = (2×4 + 3)/4 = 11/4。整数部分乘分母，加分子，写在分母之上。", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "假分数 → 带分数：相除取余", desc: "11 ÷ 4 = 2 余 3 → 2¾。商 = 整数部分，余数 = 分子，分母不变。", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "百分数 (%) = 每一百", desc: "75% = 75/100 = 3/4 = 0.75。互化：% → 小数（÷100），% → 分数（/100 后约分）。", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
      { label: "求一个数的百分之几", desc: "n 的 p% = (p/100) × n。例如：80的25% = (25/100) × 80 = 20。", color: "from-teal-900/70 to-teal-800/30 border-teal-500/50 text-teal-200" },
    ],
    sumSec2Label: "技巧与窍门",
    sumTips: [
      { icon: "🔄", tip: "运算前一定要把带分数化为假分数", detail: "2¾ + 1½ → 先化为 11/4 + 3/2 再相加。切勿把整数部分和分数部分分开运算！", color: "bg-violet-900/30 border-violet-500/30" },
      { icon: "💯", tip: "记住常用的百分数与分数互化", detail: "10%=1/10 | 20%=1/5 | 25%=1/4 | 33%≈1/3 | 50%=1/2 | 75%=3/4 | 100%=1。记住它们可快速计算！", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "🎯", tip: "求 n 的百分之几：n 乘以 百分数/100", detail: "150的30% = 150 × 30/100 = 45。速算：150的10% = 15，所以30% = 15 × 3 = 45！", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "📊", tip: "折扣、税款、利息都用到百分数", detail: "150元打八折（减20%）：150 × 20/100 = 30元。应付价格 = 150 − 30 = 120元。", color: "bg-cyan-900/30 border-cyan-500/30" },
    ],
    conclusionTitle: "结论",
    conclusionBody: <>带分数、小数和百分数是 <strong className="text-violet-300">同一概念的三种面貌</strong>。它们都可以互相转换！掌握这些形式之间的转换方法，你就能应对数学题和实际情境——从计算购物折扣到读懂统计图表！</>,
    tags: ["带分数 ↔ 假分数", "% = /100", "用最大公因数约分", "n 的 p% = n×p/100", "折扣与税款"],
    doneLabel: "🏆 完成！你已经掌握了分数的所有形式！",
    backBtn: "返回有理数",
  },
  "ru": {
    pageTitle: "СМЕШАННЫЕ ЧИСЛА И ПРОЦЕНТЫ",
    pageSubtitle: "7 класс - Рациональные числа - Математика",
    summaryLabel: "Главное",
    examplesLabel: "Примеры и решения",
    step: (n: number) => `Шаг ${n}:`,
    discuss: "РЕШЕНИЕ:",
    badgeEasy: "ЛЕГКО", badgeMedium: "СРЕДНЕ", badgeHard: "СЛОЖНО",
    ex: (n: number) => `Пример ${n}`,

    sec1Title: "Смешанные числа",
    sec1Summary: <><strong className="text-primary">смешанное число</strong> — это сумма целого числа и правильной дроби. Представь 2 целые пиццы и ещё половину — это смешанное число <InlineMath math="2\frac{1}{2}" />!</>,
    sec1Desc: <>Смешанные числа появляются, когда числитель дроби <strong className="text-cyan-300">больше</strong> знаменателя. Например, <InlineMath math="\frac{7}{3}" /> можно записать в виде смешанного числа.</>,
    sec1PartA: <><InlineMath math="a" /> = <strong>Целая часть</strong></>,
    sec1PartB: <><InlineMath math="\frac{b}{c}" /> = <strong>Дробная часть</strong> (числитель меньше знаменателя)</>,
    sec1VisualTitle: "Наглядный пример:",
    sec1Visual: <>Дробь <InlineMath math="\frac{7}{3}" /> означает 7 частей, где каждое целое разделено на 3. Так как <InlineMath math="7 \div 3 = 2" /> и остаток 1, получаем <InlineMath math="\frac{7}{3} = 2\frac{1}{3}" /> (2 целых и ещё <InlineMath math="\frac{1}{3}" /> ).</>,
    sec1StepsTitle: "Как перевести неправильную дробь в смешанное число:",
    sec1Step1: "Разделите числитель на знаменатель",
    sec1Step2: "Неполное частное становится целой частью",
    sec1Step3: "Остаток становится новым числителем, знаменатель не меняется",
    sec1Formula: "\\frac{a}{b} = \\text{частное} + \\frac{\\text{остаток}}{b}",
    sec1Tip: <><strong>Совет:</strong> Смешанные числа легче представить в жизни: они показывают, «сколько целых» и «сколько ещё осталось».</>,

    ex1Q: <>Запишите <InlineMath math="\frac{8}{3}" /> в виде смешанного числа!</>,
    ex1s1: "Разделите числитель на знаменатель",
    ex1katex1: "8 \\div 3 = 2 \\text{ ост. } 2",
    ex1s2: "Записываем в виде смешанного числа",
    ex1ans: <>Итак, <InlineMath math="\frac{8}{3} = 2\frac{2}{3}" /></>,

    ex2Q: <>Запишите <InlineMath math="\frac{17}{5}" /> в виде смешанного числа, затем переведите обратно в неправильную дробь для проверки!</>,
    ex2s1: "Переводим в смешанное число",
    ex2katex1: "17 \\div 5 = 3 \\text{ ост. } 2",
    ex2s2: "Проверяем обратным переводом в неправильную дробь",
    ex2ans: <>Итак, <InlineMath math="\frac{17}{5} = 3\frac{2}{5}" /> (проверено!)</>,

    ex3NegQ: <>Запишите <InlineMath math="-\frac{8}{3}" /> в виде смешанного числа!</>,
    ex3Negs1: "Отделяем знак минус и делим модуль числа",
    ex3Negkatex1: "-(8 \\div 3) = -(2 \\text{ ост. } 2)",
    ex3Negs2: "Записываем смешанное число со знаком минус впереди",
    ex3Negans: <>Итак, <InlineMath math="-\frac{8}{3} = -2\frac{2}{3}" /></>,

    ex4NegQ: <>Запишите <InlineMath math="-\frac{19}{4}" /> в виде смешанного числа!</>,
    ex4Negs1: "Отделяем знак минус и делим модуль числа",
    ex4Negkatex1: "-(19 \\div 4) = -(4 \\text{ ост. } 3)",
    ex4Negs2: "Записываем смешанное число со знаком минус впереди",
    ex4Negans: <>Итак, <InlineMath math="-\frac{19}{4} = -4\frac{3}{4}" /></>,

    sec2Title: "Перевод смешанных чисел и неправильных дробей",
    sec2Summary: "Смешанные числа и неправильные дроби можно переводить друг в друга. Это умение очень пригодится при сложении, вычитании, умножении и делении дробей.",
    sec2ImpTitle: "Неправильная дробь в смешанное число:",
    sec2ImpNote: "Частное = целая часть, остаток = новый числитель",
    sec2MixTitle: "Смешанное число в неправильную дробь:",
    sec2MixNote: "Знаменатель × целую часть + числитель",
    sec2Tip: <><strong>Как легко запомнить:</strong> Чтобы перевести смешанное число в неправильную дробь, помните: «знаменатель умножается на целую часть, затем прибавляется числитель».</>,

    ex4Q: <>Запишите <InlineMath math="2\frac{5}{6}" /> в виде неправильной дроби!</>,
    ex4s1: "Применяем правило перевода",
    ex4s2: "Вычисляем новый числитель",
    ex4ans: <>Итак, <InlineMath math="2\frac{5}{6} = \frac{17}{6}" /></>,

    ex5Q: <>Запишите <InlineMath math="\frac{126}{12}" /> в виде смешанного числа с несократимой дробной частью!</>,
    ex5s1: "Разделите числитель на знаменатель",
    ex5katex1: "126 \\div 12 = 10 \\text{ ост. } 6",
    ex5s2: "Записываем в виде смешанного числа",
    ex5s3: "Сокращаем дробь (НОД чисел 6 и 12 равен 6)",
    ex5ans: <>Итак, <InlineMath math="\frac{126}{12} = 10\frac{1}{2}" /></>,

    convEx3Q: <>Запишите <InlineMath math="-2\frac{5}{6}" /> в виде неправильной дроби!</>,
    convEx3s1: "Обратите внимание: знак минус относится ко всему смешанному числу",
    convEx3katex1: "-\\left(2\\frac{5}{6}\\right) = -\\frac{(6 \\times 2) + 5}{6}",
    convEx3s2: "Вычисляем числитель, сохраняя знак минус",
    convEx3katex2: "= -\\frac{12 + 5}{6} = -\\frac{17}{6}",
    convEx3ans: <>Итак, <InlineMath math="-2\frac{5}{6} = -\frac{17}{6}" /></>,

    convEx4Q: <>Запишите <InlineMath math="-4\frac{3}{7}" /> в виде неправильной дроби!</>,
    convEx4s1: "Применяем правило к положительному числу, затем ставим знак минус",
    convEx4katex1: "-\\left(4\\frac{3}{7}\\right) = -\\frac{(7 \\times 4) + 3}{7}",
    convEx4s2: "Вычисляем новый числитель",
    convEx4katex2: "= -\\frac{28 + 3}{7} = -\\frac{31}{7}",
    convEx4ans: <>Итак, <InlineMath math="-4\frac{3}{7} = -\frac{31}{7}" /></>,

    sec3Title: "Проценты",
    sec3Summary: <><strong className="text-primary">Процент (%)</strong> — это способ записать дробь со знаменателем 100. Слово «процент» происходит от латинского «per centum», то есть «на сотню». Проценты часто встречаются в жизни: скидки, налоги, статистика.</>,
    sec3Example: <>Например: <InlineMath math="25\% = \frac{25}{100} = \frac{1}{4}" /></>,
    sec3FormulaTitle: "Как перевести дробь в проценты:",
    sec3FormulaDesc: "Способ 1 — замените дробь равной ей дробью со знаменателем 100: подберите k так, чтобы b × k = 100, и запишите результат в процентах. Способ 2 — умножьте дробь на 100% и упростите результат.",

    ex7Q: <>Запишите <InlineMath math="\frac{7}{20}" /> в процентах!</>,
    ex7s1: "Способ 1 — приводим к знаменателю 100",
    ex7s2: "Способ 2 — умножаем на 100% по формуле",
    ex7ans: <>Итак, <InlineMath math="\frac{7}{20} = 35\%" /></>,

    ex8Q: <>Запишите <InlineMath math="\frac{2}{15}" /> в процентах!</>,
    ex8s1: "Умножаем дробь на 100%",
    ex8s2: "Упрощаем результат",
    ex8s3: "Почему не привести к знаменателю 100?",
    ex8Why: "Потому что 15 не является делителем 100, и 100 ÷ 15 — не целое число. Поэтому 2/15 нельзя записать равной дробью со знаменателем ровно 100.",
    ex8ans: <>Итак, <InlineMath math="\frac{2}{15} = 13\frac{1}{3}\%" /></>,

    ex9Q: <>В классе 18 мальчиков и 22 девочки. Однажды 3 ученика отсутствовали по болезни. Сколько процентов учеников отсутствовало?</>,
    ex9s1: "Находим общее число учеников",
    ex9s2: "Записываем в виде дроби",
    ex9s3: "Переводим в проценты",
    ex9katex1: "\\text{Всего учеников} = 18 + 22 = 40",
    ex9katex2: "\\text{Отсутствуют} = \\frac{3}{40}",
    ex9katex3: "\\frac{3}{40} \\times 100\\% = \\frac{300}{40}\\% = 7.5\\%",
    ex9ans: "Итак, отсутствовало 7,5% учеников.",

    bonusTitle: "Проценты в повседневной жизни:",
    bonus1: <><strong>Скидка:</strong> «Скидка 30%» означает, что цена снижена на <InlineMath math="\frac{30}{100}" /> первоначальной цены.</>,
    bonus2: <><strong>Налог:</strong> НДС 11% означает, что нужно доплатить <InlineMath math="\frac{11}{100}" /> цены товара.</>,
    bonus3: <><strong>Проценты по вкладу:</strong> 5% годовых по вкладу означают, что сумма ежегодно растёт на <InlineMath math="\frac{5}{100}" /> .</>,

    sumTitle: "🔀 ПОЛНЫЙ КОНСПЕКТ",
    sumSubtitle: "Смешанные числа, проценты и переводы — 7 класс",
    sumSec1Label: "Смешанные числа и проценты — главное",
    sumCards: [
      { label: "Смешанное число: a b/c", desc: "Состоит из целой части (a) и дробной (b/c). Пример: 2¾ = 2 + 3/4. Перед действиями переводите в неправильную дробь!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
      { label: "Смешанное → неправильная дробь: (a×c + b)/c", desc: "2¾ = (2×4 + 3)/4 = 11/4. Умножьте целую часть на знаменатель, прибавьте числитель, запишите над знаменателем.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Неправильная дробь → смешанное: деление с остатком", desc: "11 ÷ 4 = 2 ост. 3 → 2¾. Частное = целая часть, остаток = числитель, знаменатель тот же.", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Процент (%) = одна сотая", desc: "75% = 75/100 = 3/4 = 0,75. Перевод: % → десятичная дробь (÷100), % → обыкновенная (/100 и сократить).", color: "from-cyan-900/70 to-cyan-800/30 border-cyan-500/50 text-cyan-200" },
      { label: "Нахождение процента от числа", desc: "p% от n = (p/100) × n. Пример: 25% от 80 = (25/100) × 80 = 20.", color: "from-teal-900/70 to-teal-800/30 border-teal-500/50 text-teal-200" },
    ],
    sumSec2Label: "Советы и приёмы",
    sumTips: [
      { icon: "🔄", tip: "Перед действиями переводите смешанные числа в неправильные дроби", detail: "2¾ + 1½ → сначала 11/4 + 3/2, затем складываем. Не путайте целые и дробные части!", color: "bg-violet-900/30 border-violet-500/30" },
      { icon: "💯", tip: "Запомните частые соответствия процентов и дробей", detail: "10%=1/10 | 20%=1/5 | 25%=1/4 | 33%≈1/3 | 50%=1/2 | 75%=3/4 | 100%=1. Это ускоряет вычисления!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "🎯", tip: "Процент от n: умножьте n на процент/100", detail: "30% от 150 = 150 × 30/100 = 45. Быстро: 10% от 150 = 15, значит 30% = 15 × 3 = 45!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "📊", tip: "Скидки, налоги, вклады — всё это проценты", detail: "Скидка 20% с 1500 ₽ = 1500 × 20/100 = 300 ₽. К оплате = 1500 − 300 = 1200 ₽.", color: "bg-cyan-900/30 border-cyan-500/30" },
    ],
    conclusionTitle: "ВЫВОД",
    conclusionBody: <>Смешанные числа, десятичные дроби и проценты — это <strong className="text-violet-300">три лица одного понятия</strong>. Все они переводятся друг в друга! Освой эти переходы, и ты справишься и с задачами, и с жизненными ситуациями — от расчёта скидок до чтения статистики и диаграмм!</>,
    tags: ["Смешанное ↔ неправильная", "% = /100", "Сокращение через НОД", "p% от n = n×p/100", "Скидки и налоги"],
    doneLabel: "🏆 Готово! Ты освоил все формы записи дробей!",
    backBtn: "Назад к рациональным числам",
  },
};

const PecahanCampuranPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [expandedSections, setExpandedSections] = useState<string[]>(["pecahan-campuran", "konversi", "persen"]);
  const t = pickLang(translations, language);

  const toggleSection = (section: string) => {
    playPopSound();
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  void toggleSection;
  void expandedSections;

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        <BookOpen className="w-10 h-10 text-primary mx-auto mb-3" />
        <h1 className="font-display text-xl md:text-2xl font-bold text-primary text-glow-cyan mb-2 text-center">
          {t.pageTitle}
        </h1>
        <p className="text-white/50 text-xs text-center mb-6 font-body">
          {t.pageSubtitle}
        </p>

        <div className="flex flex-col gap-4 animate-slide-up">
          {/* Section 1: Pecahan Campuran */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <div className="w-full flex items-center px-5 py-4 text-left">
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-yellow-400" />
                <span className="font-body font-semibold text-white">{t.sec1Title}</span>
              </div>
            </div>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4" /> {t.summaryLabel}
                  </p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">{t.sec1Summary}</p>
                </div>

                <p className="font-body text-sm text-white/80 leading-relaxed">{t.sec1Desc}</p>

                <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="text-2xl font-bold text-primary">
                      <InlineMath math="a\frac{b}{c}" />
                    </div>
                    <div className="flex flex-col gap-1 text-sm font-body">
                      <p className="text-cyan-300">{t.sec1PartA}</p>
                      <p className="text-yellow-300">{t.sec1PartB}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-cyan-200 leading-relaxed">
                    <strong>{t.sec1VisualTitle}</strong> {t.sec1Visual}
                  </p>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-3">{t.sec1StepsTitle}</p>
                  <div className="space-y-2 font-body text-sm text-white/70">
                    <p><strong className="text-purple-300">{t.step(1)}</strong> {t.sec1Step1}</p>
                    <p><strong className="text-purple-300">{t.step(2)}</strong> {t.sec1Step2}</p>
                    <p><strong className="text-purple-300">{t.step(3)}</strong> {t.sec1Step3}</p>
                  </div>
                  <div className="bg-slate-900/50 rounded p-3 mt-3 text-center">
                    <BlockMath math={t.sec1Formula} />
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200 leading-relaxed">{t.sec1Tip}</p>
                </div>

                {/* Examples Section 1 */}
                <div className="border-t border-border pt-4 mt-4">
                  <p className="font-body text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-blue-400" /> {t.examplesLabel}
                  </p>

                  {/* Example 1 - Easy */}
                  <div className="border-l-4 border-green-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.badgeEasy}</span>
                      <span className="font-body font-semibold text-white">{t.ex(1)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex1Q}</p>
                    </div>
                    <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex1s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex1katex1} />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex1s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="\frac{8}{3} = 2\frac{2}{3}" />
                        </div>
                        <p className="text-primary font-semibold">{t.ex1ans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 2 - Medium */}
                  <div className="border-l-4 border-yellow-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.badgeMedium}</span>
                      <span className="font-body font-semibold text-white">{t.ex(2)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex2Q}</p>
                    </div>
                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex2s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex2katex1} />
                          <BlockMath math="\frac{17}{5} = 3\frac{2}{5}" />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex2s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="3\frac{2}{5} = \frac{(5 \times 3) + 2}{5} = \frac{15 + 2}{5} = \frac{17}{5}" />
                        </div>
                        <p className="text-primary font-semibold">{t.ex2ans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 3 - Negative */}
                  <div className="border-l-4 border-yellow-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.badgeMedium}</span>
                      <span className="font-body font-semibold text-white">{t.ex(3)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex3NegQ}</p>
                    </div>
                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex3Negs1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex3Negkatex1} />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex3Negs2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="-\frac{8}{3} = -2\frac{2}{3}" />
                        </div>
                        <p className="text-primary font-semibold">{t.ex3Negans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 4 - Negative */}
                  <div className="border-l-4 border-red-500 pl-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.badgeHard}</span>
                      <span className="font-body font-semibold text-white">{t.ex(4)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex4NegQ}</p>
                    </div>
                    <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex4Negs1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex4Negkatex1} />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex4Negs2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="-\frac{19}{4} = -4\frac{3}{4}" />
                        </div>
                        <p className="text-primary font-semibold">{t.ex4Negans}</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* Section 2: Konversi */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <div className="w-full flex items-center px-5 py-4 text-left">
              <div className="flex items-center gap-3">
                <ArrowRightLeft className="w-5 h-5 text-cyan-400" />
                <span className="font-body font-semibold text-white">{t.sec2Title}</span>
              </div>
            </div>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4" /> {t.summaryLabel}
                  </p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">{t.sec2Summary}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                    <p className="font-body text-sm font-semibold text-cyan-300 mb-2">{t.sec2ImpTitle}</p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <BlockMath math="\frac{a}{b} \rightarrow \text{÷}" />
                    </div>
                    <p className="font-body text-xs text-white/60 mt-2">{t.sec2ImpNote}</p>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                    <p className="font-body text-sm font-semibold text-purple-300 mb-2">{t.sec2MixTitle}</p>
                    <div className="bg-slate-900/50 rounded p-3">
                      <BlockMath math="a\frac{b}{c} = \frac{(c \times a) + b}{c}" />
                    </div>
                    <p className="font-body text-xs text-white/60 mt-2">{t.sec2MixNote}</p>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="font-body text-sm text-yellow-200 leading-relaxed">{t.sec2Tip}</p>
                </div>

                {/* Examples Section 2 */}
                <div className="border-t border-border pt-4 mt-4">
                  <p className="font-body text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-blue-400" /> {t.examplesLabel}
                  </p>

                  {/* Example 4 - Easy */}
                  <div className="border-l-4 border-green-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.badgeEasy}</span>
                      <span className="font-body font-semibold text-white">{t.ex(1)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex4Q}</p>
                    </div>
                    <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex4s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="2\frac{5}{6} = \frac{(6 \times 2) + 5}{6}" />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex4s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="= \frac{12 + 5}{6} = \frac{17}{6}" />
                        </div>
                        <p className="text-primary font-semibold">{t.ex4ans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 5 - Medium */}
                  <div className="border-l-4 border-yellow-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.badgeMedium}</span>
                      <span className="font-body font-semibold text-white">{t.ex(2)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex5Q}</p>
                    </div>
                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex5s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex5katex1} />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex5s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="\frac{126}{12} = 10\frac{6}{12}" />
                        </div>
                        <p><strong>{t.step(3)}</strong> {t.ex5s3}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="10\frac{6}{12} = 10\frac{6 \div 6}{12 \div 6} = 10\frac{1}{2}" />
                        </div>
                        <p className="text-primary font-semibold">{t.ex5ans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 3 - Negative */}
                  <div className="border-l-4 border-yellow-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.badgeMedium}</span>
                      <span className="font-body font-semibold text-white">{t.ex(3)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.convEx3Q}</p>
                    </div>
                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.convEx3s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.convEx3katex1} />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.convEx3s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.convEx3katex2} />
                        </div>
                        <p className="text-primary font-semibold">{t.convEx3ans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 4 - Negative */}
                  <div className="border-l-4 border-red-500 pl-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.badgeHard}</span>
                      <span className="font-body font-semibold text-white">{t.ex(4)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.convEx4Q}</p>
                    </div>
                    <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.convEx4s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.convEx4katex1} />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.convEx4s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.convEx4katex2} />
                        </div>
                        <p className="text-primary font-semibold">{t.convEx4ans}</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* Section 3: Persen */}
          <div className="bg-card/80 backdrop-blur border border-border rounded-xl overflow-hidden">
            <div className="w-full flex items-center px-5 py-4 text-left">
              <div className="flex items-center gap-3">
                <Percent className="w-5 h-5 text-green-400" />
                <span className="font-body font-semibold text-white">{t.sec3Title}</span>
              </div>
            </div>
            {true && (
              <div className="px-5 pb-5 space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-green-300 mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4" /> {t.summaryLabel}
                  </p>
                  <p className="font-body text-sm text-white/80 leading-relaxed">{t.sec3Summary}</p>
                </div>

                <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="text-xl font-bold text-primary">
                      <InlineMath math="x\% = \frac{x}{100}" />
                    </div>
                    <p className="text-white/60 text-sm font-body mt-2">{t.sec3Example}</p>
                  </div>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="font-body text-sm font-semibold text-purple-300 mb-3">{t.sec3FormulaTitle}</p>
                  <div className="space-y-3 text-white/70">
                    <div>
                      <p className="font-body text-sm mb-2">{pickLang({ id: "Cara 1 — Pecahan senilai dengan penyebut 100", en: "Method 1 — Equivalent fraction with denominator 100", ja: "方法1 — 分母が100の同値分数", "ms-MY": "Cara 1 — Pecahan setara dengan penyebut 100", "zh-CN": "方法一 — 分母为100的等值分数", ru: "Способ 1 — равная дробь со знаменателем 100" }, language)}</p>
                      <div className="bg-slate-900/50 rounded p-4 text-center">
                        <BlockMath math="\frac{a}{b} = \frac{a \times k}{b \times k} = \frac{a \times k}{100}\quad (b \times k = 100)" />
                      </div>
                    </div>
                    <div>
                      <p className="font-body text-sm mb-2">{pickLang({ id: "Cara 2 — Kalikan dengan 100%", en: "Method 2 — Multiply by 100%", ja: "方法2 — 100%を掛ける", "ms-MY": "Cara 2 — Darab dengan 100%", "zh-CN": "方法二 — 乘以100%", ru: "Способ 2 — умножить на 100%" }, language)}</p>
                      <div className="bg-slate-900/50 rounded p-4 text-center">
                        <BlockMath math="\frac{a}{b} = \frac{a}{b} \times 100\%" />
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-sm text-white/70 mt-3 leading-relaxed">{t.sec3FormulaDesc}</p>
                </div>

                {/* Examples Section 3 */}
                <div className="border-t border-border pt-4 mt-4">
                  <p className="font-body text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-blue-400" /> {t.examplesLabel}
                  </p>

                  {/* Example 7 - Easy */}
                  <div className="border-l-4 border-green-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">{t.badgeEasy}</span>
                      <span className="font-body font-semibold text-white">{t.ex(1)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex7Q}</p>
                    </div>
                    <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-green-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex7s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="\frac{7}{20} = \frac{7 \times 5}{20 \times 5} = \frac{35}{100} = 35\%" />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex7s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="\frac{7}{20} \times 100\% = \frac{7 \times 100}{20}\% = 35\%" />
                        </div>
                        <p className="text-primary font-semibold">{t.ex7ans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 8 - Medium */}
                  <div className="border-l-4 border-yellow-500 pl-4 space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <span className="bg-yellow-500/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">{t.badgeMedium}</span>
                      <span className="font-body font-semibold text-white">{t.ex(2)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex8Q}</p>
                    </div>
                    <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-yellow-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex8s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="\frac{2}{15} \times 100\% = \frac{200}{15}\%" />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex8s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="= \frac{200 \div 5}{15 \div 5}\% = \frac{40}{3}\%" />
                        </div>
                        <p><strong>{t.step(3)}</strong> {t.ex8s3}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math="= 13\frac{1}{3}\%" />
                        </div>
                        <p className="text-white/70">{t.ex8Why}</p>
                        <p className="text-primary font-semibold">{t.ex8ans}</p>
                      </div>
                    </div>
                  </div>

                  {/* Example 9 - Hard */}
                  <div className="border-l-4 border-red-500 pl-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded">{t.badgeHard}</span>
                      <span className="font-body font-semibold text-white">{t.ex(3)}</span>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <p className="font-body text-sm text-white">{t.ex9Q}</p>
                    </div>
                    <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
                      <p className="font-body text-xs font-semibold text-red-400 mb-3">{t.discuss}</p>
                      <div className="space-y-2 font-body text-sm text-white/80">
                        <p><strong>{t.step(1)}</strong> {t.ex9s1}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex9katex1} />
                        </div>
                        <p><strong>{t.step(2)}</strong> {t.ex9s2}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex9katex2} />
                        </div>
                        <p><strong>{t.step(3)}</strong> {t.ex9s3}</p>
                        <div className="bg-slate-900/50 rounded p-3">
                          <BlockMath math={t.ex9katex3} />
                        </div>
                        <p className="text-primary font-semibold">{t.ex9ans}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bonus */}
                <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 mt-4">
                  <p className="font-body text-sm font-semibold text-accent mb-3">{t.bonusTitle}</p>
                  <ul className="space-y-2 font-body text-sm text-white/80">
                    <li className="flex items-start gap-2">
                      <span className="text-accent">1.</span>
                      <span>{t.bonus1}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">2.</span>
                      <span>{t.bonus2}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">3.</span>
                      <span>{t.bonus3}</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div className="mt-2 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <div className="bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-500 px-5 py-4 text-center">
              <p className="font-display text-lg font-bold text-white tracking-wide">{t.sumTitle}</p>
              <p className="font-body text-xs text-white/80 mt-0.5">{t.sumSubtitle}</p>
            </div>
            <div className="bg-slate-900/90 backdrop-blur px-5 py-5 space-y-5">
              <div className="space-y-2">
                <p className="font-body text-xs font-bold text-violet-300 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-violet-500/30 border border-violet-500 flex items-center justify-center text-[10px]">1</span>
                  {t.sumSec1Label}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {t.sumCards.map(({ label, desc, color }) => (
                    <div key={label} className={`bg-gradient-to-r ${color} border rounded-xl px-4 py-3 flex gap-3 items-start`}>
                      <div className="mt-0.5 w-2 h-2 rounded-full bg-current shrink-0 opacity-70" />
                      <div><p className="font-body text-xs font-bold">{label}</p><p className="font-body text-xs text-white/65 mt-0.5">{desc}</p></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-body text-xs font-bold text-yellow-300 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-yellow-500/30 border border-yellow-500 flex items-center justify-center text-[10px]">2</span>
                  {t.sumSec2Label}
                </p>
                <div className="space-y-2">
                  {t.sumTips.map(({ icon, tip, detail, color }) => (
                    <div key={tip} className={`${color} border rounded-xl p-3 flex gap-3`}>
                      <span className="text-xl shrink-0 mt-0.5">{icon}</span>
                      <div><p className="font-body text-xs font-bold text-white">{tip}</p><p className="font-body text-xs text-white/60 mt-0.5 leading-relaxed">{detail}</p></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-violet-500/20 via-indigo-500/15 to-blue-500/20 border border-white/20 rounded-2xl p-5 text-center space-y-3">
                <div className="text-3xl">🌌</div>
                <p className="font-display text-base font-bold text-white">{t.conclusionTitle}</p>
                <p className="font-body text-sm text-white/80 leading-relaxed">{t.conclusionBody}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-1">
                  {t.tags.map(tag => (
                    <span key={tag} className="bg-white/10 border border-white/20 text-white/80 text-xs font-body px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <p className="font-display text-sm font-semibold text-yellow-300 mt-2">{t.doneLabel}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => { playPopSound(); navigate("/buku-animasi-matematika/bilangan-rasional"); }}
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

export default PecahanCampuranPage;
