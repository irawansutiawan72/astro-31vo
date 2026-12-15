import { pickLang } from "@/lib/pickLang";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Calculator, RefreshCw } from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import { useLanguage } from "@/contexts/LanguageContext";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

const translations = {
  id: {
    backLink: "Kembali ke Bilangan Rasional",
    pageTitle: "Bentuk Desimal",
    pageSubtitle: "Memahami bilangan desimal dan konversinya dengan pecahan",
    sec1Title: "1. Memahami Bilangan Desimal",
    summaryLabel: "Ringkasan Intisari",
    sec1SummaryBody: "Bilangan desimal adalah cara penulisan bilangan menggunakan tanda koma untuk memisahkan bagian bulat dan bagian pecahan.",
    sec1PlaceTitle: "Nilai Tempat dalam Bilangan Desimal:",
    sec1PlaceExample: "Contoh: 2345,678",
    sec1Place: [
      "2 = ribuan (2000)", "3 = ratusan (300)", "4 = puluhan (40)", "5 = satuan (5)",
      "6 = persepuluhan (6/10)", "7 = perseratusan (7/100)", "8 = perseribu (8/1000)",
    ],
    badgeEasy: "Mudah", badgeMedium: "Sedang", badgeHard: "Sulit",
    discussLabel: "Pembahasan:",
    ex1Q: "Tentukan nilai tempat angka 7 pada bilangan 3,478!",
    ex1Body: "3 = satuan, 4 = persepuluhan, 7 = perseratusan, 8 = perseribu",
    ex1Ans: "Jadi, angka 7 berada di tempat perseratusan.",
    ex2Q: "Nyatakan 2345,678 dalam bentuk penjumlahan nilai tempat!",
    ex2KaTeX: "2345{,}678 = 2000 + 300 + 40 + 5 + 0{,}6 + 0{,}07 + 0{,}008",
    ex2Ans: "Setiap digit dikalikan dengan nilai tempatnya.",
    ex3Q: "Nyatakan 4,67 sebagai pecahan campuran!",
    ex3Body: "4,67 memiliki 2 angka di belakang koma (perseratusan)",
    ex3KaTeX: "4{,}67 = 4\\frac{67}{100}",
    ex3Ans: "Jadi, 4,67 sama dengan 4 67/100",
    sec2Title: "2. Mengubah Pecahan ke Desimal",
    sec2SummaryBody: "Ada dua cara: (1) mengubah penyebut menjadi 10, 100, atau 1000, dan (2) membagi pembilang dengan penyebut.",
    tipLabel: "Tips:",
    sec2TipBody: "Jika penyebut sulit diubah menjadi 10/100/1000, gunakan cara pembagian!",
    ex4Q: "Ubah 3/5 menjadi bentuk desimal!",
    ex4KaTeX: "\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10} = 0{,}6",
    ex4Ans: "Jadi, 3/5 = 0,6",
    ex5Q: "Ubah 4/125 menjadi bentuk desimal!",
    ex5KaTeX: "\\frac{4}{125} = \\frac{4 \\times 8}{125 \\times 8} = \\frac{32}{1000} = 0{,}032",
    ex5Ans: "Jadi, 4/125 = 0,032",
    ex6Q: "Ubah 7/11 menjadi desimal (4 tempat desimal)!",
    ex6Body: "Penyebut 11 tidak bisa diubah ke 10/100/1000, gunakan pembagian:",
    ex6KaTeX: "7 \\div 11 = 0{,}6363...",
    ex6Ans: "Jadi, 7/11 = 0,6363 (desimal berulang)",
    sec3Title: "3. Mengubah Desimal ke Pecahan",
    sec3SummaryBody: "Hitung jumlah angka di belakang koma untuk menentukan penyebutnya.",
    sec3RuleTitle: "Aturan Penyebut:",
    sec3Rules: ["1 angka = penyebut 10", "2 angka = penyebut 100", "3 angka = penyebut 1000"],
    ex7Q: "Ubah 0,6 menjadi pecahan!",
    ex7KaTeX: "0{,}6 = \\frac{6}{10} = \\frac{3}{5}",
    ex7Ans: "Jadi, 0,6 = 3/5",
    ex8Q: "Ubah 0,125 menjadi pecahan paling sederhana!",
    ex8KaTeX: "0{,}125 = \\frac{125}{1000} = \\frac{1}{8}",
    ex8Ans: "Jadi, 0,125 = 1/8",
    ex9Q: "Ubah 0,000289 menjadi pecahan!",
    ex9Body: "6 angka di belakang koma, penyebut = 1000000",
    ex9KaTeX: "0{,}000289 = \\frac{289}{1000000}",
    ex9Ans: "Jadi, 0,000289 = 289/1000000",
    sec4Title: "4. Desimal Berulang ke Pecahan",
    sec4SummaryBody: "Desimal berulang adalah desimal yang memiliki satu angka atau lebih yang terus berulang tanpa berhenti. Gunakan garis di atas angka yang berulang, misalnya 0,3̅ = 0,3333...",
    sec4NotationTitle: "Cara mengenali dan menuliskannya:",
    sec4Notation: [
      "0,3̅ = 0,3333... (angka 3 berulang)",
      "0,2̅7̅ = 0,272727... (kelompok 27 berulang)",
      "0,16̅ = 0,1666... (angka 6 berulang setelah 1)",
    ],
    ex10Q: "Ubah 0,3̅ menjadi pecahan!",
    ex10Body: "Misalkan x = 0,3333.... Kalikan 10 karena 1 angka yang berulang.",
    ex10KaTeX: "x=0{,}\\overline{3}\\quad\\Rightarrow\\quad 10x=3{,}\\overline{3}\\quad\\Rightarrow\\quad 10x-x=3\\quad\\Rightarrow\\quad 9x=3\\quad\\Rightarrow\\quad x=\\frac{3}{9}=\\frac{1}{3}",
    ex10Ans: "Jadi, 0,3̅ = 1/3.",
    ex11Q: "Ubah 0,2̅7̅ menjadi pecahan!",
    ex11Body: "Ada 2 angka yang berulang, jadi kalikan x dengan 100 agar bagian berulang sejajar.",
    ex11KaTeX: "x=0{,}\\overline{27}\\quad\\Rightarrow\\quad 100x=27{,}\\overline{27}\\quad\\Rightarrow\\quad 100x-x=27\\quad\\Rightarrow\\quad 99x=27\\quad\\Rightarrow\\quad x=\\frac{27}{99}=\\frac{3}{11}",
    ex11Ans: "Jadi, 0,2̅7̅ = 3/11.",
    ex12Q: "Ubah 0,16̅ menjadi pecahan!",
    ex12Body: "Ada 1 angka tidak berulang dan 1 angka berulang. Gunakan 10x dan 100x, lalu kurangkan.",
    ex12KaTeX: "x=0{,}1\\overline{6}\\quad\\Rightarrow\\quad 10x=1{,}\\overline{6}\\quad\\Rightarrow\\quad 100x=16{,}\\overline{6}\\quad\\Rightarrow\\quad 100x-10x=15\\quad\\Rightarrow\\quad 90x=15\\quad\\Rightarrow\\quad x=\\frac{15}{90}=\\frac{1}{6}",
    ex12Ans: "Jadi, 0,16̅ = 1/6.",
    sec4TipLabel: "Pola cepat:",
    sec4TipBody: "Jika semua angka setelah koma berulang, penyebut awalnya terdiri dari angka 9. Jika ada angka yang tidak berulang di depan, tambahkan angka 0 pada penyebut untuk setiap angka tersebut.",
    sumTitle: "🔢 RANGKUMAN LENGKAP",
    sumSubtitle: "Bentuk Desimal — Kelas 7",
    sumSec1: "Konsep Bentuk Desimal",
    sumCards: [
      { label: "Desimal = Pecahan dengan penyebut 10ⁿ", desc: "0,3 = 3/10 | 0,45 = 45/100 | 0,125 = 125/1000. Hitung angka di belakang koma untuk tahu penyebutnya!", color: "from-sky-900/70 to-sky-800/30 border-sky-500/50 text-sky-200" },
      { label: "Konversi Pecahan → Desimal", desc: "Cara 1: bagi pembilang ÷ penyebut. 3/4 = 3÷4 = 0,75. Cara 2: jadikan penyebut 10ⁿ. 3/4 = 75/100 = 0,75", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Konversi Desimal → Pecahan", desc: "Tuliskan angkanya sebagai pembilang dengan penyebut 10ⁿ sesuai jumlah desimal, lalu sederhanakan dengan FPB.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Desimal berulang dan berhenti", desc: "1/3 = 0,333... (berulang). 1/4 = 0,25 (berhenti). Penyebut hanya faktor 2 dan 5 → desimal berhenti!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
    ],
    sumSec2: "Tips & Trik Jitu",
    sumTips: [
      { icon: "🔑", tip: "Hitung angka di belakang koma → tentukan penyebut", detail: "0,7 punya 1 angka → penyebut 10. 0,75 punya 2 angka → penyebut 100. 0,125 punya 3 angka → penyebut 1000. Sesederhana itu!", color: "bg-sky-900/30 border-sky-500/30" },
      { icon: "⚡", tip: "Pecahan dengan penyebut 2, 4, 5, 8, 10, 25 → desimal berhenti", detail: "1/8 = 0,125 (berhenti). 1/7 = 0,142857... (berulang). Bila penyebut hanya faktor 2 dan 5, desimalnya pasti berhenti!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "🎯", tip: "Hafal konversi pecahan umum", detail: "1/2=0,5 | 1/4=0,25 | 3/4=0,75 | 1/5=0,2 | 1/8=0,125 | 1/10=0,1. Hafal ini dan konversi jadi super cepat!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "✅", tip: "Sederhanakan setelah konversi", detail: "0,25 = 25/100 = 1/4 (bagi dengan FPB=25). Selalu cari FPB akhir agar jawabannya dalam bentuk paling sederhana!", color: "bg-violet-900/30 border-violet-500/30" },
    ],
    conclusionTitle: "KESIMPULAN",
    conclusionBold: "dua cara berbeda untuk menyatakan hal yang sama",
    conclusionBody: "Bentuk desimal dan pecahan adalah",
    conclusionBody2: ". Kunci konversinya: jumlah angka di belakang koma menentukan penyebut (10, 100, 1000). Hafalkan pecahan-desimal umum, dan kamu akan bisa bergerak bebas antara kedua bentuk ini dengan cepat!",
    tags: ["Desimal = Pecahan /10ⁿ", "Pecahan → Bagi", "Desimal → Penyebut 10ⁿ", "Sederhanakan FPB", "Hafal Konversi Umum"],
    nextLabel: "🚀 Lanjut ke operasi-operasi bentuk desimal!",
    backBtn: "Kembali ke Bilangan Rasional",
  },
  en: {
    backLink: "Back to Rational Numbers",
    pageTitle: "Decimal Form",
    pageSubtitle: "Understanding decimals and their conversion with fractions",
    sec1Title: "1. Understanding Decimal Numbers",
    summaryLabel: "Key Summary",
    sec1SummaryBody: "A decimal number is a way of writing numbers using a decimal point to separate the whole part from the fractional part.",
    sec1PlaceTitle: "Place Values in Decimal Numbers:",
    sec1PlaceExample: "Example: 2345.678",
    sec1Place: [
      "2 = thousands (2000)", "3 = hundreds (300)", "4 = tens (40)", "5 = ones (5)",
      "6 = tenths (6/10)", "7 = hundredths (7/100)", "8 = thousandths (8/1000)",
    ],
    badgeEasy: "Easy", badgeMedium: "Medium", badgeHard: "Hard",
    discussLabel: "Solution:",
    ex1Q: "Determine the place value of digit 7 in the number 3.478!",
    ex1Body: "3 = ones, 4 = tenths, 7 = hundredths, 8 = thousandths",
    ex1Ans: "Therefore, digit 7 is in the hundredths place.",
    ex2Q: "Express 2345.678 as a sum of place values!",
    ex2KaTeX: "2345.678 = 2000 + 300 + 40 + 5 + 0.6 + 0.07 + 0.008",
    ex2Ans: "Each digit is multiplied by its place value.",
    ex3Q: "Express 4.67 as a mixed fraction!",
    ex3Body: "4.67 has 2 digits after the decimal point (hundredths)",
    ex3KaTeX: "4.67 = 4\\frac{67}{100}",
    ex3Ans: "So, 4.67 equals 4 and 67/100",
    sec2Title: "2. Converting Fractions to Decimals",
    sec2SummaryBody: "There are two methods: (1) change the denominator to 10, 100, or 1000, and (2) divide the numerator by the denominator.",
    tipLabel: "Tip:",
    sec2TipBody: "If the denominator cannot easily be changed to 10/100/1000, use division!",
    ex4Q: "Convert 3/5 to decimal form!",
    ex4KaTeX: "\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10} = 0.6",
    ex4Ans: "So, 3/5 = 0.6",
    ex5Q: "Convert 4/125 to decimal form!",
    ex5KaTeX: "\\frac{4}{125} = \\frac{4 \\times 8}{125 \\times 8} = \\frac{32}{1000} = 0.032",
    ex5Ans: "So, 4/125 = 0.032",
    ex6Q: "Convert 7/11 to decimal form (4 decimal places)!",
    ex6Body: "Denominator 11 cannot be converted to 10/100/1000, use division:",
    ex6KaTeX: "7 \\div 11 = 0.6363...",
    ex6Ans: "So, 7/11 = 0.6363 (repeating decimal)",
    sec3Title: "3. Converting Decimals to Fractions",
    sec3SummaryBody: "Count the number of digits after the decimal point to determine the denominator.",
    sec3RuleTitle: "Denominator Rule:",
    sec3Rules: ["1 digit = denominator 10", "2 digits = denominator 100", "3 digits = denominator 1000"],
    ex7Q: "Convert 0.6 to a fraction!",
    ex7KaTeX: "0.6 = \\frac{6}{10} = \\frac{3}{5}",
    ex7Ans: "So, 0.6 = 3/5",
    ex8Q: "Convert 0.125 to its simplest fraction!",
    ex8KaTeX: "0.125 = \\frac{125}{1000} = \\frac{1}{8}",
    ex8Ans: "So, 0.125 = 1/8",
    ex9Q: "Convert 0.000289 to a fraction!",
    ex9Body: "6 digits after the decimal point, denominator = 1,000,000",
    ex9KaTeX: "0.000289 = \\frac{289}{1000000}",
    ex9Ans: "So, 0.000289 = 289/1,000,000",
    sec4Title: "4. Repeating Decimals to Fractions",
    sec4SummaryBody: "A repeating decimal has one digit or a group of digits that repeats forever. Use a bar above the repeating digits, for example 0.3̅ = 0.3333...",
    sec4NotationTitle: "How to recognise and write them:",
    sec4Notation: [
      "0.3̅ = 0.3333... (digit 3 repeats)",
      "0.2̅7̅ = 0.272727... (the group 27 repeats)",
      "0.16̅ = 0.1666... (digit 6 repeats after 1)",
    ],
    ex10Q: "Convert 0.3̅ to a fraction!",
    ex10Body: "Let x = 0.3333.... Multiply by 10 because 1 digit repeats.",
    ex10KaTeX: "x=0.\\overline{3}\\quad\\Rightarrow\\quad 10x=3.\\overline{3}\\quad\\Rightarrow\\quad 10x-x=3\\quad\\Rightarrow\\quad 9x=3\\quad\\Rightarrow\\quad x=\\frac{3}{9}=\\frac{1}{3}",
    ex10Ans: "Therefore, 0.3̅ = 1/3.",
    ex11Q: "Convert 0.2̅7̅ to a fraction!",
    ex11Body: "There are 2 repeating digits, so multiply x by 100 to align the repeating parts.",
    ex11KaTeX: "x=0.\\overline{27}\\quad\\Rightarrow\\quad 100x=27.\\overline{27}\\quad\\Rightarrow\\quad 100x-x=27\\quad\\Rightarrow\\quad 99x=27\\quad\\Rightarrow\\quad x=\\frac{27}{99}=\\frac{3}{11}",
    ex11Ans: "Therefore, 0.2̅7̅ = 3/11.",
    ex12Q: "Convert 0.16̅ to a fraction!",
    ex12Body: "There is 1 non-repeating digit and 1 repeating digit. Use 10x and 100x, then subtract.",
    ex12KaTeX: "x=0.1\\overline{6}\\quad\\Rightarrow\\quad 10x=1.\\overline{6}\\quad\\Rightarrow\\quad 100x=16.\\overline{6}\\quad\\Rightarrow\\quad 100x-10x=15\\quad\\Rightarrow\\quad 90x=15\\quad\\Rightarrow\\quad x=\\frac{15}{90}=\\frac{1}{6}",
    ex12Ans: "Therefore, 0.16̅ = 1/6.",
    sec4TipLabel: "Quick pattern:",
    sec4TipBody: "If all digits after the decimal point repeat, the initial denominator is made of 9s. If non-repeating digits come first, add one 0 to the denominator for each non-repeating digit.",
    sumTitle: "🔢 COMPLETE SUMMARY",
    sumSubtitle: "Decimal Form — Grade 7",
    sumSec1: "Decimal Concepts",
    sumCards: [
      { label: "Decimal = Fraction with denominator 10ⁿ", desc: "0.3 = 3/10 | 0.45 = 45/100 | 0.125 = 125/1000. Count digits after the decimal point to find the denominator!", color: "from-sky-900/70 to-sky-800/30 border-sky-500/50 text-sky-200" },
      { label: "Fraction → Decimal", desc: "Method 1: divide numerator ÷ denominator. 3/4 = 3÷4 = 0.75. Method 2: make denominator 10ⁿ. 3/4 = 75/100 = 0.75", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Decimal → Fraction", desc: "Write the digits as numerator with denominator 10ⁿ matching decimal places, then simplify with GCD.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Repeating and terminating decimals", desc: "1/3 = 0.333... (repeating). 1/4 = 0.25 (terminating). If denominator has only factors 2 and 5, decimal terminates!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
    ],
    sumSec2: "Tips & Tricks",
    sumTips: [
      { icon: "🔑", tip: "Count digits after decimal → find denominator", detail: "0.7 has 1 digit → denominator 10. 0.75 has 2 digits → denominator 100. 0.125 has 3 digits → denominator 1000. That simple!", color: "bg-sky-900/30 border-sky-500/30" },
      { icon: "⚡", tip: "Fractions with denominators 2, 4, 5, 8, 10, 25 → terminating decimal", detail: "1/8 = 0.125 (terminates). 1/7 = 0.142857... (repeating). If denominator has only factors of 2 and 5, decimal always terminates!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "🎯", tip: "Memorise common fraction conversions", detail: "1/2=0.5 | 1/4=0.25 | 3/4=0.75 | 1/5=0.2 | 1/8=0.125 | 1/10=0.1. Memorise these and conversions become super fast!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "✅", tip: "Simplify after conversion", detail: "0.25 = 25/100 = 1/4 (divide by GCD=25). Always find the final GCD so your answer is in simplest form!", color: "bg-violet-900/30 border-violet-500/30" },
    ],
    conclusionTitle: "CONCLUSION",
    conclusionBold: "two different ways of expressing the same thing",
    conclusionBody: "Decimals and fractions are",
    conclusionBody2: ". The key to conversion: the number of digits after the decimal point determines the denominator (10, 100, 1000). Memorise common fraction-decimal pairs, and you'll move freely between both forms with ease!",
    tags: ["Decimal = Fraction /10ⁿ", "Fraction → Divide", "Decimal → Denominator 10ⁿ", "Simplify with GCD", "Memorise Common Conversions"],
    nextLabel: "🚀 Continue to decimal operations!",
    backBtn: "Back to Rational Numbers",
  },
  ja: {
    backLink: "有理数に戻る",
    pageTitle: "小数の形",
    pageSubtitle: "小数とその分数との変換を理解する",
    sec1Title: "1. 小数を理解する",
    summaryLabel: "要点まとめ",
    sec1SummaryBody: "小数は、整数部分と小数部分を小数点で区切って数を表す方法です。",
    sec1PlaceTitle: "小数の位の値：",
    sec1PlaceExample: "例：2345.678",
    sec1Place: [
      "2 = 千の位 (2000)", "3 = 百の位 (300)", "4 = 十の位 (40)", "5 = 一の位 (5)",
      "6 = 十分の一の位 (6/10)", "7 = 百分の一の位 (7/100)", "8 = 千分の一の位 (8/1000)",
    ],
    badgeEasy: "基本", badgeMedium: "標準", badgeHard: "発展",
    discussLabel: "解説：",
    ex1Q: "3.478 における数字 7 の位の値を求めよ！",
    ex1Body: "3 = 一の位、4 = 十分の一の位、7 = 百分の一の位、8 = 千分の一の位",
    ex1Ans: "よって、数字 7 は百分の一の位にあります。",
    ex2Q: "2345.678 を位の値の和の形で表せ！",
    ex2KaTeX: "2345.678 = 2000 + 300 + 40 + 5 + 0.6 + 0.07 + 0.008",
    ex2Ans: "各桁はその位の値で掛けられます。",
    ex3Q: "4.67 を帯分数で表せ！",
    ex3Body: "4.67 は小数点以下 2 桁（百分の一の位）",
    ex3KaTeX: "4.67 = 4\\frac{67}{100}",
    ex3Ans: "よって、4.67 = 4 と 67/100",
    sec2Title: "2. 分数を小数に変換する",
    sec2SummaryBody: "2 つの方法があります：(1) 分母を 10、100、1000 にする、(2) 分子を分母で割る。",
    tipLabel: "ヒント：",
    sec2TipBody: "分母を 10/100/1000 に変えにくい場合は割り算を使います！",
    ex4Q: "3/5 を小数に変換せよ！",
    ex4KaTeX: "\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10} = 0.6",
    ex4Ans: "よって、3/5 = 0.6",
    ex5Q: "4/125 を小数に変換せよ！",
    ex5KaTeX: "\\frac{4}{125} = \\frac{4 \\times 8}{125 \\times 8} = \\frac{32}{1000} = 0.032",
    ex5Ans: "よって、4/125 = 0.032",
    ex6Q: "7/11 を小数に変換せよ（小数第 4 位まで）！",
    ex6Body: "分母 11 は 10/100/1000 に変換できないので割り算を使う：",
    ex6KaTeX: "7 \\div 11 = 0.6363...",
    ex6Ans: "よって、7/11 = 0.6363（循環小数）",
    sec3Title: "3. 小数を分数に変換する",
    sec3SummaryBody: "小数点以下の桁数を数えて分母を決めます。",
    sec3RuleTitle: "分母のルール：",
    sec3Rules: ["1桁 = 分母 10", "2桁 = 分母 100", "3桁 = 分母 1000"],
    ex7Q: "0.6 を分数に変換せよ！",
    ex7KaTeX: "0.6 = \\frac{6}{10} = \\frac{3}{5}",
    ex7Ans: "よって、0.6 = 3/5",
    ex8Q: "0.125 を最も簡単な分数に変換せよ！",
    ex8KaTeX: "0.125 = \\frac{125}{1000} = \\frac{1}{8}",
    ex8Ans: "よって、0.125 = 1/8",
    ex9Q: "0.000289 を分数に変換せよ！",
    ex9Body: "小数点以下 6 桁、分母 = 1,000,000",
    ex9KaTeX: "0.000289 = \\frac{289}{1000000}",
    ex9Ans: "よって、0.000289 = 289/1,000,000",
    sec4Title: "4. 循環小数を分数に変換する",
    sec4SummaryBody: "循環小数とは、1つまたは複数の数字が無限に繰り返される小数です。繰り返す数字の上に線を付けます。例：0.3̅ = 0.3333...",
    sec4NotationTitle: "見分け方と書き方：",
    sec4Notation: [
      "0.3̅ = 0.3333...（数字 3 が繰り返す）",
      "0.2̅7̅ = 0.272727...（27 の組が繰り返す）",
      "0.16̅ = 0.1666...（1 の後で数字 6 が繰り返す）",
    ],
    ex10Q: "0.3̅ を分数に変換せよ！",
    ex10Body: "x = 0.3333... とおきます。1桁が繰り返すので 10 倍します。",
    ex10KaTeX: "x=0.\\overline{3}\\quad\\Rightarrow\\quad 10x=3.\\overline{3}\\quad\\Rightarrow\\quad 10x-x=3\\quad\\Rightarrow\\quad 9x=3\\quad\\Rightarrow\\quad x=\\frac{3}{9}=\\frac{1}{3}",
    ex10Ans: "よって、0.3̅ = 1/3 です。",
    ex11Q: "0.2̅7̅ を分数に変換せよ！",
    ex11Body: "繰り返す数字が2桁なので、繰り返す部分をそろえるため x を 100 倍します。",
    ex11KaTeX: "x=0.\\overline{27}\\quad\\Rightarrow\\quad 100x=27.\\overline{27}\\quad\\Rightarrow\\quad 100x-x=27\\quad\\Rightarrow\\quad 99x=27\\quad\\Rightarrow\\quad x=\\frac{27}{99}=\\frac{3}{11}",
    ex11Ans: "よって、0.2̅7̅ = 3/11 です。",
    ex12Q: "0.16̅ を分数に変換せよ！",
    ex12Body: "繰り返さない数字が1桁、繰り返す数字が1桁あります。10x と 100x を使って引き算します。",
    ex12KaTeX: "x=0.1\\overline{6}\\quad\\Rightarrow\\quad 10x=1.\\overline{6}\\quad\\Rightarrow\\quad 100x=16.\\overline{6}\\quad\\Rightarrow\\quad 100x-10x=15\\quad\\Rightarrow\\quad 90x=15\\quad\\Rightarrow\\quad x=\\frac{15}{90}=\\frac{1}{6}",
    ex12Ans: "よって、0.16̅ = 1/6 です。",
    sec4TipLabel: "すぐに使えるパターン：",
    sec4TipBody: "小数点以下がすべて循環する場合、最初の分母は 9 の並びになります。循環しない数字が前にある場合は、その桁数だけ分母に 0 を付けます。",
    sumTitle: "🔢 完全まとめ",
    sumSubtitle: "小数の形 — 中学1年",
    sumSec1: "小数の概念",
    sumCards: [
      { label: "小数 = 分母が 10ⁿ の分数", desc: "0.3 = 3/10 | 0.45 = 45/100 | 0.125 = 125/1000。小数点以下の桁数を数えて分母を決めます！", color: "from-sky-900/70 to-sky-800/30 border-sky-500/50 text-sky-200" },
      { label: "分数 → 小数", desc: "方法1：分子÷分母。3/4 = 3÷4 = 0.75。方法2：分母を10ⁿにする。3/4 = 75/100 = 0.75", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "小数 → 分数", desc: "数字を分子とし、小数点以下の桁数に応じた 10ⁿ を分母にして、最大公約数（GCD）で約分します。", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "循環小数と有限小数", desc: "1/3 = 0.333...（循環）。1/4 = 0.25（有限）。分母が 2 と 5 の因数のみなら小数は有限！", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
    ],
    sumSec2: "ヒントとコツ",
    sumTips: [
      { icon: "🔑", tip: "小数点以下の桁数を数えて分母を決める", detail: "0.7 は 1 桁 → 分母 10。0.75 は 2 桁 → 分母 100。0.125 は 3 桁 → 分母 1000。それだけ！", color: "bg-sky-900/30 border-sky-500/30" },
      { icon: "⚡", tip: "分母が 2、4、5、8、10、25 の分数 → 有限小数", detail: "1/8 = 0.125（有限）。1/7 = 0.142857...（循環）。分母が 2 と 5 の因数のみなら小数は必ず有限！", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "🎯", tip: "よく使う分数-小数変換を暗記する", detail: "1/2=0.5 | 1/4=0.25 | 3/4=0.75 | 1/5=0.2 | 1/8=0.125 | 1/10=0.1。これを暗記すると変換が超速くなる！", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "✅", tip: "変換後に約分する", detail: "0.25 = 25/100 = 1/4（GCD=25 で割る）。常に最後に GCD を求めて最も簡単な形にしましょう！", color: "bg-violet-900/30 border-violet-500/30" },
    ],
    conclusionTitle: "結論",
    conclusionBold: "同じものを表す 2 つの異なる方法",
    conclusionBody: "小数と分数は",
    conclusionBody2: "です。変換のカギ：小数点以下の桁数が分母を決めます（10、100、1000）。よく使う分数-小数のペアを暗記すれば、2 つの形式を自由に行き来できます！",
    tags: ["小数 = 分数 /10ⁿ", "分数 → 割り算", "小数 → 分母 10ⁿ", "GCD で約分", "よく使う変換を暗記"],
    nextLabel: "🚀 小数の演算へ進もう！",
    backBtn: "有理数に戻る",
  },
  "ms-MY": {
    backLink: "Kembali ke Nombor Rasional",
    pageTitle: "Bentuk Perpuluhan",
    pageSubtitle: "Memahami perpuluhan dan penukarannya dengan pecahan",
    sec1Title: "1. Memahami Nombor Perpuluhan",
    summaryLabel: "Ringkasan Utama",
    sec1SummaryBody: "Nombor perpuluhan ialah cara menulis nombor menggunakan titik perpuluhan untuk memisahkan bahagian bulat daripada bahagian pecahan.",
    sec1PlaceTitle: "Nilai Tempat dalam Nombor Perpuluhan:",
    sec1PlaceExample: "Contoh: 2345.678",
    sec1Place: [
      "2 = ribu (2000)", "3 = ratus (300)", "4 = puluh (40)", "5 = sa (5)",
      "6 = persepuluh (6/10)", "7 = perseratus (7/100)", "8 = perseribu (8/1000)",
    ],
    badgeEasy: "Mudah", badgeMedium: "Sederhana", badgeHard: "Sukar",
    discussLabel: "Penyelesaian:",
    ex1Q: "Tentukan nilai tempat bagi digit 7 dalam nombor 3.478!",
    ex1Body: "3 = sa, 4 = persepuluh, 7 = perseratus, 8 = perseribu",
    ex1Ans: "Oleh itu, digit 7 berada di tempat perseratus.",
    ex2Q: "Nyatakan 2345.678 sebagai hasil tambah nilai tempat!",
    ex2KaTeX: "2345.678 = 2000 + 300 + 40 + 5 + 0.6 + 0.07 + 0.008",
    ex2Ans: "Setiap digit didarab dengan nilai tempatnya.",
    ex3Q: "Nyatakan 4.67 sebagai nombor bercampur!",
    ex3Body: "4.67 mempunyai 2 tempat perpuluhan (perseratus)",
    ex3KaTeX: "4.67 = 4\\frac{67}{100}",
    ex3Ans: "Jadi, 4.67 sama dengan 4 dan 67/100",
    sec2Title: "2. Menukar Pecahan kepada Perpuluhan",
    sec2SummaryBody: "Terdapat dua cara: (1) tukar penyebut kepada 10, 100 atau 1000, dan (2) bahagikan pengangka dengan penyebut.",
    tipLabel: "Petua:",
    sec2TipBody: "Jika penyebut sukar ditukar kepada 10/100/1000, gunakan pembahagian!",
    ex4Q: "Tukar 3/5 kepada bentuk perpuluhan!",
    ex4KaTeX: "\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10} = 0.6",
    ex4Ans: "Jadi, 3/5 = 0.6",
    ex5Q: "Tukar 4/125 kepada bentuk perpuluhan!",
    ex5KaTeX: "\\frac{4}{125} = \\frac{4 \\times 8}{125 \\times 8} = \\frac{32}{1000} = 0.032",
    ex5Ans: "Jadi, 4/125 = 0.032",
    ex6Q: "Tukar 7/11 kepada bentuk perpuluhan (4 tempat perpuluhan)!",
    ex6Body: "Penyebut 11 tidak boleh ditukar kepada 10/100/1000, gunakan pembahagian:",
    ex6KaTeX: "7 \\div 11 = 0.6363...",
    ex6Ans: "Jadi, 7/11 = 0.6363 (perpuluhan berulang)",
    sec3Title: "3. Menukar Perpuluhan kepada Pecahan",
    sec3SummaryBody: "Kira bilangan tempat perpuluhan untuk menentukan penyebut.",
    sec3RuleTitle: "Peraturan Penyebut:",
    sec3Rules: ["1 tempat = penyebut 10", "2 tempat = penyebut 100", "3 tempat = penyebut 1000"],
    ex7Q: "Tukar 0.6 kepada pecahan!",
    ex7KaTeX: "0.6 = \\frac{6}{10} = \\frac{3}{5}",
    ex7Ans: "Jadi, 0.6 = 3/5",
    ex8Q: "Tukar 0.125 kepada pecahan termudah!",
    ex8KaTeX: "0.125 = \\frac{125}{1000} = \\frac{1}{8}",
    ex8Ans: "Jadi, 0.125 = 1/8",
    ex9Q: "Tukar 0.000289 kepada pecahan!",
    ex9Body: "6 tempat perpuluhan, penyebut = 1,000,000",
    ex9KaTeX: "0.000289 = \\frac{289}{1000000}",
    ex9Ans: "Jadi, 0.000289 = 289/1,000,000",
    sec4Title: "4. Perpuluhan Berulang kepada Pecahan",
    sec4SummaryBody: "Perpuluhan berulang mempunyai satu digit atau sekumpulan digit yang berulang tanpa henti. Gunakan garis di atas digit yang berulang, contohnya 0.3̅ = 0.3333...",
    sec4NotationTitle: "Cara mengenal dan menulisnya:",
    sec4Notation: [
      "0.3̅ = 0.3333... (digit 3 berulang)",
      "0.2̅7̅ = 0.272727... (kumpulan 27 berulang)",
      "0.16̅ = 0.1666... (digit 6 berulang selepas 1)",
    ],
    ex10Q: "Tukar 0.3̅ kepada pecahan!",
    ex10Body: "Katakan x = 0.3333.... Darab dengan 10 kerana 1 digit berulang.",
    ex10KaTeX: "x=0.\\overline{3}\\quad\\Rightarrow\\quad 10x=3.\\overline{3}\\quad\\Rightarrow\\quad 10x-x=3\\quad\\Rightarrow\\quad 9x=3\\quad\\Rightarrow\\quad x=\\frac{3}{9}=\\frac{1}{3}",
    ex10Ans: "Oleh itu, 0.3̅ = 1/3.",
    ex11Q: "Tukar 0.2̅7̅ kepada pecahan!",
    ex11Body: "Terdapat 2 digit berulang, jadi darab x dengan 100 untuk menjajarkan bahagian berulang.",
    ex11KaTeX: "x=0.\\overline{27}\\quad\\Rightarrow\\quad 100x=27.\\overline{27}\\quad\\Rightarrow\\quad 100x-x=27\\quad\\Rightarrow\\quad 99x=27\\quad\\Rightarrow\\quad x=\\frac{27}{99}=\\frac{3}{11}",
    ex11Ans: "Oleh itu, 0.2̅7̅ = 3/11.",
    ex12Q: "Tukar 0.16̅ kepada pecahan!",
    ex12Body: "Terdapat 1 digit tidak berulang dan 1 digit berulang. Gunakan 10x dan 100x, kemudian tolak.",
    ex12KaTeX: "x=0.1\\overline{6}\\quad\\Rightarrow\\quad 10x=1.\\overline{6}\\quad\\Rightarrow\\quad 100x=16.\\overline{6}\\quad\\Rightarrow\\quad 100x-10x=15\\quad\\Rightarrow\\quad 90x=15\\quad\\Rightarrow\\quad x=\\frac{15}{90}=\\frac{1}{6}",
    ex12Ans: "Oleh itu, 0.16̅ = 1/6.",
    sec4TipLabel: "Pola pantas:",
    sec4TipBody: "Jika semua digit perpuluhan berulang, penyebut awal terdiri daripada angka 9. Jika ada digit tidak berulang di depan, tambah satu 0 pada penyebut bagi setiap digit tidak berulang.",
    sumTitle: "🔢 RINGKASAN LENGKAP",
    sumSubtitle: "Bentuk Perpuluhan — Tingkatan 1",
    sumSec1: "Konsep Perpuluhan",
    sumCards: [
      { label: "Perpuluhan = Pecahan berpenyebut 10ⁿ", desc: "0.3 = 3/10 | 0.45 = 45/100 | 0.125 = 125/1000. Kira tempat perpuluhan untuk mencari penyebut!", color: "from-sky-900/70 to-sky-800/30 border-sky-500/50 text-sky-200" },
      { label: "Pecahan → Perpuluhan", desc: "Cara 1: bahagi pengangka ÷ penyebut. 3/4 = 3÷4 = 0.75. Cara 2: jadikan penyebut 10ⁿ. 3/4 = 75/100 = 0.75", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Perpuluhan → Pecahan", desc: "Tulis digit sebagai pengangka dengan penyebut 10ⁿ mengikut tempat perpuluhan, kemudian permudahkan dengan FSTB.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Perpuluhan berulang dan perpuluhan terhad", desc: "1/3 = 0.333... (berulang). 1/4 = 0.25 (terhad). Jika penyebut hanya mempunyai faktor 2 dan 5, perpuluhannya terhad!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
    ],
    sumSec2: "Petua & Helah",
    sumTips: [
      { icon: "🔑", tip: "Kira tempat perpuluhan → cari penyebut", detail: "0.7 ada 1 tempat → penyebut 10. 0.75 ada 2 tempat → penyebut 100. 0.125 ada 3 tempat → penyebut 1000. Semudah itu!", color: "bg-sky-900/30 border-sky-500/30" },
      { icon: "⚡", tip: "Pecahan berpenyebut 2, 4, 5, 8, 10, 25 → perpuluhan terhad", detail: "1/8 = 0.125 (terhad). 1/7 = 0.142857... (berulang). Jika penyebut hanya mempunyai faktor 2 dan 5, perpuluhannya sentiasa terhad!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "🎯", tip: "Hafal penukaran pecahan yang lazim", detail: "1/2=0.5 | 1/4=0.25 | 3/4=0.75 | 1/5=0.2 | 1/8=0.125 | 1/10=0.1. Hafal ini dan penukaran menjadi sangat pantas!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "✅", tip: "Permudahkan selepas menukar", detail: "0.25 = 25/100 = 1/4 (bahagi dengan FSTB=25). Sentiasa cari FSTB supaya jawapan dalam bentuk termudah!", color: "bg-violet-900/30 border-violet-500/30" },
    ],
    conclusionTitle: "KESIMPULAN",
    conclusionBold: "dua cara berbeza untuk menyatakan perkara yang sama",
    conclusionBody: "Perpuluhan dan pecahan ialah",
    conclusionBody2: ". Kunci penukaran: bilangan tempat perpuluhan menentukan penyebut (10, 100, 1000). Hafal pasangan pecahan-perpuluhan yang lazim, dan anda akan bertukar antara kedua-dua bentuk dengan mudah!",
    tags: ["Perpuluhan = Pecahan /10ⁿ", "Pecahan → Bahagi", "Perpuluhan → Penyebut 10ⁿ", "Permudahkan dengan FSTB", "Hafal Penukaran Lazim"],
    nextLabel: "🚀 Teruskan ke operasi perpuluhan!",
    backBtn: "Kembali ke Nombor Rasional",
  },
  "zh-CN": {
    backLink: "返回有理数",
    pageTitle: "小数表示",
    pageSubtitle: "认识小数及其与分数的互化",
    sec1Title: "1. 认识小数",
    summaryLabel: "要点总结",
    sec1SummaryBody: "小数是一种用小数点把整数部分和小数部分分开的记数方法。",
    sec1PlaceTitle: "小数中的数位：",
    sec1PlaceExample: "例如：2345.678",
    sec1Place: [
      "2 = 千位（2000）", "3 = 百位（300）", "4 = 十位（40）", "5 = 个位（5）",
      "6 = 十分位（6/10）", "7 = 百分位（7/100）", "8 = 千分位（8/1000）",
    ],
    badgeEasy: "简单", badgeMedium: "中等", badgeHard: "困难",
    discussLabel: "解：",
    ex1Q: "指出数 3.478 中数字7所在的数位！",
    ex1Body: "3 = 个位，4 = 十分位，7 = 百分位，8 = 千分位",
    ex1Ans: "所以，数字7在百分位上。",
    ex2Q: "把 2345.678 写成各数位值之和！",
    ex2KaTeX: "2345.678 = 2000 + 300 + 40 + 5 + 0.6 + 0.07 + 0.008",
    ex2Ans: "每个数字乘以它所在数位的计数单位。",
    ex3Q: "把 4.67 写成带分数！",
    ex3Body: "4.67 的小数点后有2位（百分位）",
    ex3KaTeX: "4.67 = 4\\frac{67}{100}",
    ex3Ans: "所以，4.67 等于 4又67/100",
    sec2Title: "2. 分数化小数",
    sec2SummaryBody: "有两种方法：(1) 把分母化为10、100或1000；(2) 用分子除以分母。",
    tipLabel: "小技巧：",
    sec2TipBody: "如果分母不容易化为10/100/1000，就用除法！",
    ex4Q: "把 3/5 化为小数！",
    ex4KaTeX: "\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10} = 0.6",
    ex4Ans: "所以，3/5 = 0.6",
    ex5Q: "把 4/125 化为小数！",
    ex5KaTeX: "\\frac{4}{125} = \\frac{4 \\times 8}{125 \\times 8} = \\frac{32}{1000} = 0.032",
    ex5Ans: "所以，4/125 = 0.032",
    ex6Q: "把 7/11 化为小数（保留4位）！",
    ex6Body: "分母11无法化为10/100/1000，用除法：",
    ex6KaTeX: "7 \\div 11 = 0.6363...",
    ex6Ans: "所以，7/11 = 0.6363（循环小数）",
    sec3Title: "3. 小数化分数",
    sec3SummaryBody: "数一数小数点后有几位，以确定分母。",
    sec3RuleTitle: "分母规则：",
    sec3Rules: ["1位小数 = 分母10", "2位小数 = 分母100", "3位小数 = 分母1000"],
    ex7Q: "把 0.6 化为分数！",
    ex7KaTeX: "0.6 = \\frac{6}{10} = \\frac{3}{5}",
    ex7Ans: "所以，0.6 = 3/5",
    ex8Q: "把 0.125 化为最简分数！",
    ex8KaTeX: "0.125 = \\frac{125}{1000} = \\frac{1}{8}",
    ex8Ans: "所以，0.125 = 1/8",
    ex9Q: "把 0.000289 化为分数！",
    ex9Body: "小数点后有6位，分母 = 1,000,000",
    ex9KaTeX: "0.000289 = \\frac{289}{1000000}",
    ex9Ans: "所以，0.000289 = 289/1,000,000",
    sec4Title: "4. 循环小数化分数",
    sec4SummaryBody: "循环小数是指有一个或一组数字无限重复的小数。在循环的数字上方画线表示，例如 0.3̅ = 0.3333...",
    sec4NotationTitle: "如何识别和书写：",
    sec4Notation: [
      "0.3̅ = 0.3333...（数字3循环）",
      "0.2̅7̅ = 0.272727...（27这一节循环）",
      "0.16̅ = 0.1666...（1之后数字6循环）",
    ],
    ex10Q: "把 0.3̅ 化为分数！",
    ex10Body: "设 x = 0.3333....。因为有1位循环，所以两边乘以10。",
    ex10KaTeX: "x=0.\\overline{3}\\quad\\Rightarrow\\quad 10x=3.\\overline{3}\\quad\\Rightarrow\\quad 10x-x=3\\quad\\Rightarrow\\quad 9x=3\\quad\\Rightarrow\\quad x=\\frac{3}{9}=\\frac{1}{3}",
    ex10Ans: "所以，0.3̅ = 1/3。",
    ex11Q: "把 0.2̅7̅ 化为分数！",
    ex11Body: "有2位循环数字，所以把 x 乘以100，使循环部分对齐。",
    ex11KaTeX: "x=0.\\overline{27}\\quad\\Rightarrow\\quad 100x=27.\\overline{27}\\quad\\Rightarrow\\quad 100x-x=27\\quad\\Rightarrow\\quad 99x=27\\quad\\Rightarrow\\quad x=\\frac{27}{99}=\\frac{3}{11}",
    ex11Ans: "所以，0.2̅7̅ = 3/11。",
    ex12Q: "把 0.16̅ 化为分数！",
    ex12Body: "有1位不循环数字和1位循环数字。用10x和100x，然后相减。",
    ex12KaTeX: "x=0.1\\overline{6}\\quad\\Rightarrow\\quad 10x=1.\\overline{6}\\quad\\Rightarrow\\quad 100x=16.\\overline{6}\\quad\\Rightarrow\\quad 100x-10x=15\\quad\\Rightarrow\\quad 90x=15\\quad\\Rightarrow\\quad x=\\frac{15}{90}=\\frac{1}{6}",
    ex12Ans: "所以，0.16̅ = 1/6。",
    sec4TipLabel: "速记规律：",
    sec4TipBody: "如果小数点后的数字全部循环，初始分母由9组成。如果前面有不循环数字，则每有一位就在分母后添一个0。",
    sumTitle: "🔢 完整总结",
    sumSubtitle: "小数表示 — 七年级",
    sumSec1: "小数的概念",
    sumCards: [
      { label: "小数 = 分母为 10ⁿ 的分数", desc: "0.3 = 3/10 | 0.45 = 45/100 | 0.125 = 125/1000。数小数位数即可确定分母！", color: "from-sky-900/70 to-sky-800/30 border-sky-500/50 text-sky-200" },
      { label: "分数 → 小数", desc: "方法一：分子 ÷ 分母。3/4 = 3÷4 = 0.75。方法二：把分母化为 10ⁿ。3/4 = 75/100 = 0.75", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "小数 → 分数", desc: "把数字作为分子，按小数位数取分母 10ⁿ，再用最大公因数约分。", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "循环小数与有限小数", desc: "1/3 = 0.333...（循环）。1/4 = 0.25（有限）。如果最简分数的分母只含质因数2和5，就能化为有限小数！", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
    ],
    sumSec2: "技巧与窍门",
    sumTips: [
      { icon: "🔑", tip: "数小数位数 → 确定分母", detail: "0.7 有1位 → 分母10。0.75 有2位 → 分母100。0.125 有3位 → 分母1000。就这么简单！", color: "bg-sky-900/30 border-sky-500/30" },
      { icon: "⚡", tip: "分母为 2、4、5、8、10、25 的分数 → 有限小数", detail: "1/8 = 0.125（有限）。1/7 = 0.142857...（循环）。分母只含质因数2和5时，一定是有限小数！", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "🎯", tip: "熟记常见的互化结果", detail: "1/2=0.5 | 1/4=0.25 | 3/4=0.75 | 1/5=0.2 | 1/8=0.125 | 1/10=0.1。记住它们，互化会非常快！", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "✅", tip: "互化后要约分", detail: "0.25 = 25/100 = 1/4（同除以最大公因数25）。一定要约到最简！", color: "bg-violet-900/30 border-violet-500/30" },
    ],
    conclusionTitle: "结论",
    conclusionBold: "表示同一个量的两种方式",
    conclusionBody: "小数和分数是",
    conclusionBody2: "。互化的关键：小数点后的位数决定分母（10、100、1000）。熟记常见的分数与小数对应关系，就能自如转换！",
    tags: ["小数 = 分数 /10ⁿ", "分数 → 做除法", "小数 → 分母 10ⁿ", "用最大公因数约分", "熟记常见互化"],
    nextLabel: "🚀 继续学习小数运算！",
    backBtn: "返回有理数",
  },
  "ru": {
    backLink: "Назад к рациональным числам",
    pageTitle: "Десятичная запись",
    pageSubtitle: "Десятичные дроби и их связь с обыкновенными",
    sec1Title: "1. Что такое десятичная дробь",
    summaryLabel: "Главное",
    sec1SummaryBody: "Десятичная дробь — это запись числа, в которой десятичный разделитель отделяет целую часть от дробной.",
    sec1PlaceTitle: "Разряды десятичного числа:",
    sec1PlaceExample: "Пример: 2345.678",
    sec1Place: [
      "2 = тысячи (2000)", "3 = сотни (300)", "4 = десятки (40)", "5 = единицы (5)",
      "6 = десятые (6/10)", "7 = сотые (7/100)", "8 = тысячные (8/1000)",
    ],
    badgeEasy: "Легко", badgeMedium: "Средне", badgeHard: "Сложно",
    discussLabel: "Решение:",
    ex1Q: "Определите разряд цифры 7 в числе 3.478!",
    ex1Body: "3 = единицы, 4 = десятые, 7 = сотые, 8 = тысячные",
    ex1Ans: "Значит, цифра 7 стоит в разряде сотых.",
    ex2Q: "Представьте 2345.678 в виде суммы разрядных слагаемых!",
    ex2KaTeX: "2345.678 = 2000 + 300 + 40 + 5 + 0.6 + 0.07 + 0.008",
    ex2Ans: "Каждая цифра умножается на свою разрядную единицу.",
    ex3Q: "Запишите 4.67 в виде смешанного числа!",
    ex3Body: "У числа 4.67 две цифры после разделителя (сотые)",
    ex3KaTeX: "4.67 = 4\\frac{67}{100}",
    ex3Ans: "Итак, 4.67 — это 4 целых 67/100",
    sec2Title: "2. Перевод обыкновенных дробей в десятичные",
    sec2SummaryBody: "Есть два способа: (1) привести знаменатель к 10, 100 или 1000 и (2) разделить числитель на знаменатель.",
    tipLabel: "Совет:",
    sec2TipBody: "Если знаменатель трудно привести к 10/100/1000, делите!",
    ex4Q: "Переведите 3/5 в десятичную дробь!",
    ex4KaTeX: "\\frac{3}{5} = \\frac{3 \\times 2}{5 \\times 2} = \\frac{6}{10} = 0.6",
    ex4Ans: "Итак, 3/5 = 0.6",
    ex5Q: "Переведите 4/125 в десятичную дробь!",
    ex5KaTeX: "\\frac{4}{125} = \\frac{4 \\times 8}{125 \\times 8} = \\frac{32}{1000} = 0.032",
    ex5Ans: "Итак, 4/125 = 0.032",
    ex6Q: "Переведите 7/11 в десятичную дробь (4 знака)!",
    ex6Body: "Знаменатель 11 нельзя привести к 10/100/1000, поэтому делим:",
    ex6KaTeX: "7 \\div 11 = 0.6363...",
    ex6Ans: "Итак, 7/11 = 0.6363 (периодическая дробь)",
    sec3Title: "3. Перевод десятичных дробей в обыкновенные",
    sec3SummaryBody: "Посчитайте цифры после разделителя, чтобы определить знаменатель.",
    sec3RuleTitle: "Правило знаменателя:",
    sec3Rules: ["1 знак = знаменатель 10", "2 знака = знаменатель 100", "3 знака = знаменатель 1000"],
    ex7Q: "Переведите 0.6 в обыкновенную дробь!",
    ex7KaTeX: "0.6 = \\frac{6}{10} = \\frac{3}{5}",
    ex7Ans: "Итак, 0.6 = 3/5",
    ex8Q: "Переведите 0.125 в несократимую дробь!",
    ex8KaTeX: "0.125 = \\frac{125}{1000} = \\frac{1}{8}",
    ex8Ans: "Итак, 0.125 = 1/8",
    ex9Q: "Переведите 0.000289 в обыкновенную дробь!",
    ex9Body: "6 знаков после разделителя, знаменатель = 1 000 000",
    ex9KaTeX: "0.000289 = \\frac{289}{1000000}",
    ex9Ans: "Итак, 0.000289 = 289/1 000 000",
    sec4Title: "4. Перевод периодических дробей в обыкновенные",
    sec4SummaryBody: "В периодической дроби одна цифра или группа цифр повторяется бесконечно. Повторяющиеся цифры отмечают чертой, например 0.3̅ = 0.3333...",
    sec4NotationTitle: "Как их распознать и записать:",
    sec4Notation: [
      "0.3̅ = 0.3333... (повторяется 3)",
      "0.2̅7̅ = 0.272727... (повторяется группа 27)",
      "0.16̅ = 0.1666... (после 1 повторяется 6)",
    ],
    ex10Q: "Переведите 0.3̅ в обыкновенную дробь!",
    ex10Body: "Пусть x = 0.3333.... Умножаем на 10, так как повторяется 1 цифра.",
    ex10KaTeX: "x=0.\\overline{3}\\quad\\Rightarrow\\quad 10x=3.\\overline{3}\\quad\\Rightarrow\\quad 10x-x=3\\quad\\Rightarrow\\quad 9x=3\\quad\\Rightarrow\\quad x=\\frac{3}{9}=\\frac{1}{3}",
    ex10Ans: "Значит, 0.3̅ = 1/3.",
    ex11Q: "Переведите 0.2̅7̅ в обыкновенную дробь!",
    ex11Body: "Повторяются 2 цифры, поэтому умножаем x на 100, чтобы выровнять периоды.",
    ex11KaTeX: "x=0.\\overline{27}\\quad\\Rightarrow\\quad 100x=27.\\overline{27}\\quad\\Rightarrow\\quad 100x-x=27\\quad\\Rightarrow\\quad 99x=27\\quad\\Rightarrow\\quad x=\\frac{27}{99}=\\frac{3}{11}",
    ex11Ans: "Значит, 0.2̅7̅ = 3/11.",
    ex12Q: "Переведите 0.16̅ в обыкновенную дробь!",
    ex12Body: "Одна цифра не повторяется, одна повторяется. Берём 10x и 100x и вычитаем.",
    ex12KaTeX: "x=0.1\\overline{6}\\quad\\Rightarrow\\quad 10x=1.\\overline{6}\\quad\\Rightarrow\\quad 100x=16.\\overline{6}\\quad\\Rightarrow\\quad 100x-10x=15\\quad\\Rightarrow\\quad 90x=15\\quad\\Rightarrow\\quad x=\\frac{15}{90}=\\frac{1}{6}",
    ex12Ans: "Значит, 0.16̅ = 1/6.",
    sec4TipLabel: "Быстрое правило:",
    sec4TipBody: "Если повторяются все цифры после разделителя, начальный знаменатель состоит из девяток. Если сначала идут неповторяющиеся цифры, допишите к знаменателю по одному 0 за каждую из них.",
    sumTitle: "🔢 ПОЛНЫЙ КОНСПЕКТ",
    sumSubtitle: "Десятичная запись — 7 класс",
    sumSec1: "Понятие десятичной дроби",
    sumCards: [
      { label: "Десятичная дробь = дробь со знаменателем 10ⁿ", desc: "0.3 = 3/10 | 0.45 = 45/100 | 0.125 = 125/1000. Считайте знаки после разделителя, чтобы найти знаменатель!", color: "from-sky-900/70 to-sky-800/30 border-sky-500/50 text-sky-200" },
      { label: "Обыкновенная → десятичная", desc: "Способ 1: числитель ÷ знаменатель. 3/4 = 3÷4 = 0.75. Способ 2: сделайте знаменатель 10ⁿ. 3/4 = 75/100 = 0.75", color: "from-blue-900/70 to-blue-800/30 border-blue-500/50 text-blue-200" },
      { label: "Десятичная → обыкновенная", desc: "Запишите цифры в числитель, знаменатель 10ⁿ по числу знаков, затем сократите на НОД.", color: "from-indigo-900/70 to-indigo-800/30 border-indigo-500/50 text-indigo-200" },
      { label: "Периодические и конечные дроби", desc: "1/3 = 0.333... (периодическая). 1/4 = 0.25 (конечная). Если в знаменателе только множители 2 и 5, дробь конечная!", color: "from-violet-900/70 to-violet-800/30 border-violet-500/50 text-violet-200" },
    ],
    sumSec2: "Советы и приёмы",
    sumTips: [
      { icon: "🔑", tip: "Посчитай знаки → найди знаменатель", detail: "У 0.7 один знак → знаменатель 10. У 0.75 два → 100. У 0.125 три → 1000. Вот и всё!", color: "bg-sky-900/30 border-sky-500/30" },
      { icon: "⚡", tip: "Знаменатели 2, 4, 5, 8, 10, 25 → конечная дробь", detail: "1/8 = 0.125 (конечная). 1/7 = 0.142857... (периодическая). Если в знаменателе только множители 2 и 5, дробь всегда конечная!", color: "bg-blue-900/30 border-blue-500/30" },
      { icon: "🎯", tip: "Запомни частые переводы", detail: "1/2=0.5 | 1/4=0.25 | 3/4=0.75 | 1/5=0.2 | 1/8=0.125 | 1/10=0.1. Запомни их — и переводить будет очень быстро!", color: "bg-indigo-900/30 border-indigo-500/30" },
      { icon: "✅", tip: "Сокращай после перевода", detail: "0.25 = 25/100 = 1/4 (делим на НОД=25). Всегда находи НОД, чтобы ответ был несократимым!", color: "bg-violet-900/30 border-violet-500/30" },
    ],
    conclusionTitle: "ВЫВОД",
    conclusionBold: "два способа записать одно и то же",
    conclusionBody: "Десятичные и обыкновенные дроби — это",
    conclusionBody2: ". Ключ к переводу: число знаков после разделителя определяет знаменатель (10, 100, 1000). Запомни частые пары — и легко переходи от одной записи к другой!",
    tags: ["Десятичная = дробь /10ⁿ", "Обыкновенная → делим", "Десятичная → знаменатель 10ⁿ", "Сокращение через НОД", "Запомни частые переводы"],
    nextLabel: "🚀 Вперёд, к действиям с десятичными дробями!",
    backBtn: "Назад к рациональным числам",
  },
};

const BentukDesimalPage = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<number | null>(null);
  const c = pickLang(translations, language);

  const toggleSection = (index: number) => {
    setActiveSection(activeSection === index ? null : index);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />
      <div className="relative z-10 max-w-4xl w-full px-4 py-10">

        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-6 mb-8 shadow-xl">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-white">{c.pageTitle}</h1>
          <p className="text-cyan-100">{c.pageSubtitle}</p>
        </div>

        {/* Section 1 */}
        <div className="bg-card/80 backdrop-blur rounded-xl mb-4 overflow-hidden border border-border">
          <div className="w-full flex items-center p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="text-cyan-400" size={24} />
              <span className="font-semibold text-lg">{c.sec1Title}</span>
            </div>
          </div>
          {true && (
            <div className="p-4 border-t border-border space-y-4">
              <div className="bg-cyan-900/30 border-l-4 border-cyan-400 p-4 rounded-r-lg">
                <p className="font-medium text-cyan-300">{c.summaryLabel}</p>
                <p className="text-slate-300 mt-1">{c.sec1SummaryBody}</p>
              </div>
              <div className="bg-card/60 rounded-lg p-4">
                <p className="font-medium mb-3">{c.sec1PlaceTitle}</p>
                <p className="text-sm text-slate-300 mt-1">{c.sec1PlaceExample}</p>
                <ul className="text-sm mt-2 space-y-1">
                  {c.sec1Place.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
                <span className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeEasy}</span>
                <p className="font-medium mb-2">{c.ex1Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <p>{c.ex1Body}</p>
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex1Ans}</p>
                </div>
              </div>
              <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4">
                <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeMedium}</span>
                <p className="font-medium mb-2">{c.ex2Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <BlockMath math={c.ex2KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex2Ans}</p>
                </div>
              </div>
              <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
                <span className="bg-red-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeHard}</span>
                <p className="font-medium mb-2">{c.ex3Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <p>{c.ex3Body}</p>
                  <BlockMath math={c.ex3KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex3Ans}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 2 */}
        <div className="bg-card/80 backdrop-blur rounded-xl mb-4 overflow-hidden border border-border">
          <div className="w-full flex items-center p-4">
            <div className="flex items-center gap-3">
              <Calculator className="text-cyan-400" size={24} />
              <span className="font-semibold text-lg">{c.sec2Title}</span>
            </div>
          </div>
          {true && (
            <div className="p-4 border-t border-border space-y-4">
              <div className="bg-cyan-900/30 border-l-4 border-cyan-400 p-4 rounded-r-lg">
                <p className="font-medium text-cyan-300">{c.summaryLabel}</p>
                <p className="text-slate-300 mt-1">{c.sec2SummaryBody}</p>
              </div>
              <div className="bg-amber-900/20 border border-amber-600 rounded-lg p-3">
                <p className="text-amber-300 font-medium">{c.tipLabel}</p>
                <p className="text-sm">{c.sec2TipBody}</p>
              </div>
              <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
                <span className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeEasy}</span>
                <p className="font-medium mb-2">{c.ex4Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <BlockMath math={c.ex4KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex4Ans}</p>
                </div>
              </div>
              <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4">
                <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeMedium}</span>
                <p className="font-medium mb-2">{c.ex5Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <BlockMath math={c.ex5KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex5Ans}</p>
                </div>
              </div>
              <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
                <span className="bg-red-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeHard}</span>
                <p className="font-medium mb-2">{c.ex6Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <p>{c.ex6Body}</p>
                  <BlockMath math={c.ex6KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex6Ans}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 3 */}
        <div className="bg-card/80 backdrop-blur rounded-xl mb-4 overflow-hidden border border-border">
          <div className="w-full flex items-center p-4">
            <div className="flex items-center gap-3">
              <RefreshCw className="text-cyan-400" size={24} />
              <span className="font-semibold text-lg">{c.sec3Title}</span>
            </div>
          </div>
          {true && (
            <div className="p-4 border-t border-border space-y-4">
              <div className="bg-cyan-900/30 border-l-4 border-cyan-400 p-4 rounded-r-lg">
                <p className="font-medium text-cyan-300">{c.summaryLabel}</p>
                <p className="text-slate-300 mt-1">{c.sec3SummaryBody}</p>
              </div>
              <div className="bg-card/60 rounded-lg p-4">
                <p className="font-medium mb-2">{c.sec3RuleTitle}</p>
                <ul className="space-y-1 text-sm">
                  {c.sec3Rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
                <span className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeEasy}</span>
                <p className="font-medium mb-2">{c.ex7Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <BlockMath math={c.ex7KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex7Ans}</p>
                </div>
              </div>
              <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4">
                <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeMedium}</span>
                <p className="font-medium mb-2">{c.ex8Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <BlockMath math={c.ex8KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex8Ans}</p>
                </div>
              </div>
              <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
                <span className="bg-red-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeHard}</span>
                <p className="font-medium mb-2">{c.ex9Q}</p>
                <div className="bg-card/90 rounded p-3 mt-2">
                  <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                  <p>{c.ex9Body}</p>
                  <BlockMath math={c.ex9KaTeX} />
                  <p className="text-cyan-400 font-semibold mt-2">{c.ex9Ans}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Section 4 */}
        <div className="bg-card/80 backdrop-blur rounded-xl mb-4 overflow-hidden border border-border">
          <div className="w-full flex items-center p-4">
            <div className="flex items-center gap-3">
              <RefreshCw className="text-cyan-400" size={24} />
              <span className="font-semibold text-lg">{c.sec4Title}</span>
            </div>
          </div>
          <div className="p-4 border-t border-border space-y-4">
            <div className="bg-cyan-900/30 border-l-4 border-cyan-400 p-4 rounded-r-lg">
              <p className="font-medium text-cyan-300">{c.summaryLabel}</p>
              <p className="text-slate-300 mt-1">{c.sec4SummaryBody}</p>
            </div>

            <div className="bg-card/60 rounded-lg p-4">
              <p className="font-medium mb-3">{c.sec4NotationTitle}</p>
              <ul className="space-y-2 text-sm text-slate-300">
                {c.sec4Notation.map((item) => (
                  <li key={item} className="rounded-lg bg-slate-900/40 px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-900/20 border border-green-700 rounded-lg p-4">
              <span className="bg-green-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeEasy}</span>
              <p className="font-medium mb-2">{c.ex10Q}</p>
              <div className="bg-card/90 rounded p-3 mt-2">
                <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                <p>{c.ex10Body}</p>
                <BlockMath math={c.ex10KaTeX} />
                <p className="text-cyan-400 font-semibold mt-2">{c.ex10Ans}</p>
              </div>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4">
              <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeMedium}</span>
              <p className="font-medium mb-2">{c.ex11Q}</p>
              <div className="bg-card/90 rounded p-3 mt-2">
                <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                <p>{c.ex11Body}</p>
                <BlockMath math={c.ex11KaTeX} />
                <p className="text-cyan-400 font-semibold mt-2">{c.ex11Ans}</p>
              </div>
            </div>

            <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
              <span className="bg-red-600 text-white text-xs px-2 py-1 rounded mb-2 inline-block">{c.badgeHard}</span>
              <p className="font-medium mb-2">{c.ex12Q}</p>
              <div className="bg-card/90 rounded p-3 mt-2">
                <p className="text-sm text-slate-400 mb-1">{c.discussLabel}</p>
                <p>{c.ex12Body}</p>
                <BlockMath math={c.ex12KaTeX} />
                <p className="text-cyan-400 font-semibold mt-2">{c.ex12Ans}</p>
              </div>
            </div>

            <div className="bg-amber-900/20 border border-amber-600 rounded-lg p-3">
              <p className="text-amber-300 font-medium">{c.sec4TipLabel}</p>
              <p className="text-sm mt-1">{c.sec4TipBody}</p>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 px-5 py-4 text-center">
            <p className="font-display text-lg font-bold text-white tracking-wide">{c.sumTitle}</p>
            <p className="font-body text-xs text-white/80 mt-0.5">{c.sumSubtitle}</p>
          </div>
          <div className="bg-card/80 backdrop-blur px-5 py-5 space-y-5">

            <div className="space-y-2">
              <p className="font-body text-xs font-bold text-sky-300 uppercase tracking-widest flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-sky-500/30 border border-sky-500 flex items-center justify-center text-[10px]">1</span>
                {c.sumSec1}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {c.sumCards.map(({ label, desc, color }) => (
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
                {c.sumSec2}
              </p>
              <div className="space-y-2">
                {c.sumTips.map(({ icon, tip, detail, color }) => (
                  <div key={tip} className={`${color} border rounded-xl p-3 flex gap-3`}>
                    <span className="text-xl shrink-0 mt-0.5">{icon}</span>
                    <div><p className="font-body text-xs font-bold text-white">{tip}</p><p className="font-body text-xs text-white/60 mt-0.5 leading-relaxed">{detail}</p></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-500/20 via-blue-500/15 to-indigo-500/20 border border-white/20 rounded-2xl p-5 text-center space-y-3">
              <div className="text-3xl">💙</div>
              <p className="font-display text-base font-bold text-white">{c.conclusionTitle}</p>
              <p className="font-body text-sm text-white/80 leading-relaxed">
                {c.conclusionBody} <strong className="text-sky-300">{c.conclusionBold}</strong>{c.conclusionBody2}
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-1">
                {c.tags.map(tag => (
                  <span key={tag} className="bg-white/10 border border-white/20 text-white/80 text-xs font-body px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
              <p className="font-display text-sm font-semibold text-yellow-300 mt-2">{c.nextLabel}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/buku-animasi-matematika/bilangan-rasional")}
            className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
          >
            {c.backBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BentukDesimalPage;
