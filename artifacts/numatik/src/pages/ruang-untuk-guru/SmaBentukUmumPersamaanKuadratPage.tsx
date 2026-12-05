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
  title: "Bentuk Umum Persamaan Kuadrat",
  subtitle: "SMA · Persamaan Kuadrat · Bentuk dan Koefisien",
  greeting: "Hai, Sobat Numatik!",
  intro: "Sebelum mencari penyelesaian persamaan kuadrat, kita kenali dulu bentuk dasarnya. Memahami posisi suku kuadrat, suku linear, dan konstanta akan membuat langkah berikutnya terasa lebih teratur. Yuk, bongkar bentuk umumnya bersama!",
  summaryTitle: "Ringkasan Intisari",
  summary: "Persamaan kuadrat dalam satu variabel dapat ditulis dalam bentuk umum. Pangkat tertinggi variabelnya harus dua, dan koefisien suku kuadrat tidak boleh nol.",
  generalFormLabel: "Bentuk umum",
  conditionLabel: "Syarat penting",
  conditionText: "Nilai a tidak boleh nol. Jika a = 0, suku kuadrat hilang sehingga persamaan itu bukan persamaan kuadrat.",
  termTitle: "Kenali tiga bagian utama",
  terms: ["Suku kuadrat", "Suku linear", "Konstanta"],
  termDescriptions: [
    "Koefisien a mengalikan variabel berpangkat dua.",
    "Koefisien b mengalikan variabel berpangkat satu.",
    "Nilai c tidak memuat variabel.",
  ],
  missingTerm: "Jika salah satu suku tidak tampak, koefisiennya bernilai nol. Contohnya, jika tidak ada suku x, maka b = 0.",
  labTitle: "Studio Koefisien",
  labIntro: "Geser pengatur untuk mengubah a, b, dan c. Amati bagaimana setiap suku berubah. Coba buat a = 0 untuk melihat mengapa syarat a ≠ 0 penting.",
  coefficientA: "Koefisien a",
  coefficientB: "Koefisien b",
  coefficientC: "Konstanta c",
  equationLabel: "Persamaan yang tersusun",
  quadraticStatus: "Ya! Ini persamaan kuadrat karena a tidak nol.",
  nonQuadraticStatus: "Suku x² menghilang. Bentuk ini bukan persamaan kuadrat.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  diagramAria: "Tiga balok berwarna menunjukkan suku kuadrat, suku linear, dan konstanta pada bentuk umum persamaan kuadrat.",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  levelEasy: "Mudah",
  levelMedium: "Sedang",
  levelHard: "Sulit",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Tentukan nilai a, b, dan c dari persamaan berikut.",
    "Ubah persamaan berikut ke bentuk umum, lalu tentukan a, b, dan c.",
    "Tentukan nilai k agar persamaan berikut tetap berderajat dua. Apa yang terjadi jika nilai itu tidak memenuhi syarat?",
  ],
  stepTexts: [
    [
      "Cocokkan koefisien setiap suku dengan bentuk umum.",
      "Baca koefisien suku x², suku x, dan suku tetap.",
    ],
    [
      "Pindahkan semua suku ke ruas kiri dan susun menurut pangkat variabel.",
      "Bandingkan hasilnya dengan bentuk umum.",
    ],
    [
      "Perhatikan koefisien yang mengalikan x².",
      "Agar menjadi persamaan kuadrat, koefisien tersebut harus bukan nol.",
      "Uji nilai yang membuat koefisien x² nol.",
    ],
  ],
  conclusions: [
    "Persamaan tersebut memiliki koefisien yang dapat dibaca langsung dari bentuk umumnya.",
    "Setelah disusun dalam bentuk umum, koefisiennya dapat diidentifikasi satu per satu.",
    "Persamaan berderajat dua hanya ketika koefisien x² tidak nol.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Rapikan persamaan hingga sama dengan nol sebelum menentukan koefisien.",
    "Tanda negatif ikut menjadi bagian dari nilai koefisien.",
    "Suku yang hilang tetap punya koefisien, yaitu nol.",
    "Selalu cek koefisien x²: nilainya harus bukan nol.",
  ],
  closing: "Sip! Sekarang kamu bisa mengenali bentuk umum dan membaca koefisiennya dengan percaya diri. Teruskan semangatmu ke materi berikutnya!",
  mathSteps: [
    [String.raw`ax^2+bx+c=0`, String.raw`a=3,\quad b=-5,\quad c=2`],
    [String.raw`2x^2+7x-4=0`, String.raw`a=2,\quad b=7,\quad c=-4`],
    [String.raw`a=k-2`, String.raw`k-2\ne0\Rightarrow k\ne2`, String.raw`k=2\Rightarrow3x-1=0`],
  ],
  problems: [String.raw`3x^2-5x+2=0`, String.raw`4-7x=2x^2`, String.raw`(k-2)x^2+3x-1=0`],
};

type T = typeof id;

const en: T = {
  title: "The General Form of a Quadratic Equation",
  subtitle: "High School · Quadratic Equations · Form and Coefficients",
  greeting: "Hi, Numatik friends!",
  intro: "Before solving a quadratic equation, let's get familiar with its basic form. Knowing where the quadratic term, linear term, and constant belong makes later steps much clearer. Let's unpack the general form!",
  summaryTitle: "Key Idea",
  summary: "A quadratic equation in one variable can be written in a standard form. Its highest variable power is two, and the coefficient of the quadratic term cannot be zero.",
  generalFormLabel: "General form",
  conditionLabel: "Important condition",
  conditionText: "The value of a cannot be zero. If a = 0, the quadratic term disappears, so the equation is not quadratic.",
  termTitle: "Meet the three main parts",
  terms: ["Quadratic term", "Linear term", "Constant term"],
  termDescriptions: [
    "The coefficient a multiplies the variable squared.",
    "The coefficient b multiplies the variable to the first power.",
    "The value c has no variable.",
  ],
  missingTerm: "If a term is missing, its coefficient is zero. For example, with no x term, b = 0.",
  labTitle: "Coefficient Studio",
  labIntro: "Move the controls to change a, b, and c. Watch each term respond. Set a = 0 to see why the condition a ≠ 0 matters.",
  coefficientA: "Coefficient a",
  coefficientB: "Coefficient b",
  coefficientC: "Constant c",
  equationLabel: "Equation formed",
  quadraticStatus: "Yes! It is quadratic because a is non-zero.",
  nonQuadraticStatus: "The x² term disappears. This is not a quadratic equation.",
  animate: "Play animation",
  pause: "Pause animation",
  diagramAria: "Three coloured blocks represent the quadratic term, linear term, and constant in the general form of a quadratic equation.",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  levelEasy: "Easy",
  levelMedium: "Medium",
  levelHard: "Hard",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Find the values of a, b, and c in this equation.",
    "Rewrite the equation in general form, then identify a, b, and c.",
    "Find the value of k that keeps the equation quadratic. What happens when that condition is not met?",
  ],
  stepTexts: [
    [
      "Match each term's coefficient to the general form.",
      "Read the coefficients of x², x, and the constant term.",
    ],
    [
      "Move every term to the left side and arrange by powers of the variable.",
      "Compare the result with the general form.",
    ],
    [
      "Look at the coefficient multiplying x².",
      "For the equation to be quadratic, that coefficient must be non-zero.",
      "Test the value that makes the x² coefficient zero.",
    ],
  ],
  conclusions: [
    "The coefficients can be read directly by matching the equation to its general form.",
    "Once rearranged into general form, each coefficient is easy to identify.",
    "The equation has degree two only when the coefficient of x² is non-zero.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Rearrange the equation so one side is zero before identifying coefficients.",
    "A negative sign is part of the coefficient.",
    "A missing term still has a coefficient: zero.",
    "Always check that the coefficient of x² is non-zero.",
  ],
  closing: "Nice work! You can now recognize the general form and read its coefficients with confidence. Keep going with the next topic!",
  mathSteps: [
    [String.raw`ax^2+bx+c=0`, String.raw`a=3,\quad b=-5,\quad c=2`],
    [String.raw`2x^2+7x-4=0`, String.raw`a=2,\quad b=7,\quad c=-4`],
    [String.raw`a=k-2`, String.raw`k-2\ne0\Rightarrow k\ne2`, String.raw`k=2\Rightarrow3x-1=0`],
  ],
  problems: [String.raw`3x^2-5x+2=0`, String.raw`4-7x=2x^2`, String.raw`(k-2)x^2+3x-1=0`],
};

const msMY: T = {
  title: "Bentuk Umum Persamaan Kuadratik",
  subtitle: "Sekolah Menengah · Persamaan Kuadratik · Bentuk dan Pekali",
  greeting: "Hai, Sobat Numatik!",
  intro: "Sebelum menyelesaikan persamaan kuadratik, mari kenali bentuk asasnya. Memahami kedudukan sebutan kuadratik, sebutan linear dan pemalar akan menjadikan langkah seterusnya lebih teratur. Jom kenali bentuk umumnya!",
  summaryTitle: "Inti Pati",
  summary: "Persamaan kuadratik dalam satu pemboleh ubah boleh ditulis dalam bentuk umum. Kuasa tertinggi pemboleh ubah ialah dua dan pekali sebutan kuadratik tidak boleh sifar.",
  generalFormLabel: "Bentuk umum",
  conditionLabel: "Syarat penting",
  conditionText: "Nilai a tidak boleh sifar. Jika a = 0, sebutan kuadratik tiada dan persamaan itu bukan persamaan kuadratik.",
  termTitle: "Kenali tiga bahagian utama",
  terms: ["Sebutan kuadratik", "Sebutan linear", "Pemalar"],
  termDescriptions: [
    "Pekali a didarab dengan pemboleh ubah kuasa dua.",
    "Pekali b didarab dengan pemboleh ubah kuasa satu.",
    "Nilai c tidak mengandungi pemboleh ubah.",
  ],
  missingTerm: "Jika sesuatu sebutan tiada, pekalinya ialah sifar. Contohnya, jika sebutan x tiada, maka b = 0.",
  labTitle: "Studio Pekali",
  labIntro: "Gerakkan kawalan untuk mengubah a, b dan c. Perhatikan perubahan setiap sebutan. Cuba tetapkan a = 0 untuk melihat kepentingan syarat a ≠ 0.",
  coefficientA: "Pekali a",
  coefficientB: "Pekali b",
  coefficientC: "Pemalar c",
  equationLabel: "Persamaan yang terbentuk",
  quadraticStatus: "Ya! Ini persamaan kuadratik kerana a bukan sifar.",
  nonQuadraticStatus: "Sebutan x² hilang. Bentuk ini bukan persamaan kuadratik.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  diagramAria: "Tiga blok berwarna menunjukkan sebutan kuadratik, sebutan linear dan pemalar dalam bentuk umum persamaan kuadratik.",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  levelEasy: "Mudah",
  levelMedium: "Sederhana",
  levelHard: "Sukar",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Tentukan nilai a, b dan c bagi persamaan berikut.",
    "Tulis persamaan berikut dalam bentuk umum, kemudian tentukan a, b dan c.",
    "Tentukan nilai k supaya persamaan berikut kekal berkuasa dua. Apakah yang berlaku jika syarat itu tidak dipenuhi?",
  ],
  stepTexts: [
    [
      "Padankan pekali setiap sebutan dengan bentuk umum.",
      "Baca pekali sebutan x², sebutan x dan sebutan pemalar.",
    ],
    [
      "Pindahkan semua sebutan ke sebelah kiri dan susun mengikut kuasa pemboleh ubah.",
      "Bandingkan hasilnya dengan bentuk umum.",
    ],
    [
      "Perhatikan pekali yang mendarab x².",
      "Untuk menjadi persamaan kuadratik, pekali itu mestilah bukan sifar.",
      "Uji nilai yang menjadikan pekali x² sifar.",
    ],
  ],
  conclusions: [
    "Pekali persamaan boleh dibaca dengan memadankannya terus kepada bentuk umum.",
    "Selepas disusun dalam bentuk umum, setiap pekali dapat dikenal pasti.",
    "Persamaan berkuasa dua hanya apabila pekali x² bukan sifar.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Susun persamaan supaya satu ruas bersamaan sifar sebelum menentukan pekali.",
    "Tanda negatif ialah sebahagian daripada nilai pekali.",
    "Sebutan yang tiada tetap mempunyai pekali, iaitu sifar.",
    "Pastikan pekali x² bukan sifar.",
  ],
  closing: "Bagus! Kini kamu boleh mengenali bentuk umum dan membaca pekalinya dengan yakin. Teruskan ke topik seterusnya!",
  mathSteps: [
    [String.raw`ax^2+bx+c=0`, String.raw`a=3,\quad b=-5,\quad c=2`],
    [String.raw`2x^2+7x-4=0`, String.raw`a=2,\quad b=7,\quad c=-4`],
    [String.raw`a=k-2`, String.raw`k-2\ne0\Rightarrow k\ne2`, String.raw`k=2\Rightarrow3x-1=0`],
  ],
  problems: [String.raw`3x^2-5x+2=0`, String.raw`4-7x=2x^2`, String.raw`(k-2)x^2+3x-1=0`],
};

const ja: T = {
  title: "二次方程式の一般形",
  subtitle: "高校 · 二次方程式 · 形と係数",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "二次方程式を解く前に、まず基本の形を確認しましょう。二次の項、一次の項、定数項の位置が分かると、その後の手順がすっきりします。一般形を一緒に見ていきましょう！",
  summaryTitle: "要点",
  summary: "1つの変数の二次方程式は一般形で表せます。変数の最高次数は2で、二次の項の係数は0ではありません。",
  generalFormLabel: "一般形",
  conditionLabel: "重要な条件",
  conditionText: "aは0ではありません。a=0なら二次の項がなくなるため、二次方程式ではありません。",
  termTitle: "3つの項を確認",
  terms: ["二次の項", "一次の項", "定数項"],
  termDescriptions: [
    "係数aは変数の2乗に掛かります。",
    "係数bは変数の1乗に掛かります。",
    "cは変数を含まない値です。",
  ],
  missingTerm: "項が見当たらないとき、その係数は0です。たとえばxの項がなければb=0です。",
  labTitle: "係数スタジオ",
  labIntro: "スライダーでa、b、cを変えて、各項の変化を観察しましょう。a=0にすると、a≠0という条件の意味が分かります。",
  coefficientA: "係数a",
  coefficientB: "係数b",
  coefficientC: "定数c",
  equationLabel: "できた方程式",
  quadraticStatus: "aが0でないので、二次方程式です。",
  nonQuadraticStatus: "x²の項が消えました。これは二次方程式ではありません。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  diagramAria: "色分けされた3つのブロックが、二次方程式の一般形の二次の項、一次の項、定数項を表します。",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  levelEasy: "基本",
  levelMedium: "標準",
  levelHard: "発展",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "次の方程式のa、b、cの値を求めましょう。",
    "次の方程式を一般形に直し、a、b、cを求めましょう。",
    "次の方程式が二次方程式となるkの値を求めましょう。条件を満たさない場合はどうなりますか。",
  ],
  stepTexts: [
    [
      "各項の係数を一般形と比べます。",
      "x²の項、xの項、定数項の係数を読み取ります。",
    ],
    [
      "すべての項を左辺に移し、変数の次数順に並べます。",
      "得られた式を一般形と比べます。",
    ],
    [
      "x²に掛かる係数を確認します。",
      "二次方程式にするには、その係数が0以外でなければなりません。",
      "x²の係数が0になる値を確かめます。",
    ],
  ],
  conclusions: [
    "一般形と照らし合わせると係数を読み取れます。",
    "一般形に整理すれば、それぞれの係数が分かります。",
    "x²の係数が0でないときだけ二次方程式です。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "係数を読む前に、右辺を0にして式を整理します。",
    "負号も係数の一部です。",
    "項がなくても係数はあり、その値は0です。",
    "x²の係数が0でないことを確認しましょう。",
  ],
  closing: "よくできました！一般形を見分け、係数を自信を持って読めるようになりました。次の学習も続けましょう！",
  mathSteps: [
    [String.raw`ax^2+bx+c=0`, String.raw`a=3,\quad b=-5,\quad c=2`],
    [String.raw`2x^2+7x-4=0`, String.raw`a=2,\quad b=7,\quad c=-4`],
    [String.raw`a=k-2`, String.raw`k-2\ne0\Rightarrow k\ne2`, String.raw`k=2\Rightarrow3x-1=0`],
  ],
  problems: [String.raw`3x^2-5x+2=0`, String.raw`4-7x=2x^2`, String.raw`(k-2)x^2+3x-1=0`],
};

const zhCN: T = {
  title: "一元二次方程的一般形式",
  subtitle: "高中 · 一元二次方程 · 形式与系数",
  greeting: "嗨，Numatik伙伴们！",
  intro: "解一元二次方程前，先认识它的基本形式。弄清二次项、一次项和常数项的位置，后续步骤会更清晰。一起拆解一般形式吧！",
  summaryTitle: "核心要点",
  summary: "一元二次方程可以写成一般形式。变量的最高次数为2，并且二次项的系数不能为0。",
  generalFormLabel: "一般形式",
  conditionLabel: "重要条件",
  conditionText: "a不能为0。若a=0，二次项消失，这个方程就不是一元二次方程。",
  termTitle: "认识三个主要部分",
  terms: ["二次项", "一次项", "常数项"],
  termDescriptions: [
    "系数a乘以变量的平方。",
    "系数b乘以一次变量。",
    "c是不含变量的数。",
  ],
  missingTerm: "如果某一项没有出现，它的系数就是0。例如没有x项时，b=0。",
  labTitle: "系数实验室",
  labIntro: "拖动滑块改变a、b、c，观察各项如何变化。试着设a=0，看看a≠0这个条件为何重要。",
  coefficientA: "系数a",
  coefficientB: "系数b",
  coefficientC: "常数c",
  equationLabel: "组合后的方程",
  quadraticStatus: "是二次方程，因为a不为0。",
  nonQuadraticStatus: "x²项消失了，这不再是二次方程。",
  animate: "播放动画",
  pause: "暂停动画",
  diagramAria: "三个彩色方块分别表示一元二次方程一般形式中的二次项、一次项和常数项。",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  levelEasy: "简单",
  levelMedium: "中等",
  levelHard: "困难",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "求下列方程中的a、b、c。",
    "将下列方程整理成一般形式，再确定a、b、c。",
    "求使方程仍为二次方程的k值。如果不满足条件，会怎样？",
  ],
  stepTexts: [
    [
      "把各项系数与一般形式进行比较。",
      "读出x²项、x项和常数项的系数。",
    ],
    [
      "把所有项移到左边，并按变量次数排列。",
      "将整理结果与一般形式比较。",
    ],
    [
      "观察乘在x²前面的系数。",
      "要成为二次方程，该系数必须不为0。",
      "检查使x²系数为0的取值。",
    ],
  ],
  conclusions: [
    "与一般形式对照，就能直接读出各系数。",
    "整理成一般形式后，就能逐项确定系数。",
    "只有x²的系数不为0，方程才是二次方程。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "确定系数前，先把方程整理到一边为0。",
    "负号也是系数的一部分。",
    "没有出现的项，其系数仍然存在且为0。",
    "记得检查x²的系数是否为0。",
  ],
  closing: "做得好！现在你能自信地识别一般形式并读出系数了。继续学习下一个主题吧！",
  mathSteps: [
    [String.raw`ax^2+bx+c=0`, String.raw`a=3,\quad b=-5,\quad c=2`],
    [String.raw`2x^2+7x-4=0`, String.raw`a=2,\quad b=7,\quad c=-4`],
    [String.raw`a=k-2`, String.raw`k-2\ne0\Rightarrow k\ne2`, String.raw`k=2\Rightarrow3x-1=0`],
  ],
  problems: [String.raw`3x^2-5x+2=0`, String.raw`4-7x=2x^2`, String.raw`(k-2)x^2+3x-1=0`],
};

const ru: T = {
  title: "Общий вид квадратного уравнения",
  subtitle: "Старшая школа · Квадратные уравнения · Вид и коэффициенты",
  greeting: "Привет, друзья Numatik!",
  intro: "Прежде чем решать квадратное уравнение, разберём его основную форму. Если понять расположение квадратичного члена, линейного члена и константы, дальнейшие шаги станут понятнее. Давайте изучим общий вид!",
  summaryTitle: "Главная идея",
  summary: "Квадратное уравнение с одной переменной записывается в общем виде. Наибольшая степень переменной равна двум, а коэффициент квадратичного члена не может быть нулём.",
  generalFormLabel: "Общий вид",
  conditionLabel: "Важное условие",
  conditionText: "Значение a не должно быть равно нулю. При a = 0 квадратичный член исчезает, и уравнение перестаёт быть квадратным.",
  termTitle: "Три главные части",
  terms: ["Квадратичный член", "Линейный член", "Свободный член"],
  termDescriptions: [
    "Коэффициент a умножается на квадрат переменной.",
    "Коэффициент b умножается на переменную в первой степени.",
    "Значение c не содержит переменной.",
  ],
  missingTerm: "Если член отсутствует, его коэффициент равен нулю. Например, если нет члена с x, то b = 0.",
  labTitle: "Студия коэффициентов",
  labIntro: "Передвигайте ползунки, чтобы изменить a, b и c. Посмотрите, как меняются члены. Установите a = 0 и проверьте, почему важно условие a ≠ 0.",
  coefficientA: "Коэффициент a",
  coefficientB: "Коэффициент b",
  coefficientC: "Константа c",
  equationLabel: "Полученное уравнение",
  quadraticStatus: "Да! Это квадратное уравнение, так как a не равно нулю.",
  nonQuadraticStatus: "Член x² исчез. Это уже не квадратное уравнение.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  diagramAria: "Три цветных блока обозначают квадратичный член, линейный член и константу в общем виде квадратного уравнения.",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  levelEasy: "Лёгкий",
  levelMedium: "Средний",
  levelHard: "Сложный",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Найдите значения a, b и c в уравнении.",
    "Приведите уравнение к общему виду и определите a, b и c.",
    "Найдите значение k, при котором уравнение остаётся квадратным. Что произойдёт, если условие не выполняется?",
  ],
  stepTexts: [
    [
      "Сравните коэффициенты членов с общим видом.",
      "Определите коэффициенты при x², x и свободный член.",
    ],
    [
      "Перенесите все члены в левую часть и расположите по степеням переменной.",
      "Сравните результат с общим видом.",
    ],
    [
      "Рассмотрите коэффициент при x².",
      "Чтобы уравнение было квадратным, этот коэффициент не должен быть нулём.",
      "Проверьте значение, при котором коэффициент при x² равен нулю.",
    ],
  ],
  conclusions: [
    "Коэффициенты можно прочитать, сопоставив уравнение с общим видом.",
    "После приведения к общему виду каждый коэффициент легко определить.",
    "Уравнение имеет вторую степень только при ненулевом коэффициенте x².",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Перед определением коэффициентов перенесите всё в одну часть, приравняв другую к нулю.",
    "Знак минус входит в значение коэффициента.",
    "У отсутствующего члена коэффициент всё равно есть — он равен нулю.",
    "Убедитесь, что коэффициент при x² не равен нулю.",
  ],
  closing: "Отлично! Теперь вы уверенно узнаёте общий вид и определяете коэффициенты. Продолжайте изучать следующую тему!",
  mathSteps: [
    [String.raw`ax^2+bx+c=0`, String.raw`a=3,\quad b=-5,\quad c=2`],
    [String.raw`2x^2+7x-4=0`, String.raw`a=2,\quad b=7,\quad c=-4`],
    [String.raw`a=k-2`, String.raw`k-2\ne0\Rightarrow k\ne2`, String.raw`k=2\Rightarrow3x-1=0`],
  ],
  problems: [String.raw`3x^2-5x+2=0`, String.raw`4-7x=2x^2`, String.raw`(k-2)x^2+3x-1=0`],
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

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

const CoefficientDiagram = ({ a, b, c, t, playing }: { a: number; b: number; c: number; t: T; playing: boolean }) => (
  <svg viewBox="0 0 540 190" role="img" aria-label={t.diagramAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "coefficient-playing" : ""}`}>
    <defs>
      <linearGradient id="quadratic-tile-a" x1="0" x2="1"><stop stopColor="#0891b2" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
      <linearGradient id="quadratic-tile-b" x1="0" x2="1"><stop stopColor="#be185d" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
      <linearGradient id="quadratic-tile-c" x1="0" x2="1"><stop stopColor="#b45309" /><stop offset="1" stopColor="#fbbf24" /></linearGradient>
    </defs>
    <g className="term-tile term-a">
      <rect x="28" y="46" width="126" height="96" rx="22" fill="url(#quadratic-tile-a)" fillOpacity={a === 0 ? 0.3 : 0.95} />
      <text x="91" y="91" fill="#ecfeff" fontSize="24" fontWeight="800" textAnchor="middle">{a}x²</text>
      <circle cx="78" cy="111" r="3" fill="#083344" /><circle cx="103" cy="111" r="3" fill="#083344" />
      <path d="M81 122Q91 131 101 122" fill="none" stroke="#083344" strokeWidth="2" strokeLinecap="round" />
    </g>
    <text x="169" y="104" fill="#e2e8f0" fontSize="28" fontWeight="700" textAnchor="middle">+</text>
    <g className="term-tile term-b">
      <rect x="194" y="46" width="126" height="96" rx="22" fill="url(#quadratic-tile-b)" />
      <text x="257" y="91" fill="#fff1f2" fontSize="24" fontWeight="800" textAnchor="middle">{b}x</text>
      <circle cx="244" cy="111" r="3" fill="#500724" /><circle cx="269" cy="111" r="3" fill="#500724" />
      <path d="M247 122Q257 131 267 122" fill="none" stroke="#500724" strokeWidth="2" strokeLinecap="round" />
    </g>
    <text x="335" y="104" fill="#e2e8f0" fontSize="28" fontWeight="700" textAnchor="middle">+</text>
    <g className="term-tile term-c">
      <rect x="360" y="46" width="126" height="96" rx="22" fill="url(#quadratic-tile-c)" />
      <text x="423" y="91" fill="#fffbeb" fontSize="24" fontWeight="800" textAnchor="middle">{c}</text>
      <circle cx="410" cy="111" r="3" fill="#451a03" /><circle cx="435" cy="111" r="3" fill="#451a03" />
      <path d="M413 122Q423 131 433 122" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />
    </g>
    <text x="512" y="104" fill="#e2e8f0" fontSize="25" fontWeight="700" textAnchor="middle">= 0</text>
    <text x="270" y="171" fill={a === 0 ? "#fda4af" : "#a5f3fc"} fontSize="14" fontWeight="700" textAnchor="middle">
      {a === 0 ? "x² → 0" : "ax²"} + bx + c = 0
    </text>
  </svg>
);

const SmaBentukUmumPersamaanKuadratPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [coefficients, setCoefficients] = useState({ a: 2, b: -3, c: 1 });
  const [playing, setPlaying] = useState(false);

  const updateCoefficient = (key: "a" | "b" | "c", value: number) => {
    setCoefficients((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes coefficient-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        @keyframes coefficient-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.15))}50%{filter:drop-shadow(0 0 12px rgba(34,211,238,.55))}}
        .coefficient-playing .term-tile{animation:coefficient-bob 1.2s ease-in-out infinite}
        .coefficient-playing .term-b{animation-delay:.15s}
        .coefficient-playing .term-c{animation-delay:.3s}
        .coefficient-playing .term-a{animation-name:coefficient-bob,coefficient-glow;animation-duration:1.2s,2s;animation-iteration-count:infinite}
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
            <p className="mt-5 text-xs font-black uppercase tracking-[.18em] text-amber-200">{t.generalFormLabel}</p>
            <EquationCard math={String.raw`ax^2+bx+c=0,\qquad a\ne0`} />
            <blockquote className="mt-4 rounded-2xl border-l-4 border-rose-300/80 bg-slate-950/45 px-4 py-3 text-sm leading-6 text-rose-50">
              <strong>{t.conditionLabel}:</strong> {t.conditionText}
            </blockquote>
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.termTitle}</h2>
            <div className="mt-4 space-y-3">
              {t.terms.map((term, index) => (
                <div key={term} className={`rounded-2xl border p-4 ${["border-cyan-300/20 bg-cyan-300/[.07]", "border-pink-300/20 bg-pink-300/[.07]", "border-amber-300/20 bg-amber-300/[.07]"][index]}`}>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-bold text-white">{term}</p>
                    <div className="w-24 shrink-0"><EquationCard math={[String.raw`ax^2`, String.raw`bx`, String.raw`c`][index]} /></div>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{t.termDescriptions[index]}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-xl bg-slate-950/45 p-3 text-sm leading-6 text-slate-200">{t.missingTerm}</p>
          </article>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-6 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.labTitle}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t.labIntro}</p>
              <div className="mt-5 space-y-4">
                {([
                  ["a", t.coefficientA],
                  ["b", t.coefficientB],
                  ["c", t.coefficientC],
                ] as const).map(([key, label]) => (
                  <label key={key} className="block text-sm font-semibold text-slate-100">
                    {label}: <strong className="text-fuchsia-200">{coefficients[key]}</strong>
                    <input
                      type="range"
                      min="-5"
                      max="5"
                      step="1"
                      value={coefficients[key]}
                      onChange={(event) => updateCoefficient(key, Number(event.target.value))}
                      aria-label={label}
                      className="mt-2 w-full accent-fuchsia-300"
                    />
                  </label>
                ))}
              </div>
              <button
                type="button"
                onClick={() => { playPopSound(); setPlaying((current) => !current); }}
                aria-pressed={playing}
                className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100"
              >
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}
                {playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <CoefficientDiagram a={coefficients.a} b={coefficients.b} c={coefficients.c} t={t} playing={playing} />
              <p className="mt-3 text-center text-xs font-black uppercase tracking-wider text-cyan-100">{t.equationLabel}</p>
              <EquationCard math={formatEquation(coefficients.a, coefficients.b, coefficients.c)} tone="amber" />
              <p className={`mt-3 rounded-xl px-3 py-2 text-center text-sm font-bold ${coefficients.a === 0 ? "bg-rose-400/10 text-rose-100" : "bg-emerald-400/10 text-emerald-100"}`}>
                {coefficients.a === 0 ? t.nonQuadraticStatus : t.quadraticStatus}
              </p>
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
                      <div className="mt-2"><EquationCard math={t.mathSteps[index][stepIndex]} /></div>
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
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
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

export default SmaBentukUmumPersamaanKuadratPage;
