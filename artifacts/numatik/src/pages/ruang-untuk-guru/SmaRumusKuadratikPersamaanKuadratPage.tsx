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
  title: "Menentukan Akar-Akar Persamaan Kuadrat dengan Rumus Kuadratik",
  subtitle: "SMA · Persamaan Kuadrat · Rumus Kuadratik",
  greeting: "Hai, Sobat Numatik!",
  intro: "Kalau faktornya sulit ditemukan, rumus kuadratik bisa menjadi jalan yang andal. Cukup kenali koefisiennya, hitung diskriminan, lalu masukkan nilainya ke rumus. Kita pelajari alurnya pelan-pelan!",
  summaryTitle: "Ringkasan Intisari",
  summary: "Untuk persamaan kuadrat berbentuk umum dengan koefisien kuadrat bukan nol, akar dapat dihitung langsung menggunakan rumus kuadratik. Nilai diskriminan memberi tahu banyaknya akar real.",
  generalTitle: "Rumus kuadratik",
  discriminantTitle: "Diskriminan",
  discriminantDescription: "Diskriminan menentukan jenis akar real yang dihasilkan.",
  discriminantCases: [
    "Ada dua akar real berbeda.",
    "Ada satu akar real kembar.",
    "Tidak ada akar real.",
  ],
  methodTitle: "Urutan pengerjaan",
  methodSteps: [
    "Susun persamaan dalam bentuk umum dan catat koefisiennya dengan tanda yang tepat.",
    "Hitung diskriminan.",
    "Substitusikan koefisien ke rumus, kemudian sederhanakan hasilnya.",
  ],
  interactiveTitle: "Laboratorium Rumus Kuadratik",
  interactiveIntro: "Ubah koefisien dan lihat perubahan diskriminan, bentuk grafik, serta akar yang dihasilkan rumus.",
  coefficientA: "Koefisien suku kuadrat",
  coefficientB: "Koefisien suku linear",
  coefficientC: "Konstanta",
  equationLabel: "Persamaan saat ini",
  deltaLabel: "Diskriminan",
  rootLabel: "Akar dari rumus",
  quadraticStatus: "Persamaan kuadrat: koefisien suku kuadrat bukan nol.",
  notQuadraticStatus: "Koefisien suku kuadrat nol, jadi bentuk ini bukan persamaan kuadrat.",
  twoRootsStatus: "Diskriminan positif: ada dua akar real berbeda.",
  oneRootStatus: "Diskriminan nol: kedua akar real berimpit.",
  noRealRootsStatus: "Diskriminan negatif: tidak ada akar real.",
  diagramAria: "Grafik persamaan kuadrat yang berubah saat koefisien digeser dan menandai akar real pada sumbu x.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Tentukan akar-akar persamaan berikut dengan rumus kuadratik.",
    "Gunakan rumus kuadratik untuk memperoleh kedua akar persamaan.",
    "Tentukan akar-akar persamaan. Sederhanakan bentuk akar jika memungkinkan.",
  ],
  stepTexts: [
    ["Catat koefisien dari bentuk umum.", "Hitung nilai diskriminan.", "Masukkan nilai koefisien ke rumus kuadratik.", "Sederhanakan dan tuliskan kedua akar."],
    ["Identifikasi koefisien dengan memperhatikan tandanya.", "Hitung diskriminan.", "Substitusikan ke rumus kuadratik.", "Hitung kedua kemungkinan nilai akar."],
    ["Tentukan setiap koefisien, termasuk tandanya.", "Hitung diskriminan.", "Gunakan rumus kuadratik untuk menuliskan akar.", "Sederhanakan akar kuadrat dari diskriminan.", "Tuliskan kedua akar dalam bentuk paling sederhana."],
  ],
  conclusions: [
    "Persamaan memiliki dua akar real berbeda.",
    "Diperoleh dua akar real dengan nilai yang berbeda.",
    "Kedua akar berupa bilangan irasional dan telah disederhanakan.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Pastikan persamaan sudah sama dengan nol sebelum mengambil koefisien.",
    "Tanda negatif pada koefisien harus ikut disubstitusikan.",
    "Hitung diskriminan lebih dahulu agar tahu jenis akar dan tanda di bawah akar.",
    "Perhatikan penyebut rumus: seluruh bagian pembilang dibagi dengan dua kali koefisien kuadrat.",
    "Cek hasil dengan mensubstitusikan akar ke persamaan awal.",
  ],
  closing: "Mantap! Kamu sudah siap memakai rumus kuadratik dengan teliti. Kenali tanda koefisien, hitung diskriminan, lalu sederhanakan akar dengan sabar.",
};

type T = typeof id;

const en: T = {
  title: "Finding the Roots of a Quadratic Equation with the Quadratic Formula",
  subtitle: "High School · Quadratic Equations · Quadratic Formula",
  greeting: "Hi, Numatik friends!",
  intro: "When factoring is tricky, the quadratic formula is a reliable route. Identify the coefficients, calculate the discriminant, and substitute them into the formula. Let's work through it one step at a time!",
  summaryTitle: "Key Idea",
  summary: "For a quadratic equation in general form with a non-zero leading coefficient, the roots can be calculated directly using the quadratic formula. The discriminant tells us how many real roots there are.",
  generalTitle: "Quadratic formula",
  discriminantTitle: "Discriminant",
  discriminantDescription: "The discriminant determines the type of real roots.",
  discriminantCases: [
    "There are two distinct real roots.",
    "There is one repeated real root.",
    "There are no real roots.",
  ],
  methodTitle: "Steps to follow",
  methodSteps: [
    "Write the equation in general form and note each coefficient with its sign.",
    "Calculate the discriminant.",
    "Substitute the coefficients into the formula, then simplify.",
  ],
  interactiveTitle: "Quadratic Formula Lab",
  interactiveIntro: "Change the coefficients and watch the discriminant, graph, and formula's roots update.",
  coefficientA: "Quadratic-term coefficient",
  coefficientB: "Linear-term coefficient",
  coefficientC: "Constant",
  equationLabel: "Current equation",
  deltaLabel: "Discriminant",
  rootLabel: "Roots from the formula",
  quadraticStatus: "Quadratic equation: the leading coefficient is non-zero.",
  notQuadraticStatus: "The leading coefficient is zero, so this is not a quadratic equation.",
  twoRootsStatus: "Positive discriminant: two distinct real roots.",
  oneRootStatus: "Zero discriminant: the two real roots coincide.",
  noRealRootsStatus: "Negative discriminant: there are no real roots.",
  diagramAria: "A quadratic graph that changes with the coefficients and marks real roots on the x-axis.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Find the roots of the equation using the quadratic formula.",
    "Use the quadratic formula to obtain both roots.",
    "Find the roots. Simplify the radical if possible.",
  ],
  stepTexts: [
    ["Identify the coefficients in general form.", "Calculate the discriminant.", "Substitute the coefficients into the quadratic formula.", "Simplify and state both roots."],
    ["Identify each coefficient, keeping its sign.", "Calculate the discriminant.", "Substitute into the quadratic formula.", "Evaluate both possible root values."],
    ["Identify every coefficient, including its sign.", "Calculate the discriminant.", "Use the quadratic formula to write the roots.", "Simplify the square root of the discriminant.", "Write both roots in simplest form."],
  ],
  conclusions: [
    "The equation has two distinct real roots.",
    "The two real roots have different values.",
    "Both roots are irrational numbers in simplified form.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Set the equation equal to zero before identifying its coefficients.",
    "Keep every negative sign when substituting coefficients.",
    "Calculate the discriminant first to determine the root type and the sign under the radical.",
    "Use the denominator carefully: divide the entire numerator by twice the leading coefficient.",
    "Check the results by substituting the roots into the original equation.",
  ],
  closing: "Great work! You are ready to use the quadratic formula carefully. Check coefficient signs, calculate the discriminant, and simplify patiently.",
};

const msMY: T = {
  title: "Menentukan Punca Persamaan Kuadratik dengan Rumus Kuadratik",
  subtitle: "Sekolah Menengah · Persamaan Kuadratik · Rumus Kuadratik",
  greeting: "Hai, Sobat Numatik!",
  intro: "Jika pemfaktoran terasa sukar, rumus kuadratik ialah cara yang boleh diharap. Kenal pasti pekali, hitung diskriminan, kemudian gantikan nilainya ke dalam rumus. Mari ikuti langkahnya satu demi satu!",
  summaryTitle: "Inti Pati",
  summary: "Bagi persamaan kuadratik dalam bentuk umum dengan pekali utama bukan sifar, punca boleh dihitung terus menggunakan rumus kuadratik. Diskriminan menunjukkan bilangan punca nyata.",
  generalTitle: "Rumus kuadratik",
  discriminantTitle: "Diskriminan",
  discriminantDescription: "Diskriminan menentukan jenis punca nyata.",
  discriminantCases: [
    "Terdapat dua punca nyata yang berbeza.",
    "Terdapat satu punca nyata berganda.",
    "Tiada punca nyata.",
  ],
  methodTitle: "Urutan penyelesaian",
  methodSteps: [
    "Susun persamaan dalam bentuk umum dan catat pekali bersama tandanya.",
    "Hitung diskriminan.",
    "Gantikan pekali ke dalam rumus, kemudian mudahkan hasilnya.",
  ],
  interactiveTitle: "Makmal Rumus Kuadratik",
  interactiveIntro: "Ubah pekali dan lihat perubahan diskriminan, graf serta punca yang diberikan oleh rumus.",
  coefficientA: "Pekali sebutan kuadratik",
  coefficientB: "Pekali sebutan linear",
  coefficientC: "Pemalar",
  equationLabel: "Persamaan semasa",
  deltaLabel: "Diskriminan",
  rootLabel: "Punca daripada rumus",
  quadraticStatus: "Persamaan kuadratik: pekali utama bukan sifar.",
  notQuadraticStatus: "Pekali utama sifar, maka ini bukan persamaan kuadratik.",
  twoRootsStatus: "Diskriminan positif: dua punca nyata berbeza.",
  oneRootStatus: "Diskriminan sifar: kedua-dua punca nyata berulang.",
  noRealRootsStatus: "Diskriminan negatif: tiada punca nyata.",
  diagramAria: "Graf kuadratik berubah mengikut pekali dan menandakan punca nyata pada paksi x.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Tentukan punca persamaan dengan menggunakan rumus kuadratik.",
    "Gunakan rumus kuadratik untuk memperoleh kedua-dua punca.",
    "Tentukan punca persamaan. Mudahkan bentuk punca kuasa dua jika boleh.",
  ],
  stepTexts: [
    ["Kenal pasti pekali dalam bentuk umum.", "Hitung diskriminan.", "Gantikan pekali ke dalam rumus kuadratik.", "Mudahkan dan tulis kedua-dua punca."],
    ["Kenal pasti setiap pekali dengan mengambil kira tandanya.", "Hitung diskriminan.", "Gantikan ke dalam rumus kuadratik.", "Hitung kedua-dua kemungkinan nilai punca."],
    ["Tentukan setiap pekali, termasuk tandanya.", "Hitung diskriminan.", "Gunakan rumus kuadratik untuk menulis punca.", "Mudahkan punca kuasa dua bagi diskriminan.", "Tulis kedua-dua punca dalam bentuk paling ringkas."],
  ],
  conclusions: [
    "Persamaan mempunyai dua punca nyata yang berbeza.",
    "Kedua-dua punca nyata mempunyai nilai yang berlainan.",
    "Kedua-dua punca ialah nombor tak nisbah dalam bentuk ringkas.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Pastikan persamaan disamakan dengan sifar sebelum mengenal pasti pekali.",
    "Kekalkan tanda negatif setiap pekali semasa menggantikan nilainya.",
    "Hitung diskriminan dahulu untuk mengetahui jenis punca dan tanda di bawah punca kuasa dua.",
    "Perhatikan penyebut rumus: seluruh pembilang dibahagi dengan dua kali pekali utama.",
    "Semak jawapan dengan menggantikan punca ke dalam persamaan asal.",
  ],
  closing: "Bagus! Kamu sudah bersedia menggunakan rumus kuadratik dengan teliti. Semak tanda pekali, hitung diskriminan dan mudahkan punca dengan sabar.",
};

const ja: T = {
  title: "解の公式で二次方程式の解を求める",
  subtitle: "高校 · 二次方程式 · 解の公式",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "因数分解が難しいときは、解の公式が頼りになります。係数を確認し、判別式を計算してから公式に代入しましょう。順番に練習してみましょう！",
  summaryTitle: "要点",
  summary: "一般形で表した二次方程式は、二次の係数が0でなければ解の公式で根を求められます。判別式から実数解の個数も分かります。",
  generalTitle: "解の公式",
  discriminantTitle: "判別式",
  discriminantDescription: "判別式で実数解の種類を判断できます。",
  discriminantCases: [
    "異なる2つの実数解があります。",
    "重解となる実数解があります。",
    "実数解はありません。",
  ],
  methodTitle: "解く手順",
  methodSteps: [
    "方程式を一般形に整理し、符号も含めて係数を確認します。",
    "判別式を計算します。",
    "係数を公式に代入して、式を簡単にします。",
  ],
  interactiveTitle: "解の公式ラボ",
  interactiveIntro: "係数を変えて、判別式やグラフ、公式で求める解の変化を観察しましょう。",
  coefficientA: "二次の係数",
  coefficientB: "一次の係数",
  coefficientC: "定数",
  equationLabel: "現在の方程式",
  deltaLabel: "判別式",
  rootLabel: "公式から得られる解",
  quadraticStatus: "二次の係数が0ではないため、二次方程式です。",
  notQuadraticStatus: "二次の係数が0なので、二次方程式ではありません。",
  twoRootsStatus: "判別式が正：異なる2つの実数解があります。",
  oneRootStatus: "判別式が0：2つの実数解は重なります。",
  noRealRootsStatus: "判別式が負：実数解はありません。",
  diagramAria: "係数を変えるとグラフが変化し、実数解がx軸上に示されます。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "解の公式を使って方程式の解を求めましょう。",
    "解の公式から2つの解を求めましょう。",
    "方程式の解を求め、可能なら根号を簡単にしましょう。",
  ],
  stepTexts: [
    ["一般形の係数を確認します。", "判別式を計算します。", "係数を解の公式に代入します。", "式を簡単にして2つの解を書きます。"],
    ["符号に注意して係数を特定します。", "判別式を計算します。", "解の公式に代入します。", "2通りの解を計算します。"],
    ["符号も含めて各係数を確認します。", "判別式を計算します。", "解の公式で解を書きます。", "判別式の平方根を簡単にします。", "最も簡単な形で2つの解を書きます。"],
  ],
  conclusions: [
    "異なる2つの実数解が得られます。",
    "値の異なる2つの実数解が得られます。",
    "2つの解は簡単にした無理数です。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "係数を読む前に、方程式を0と等しい形にします。",
    "係数を代入するときは負号も忘れません。",
    "根号内の符号と解の種類を知るため、先に判別式を計算します。",
    "分母に注意します。分子全体を二次の係数の2倍で割ります。",
    "求めた解を元の方程式に代入して確認しましょう。",
  ],
  closing: "よくできました！係数の符号、判別式、根号の整理に気をつけて、解の公式を使いこなしましょう。",
};

const zhCN: T = {
  title: "用求根公式求一元二次方程的根",
  subtitle: "高中 · 一元二次方程 · 求根公式",
  greeting: "嗨，Numatik伙伴们！",
  intro: "如果因式分解不容易，求根公式是可靠的方法。先找出系数，计算判别式，再代入公式。我们一步一步来！",
  summaryTitle: "核心要点",
  summary: "二次项系数不为0的一元二次方程，可以用求根公式直接计算方程的根。判别式还能判断实数根的个数。",
  generalTitle: "求根公式",
  discriminantTitle: "判别式",
  discriminantDescription: "判别式可以判断实数根的类型。",
  discriminantCases: [
    "有两个不相等的实数根。",
    "有两个相等的实数根。",
    "没有实数根。",
  ],
  methodTitle: "解题步骤",
  methodSteps: [
    "先整理成一般形式，并准确记录系数及其符号。",
    "计算判别式。",
    "将系数代入公式，再化简结果。",
  ],
  interactiveTitle: "求根公式实验室",
  interactiveIntro: "调整系数，观察判别式、图像和公式求出的根如何变化。",
  coefficientA: "二次项系数",
  coefficientB: "一次项系数",
  coefficientC: "常数项",
  equationLabel: "当前方程",
  deltaLabel: "判别式",
  rootLabel: "公式求得的根",
  quadraticStatus: "这是二次方程：二次项系数不为0。",
  notQuadraticStatus: "二次项系数为0，因此这不是二次方程。",
  twoRootsStatus: "判别式为正：有两个不同的实数根。",
  oneRootStatus: "判别式为0：两个实数根相同。",
  noRealRootsStatus: "判别式为负：没有实数根。",
  diagramAria: "图像随系数变化，并在x轴上标出实数根。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "用求根公式求下列方程的根。",
    "用求根公式求出方程的两个根。",
    "求方程的根，并在可能时化简根式。",
  ],
  stepTexts: [
    ["从一般形式中确定系数。", "计算判别式。", "将系数代入求根公式。", "化简并写出两个根。"],
    ["确定各系数，注意符号。", "计算判别式。", "代入求根公式。", "分别计算两种根的取值。"],
    ["确定每个系数及其符号。", "计算判别式。", "用求根公式写出两个根。", "化简判别式的平方根。", "写出最简形式的两个根。"],
  ],
  conclusions: [
    "方程有两个不同的实数根。",
    "两个实数根的值不同。",
    "两个根都是化简后的无理数。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "确定系数前，先把方程整理成一边为0。",
    "代入系数时不要漏掉负号。",
    "先计算判别式，判断根的类型和根号内的符号。",
    "注意分母：整个分子都要除以二次项系数的两倍。",
    "把求出的根代回原方程进行检查。",
  ],
  closing: "做得好！仔细检查系数符号、判别式并化简根式，就能熟练使用求根公式。",
};

const ru: T = {
  title: "Нахождение корней квадратного уравнения по формуле",
  subtitle: "Старшая школа · Квадратные уравнения · Квадратная формула",
  greeting: "Привет, друзья Numatik!",
  intro: "Если разложить уравнение на множители непросто, поможет квадратная формула. Определите коэффициенты, вычислите дискриминант и подставьте значения в формулу. Разберём всё по шагам!",
  summaryTitle: "Главная идея",
  summary: "Корни квадратного уравнения общего вида с ненулевым старшим коэффициентом можно найти по формуле. Дискриминант показывает количество действительных корней.",
  generalTitle: "Квадратная формула",
  discriminantTitle: "Дискриминант",
  discriminantDescription: "Дискриминант определяет тип действительных корней.",
  discriminantCases: [
    "Есть два различных действительных корня.",
    "Есть один двойной действительный корень.",
    "Действительных корней нет.",
  ],
  methodTitle: "Порядок решения",
  methodSteps: [
    "Приведите уравнение к общему виду и запишите коэффициенты с их знаками.",
    "Вычислите дискриминант.",
    "Подставьте коэффициенты в формулу и упростите результат.",
  ],
  interactiveTitle: "Лаборатория квадратной формулы",
  interactiveIntro: "Меняйте коэффициенты и наблюдайте, как изменяются дискриминант, график и найденные формулой корни.",
  coefficientA: "Коэффициент квадратичного члена",
  coefficientB: "Коэффициент линейного члена",
  coefficientC: "Константа",
  equationLabel: "Текущее уравнение",
  deltaLabel: "Дискриминант",
  rootLabel: "Корни по формуле",
  quadraticStatus: "Это квадратное уравнение: старший коэффициент ненулевой.",
  notQuadraticStatus: "Старший коэффициент равен нулю, поэтому уравнение не квадратное.",
  twoRootsStatus: "Дискриминант положителен: два различных действительных корня.",
  oneRootStatus: "Дискриминант равен нулю: действительные корни совпадают.",
  noRealRootsStatus: "Дискриминант отрицателен: действительных корней нет.",
  diagramAria: "График меняется при изменении коэффициентов и отмечает действительные корни на оси x.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Найдите корни уравнения по квадратной формуле.",
    "Используйте квадратную формулу, чтобы найти оба корня.",
    "Найдите корни и, если возможно, упростите радикал.",
  ],
  stepTexts: [
    ["Определите коэффициенты общего вида.", "Вычислите дискриминант.", "Подставьте коэффициенты в квадратную формулу.", "Упростите выражение и запишите оба корня."],
    ["Определите коэффициенты, учитывая их знаки.", "Вычислите дискриминант.", "Подставьте значения в квадратную формулу.", "Вычислите оба возможных значения корня."],
    ["Определите все коэффициенты, включая знаки.", "Вычислите дискриминант.", "Запишите корни по квадратной формуле.", "Упростите квадратный корень из дискриминанта.", "Запишите корни в наиболее простом виде."],
  ],
  conclusions: [
    "Уравнение имеет два различных действительных корня.",
    "Получены два действительных корня с разными значениями.",
    "Оба корня иррациональны и записаны в упрощённом виде.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Перед определением коэффициентов перенесите все члены в одну часть.",
    "При подстановке не теряйте знак минус у коэффициента.",
    "Сначала вычислите дискриминант, чтобы определить вид корней и знак под корнем.",
    "Следите за знаменателем: на два старших коэффициента делится весь числитель.",
    "Проверьте корни подстановкой в исходное уравнение.",
  ],
  closing: "Отлично! Теперь применяйте квадратную формулу внимательно: проверяйте знаки, вычисляйте дискриминант и упрощайте корни.",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`x^2-5x+6=0`,
  String.raw`2x^2+3x-2=0`,
  String.raw`3x^2-4x-2=0`,
];

const workedMath = [
  [
    String.raw`a=1,\quad b=-5,\quad c=6`,
    String.raw`\Delta=b^2-4ac=(-5)^2-4(1)(6)=1`,
    String.raw`x=\frac{-(-5)\pm\sqrt{1}}{2(1)}`,
    String.raw`x=\frac{5\pm1}{2}\Rightarrow x_1=3,\quad x_2=2`,
  ],
  [
    String.raw`a=2,\quad b=3,\quad c=-2`,
    String.raw`\Delta=3^2-4(2)(-2)=25`,
    String.raw`x=\frac{-3\pm\sqrt{25}}{4}`,
    String.raw`x_1=\frac{2}{4}=\frac12,\quad x_2=\frac{-8}{4}=-2`,
  ],
  [
    String.raw`a=3,\quad b=-4,\quad c=-2`,
    String.raw`\Delta=(-4)^2-4(3)(-2)=40`,
    String.raw`x=\frac{4\pm\sqrt{40}}{6}`,
    String.raw`x=\frac{4\pm2\sqrt{10}}{6}`,
    String.raw`x_1=\frac{2+\sqrt{10}}{3},\quad x_2=\frac{2-\sqrt{10}}{3}`,
  ],
];

const signedTerm = (coefficient: number, variable: string) => {
  if (coefficient === 0) return "";
  const sign = coefficient < 0 ? "-" : "+";
  const magnitude = Math.abs(coefficient);
  const value = variable && magnitude === 1 ? variable : `${magnitude}${variable}`;
  return `${sign}${value}`;
};

const formatEquation = (a: number, b: number, c: number) => {
  const terms = [
    { coefficient: a, variable: "x^2" },
    { coefficient: b, variable: "x" },
    { coefficient: c, variable: "" },
  ].filter((term) => term.coefficient !== 0);

  if (terms.length === 0) return "0=0";
  return `${terms.map(({ coefficient, variable }, index) => {
    const sign = coefficient < 0 ? "-" : index === 0 ? "" : "+";
    const magnitude = Math.abs(coefficient);
    const value = variable && magnitude === 1 ? variable : `${magnitude}${variable}`;
    return `${sign}${value}`;
  }).join("")}=0`;
};

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const QuadraticGraph = ({ a, b, c, t, playing }: { a: number; b: number; c: number; t: T; playing: boolean }) => {
  const discriminant = b * b - 4 * a * c;
  const realRoots = a === 0 || discriminant < 0
    ? []
    : discriminant === 0
      ? [-b / (2 * a)]
      : [(-b - Math.sqrt(discriminant)) / (2 * a), (-b + Math.sqrt(discriminant)) / (2 * a)];
  const samples = Array.from({ length: 41 }, (_, index) => -5 + index * 0.25);
  const yValues = samples.map((x) => a * x * x + b * x + c);
  const scale = Math.max(1, ...yValues.map(Math.abs));
  const graphPath = samples.map((x, index) => {
    const px = 38 + ((x + 5) / 10) * 444;
    const py = 100 - (yValues[index] / scale) * 70;
    return `${index === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)}`;
  }).join(" ");
  const rootX = (root: number) => 38 + ((root + 5) / 10) * 444;
  return (
    <svg viewBox="0 0 520 180" role="img" aria-label={t.diagramAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "quadratic-graph-playing" : ""}`}>
      <defs><linearGradient id="quadratic-graph-line" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset="1" stopColor="#c084fc" /></linearGradient></defs>
      <line x1="30" y1="100" x2="490" y2="100" stroke="#64748b" strokeWidth="2" />
      <path d="M490 100l-10-6v12z" fill="#94a3b8" />
      <line x1="260" y1="22" x2="260" y2="162" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      <path d={graphPath} fill="none" stroke="url(#quadratic-graph-line)" strokeWidth="4" strokeLinecap="round" />
      {realRoots.filter((root) => root >= -5 && root <= 5).map((root, index) => (
        <g key={`${root}-${index}`} className={`graph-root graph-root-${index}`}>
          <circle cx={rootX(root)} cy="100" r="8" fill={index === 0 ? "#22d3ee" : "#f472b6"} stroke="#fff" strokeWidth="2" />
          <text x={rootX(root)} y={index === 0 ? "83" : "130"} textAnchor="middle" fill={index === 0 ? "#a5f3fc" : "#fbcfe8"} fontSize="12" fontWeight="700">{root.toFixed(1)}</text>
        </g>
      ))}
      <text x="480" y="122" fill="#cbd5e1" fontSize="12">x</text>
    </svg>
  );
};

const SmaRumusKuadratikPersamaanKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [coefficients, setCoefficients] = useState({ a: 1, b: -3, c: 2 });
  const [playing, setPlaying] = useState(false);
  const { a, b, c } = coefficients;
  const discriminant = b * b - 4 * a * c;
  const validQuadratic = a !== 0;
  const status = !validQuadratic
    ? t.notQuadraticStatus
    : discriminant > 0
      ? t.twoRootsStatus
      : discriminant === 0
        ? t.oneRootStatus
        : t.noRealRootsStatus;
  const rootsFormula = !validQuadratic
    ? String.raw`a=0`
    : discriminant < 0
      ? String.raw`\Delta=${discriminant}<0`
      : discriminant === 0
        ? String.raw`x=\frac{-(${b})}{2(${a})}`
        : String.raw`x=\frac{-(${b})\pm\sqrt{${discriminant}}}{2(${a})}`;
  const equationMath = formatEquation(a, b, c);
  const updateCoefficient = (key: "a" | "b" | "c", value: number) => {
    setCoefficients((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes formula-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes formula-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.15))}50%{filter:drop-shadow(0 0 12px rgba(244,114,182,.65))}}
        .quadratic-graph-playing .graph-root{animation:formula-bounce 1.15s ease-in-out infinite}
        .quadratic-graph-playing .graph-root-1{animation-delay:.2s}
        .quadratic-graph-playing .graph-root-0{animation-name:formula-bounce,formula-glow;animation-duration:1.15s,2s;animation-iteration-count:infinite}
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
            <EquationCard math={String.raw`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a},\qquad a\ne0`} />
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.discriminantTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{t.discriminantDescription}</p>
            <div className="my-3"><EquationCard math={String.raw`\Delta=b^2-4ac`} tone="amber" /></div>
            <div className="space-y-2">
              {t.discriminantCases.map((item, index) => (
                <div key={item} className={`grid grid-cols-[auto_1fr] items-center gap-3 rounded-xl border px-3 py-2 text-sm font-semibold ${["border-emerald-300/20 bg-emerald-300/[.07] text-emerald-100", "border-amber-300/20 bg-amber-300/[.07] text-amber-100", "border-rose-300/20 bg-rose-300/[.07] text-rose-100"][index]}`}>
                  <BlockMath math={[String.raw`\Delta>0`, String.raw`\Delta=0`, String.raw`\Delta<0`][index]} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="rounded-[2rem] border border-orange-300/20 bg-orange-300/[.045] p-5 sm:p-7">
          <h2 className="font-display text-xl font-black text-orange-100">{t.methodTitle}</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {t.methodSteps.map((step, index) => (
              <li key={step} className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-orange-300/15 font-black text-orange-100">{index + 1}</span>{step}
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.interactiveTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.interactiveIntro}</p>
              <div className="mt-5 space-y-4">
                {([
                  ["a", t.coefficientA, a],
                  ["b", t.coefficientB, b],
                  ["c", t.coefficientC, c],
                ] as const).map(([key, label, value]) => (
                  <label key={key} className="block text-sm font-semibold text-slate-100">
                    {label}: <strong className="text-fuchsia-200">{value}</strong>
                    <input type="range" min="-5" max="5" step="1" value={value} onChange={(event) => updateCoefficient(key, Number(event.target.value))} aria-label={label} className="mt-2 w-full accent-fuchsia-300" />
                  </label>
                ))}
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <QuadraticGraph a={a} b={b} c={c} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.equationLabel}</p>
              <EquationCard math={equationMath} tone="amber" />
              <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${validQuadratic ? "bg-emerald-400/10 text-emerald-100" : "bg-rose-400/10 text-rose-100"}`}>
                {validQuadratic ? t.quadraticStatus : t.notQuadraticStatus}
              </p>
              {validQuadratic && (
                <>
                  <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.deltaLabel}</p>
                  <EquationCard math={String.raw`\Delta=${discriminant}`} />
                  <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${discriminant > 0 ? "bg-emerald-400/10 text-emerald-100" : discriminant === 0 ? "bg-amber-400/10 text-amber-100" : "bg-rose-400/10 text-rose-100"}`}>
                    {status}
                  </p>
                  <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.rootLabel}</p>
                  <EquationCard math={rootsFormula} tone="green" />
                </>
              )}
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

export default SmaRumusKuadratikPersamaanKuadratPage;
