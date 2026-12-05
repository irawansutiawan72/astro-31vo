import { useState } from "react";
import { Check, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Menentukan Akar-Akar Persamaan Kuadrat dengan Pemfaktoran",
  subtitle: "SMA · Persamaan Kuadrat · Metode Pemfaktoran",
  greeting: "Hai, Sobat Numatik!",
  intro: "Pemfaktoran mengubah bentuk kuadrat menjadi perkalian faktor yang lebih sederhana. Setelah itu, sifat hasil kali nol membantu kita menemukan nilai variabel yang membuat persamaan bernilai nol. Kita coba dari yang paling ringan, ya!",
  summaryTitle: "Ringkasan Intisari",
  summary: "Susun persamaan agar salah satu ruas bernilai nol, faktorkan bentuk kuadratnya, lalu gunakan sifat hasil kali nol. Jika hasil kali dua faktor sama dengan nol, sedikitnya satu faktor harus nol.",
  zeroProductRule: "Sifat hasil kali nol",
  factorStepsTitle: "Peta langkah pemfaktoran",
  factorSteps: [
    "Pastikan persamaan sudah berbentuk sama dengan nol.",
    "Uraikan bentuk kuadrat menjadi perkalian faktor.",
    "Samakan setiap faktor dengan nol, lalu cari nilai variabel.",
  ],
  interactiveTitle: "Jelajah Akar dan Faktor",
  interactiveIntro: "Geser kedua akar. Perhatikan bagaimana pasangan faktor dan bentuk kuadratnya ikut berubah.",
  rootOne: "Akar pertama",
  rootTwo: "Akar kedua",
  factorForm: "Bentuk faktor",
  expandedForm: "Bentuk kuadrat",
  rootStatement: "Sifat hasil kali nol memberi akar",
  rootDiagram: "Garis bilangan menampilkan dua akar persamaan kuadrat yang dapat diubah dengan pengatur.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Faktorkan persamaan berikut dan tentukan akar-akarnya.",
    "Gunakan pemfaktoran berkelompok untuk menentukan akar-akar persamaan.",
    "Faktorkan persamaan berikut. Tunjukkan bagaimana suku tengah dapat diuraikan sebelum pengelompokan.",
  ],
  stepTexts: [
    ["Cari dua bilangan yang hasil kalinya 6 dan jumlahnya −5.", "Gunakan pasangan itu untuk menulis bentuk kuadrat sebagai perkalian faktor.", "Tuliskan kembali persamaan sebagai hasil kali yang sama dengan nol.", "Menurut sifat hasil kali nol, samakan setiap faktor dengan nol.", "Selesaikan kedua persamaan linear tersebut."],
    ["Kalikan koefisien suku kuadrat dengan konstanta.", "Pilih dua bilangan yang hasil kalinya sama dengan hasil perkalian tersebut dan jumlahnya sama dengan koefisien suku linear.", "Uraikan suku tengah menggunakan pasangan bilangan itu.", "Kelompokkan dua pasang suku dan faktorkan tiap kelompok.", "Keluarkan bentuk faktor yang sama untuk memperoleh pemfaktoran.", "Gunakan sifat hasil kali nol pada kedua faktor.", "Selesaikan persamaan linear untuk memperoleh akar."],
    ["Kalikan koefisien suku kuadrat dengan konstanta.", "Pilih dua bilangan yang hasil kalinya sama dengan hasil perkalian tersebut dan jumlahnya sama dengan koefisien suku linear.", "Uraikan suku tengah menggunakan pasangan bilangan itu.", "Kelompokkan dua pasang suku dan faktorkan tiap kelompok.", "Keluarkan bentuk faktor yang sama untuk memperoleh pemfaktoran.", "Samakan setiap faktor dengan nol.", "Selesaikan kedua persamaan untuk menemukan akar."],
  ],
  conclusions: [
    "Akar-akar persamaan diperoleh dari masing-masing faktor yang bernilai nol.",
    "Pemfaktoran berkelompok menghasilkan dua faktor linear dan dua akar.",
    "Kedua nilai akar membuat salah satu faktor bernilai nol.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Jangan mulai memfaktorkan sebelum persamaan disamakan dengan nol.",
    "Saat memisahkan suku tengah, jumlah pasangan bilangan harus cocok dengan koefisien linear dan hasil kalinya cocok dengan produk koefisien kuadrat serta konstanta.",
    "Jaga tanda bilangan saat mencari pasangan faktor.",
    "Setelah memperoleh akar, substitusikan kembali ke persamaan awal untuk mengecek.",
    "Pemfaktoran paling praktis jika faktor-faktornya dapat ditemukan dengan rapi.",
  ],
  closing: "Keren! Kamu sudah mengubah persamaan menjadi faktor dan membaca akar-akarnya. Cek kembali tandanya, lalu lanjut berlatih!",
  problems: [
    String.raw`x^2-5x+6=0`,
    String.raw`2x^2+x-6=0`,
    String.raw`3x^2-2x-5=0`,
  ],
  workedMath: [
    [
      String.raw`(-2)(-3)=6,\qquad (-2)+(-3)=-5`,
      String.raw`x^2-5x+6=(x-2)(x-3)`,
      String.raw`(x-2)(x-3)=0`,
      String.raw`x-2=0\lor x-3=0`,
      String.raw`x=2\lor x=3`,
    ],
    [
      String.raw`ac=2(-6)=-12`,
      String.raw`4(-3)=-12,\qquad 4+(-3)=1`,
      String.raw`2x^2+4x-3x-6=0`,
      String.raw`2x(x+2)-3(x+2)=0`,
      String.raw`(2x-3)(x+2)=0`,
      String.raw`2x-3=0,\qquad x+2=0`,
      String.raw`x=\frac32\lor x=-2`,
    ],
    [
      String.raw`ac=3(-5)=-15`,
      String.raw`3(-5)=-15,\qquad 3+(-5)=-2`,
      String.raw`3x^2+3x-5x-5=0`,
      String.raw`3x(x+1)-5(x+1)=0`,
      String.raw`(3x-5)(x+1)=0`,
      String.raw`3x-5=0,\qquad x+1=0`,
      String.raw`x=\frac53\lor x=-1`,
    ],
  ],
};

type T = typeof id;

const en: T = {
  title: "Finding the Roots of a Quadratic Equation by Factoring",
  subtitle: "High School · Quadratic Equations · Factoring",
  greeting: "Hi, Numatik friends!",
  intro: "Factoring rewrites a quadratic as a product of simpler factors. The zero-product property then helps us find the variable values that make the equation equal zero. Let's start with a friendly example!",
  summaryTitle: "Key Idea",
  summary: "Rearrange the equation so one side is zero, factor the quadratic expression, then use the zero-product property. If a product of two factors is zero, at least one factor must be zero.",
  zeroProductRule: "Zero-product property",
  factorStepsTitle: "Factoring roadmap",
  factorSteps: [
    "Make sure the equation is equal to zero.",
    "Rewrite the quadratic expression as a product of factors.",
    "Set each factor equal to zero and solve for the variable.",
  ],
  interactiveTitle: "Explore Roots and Factors",
  interactiveIntro: "Move either root. Notice how the factor pair and expanded quadratic change with it.",
  rootOne: "First root",
  rootTwo: "Second root",
  factorForm: "Factored form",
  expandedForm: "Quadratic form",
  rootStatement: "The zero-product property gives the roots",
  rootDiagram: "A number line shows two quadratic roots that can be changed with the controls.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Factor the equation and find its roots.",
    "Use grouping and factoring to find the roots.",
    "Factor the equation. Show how to split the middle term before grouping.",
  ],
  stepTexts: [
    ["Find two numbers with product 6 and sum −5.", "Use the pair to rewrite the quadratic expression as a product of factors.", "Write the equation again as a product equal to zero.", "By the zero-product property, set each factor equal to zero.", "Solve both linear equations."],
    ["Multiply the leading coefficient by the constant.", "Choose two numbers whose product matches that result and whose sum matches the linear coefficient.", "Use the pair to split the middle term.", "Group the terms in pairs and factor each group.", "Factor out the shared expression to obtain the factorization.", "Apply the zero-product property to the two factors.", "Solve the linear equations to find the roots."],
    ["Multiply the leading coefficient by the constant.", "Choose two numbers whose product matches that result and whose sum matches the linear coefficient.", "Use the pair to split the middle term.", "Group the terms in pairs and factor each group.", "Factor out the shared expression to obtain the factorization.", "Set each factor equal to zero.", "Solve both equations to find the roots."],
  ],
  conclusions: [
    "Each root comes from setting one of the factors equal to zero.",
    "Grouping produces two linear factors and two roots.",
    "Each root makes one of the factors equal to zero.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Do not start factoring until the equation is set equal to zero.",
    "When splitting the middle term, choose numbers whose sum matches the linear coefficient and whose product matches the leading coefficient times the constant.",
    "Keep track of signs while choosing a factor pair.",
    "Substitute each root into the original equation to check it.",
    "Factoring is especially convenient when the factors are easy to identify.",
  ],
  closing: "Great work! You have rewritten an equation as factors and found its roots. Double-check the signs and keep practising!",
  problems: [
    String.raw`x^2-5x+6=0`,
    String.raw`2x^2+x-6=0`,
    String.raw`3x^2-2x-5=0`,
  ],
  workedMath: [
    [
      String.raw`(-2)(-3)=6,\qquad (-2)+(-3)=-5`,
      String.raw`x^2-5x+6=(x-2)(x-3)`,
      String.raw`(x-2)(x-3)=0`,
      String.raw`x-2=0\lor x-3=0`,
      String.raw`x=2\lor x=3`,
    ],
    [
      String.raw`ac=2(-6)=-12`,
      String.raw`4(-3)=-12,\qquad 4+(-3)=1`,
      String.raw`2x^2+4x-3x-6=0`,
      String.raw`2x(x+2)-3(x+2)=0`,
      String.raw`(2x-3)(x+2)=0`,
      String.raw`2x-3=0,\qquad x+2=0`,
      String.raw`x=\frac32\lor x=-2`,
    ],
    [
      String.raw`ac=3(-5)=-15`,
      String.raw`3(-5)=-15,\qquad 3+(-5)=-2`,
      String.raw`3x^2+3x-5x-5=0`,
      String.raw`3x(x+1)-5(x+1)=0`,
      String.raw`(3x-5)(x+1)=0`,
      String.raw`3x-5=0,\qquad x+1=0`,
      String.raw`x=\frac53\lor x=-1`,
    ],
  ],
};

const msMY: T = {
  title: "Menentukan Punca Persamaan Kuadratik dengan Pemfaktoran",
  subtitle: "Sekolah Menengah · Persamaan Kuadratik · Pemfaktoran",
  greeting: "Hai, Sobat Numatik!",
  intro: "Pemfaktoran menulis semula bentuk kuadratik sebagai hasil darab faktor yang lebih ringkas. Sifat hasil darab sifar membantu kita mencari nilai pemboleh ubah yang menjadikan persamaan sama dengan sifar. Mari cuba daripada contoh yang mudah!",
  summaryTitle: "Inti Pati",
  summary: "Susun persamaan supaya satu ruas bersamaan sifar, faktorkan ungkapan kuadratik, kemudian gunakan sifat hasil darab sifar. Jika hasil darab dua faktor sifar, sekurang-kurangnya satu faktor mestilah sifar.",
  zeroProductRule: "Sifat hasil darab sifar",
  factorStepsTitle: "Peta langkah pemfaktoran",
  factorSteps: [
    "Pastikan persamaan disamakan dengan sifar.",
    "Tulis ungkapan kuadratik sebagai hasil darab faktor.",
    "Samakan setiap faktor dengan sifar dan selesaikan pemboleh ubah.",
  ],
  interactiveTitle: "Teroka Punca dan Faktor",
  interactiveIntro: "Gerakkan salah satu punca. Perhatikan perubahan pasangan faktor dan bentuk kuadratik.",
  rootOne: "Punca pertama",
  rootTwo: "Punca kedua",
  factorForm: "Bentuk faktor",
  expandedForm: "Bentuk kuadratik",
  rootStatement: "Sifat hasil darab sifar memberikan punca",
  rootDiagram: "Garis nombor menunjukkan dua punca persamaan kuadratik yang boleh diubah menggunakan kawalan.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Faktorkan persamaan dan tentukan puncanya.",
    "Gunakan kaedah pengelompokan untuk mencari punca.",
    "Faktorkan persamaan. Tunjukkan cara menguraikan sebutan tengah sebelum mengelompokkan.",
  ],
  stepTexts: [
    ["Cari dua nombor yang hasil darabnya 6 dan jumlahnya −5.", "Gunakan pasangan itu untuk menulis bentuk kuadratik sebagai hasil darab faktor.", "Tulis semula persamaan sebagai hasil darab yang sama dengan sifar.", "Gunakan sifat hasil darab sifar untuk menyamakan setiap faktor dengan sifar.", "Selesaikan kedua-dua persamaan linear."],
    ["Darabkan pekali sebutan kuadratik dengan pemalar.", "Pilih dua nombor yang hasil darabnya sama dengan hasil itu dan jumlahnya sama dengan pekali sebutan linear.", "Uraikan sebutan tengah menggunakan pasangan nombor itu.", "Kelompokkan sebutan secara berpasangan dan faktorkan setiap kumpulan.", "Faktorkan ungkapan sepunya untuk mendapatkan bentuk faktor.", "Gunakan sifat hasil darab sifar pada kedua-dua faktor.", "Selesaikan persamaan linear untuk mendapatkan punca."],
    ["Darabkan pekali sebutan kuadratik dengan pemalar.", "Pilih dua nombor yang hasil darabnya sama dengan hasil itu dan jumlahnya sama dengan pekali sebutan linear.", "Uraikan sebutan tengah menggunakan pasangan nombor itu.", "Kelompokkan sebutan secara berpasangan dan faktorkan setiap kumpulan.", "Faktorkan ungkapan sepunya untuk mendapatkan bentuk faktor.", "Samakan setiap faktor dengan sifar.", "Selesaikan kedua-dua persamaan untuk mencari punca."],
  ],
  conclusions: [
    "Setiap punca diperoleh dengan menjadikan salah satu faktor sifar.",
    "Pengelompokan menghasilkan dua faktor linear dan dua punca.",
    "Setiap nilai punca menjadikan salah satu faktor sifar.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Jangan mula memfaktorkan sebelum persamaan disamakan dengan sifar.",
    "Semasa menguraikan sebutan tengah, jumlah pasangan nombor mesti sepadan dengan pekali linear dan hasil darabnya sepadan dengan hasil darab pekali kuadratik serta pemalar.",
    "Berhati-hati dengan tanda positif dan negatif semasa memilih pasangan faktor.",
    "Gantikan semula setiap punca ke dalam persamaan asal untuk menyemak.",
    "Pemfaktoran paling sesuai apabila faktornya mudah dikenal pasti.",
  ],
  closing: "Bagus! Kamu telah menulis persamaan sebagai faktor dan menemui puncanya. Semak tanda sekali lagi dan terus berlatih!",
  problems: [String.raw`x^2-5x+6=0`, String.raw`2x^2+x-6=0`, String.raw`3x^2-2x-5=0`],
  workedMath: [
    [String.raw`(-2)(-3)=6,\qquad (-2)+(-3)=-5`, String.raw`x^2-5x+6=(x-2)(x-3)`, String.raw`(x-2)(x-3)=0`, String.raw`x-2=0\lor x-3=0`, String.raw`x=2\lor x=3`],
    [String.raw`ac=2(-6)=-12`, String.raw`4(-3)=-12,\qquad 4+(-3)=1`, String.raw`2x^2+4x-3x-6=0`, String.raw`2x(x+2)-3(x+2)=0`, String.raw`(2x-3)(x+2)=0`, String.raw`2x-3=0,\qquad x+2=0`, String.raw`x=\frac32\lor x=-2`],
    [String.raw`ac=3(-5)=-15`, String.raw`3(-5)=-15,\qquad 3+(-5)=-2`, String.raw`3x^2+3x-5x-5=0`, String.raw`3x(x+1)-5(x+1)=0`, String.raw`(3x-5)(x+1)=0`, String.raw`3x-5=0,\qquad x+1=0`, String.raw`x=\frac53\lor x=-1`],
  ],
};

const ja: T = {
  title: "因数分解による二次方程式の解き方",
  subtitle: "高校 · 二次方程式 · 因数分解",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "因数分解を使うと、二次式を簡単な因数の積に書き換えられます。積が0になる性質を使って、方程式を0にする変数の値を求めましょう。まずは基本から挑戦です！",
  summaryTitle: "要点",
  summary: "方程式を一方の辺が0になるように整理し、二次式を因数分解して、積が0になる性質を使います。2つの因数の積が0なら、少なくとも一方の因数は0です。",
  zeroProductRule: "積が0になる性質",
  factorStepsTitle: "因数分解の手順",
  factorSteps: [
    "方程式を0と等しい形にします。",
    "二次式を因数の積に分解します。",
    "各因数を0とおき、変数を解きます。",
  ],
  interactiveTitle: "解と因数を動かしてみよう",
  interactiveIntro: "2つの解を動かし、因数の組と展開後の二次式がどう変わるか見てみましょう。",
  rootOne: "1つ目の解",
  rootTwo: "2つ目の解",
  factorForm: "因数分解形",
  expandedForm: "二次方程式",
  rootStatement: "積が0になる性質から得られる解",
  rootDiagram: "操作できる数直線上に二次方程式の2つの解を表示します。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "次の方程式を因数分解し、解を求めましょう。",
    "グループ分けを使って方程式の解を求めましょう。",
    "次の方程式を因数分解しましょう。グループ分けの前に中間項を分ける方法も示します。",
  ],
  stepTexts: [
    ["積が6、和が−5となる2つの数を探します。", "その組を使って二次式を因数の積に書き換えます。", "方程式を因数の積が0となる形にします。", "積が0になる性質により、各因数を0とおきます。", "2つの一次方程式を解きます。"],
    ["二次の係数と定数を掛けます。", "その積を作り、一次の係数になる和を持つ2数を選びます。", "選んだ2数を使って中間項を分けます。", "項を2組に分け、それぞれ因数分解します。", "共通部分をくくり、積の形にまとめます。", "積が0になる性質を2つの因数に使います。", "一次方程式を解いて根を求めます。"],
    ["二次の係数と定数を掛けます。", "その積を作り、一次の係数になる和を持つ2数を選びます。", "選んだ2数を使って中間項を分けます。", "項を2組に分け、それぞれ因数分解します。", "共通部分をくくり、積の形にまとめます。", "各因数を0とおきます。", "2つの方程式を解いて根を求めます。"],
  ],
  conclusions: [
    "各因数を0とおくことで、それぞれの解が得られます。",
    "グループ分けにより2つの一次因数と2つの解が得られます。",
    "どちらの解も、少なくとも一方の因数を0にします。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "因数分解を始める前に、方程式を0と等しい形にします。",
    "中間項を分ける数は、和が一次の係数、積が二次の係数と定数の積になるように選びます。",
    "因数の組を選ぶときは符号に注意します。",
    "求めた解を元の方程式に代入して確かめましょう。",
    "因数が見つけやすいとき、因数分解は特に便利です。",
  ],
  closing: "よくできました！方程式を因数の積に直し、解を見つけられました。符号を確認して、練習を続けましょう！",
  problems: [String.raw`x^2-5x+6=0`, String.raw`2x^2+x-6=0`, String.raw`3x^2-2x-5=0`],
  workedMath: [
    [String.raw`(-2)(-3)=6,\qquad (-2)+(-3)=-5`, String.raw`x^2-5x+6=(x-2)(x-3)`, String.raw`(x-2)(x-3)=0`, String.raw`x-2=0\lor x-3=0`, String.raw`x=2\lor x=3`],
    [String.raw`ac=2(-6)=-12`, String.raw`4(-3)=-12,\qquad 4+(-3)=1`, String.raw`2x^2+4x-3x-6=0`, String.raw`2x(x+2)-3(x+2)=0`, String.raw`(2x-3)(x+2)=0`, String.raw`2x-3=0,\qquad x+2=0`, String.raw`x=\frac32\lor x=-2`],
    [String.raw`ac=3(-5)=-15`, String.raw`3(-5)=-15,\qquad 3+(-5)=-2`, String.raw`3x^2+3x-5x-5=0`, String.raw`3x(x+1)-5(x+1)=0`, String.raw`(3x-5)(x+1)=0`, String.raw`3x-5=0,\qquad x+1=0`, String.raw`x=\frac53\lor x=-1`],
  ],
};

const zhCN: T = {
  title: "用因式分解求一元二次方程的根",
  subtitle: "高中 · 一元二次方程 · 因式分解法",
  greeting: "嗨，Numatik伙伴们！",
  intro: "因式分解可以把二次式改写成较简单因式的乘积。接着利用乘积为零的性质，找出使方程等于零的变量值。先从简单的例子开始吧！",
  summaryTitle: "核心要点",
  summary: "先把方程整理成一边为0，再分解二次式，最后使用乘积为零的性质。若两个因式的乘积为0，至少有一个因式为0。",
  zeroProductRule: "乘积为零的性质",
  factorStepsTitle: "因式分解步骤",
  factorSteps: [
    "先把方程整理成等于0的形式。",
    "把二次式改写为因式的乘积。",
    "令每个因式等于0，求出变量。",
  ],
  interactiveTitle: "探索根与因式",
  interactiveIntro: "拖动两个根，观察因式组合和展开后的二次式如何变化。",
  rootOne: "第一个根",
  rootTwo: "第二个根",
  factorForm: "因式形式",
  expandedForm: "二次方程形式",
  rootStatement: "利用乘积为零的性质得到方程的根",
  rootDiagram: "数轴显示两个可通过控制器调整的一元二次方程根。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "分解下列方程并求出它的根。",
    "用分组因式分解求方程的根。",
    "分解下列方程，并展示分组前如何拆分中间项。",
  ],
  stepTexts: [
    ["找两个乘积为6、和为−5的数。", "用这两个数把二次式改写成因式的乘积。", "把方程写成乘积等于0的形式。", "根据乘积为零的性质，令每个因式等于0。", "分别解这两个一次方程。"],
    ["将二次项系数与常数相乘。", "选择乘积等于该结果、和等于一次项系数的两个数。", "用这两个数拆分中间项。", "把各项分成两组，并分别提取公因式。", "提取相同的因式，写成乘积形式。", "对两个因式应用乘积为零的性质。", "解一次方程，求出方程的根。"],
    ["将二次项系数与常数相乘。", "选择乘积等于该结果、和等于一次项系数的两个数。", "用这两个数拆分中间项。", "把各项分成两组，并分别提取公因式。", "提取相同的因式，写成乘积形式。", "令每个因式等于0。", "解出两个方程的根。"],
  ],
  conclusions: [
    "令每个因式为0，就能分别得到方程的根。",
    "分组后得到两个一次因式和两个根。",
    "每个根都会使其中一个因式等于0。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "开始因式分解前，先把方程整理成一边为0。",
    "拆分中间项时，两个数的和要等于一次项系数，乘积要等于二次项系数与常数的乘积。",
    "寻找因数组合时注意正负号。",
    "把求出的根代回原方程进行检查。",
    "当因式容易找到时，因式分解尤其方便。",
  ],
  closing: "做得好！你已经把方程改写成因式乘积并求出了根。再检查符号，继续练习吧！",
  problems: [String.raw`x^2-5x+6=0`, String.raw`2x^2+x-6=0`, String.raw`3x^2-2x-5=0`],
  workedMath: [
    [String.raw`(-2)(-3)=6,\qquad (-2)+(-3)=-5`, String.raw`x^2-5x+6=(x-2)(x-3)`, String.raw`(x-2)(x-3)=0`, String.raw`x-2=0\lor x-3=0`, String.raw`x=2\lor x=3`],
    [String.raw`ac=2(-6)=-12`, String.raw`4(-3)=-12,\qquad 4+(-3)=1`, String.raw`2x^2+4x-3x-6=0`, String.raw`2x(x+2)-3(x+2)=0`, String.raw`(2x-3)(x+2)=0`, String.raw`2x-3=0,\qquad x+2=0`, String.raw`x=\frac32\lor x=-2`],
    [String.raw`ac=3(-5)=-15`, String.raw`3(-5)=-15,\qquad 3+(-5)=-2`, String.raw`3x^2+3x-5x-5=0`, String.raw`3x(x+1)-5(x+1)=0`, String.raw`(3x-5)(x+1)=0`, String.raw`3x-5=0,\qquad x+1=0`, String.raw`x=\frac53\lor x=-1`],
  ],
};

const ru: T = {
  title: "Нахождение корней квадратного уравнения разложением на множители",
  subtitle: "Старшая школа · Квадратные уравнения · Разложение на множители",
  greeting: "Привет, друзья Numatik!",
  intro: "Разложение на множители превращает квадратный трёхчлен в произведение более простых выражений. Затем свойство нулевого произведения помогает найти значения переменной, при которых уравнение равно нулю. Начнём с простого примера!",
  summaryTitle: "Главная идея",
  summary: "Перенесите члены так, чтобы одна часть равнялась нулю, разложите квадратный трёхчлен на множители и примените свойство нулевого произведения. Если произведение двух множителей равно нулю, хотя бы один из них равен нулю.",
  zeroProductRule: "Свойство нулевого произведения",
  factorStepsTitle: "План разложения",
  factorSteps: [
    "Приведите уравнение к виду, где одна часть равна нулю.",
    "Представьте квадратный трёхчлен как произведение множителей.",
    "Приравняйте каждый множитель к нулю и найдите переменную.",
  ],
  interactiveTitle: "Исследуйте корни и множители",
  interactiveIntro: "Передвигайте корни и наблюдайте, как меняются множители и раскрытый квадратный трёхчлен.",
  rootOne: "Первый корень",
  rootTwo: "Второй корень",
  factorForm: "Разложение на множители",
  expandedForm: "Квадратное уравнение",
  rootStatement: "Корни по свойству нулевого произведения",
  rootDiagram: "На числовой прямой показаны два корня квадратного уравнения, которые можно менять ползунками.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Разложите уравнение на множители и найдите корни.",
    "Найдите корни уравнения разложением на группы.",
    "Разложите уравнение. Покажите, как разделить средний член перед группировкой.",
  ],
  stepTexts: [
    ["Найдите два числа с произведением 6 и суммой −5.", "С их помощью представьте трёхчлен как произведение множителей.", "Запишите уравнение так, чтобы произведение было равно нулю.", "По свойству нулевого произведения приравняйте каждый множитель к нулю.", "Решите оба линейных уравнения."],
    ["Перемножьте коэффициент при квадратичном члене и константу.", "Выберите числа, произведение которых равно этому результату, а сумма — коэффициенту линейного члена.", "Разделите средний член на выбранные слагаемые.", "Сгруппируйте члены попарно и разложите каждую группу.", "Вынесите общий множитель и получите произведение.", "Примените свойство нулевого произведения к обоим множителям.", "Решите линейные уравнения и найдите корни."],
    ["Перемножьте коэффициент при квадратичном члене и константу.", "Выберите числа, произведение которых равно этому результату, а сумма — коэффициенту линейного члена.", "Разделите средний член на выбранные слагаемые.", "Сгруппируйте члены попарно и разложите каждую группу.", "Вынесите общий множитель и получите произведение.", "Приравняйте каждый множитель к нулю.", "Решите оба уравнения и найдите корни."],
  ],
  conclusions: [
    "Каждый корень получается приравниванием одного из множителей к нулю.",
    "Группировка даёт два линейных множителя и два корня.",
    "Каждый найденный корень обращает один из множителей в ноль.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Сначала приведите уравнение к виду с нулём в одной части.",
    "При разложении среднего члена выберите числа, сумма которых равна коэффициенту линейного члена, а произведение — произведению старшего коэффициента и константы.",
    "Следите за знаками при подборе пары множителей.",
    "Подставьте каждый корень в исходное уравнение для проверки.",
    "Разложение особенно удобно, когда множители легко подобрать.",
  ],
  closing: "Отлично! Вы разложили уравнение на множители и нашли корни. Проверьте знаки и продолжайте практиковаться!",
  problems: [String.raw`x^2-5x+6=0`, String.raw`2x^2+x-6=0`, String.raw`3x^2-2x-5=0`],
  workedMath: [
    [String.raw`(-2)(-3)=6,\qquad (-2)+(-3)=-5`, String.raw`x^2-5x+6=(x-2)(x-3)`, String.raw`(x-2)(x-3)=0`, String.raw`x-2=0\lor x-3=0`, String.raw`x=2\lor x=3`],
    [String.raw`ac=2(-6)=-12`, String.raw`4(-3)=-12,\qquad 4+(-3)=1`, String.raw`2x^2+4x-3x-6=0`, String.raw`2x(x+2)-3(x+2)=0`, String.raw`(2x-3)(x+2)=0`, String.raw`2x-3=0,\qquad x+2=0`, String.raw`x=\frac32\lor x=-2`],
    [String.raw`ac=3(-5)=-15`, String.raw`3(-5)=-15,\qquad 3+(-5)=-2`, String.raw`3x^2+3x-5x-5=0`, String.raw`3x(x+1)-5(x+1)=0`, String.raw`(3x-5)(x+1)=0`, String.raw`3x-5=0,\qquad x+1=0`, String.raw`x=\frac53\lor x=-1`],
  ],
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const signedTerm = (coefficient: number, variable: string) => {
  if (coefficient === 0) return "";
  const sign = coefficient < 0 ? "-" : "+";
  const magnitude = Math.abs(coefficient);
  const value = variable && magnitude === 1 ? variable : `${magnitude}${variable}`;
  return `${sign}${value}`;
};

const factorForRoot = (root: number) => root < 0
  ? String.raw`\left(x+${Math.abs(root)}\right)`
  : String.raw`\left(x-${root}\right)`;

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const RootDiagram = ({ firstRoot, secondRoot, t, playing }: { firstRoot: number; secondRoot: number; t: T; playing: boolean }) => {
  const position = (root: number) => 55 + ((root + 5) / 10) * 430;
  return (
    <svg viewBox="0 0 540 190" role="img" aria-label={t.rootDiagram} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "root-diagram-playing" : ""}`}>
      <defs>
        <linearGradient id="root-number-line" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset="1" stopColor="#c084fc" /></linearGradient>
      </defs>
      <line x1="50" y1="105" x2="490" y2="105" stroke="url(#root-number-line)" strokeWidth="5" strokeLinecap="round" />
      <path d="M490 105l-13-8v16z" fill="#c084fc" />
      {[-5, -2, 0, 2, 5].map((tick) => {
        const x = position(tick);
        return <g key={tick}><line x1={x} y1="96" x2={x} y2="115" stroke="#94a3b8" strokeWidth="2" /><text x={x} y="140" fill="#cbd5e1" fontSize="13" textAnchor="middle">{tick}</text></g>;
      })}
      <g className="root-marker root-marker-one">
        <circle cx={position(firstRoot)} cy="105" r="13" fill="#22d3ee" stroke="#ecfeff" strokeWidth="3" />
        <text x={position(firstRoot)} y="68" fill="#a5f3fc" fontSize="13" fontWeight="700" textAnchor="middle">x₁ = {firstRoot}</text>
      </g>
      <g className="root-marker root-marker-two">
        <circle cx={position(secondRoot)} cy="105" r="13" fill="#f472b6" stroke="#fff1f2" strokeWidth="3" />
        <text x={position(secondRoot)} y="166" fill="#fbcfe8" fontSize="13" fontWeight="700" textAnchor="middle">x₂ = {secondRoot}</text>
      </g>
    </svg>
  );
};

const SmaAkarPersamaanKuadratPemfaktoranPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [firstRoot, setFirstRoot] = useState(2);
  const [secondRoot, setSecondRoot] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const b = -(firstRoot + secondRoot);
  const c = firstRoot * secondRoot;
  const quadratic = `x^2${signedTerm(b, "x")}${signedTerm(c, "")}=0`;
  const factorForm = `${factorForRoot(firstRoot)}${factorForRoot(secondRoot)}=0`;
  const rootSet = String.raw`x=${firstRoot}\lor x=${secondRoot}`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes root-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
        @keyframes root-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.15))}50%{filter:drop-shadow(0 0 13px rgba(244,114,182,.65))}}
        .root-diagram-playing .root-marker{animation:root-bounce 1.15s ease-in-out infinite}
        .root-diagram-playing .root-marker-two{animation-delay:.22s}
        .root-diagram-playing .root-marker-one{animation-name:root-bounce,root-glow;animation-duration:1.15s,2s;animation-iteration-count:infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/persamaan-kuadrat" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-8 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative">
            <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subtitle}</div>
            <p className="mb-2 text-sm font-black text-amber-200">{t.greeting}</p>
            <h1 className="max-w-4xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[1fr_.85fr]">
          <article className="rounded-[2rem] border border-cyan-300/20 bg-cyan-300/[.055] p-5 sm:p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-black text-cyan-100"><Sparkles className="h-5 w-5" />{t.summaryTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">{t.summary}</p>
            <p className="mt-5 text-xs font-black uppercase tracking-[.18em] text-amber-200">{t.zeroProductRule}</p>
            <EquationCard math={String.raw`uv=0\Rightarrow u=0\lor v=0`} />
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.factorStepsTitle}</h2>
            <ol className="mt-4 space-y-3">
              {t.factorSteps.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-violet-300/15 font-black text-violet-100">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
          </article>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.interactiveTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.interactiveIntro}</p>
              <div className="mt-5 space-y-4">
                {([
                  ["first", t.rootOne, firstRoot, setFirstRoot],
                  ["second", t.rootTwo, secondRoot, setSecondRoot],
                ] as const).map(([key, label, value, setValue]) => (
                  <label key={key} className="block text-sm font-semibold text-slate-100">
                    {label}: <strong className={key === "first" ? "text-cyan-200" : "text-pink-200"}>{value}</strong>
                    <input type="range" min="-5" max="5" step="1" value={value} onChange={(event) => setValue(Number(event.target.value))} aria-label={label} className={`mt-2 w-full ${key === "first" ? "accent-cyan-300" : "accent-pink-300"}`} />
                  </label>
                ))}
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <RootDiagram firstRoot={firstRoot} secondRoot={secondRoot} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.factorForm}</p>
              <EquationCard math={factorForm} tone="amber" />
              <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.expandedForm}</p>
              <EquationCard math={quadratic} />
              <p className="mt-3 text-sm font-bold text-emerald-100">{t.rootStatement}</p>
              <EquationCard math={rootSet} tone="green" />
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">{t.examplesTitle}</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {t.prompts.map((prompt, index) => (
              <article key={prompt} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-300/15 font-black text-orange-200">{index + 1}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white">{t.difficulty[index]}</span>
                </div>
                <div className="space-y-3 p-4">
                  <p className="text-xs font-black uppercase tracking-wider text-amber-200">{t.question}</p>
                  <p className="text-sm leading-6 text-slate-200">{prompt}</p>
                  <EquationCard math={t.problems[index]} tone="amber" />
                  <p className="text-xs font-black uppercase tracking-wider text-cyan-200">{t.solution}</p>
                  {t.stepTexts[index].map((step, stepIndex) => (
                    <div key={step} className="rounded-xl border border-white/10 bg-white/[.035] p-3">
                      <p className="text-sm leading-6 text-slate-300">{step}</p>
                      <div className="mt-2"><EquationCard math={t.workedMath[index][stepIndex]} /></div>
                    </div>
                  ))}
                  <p className="flex items-start gap-2 rounded-xl bg-emerald-300/[.08] p-3 text-sm leading-6 text-emerald-100"><Check className="mt-1 h-4 w-4 shrink-0" />{t.conclusions[index]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" />{t.tipsTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.tips.map((tip, index) => (
              <blockquote key={tip} className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200">
                <strong className="mr-2 text-cyan-200">{index + 1}.</strong>{tip}
              </blockquote>
            ))}
          </div>
          <p className="mt-5 text-sm font-bold text-fuchsia-100">{t.closing}</p>
        </section>
      </main>
    </div>
  );
};

export default SmaAkarPersamaanKuadratPemfaktoranPage;
