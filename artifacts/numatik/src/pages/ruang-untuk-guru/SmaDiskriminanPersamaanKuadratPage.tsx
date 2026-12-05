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
  title: "Diskriminan pada Persamaan Kuadrat",
  subtitle: "SMA · Persamaan Kuadrat · Diskriminan",
  greeting: "Hai, Sobat Numatik!",
  intro: "Ingin tahu berapa banyak titik potong sebuah parabola dengan sumbu mendatar tanpa mencari akar satu per satu? Diskriminan memberi petunjuk cepat: apakah persamaan kuadrat punya dua akar real, satu akar kembar, atau tidak memiliki akar real.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Diskriminan adalah nilai yang menentukan jenis akar real persamaan kuadrat. Hitung dari koefisien bentuk umum, lalu periksa apakah nilainya positif, nol, atau negatif.",
  formulaTitle: "Rumus diskriminan",
  standardForm: "Bentuk umum persamaan kuadrat",
  casesTitle: "Makna nilai diskriminan",
  cases: [
    "Ada dua akar real berbeda; grafik memotong sumbu mendatar di dua titik.",
    "Ada satu akar real kembar; grafik menyinggung sumbu mendatar.",
    "Tidak ada akar real; grafik tidak memotong sumbu mendatar.",
  ],
  methodTitle: "Cara menentukan jenis akar",
  methodSteps: [
    "Susun persamaan dalam bentuk standar dan pastikan koefisien suku kuadrat tidak nol.",
    "Catat semua koefisien dengan memperhatikan tanda positif atau negatifnya.",
    "Masukkan koefisien tersebut ke rumus diskriminan yang ditampilkan.",
    "Periksa tanda hasil untuk menyimpulkan jenis akar realnya.",
  ],
  interactiveTitle: "Laboratorium Diskriminan",
  interactiveIntro: "Geser nilai koefisien linear dan konstanta. Amati bagaimana nilai diskriminan berubah dan bagaimana parabola bertemu dengan sumbu mendatar.",
  coefficientB: "Koefisien linear",
  coefficientC: "Konstanta",
  equationLabel: "Persamaan yang sedang diamati",
  deltaLabel: "Nilai diskriminan",
  twoRootsStatus: "Nilai diskriminan positif: ada dua akar real berbeda.",
  oneRootStatus: "Nilai diskriminan nol: ada satu akar real kembar.",
  noRealRootsStatus: "Nilai diskriminan negatif: tidak ada akar real.",
  diagramAria: "Grafik parabola interaktif menampilkan titik potongnya dengan sumbu mendatar sesuai nilai diskriminan.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Tentukan nilai diskriminan, jenis akar, dan akar-akar persamaan.",
    "Tentukan jenis akar persamaan berikut dan nilai akar kembarnya.",
    "Selidiki apakah persamaan berikut mempunyai penyelesaian real.",
  ],
  stepTexts: [
    ["Kenali koefisien pada bentuk standar persamaan kuadrat.", "Hitung diskriminan dengan memasukkan nilai koefisien.", "Nilai positif menunjukkan dua akar real berbeda.", "Gunakan rumus kuadratik untuk mencari kedua akar.", "Sederhanakan hasilnya."],
    ["Identifikasi setiap koefisien dengan teliti.", "Hitung nilai diskriminan.", "Diskriminan nol berarti kedua akar berimpit.", "Gunakan rumus akar kembar untuk memperoleh nilainya."],
    ["Catat koefisien persamaan, terutama tanda setiap bilangan.", "Substitusikan ke rumus diskriminan.", "Nilai negatif berarti tidak ada perpotongan dengan sumbu mendatar, sehingga tidak ada akar real."],
  ],
  conclusions: [
    "Persamaan mempunyai dua akar real berbeda.",
    "Persamaan mempunyai satu akar real kembar.",
    "Persamaan tidak mempunyai penyelesaian real.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Susun persamaan dalam bentuk standar sebelum mengambil koefisiennya.",
    "Tanda setiap koefisien ikut dihitung; jangan menghilangkan tanda negatif.",
    "Kuadratkan koefisien linear terlebih dahulu, lalu hitung hasil kali koefisien lain dengan tanda yang benar.",
    "Diskriminan menunjukkan jenis akar real, bukan langsung nilai akar-akarnya.",
    "Jika diskriminan nol, gunakan rumus akar kembar untuk memperoleh nilainya.",
  ],
  closing: "Keren! Dengan satu perhitungan, kamu bisa membaca banyak hal tentang akar dan titik potong parabola. Cek kembali tanda koefisien sebelum menyimpulkan, ya!",
};

type T = typeof id;

const en: T = {
  title: "The Discriminant of a Quadratic Equation",
  subtitle: "High School · Quadratic Equations · Discriminant",
  greeting: "Hi, Numatik friends!",
  intro: "Want to know how many times a parabola meets the horizontal axis without finding every root? The discriminant gives a quick clue: a quadratic may have two distinct real roots, one repeated real root, or no real roots.",
  summaryTitle: "Key Idea",
  summary: "The discriminant determines the type of real roots of a quadratic equation. Calculate it from the coefficients in standard form, then check whether its value is positive, zero, or negative.",
  formulaTitle: "Discriminant formula",
  standardForm: "Standard form of a quadratic equation",
  casesTitle: "What the discriminant tells us",
  cases: [
    "There are two distinct real roots; the graph crosses the horizontal axis twice.",
    "There is one repeated real root; the graph touches the horizontal axis.",
    "There are no real roots; the graph does not meet the horizontal axis.",
  ],
  methodTitle: "How to classify the roots",
  methodSteps: [
    "Write the equation in standard form and make sure its quadratic coefficient is not zero.",
    "Identify all coefficients, including their signs.",
    "Substitute the coefficients into the displayed discriminant formula.",
    "Use the sign of the result to classify the real roots.",
  ],
  interactiveTitle: "Discriminant Lab",
  interactiveIntro: "Adjust the linear coefficient and constant. Watch the discriminant change and see how the parabola meets the horizontal axis.",
  coefficientB: "Linear coefficient",
  coefficientC: "Constant",
  equationLabel: "Equation being explored",
  deltaLabel: "Discriminant value",
  twoRootsStatus: "The discriminant is positive: there are two distinct real roots.",
  oneRootStatus: "The discriminant is zero: there is one repeated real root.",
  noRealRootsStatus: "The discriminant is negative: there are no real roots.",
  diagramAria: "An interactive parabola shows its intersections with the horizontal axis according to the discriminant.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Find the discriminant, classify the roots, and solve the equation.",
    "Classify the roots and find the repeated root, if any.",
    "Determine whether the equation has any real solutions.",
  ],
  stepTexts: [
    ["Identify the coefficients in standard form.", "Substitute the coefficients into the discriminant formula.", "A positive value means two distinct real roots.", "Use the quadratic formula to find both roots.", "Simplify the result."],
    ["Identify each coefficient, keeping its sign.", "Calculate the discriminant.", "A zero discriminant means the roots coincide.", "Use the repeated-root formula to find its value."],
    ["Record the coefficients and pay attention to their signs.", "Substitute them into the discriminant formula.", "A negative value means the graph does not cross the horizontal axis, so there are no real roots."],
  ],
  conclusions: [
    "The equation has two distinct real roots.",
    "The equation has one repeated real root.",
    "The equation has no real solutions.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Write the equation in standard form before identifying its coefficients.",
    "Keep every coefficient's sign; do not drop a negative sign.",
    "Square the linear coefficient first, then evaluate the product of the other coefficients with its correct sign.",
    "The discriminant classifies the roots; it does not directly give their values.",
    "When the discriminant is zero, use the repeated-root formula to find its value.",
  ],
  closing: "Nice work! One calculation reveals a lot about the roots and the parabola's intersections. Double-check the coefficient signs before deciding!",
};

const msMY: T = {
  title: "Pembeza dalam Persamaan Kuadratik",
  subtitle: "Sekolah Menengah · Persamaan Kuadratik · Pembeza",
  greeting: "Hai, Sobat Numatik!",
  intro: "Mahu tahu berapa kali parabola bertemu paksi mengufuk tanpa mencari setiap punca? Pembeza memberikan petunjuk pantas: persamaan kuadratik mungkin mempunyai dua punca nyata berbeza, satu punca nyata berulang atau tiada punca nyata.",
  summaryTitle: "Inti Pati",
  summary: "Pembeza menentukan jenis punca nyata persamaan kuadratik. Hitung nilainya daripada pekali dalam bentuk piawai, kemudian periksa sama ada nilainya positif, sifar atau negatif.",
  formulaTitle: "Rumus pembeza",
  standardForm: "Bentuk piawai persamaan kuadratik",
  casesTitle: "Maksud nilai pembeza",
  cases: [
    "Terdapat dua punca nyata berbeza; graf memotong paksi mengufuk pada dua titik.",
    "Terdapat satu punca nyata berulang; graf menyentuh paksi mengufuk.",
    "Tiada punca nyata; graf tidak bertemu dengan paksi mengufuk.",
  ],
  methodTitle: "Cara menentukan jenis punca",
  methodSteps: [
    "Susun persamaan dalam bentuk piawai dan pastikan pekali kuadratik bukan sifar.",
    "Kenal pasti semua pekali, termasuk tandanya.",
    "Gantikan pekali ke dalam rumus pembeza yang dipaparkan.",
    "Gunakan tanda hasilnya untuk menentukan jenis punca nyata.",
  ],
  interactiveTitle: "Makmal Pembeza",
  interactiveIntro: "Laraskan pekali linear dan pemalar. Perhatikan perubahan nilai pembeza serta cara parabola bertemu dengan paksi mengufuk.",
  coefficientB: "Pekali linear",
  coefficientC: "Pemalar",
  equationLabel: "Persamaan yang sedang diteroka",
  deltaLabel: "Nilai pembeza",
  twoRootsStatus: "Nilai pembeza positif: terdapat dua punca nyata yang berbeza.",
  oneRootStatus: "Nilai pembeza sifar: terdapat satu punca nyata berulang.",
  noRealRootsStatus: "Nilai pembeza negatif: tiada punca nyata.",
  diagramAria: "Graf parabola interaktif menunjukkan titik persilangannya dengan paksi mengufuk berdasarkan nilai pembeza.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Tentukan nilai pembeza, jenis punca dan punca-punca persamaan.",
    "Tentukan jenis punca persamaan dan nilai punca berulangnya.",
    "Teliti sama ada persamaan berikut mempunyai penyelesaian nyata.",
  ],
  stepTexts: [
    ["Kenal pasti pekali dalam bentuk piawai persamaan kuadratik.", "Gantikan pekali ke dalam rumus pembeza.", "Nilai positif menunjukkan dua punca nyata berbeza.", "Gunakan rumus kuadratik untuk mencari kedua-dua punca.", "Mudahkan hasilnya."],
    ["Kenal pasti setiap pekali dengan tanda yang betul.", "Hitung nilai pembeza.", "Pembeza sifar bermakna kedua-dua punca berulang.", "Gunakan rumus punca berulang untuk mendapatkan nilainya."],
    ["Catat pekali persamaan dan teliti tandanya.", "Gantikan nilainya ke dalam rumus pembeza.", "Nilai negatif bermakna graf tidak memotong paksi mengufuk, maka tiada punca nyata."],
  ],
  conclusions: [
    "Persamaan mempunyai dua punca nyata berbeza.",
    "Persamaan mempunyai satu punca nyata berulang.",
    "Persamaan tidak mempunyai penyelesaian nyata.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Susun persamaan dalam bentuk piawai sebelum mengenal pasti pekali.",
    "Kekalkan tanda setiap pekali; jangan gugurkan tanda negatif.",
    "Kuasa duakan pekali linear dahulu, kemudian hitung hasil darab pekali lain dengan tanda yang betul.",
    "Pembeza menentukan jenis punca, bukan nilai punca secara langsung.",
    "Jika pembeza sifar, gunakan rumus punca berulang untuk memperoleh nilainya.",
  ],
  closing: "Hebat! Satu pengiraan mendedahkan banyak perkara tentang punca dan persilangan parabola. Semak tanda pekali sebelum membuat kesimpulan!",
};

const ja: T = {
  title: "二次方程式の判別式",
  subtitle: "高校 · 二次方程式 · 判別式",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "根を一つずつ求めなくても、放物線が横軸と何回交わるかを知る方法があります。判別式を使えば、異なる2つの実数解、重解、実数解なしのどれかをすぐに判断できます。",
  summaryTitle: "要点",
  summary: "判別式は二次方程式の実数解の種類を決める値です。標準形の係数から計算し、正・0・負のどれかを調べます。",
  formulaTitle: "判別式の公式",
  standardForm: "二次方程式の標準形",
  casesTitle: "判別式の値が表すもの",
  cases: [
    "異なる2つの実数解があり、グラフは横軸と2点で交わります。",
    "重解が1つあり、グラフは横軸に接します。",
    "実数解はなく、グラフは横軸と交わりません。",
  ],
  methodTitle: "解の種類を判定する手順",
  methodSteps: [
    "方程式を標準形に整理し、二次の係数が0でないことを確認します。",
    "符号に気をつけて、すべての係数を確認します。",
    "係数を表示された判別式に代入します。",
    "計算結果の符号から実数解の種類を判断します。",
  ],
  interactiveTitle: "判別式ラボ",
  interactiveIntro: "一次の係数と定数項を動かして、判別式の変化と放物線が横軸に交わる様子を観察しましょう。",
  coefficientB: "一次の係数",
  coefficientC: "定数項",
  equationLabel: "調べている方程式",
  deltaLabel: "判別式の値",
  twoRootsStatus: "判別式が正なので、異なる2つの実数解があります。",
  oneRootStatus: "判別式が0なので、重解が1つあります。",
  noRealRootsStatus: "判別式が負なので、実数解はありません。",
  diagramAria: "判別式に応じた横軸との交点を示す、操作できる放物線のグラフです。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "判別式と解の種類を求め、方程式を解きましょう。",
    "解の種類を判定し、重解があればその値を求めましょう。",
    "この方程式に実数解があるか調べましょう。",
  ],
  stepTexts: [
    ["標準形の係数を確認します。", "係数を判別式の公式に代入します。", "正の値なら異なる2つの実数解があります。", "解の公式を使って2つの解を求めます。", "結果を簡単にします。"],
    ["符号に注意してすべての係数を確認します。", "判別式を計算します。", "判別式が0なら解は重なります。", "重解の公式を使って値を求めます。"],
    ["係数とそれぞれの符号を書き出します。", "判別式の公式に代入します。", "負の値ならグラフは横軸と交わらず、実数解はありません。"],
  ],
  conclusions: [
    "異なる2つの実数解があります。",
    "実数の重解があります。",
    "実数解はありません。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "係数を読む前に、式を標準形に整理します。",
    "係数の符号も計算に使うので、マイナスを落とさないようにしましょう。",
    "一次の係数を2乗し、ほかの係数の積を正しい符号で計算します。",
    "判別式で分かるのは解の種類であり、解の値そのものではありません。",
    "判別式が0なら、重解の公式で値を求められます。",
  ],
  closing: "よくできました！1回の計算で、解と放物線の交点について多くのことが分かります。結論を出す前に係数の符号を確認しましょう！",
};

const zhCN: T = {
  title: "一元二次方程的判别式",
  subtitle: "高中 · 一元二次方程 · 判别式",
  greeting: "嗨，Numatik伙伴们！",
  intro: "不必逐个求根，也能判断抛物线与水平轴有几个交点。判别式可以快速告诉我们：方程有两个不同的实根、一个重根，还是没有实根。",
  summaryTitle: "核心要点",
  summary: "判别式用于判断一元二次方程实根的类型。先根据标准形式的系数计算，再判断结果是正数、零还是负数。",
  formulaTitle: "判别式公式",
  standardForm: "一元二次方程的标准形式",
  casesTitle: "判别式的意义",
  cases: [
    "有两个不同的实根；图像与水平轴有两个交点。",
    "有一个重根；图像与水平轴相切。",
    "没有实根；图像不与水平轴相交。",
  ],
  methodTitle: "判断根的类型",
  methodSteps: [
    "先整理成标准形式，并确认二次项系数不为零。",
    "写出各项系数，并注意它们的正负号。",
    "把系数代入页面显示的判别式公式。",
    "根据计算结果的正负判断实根的类型。",
  ],
  interactiveTitle: "判别式实验室",
  interactiveIntro: "拖动一次项系数和常数项，观察判别式的变化以及抛物线与水平轴的交点。",
  coefficientB: "一次项系数",
  coefficientC: "常数项",
  equationLabel: "当前观察的方程",
  deltaLabel: "判别式的值",
  twoRootsStatus: "判别式为正数：有两个不同的实根。",
  oneRootStatus: "判别式为零：有一个重根。",
  noRealRootsStatus: "判别式为负数：没有实根。",
  diagramAria: "交互式抛物线图根据判别式显示与水平轴的交点。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "求判别式，判断根的类型，并解出方程。",
    "判断方程的根的类型；若有重根，请求出它。",
    "判断下列方程是否有实数解。",
  ],
  stepTexts: [
    ["找出标准形式中的系数。", "将系数代入判别式公式。", "结果为正数，说明有两个不同的实根。", "使用求根公式求出两个根。", "化简结果。"],
    ["注意符号，确定各项系数的值。", "计算判别式。", "判别式为零说明两根相同。", "用重根公式求出它的值。"],
    ["写出方程的系数，并留意每个符号。", "代入判别式公式。", "结果为负数，图像不与水平轴相交，因此没有实根。"],
  ],
  conclusions: [
    "方程有两个不同的实根。",
    "方程有一个实数重根。",
    "方程没有实数解。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "先整理成标准形式，再读取系数。",
    "计算时保留各项系数的符号，不要漏掉负号。",
    "先计算一次项系数的平方，再按正确符号计算其他系数的乘积。",
    "判别式判断的是根的类型，并不直接给出根的值。",
    "判别式为零时，可以用重根公式求出根的值。",
  ],
  closing: "做得好！一次计算就能了解根的类型和抛物线的交点。得出结论前，记得检查系数的正负号！",
};

const ru: T = {
  title: "Дискриминант квадратного уравнения",
  subtitle: "Старшая школа · Квадратные уравнения · Дискриминант",
  greeting: "Привет, друзья Numatik!",
  intro: "Хотите узнать, сколько раз парабола пересекает горизонтальную ось, не находя каждый корень отдельно? Дискриминант быстро показывает, есть ли два различных действительных корня, один кратный корень или нет действительных корней.",
  summaryTitle: "Главная идея",
  summary: "Дискриминант определяет тип действительных корней квадратного уравнения. Вычислите его по коэффициентам стандартной формы и проверьте, положителен он, равен нулю или отрицателен.",
  formulaTitle: "Формула дискриминанта",
  standardForm: "Стандартный вид квадратного уравнения",
  casesTitle: "Что показывает дискриминант",
  cases: [
    "Есть два различных действительных корня; график пересекает горизонтальную ось в двух точках.",
    "Есть один кратный действительный корень; график касается горизонтальной оси.",
    "Действительных корней нет; график не пересекает горизонтальную ось.",
  ],
  methodTitle: "Как определить тип корней",
  methodSteps: [
    "Приведите уравнение к стандартному виду и убедитесь, что коэффициент квадратичного члена не равен нулю.",
    "Запишите все коэффициенты вместе с их знаками.",
    "Подставьте коэффициенты в показанную формулу дискриминанта.",
    "Определите тип действительных корней по знаку результата.",
  ],
  interactiveTitle: "Лаборатория дискриминанта",
  interactiveIntro: "Меняйте линейный коэффициент и свободный член. Следите за изменением дискриминанта и пересечениями параболы с горизонтальной осью.",
  coefficientB: "Линейный коэффициент",
  coefficientC: "Свободный член",
  equationLabel: "Исследуемое уравнение",
  deltaLabel: "Значение дискриминанта",
  twoRootsStatus: "Дискриминант положителен: есть два различных действительных корня.",
  oneRootStatus: "Дискриминант равен нулю: есть один кратный действительный корень.",
  noRealRootsStatus: "Дискриминант отрицателен: действительных корней нет.",
  diagramAria: "Интерактивный график параболы показывает пересечения с горизонтальной осью в зависимости от дискриминанта.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Найдите дискриминант, определите тип корней и решите уравнение.",
    "Определите тип корней и найдите кратный корень, если он есть.",
    "Проверьте, имеет ли уравнение действительные решения.",
  ],
  stepTexts: [
    ["Определите коэффициенты уравнения в стандартном виде.", "Подставьте их в формулу дискриминанта.", "Положительное значение означает два различных действительных корня.", "Используйте формулу корней, чтобы найти оба значения.", "Упростите результат."],
    ["Определите все коэффициенты, учитывая их знаки.", "Вычислите дискриминант.", "Нулевой дискриминант означает совпадение корней.", "Используйте формулу кратного корня, чтобы найти его."],
    ["Запишите коэффициенты уравнения и обратите внимание на знаки.", "Подставьте их в формулу дискриминанта.", "Отрицательное значение означает, что график не пересекает горизонтальную ось и действительных корней нет."],
  ],
  conclusions: [
    "Уравнение имеет два различных действительных корня.",
    "Уравнение имеет один кратный действительный корень.",
    "Уравнение не имеет действительных решений.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Перед определением коэффициентов приведите уравнение к стандартному виду.",
    "Не теряйте знаки коэффициентов, особенно минус.",
    "Сначала возведите линейный коэффициент в квадрат, затем найдите произведение остальных коэффициентов с правильным знаком.",
    "Дискриминант показывает тип корней, но не их значения.",
    "Если дискриминант равен нулю, найдите кратный корень по соответствующей формуле.",
  ],
  closing: "Отлично! Одно вычисление многое говорит о корнях и пересечениях параболы. Перед выводом проверьте знаки коэффициентов!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`x^2-7x+12=0`,
  String.raw`2x^2-8x+8=0`,
  String.raw`3x^2+2x+4=0`,
];

const workedMath = [
  [
    String.raw`a=1,\quad b=-7,\quad c=12`,
    String.raw`\Delta=(-7)^2-4(1)(12)=49-48=1`,
    String.raw`\Delta>0`,
    String.raw`x=\frac{7\pm\sqrt{1}}{2}=\frac{7\pm1}{2}`,
    String.raw`x_1=3,\quad x_2=4`,
  ],
  [
    String.raw`a=2,\quad b=-8,\quad c=8`,
    String.raw`\Delta=(-8)^2-4(2)(8)=64-64=0`,
    String.raw`\Delta=0`,
    String.raw`x=-\frac{b}{2a}=-\frac{-8}{2(2)}=2`,
  ],
  [
    String.raw`a=3,\quad b=2,\quad c=4`,
    String.raw`\Delta=2^2-4(3)(4)=4-48=-44`,
    String.raw`\Delta<0`,
  ],
];

const signedTerm = (coefficient: number, variable: string) => {
  if (coefficient === 0) return "";
  const sign = coefficient < 0 ? "-" : "+";
  const magnitude = Math.abs(coefficient);
  return `${sign}${variable && magnitude === 1 ? variable : `${magnitude}${variable}`}`;
};

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const DiscriminantGraph = ({ b, c, t, playing }: { b: number; c: number; t: T; playing: boolean }) => {
  const discriminant = b * b - 4 * c;
  const roots = discriminant < 0 ? [] : discriminant === 0 ? [-b / 2] : [(-b - Math.sqrt(discriminant)) / 2, (-b + Math.sqrt(discriminant)) / 2];
  const samples = Array.from({ length: 41 }, (_, index) => -5 + index * 0.25);
  const values = samples.map((x) => x * x + b * x + c);
  const scale = Math.max(4, ...values.map(Math.abs)) * 1.12;
  const xPosition = (x: number) => 38 + ((x + 5) / 10) * 444;
  const yPosition = (y: number) => 92 - (y / scale) * 68;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");

  return (
    <svg viewBox="0 0 520 180" role="img" aria-label={t.diagramAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "discriminant-graph-playing" : ""}`}>
      <defs><linearGradient id="discriminant-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".55" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      <line x1="30" y1={yPosition(0)} x2="490" y2={yPosition(0)} stroke="#94a3b8" strokeWidth="2" />
      <path d={`M490 ${yPosition(0)}l-10-6v12z`} fill="#cbd5e1" />
      <line x1={xPosition(0)} y1="18" x2={xPosition(0)} y2="162" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      <path d={path} fill="none" stroke="url(#discriminant-curve)" strokeWidth="4" strokeLinecap="round" />
      {roots.filter((root) => root >= -5 && root <= 5).map((root, index) => (
        <g key={`${root}-${index}`} className={`discriminant-root discriminant-root-${index}`}>
          <circle cx={xPosition(root)} cy={yPosition(0)} r="8" fill={index === 0 ? "#22d3ee" : "#f472b6"} stroke="#fff" strokeWidth="2" />
          <text x={xPosition(root)} y={yPosition(0) < 70 ? yPosition(0) + 22 : yPosition(0) - 13} textAnchor="middle" fill={index === 0 ? "#a5f3fc" : "#fbcfe8"} fontSize="12" fontWeight="700">{root.toFixed(1)}</text>
        </g>
      ))}
    </svg>
  );
};

const SmaDiskriminanPersamaanKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [coefficients, setCoefficients] = useState({ b: -4, c: 3 });
  const [playing, setPlaying] = useState(false);
  const { b, c } = coefficients;
  const discriminant = b * b - 4 * c;
  const status = discriminant > 0 ? t.twoRootsStatus : discriminant === 0 ? t.oneRootStatus : t.noRealRootsStatus;
  const equationMath = `x^2${signedTerm(b, "x")}${signedTerm(c, "")}=0`;
  const updateCoefficient = (key: "b" | "c", value: number) => {
    setCoefficients((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes discriminant-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes discriminant-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.15))}50%{filter:drop-shadow(0 0 12px rgba(244,114,182,.7))}}
        .discriminant-graph-playing .discriminant-root{animation:discriminant-bounce 1.1s ease-in-out infinite}
        .discriminant-graph-playing .discriminant-root-1{animation-delay:.2s}
        .discriminant-graph-playing .discriminant-root-0{animation-name:discriminant-bounce,discriminant-glow;animation-duration:1.1s,1.8s;animation-iteration-count:infinite}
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
            <p className="mt-5 text-xs font-black uppercase tracking-[.18em] text-amber-200">{t.standardForm}</p>
            <div className="my-3"><EquationCard math={String.raw`ax^2+bx+c=0,\qquad a\ne0`} /></div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-200">{t.formulaTitle}</p>
            <EquationCard math={String.raw`\Delta=b^2-4ac`} tone="amber" />
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.casesTitle}</h2>
            <div className="mt-3 space-y-2">
              {t.cases.map((item, index) => (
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
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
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
                  ["b", t.coefficientB, b],
                  ["c", t.coefficientC, c],
                ] as const).map(([key, label, value]) => (
                  <label key={key} className="block text-sm font-semibold text-slate-100">
                    {label}: <strong className="text-fuchsia-200">{value}</strong>
                    <input type="range" min="-6" max="6" step="1" value={value} onChange={(event) => updateCoefficient(key, Number(event.target.value))} aria-label={label} className="mt-2 w-full accent-fuchsia-300" />
                  </label>
                ))}
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <DiscriminantGraph b={b} c={c} t={t} playing={playing} />
              <p className="mt-2 text-xs font-black uppercase tracking-wider text-cyan-100">{t.equationLabel}</p>
              <EquationCard math={equationMath} tone="amber" />
              <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.deltaLabel}</p>
              <EquationCard math={String.raw`\Delta=${discriminant}`} />
              <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${discriminant > 0 ? "bg-emerald-400/10 text-emerald-100" : discriminant === 0 ? "bg-amber-400/10 text-amber-100" : "bg-rose-400/10 text-rose-100"}`}>{status}</p>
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

export default SmaDiskriminanPersamaanKuadratPage;
