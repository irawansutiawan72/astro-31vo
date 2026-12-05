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
  title: "Menentukan Akar-Akar Persamaan Kuadrat dengan Pelengkap Kuadrat",
  subtitle: "SMA · Persamaan Kuadrat · Metode Pelengkap Kuadrat",
  greeting: "Hai, Sobat Numatik!",
  intro: "Ada cara lain untuk mencari akar persamaan kuadrat: membentuk ruas yang berupa kuadrat sempurna. Triknya adalah mengambil setengah koefisien linear, menguadratkannya, lalu menambahkan nilai yang sama pada kedua ruas. Mari kita susun langkahnya!",
  summaryTitle: "Ringkasan Intisari",
  summary: "Pelengkap kuadrat mengubah persamaan menjadi bentuk kuadrat sempurna. Setelah koefisien kuadrat dibuat satu dan konstanta dipindahkan, tambahkan kuadrat dari setengah koefisien linear pada kedua ruas.",
  generalTitle: "Bentuk kuadrat sempurna",
  recipeTitle: "Urutan pengerjaan",
  recipeSteps: [
    "Susun persamaan agar bernilai nol, lalu bagi semua suku dengan koefisien kuadrat.",
    "Pindahkan konstanta ke ruas kanan.",
    "Ambil setengah koefisien linear, kuadratkan, lalu tambahkan nilai itu ke kedua ruas.",
    "Tuliskan ruas kiri sebagai kuadrat sempurna, kemudian ambil akar kedua ruas.",
  ],
  interactiveTitle: "Studio Pelengkap Kuadrat",
  interactiveIntro: "Ubah koefisien linear dan ruas kanan. Potongan berwarna menunjukkan bagian yang ditambahkan agar bentuknya menjadi persegi sempurna.",
  linearCoefficient: "Koefisien linear",
  rightSide: "Nilai ruas kanan",
  equationLabel: "Persamaan awal",
  completedLabel: "Setelah dilengkapi",
  addedSquare: "Tambahan pada kedua ruas",
  realSolutions: "Akar real",
  noRealSolutions: "Ruas kanan negatif, jadi tidak ada penyelesaian real.",
  oneRealSolution: "Ruas kanan nol, jadi kedua akar berimpit.",
  twoRealSolutions: "Ruas kanan positif, jadi ada dua akar real.",
  diagramAria: "Model luas menunjukkan persegi x kuadrat, dua persegi panjang, dan persegi kecil yang melengkapi kuadrat sempurna.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Selesaikan persamaan dengan metode pelengkap kuadrat.",
    "Tentukan kedua akar dengan terlebih dahulu membuat koefisien kuadrat menjadi satu.",
    "Selesaikan persamaan dan sederhanakan bentuk akar hasilnya.",
  ],
  stepTexts: [
    ["Pindahkan konstanta ke ruas kanan.", "Setengah koefisien linear dikuadratkan, lalu nilai itu ditambahkan pada kedua ruas.", "Ruas kiri menjadi kuadrat sempurna.", "Ambil akar kedua ruas dan gunakan dua kemungkinan tanda.", "Selesaikan untuk memperoleh kedua akar."],
    ["Bagi seluruh persamaan dengan koefisien kuadrat.", "Tambahkan kuadrat dari setengah koefisien linear pada kedua ruas.", "Faktorkan ruas kiri menjadi kuadrat sempurna.", "Ambil akar kedua ruas, lalu selesaikan kedua kemungkinan."],
    ["Bagi seluruh persamaan dengan koefisien kuadrat dan pindahkan konstanta.", "Hitung kuadrat dari setengah koefisien linear.", "Tambahkan nilai itu pada kedua ruas dan bentuk kuadrat sempurna.", "Ambil akar kedua ruas.", "Sederhanakan akar dan tuliskan kedua penyelesaian."],
  ],
  conclusions: [
    "Persamaan memiliki dua akar real yang dapat diperoleh setelah mengambil kedua tanda.",
    "Kedua akar dinyatakan tepat dengan bentuk akar.",
    "Kedua penyelesaian berbentuk irasional dan telah disederhanakan.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Pastikan koefisien kuadrat menjadi satu sebelum melengkapi kuadrat.",
    "Jangan hanya menambahkan suku baru ke satu ruas; tambahkan nilai yang sama ke kedua ruas.",
    "Gunakan setengah koefisien linear, bukan koefisien itu sendiri.",
    "Saat mengakar kedua ruas, ingat tanda positif dan negatif.",
    "Sederhanakan akar setelah persamaan kuadrat sempurna terbentuk.",
  ],
  closing: "Hebat! Kamu sudah membentuk kuadrat sempurna dengan menambahkan nilai yang seimbang pada kedua ruas. Cermati tanda ± saat mencari akar, ya!",
};

type T = typeof id;

const en: T = {
  title: "Finding the Roots of a Quadratic Equation by Completing the Square",
  subtitle: "High School · Quadratic Equations · Completing the Square",
  greeting: "Hi, Numatik friends!",
  intro: "There is another way to find the roots of a quadratic equation: turn one side into a perfect square. Take half the linear coefficient, square it, and add the same value to both sides. Let's build the method step by step!",
  summaryTitle: "Key Idea",
  summary: "Completing the square rewrites an equation as a perfect-square expression. First make the quadratic coefficient one and move the constant; then add the square of half the linear coefficient to both sides.",
  generalTitle: "Perfect-square form",
  recipeTitle: "Steps to follow",
  recipeSteps: [
    "Set the equation equal to zero, then divide every term by the quadratic coefficient.",
    "Move the constant to the right side.",
    "Take half the linear coefficient, square it, and add that value to both sides.",
    "Write the left side as a perfect square, then take the square root of both sides.",
  ],
  interactiveTitle: "Completing-the-Square Studio",
  interactiveIntro: "Change the linear coefficient and right side. The coloured pieces show what is added to complete a square.",
  linearCoefficient: "Linear coefficient",
  rightSide: "Right-side value",
  equationLabel: "Starting equation",
  completedLabel: "After completing the square",
  addedSquare: "Added to both sides",
  realSolutions: "Real roots",
  noRealSolutions: "The right side is negative, so there are no real solutions.",
  oneRealSolution: "The right side is zero, so the two roots coincide.",
  twoRealSolutions: "The right side is positive, so there are two real roots.",
  diagramAria: "An area model shows an x-squared square, two rectangles, and a small square that completes the perfect square.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Solve the equation by completing the square.",
    "Find both roots by first making the quadratic coefficient one.",
    "Solve the equation and simplify the resulting radical.",
  ],
  stepTexts: [
    ["Move the constant to the right side.", "Square half the linear coefficient and add that value to both sides.", "Rewrite the left side as a perfect square.", "Take square roots of both sides, using both signs.", "Solve to find both roots."],
    ["Divide the entire equation by the quadratic coefficient.", "Add the square of half the linear coefficient to both sides.", "Factor the left side as a perfect square.", "Take square roots and solve both cases."],
    ["Divide by the quadratic coefficient and move the constant.", "Calculate the square of half the linear coefficient.", "Add that value to both sides and form a perfect square.", "Take square roots of both sides.", "Simplify the radical and state both solutions."],
  ],
  conclusions: [
    "The equation has two real roots, found by considering both signs.",
    "Both roots are given exactly in radical form.",
    "Both solutions are irrational and have been simplified.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Make the quadratic coefficient one before completing the square.",
    "Do not add the new term to just one side; add the same value to both sides.",
    "Use half the linear coefficient, not the coefficient itself.",
    "When taking square roots of both sides, remember both the positive and negative cases.",
    "Simplify the radical after forming the perfect-square expression.",
  ],
  closing: "Great work! You completed the square by balancing both sides. Remember the ± cases when finding the roots!",
};

const msMY: T = {
  title: "Menentukan Punca Persamaan Kuadratik dengan Kaedah Pelengkap Kuasa Dua",
  subtitle: "Sekolah Menengah · Persamaan Kuadratik · Pelengkap Kuasa Dua",
  greeting: "Hai, Sobat Numatik!",
  intro: "Ada satu lagi cara mencari punca persamaan kuadratik: membentuk kuasa dua sempurna. Ambil separuh pekali linear, kuasakannya, kemudian tambah nilai yang sama pada kedua-dua ruas. Mari susun langkahnya!",
  summaryTitle: "Inti Pati",
  summary: "Kaedah pelengkap kuasa dua menukar persamaan kepada bentuk kuasa dua sempurna. Jadikan pekali kuadratik satu dan pindahkan pemalar, kemudian tambah kuasa dua separuh pekali linear pada kedua-dua ruas.",
  generalTitle: "Bentuk kuasa dua sempurna",
  recipeTitle: "Urutan penyelesaian",
  recipeSteps: [
    "Susun persamaan supaya satu ruas bersamaan sifar, kemudian bahagikan semua sebutan dengan pekali kuadratik.",
    "Pindahkan pemalar ke ruas kanan.",
    "Ambil separuh pekali linear, kuasakannya dan tambah nilai itu pada kedua-dua ruas.",
    "Tulis ruas kiri sebagai kuasa dua sempurna, kemudian akarkan kedua-dua ruas.",
  ],
  interactiveTitle: "Studio Pelengkap Kuasa Dua",
  interactiveIntro: "Ubah pekali linear dan ruas kanan. Potongan berwarna menunjukkan bahagian yang ditambah untuk melengkapkan kuasa dua.",
  linearCoefficient: "Pekali linear",
  rightSide: "Nilai ruas kanan",
  equationLabel: "Persamaan asal",
  completedLabel: "Selepas dilengkapkan",
  addedSquare: "Ditambah pada kedua-dua ruas",
  realSolutions: "Punca nyata",
  noRealSolutions: "Ruas kanan negatif, maka tiada penyelesaian nyata.",
  oneRealSolution: "Ruas kanan sifar, maka kedua-dua punca berulang.",
  twoRealSolutions: "Ruas kanan positif, maka terdapat dua punca nyata.",
  diagramAria: "Model luas menunjukkan petak x kuasa dua, dua segi empat tepat dan petak kecil yang melengkapkan kuasa dua sempurna.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Selesaikan persamaan dengan kaedah pelengkap kuasa dua.",
    "Tentukan kedua-dua punca dengan menjadikan pekali kuadratik satu dahulu.",
    "Selesaikan persamaan dan mudahkan bentuk punca kuasa dua.",
  ],
  stepTexts: [
    ["Pindahkan pemalar ke ruas kanan.", "Kuasa duakan separuh pekali linear dan tambah nilai itu pada kedua-dua ruas.", "Tulis ruas kiri sebagai kuasa dua sempurna.", "Akarkan kedua-dua ruas dengan mengambil kira kedua-dua tanda.", "Selesaikan untuk mendapatkan kedua-dua punca."],
    ["Bahagikan seluruh persamaan dengan pekali kuadratik.", "Tambah kuasa dua separuh pekali linear pada kedua-dua ruas.", "Faktorkan ruas kiri sebagai kuasa dua sempurna.", "Akarkan kedua-dua ruas dan selesaikan kedua-dua kes."],
    ["Bahagikan dengan pekali kuadratik dan pindahkan pemalar.", "Hitung kuasa dua separuh pekali linear.", "Tambah nilai itu pada kedua-dua ruas dan bentuk kuasa dua sempurna.", "Akarkan kedua-dua ruas.", "Mudahkan bentuk punca dan tulis kedua-dua penyelesaian."],
  ],
  conclusions: [
    "Persamaan mempunyai dua punca nyata yang diperoleh dengan mengambil kira kedua-dua tanda.",
    "Kedua-dua punca dinyatakan tepat dalam bentuk punca kuasa dua.",
    "Kedua-dua penyelesaian ialah nombor tak nisbah yang telah dipermudah.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Jadikan pekali kuadratik satu sebelum melengkapkan kuasa dua.",
    "Jangan tambah sebutan baharu pada satu ruas sahaja; tambah nilai yang sama pada kedua-dua ruas.",
    "Gunakan separuh pekali linear, bukan pekali itu sendiri.",
    "Semasa mengakarkan kedua-dua ruas, ingat kes positif dan negatif.",
    "Mudahkan punca kuasa dua selepas kuasa dua sempurna terbentuk.",
  ],
  closing: "Bagus! Kamu telah melengkapkan kuasa dua dengan mengimbangkan kedua-dua ruas. Ingat kedua-dua kes tanda ± semasa mencari punca!",
};

const ja: T = {
  title: "平方完成による二次方程式の解き方",
  subtitle: "高校 · 二次方程式 · 平方完成",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "二次方程式の解を求める別の方法として、平方完成があります。一次の係数の半分を2乗し、その値を両辺に加えて完全平方を作ります。手順を一緒に確認しましょう！",
  summaryTitle: "要点",
  summary: "平方完成では、式を完全平方の形に変えます。二次の係数を1にし、定数を移項してから、一次の係数の半分の2乗を両辺に加えます。",
  generalTitle: "完全平方の形",
  recipeTitle: "解く手順",
  recipeSteps: [
    "方程式を一方の辺が0になるように整理し、二次の係数で全体を割ります。",
    "定数を右辺に移します。",
    "一次の係数の半分を2乗し、その値を両辺に加えます。",
    "左辺を完全平方にし、両辺の平方根を求めます。",
  ],
  interactiveTitle: "平方完成スタジオ",
  interactiveIntro: "一次の係数と右辺を変えてみましょう。色付きの図形は平方完成のために加える部分を表します。",
  linearCoefficient: "一次の係数",
  rightSide: "右辺の値",
  equationLabel: "元の方程式",
  completedLabel: "平方完成後",
  addedSquare: "両辺に加える値",
  realSolutions: "実数解",
  noRealSolutions: "右辺が負なので、実数解はありません。",
  oneRealSolution: "右辺が0なので、2つの解は重なります。",
  twoRealSolutions: "右辺が正なので、異なる2つの実数解があります。",
  diagramAria: "面積図でxの2乗の正方形、2つの長方形、完全平方を作る小さな正方形を示します。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "平方完成を使って方程式を解きましょう。",
    "まず二次の係数を1にして、2つの解を求めましょう。",
    "方程式を解き、可能なら根号を簡単にしましょう。",
  ],
  stepTexts: [
    ["定数を右辺に移します。", "一次の係数の半分を2乗し、その値を両辺に加えます。", "左辺を完全平方にします。", "両辺の平方根を求め、正負の両方を考えます。", "計算して2つの解を求めます。"],
    ["方程式全体を二次の係数で割ります。", "一次の係数の半分の2乗を両辺に加えます。", "左辺を完全平方として因数分解します。", "平方根を求め、両方の場合を解きます。"],
    ["二次の係数で割り、定数を移項します。", "一次の係数の半分の2乗を計算します。", "その値を両辺に加えて完全平方を作ります。", "両辺の平方根を求めます。", "根号を簡単にして2つの解を書きます。"],
  ],
  conclusions: [
    "正負の両方を考えると、異なる2つの実数解が得られます。",
    "2つの解は根号を使った正確な形で表されます。",
    "2つの解は簡単にした無理数です。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "平方完成の前に二次の係数を1にします。",
    "新しい項を片側だけに加えず、両辺に同じ値を加えます。",
    "一次の係数そのものではなく、その半分を使います。",
    "平方根を求めるときは正負の両方を考えます。",
    "完全平方を作ったあと、根号を簡単にします。",
  ],
  closing: "よくできました！両辺のバランスを保って平方完成できました。解を求めるときは±の両方を忘れずに！",
};

const zhCN: T = {
  title: "用配方法求一元二次方程的根",
  subtitle: "高中 · 一元二次方程 · 配方法",
  greeting: "嗨，Numatik伙伴们！",
  intro: "配方法是求解一元二次方程的另一种方法：把一边整理成完全平方。取一次项系数的一半并平方，再把相同的数加到等式两边。我们按步骤来完成它！",
  summaryTitle: "核心要点",
  summary: "配方法把方程改写成完全平方的形式。先把二次项系数化为1并移走常数，再把一次项系数一半的平方加到等式两边。",
  generalTitle: "完全平方形式",
  recipeTitle: "解题步骤",
  recipeSteps: [
    "先把方程整理成一边为0，再将各项除以二次项系数。",
    "把常数移到右边。",
    "取一次项系数的一半并平方，将结果加到等式两边。",
    "把左边写成完全平方，再对等式两边开平方。",
  ],
  interactiveTitle: "配方法实验室",
  interactiveIntro: "调整一次项系数和右边的值。彩色图块表示为了补成完全平方而添加的部分。",
  linearCoefficient: "一次项系数",
  rightSide: "右边的值",
  equationLabel: "原方程",
  completedLabel: "配方后",
  addedSquare: "两边添加的数",
  realSolutions: "实数解",
  noRealSolutions: "右边为负数，因此没有实数解。",
  oneRealSolution: "右边为0，因此两个根相同。",
  twoRealSolutions: "右边为正数，因此有两个不同的实数解。",
  diagramAria: "面积图展示x平方正方形、两个长方形，以及补成完全平方的小正方形。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "用配方法解下列方程。",
    "先把二次项系数化为1，再求两个根。",
    "求解方程，并在可能时化简根式。",
  ],
  stepTexts: [
    ["把常数移到右边。", "将一次项系数的一半平方，并把结果加到等式两边。", "把左边写成完全平方。", "对等式两边开平方，考虑正负两种情况。", "求出两个根。"],
    ["将方程两边都除以二次项系数。", "把一次项系数一半的平方加到等式两边。", "把左边因式分解为完全平方。", "开平方并分别求解两种情况。"],
    ["除以二次项系数，并把常数移到右边。", "计算一次项系数一半的平方。", "把这个数加到等式两边，组成完全平方。", "对等式两边开平方。", "化简根式并写出两个解。"],
  ],
  conclusions: [
    "考虑正负两种情况后，可以得到两个实数根。",
    "两个根可以用根式精确表示。",
    "两个解都是化简后的无理数。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "配方前先把二次项系数化为1。",
    "不要只在等式一边添加新项；两边都要加上相同的数。",
    "使用一次项系数的一半，而不是整个系数。",
    "两边开平方时，要考虑正负两种情况。",
    "完全平方形成后，再化简根式。",
  ],
  closing: "做得好！你已经通过平衡等式两边完成配方。求根时别忘了±两种情况！",
};

const ru: T = {
  title: "Нахождение корней квадратного уравнения методом выделения полного квадрата",
  subtitle: "Старшая школа · Квадратные уравнения · Выделение полного квадрата",
  greeting: "Привет, друзья Numatik!",
  intro: "Корни квадратного уравнения можно найти ещё одним способом — выделить полный квадрат. Для этого возьмите половину коэффициента при линейном члене, возведите её в квадрат и прибавьте одно и то же число к обеим частям. Разберём шаги!",
  summaryTitle: "Главная идея",
  summary: "Метод выделения полного квадрата приводит уравнение к виду полного квадрата. Сначала сделайте старший коэффициент равным единице и перенесите константу, затем прибавьте к обеим частям квадрат половины коэффициента линейного члена.",
  generalTitle: "Форма полного квадрата",
  recipeTitle: "Порядок решения",
  recipeSteps: [
    "Приведите уравнение к виду с нулём в одной части и разделите все члены на коэффициент квадратичного члена.",
    "Перенесите константу в правую часть.",
    "Возьмите половину коэффициента линейного члена, возведите её в квадрат и прибавьте к обеим частям.",
    "Запишите левую часть как полный квадрат и извлеките корень из обеих частей.",
  ],
  interactiveTitle: "Студия выделения квадрата",
  interactiveIntro: "Меняйте линейный коэффициент и правую часть. Цветные детали показывают, что нужно добавить для получения квадрата.",
  linearCoefficient: "Линейный коэффициент",
  rightSide: "Значение правой части",
  equationLabel: "Исходное уравнение",
  completedLabel: "После выделения квадрата",
  addedSquare: "Добавляется к обеим частям",
  realSolutions: "Действительные корни",
  noRealSolutions: "Правая часть отрицательна, поэтому действительных решений нет.",
  oneRealSolution: "Правая часть равна нулю, поэтому корни совпадают.",
  twoRealSolutions: "Правая часть положительна, поэтому есть два действительных корня.",
  diagramAria: "Модель площади показывает квадрат x в квадрате, два прямоугольника и маленький квадрат, завершающий полный квадрат.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Решите уравнение методом выделения полного квадрата.",
    "Найдите оба корня, предварительно сделав старший коэффициент равным единице.",
    "Решите уравнение и упростите радикал, если возможно.",
  ],
  stepTexts: [
    ["Перенесите константу в правую часть.", "Возведите половину линейного коэффициента в квадрат и прибавьте результат к обеим частям.", "Представьте левую часть как полный квадрат.", "Извлеките корень из обеих частей, учитывая оба знака.", "Найдите оба корня."],
    ["Разделите всё уравнение на коэффициент квадратичного члена.", "Прибавьте к обеим частям квадрат половины линейного коэффициента.", "Разложите левую часть в полный квадрат.", "Извлеките корень и решите оба случая."],
    ["Разделите на старший коэффициент и перенесите константу.", "Вычислите квадрат половины линейного коэффициента.", "Прибавьте это значение к обеим частям и получите полный квадрат.", "Извлеките корень из обеих частей.", "Упростите радикал и запишите оба решения."],
  ],
  conclusions: [
    "Уравнение имеет два действительных корня, найденных с учётом обоих знаков.",
    "Оба корня точно выражаются через радикалы.",
    "Оба решения иррациональны и записаны в упрощённом виде.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Перед выделением квадрата сделайте старший коэффициент равным единице.",
    "Не добавляйте новый член только к одной части: прибавляйте одинаковое значение к обеим.",
    "Используйте половину линейного коэффициента, а не весь коэффициент.",
    "При извлечении корня из обеих частей учитывайте положительный и отрицательный случаи.",
    "Упростите радикал после получения полного квадрата.",
  ],
  closing: "Отлично! Вы дополнили квадрат, сохранив равенство обеих частей. Не забывайте про оба знака ± при поиске корней!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`x^2+6x+5=0`,
  String.raw`2x^2-4x-3=0`,
  String.raw`3x^2+6x-4=0`,
];

const workedMath = [
  [
    String.raw`x^2+6x=-5`,
    String.raw`\left(\frac{6}{2}\right)^2=9`,
    String.raw`x^2+6x+9=-5+9`,
    String.raw`(x+3)^2=4`,
    String.raw`x+3=\pm2`,
    String.raw`x=-1\lor x=-5`,
  ],
  [
    String.raw`x^2-2x=\frac32`,
    String.raw`\left(\frac{-2}{2}\right)^2=1`,
    String.raw`x^2-2x+1=\frac32+1`,
    String.raw`(x-1)^2=\frac52`,
    String.raw`x-1=\pm\sqrt{\frac52}=\pm\frac{\sqrt{10}}2`,
    String.raw`x=1\pm\frac{\sqrt{10}}2`,
  ],
  [
    String.raw`x^2+2x=\frac43`,
    String.raw`\left(\frac22\right)^2=1`,
    String.raw`x^2+2x+1=\frac43+1`,
    String.raw`(x+1)^2=\frac73`,
    String.raw`x+1=\pm\sqrt{\frac73}=\pm\frac{\sqrt{21}}3`,
    String.raw`x=-1\pm\frac{\sqrt{21}}3=\frac{-3\pm\sqrt{21}}3`,
  ],
];

const gcd = (first: number, second: number): number => second === 0 ? Math.abs(first) : gcd(second, first % second);

const rational = (numerator: number, denominator: number) => {
  const divisor = gcd(numerator, denominator);
  const top = numerator / divisor;
  const bottom = denominator / divisor;
  return bottom === 1 ? `${top}` : String.raw`\frac{${top}}{${bottom}}`;
};

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const SquareCompletionDiagram = ({ halfLinear, t, playing }: { halfLinear: number; t: T; playing: boolean }) => {
  const piece = halfLinear * 6;
  return (
    <svg viewBox="0 0 460 190" role="img" aria-label={t.diagramAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "square-completion-playing" : ""}`}>
      <defs>
        <linearGradient id="square-piece-main" x1="0" x2="1"><stop stopColor="#0891b2" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
        <linearGradient id="square-piece-side" x1="0" x2="1"><stop stopColor="#be185d" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
        <linearGradient id="square-piece-corner" x1="0" x2="1"><stop stopColor="#b45309" /><stop offset="1" stopColor="#fbbf24" /></linearGradient>
      </defs>
      <rect x="14" y="12" width="432" height="166" rx="18" fill="#0b1628" stroke="#334155" />
      <g className="square-piece-main">
        <rect x="112" y="74" width="76" height="76" rx="7" fill="url(#square-piece-main)" />
        <text x="150" y="117" fill="#ecfeff" fontSize="19" fontWeight="800" textAnchor="middle">x²</text>
      </g>
      {piece > 0 && (
        <>
          <g className="square-piece-side">
            <rect x="112" y={74 - piece} width="76" height={piece} rx="4" fill="url(#square-piece-side)" />
            <rect x="188" y="74" width={piece} height="76" rx="4" fill="url(#square-piece-side)" />
          </g>
          <g className="square-piece-corner">
            <rect x="188" y={74 - piece} width={piece} height={piece} rx="4" fill="url(#square-piece-corner)" />
          </g>
        </>
      )}
      <text x="150" y="166" fill="#a5f3fc" fontSize="12" textAnchor="middle">x</text>
      <text x="99" y="115" fill="#a5f3fc" fontSize="12" textAnchor="middle">x</text>
      <text x="150" y={Math.max(18, 68 - piece / 2)} fill="#fbcfe8" fontSize="11" fontWeight="700" textAnchor="middle">p/2</text>
      <text x={194 + piece} y="115" fill="#fbcfe8" fontSize="11" fontWeight="700">p/2</text>
      <text x="315" y="84" fill="#e2e8f0" fontSize="13" fontWeight="700">{t.addedSquare}</text>
      <text x="315" y="112" fill="#fde68a" fontSize="16" fontWeight="800">p²/4</text>
      <path d="M288 98h-28" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="251" cy="98" r="4" fill="#fbbf24" />
    </svg>
  );
};

const SmaPelengkapKuadratPersamaanKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [linear, setLinear] = useState(4);
  const [rightSide, setRightSide] = useState(5);
  const [playing, setPlaying] = useState(false);
  const halfLinear = linear / 2;
  const addedSquare = halfLinear * halfLinear;
  const completedRight = rightSide + addedSquare;
  const initialEquation = linear === 0 ? String.raw`x^2=${rightSide}` : String.raw`x^2+${linear}x=${rightSide}`;
  const completedEquation = String.raw`\left(x+${rational(linear, 2)}\right)^2=${rational(4 * rightSide + linear * linear, 4)}`;
  const roots = completedRight < 0
    ? null
    : completedRight === 0
      ? String.raw`x=-${rational(linear, 2)}`
      : String.raw`x=-${rational(linear, 2)}\pm\sqrt{${rational(4 * rightSide + linear * linear, 4)}}`;
  const completionStatus = completedRight < 0
    ? t.noRealSolutions
    : completedRight === 0
      ? t.oneRealSolution
      : t.twoRealSolutions;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes completion-lift{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes completion-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.12))}50%{filter:drop-shadow(0 0 12px rgba(244,114,182,.5))}}
        .square-completion-playing .square-piece-side{animation:completion-lift 1.3s ease-in-out infinite}
        .square-completion-playing .square-piece-corner{animation:completion-lift 1.3s ease-in-out .2s infinite,completion-glow 2s ease-in-out infinite}
        .square-completion-playing .square-piece-main{animation:completion-glow 2s ease-in-out infinite}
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
            <p className="mt-5 text-xs font-black uppercase tracking-[.18em] text-amber-200">{t.generalTitle}</p>
            <EquationCard math={String.raw`x^2+px+\left(\frac p2\right)^2=\left(x+\frac p2\right)^2`} />
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.recipeTitle}</h2>
            <ol className="mt-4 space-y-3">
              {t.recipeSteps.map((step, index) => (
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
                <label className="block text-sm font-semibold text-slate-100">
                  {t.linearCoefficient}: <strong className="text-fuchsia-200">{linear}</strong>
                  <input type="range" min="0" max="8" step="1" value={linear} onChange={(event) => setLinear(Number(event.target.value))} aria-label={t.linearCoefficient} className="mt-2 w-full accent-fuchsia-300" />
                </label>
                <label className="block text-sm font-semibold text-slate-100">
                  {t.rightSide}: <strong className="text-amber-200">{rightSide}</strong>
                  <input type="range" min="-4" max="6" step="1" value={rightSide} onChange={(event) => setRightSide(Number(event.target.value))} aria-label={t.rightSide} className="mt-2 w-full accent-amber-300" />
                </label>
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <SquareCompletionDiagram halfLinear={halfLinear} t={t} playing={playing} />
              <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.equationLabel}</p>
              <EquationCard math={initialEquation} tone="amber" />
              <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.completedLabel}</p>
              <EquationCard math={completedEquation} />
              <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.realSolutions}</p>
              <p className={`rounded-xl px-3 py-2 text-center text-sm font-bold ${completedRight < 0 ? "bg-rose-400/10 text-rose-100" : completedRight === 0 ? "bg-amber-400/10 text-amber-100" : "bg-emerald-400/10 text-emerald-100"}`}>{completionStatus}</p>
              {roots && <div className="mt-2"><EquationCard math={roots} tone="green" /></div>}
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
                  <EquationCard math={problemMath[index]} tone="amber" />
                  <p className="text-xs font-black uppercase tracking-wider text-cyan-200">{t.solution}</p>
                  {t.stepTexts[index].map((step, stepIndex) => (
                    <div key={step} className="rounded-xl border border-white/10 bg-white/[.035] p-3">
                      <p className="text-sm leading-6 text-slate-300">{step}</p>
                      <div className="mt-2"><EquationCard math={workedMath[index][stepIndex]} /></div>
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

export default SmaPelengkapKuadratPersamaanKuadratPage;
