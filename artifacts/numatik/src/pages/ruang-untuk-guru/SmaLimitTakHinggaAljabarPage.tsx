import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, Check, Lightbulb, Pause, Play, Rocket, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Limit Fungsi Tak Hingga",
  subtitle: "SMA · Limit Fungsi · x menuju tak hingga",
  greeting: "Hai, Sobat Numatik!",
  intro: "Saat x melesat menuju tak hingga, kita tidak menghitung satu nilai yang sangat besar. Kita mengamati tujuan akhir dari fungsi. Untuk fungsi rasional, cukup perhatikan suku dengan pangkat tertinggi.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Tiga aturan pangkat tertinggi menentukan hasil limit rasional saat x→±∞: pangkat penyebut lebih besar, pangkat sama, atau pangkat pembilang lebih besar.",
  formulaTitle: "Tiga Rumus Utama",
  formulaLow: "Pangkat pembilang lebih rendah",
  formulaEqual: "Pangkat pembilang dan penyebut sama",
  formulaHigh: "Pangkat pembilang lebih tinggi",
  ruleLow: "Hasil limit sama dengan nol.",
  ruleEqual: "Hasil limit adalah perbandingan koefisien pangkat tertinggi.",
  ruleHigh: "Hasil limit bergantung pada tanda koefisien utama dan pangkat tertingginya.",
  stepTitle: "Cara Cepat Membaca Soal",
  step1: "Cari pangkat tertinggi pembilang.",
  step2: "Cari pangkat tertinggi penyebut.",
  step3: "Bandingkan pangkat lalu pilih satu dari tiga rumus.",
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  question: "Soal",
  solution: "Pembahasan",
  result: "Hasil",
  exampleLow: "Pangkat penyebut lebih tinggi",
  exampleEqual: "Pangkat pembilang dan penyebut sama",
  exampleHigh: "Pangkat pembilang lebih tinggi",
  labTitle: "Laboratorium Pangkat Tertinggi",
  labIntro: "Geser pangkat pembilang dan penyebut untuk melihat perubahan hasil.",
  run: "Putar animasi",
  pause: "Jeda",
  numeratorPower: "Pangkat pembilang",
  denominatorPower: "Pangkat penyebut",
  currentResult: "Prediksi hasil",
  resultZero: "Limit menuju 0",
  resultRatio: "Limit berupa rasio koefisien utama",
  resultInfinity: "Limit menuju +∞ atau −∞",
  svgLabel: "Roket fungsi melaju menuju tak hingga sambil melihat pangkat tertinggi.",
  tipTitle: "Tips & trik",
  tips: [
    "Saat x→−∞, tanda pada pangkat ganjil tetap diperhatikan.",
    "Untuk bentuk akar, keluarkan |x| berdasarkan arah tak hingga.",
    "Faktor pangkat tertinggi pada pembilang maupun penyebut.",
    "Jawab +∞ atau −∞ hanya jika ekspresinya memang tidak terbatas.",
  ],
};

type T = typeof id;
const en: T = {
  title: "Limits at Infinity",
  subtitle: "High School · Limits · x approaches infinity",
  greeting: "Hi, Numatik friends!",
  intro: "When x rockets toward infinity, we do not calculate a single gigantic value. We observe the function's final destination. For rational functions, the highest powers tell the whole story.",
  summaryTitle: "Key Summary",
  summary: "Three highest-power rules determine the limit of rational functions as x→±∞: denominator degree higher, equal degrees, or numerator degree higher.",
  formulaTitle: "Three Main Rules",
  formulaLow: "Numerator degree is lower",
  formulaEqual: "Numerator and denominator degrees are equal",
  formulaHigh: "Numerator degree is higher",
  ruleLow: "The limit is zero.",
  ruleEqual: "The limit is the ratio of leading coefficients.",
  ruleHigh: "The sign depends on the leading coefficient and highest power.",
  stepTitle: "A Quick Way to Read a Problem",
  step1: "Find the numerator's highest power.",
  step2: "Find the denominator's highest power.",
  step3: "Compare them and choose one of the three rules.",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  question: "Problem",
  solution: "Worked solution",
  result: "Result",
  exampleLow: "Denominator degree is higher",
  exampleEqual: "Degrees are equal",
  exampleHigh: "Numerator degree is higher",
  labTitle: "Highest-Power Laboratory",
  labIntro: "Move the numerator and denominator degrees to see how the result changes.",
  run: "Play animation",
  pause: "Pause",
  numeratorPower: "Numerator degree",
  denominatorPower: "Denominator degree",
  currentResult: "Predicted result",
  resultZero: "Limit approaches 0",
  resultRatio: "Limit is the ratio of leading coefficients",
  resultInfinity: "Limit approaches +∞ or −∞",
  svgLabel: "A function rocket travels toward infinity while reading the highest powers.",
  tipTitle: "Tips & tricks",
  tips: [
    "For x→−∞, keep track of signs in odd powers.",
    "For radical forms, use |x| according to the direction.",
    "Factor out the highest power in both numerator and denominator.",
    "Write +∞ or −∞ only when the expression truly grows without bound.",
  ],
};
const msMY: T = {
  title: "Had Fungsi Menuju Ketakterhinggaan",
  subtitle: "Sekolah Menengah · Had Fungsi · x menuju tak terhingga",
  greeting: "Hai, Sobat Numatik!",
  intro: "Apabila x menuju ketakterhinggaan, kita tidak menghitung satu nilai yang sangat besar. Kita melihat destinasi akhir fungsi. Untuk fungsi rasional, kuasa tertinggi memberi jawapan.",
  summaryTitle: "Ringkasan Intisari",
  summary: "Tiga hukum kuasa tertinggi menentukan had fungsi rasional apabila x→±∞: kuasa penyebut lebih tinggi, kuasa sama atau kuasa pembilang lebih tinggi.",
  formulaTitle: "Tiga Rumus Utama",
  formulaLow: "Kuasa pembilang lebih rendah",
  formulaEqual: "Kuasa pembilang dan penyebut sama",
  formulaHigh: "Kuasa pembilang lebih tinggi",
  ruleLow: "Nilai had ialah sifar.",
  ruleEqual: "Had ialah nisbah pekali kuasa tertinggi.",
  ruleHigh: "Tanda bergantung pada pekali utama dan kuasa tertinggi.",
  stepTitle: "Cara Pantas Membaca Soalan",
  step1: "Cari kuasa tertinggi pembilang.",
  step2: "Cari kuasa tertinggi penyebut.",
  step3: "Bandingkan kuasa, kemudian pilih salah satu daripada tiga rumus.",
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  question: "Soalan",
  solution: "Penyelesaian",
  result: "Hasil",
  exampleLow: "Kuasa penyebut lebih tinggi",
  exampleEqual: "Kuasa pembilang dan penyebut sama",
  exampleHigh: "Kuasa pembilang lebih tinggi",
  labTitle: "Makmal Kuasa Tertinggi",
  labIntro: "Gerakkan kuasa pembilang dan penyebut untuk melihat hasilnya.",
  run: "Main animasi",
  pause: "Jeda",
  numeratorPower: "Kuasa pembilang",
  denominatorPower: "Kuasa penyebut",
  currentResult: "Ramalan hasil",
  resultZero: "Had menuju 0",
  resultRatio: "Had ialah nisbah pekali utama",
  resultInfinity: "Had menuju +∞ atau −∞",
  svgLabel: "Roket fungsi menuju ketakterhinggaan sambil membaca kuasa tertinggi.",
  tipTitle: "Petua & helah",
  tips: ["Untuk x→−∞, periksa tanda kuasa ganjil.", "Untuk bentuk punca, gunakan |x| mengikut arah.", "Keluarkan kuasa tertinggi pada pembilang dan penyebut.", "Tuliskan +∞ atau −∞ hanya jika nilai benar-benar tidak terbatas."],
};
const ja: T = {
  title: "無限大での関数の極限",
  subtitle: "高校 · 関数の極限 · xが無限大へ",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "xが無限大へ進むとき、巨大な値そのものを計算するのではなく、関数が最終的に近づく先を見ます。有理関数では最高次数が答えを決めます。",
  summaryTitle: "要点まとめ",
  summary: "x→±∞での有理関数は、分母の次数が大きい、次数が等しい、分子の次数が大きいという三つの規則で決まります。",
  formulaTitle: "三つの基本ルール",
  formulaLow: "分子の次数が低い",
  formulaEqual: "分子と分母の次数が等しい",
  formulaHigh: "分子の次数が高い",
  ruleLow: "極限は0です。",
  ruleEqual: "最高次数の係数の比が極限です。",
  ruleHigh: "最高次数と先頭係数の符号で決まります。",
  stepTitle: "問題を見る早道",
  step1: "分子の最高次数を探す。",
  step2: "分母の最高次数を探す。",
  step3: "次数を比べて、三つのルールから選ぶ。",
  easy: "基本",
  medium: "標準",
  hard: "発展",
  question: "問題",
  solution: "解説",
  result: "答え",
  exampleLow: "分母の次数が高い",
  exampleEqual: "次数が等しい",
  exampleHigh: "分子の次数が高い",
  labTitle: "最高次数ラボ",
  labIntro: "分子と分母の次数を動かして結果の変化を見ましょう。",
  run: "再生",
  pause: "一時停止",
  numeratorPower: "分子の次数",
  denominatorPower: "分母の次数",
  currentResult: "予想される結果",
  resultZero: "極限は0へ向かう",
  resultRatio: "極限は先頭係数の比",
  resultInfinity: "極限は+∞または−∞へ向かう",
  svgLabel: "関数のロケットが無限大へ進むと最高次数を読み取ります。",
  tipTitle: "コツ",
  tips: ["x→−∞では奇数次数の符号に注意します。", "根号では方向に応じて|x|を使います。", "分子と分母から最高次数をくくり出します。", "本当に限りなく大きくなる場合だけ+∞または−∞と書きます。"],
};
const zhCN: T = {
  title: "函数在无穷远处的极限",
  subtitle: "高中 · 函数极限 · x趋向无穷",
  greeting: "嗨，Numatik伙伴们！",
  intro: "当x冲向无穷时，我们不计算某个巨大的单值，而是观察函数最终趋向哪里。对于有理函数，最高次项决定结果。",
  summaryTitle: "核心总结",
  summary: "当x→±∞时，有理函数有三条最高次项规则：分母次数更高、次数相同或分子次数更高。",
  formulaTitle: "三条主要规则",
  formulaLow: "分子次数更低",
  formulaEqual: "分子和分母次数相同",
  formulaHigh: "分子次数更高",
  ruleLow: "极限为0。",
  ruleEqual: "极限等于最高次项系数之比。",
  ruleHigh: "符号由最高次项系数和次数决定。",
  stepTitle: "快速读题步骤",
  step1: "找到分子的最高次数。",
  step2: "找到分母的最高次数。",
  step3: "比较次数，并选择三条规则之一。",
  easy: "简单",
  medium: "中等",
  hard: "困难",
  question: "题目",
  solution: "解题过程",
  result: "结果",
  exampleLow: "分母次数更高",
  exampleEqual: "次数相同",
  exampleHigh: "分子次数更高",
  labTitle: "最高次项实验室",
  labIntro: "移动分子和分母次数，观察结果变化。",
  run: "播放动画",
  pause: "暂停",
  numeratorPower: "分子次数",
  denominatorPower: "分母次数",
  currentResult: "预测结果",
  resultZero: "极限趋向0",
  resultRatio: "极限是最高次项系数之比",
  resultInfinity: "极限趋向+∞或−∞",
  svgLabel: "函数火箭飞向无穷，同时读取最高次数。",
  tipTitle: "技巧提示",
  tips: ["当x→−∞时，注意奇次幂的符号。", "含根号时，根据方向使用|x|。", "在分子和分母中提出最高次幂。", "只有表达式真正无限增大或减小时才写+∞或−∞。"],
};
const ru: T = {
  title: "Пределы функций на бесконечности",
  subtitle: "Старшая школа · Пределы · x стремится к бесконечности",
  greeting: "Привет, друзья Numatik!",
  intro: "Когда x устремляется к бесконечности, мы не вычисляем одно огромное значение. Мы определяем конечную цель функции. Для рациональной функции всё решают старшие степени.",
  summaryTitle: "Краткий итог",
  summary: "При x→±∞ для рациональной функции применяют три правила: степень знаменателя выше, степени равны или степень числителя выше.",
  formulaTitle: "Три основных правила",
  formulaLow: "Степень числителя ниже",
  formulaEqual: "Степени числителя и знаменателя равны",
  formulaHigh: "Степень числителя выше",
  ruleLow: "Предел равен нулю.",
  ruleEqual: "Предел равен отношению старших коэффициентов.",
  ruleHigh: "Знак зависит от старшего коэффициента и наибольшей степени.",
  stepTitle: "Быстрый способ прочитать задачу",
  step1: "Найдите наибольшую степень числителя.",
  step2: "Найдите наибольшую степень знаменателя.",
  step3: "Сравните степени и выберите одно из трёх правил.",
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  question: "Задача",
  solution: "Решение",
  result: "Ответ",
  exampleLow: "Степень знаменателя выше",
  exampleEqual: "Степени равны",
  exampleHigh: "Степень числителя выше",
  labTitle: "Лаборатория старших степеней",
  labIntro: "Меняйте степени числителя и знаменателя и наблюдайте за результатом.",
  run: "Запустить анимацию",
  pause: "Пауза",
  numeratorPower: "Степень числителя",
  denominatorPower: "Степень знаменателя",
  currentResult: "Предполагаемый результат",
  resultZero: "Предел стремится к 0",
  resultRatio: "Предел равен отношению старших коэффициентов",
  resultInfinity: "Предел стремится к +∞ или −∞",
  svgLabel: "Ракета функции летит к бесконечности и считывает старшие степени.",
  tipTitle: "Советы",
  tips: ["При x→−∞ учитывайте знаки нечетных степеней.", "Для корней используйте |x| в зависимости от направления.", "Вынесите старшую степень из числителя и знаменателя.", "Пишите +∞ или −∞ только при действительном неограниченном росте."],
};

const translations = { id, en, "ms-MY": msMY, ja, "zh-CN": zhCN, ru } satisfies Record<Language, T>;

const Formula = ({ math, tone = "cyan" }: { math: string; tone?: "cyan" | "violet" | "amber" | "pink" }) => {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-50",
    violet: "border-violet-300/20 bg-violet-300/[.07] text-violet-50",
    amber: "border-amber-300/20 bg-amber-300/[.07] text-amber-50",
    pink: "border-pink-300/20 bg-pink-300/[.07] text-pink-50",
  };
  return <div className={`overflow-x-auto rounded-2xl border px-3 py-3 text-center ${tones[tone]} sm:px-5`}><BlockMath math={math} /></div>;
};

const ExampleCard = ({ level, title, problem, solution, result, formula, children }: {
  level: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  formula: string;
  children: ReactNode;
}) => (
  <article className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-slate-950/70">
    <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
      <span className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-black text-amber-100">{level}</span>
      <h3 className="font-display text-base font-black text-white">{title}</h3>
    </div>
    <div className="grid gap-3 p-4 sm:p-5 md:grid-cols-[.82fr_1.18fr]">
      <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-4">
        <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200">{problem}</p>
        <Formula math={formula} tone="amber" />
      </div>
      <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[.055] p-4">
        <p className="mb-3 text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{solution}</p>
        <div className="space-y-3 text-sm leading-7 text-slate-200">{children}</div>
      </div>
    </div>
  </article>
);

const InfinityRocketSvg = ({ label }: { label: string }) => (
  <svg viewBox="0 0 520 280" role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-xl">
    <defs>
      <linearGradient id="infinity-sky" x1="0" x2="1"><stop stopColor="#08243a" /><stop offset="1" stopColor="#4c1d58" /></linearGradient>
      <marker id="infinity-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fbbf24" /></marker>
    </defs>
    <rect x="20" y="20" width="480" height="240" rx="24" fill="url(#infinity-sky)" stroke="#67e8f9" strokeOpacity=".25" />
    {[70, 130, 190, 250, 310, 370, 430].map((x, i) => <circle key={x} cx={x} cy={62 + (i % 3) * 38} r="3" fill="#fff" opacity={0.7 - i * 0.05} />)}
    <path d="M90 190Q250 82 430 190" fill="none" stroke="#67e8f9" strokeWidth="5" markerEnd="url(#infinity-arrow)" />
    <g transform="translate(210 112) rotate(-12)">
      <path d="M0 15Q28 -22 58 15L48 48H10Z" fill="#f472b6" stroke="#fff" strokeWidth="2" />
      <circle cx="29" cy="23" r="8" fill="#67e8f9" />
      <path d="M12 48L2 72H24Z" fill="#fbbf24" /><path d="M46 48L56 72H34Z" fill="#fbbf24" />
    </g>
    <text x="260" y="238" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="900">m = n ? · m &lt; n ? · m &gt; n ?</text>
  </svg>
);

const SmaLimitTakHinggaAljabarPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [numeratorPower, setNumeratorPower] = useState(2);
  const [denominatorPower, setDenominatorPower] = useState(2);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setNumeratorPower((n) => (n >= 5 ? 1 : n + 1));
    }, 900);
    return () => window.clearInterval(timer);
  }, [playing]);

  const compareResult = numeratorPower < denominatorPower
    ? t.resultZero
    : numeratorPower === denominatorPower
      ? t.resultRatio
      : t.resultInfinity;

  const formula =
    numeratorPower < denominatorPower
      ? String.raw`\lim_{x\to\infty}\frac{a_mx^m+b}{c_nx^n+d}=0,\quad m<n`
      : numeratorPower === denominatorPower
        ? String.raw`\lim_{x\to\infty}\frac{a_mx^m+b}{c_mx^m+d}=\frac{a_m}{c_m}`
        : String.raw`\lim_{x\to\pm\infty}\frac{a_mx^m+b}{c_nx^n+d}=\begin{cases}
+\infty,&a_m/c_n>0\\
-\infty,&a_m/c_n<0
\end{cases},\quad m>n`;

  const chooseExample = () => {
    playPopSound();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes infinity-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-8px) rotate(1deg)}}
        @keyframes infinity-slide{from{transform:translateX(-10px);opacity:.25}to{transform:translateX(0);opacity:1}}
        .infinity-float{animation:infinity-float 4.2s ease-in-out infinite}
        .infinity-slide{animation:infinity-slide .45s ease-out both}
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>
      <PageNavigation prevPath="/ruang-untuk-guru/sma/buku-animasi/limit-fungsi" />
      <main className="relative z-10 mx-auto w-full max-w-6xl space-y-7 px-4 pb-24 pt-8 sm:px-7 sm:pt-12">
        <header className="relative overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[linear-gradient(125deg,#08243a,#181735_55%,#4b1e48)] px-5 py-8 shadow-2xl sm:px-9 sm:py-11">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-cyan-100/10" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="mb-5 inline-flex rounded-full border border-cyan-200/25 bg-cyan-200/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.2em] text-cyan-100">{t.subtitle}</div>
              <p className="mb-2 text-sm font-black text-amber-200">{t.greeting}</p>
              <h1 className="max-w-3xl font-display text-3xl font-black leading-tight text-white sm:text-5xl">{t.title}</h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">{t.intro}</p>
              <div className="mt-5 rounded-2xl border border-amber-200/20 bg-amber-300/[.08] p-4">
                <p className="text-xs font-black uppercase tracking-wider text-amber-200">{t.summaryTitle}</p>
                <p className="mt-2 text-sm leading-6 text-amber-50">{t.summary}</p>
              </div>
            </div>
            <div className="infinity-float mx-auto w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-950/40 p-4">
              <InfinityRocketSvg label={t.svgLabel} />
            </div>
          </div>
        </header>

        <section>
          <h2 className="mb-5 flex items-center gap-3 font-display text-2xl font-black text-cyan-100"><Sparkles className="h-6 w-6" />{t.formulaTitle}</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            <article className="rounded-[1.8rem] border border-cyan-300/20 bg-cyan-300/[.06] p-5">
              <p className="text-xs font-black uppercase tracking-[.16em] text-cyan-200">1 · m &lt; n</p>
              <h3 className="mt-2 font-display text-lg font-black text-white">{t.formulaLow}</h3>
              <Formula math="\lim_{x\to\pm\infty}\frac{a_mx^m+\cdots}{b_nx^n+\cdots}=0" />
              <p className="mt-3 text-sm leading-6 text-slate-200">{t.ruleLow}</p>
            </article>
            <article className="rounded-[1.8rem] border border-violet-300/20 bg-violet-300/[.06] p-5">
              <p className="text-xs font-black uppercase tracking-[.16em] text-violet-200">2 · m = n</p>
              <h3 className="mt-2 font-display text-lg font-black text-white">{t.formulaEqual}</h3>
              <Formula math="\lim_{x\to\pm\infty}\frac{a_mx^m+\cdots}{b_mx^m+\cdots}=\frac{a_m}{b_m}" tone="violet" />
              <p className="mt-3 text-sm leading-6 text-slate-200">{t.ruleEqual}</p>
            </article>
            <article className="rounded-[1.8rem] border border-pink-300/20 bg-pink-300/[.06] p-5">
              <p className="text-xs font-black uppercase tracking-[.16em] text-pink-200">3 · m &gt; n</p>
              <h3 className="mt-2 font-display text-lg font-black text-white">{t.formulaHigh}</h3>
              <Formula math="\lim_{x\to\pm\infty}\frac{a_mx^m+\cdots}{b_nx^n+\cdots}=+\infty\ \lor\ -\infty" tone="pink" />
              <p className="mt-3 text-sm leading-6 text-slate-200">{t.ruleHigh}</p>
            </article>
          </div>
        </section>

        <section className="rounded-[1.8rem] border border-amber-300/20 bg-amber-300/[.055] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Rocket className="h-5 w-5" />{t.stepTitle}</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {[t.step1, t.step2, t.step3].map((item, index) => (
              <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/45 p-4 text-sm leading-6 text-slate-200">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-amber-300/15 font-black text-amber-100">{index + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-5">
          <ExampleCard
            level={t.easy}
            title={`1 · ${t.exampleLow}`}
            problem={t.question}
            solution={t.solution}
            result={t.result}
            formula="\lim_{x\to\infty}\frac{3x+5}{2x^2-x+4}"
          >
            <p>Pangkat tertinggi pembilang adalah <InlineMath math="m=1" /> dan penyebut <InlineMath math="n=2" />.</p>
            <Formula math="m<n\quad\Longrightarrow\quad0" tone="cyan" />
          </ExampleCard>
          <ExampleCard
            level={t.medium}
            title={`2 · ${t.exampleEqual}`}
            problem={t.question}
            solution={t.solution}
            result={t.result}
            formula="\lim_{x\to\infty}\frac{6x^3-2x+1}{3x^3+5x^2-7}"
          >
            <p>Pangkat tertinggi pembilang dan penyebut sama-sama <InlineMath math="3" />.</p>
            <Formula math="\lim=\frac{6}{3}=2" tone="violet" />
          </ExampleCard>
          <ExampleCard
            level={t.hard}
            title={`3 · ${t.exampleHigh}`}
            problem={t.question}
            solution={t.solution}
            result={t.result}
            formula="\lim_{x\to\infty}\frac{-4x^4+3x-1}{2x^2+5}"
          >
            <p>Pangkat tertinggi pembilang <InlineMath math="m=4" /> lebih tinggi dari penyebut <InlineMath math="n=2" />.</p>
            <p>Perbandingan koefisien utama bernilai negatif, dan pangkat hasil adalah <InlineMath math="x^2" />.</p>
            <Formula math="\lim=-\infty" tone="pink" />
          </ExampleCard>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-5 lg:grid-cols-[.82fr_1.18fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.labTitle}</p>
              <h2 className="mt-2 font-display text-2xl font-black text-white">{t.labIntro}</h2>
              <div className="mt-5 space-y-4">
                <label className="block text-sm text-slate-200" htmlFor="numerator-power">
                  {t.numeratorPower}: <strong className="text-cyan-200">{numeratorPower}</strong>
                  <input id="numerator-power" aria-label={t.numeratorPower} type="range" min="1" max="5" value={numeratorPower} onChange={(event) => { setPlaying(false); setNumeratorPower(Number(event.target.value)); }} className="mt-2 w-full accent-cyan-300" />
                </label>
                <label className="block text-sm text-slate-200" htmlFor="denominator-power">
                  {t.denominatorPower}: <strong className="text-pink-200">{denominatorPower}</strong>
                  <input id="denominator-power" aria-label={t.denominatorPower} type="range" min="1" max="5" value={denominatorPower} onChange={(event) => { setPlaying(false); setDenominatorPower(Number(event.target.value)); }} className="mt-2 w-full accent-pink-300" />
                </label>
                <button type="button" onClick={() => { chooseExample(); setPlaying((current) => !current); }} className="rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm font-bold text-amber-100">
                  {playing ? <Pause className="mr-1 inline h-4 w-4" /> : <Play className="mr-1 inline h-4 w-4" />}{playing ? t.pause : t.run}
                </button>
              </div>
            </div>
            <div className="infinity-slide rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:p-5">
              <p className="mb-3 text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{t.currentResult}</p>
              <Formula math={formula} tone={numeratorPower < denominatorPower ? "cyan" : numeratorPower === denominatorPower ? "violet" : "pink"} />
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.04] p-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-300/15"><Check className="h-5 w-5 text-emerald-200" /></span>
                <p className="font-bold text-white">{compareResult}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" />{t.tipTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {t.tips.map((tip, index) => (
              <div key={tip} className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm leading-6 text-slate-200">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-300/15 text-xs font-black text-emerald-200">{index + 1}</span>
                {tip}
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 text-xs font-bold text-cyan-100"><ArrowDown className="h-4 w-4" /><span>{t.summary}</span></div>
        </section>
      </main>
    </div>
  );
};

export default SmaLimitTakHinggaAljabarPage;
