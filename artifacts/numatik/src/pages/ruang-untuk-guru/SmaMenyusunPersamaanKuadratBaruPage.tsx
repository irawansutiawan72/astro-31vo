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
  title: "Menyusun Persamaan Kuadrat Baru",
  subtitle: "SMA · Persamaan Kuadrat · Persamaan Kuadrat Baru",
  greeting: "Hai, Sobat Numatik!",
  intro: "Kalau dua akar suatu persamaan sudah diketahui, kita bisa merangkai persamaan yang tepat tanpa menebak-nebak. Caranya: gunakan jumlah dan hasil kali akar. Trik ini berguna untuk memeriksa jawaban, membuat model, dan menghubungkan akar dengan koefisien.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Untuk dua akar yang diketahui, bentuk kuadrat monik dibangun dari jumlah akar dan hasil kalinya. Persamaan ekuivalen juga boleh dikalikan dengan konstanta bukan nol.",
  formulaTitle: "Hubungan akar dan koefisien",
  rootFormTitle: "Rumus menyusun persamaan",
  rootFormNote: "Mengalikan kedua ruas dengan konstanta bukan nol tidak mengubah akar persamaan.",
  generalTitle: "Jika akar-akarnya diketahui",
  methodTitle: "Langkah menyusun persamaan",
  methodSteps: [
    "Catat kedua akar yang diketahui.",
    "Hitung jumlah akar dan hasil kali akar dengan cermat.",
    "Masukkan kedua nilai itu ke bentuk persamaan monik.",
    "Jika koefisien pecahan mengganggu, kalikan seluruh persamaan dengan penyebut yang sesuai.",
    "Periksa kembali dengan memasukkan akar ke persamaan hasil.",
  ],
  interactiveTitle: "Studio Akar ke Persamaan",
  interactiveIntro: "Geser kedua akar. Jumlah dan hasil kalinya akan langsung membentuk persamaan, sementara grafik memperlihatkan titik potongnya.",
  rootOne: "Akar pertama",
  rootTwo: "Akar kedua",
  sumLabel: "Jumlah akar",
  productLabel: "Hasil kali akar",
  equationLabel: "Persamaan yang terbentuk",
  diagramAria: "Grafik parabola menandai kedua akar yang dipilih dan memperlihatkan persamaan hasilnya.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Bertahap",
  question: "Soal",
  solution: "Pembahasan",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sedang", "Sulit"],
  prompts: [
    "Gunakan kedua akar yang diberikan untuk menyusun persamaan.",
    "Manfaatkan pasangan akar sekawan berikut.",
    "Hilangkan pecahan untuk memperoleh persamaan berkoefisien bulat.",
  ],
  stepTexts: [
    ["Catat akar yang diberikan.", "Hitung jumlah kedua akar.", "Hitung hasil kali kedua akar.", "Gunakan jumlah dan hasil kali pada bentuk monik.", "Persamaan yang diperoleh memiliki akar sesuai soal."],
    ["Tuliskan kedua akar yang saling berpasangan.", "Jumlahkan keduanya; suku irasional saling menghapus.", "Kalikan keduanya dengan memakai sifat selisih kuadrat.", "Masukkan hasilnya ke bentuk persamaan monik."],
    ["Catat kedua akar pecahan.", "Hitung jumlahnya menggunakan penyebut yang sama.", "Kalikan kedua akar untuk memperoleh hasil kali.", "Bentuk persamaan monik dari jumlah dan hasil kali.", "Kalikan seluruh persamaan dengan penyebut pecahan.", "Persamaan berkoefisien bulat yang setara sudah terbentuk."],
  ],
  conclusions: [
    "Persamaan baru mempunyai kedua akar yang ditentukan.",
    "Pasangan akar sekawan menghasilkan persamaan dengan koefisien rasional.",
    "Persamaan berkoefisien bulat tetap memiliki kedua akar yang ditentukan.",
  ],
  tipsTitle: "Tips & trik",
  tips: [
    "Jangan tertukar tanda: koefisien linear adalah negatif dari jumlah akar.",
    "Konstanta sama dengan hasil kali akar.",
    "Untuk akar sekawan, gunakan pola selisih kuadrat agar lebih cepat.",
    "Kalikan semua suku dengan bilangan yang sama saat menghilangkan pecahan.",
    "Substitusikan kembali akar sebagai cara memeriksa persamaan.",
  ],
  closing: "Sip! Sekarang kamu bisa bergerak dari akar menuju persamaan. Teliti tanda jumlah akar dan hasil kalinya, lalu cek kembali hasil akhirnya!",
};

type T = typeof id;

const en: T = {
  title: "Constructing a New Quadratic Equation",
  subtitle: "High School · Quadratic Equations · New Quadratic Equation",
  greeting: "Hi, Numatik friends!",
  intro: "When two roots are known, we can build the matching equation instead of guessing. Use the sum and product of the roots. This is handy for checking answers, creating models, and connecting roots to coefficients.",
  summaryTitle: "Key Idea",
  summary: "For two known roots, the monic quadratic is built from their sum and product. An equivalent equation may also be multiplied by any nonzero constant.",
  formulaTitle: "Roots and coefficients",
  rootFormTitle: "Equation-building formula",
  rootFormNote: "Multiplying both sides by a nonzero constant does not change the equation's roots.",
  generalTitle: "When the roots are known",
  methodTitle: "Steps to construct the equation",
  methodSteps: [
    "Write down the two known roots.",
    "Carefully calculate their sum and product.",
    "Substitute both values into the monic form.",
    "If fractional coefficients are inconvenient, multiply every term by a suitable denominator.",
    "Check the result by substituting the roots back into the equation.",
  ],
  interactiveTitle: "Roots-to-Equation Studio",
  interactiveIntro: "Move either root. Their sum and product immediately form an equation, while the graph shows the intercepts.",
  rootOne: "First root",
  rootTwo: "Second root",
  sumLabel: "Sum of roots",
  productLabel: "Product of roots",
  equationLabel: "Constructed equation",
  diagramAria: "A parabola marks the selected roots and shows the resulting equation.",
  animate: "Play animation",
  pause: "Pause animation",
  examplesTitle: "Worked Examples",
  question: "Question",
  solution: "Working",
  result: "Conclusion",
  difficulty: ["Easy", "Medium", "Hard"],
  prompts: [
    "Use the given roots to construct a quadratic equation.",
    "Use the following pair of conjugate roots.",
    "Clear the fractions to obtain an equation with integer coefficients.",
  ],
  stepTexts: [
    ["Write down the given roots.", "Find their sum.", "Find their product.", "Use the sum and product in monic form.", "The resulting equation has the required roots."],
    ["Write the pair of conjugate roots.", "Add them; the irrational terms cancel.", "Multiply them using the difference-of-squares identity.", "Substitute the results into monic form."],
    ["Write down the two fractional roots.", "Add them using a common denominator.", "Multiply the roots to find their product.", "Build the monic equation from the sum and product.", "Multiply every term by the denominator.", "The equivalent equation now has integer coefficients."],
  ],
  conclusions: [
    "The new equation has the two specified roots.",
    "Conjugate roots produce an equation with rational coefficients.",
    "The integer-coefficient equation retains both specified roots.",
  ],
  tipsTitle: "Tips & tricks",
  tips: [
    "Watch the sign: the linear coefficient is the negative of the root sum.",
    "The constant term is the product of the roots.",
    "For conjugate roots, use the difference-of-squares pattern.",
    "Multiply every term by the same number when clearing fractions.",
    "Substitute the roots back in to verify the equation.",
  ],
  closing: "Great! You can now move from roots to an equation. Check the signs in the sum and product, then verify your result!",
};

const msMY: T = {
  title: "Membina Persamaan Kuadratik Baharu",
  subtitle: "Sekolah Menengah · Persamaan Kuadratik · Persamaan Kuadratik Baharu",
  greeting: "Hai, Sobat Numatik!",
  intro: "Apabila dua punca diketahui, kita boleh membina persamaan yang sepadan tanpa meneka. Gunakan jumlah dan hasil darab punca. Kaedah ini membantu menyemak jawapan dan menghubungkan punca dengan pekali.",
  summaryTitle: "Inti Pati",
  summary: "Bagi dua punca yang diketahui, persamaan kuadratik monik dibina daripada jumlah dan hasil darabnya. Persamaan setara juga boleh didarab dengan sebarang pemalar bukan sifar.",
  formulaTitle: "Hubungan punca dan pekali",
  rootFormTitle: "Rumus membina persamaan",
  rootFormNote: "Mendarab kedua-dua ruas dengan pemalar bukan sifar tidak mengubah punca persamaan.",
  generalTitle: "Apabila punca diketahui",
  methodTitle: "Langkah membina persamaan",
  methodSteps: [
    "Catat kedua-dua punca yang diketahui.",
    "Hitung jumlah dan hasil darab kedua-dua punca dengan teliti.",
    "Masukkan kedua-dua nilai ke dalam bentuk monik.",
    "Jika pekali pecahan menyukarkan, darab semua sebutan dengan penyebut yang sesuai.",
    "Semak semula dengan menggantikan punca ke dalam persamaan.",
  ],
  interactiveTitle: "Studio Punca ke Persamaan",
  interactiveIntro: "Laraskan kedua-dua punca. Jumlah dan hasil darabnya terus membentuk persamaan, manakala graf menunjukkan pintasan.",
  rootOne: "Punca pertama",
  rootTwo: "Punca kedua",
  sumLabel: "Jumlah punca",
  productLabel: "Hasil darab punca",
  equationLabel: "Persamaan yang terbentuk",
  diagramAria: "Graf parabola menandakan kedua-dua punca pilihan dan menunjukkan persamaan yang terhasil.",
  animate: "Mainkan animasi",
  pause: "Jeda animasi",
  examplesTitle: "Contoh Berperingkat",
  question: "Soalan",
  solution: "Langkah penyelesaian",
  result: "Kesimpulan",
  difficulty: ["Mudah", "Sederhana", "Sukar"],
  prompts: [
    "Gunakan kedua-dua punca yang diberikan untuk membina persamaan.",
    "Manfaatkan pasangan punca sekawan berikut.",
    "Hapuskan pecahan untuk mendapatkan persamaan dengan pekali integer.",
  ],
  stepTexts: [
    ["Catat punca yang diberikan.", "Hitung jumlah kedua-dua punca.", "Hitung hasil darab kedua-dua punca.", "Gunakan jumlah dan hasil darab dalam bentuk monik.", "Persamaan yang terhasil mempunyai punca yang dikehendaki."],
    ["Tulis pasangan punca sekawan.", "Jumlahkan kedua-duanya; sebutan tak nisbah saling menghapuskan.", "Darabkan dengan menggunakan identiti beza dua kuasa dua.", "Masukkan hasilnya ke dalam bentuk monik."],
    ["Catat kedua-dua punca pecahan.", "Jumlahkan dengan penyebut yang sama.", "Darabkan punca untuk mendapatkan hasil darabnya.", "Bina persamaan monik daripada jumlah dan hasil darab.", "Darab semua sebutan dengan penyebut.", "Persamaan setara berpekali integer kini terbentuk."],
  ],
  conclusions: [
    "Persamaan baharu mempunyai kedua-dua punca yang ditetapkan.",
    "Punca sekawan menghasilkan persamaan dengan pekali nisbah.",
    "Persamaan berpekali integer masih mempunyai kedua-dua punca yang ditetapkan.",
  ],
  tipsTitle: "Petua & helah",
  tips: [
    "Perhatikan tanda: pekali linear ialah negatif jumlah punca.",
    "Pemalar ialah hasil darab punca.",
    "Bagi punca sekawan, gunakan pola beza dua kuasa dua.",
    "Darab setiap sebutan dengan nombor yang sama untuk menghapuskan pecahan.",
    "Gantikan semula punca untuk menyemak persamaan.",
  ],
  closing: "Bagus! Kini kamu boleh membina persamaan daripada puncanya. Semak tanda jumlah dan hasil darab, kemudian sahkan jawapan!",
};

const ja: T = {
  title: "新しい二次方程式を作る",
  subtitle: "高校 · 二次方程式 · 新しい二次方程式",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "2つの解が分かっていれば、当てずっぽうではなく、対応する方程式を作れます。解の和と積を使う方法です。答えの確認や、解と係数の関係を理解するのにも役立ちます。",
  summaryTitle: "要点",
  summary: "2つの解が分かっているとき、解の和と積からモニック二次方程式を作ります。同じ解をもつ方程式は、0でない定数倍してもかまいません。",
  formulaTitle: "解と係数の関係",
  rootFormTitle: "方程式を作る公式",
  rootFormNote: "両辺に0でない定数を掛けても、方程式の解は変わりません。",
  generalTitle: "解が分かっている場合",
  methodTitle: "方程式を作る手順",
  methodSteps: [
    "分かっている2つの解を書き出します。",
    "解の和と積を正確に計算します。",
    "その値をモニック形に代入します。",
    "分数係数をなくす場合は、適切な分母をすべての項に掛けます。",
    "解を方程式に代入して確認します。",
  ],
  interactiveTitle: "解から方程式を作るスタジオ",
  interactiveIntro: "2つの解を動かすと、和と積から方程式がすぐに作られ、グラフには交点が表示されます。",
  rootOne: "1つ目の解",
  rootTwo: "2つ目の解",
  sumLabel: "解の和",
  productLabel: "解の積",
  equationLabel: "できた方程式",
  diagramAria: "放物線のグラフに選んだ2つの解が示され、作られた方程式を表します。",
  animate: "アニメーション再生",
  pause: "アニメーション一時停止",
  examplesTitle: "段階別の例題",
  question: "問題",
  solution: "解き方",
  result: "結論",
  difficulty: ["基本", "標準", "発展"],
  prompts: [
    "与えられた2つの解から二次方程式を作りましょう。",
    "次の共役な解の組を利用しましょう。",
    "分数をなくして整数係数の方程式にしましょう。",
  ],
  stepTexts: [
    ["与えられた解を書きます。", "2つの解の和を求めます。", "2つの解の積を求めます。", "和と積をモニック形に代入します。", "できた方程式は指定された解をもちます。"],
    ["互いに共役な2つの解を書きます。", "足すと無理数の項が打ち消し合います。", "平方差の公式を使って掛けます。", "結果をモニック形に代入します。"],
    ["2つの分数の解を書きます。", "通分して和を求めます。", "解を掛けて積を求めます。", "和と積からモニック方程式を作ります。", "すべての項に分母を掛けます。", "整数係数の同値な方程式ができました。"],
  ],
  conclusions: [
    "新しい方程式は指定された2つの解をもちます。",
    "共役な解から、有理数係数の方程式ができます。",
    "整数係数の方程式も指定された2つの解をもちます。",
  ],
  tipsTitle: "ヒント",
  tips: [
    "符号に注意しましょう。一次の係数は解の和の反対です。",
    "定数項は解の積です。",
    "共役な解には平方差の形を使うと計算が速くなります。",
    "分数をなくすときは、すべての項に同じ数を掛けます。",
    "解を代入し直して方程式を確かめましょう。",
  ],
  closing: "よくできました！解から方程式を作れるようになりました。和と積の符号を確認し、最後に答えを確かめましょう！",
};

const zhCN: T = {
  title: "构造新的二次方程",
  subtitle: "高中 · 一元二次方程 · 新方程",
  greeting: "嗨，Numatik伙伴们！",
  intro: "已知方程的两个根时，我们可以直接构造对应的方程，不必猜测。方法是利用两根之和与两根之积。这也有助于检验答案、理解根与系数的关系。",
  summaryTitle: "核心要点",
  summary: "已知两个根时，可以根据两根之和与两根之积构造首项系数为1的二次方程。等价方程也可以乘以任意非零常数。",
  formulaTitle: "根与系数的关系",
  rootFormTitle: "构造方程的公式",
  rootFormNote: "等式两边乘以非零常数不会改变方程的根。",
  generalTitle: "已知方程的根",
  methodTitle: "构造方程的步骤",
  methodSteps: [
    "写出已知的两个根。",
    "准确计算两根之和与两根之积。",
    "将这两个结果代入首项系数为1的形式。",
    "若系数含分数，可将等式各项乘以合适的分母。",
    "把根代回方程进行检查。",
  ],
  interactiveTitle: "从根构造方程",
  interactiveIntro: "拖动两个根，系统会根据它们的和与积生成方程，图像也会标出交点。",
  rootOne: "第一个根",
  rootTwo: "第二个根",
  sumLabel: "两根之和",
  productLabel: "两根之积",
  equationLabel: "构造出的方程",
  diagramAria: "抛物线图标出所选的两个根，并展示由此得到的方程。",
  animate: "播放动画",
  pause: "暂停动画",
  examplesTitle: "分级例题",
  question: "题目",
  solution: "解题过程",
  result: "结论",
  difficulty: ["简单", "中等", "困难"],
  prompts: [
    "根据给出的两个根构造一元二次方程。",
    "利用下面这对共轭根进行构造。",
    "消去分数，得到系数为整数的方程。",
  ],
  stepTexts: [
    ["写出已知的根。", "计算两根之和。", "计算两根之积。", "将和与积代入首项系数为1的形式。", "所得方程具有题目给出的两个根。"],
    ["写出这对共轭根。", "相加后，无理数项互相抵消。", "利用平方差公式计算乘积。", "将结果代入首项系数为1的形式。"],
    ["写出两个分数根。", "通分后计算两根之和。", "相乘得到两根之积。", "由和与积构造首项系数为1的方程。", "将方程各项乘以分母。", "得到系数为整数的等价方程。"],
  ],
  conclusions: [
    "新方程具有题目指定的两个根。",
    "共轭根构造出的方程具有有理数系数。",
    "整数系数方程仍保留指定的两个根。",
  ],
  tipsTitle: "技巧提示",
  tips: [
    "注意符号：一次项系数是两根之和的相反数。",
    "常数项等于两根之积。",
    "遇到共轭根时，可用平方差公式快速计算。",
    "消去分数时，等式各项要乘以同一个数。",
    "将根代回方程，检查构造是否正确。",
  ],
  closing: "做得好！现在你能从根构造方程了。仔细检查和与积的符号，再代回根验证结果！",
};

const ru: T = {
  title: "Составление нового квадратного уравнения",
  subtitle: "Старшая школа · Квадратные уравнения · Новое уравнение",
  greeting: "Привет, друзья Numatik!",
  intro: "Если известны два корня, можно составить соответствующее уравнение, не подбирая его наугад. Для этого используют сумму и произведение корней. Такой способ помогает проверять ответы и связывать корни с коэффициентами.",
  summaryTitle: "Главная идея",
  summary: "Если известны два корня, приведённое квадратное уравнение составляют по их сумме и произведению. Равносильное уравнение можно умножить на любую ненулевую константу.",
  formulaTitle: "Связь корней и коэффициентов",
  rootFormTitle: "Формула составления уравнения",
  rootFormNote: "Умножение обеих частей на ненулевую константу не меняет корни уравнения.",
  generalTitle: "Если корни известны",
  methodTitle: "Порядок составления уравнения",
  methodSteps: [
    "Запишите два известных корня.",
    "Точно вычислите их сумму и произведение.",
    "Подставьте оба значения в приведённую форму.",
    "Чтобы убрать дробные коэффициенты, умножьте все члены на подходящий знаменатель.",
    "Проверьте результат подстановкой корней в уравнение.",
  ],
  interactiveTitle: "Студия «Корни в уравнение»",
  interactiveIntro: "Меняйте оба корня. Их сумма и произведение сразу составят уравнение, а график покажет точки пересечения.",
  rootOne: "Первый корень",
  rootTwo: "Второй корень",
  sumLabel: "Сумма корней",
  productLabel: "Произведение корней",
  equationLabel: "Полученное уравнение",
  diagramAria: "График параболы отмечает выбранные корни и показывает составленное уравнение.",
  animate: "Запустить анимацию",
  pause: "Приостановить анимацию",
  examplesTitle: "Примеры по шагам",
  question: "Задача",
  solution: "Решение",
  result: "Вывод",
  difficulty: ["Лёгкий", "Средний", "Сложный"],
  prompts: [
    "Составьте квадратное уравнение по двум заданным корням.",
    "Используйте следующую пару сопряжённых корней.",
    "Уберите дроби, чтобы получить уравнение с целыми коэффициентами.",
  ],
  stepTexts: [
    ["Запишите заданные корни.", "Найдите их сумму.", "Найдите их произведение.", "Подставьте сумму и произведение в приведённую форму.", "Полученное уравнение имеет заданные корни."],
    ["Запишите пару сопряжённых корней.", "При сложении иррациональные части сокращаются.", "Вычислите произведение по формуле разности квадратов.", "Подставьте результаты в приведённую форму."],
    ["Запишите два дробных корня.", "Найдите сумму, приведя дроби к общему знаменателю.", "Перемножьте корни.", "Составьте приведённое уравнение по сумме и произведению.", "Умножьте все члены на знаменатель.", "Получено равносильное уравнение с целыми коэффициентами."],
  ],
  conclusions: [
    "Новое уравнение имеет оба заданных корня.",
    "Сопряжённые корни дают уравнение с рациональными коэффициентами.",
    "Уравнение с целыми коэффициентами сохраняет оба заданных корня.",
  ],
  tipsTitle: "Советы и приёмы",
  tips: [
    "Следите за знаком: линейный коэффициент равен сумме корней с противоположным знаком.",
    "Свободный член равен произведению корней.",
    "Для сопряжённых корней используйте разность квадратов.",
    "При избавлении от дробей умножайте все члены на одно и то же число.",
    "Подставьте корни обратно, чтобы проверить уравнение.",
  ],
  closing: "Отлично! Теперь вы умеете составлять уравнение по корням. Проверьте знаки суммы и произведения, а затем подставьте корни для проверки!",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const problemMath = [
  String.raw`r_1=3,\quad r_2=-2`,
  String.raw`r_1=1+\sqrt{2},\quad r_2=1-\sqrt{2}`,
  String.raw`r_1=\frac32,\quad r_2=-\frac23`,
];

const workedMath = [
  [
    String.raw`r_1=3,\quad r_2=-2`,
    String.raw`r_1+r_2=3+(-2)=1`,
    String.raw`r_1r_2=(3)(-2)=-6`,
    String.raw`x^2-(r_1+r_2)x+r_1r_2=0`,
    String.raw`x^2-x-6=0`,
  ],
  [
    String.raw`r_1=1+\sqrt2,\quad r_2=1-\sqrt2`,
    String.raw`r_1+r_2=(1+\sqrt2)+(1-\sqrt2)=2`,
    String.raw`r_1r_2=(1+\sqrt2)(1-\sqrt2)=1-2=-1`,
    String.raw`x^2-2x-1=0`,
  ],
  [
    String.raw`r_1=\frac32,\quad r_2=-\frac23`,
    String.raw`r_1+r_2=\frac32-\frac23=\frac56`,
    String.raw`r_1r_2=\frac32\left(-\frac23\right)=-1`,
    String.raw`x^2-\frac56x-1=0`,
    String.raw`6\left(x^2-\frac56x-1\right)=0`,
    String.raw`6x^2-5x-6=0`,
  ],
];

const signedTerm = (coefficient: number, variable: string) => {
  if (coefficient === 0) return "";
  const sign = coefficient < 0 ? "-" : "+";
  const magnitude = Math.abs(coefficient);
  return `${sign}${variable && magnitude === 1 ? variable : `${magnitude}${variable}`}`;
};

const formatEquation = (sum: number, product: number) => `x^2${signedTerm(-sum, "x")}${signedTerm(product, "")}=0`;

const EquationCard = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "amber" | "green" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    green: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center sm:px-5 ${tones[tone]}`}><BlockMath math={math} /></div>;
};

const RootsGraph = ({ first, second, t, playing }: { first: number; second: number; t: T; playing: boolean }) => {
  const samples = Array.from({ length: 41 }, (_, index) => -5 + index * 0.25);
  const values = samples.map((x) => (x - first) * (x - second));
  const scale = Math.max(4, ...values.map(Math.abs)) * 1.12;
  const xPosition = (x: number) => 38 + ((x + 5) / 10) * 444;
  const yPosition = (y: number) => 92 - (y / scale) * 68;
  const path = samples.map((x, index) => `${index === 0 ? "M" : "L"}${xPosition(x).toFixed(1)} ${yPosition(values[index]).toFixed(1)}`).join(" ");
  const roots = [...new Set([first, second])].filter((root) => root >= -5 && root <= 5);

  return (
    <svg viewBox="0 0 520 180" role="img" aria-label={t.diagramAria} className={`mx-auto block h-auto w-full max-w-2xl ${playing ? "new-roots-graph-playing" : ""}`}>
      <defs><linearGradient id="new-roots-curve" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset=".55" stopColor="#a78bfa" /><stop offset="1" stopColor="#f472b6" /></linearGradient></defs>
      <line x1="30" y1={yPosition(0)} x2="490" y2={yPosition(0)} stroke="#94a3b8" strokeWidth="2" />
      <path d={`M490 ${yPosition(0)}l-10-6v12z`} fill="#cbd5e1" />
      <line x1={xPosition(0)} y1="18" x2={xPosition(0)} y2="162" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 5" />
      <path d={path} fill="none" stroke="url(#new-roots-curve)" strokeWidth="4" strokeLinecap="round" />
      {roots.map((root, index) => (
        <g key={`${root}-${index}`} className={`new-roots-marker new-roots-marker-${index}`}>
          <circle cx={xPosition(root)} cy={yPosition(0)} r="8" fill={index === 0 ? "#22d3ee" : "#f472b6"} stroke="#fff" strokeWidth="2" />
          <text x={xPosition(root)} y={yPosition(0) < 70 ? yPosition(0) + 22 : yPosition(0) - 13} textAnchor="middle" fill={index === 0 ? "#a5f3fc" : "#fbcfe8"} fontSize="12" fontWeight="700">{root}</text>
        </g>
      ))}
    </svg>
  );
};

const SmaMenyusunPersamaanKuadratBaruPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [roots, setRoots] = useState({ first: 2, second: -3 });
  const [playing, setPlaying] = useState(false);
  const { first, second } = roots;
  const sum = first + second;
  const product = first * second;
  const equationMath = formatEquation(sum, product);
  const updateRoot = (key: "first" | "second", value: number) => {
    setRoots((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes new-roots-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
        @keyframes new-roots-glow{0%,100%{filter:drop-shadow(0 0 2px rgba(34,211,238,.15))}50%{filter:drop-shadow(0 0 12px rgba(244,114,182,.7))}}
        .new-roots-graph-playing .new-roots-marker{animation:new-roots-bounce 1.1s ease-in-out infinite}
        .new-roots-graph-playing .new-roots-marker-1{animation-delay:.2s}
        .new-roots-graph-playing .new-roots-marker-0{animation-name:new-roots-bounce,new-roots-glow;animation-duration:1.1s,1.8s;animation-iteration-count:infinite}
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
            <div className="my-3"><EquationCard math={String.raw`x^2-(r_1+r_2)x+r_1r_2=0`} /></div>
            <p className="text-xs font-black uppercase tracking-[.18em] text-amber-200">{t.formulaTitle}</p>
            <EquationCard math={String.raw`r_1+r_2=-\frac{b}{a},\qquad r_1r_2=\frac{c}{a}`} tone="amber" />
          </article>
          <article className="rounded-[2rem] border border-violet-300/20 bg-violet-300/[.055] p-5 sm:p-7">
            <h2 className="font-display text-xl font-black text-violet-100">{t.rootFormTitle}</h2>
            <div className="my-3"><EquationCard math={String.raw`k(x-r_1)(x-r_2)=0,\qquad k\ne0`} tone="green" /></div>
            <p className="text-sm leading-6 text-slate-300">{t.rootFormNote}</p>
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
                  ["first", t.rootOne, first],
                  ["second", t.rootTwo, second],
                ] as const).map(([key, label, value]) => (
                  <label key={key} className="block text-sm font-semibold text-slate-100">
                    {label}: <strong className="text-fuchsia-200">{value}</strong>
                    <input type="range" min="-5" max="5" step="1" value={value} onChange={(event) => updateRoot(key, Number(event.target.value))} aria-label={label} className="mt-2 w-full accent-fuchsia-300" />
                  </label>
                ))}
              </div>
              <button type="button" onClick={() => { playPopSound(); setPlaying((current) => !current); }} aria-pressed={playing} className="mt-5 rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-2 inline h-4 w-4" /> : <Play className="mr-2 inline h-4 w-4" />}{playing ? t.pause : t.animate}
              </button>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <RootsGraph first={first} second={second} t={t} playing={playing} />
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.sumLabel}</p><EquationCard math={String.raw`r_1+r_2=${sum}`} /></div>
                <div><p className="text-xs font-black uppercase tracking-wider text-cyan-100">{t.productLabel}</p><EquationCard math={String.raw`r_1r_2=${product}`} /></div>
              </div>
              <p className="mt-3 text-xs font-black uppercase tracking-wider text-cyan-100">{t.equationLabel}</p>
              <EquationCard math={equationMath} tone="amber" />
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

export default SmaMenyusunPersamaanKuadratBaruPage;
