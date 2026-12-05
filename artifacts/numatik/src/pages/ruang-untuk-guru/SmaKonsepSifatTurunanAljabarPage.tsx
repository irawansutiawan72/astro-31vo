import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, Check, ChevronRight, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Konsep Turunan dan Sifat-Sifat Turunan Fungsi Aljabar",
  subtitle: "SMA · Turunan Fungsi · Buku Animasi Matematika",
  greeting: "Hai, Sobat Numatik!",
  intro: "Turunan membantu kita membaca seberapa cepat sesuatu berubah. Saat kendaraan bergerak, turunan dapat menggambarkan kecepatan sesaat; saat grafik naik atau turun, turunannya memberi tahu kemiringannya. Yuk, pahami dari limit hasil bagi hingga aturan turunan yang cepat.",
  section1: "8.1 Pengertian Dasar Turunan",
  section11: "8.1.1 Notasi Turunan Fungsi Aljabar",
  section12: "8.1.2 Penentuan Turunan Berdasarkan Limit Fungsi",
  section2: "8.2 Teknik Menentukan Turunan Fungsi Aljabar",
  section21: "8.2.1 Sifat-Sifat Dasar Turunan",
  section22: "8.2.2 Turunan Tingkat Dua dan Tingkat Tinggi",
  summaryTitle: "Ringkasan Intisari",
  definitionTitle: "Definisi turunan",
  definitionBody: "Turunan adalah nilai limit dari hasil bagi perubahan fungsi terhadap perubahan peubah. Pada titik x, perubahan kecil dinyatakan oleh h.",
  notationTitle: "Nama dan notasi",
  notationBody: "Satu turunan dapat ditulis dengan beberapa lambang. Semua lambang itu memiliki arti yang sama.",
  notationTable: [
    ["Fungsi", "Turunan"],
    ["f(x)", "f'(x)"],
    ["y=f(x)", "y' atau dy/dx"],
  ],
  pointFormula: "Turunan di titik x=a",
  derivativeAtPoint: "Turunan f di titik a adalah kemiringan garis singgung pada grafik y=f(x) di titik (a,f(a)).",
  interactiveTitle: "Ubah garis sekan menjadi garis singgung",
  interactiveBody: "Geser h mendekati nol. Garis merah menyambungkan dua titik yang berdekatan; saat jaraknya makin kecil, garis itu mendekati garis singgung.",
  hLabel: "Jarak titik h",
  play: "Mainkan",
  pause: "Jeda",
  secant: "garis sekan",
  tangent: "garis singgung",
  slope: "kemiringan sekarang",
  svgLabel: "Kurva kuadrat dengan dua titik yang membentuk garis sekan dan mendekati garis singgung",
  constantTitle: "A. Turunan fungsi konstanta",
  constantBody: "Jika f(x)=c, nilainya tidak berubah. Setiap pertambahan x tidak mengubah nilai fungsi, sehingga turunannya nol.",
  polynomialTitle: "B. Turunan fungsi polinomial",
  polynomialBody: "Untuk pangkat bulat positif, turunan diperoleh dengan memindahkan pangkat menjadi koefisien lalu menguranginya satu.",
  powerRuleTitle: "Aturan pangkat",
  powerRuleBody: "Untuk n bilangan bulat positif.",
  example: "Contoh",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  question: "Soal",
  solution: "Pembahasan",
  result: "Hasil",
  ruleSum: "Jumlah dan selisih",
  ruleProduct: "Aturan perkalian",
  ruleQuotient: "Aturan pembagian",
  ruleChain: "Aturan rantai",
  ruleConstant: "Kelipatan konstanta",
  rulePower: "Aturan pangkat",
  finalTitle: "Tantangan penutup",
  reveal: "Lihat pembahasan",
  hide: "Tutup pembahasan",
  tipTitle: "Tips & trik",
  tips: [
    "Tulis ulang hasil akar dan pecahan menjadi pangkat sebelum menurunkan.",
    "Untuk hasil kali, turunkan satu faktor dan pertahankan faktor yang lain secara bergantian.",
    "Untuk pembagian, tuliskan u/v dengan urutan yang benar: u'v−uv' dibagi v².",
    "Pada aturan rantai, tentukan fungsi luar, fungsi dalam, lalu kalikan turunannya.",
  ],
  conclusion: "Hebat, Sobat Numatik! Kamu sudah memahami turunan sebagai limit kemiringan sekaligus alat hitung yang cepat.",
};

type T = typeof id;

const en: T = {
  title: "Concepts and Properties of Algebraic Derivatives",
  subtitle: "High School · Differential Calculus · Animated Mathematics",
  greeting: "Hi, Numatik friends!",
  intro: "Derivatives help us measure how quickly things change. They describe instantaneous motion, graph slopes, and many real-world rates of change. Let's move from difference quotients to fast derivative rules.",
  section1: "8.1 The Basic Concept of Derivatives",
  section11: "8.1.1 Derivative Notation for Algebraic Functions",
  section12: "8.1.2 Finding Derivatives Using Limits",
  section2: "8.2 Techniques for Finding Algebraic Derivatives",
  section21: "8.2.1 Basic Derivative Rules",
  section22: "8.2.2 Second and Higher Derivatives",
  summaryTitle: "Key Summary",
  definitionTitle: "The derivative definition",
  definitionBody: "A derivative is the limit of the quotient of a function change and a variable change. The small change is represented by h.",
  notationTitle: "Names and notation",
  notationBody: "A derivative can be written with several equivalent symbols.",
  notationTable: [["Function", "Derivative"], ["f(x)", "f'(x)"], ["y=f(x)", "y' or dy/dx"]],
  pointFormula: "Derivative at x=a",
  derivativeAtPoint: "The derivative at a is the slope of the tangent line to y=f(x) at (a,f(a)).",
  interactiveTitle: "Turn a secant line into a tangent line",
  interactiveBody: "Move h toward zero. As the two points get closer, the red secant line approaches the tangent line.",
  hLabel: "Point distance h",
  play: "Play",
  pause: "Pause",
  secant: "secant line",
  tangent: "tangent line",
  slope: "current slope",
  svgLabel: "A quadratic curve with two nearby points forming a secant and approaching a tangent",
  constantTitle: "A. Derivative of a constant",
  constantBody: "If f(x)=c, the value never changes. An increase in x does not change the function, so the derivative is zero.",
  polynomialTitle: "B. Derivative of a polynomial",
  polynomialBody: "For a positive integer power, move the power to the coefficient and subtract one from the power.",
  powerRuleTitle: "Power rule",
  powerRuleBody: "For integer n.",
  example: "Example",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  question: "Problem",
  solution: "Worked solution",
  result: "Result",
  ruleSum: "Sum and difference",
  ruleProduct: "Product rule",
  ruleQuotient: "Quotient rule",
  ruleChain: "Chain rule",
  ruleConstant: "Constant multiple",
  rulePower: "Power rule",
  finalTitle: "Final challenge",
  reveal: "Show solution",
  hide: "Hide solution",
  tipTitle: "Tips & tricks",
  tips: [
    "Rewrite radicals and fractions as powers before differentiating.",
    "For a product, differentiate one factor while keeping the other, then switch.",
    "For a quotient, use u'v−uv' over v².",
    "For the chain rule, identify the outer and inner functions and multiply their derivatives.",
  ],
  conclusion: "Great work, Numatik friends! You have connected derivatives as limit slopes with fast derivative rules.",
};

const msMY: T = {
  title: "Konsep Turunan dan Sifat-Sifat Turunan Fungsi Algebra",
  subtitle: "Sekolah Menengah · Kalkulus Diferensial · Buku Animasi Matematik",
  greeting: "Hai, Sobat Numatik!",
  intro: "Turunan membantu kita mengukur kadar perubahan. Ia menggambarkan kelajuan seketika, kecerunan graf dan banyak situasi sebenar. Mari belajar daripada hasil bahagi beza hingga hukum turunan yang pantas.",
  section1: "8.1 Konsep Asas Turunan",
  section11: "8.1.1 Tatatanda Turunan Fungsi Algebra",
  section12: "8.1.2 Menentukan Turunan Berdasarkan Had",
  section2: "8.2 Teknik Menentukan Turunan Fungsi Algebra",
  section21: "8.2.1 Sifat-Sifat Asas Turunan",
  section22: "8.2.2 Turunan Tingkat Kedua dan Tinggi",
  summaryTitle: "Ringkasan Intisari",
  definitionTitle: "Takrif turunan",
  definitionBody: "Turunan ialah nilai had bagi nisbah perubahan fungsi kepada perubahan pemboleh ubah. Perubahan kecil itu dinyatakan oleh h.",
  notationTitle: "Nama dan tatatanda",
  notationBody: "Turunan boleh ditulis dengan beberapa simbol setara.",
  notationTable: [["Fungsi", "Turunan"], ["f(x)", "f'(x)"], ["y=f(x)", "y' atau dy/dx"]],
  pointFormula: "Turunan pada x=a",
  derivativeAtPoint: "Turunan pada a ialah kecerunan garis tangen pada y=f(x) di titik (a,f(a)).",
  interactiveTitle: "Tukar garis sekan menjadi garis tangen",
  interactiveBody: "Gerakkan h menghampiri sifar. Garis merah mendekati garis tangen apabila dua titik semakin rapat.",
  hLabel: "Jarak titik h",
  play: "Main",
  pause: "Jeda",
  secant: "garis sekan",
  tangent: "garis tangen",
  slope: "kecerunan semasa",
  svgLabel: "Lengkung kuadratik dengan dua titik sekan mendekati garis tangen",
  constantTitle: "A. Turunan fungsi pemalar",
  constantBody: "Jika f(x)=c, nilainya tidak berubah. Pertambahan x tidak mengubah fungsi, jadi turunannya sifar.",
  polynomialTitle: "B. Turunan fungsi polinomial",
  polynomialBody: "Untuk kuasa integer positif, pindahkan kuasa kepada pekali dan kurangkan kuasa sebanyak satu.",
  powerRuleTitle: "Hukum kuasa",
  powerRuleBody: "Untuk n integer.",
  example: "Contoh",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  question: "Soalan",
  solution: "Penyelesaian",
  result: "Hasil",
  ruleSum: "Jumlah dan beza",
  ruleProduct: "Hukum darab",
  ruleQuotient: "Hukum bahagi",
  ruleChain: "Hukum rantai",
  ruleConstant: "Gandaan pemalar",
  rulePower: "Hukum kuasa",
  finalTitle: "Cabaran penutup",
  reveal: "Lihat penyelesaian",
  hide: "Tutup penyelesaian",
  tipTitle: "Petua & helah",
  tips: ["Tulis punca dan pecahan sebagai kuasa sebelum mendiferensialkan.", "Untuk hasil darab, bezakan satu faktor sambil mengekalkan faktor lain.", "Untuk hasil bahagi, gunakan u'v−uv' dibahagi v².", "Pada hukum rantai, kenal pasti fungsi luar dan dalam, kemudian darab turunannya."],
  conclusion: "Hebat, Sobat Numatik! Kamu sudah menghubungkan turunan sebagai kecerunan had dengan hukum turunan yang pantas.",
};

const ja: T = {
  title: "代数関数の微分の概念と性質",
  subtitle: "高校 · 微分 · アニメーション数学",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "微分は変化の速さを読み取る道具です。瞬間の速度、グラフの傾き、さまざまな変化率を表せます。差分商の極限から速く計算する法則まで学びましょう。",
  section1: "8.1 微分の基本概念",
  section11: "8.1.1 代数関数の微分記号",
  section12: "8.1.2 極限を使った微分",
  section2: "8.2 代数関数の微分の計算",
  section21: "8.2.1 微分の基本法則",
  section22: "8.2.2 二階以上の微分",
  summaryTitle: "要点まとめ",
  definitionTitle: "微分係数の定義",
  definitionBody: "微分は、関数の変化量と変数の変化量の比の極限です。小さな変化をhで表します。",
  notationTitle: "名称と記号",
  notationBody: "微分は同じ意味でいくつかの記号に表せます。",
  notationTable: [["関数", "微分"], ["f(x)", "f'(x)"], ["y=f(x)", "y' または dy/dx"]],
  pointFormula: "x=aでの微分",
  derivativeAtPoint: "点aでの微分は、y=f(x)上の点(a,f(a))における接線の傾きです。",
  interactiveTitle: "割線を接線へ近づける",
  interactiveBody: "hを0へ近づけましょう。二点が近づくほど赤い割線は接線へ近づきます。",
  hLabel: "点間距離 h",
  play: "再生",
  pause: "一時停止",
  secant: "割線",
  tangent: "接線",
  slope: "現在の傾き",
  svgLabel: "二点を結ぶ割線が接線へ近づく二次曲線",
  constantTitle: "A. 定数関数の微分",
  constantBody: "f(x)=cの値は変わらないので、微分は0です。",
  polynomialTitle: "B. 多項式の微分",
  polynomialBody: "正の整数乗では、指数を係数へ移して指数を1つ減らします。",
  powerRuleTitle: "べき乗の法則",
  powerRuleBody: "nを整数とします。",
  example: "例",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  question: "問題",
  solution: "解説",
  result: "答え",
  ruleSum: "和と差",
  ruleProduct: "積の法則",
  ruleQuotient: "商の法則",
  ruleChain: "連鎖率",
  ruleConstant: "定数倍",
  rulePower: "べき乗の法則",
  finalTitle: "最後のチャレンジ",
  reveal: "解説を見る",
  hide: "解説を閉じる",
  tipTitle: "ヒント",
  tips: ["根号や分数は先にべき乗へ変形します。", "積では一方だけを微分し、順番に切り替えます。", "商ではu'v−uv'をv²で割ります。", "連鎖率では外側と内側を識別して微分を掛けます。"],
  conclusion: "よくできました！極限としての傾きと速い微分法則を結び付けられました。",
};

const zhCN: T = {
  title: "代数函数导数的概念与性质",
  subtitle: "高中 · 微分 · 数学动画",
  greeting: "嗨，Numatik伙伴们！",
  intro: "导数帮助我们衡量变化有多快。它能描述瞬时速度、图像斜率和许多现实变化。让我们从差商极限走到快速求导法则。",
  section1: "8.1 导数的基本概念",
  section11: "8.1.1 代数函数导数的记号",
  section12: "8.1.2 利用极限求导",
  section2: "8.2 代数函数求导方法",
  section21: "8.2.1 基本求导性质",
  section22: "8.2.2 二阶及高阶导数",
  summaryTitle: "核心总结",
  definitionTitle: "导数定义",
  definitionBody: "导数是函数变化量与自变量变化量之比的极限。微小变化用h表示。",
  notationTitle: "名称与记号",
  notationBody: "导数可以用几种等价记号表示。",
  notationTable: [["函数", "导数"], ["f(x)", "f'(x)"], ["y=f(x)", "y' 或 dy/dx"]],
  pointFormula: "x=a处的导数",
  derivativeAtPoint: "在a处的导数是y=f(x)在(a,f(a))处切线的斜率。",
  interactiveTitle: "把割线变成切线",
  interactiveBody: "把h移向0。两个点越来越近时，红色割线就越来越接近切线。",
  hLabel: "点间距离h",
  play: "播放",
  pause: "暂停",
  secant: "割线",
  tangent: "切线",
  slope: "当前斜率",
  svgLabel: "二次曲线中两点形成割线并接近切线",
  constantTitle: "A. 常数函数的导数",
  constantBody: "若f(x)=c，函数值不变，所以导数为0。",
  polynomialTitle: "B. 多项式的导数",
  polynomialBody: "正整数次幂只需把指数移到系数位置，再把指数减1。",
  powerRuleTitle: "幂函数法则",
  powerRuleBody: "n为整数。",
  example: "例",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  question: "题目",
  solution: "解题过程",
  result: "结果",
  ruleSum: "和与差",
  ruleProduct: "乘积法则",
  ruleQuotient: "商法则",
  ruleChain: "链式法则",
  ruleConstant: "常数倍",
  rulePower: "幂函数法则",
  finalTitle: "最后挑战",
  reveal: "查看解答",
  hide: "收起解答",
  tipTitle: "技巧提示",
  tips: ["求导前先把根式和分数改写成幂。", "乘积求导时轮流对一个因式求导。", "商求导使用(u'v−uv')/v²。", "链式法则要先分辨外函数和内函数，再相乘。"],
  conclusion: "太棒了！你已经把极限斜率和快速求导法则联系起来。",
};

const ru: T = {
  title: "Понятие и свойства производных алгебраических функций",
  subtitle: "Старшая школа · Дифференциальное исчисление · Анимационный учебник",
  greeting: "Привет, друзья Numatik!",
  intro: "Производная помогает измерять скорость изменения. Она описывает мгновенную скорость, наклон графика и реальные процессы. Мы начнём с предела разностного отношения и перейдём к удобным правилам.",
  section1: "8.1 Основное понятие производной",
  section11: "8.1.1 Обозначения производной алгебраической функции",
  section12: "8.1.2 Нахождение производной через предел",
  section2: "8.2 Методы нахождения производных алгебраических функций",
  section21: "8.2.1 Основные свойства производной",
  section22: "8.2.2 Производные второго и более высоких порядков",
  summaryTitle: "Краткий итог",
  definitionTitle: "Определение производной",
  definitionBody: "Производная — предел отношения приращения функции к приращению переменной. Малое приращение обозначают h.",
  notationTitle: "Названия и обозначения",
  notationBody: "Производную можно записать несколькими равносильными символами.",
  notationTable: [["Функция", "Производная"], ["f(x)", "f'(x)"], ["y=f(x)", "y' или dy/dx"]],
  pointFormula: "Производная в точке x=a",
  derivativeAtPoint: "Производная в точке a равна угловому коэффициенту касательной к y=f(x) в точке (a,f(a)).",
  interactiveTitle: "Секущая приближается к касательной",
  interactiveBody: "Переместите h к нулю. Когда точки становятся ближе, красная секущая приближается к касательной.",
  hLabel: "Расстояние h",
  play: "Запустить",
  pause: "Пауза",
  secant: "секущая",
  tangent: "касательная",
  slope: "текущий наклон",
  svgLabel: "Квадратичная кривая с секущей и приближающейся касательной",
  constantTitle: "A. Производная константы",
  constantBody: "Если f(x)=c, её значение не меняется, поэтому производная равна нулю.",
  polynomialTitle: "B. Производная многочлена",
  polynomialBody: "Для положительной целой степени показатель переносится в коэффициент, а после этого уменьшается на единицу.",
  powerRuleTitle: "Правило степени",
  powerRuleBody: "Для целого n.",
  example: "Пример",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  question: "Задача",
  solution: "Решение",
  result: "Ответ",
  ruleSum: "Сумма и разность",
  ruleProduct: "Правило произведения",
  ruleQuotient: "Правило частного",
  ruleChain: "Правило цепочки",
  ruleConstant: "Произведение на константу",
  rulePower: "Правило степени",
  finalTitle: "Финальное задание",
  reveal: "Показать решение",
  hide: "Скрыть решение",
  tipTitle: "Советы",
  tips: ["Перед дифференцированием перепишите корни и дроби как степени.", "Для произведения дифференцируйте по очереди один множитель.", "Для частного используйте u'v−uv' над v².", "В правиле цепочки найдите внешнюю и внутреннюю функции и перемножьте их производные."],
  conclusion: "Отлично, друзья Numatik! Производная как наклон предела теперь связана с быстрыми правилами.",
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const Formula = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "violet" | "amber" | "pink" | "emerald" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    violet: "border-violet-300/20 bg-violet-300/[.07] text-violet-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    pink: "border-pink-300/20 bg-pink-300/[.07] text-pink-50",
    emerald: "border-emerald-300/20 bg-emerald-300/[.07] text-emerald-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center ${tones[tone]} sm:px-5`}><BlockMath math={math} /></div>;
};

const Heading = ({ number, title, children }: { number: string; title: string; children: ReactNode }) => (
  <div className="mb-5 flex items-start gap-4">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[.07] font-display text-sm font-black text-white">{number}</span>
    <div><h2 className="font-display text-2xl font-black text-white sm:text-3xl">{title}</h2><div className="mt-2 text-sm leading-7 text-slate-300">{children}</div></div>
  </div>
);

const ExampleCard = ({ number, level, title, formula, solution, children }: {
  number: number;
  level: string;
  title: string;
  formula: string;
  solution: string;
  children: ReactNode;
}) => (
  <article className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-slate-950/70">
    <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-300/15 font-black text-orange-200">{number}</span>
      <span className="rounded-full bg-amber-300/10 px-3 py-1 text-xs font-black text-amber-100">{level}</span>
      <h3 className="font-display text-base font-black text-white">{title}</h3>
    </div>
    <div className="grid gap-3 p-4 sm:p-5 md:grid-cols-[.82fr_1.18fr]">
      <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-4">
        <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200">{title}</p>
        <Formula math={formula} tone="amber" />
      </div>
      <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[.055] p-4">
        <p className="mb-3 text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{solution}</p>
        <div className="space-y-3 text-sm leading-7 text-slate-200">{children}</div>
      </div>
    </div>
  </article>
);

const SecantDiagram = ({ h, labels }: { h: number; labels: T }) => {
  const x1 = 150;
  const x2 = x1 + h * 92;
  const y1 = 210 - x1 * x1 / 180;
  const y2 = 210 - x2 * x2 / 180;
  const slope = (y2 - y1) / (x2 - x1);
  return (
    <svg viewBox="0 0 520 300" role="img" aria-label={labels.svgLabel} className="mx-auto block h-auto w-full max-w-xl">
      <defs>
        <pattern id="derivative-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#64748b" strokeOpacity=".22" /></pattern>
        <marker id="derivative-arrow" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9Z" fill="#f472b6" /></marker>
      </defs>
      <rect x="25" y="25" width="470" height="250" rx="18" fill="url(#derivative-grid)" />
      <path d="M60 238Q260 22 460 238" fill="none" stroke="#67e8f9" strokeWidth="5" strokeLinecap="round" />
      <line x1={x1 - 30} y1={y1 - slope * 30} x2={x2 + 40} y2={y2 + slope * 40} stroke="#f472b6" strokeWidth="4" markerEnd="url(#derivative-arrow)" />
      <circle cx={x1} cy={y1} r="7" fill="#fde68a" stroke="#fff" strokeWidth="2" />
      <circle cx={x2} cy={y2} r="7" fill="#fb7185" stroke="#fff" strokeWidth="2" />
      <text x="35" y="287" fill="#cbd5e1" fontSize="12">x</text>
      <text x="36" y="38" fill="#cbd5e1" fontSize="12">y</text>
      <text x="245" y="286" fill="#f9a8d4" fontSize="12" textAnchor="middle">{labels.secant} → {labels.tangent}</text>
    </svg>
  );
};

const SmaKonsepSifatTurunanAljabarPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [h, setH] = useState(0.72);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setH((current) => {
        if (current <= 0.05) {
          setPlaying(false);
          return 0.05;
        }
        return Math.max(0.05, current * 0.74);
      });
    }, 500);
    return () => window.clearInterval(timer);
  }, [playing]);

  const toggleReveal = (index: number) => {
    playPopSound();
    setRevealed((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  };

  const slope = 2 * (2 - h);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes derivative-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-8px) rotate(1deg)}}
        .derivative-float{animation:derivative-float 4.2s ease-in-out infinite}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/turunan-fungsi" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-7 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subtitle}</div>
              <p className="mb-2 text-sm font-black text-amber-200">{t.greeting}</p>
              <h1 className="max-w-3xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>
            </div>
            <div className="derivative-float mx-auto w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-950/40 p-4">
              <svg viewBox="0 0 420 260" role="img" aria-label={t.svgLabel} className="w-full">
                <defs><pattern id="hero-derivative-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#94a3b8" strokeOpacity=".16" /></pattern></defs>
                <rect x="20" y="15" width="380" height="220" rx="18" fill="url(#hero-derivative-grid)" />
                <line x1="35" y1="205" x2="390" y2="205" stroke="#cbd5e1" /><line x1="65" y1="220" x2="65" y2="25" stroke="#cbd5e1" />
                <path d="M65 184Q210 25 370 185" fill="none" stroke="#67e8f9" strokeWidth="6" />
                <circle cx="210" cy="95" r="8" fill="#fde68a" stroke="#fff" strokeWidth="2" />
                <line x1="120" y1="155" x2="300" y2="35" stroke="#f472b6" strokeWidth="4" />
              </svg>
            </div>
          </div>
        </header>

        <section>
          <Heading number="01" title={t.section1}>{t.summaryTitle}</Heading>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-[1.8rem] border border-cyan-300/20 bg-cyan-300/[.06] p-5">
              <h3 className="font-display text-lg font-black text-cyan-100">{t.definitionTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{t.definitionBody}</p>
              <Formula math="f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}" />
            </div>
            <div className="rounded-[1.8rem] border border-violet-300/20 bg-violet-300/[.06] p-5">
              <h3 className="font-display text-lg font-black text-violet-100">{t.pointFormula}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{t.derivativeAtPoint}</p>
              <Formula math="f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}" tone="violet" />
              <Formula math="f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}" tone="pink" />
            </div>
          </div>
        </section>

        <section>
          <Heading number="02" title={t.section11}>{t.notationBody}</Heading>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.8rem] border border-emerald-300/20 bg-emerald-300/[.06] p-5">
              <h3 className="font-bold text-emerald-100">{t.notationTitle}</h3>
              <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full min-w-[300px] border-collapse text-sm">
                  <thead><tr>{t.notationTable[0].map((cell) => <th key={cell} className="border-b border-white/10 bg-white/[.04] px-4 py-3 text-left text-cyan-100">{cell}</th>)}</tr></thead>
                  <tbody>{t.notationTable.slice(1).map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell} className="border-b border-white/5 px-4 py-3 text-slate-200">{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
            </div>
            <div className="rounded-[1.8rem] border border-pink-300/20 bg-pink-300/[.06] p-5">
              <h3 className="font-bold text-pink-100">{t.section12}</h3>
              <Formula math="\Delta y=f(x+h)-f(x)" tone="pink" />
              <Formula math="\frac{\Delta y}{h}=\frac{f(x+h)-f(x)}{h}" tone="violet" />
              <p className="mt-3 text-sm leading-7 text-slate-300">{t.interactiveBody}</p>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-5 lg:grid-cols-[.82fr_1.18fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.interactiveTitle}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{t.interactiveBody}</p>
              <label className="mt-5 block text-sm text-slate-200" htmlFor="derivative-h">
                {t.hLabel}: <strong className="text-fuchsia-200">{h.toFixed(2)}</strong>
                <input id="derivative-h" aria-label={t.hLabel} type="range" min="5" max="72" value={Math.round(h * 100)} onChange={(event) => { setPlaying(false); setH(Number(event.target.value) / 100); }} className="mt-2 w-full accent-fuchsia-300" />
              </label>
              <button type="button" onClick={() => { playPopSound(); setH(0.72); setPlaying((current) => !current); }} className="mt-4 rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm font-bold text-amber-100">
                {playing ? <Pause className="mr-1 inline h-4 w-4" /> : <Play className="mr-1 inline h-4 w-4" />}{playing ? t.pause : t.play}
              </button>
              <p className="mt-3 text-sm text-cyan-100">{t.slope}: <InlineMath math={String.raw`\frac{f(2+h)-f(2)}h\approx${slope.toFixed(2)}`} /></p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3"><SecantDiagram h={h} labels={t} /></div>
          </div>
        </section>

        <section>
          <Heading number="03" title={t.section12}>Proses pembuktian dari definisi limit.</Heading>
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-[1.8rem] border border-cyan-300/20 bg-cyan-300/[.06] p-5">
              <h3 className="font-display text-lg font-black text-cyan-100">{t.constantTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{t.constantBody}</p>
              <Formula math="\begin{aligned}f'(x)&=\lim_{h\to0}\frac{c-c}{h}\\&=\lim_{h\to0}0=0\end{aligned}" />
            </article>
            <article className="rounded-[1.8rem] border border-violet-300/20 bg-violet-300/[.06] p-5">
              <h3 className="font-display text-lg font-black text-violet-100">{t.polynomialTitle}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{t.polynomialBody}</p>
              <Formula math="\frac d{dx}(x^n)=nx^{n-1}" tone="violet" />
            </article>
          </div>

          <div className="mt-5 space-y-5">
            <ExampleCard number={1} level={t.easy} title="Turunan fungsi linear" formula="f(x)=3x+5" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\lim_{h\to0}\frac{[3(x+h)+5]-[3x+5]}h\\&=\lim_{h\to0}\frac{3h}h\\&=3\end{aligned}" tone="cyan" />
            </ExampleCard>
            <ExampleCard number={2} level={t.easy} title="Turunan kuadrat" formula="f(x)=x^2" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\lim_{h\to0}\frac{(x+h)^2-x^2}h\\&=\lim_{h\to0}(2x+h)=2x\end{aligned}" tone="cyan" />
            </ExampleCard>
            <ExampleCard number={3} level={t.easy} title="Turunan polinomial" formula="f(x)=x^3+12x" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\lim_{h\to0}\frac{[(x+h)^3+12(x+h)]-[x^3+12x]}h\\&=3x^2+12\end{aligned}" tone="cyan" />
            </ExampleCard>
            <ExampleCard number={4} level={t.medium} title="Turunan polinomial majemuk" formula="f(x)=4x^3-3x+2" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=4(3x^2)-3(1)+0\\&=12x^2-3\end{aligned}" tone="violet" />
            </ExampleCard>
            <ExampleCard number={5} level={t.medium} title="Turunan fungsi rasional" formula="f(x)=\frac1{x+3}" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\lim_{h\to0}\frac{\frac1{x+h+3}-\frac1{x+3}}h\\&=-\frac1{(x+3)^2}\end{aligned}" tone="violet" />
            </ExampleCard>
            <ExampleCard number={6} level={t.hard} title="Turunan bentuk akar" formula="f(x)=\sqrt{x+2}" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\lim_{h\to0}\frac{\sqrt{x+h+2}-\sqrt{x+2}}h\\&=\frac1{2\sqrt{x+2}}\end{aligned}" tone="pink" />
            </ExampleCard>
          </div>
        </section>

        <section>
          <Heading number="04" title={t.section2}>Gunakan aturan turunan untuk menghindari limit berulang.</Heading>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[.06] p-4"><p className="text-xs font-black text-cyan-200">{t.ruleConstant}</p><Formula math="\frac d{dx}[kf(x)]=k f'(x)" tone="cyan" /></div>
            <div className="rounded-2xl border border-violet-300/20 bg-violet-300/[.06] p-4"><p className="text-xs font-black text-violet-200">{t.ruleSum}</p><Formula math="\frac d{dx}[f\pm g]=f'\pm g'" tone="violet" /></div>
            <div className="rounded-2xl border border-pink-300/20 bg-pink-300/[.06] p-4"><p className="text-xs font-black text-pink-200">{t.rulePower}</p><Formula math="\frac d{dx}(x^n)=nx^{n-1}" tone="pink" /></div>
            <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-4"><p className="text-xs font-black text-amber-200">{t.ruleProduct}</p><Formula math="\frac d{dx}(uv)=u'v+uv'" tone="amber" /></div>
            <div className="rounded-2xl border border-orange-300/20 bg-orange-300/[.06] p-4"><p className="text-xs font-black text-orange-200">{t.ruleQuotient}</p><Formula math="\frac d{dx}\left(\frac uv\right)=\frac{u'v-uv'}{v^2}" tone="amber" /></div>
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[.06] p-4"><p className="text-xs font-black text-emerald-200">{t.ruleChain}</p><Formula math="\frac d{dx}f(g(x))=f'(g(x))g'(x)" tone="emerald" /></div>
          </div>

          <div className="mt-5 space-y-5">
            <ExampleCard number={7} level={t.easy} title="Kelipatan konstanta" formula="f(x)=7x^4" solution={t.solution}>
              <Formula math="f'(x)=7(4x^3)=28x^3" tone="cyan" />
            </ExampleCard>
            <ExampleCard number={8} level={t.easy} title="Jumlah dan selisih" formula="f(x)=3x^5-2x^2+8" solution={t.solution}>
              <Formula math="f'(x)=15x^4-4x" tone="cyan" />
            </ExampleCard>
            <ExampleCard number={9} level={t.medium} title="Pangkat negatif dan pecahan" formula="f(x)=\frac2{x^3}+4\sqrt{x}" solution={t.solution}>
              <Formula math="f'(x)=2(-3x^{-4})+4\left(\frac1{2\sqrt{x}}\right)=-\frac6{x^4}+\frac2{\sqrt{x}}" tone="violet" />
            </ExampleCard>
            <ExampleCard number={10} level={t.medium} title="Aturan perkalian" formula="f(x)= (2x^2+3)(x^3-5)" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=(4x)(x^3-5)+(2x^2+3)(3x^2)\\&=10x^4+9x^2-20x\end{aligned}" tone="amber" />
            </ExampleCard>
            <ExampleCard number={11} level={t.medium} title="Aturan perkalian dengan akar" formula="f(x)=\sqrt{x}(x^2+1)" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\frac1{2\sqrt{x}}(x^2+1)+\sqrt{x}(2x)\\&=\frac{5x^2+1}{2\sqrt{x}}\end{aligned}" tone="amber" />
            </ExampleCard>
            <ExampleCard number={12} level={t.hard} title="Aturan pembagian" formula="f(x)=\frac{3x^2+5}{x-2}" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\frac{6x(x-2)-(3x^2+5)}{(x-2)^2}\\&=\frac{3x^2-12x-5}{(x-2)^2}\end{aligned}" tone="pink" />
            </ExampleCard>
            <ExampleCard number={13} level={t.hard} title="Aturan pembagian rasional" formula="f(x)=\frac{x^2+2x-3}{x+1}" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=\frac{(2x+2)(x+1)-(x^2+2x-3)}{(x+1)^2}\\&=\frac{x^2+2x+5}{(x+1)^2}\end{aligned}" tone="pink" />
            </ExampleCard>
            <ExampleCard number={14} level={t.medium} title="Aturan rantai" formula="f(x)= (3x^2-4x+1)^5" solution={t.solution}>
              <Formula math="\begin{aligned}f'(x)&=5(3x^2-4x+1)^4(6x-4)\end{aligned}" tone="emerald" />
            </ExampleCard>
            <ExampleCard number={15} level={t.hard} title="Rantai pada akar" formula="f(x)=\sqrt{2x^3-5x+1}" solution={t.solution}>
              <Formula math="f'(x)=\frac{6x^2-5}{2\sqrt{2x^3-5x+1}}" tone="emerald" />
            </ExampleCard>
          </div>
        </section>

        <section>
          <Heading number="05" title={t.section22}>{t.section22}</Heading>
          <div className="grid gap-4 lg:grid-cols-[.75fr_1.25fr]">
            <div className="rounded-[1.8rem] border border-violet-300/20 bg-violet-300/[.06] p-5">
              <Formula math="f'(x)=\frac{dy}{dx}" tone="violet" />
              <Formula math="f''(x)=\frac{d}{dx}\left(\frac{dy}{dx}\right)=\frac{d^2y}{dx^2}" tone="pink" />
              <p className="mt-3 text-sm leading-7 text-slate-300">Turunan ketiga diperoleh dari menurunkan turunan kedua, lalu prosesnya dapat dilanjutkan ke tingkat yang lebih tinggi.</p>
            </div>
            <div className="space-y-4">
              <ExampleCard number={16} level={t.medium} title="Turunan tingkat tinggi polinomial" formula="f(x)=2x^4-5x^3+x" solution={t.solution}>
                <Formula math="\begin{aligned}f'(x)&=8x^3-15x^2+1\\f''(x)&=24x^2-30x\\f'''(x)&=48x-30\end{aligned}" tone="violet" />
              </ExampleCard>
              <ExampleCard number={17} level={t.hard} title="Menentukan turunan ke-n" formula="f(x)=3x^5-2x^3+x" solution={t.solution}>
                <Formula math="\begin{aligned}f'(x)&=15x^4-6x^2+1\\f''(x)&=60x^3-12x\\f'''(x)&=180x^2-12\\f^{(4)}(x)&=360x\end{aligned}" tone="pink" />
              </ExampleCard>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="font-display text-2xl font-black text-amber-100">{t.finalTitle}</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {[
              { level: t.easy, formula: "f(x)=5x^3-4x+7", answer: "f'(x)=15x^2-4" },
              { level: t.medium, formula: "f(x)=\\frac{x^2-3x+2}{x+1}", answer: "f'(x)=\\frac{x^2+2x-5}{(x+1)^2}" },
              { level: t.hard, formula: "f(x)=\\left(2x^2-3x+1\\right)^4", answer: "f'(x)=4(2x^2-3x+1)^3(4x-3)" },
            ].map((item, index) => {
              const isOpen = revealed.includes(index);
              return (
                <article key={item.level} className={`rounded-2xl border p-4 ${index === 0 ? "border-emerald-300/20 bg-emerald-300/[.06]" : index === 1 ? "border-amber-300/20 bg-amber-300/[.06]" : "border-pink-300/20 bg-pink-300/[.06]"}`}>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white">{item.level}</span>
                  <Formula math={item.formula} tone={index === 0 ? "emerald" : index === 1 ? "amber" : "pink"} />
                  <button type="button" onClick={() => toggleReveal(index)} aria-expanded={isOpen} className="mt-3 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm font-bold text-white">
                    {isOpen ? t.hide : t.reveal} <ChevronRight className={`inline h-4 w-4 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                  </button>
                  {isOpen && <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/70 p-3"><Formula math={item.answer} tone="cyan" /></div>}
                </article>
              );
            })}
          </div>
          <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-cyan-300/[.06] p-5">
            <h3 className="flex items-center gap-2 font-display text-lg font-black text-cyan-100"><Lightbulb className="h-5 w-5" />{t.tipTitle}</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {t.tips.map((tip, index) => (
                <div key={tip} className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm leading-6 text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-300/15 text-xs font-black text-emerald-200"><Check className="h-4 w-4" /></span>{tip}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-bold text-fuchsia-100"><Sparkles className="h-4 w-4" />{t.conclusion}</p>
        </section>
      </main>
    </div>
  );
};

export default SmaKonsepSifatTurunanAljabarPage;
