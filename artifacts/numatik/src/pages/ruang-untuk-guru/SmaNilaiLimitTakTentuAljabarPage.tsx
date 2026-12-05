import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, Check, Lightbulb, Pause, Play, Sparkles } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

const id = {
  title: "Menentukan Nilai Limit Aljabar Bentuk Tak Tentu",
  subtitle: "SMA · Limit Fungsi · Bentuk 0/0",
  greeting: "Hai, Sobat Numatik!",
  intro: "Masuk ke titik 0/0 bisa terasa seperti jalan buntu, padahal jawaban limit biasanya masih bisa ditemukan. Rahasianya: sederhanakan dulu ekspresinya, lalu periksa perilaku mendekati titiknya.",
  summaryTitle: "Ringkasan Intisari",
  factorTitle: "Teknik Pemfaktoran",
  factorSummary: "Gunakan pemfaktoran ketika pembilang atau penyebut berupa polinomial yang mempunyai faktor yang sama. Setelah faktor penyebab 0/0 dicoret, substitusi kembali dilakukan pada bentuk yang lebih sederhana.",
  conjugateTitle: "Teknik Perkalian Sekawan",
  conjugateSummary: "Gunakan sekawan jika ekspresi memuat akar. Kalikan pembilang dan penyebut dengan bentuk sekawan supaya akar dapat diubah menjadi selisih kuadrat.",
  factorSteps: "Pakai tiga gerakan",
  factorStepsList: ["Substitusi titiknya untuk memastikan hasil 0/0.", "Faktorkan pembilang dan penyebut.", "Coret faktor sama, lalu substitusikan kembali."],
  conjugateSteps: "Pakai tiga gerakan",
  conjugateStepsList: ["Substitusi dan pastikan bentuknya 0/0.", "Kalikan dengan sekawan akar.", "Sederhanakan faktor nol, lalu substitusikan."],
  easy: "Mudah",
  medium: "Sedang",
  hard: "Sulit",
  question: "Soal",
  discussion: "Pembahasan",
  result: "Hasil",
  tipTitle: "Tips kilat",
  tips: ["Bentuk 0/0 belum berarti tidak ada limit.", "Faktor x-a hanya boleh dicoret setelah memastikan x≠a.", "Sekawan dari a−b adalah a+b, dan sebaliknya.", "Cek satu langkah lagi karena kesalahan tanda paling sering terjadi pada selisih kuadrat."],
  labTitle: "Lab Limit 0/0",
  labIntro: "Pilih teknik, lalu jalankan petunjuknya.",
  labFactor: "Buka teknik pemfaktoran",
  labConjugate: "Buka teknik sekawan",
  labStep: "Langkah",
  labCheck: "Substitusi dulu",
  labSimplify: "Sederhanakan",
  labFinish: "Substitusi lagi",
  labRun: "Putar animasi",
  labPause: "Jeda",
  labFormula: "Ekspresi awal",
  svgFactor: "Sebuah maskot memindahkan faktor yang sama dari pembilang dan penyebut.",
  svgConjugate: "Dua bentuk akar bertemu untuk menjadi pasangan sekawan.",
  factorExample1: "Bentuknya langsung teridentifikasi sebagai selisih dua kuadrat.",
  factorExample2: "Pangkat tiga punya pasangan identitas jumlah kubik.",
  factorExample3: "Perhatikan bahwa penyebut juga memuat faktor x+2.",
  conjugateExample1: "Sekawan membentuk selisih kuadrat pada pembilang.",
  conjugateExample2: "Faktorkan dulu bentuk 2(x−3), lalu sederhanakan.",
  conjugateExample3: "Penyebut akar harus tetap ditulis dalam pembahasan.",
  heroSvg: "Titik kosong pada grafik mendekati nilai limit.",
  heroLimitText: "tapi f(x) didekati dari kiri maupun kanan",
  factorTip: "adalah faktor yang dicoret, sedangkan x tetap mendekati a dan tidak sama dengan a",
  factorSub1: "Substitusi: 2²−4=0 dan 2−2=0, jadi diperoleh 0/0.",
  factorSub2: "Kedua sisi menghasilkan 0, jadi bentuknya 0/0.",
  factorSub3: "Bentuk awal adalah 0/0, sehingga kedua polinomial perlu difaktorkan.",
  conjugateTip: "membuat bentuk akar dapat berubah menjadi bentuk rasional",
  conjugateSub1: "Sekawan dari √x−2 adalah √x+2.",
  conjugateSub2: "Kalikan dengan √(2x+3)+3.",
  conjugateSub3: "Sekawan pembilang adalah √(1+2x)+1.",
};

type T = typeof id;

const en: T = {
  title: "Finding Algebraic Limits of the Indeterminate Form",
  subtitle: "High School · Limits · Form 0/0",
  greeting: "Hi, Numatik friends!",
  intro: "Reaching 0/0 can feel like a dead end, but the limit may still exist. The key is to simplify the expression first, then examine its behaviour near the point.",
  summaryTitle: "Key Summary",
  factorTitle: "Factoring Technique",
  factorSummary: "Use factoring when the numerator or denominator is polynomial and contains a shared factor. Once the factor causing 0/0 is cancelled, substitute the point again in the simpler expression.",
  conjugateTitle: "Conjugate Multiplication Technique",
  conjugateSummary: "Use the conjugate when radicals appear. Multiply by the conjugate form so the radicals become a difference of squares.",
  factorSteps: "Three moves",
  factorStepsList: ["Substitute the point and confirm 0/0.", "Factor the numerator and denominator.", "Cancel the common factor, then substitute again."],
  conjugateSteps: "Three moves",
  conjugateStepsList: ["Substitute and confirm 0/0.", "Multiply by the conjugate.", "Simplify the zero-producing factor, then substitute."],
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  question: "Problem",
  discussion: "Worked solution",
  result: "Result",
  tipTitle: "Quick tips",
  tips: ["A 0/0 form does not mean the limit does not exist.", "Cancel x−a only when x≠a.", "The conjugate of a−b is a+b, and vice versa.", "Check signs carefully because sign errors commonly occur with differences of squares."],
  labTitle: "0/0 Limit Lab",
  labIntro: "Choose a technique, then play through the steps.",
  labFactor: "Open factoring",
  labConjugate: "Open conjugates",
  labStep: "Step",
  labCheck: "Substitute first",
  labSimplify: "Simplify",
  labFinish: "Substitute again",
  labRun: "Play animation",
  labPause: "Pause",
  labFormula: "Initial expression",
  svgFactor: "A mascot moves a common factor from the numerator and denominator.",
  svgConjugate: "Two radical forms meet as conjugate partners.",
  factorExample1: "The expression is immediately recognised as a difference of squares.",
  factorExample2: "The cubic form uses the sum-of-cubes identity.",
  factorExample3: "Notice that the denominator also contains the factor x+2.",
  conjugateExample1: "The conjugate creates a difference of squares in the numerator.",
  conjugateExample2: "Factor 2(x−3) first, then simplify.",
  conjugateExample3: "Keep the radical denominator written in the solution.",
  heroSvg: "A hollow point on the graph approaches the limit value.",
  heroLimitText: "but f(x) is approached from both the left and the right",
  factorTip: "is the factor to cancel, while x approaches a and is not equal to a",
  factorSub1: "Substitute: 2²−4=0 and 2−2=0, giving 0/0.",
  factorSub2: "Both sides give 0, so the form is 0/0.",
  factorSub3: "The starting form is 0/0, so both polynomials must be factored.",
  conjugateTip: "makes the radical expression become rational",
  conjugateSub1: "The conjugate of √x−2 is √x+2.",
  conjugateSub2: "Multiply by √(2x+3)+3.",
  conjugateSub3: "The numerator conjugate is √(1+2x)+1.",
};

const msMY: T = {
  title: "Menentukan Nilai Had Aljabar Bentuk Tak Tentu",
  subtitle: "Sekolah Menengah · Had Fungsi · Bentuk 0/0",
  greeting: "Hai, Sobat Numatik!",
  intro: "Bentuk 0/0 boleh kelihatan seperti jalan buntu, tetapi had itu mungkin masih wujud. Kuncinya ialah mudahkan ungkapan dahulu, kemudian perhatikan kelakuan fungsi berhampiran titik.",
  summaryTitle: "Ringkasan Intisari",
  factorTitle: "Teknik Pemfaktoran",
  factorSummary: "Gunakan pemfaktoran apabila pembilang atau penyebut ialah polinomial yang mempunyai faktor sepunya. Selepas faktor penyebab 0/0 dibatalkan, gantikan titik pada ungkapan yang lebih mudah.",
  conjugateTitle: "Teknik Pendaraban Sekawan",
  conjugateSummary: "Gunakan bentuk sekawan jika ungkapan memuat punca. Darabkan dengan sekawan supaya punca berubah menjadi beza kuasa dua.",
  factorSteps: "Tiga langkah",
  factorStepsList: ["Gantikan titik untuk memastikan bentuk 0/0.", "Faktorkan pembilang dan penyebut.", "Batalkan faktor sama, kemudian gantikan semula."],
  conjugateSteps: "Tiga langkah",
  conjugateStepsList: ["Gantikan dan pastikan 0/0.", "Darabkan dengan bentuk sekawan.", "Mudahkan faktor sifar, kemudian gantikan semula."],
  easy: "Mudah",
  medium: "Sederhana",
  hard: "Sukar",
  question: "Soalan",
  discussion: "Penyelesaian",
  result: "Hasil",
  tipTitle: "Petua pantas",
  tips: ["Bentuk 0/0 belum bermaksud had tidak wujud.", "Faktor x−a hanya boleh dibatalkan apabila x≠a.", "Sekawan bagi a−b ialah a+b, begitu juga sebaliknya.", "Semak tanda kerana kesilapan tanda sering berlaku pada beza kuasa dua."],
  labTitle: "Makmal Had 0/0",
  labIntro: "Pilih teknik, kemudian jalankan langkahnya.",
  labFactor: "Buka pemfaktoran",
  labConjugate: "Buka teknik sekawan",
  labStep: "Langkah",
  labCheck: "Gantikan dahulu",
  labSimplify: "Mudahkan",
  labFinish: "Gantikan semula",
  labRun: "Main animasi",
  labPause: "Jeda",
  labFormula: "Ungkapan asal",
  svgFactor: "Maskot memindahkan faktor sepunya dari pembilang dan penyebut.",
  svgConjugate: "Dua bentuk punca bertemu sebagai pasangan sekawan.",
  factorExample1: "Bentuknya mudah dikenali sebagai beza dua kuasa dua.",
  factorExample2: "Bentuk kuasa tiga menggunakan identiti hasil tambah kubus.",
  factorExample3: "Perhatikan penyebut turut mempunyai faktor x+2.",
  conjugateExample1: "Sekawan menghasilkan beza kuasa dua pada pembilang.",
  conjugateExample2: "Faktorkan 2(x−3) dahulu, kemudian mudahkan.",
  conjugateExample3: "Pastikan penyebut punca kekal ditulis dalam penyelesaian.",
  heroSvg: "Titik kosong pada graf menghampiri nilai had.",
  heroLimitText: "tetapi f(x) dihampiri dari kiri dan kanan",
  factorTip: "ialah faktor yang dibatalkan, sementara x menghampiri a dan tidak sama dengan a",
  factorSub1: "Gantikan: 2²−4=0 dan 2−2=0, menghasilkan 0/0.",
  factorSub2: "Kedua-dua bahagian menghasilkan 0, jadi bentuknya 0/0.",
  factorSub3: "Bentuk asal ialah 0/0, jadi kedua-dua polinomial perlu difaktorkan.",
  conjugateTip: "menjadikan ungkapan punca kepada bentuk rasional",
  conjugateSub1: "Sekawan bagi √x−2 ialah √x+2.",
  conjugateSub2: "Darabkan dengan √(2x+3)+3.",
  conjugateSub3: "Sekawan pembilang ialah √(1+2x)+1.",
};

const ja: T = {
  title: "代数関数の不定形 0/0 の極限",
  subtitle: "高校 · 関数の極限 · 0/0",
  greeting: "こんにちは、Numatikの仲間たち！",
  intro: "0/0になると行き詰まりに見えますが、極限は存在することがあります。式を先に簡単にしてから、その点の近くでの様子を調べましょう。",
  summaryTitle: "要点まとめ",
  factorTitle: "因数分解の技法",
  factorSummary: "分子または分母が多項式で共通因数を持つとき因数分解を使います。0/0を作る因数を約分した後、簡単になった式へ代入します。",
  conjugateTitle: "有理化の技法",
  conjugateSummary: "式に根号があるときは共役式を使います。共役式を掛けることで、根号を平方差へ変換できます。",
  factorSteps: "3つのステップ",
  factorStepsList: ["代入して0/0を確認する。", "分子と分母を因数分解する。", "共通因数を約分し、もう一度代入する。"],
  conjugateSteps: "3つのステップ",
  conjugateStepsList: ["代入して0/0を確認する。", "共役式を掛ける。", "0になる因数を約分し、もう一度代入する。"],
  easy: "基本",
  medium: "標準",
  hard: "発展",
  question: "問題",
  discussion: "解説",
  result: "答え",
  tipTitle: "クイックヒント",
  tips: ["0/0は極限が存在しないという意味ではありません。", "x−aが約分できるのはx≠aの場合だけです。", "a−bの共役式はa+bです。", "平方差では符号ミスに注意しましょう。"],
  labTitle: "0/0極限ラボ",
  labIntro: "技法を選んでステップを再生しましょう。",
  labFactor: "因数分解を開く",
  labConjugate: "共役式を開く",
  labStep: "ステップ",
  labCheck: "まず代入",
  labSimplify: "簡単にする",
  labFinish: "もう一度代入",
  labRun: "アニメーション再生",
  labPause: "一時停止",
  labFormula: "最初の式",
  svgFactor: "分子と分母から共通因数を動かすマスコット。",
  svgConjugate: "二つの根号が共役式の組になります。",
  factorExample1: "平方差としてすぐ見分けられる形です。",
  factorExample2: "三次式には和の立方の公式を使います。",
  factorExample3: "分母にもx+2という因数があります。",
  conjugateExample1: "共役式で分子が平方差になります。",
  conjugateExample2: "まず2(x−3)を見つけて約分します。",
  conjugateExample3: "解答では根号を含む分母も保ちます。",
  heroSvg: "グラフの穴が極限値に近づく様子。",
  heroLimitText: "ただし f(x) は左右から近づく",
  factorTip: "は約分する因数で、xはaに近づくがaではない",
  factorSub1: "代入すると2²−4=0、2−2=0なので0/0になります。",
  factorSub2: "両辺とも0になるため、形は0/0です。",
  factorSub3: "最初の形は0/0なので、両方の多項式を因数分解します。",
  conjugateTip: "で根号を含む式を有理な形へ変換できます",
  conjugateSub1: "√x−2の共役式は√x+2です。",
  conjugateSub2: "√(2x+3)+3を掛けます。",
  conjugateSub3: "分子の共役式は√(1+2x)+1です。",
};

const zhCN: T = {
  title: "求代数极限的未定式（0/0）",
  subtitle: "高中 · 函数极限 · 0/0",
  greeting: "嗨，Numatik伙伴们！",
  intro: "遇到0/0时别慌，这只是一个需要继续化简的信号。先简化表达式，再观察函数在该点附近的变化。",
  summaryTitle: "核心总结",
  factorTitle: "因式分解法",
  factorSummary: "分子或分母是多项式且含有相同因式时，使用因式分解。约去造成0/0的因式后，再代入简化后的表达式。",
  conjugateTitle: "乘以共轭式法",
  conjugateSummary: "表达式含根号时使用共轭式。乘以共轭式后，根号可以转成平方差。",
  factorSteps: "三个动作",
  factorStepsList: ["代入点并确认得到0/0。", "分解分子和分母。", "约去相同因式，再代入。"],
  conjugateSteps: "三个动作",
  conjugateStepsList: ["代入并确认得到0/0。", "乘以共轭式。", "约去趋于零的因式，再代入。"],
  easy: "简单",
  medium: "中等",
  hard: "困难",
  question: "题目",
  discussion: "解题过程",
  result: "结果",
  tipTitle: "快速提示",
  tips: ["0/0不表示极限不存在。", "只有在x≠a时才能约去x−a。", "a−b的共轭式是a+b，反之亦然。", "平方差中要特别检查符号。"],
  labTitle: "0/0极限实验室",
  labIntro: "选择一种方法，然后播放步骤。",
  labFactor: "打开因式分解",
  labConjugate: "打开共轭式",
  labStep: "步骤",
  labCheck: "先代入",
  labSimplify: "化简",
  labFinish: "再次代入",
  labRun: "播放动画",
  labPause: "暂停",
  labFormula: "原式",
  svgFactor: "吉祥物把分子和分母中的相同因式移走。",
  svgConjugate: "两个根式相遇形成共轭配对。",
  factorExample1: "这个式子可以直接看成平方差。",
  factorExample2: "立方式使用立方和恒等式。",
  factorExample3: "注意分母也含有因式x+2。",
  conjugateExample1: "共轭式使分子产生平方差。",
  conjugateExample2: "先找到因式2(x−3)，再约分。",
  conjugateExample3: "解题时保留含根号的分母。",
  heroSvg: "图中的空心点趋近极限值。",
  heroLimitText: "但f(x)从左右两侧趋近",
  factorTip: "是要约去的因式，而x趋近a但不等于a",
  factorSub1: "代入得2²−4=0且2−2=0，所以得到0/0。",
  factorSub2: "两边都得到0，因此形式是0/0。",
  factorSub3: "初始形式是0/0，需要分解两个多项式。",
  conjugateTip: "可以把含根号的式子化成有理形式",
  conjugateSub1: "√x−2的共轭式是√x+2。",
  conjugateSub2: "乘以√(2x+3)+3。",
  conjugateSub3: "分子的共轭式是√(1+2x)+1。",
};

const ru: T = {
  title: "Вычисление алгебраических пределов неопределённости",
  subtitle: "Старшая школа · Пределы · Форма 0/0",
  greeting: "Привет, друзья Numatik!",
  intro: "Форма 0/0 может казаться тупиком, но предел нередко существует. Сначала упростите выражение, затем исследуйте поведение функции около точки.",
  summaryTitle: "Краткий итог",
  factorTitle: "Разложение на множители",
  factorSummary: "Разложение применяют, когда числитель или знаменатель содержит общий многочленный множитель. После сокращения множителя, порождающего 0/0, снова подставьте точку в упрощённое выражение.",
  conjugateTitle: "Умножение на сопряжённое",
  conjugateSummary: "Сопряжённое используют при наличии корней. Умножение на него превращает корни в разность квадратов.",
  factorSteps: "Три шага",
  factorStepsList: ["Подставьте точку и убедитесь в форме 0/0.", "Разложите числитель и знаменатель.", "Сократите общий множитель и снова подставьте."],
  conjugateSteps: "Три шага",
  conjugateStepsList: ["Подставьте точку и проверьте 0/0.", "Умножьте на сопряжённое выражение.", "Сократите множитель нуля и снова подставьте."],
  easy: "Лёгкий",
  medium: "Средний",
  hard: "Сложный",
  question: "Задача",
  discussion: "Решение",
  result: "Ответ",
  tipTitle: "Быстрый совет",
  tips: ["Форма 0/0 не означает, что предела нет.", "x−a можно сократить только при x≠a.", "Сопряжённое к a−b равно a+b и наоборот.", "В разности квадратов особенно внимательно следите за знаками."],
  labTitle: "Лаборатория пределов 0/0",
  labIntro: "Выберите метод и запустите пошаговую анимацию.",
  labFactor: "Открыть разложение",
  labConjugate: "Открыть сопряжённое",
  labStep: "Шаг",
  labCheck: "Сначала подстановка",
  labSimplify: "Упростить",
  labFinish: "Повторная подстановка",
  labRun: "Запустить анимацию",
  labPause: "Пауза",
  labFormula: "Исходное выражение",
  svgFactor: "Талисман переносит общий множитель числителя и знаменателя.",
  svgConjugate: "Два корня встречаются как сопряжённая пара.",
  factorExample1: "Выражение сразу видно как разность квадратов.",
  factorExample2: "Для куба используется формула суммы кубов.",
  factorExample3: "Обратите внимание: в знаменателе тоже есть множитель x+2.",
  conjugateExample1: "Сопряжённое создаёт разность квадратов в числителе.",
  conjugateExample2: "Сначала выделите 2(x−3), затем сократите.",
  conjugateExample3: "В решении сохраняйте корень в знаменателе.",
  heroSvg: "Выколотая точка графика приближается к значению предела.",
  heroLimitText: "но f(x) приближается с обеих сторон",
  factorTip: "это множитель для сокращения, а x стремится к a и не равен a",
  factorSub1: "Подстановка: 2²−4=0 и 2−2=0, получаем 0/0.",
  factorSub2: "Обе части дают 0, поэтому форма равна 0/0.",
  factorSub3: "Начальная форма 0/0, поэтому оба многочлена надо разложить.",
  conjugateTip: "позволяет превратить выражение с корнем в рациональную форму",
  conjugateSub1: "Сопряжённое к √x−2 равно √x+2.",
  conjugateSub2: "Умножьте на √(2x+3)+3.",
  conjugateSub3: "Сопряжённое числителя равно √(1+2x)+1.",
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

const SectionHeading = ({ number, title, children }: { number: string; title: string; children: ReactNode }) => (
  <div className="mb-5 flex items-start gap-4">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/[.07] font-display text-sm font-black text-white">{number}</span>
    <div><h2 className="font-display text-2xl font-black text-white sm:text-3xl">{title}</h2><div className="mt-2 text-sm leading-7 text-slate-300">{children}</div></div>
  </div>
);

const ExampleCard = ({
  level,
  title,
  problem,
  solution,
  result,
  children,
  answer,
}: {
  level: string;
  title: string;
  problem: string;
  solution: string;
  result: string;
  children: ReactNode;
  answer: ReactNode;
}) => (
  <article className="overflow-hidden rounded-[1.7rem] border border-white/10 bg-slate-950/70">
    <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-4 py-4 sm:px-5">
      <span className="rounded-full bg-amber-300/15 px-3 py-1 text-xs font-black text-amber-100">{level}</span>
      <h3 className="font-display text-base font-black text-white sm:text-lg">{title}</h3>
    </div>
    <div className="grid gap-3 p-4 sm:p-5 md:grid-cols-[.82fr_1.18fr]">
      <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[.06] p-4">
        <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-amber-200">{problem}</p>
        <div className="text-sm text-amber-50">{children}</div>
      </div>
      <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[.055] p-4">
        <p className="mb-3 text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{solution}</p>
        <div className="space-y-3 text-sm leading-7 text-slate-200">{answer}</div>
      </div>
    </div>
  </article>
);

const FactorSvg = ({ label }: { label: string }) => (
  <svg viewBox="0 0 520 260" role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-xl">
    <defs>
      <linearGradient id="factor-bg" x1="0" x2="1"><stop stopColor="#22d3ee" /><stop offset="1" stopColor="#f472b6" /></linearGradient>
      <marker id="factor-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fde68a" /></marker>
    </defs>
    <rect x="20" y="20" width="480" height="220" rx="24" fill="#081426" stroke="#67e8f9" strokeOpacity=".25" />
    <path d="M260 58V202" stroke="#94a3b8" strokeWidth="3" strokeDasharray="8 8" />
    <text x="260" y="48" textAnchor="middle" fill="#cbd5e1" fontSize="14">x→a</text>
    <rect x="78" y="82" width="122" height="58" rx="20" fill="url(#factor-bg)" opacity=".9" />
    <rect x="320" y="82" width="122" height="58" rx="20" fill="url(#factor-bg)" opacity=".9" />
    <text x="139" y="117" textAnchor="middle" fill="#071426" fontSize="20" fontWeight="900">(x−a)</text>
    <text x="381" y="117" textAnchor="middle" fill="#071426" fontSize="20" fontWeight="900">(x−a)</text>
    <path d="M200 111H320" stroke="#fde68a" strokeWidth="5" markerEnd="url(#factor-arrow)" />
    <circle cx="260" cy="111" r="22" fill="#fb7185" />
    <text x="260" y="117" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="900">CORET</text>
    <circle cx="260" cy="180" r="31" fill="#fbbf24" />
    <circle cx="248" cy="174" r="4" fill="#1e293b" /><circle cx="272" cy="174" r="4" fill="#1e293b" />
    <path d="M247 190Q260 200 273 190" fill="none" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const ConjugateSvg = ({ label }: { label: string }) => (
  <svg viewBox="0 0 520 260" role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-xl">
    <defs><radialGradient id="conjugate-orb"><stop stopColor="#fef3c7" /><stop offset="1" stopColor="#fb7185" /></radialGradient></defs>
    <rect x="20" y="20" width="480" height="220" rx="24" fill="#100f27" stroke="#c4b5fd" strokeOpacity=".28" />
    <circle cx="183" cy="130" r="54" fill="url(#conjugate-orb)" />
    <circle cx="337" cy="130" r="54" fill="#67e8f9" />
    <path d="M183 130l154 0" stroke="#fde68a" strokeWidth="7" strokeDasharray="10 8" />
    <text x="183" y="139" textAnchor="middle" fill="#172033" fontSize="20" fontWeight="900">√a − b</text>
    <text x="337" y="139" textAnchor="middle" fill="#172033" fontSize="20" fontWeight="900">√a + b</text>
    <circle cx="260" cy="130" r="17" fill="#f472b6" stroke="#fff" strokeWidth="3" />
    <text x="260" y="136" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">×</text>
    <path d="M104 190H416" stroke="#94a3b8" strokeWidth="3" />
    <text x="260" y="220" textAnchor="middle" fill="#dbeafe" fontSize="14" fontWeight="700">a − b²</text>
  </svg>
);

const SmaNilaiLimitTakTentuAljabarPage = () => {
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [technique, setTechnique] = useState<"factor" | "conjugate">("factor");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const runLab = () => {
    playPopSound();
    setStep(0);
    setPlaying(true);
  };

  const chooseTechnique = (next: "factor" | "conjugate") => {
    playPopSound();
    setTechnique(next);
    setStep(0);
    setPlaying(false);
  };

  const labSteps = technique === "factor"
    ? [t.labCheck, t.labSimplify, t.labFinish]
    : [t.labCheck, t.labSimplify, t.labFinish];
  const labFormula = technique === "factor"
    ? String.raw`\lim_{x\to2}\frac{x^2-4}{x-2}`
    : String.raw`\lim_{x\to4}\frac{\sqrt{x}-2}{x-4}`;
  const labValues = technique === "factor"
    ? [String.raw`\frac{4-4}{2-2}=\frac00`, String.raw`\frac{(x-2)(x+2)}{x-2}=x+2`, String.raw`2+2=4`]
    : [String.raw`\frac{2-2}{4-4}=\frac00`, String.raw`\frac{\sqrt{x}-2}{x-4}\cdot\frac{\sqrt{x}+2}{\sqrt{x}+2}=\frac1{\sqrt{x}+2}`, String.raw`\frac1{2+2}=\frac14`];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((current) => {
        if (current >= 2) {
          setPlaying(false);
          return 2;
        }
        return current + 1;
      });
    }, 900);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d1a] text-slate-100">
      <Starfield />
      <style>{`
        @keyframes limit-pop{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-8px) rotate(1deg)}}
        @keyframes limit-slide{0%{transform:translateX(-12px);opacity:.4}100%{transform:translateX(0);opacity:1}}
        .limit-pop{animation:limit-pop 3.8s ease-in-out infinite}
        .limit-slide{animation:limit-slide .45s ease-out both}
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
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm leading-6 text-amber-50">
                  <InlineMath math="\lim_{x\to a}f(x)" /><span>—</span><InlineMath math="x\ne a" /><span>{t.heroLimitText}</span>
                </p>
              </div>
            </div>
            <div className="limit-pop mx-auto w-full max-w-sm rounded-[2rem] border border-white/10 bg-slate-950/40 p-4">
              <svg viewBox="0 0 360 230" role="img" aria-label={t.heroSvg} className="w-full">
                <defs><pattern id="limit-hero-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#94a3b8" strokeOpacity=".18" /></pattern></defs>
                <rect x="20" y="15" width="320" height="190" rx="18" fill="url(#limit-hero-grid)" />
                <line x1="35" y1="205" x2="340" y2="205" stroke="#cbd5e1" /><line x1="70" y1="220" x2="70" y2="25" stroke="#cbd5e1" />
                <path d="M82 178Q180 65 302 102" fill="none" stroke="#67e8f9" strokeWidth="7" strokeLinecap="round" />
                <circle cx="194" cy="132" r="16" fill="#081426" stroke="#fbbf24" strokeWidth="5" />
                <circle cx="194" cy="132" r="5" fill="#fb7185" />
                <text x="205" y="128" fill="#fde68a" fontSize="13" fontWeight="700">0/0</text>
                <text x="325" y="225" fill="#cbd5e1" fontSize="12">x</text>
                <text x="55" y="30" fill="#cbd5e1" fontSize="12">y</text>
              </svg>
            </div>
          </div>
        </header>

        <section id="pemfaktoran" className="scroll-mt-6">
          <SectionHeading number="01" title={t.factorTitle}>{t.factorSummary}</SectionHeading>
          <div className="grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
            <div className="rounded-[1.8rem] border border-cyan-300/20 bg-cyan-300/[.06] p-4">
              <FactorSvg label={t.svgFactor} />
            </div>
            <div className="rounded-[1.8rem] border border-violet-300/20 bg-violet-300/[.055] p-5">
              <p className="text-sm font-black text-violet-100">{t.factorSteps}</p>
              <ol className="mt-3 grid gap-3 sm:grid-cols-3">
                {t.factorStepsList.map((item, index) => (
                  <li key={item} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                    <span className="mb-2 grid h-8 w-8 place-items-center rounded-xl bg-violet-300/15 text-xs font-black text-violet-100">{index + 1}</span>
                    <span className="text-sm leading-6 text-slate-200">{item}</span>
                  </li>
                ))}
              </ol>
              <blockquote className="mt-4 border-l-4 border-amber-300/70 bg-amber-300/[.07] px-4 py-3 text-sm leading-7 text-amber-50">
                <strong>{t.tipTitle}:</strong> <InlineMath math="x-a" /> {t.factorTip}.
              </blockquote>
            </div>
          </div>
          <div className="mt-5 space-y-5">
            <ExampleCard level={t.easy} title="1" problem={t.question} solution={t.discussion} result={t.result} children={
              <><BlockMath math="\lim_{x\to2}\frac{x^2-4}{x-2}" /><p className="mt-3 text-xs leading-5">{t.factorExample1}</p></>
            } answer={
              <>
                <p>{t.factorSub1}</p>
                <Formula math="\frac{x^2-4}{x-2}=\frac{(x-2)(x+2)}{x-2}=x+2,\quad x\ne2" tone="violet" />
                <Formula math="\lim_{x\to2}(x+2)=2+2=4" tone="cyan" />
              </>
            } />
            <ExampleCard level={t.medium} title="2" problem={t.question} solution={t.discussion} result={t.result} children={
              <><BlockMath math="\lim_{x\to1}\frac{x^3-1}{x^2-1}" /><p className="mt-3 text-xs leading-5">{t.factorExample2}</p></>
            } answer={
              <>
                <p>{t.factorSub2}</p>
                <Formula math="x^3-1=(x-1)(x^2+x+1)" tone="violet" />
                <Formula math="x^2-1=(x-1)(x+1)" tone="pink" />
                <Formula math="\lim_{x\to1}\frac{x^2+x+1}{x+1}=\frac{1+1+1}{1+1}=\frac32" tone="cyan" />
              </>
            } />
            <ExampleCard level={t.hard} title="3" problem={t.question} solution={t.discussion} result={t.result} children={
              <><BlockMath math="\lim_{x\to-2}\frac{x^3+8}{x^2-4}" /><p className="mt-3 text-xs leading-5">{t.factorExample3}</p></>
            } answer={
              <>
                <p>{t.factorSub3}</p>
                <Formula math="x^3+8=(x+2)(x^2-2x+4)" tone="violet" />
                <Formula math="x^2-4=(x+2)(x-2)" tone="pink" />
                <Formula math="\lim_{x\to-2}\frac{x^2-2x+4}{x-2}=\frac{4+4+4}{-4}=-3" tone="cyan" />
              </>
            } />
          </div>
        </section>

        <section id="perkalian-sekawan" className="scroll-mt-6">
          <SectionHeading number="02" title={t.conjugateTitle}>{t.conjugateSummary}</SectionHeading>
          <div className="grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
            <div className="rounded-[1.8rem] border border-pink-300/20 bg-pink-300/[.06] p-4">
              <ConjugateSvg label={t.svgConjugate} />
            </div>
            <div className="rounded-[1.8rem] border border-pink-300/20 bg-pink-300/[.055] p-5">
              <p className="text-sm font-black text-pink-100">{t.conjugateSteps}</p>
              <ol className="mt-3 grid gap-3 sm:grid-cols-3">
                {t.conjugateStepsList.map((item, index) => (
                  <li key={item} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                    <span className="mb-2 grid h-8 w-8 place-items-center rounded-xl bg-pink-300/15 text-xs font-black text-pink-100">{index + 1}</span>
                    <span className="text-sm leading-6 text-slate-200">{item}</span>
                  </li>
                ))}
              </ol>
              <blockquote className="mt-4 border-l-4 border-cyan-300/70 bg-cyan-300/[.07] px-4 py-3 text-sm leading-7 text-cyan-50">
                <strong>{t.tipTitle}:</strong> <InlineMath math="(a-b)(a+b)=a^2-b^2" /> {t.conjugateTip}.
              </blockquote>
            </div>
          </div>
          <div className="mt-5 space-y-5">
            <ExampleCard level={t.easy} title="1" problem={t.question} solution={t.discussion} result={t.result} children={
              <><BlockMath math="\lim_{x\to4}\frac{\sqrt{x}-2}{x-4}" /><p className="mt-3 text-xs leading-5">{t.conjugateExample1}</p></>
            } answer={
              <>
                <p>{t.conjugateSub1}</p>
                <Formula math="\frac{\sqrt{x}-2}{x-4}\cdot\frac{\sqrt{x}+2}{\sqrt{x}+2}=\frac{x-4}{(x-4)(\sqrt{x}+2)}" tone="pink" />
                <Formula math="\lim_{x\to4}\frac1{\sqrt{x}+2}=\frac1{2+2}=\frac14" tone="cyan" />
              </>
            } />
            <ExampleCard level={t.medium} title="2" problem={t.question} solution={t.discussion} result={t.result} children={
              <><BlockMath math="\lim_{x\to3}\frac{\sqrt{2x+3}-3}{x-3}" /><p className="mt-3 text-xs leading-5">{t.conjugateExample2}</p></>
            } answer={
              <>
                <p>{t.conjugateSub2}</p>
                <Formula math="\frac{(\sqrt{2x+3}-3)(\sqrt{2x+3}+3)}{(x-3)(\sqrt{2x+3}+3)}" tone="pink" />
                <Formula math="\frac{2x+3-9}{(x-3)(\sqrt{2x+3}+3)}=\frac{2(x-3)}{(x-3)(\sqrt{2x+3}+3)}" tone="violet" />
                <Formula math="\lim_{x\to3}\frac2{\sqrt{2x+3}+3}=\frac2{3+3}=\frac13" tone="cyan" />
              </>
            } />
            <ExampleCard level={t.hard} title="3" problem={t.question} solution={t.discussion} result={t.result} children={
              <><BlockMath math="\lim_{x\to0}\frac{\sqrt{1+2x}-1}{x}" /><p className="mt-3 text-xs leading-5">{t.conjugateExample3}</p></>
            } answer={
              <>
                <p>{t.conjugateSub3}</p>
                <Formula math="\frac{\sqrt{1+2x}-1}{x}\cdot\frac{\sqrt{1+2x}+1}{\sqrt{1+2x}+1}" tone="pink" />
                <Formula math="\frac{(1+2x)-1}{x(\sqrt{1+2x}+1)}=\frac{2x}{x(\sqrt{1+2x}+1)}" tone="violet" />
                <Formula math="\lim_{x\to0}\frac2{\sqrt{1+2x}+1}=\frac2{1+1}=1" tone="cyan" />
              </>
            } />
          </div>
        </section>

        <section className="rounded-[2rem] border border-fuchsia-300/20 bg-fuchsia-300/[.055] p-5 sm:p-7">
          <div className="grid items-center gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[.18em] text-fuchsia-200">{t.labTitle}</p>
              <h2 className="mt-2 font-display text-2xl font-black text-white">{t.labIntro}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => chooseTechnique("factor")} aria-pressed={technique === "factor"} className={`rounded-xl px-3 py-2 text-sm font-bold ${technique === "factor" ? "bg-cyan-300 text-slate-950" : "border border-white/15 bg-white/5"}`}>{t.labFactor}</button>
                <button type="button" onClick={() => chooseTechnique("conjugate")} aria-pressed={technique === "conjugate"} className={`rounded-xl px-3 py-2 text-sm font-bold ${technique === "conjugate" ? "bg-pink-300 text-slate-950" : "border border-white/15 bg-white/5"}`}>{t.labConjugate}</button>
                <button type="button" onClick={() => { if (playing) { setPlaying(false); } else runLab(); }} className="rounded-xl border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm font-bold text-amber-100">
                  {playing ? <Pause className="mr-1 inline h-4 w-4" /> : <Play className="mr-1 inline h-4 w-4" />}{playing ? t.labPause : t.labRun}
                </button>
              </div>
              {playing && (
                <div className="mt-4">
                  <input aria-label={t.labStep} type="range" min="0" max="2" value={step} onChange={(event) => setStep(Number(event.target.value))} className="w-full accent-fuchsia-300" />
                  <div className="mt-2 flex justify-between text-xs text-slate-300">{labSteps.map((item, index) => <button key={item} type="button" onClick={() => setStep(index)} className={step === index ? "font-black text-fuchsia-200" : ""}>{index + 1}. {item}</button>)}</div>
                </div>
              )}
            </div>
            <div className="limit-slide rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:p-5">
              <p className="mb-2 text-[10px] font-black uppercase tracking-[.18em] text-cyan-200">{t.labFormula}</p>
              <Formula math={labFormula} />
              {playing && <div className="mt-4 rounded-2xl border border-fuchsia-300/20 bg-fuchsia-300/[.07] p-4">
                <p className="text-xs font-black uppercase tracking-[.16em] text-fuchsia-200">{t.labStep} {step + 1}: {labSteps[step]}</p>
                <div className="mt-3"><Formula math={labValues[step]} tone={step === 1 ? "pink" : "cyan"} /></div>
              </div>}
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-amber-300/20 bg-[linear-gradient(120deg,rgba(245,158,11,.09),rgba(244,114,182,.07),rgba(34,211,238,.08))] p-5 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-amber-100"><Lightbulb className="h-5 w-5" />{t.tipTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {t.tips.map((tip, index) => (
              <div key={tip} className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm leading-6 text-slate-200">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-300/15 text-xs font-black text-emerald-200"><Check className="h-4 w-4" /></span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-2 text-xs font-bold text-cyan-100"><Sparkles className="h-4 w-4" /><span>{t.summaryTitle}</span><ArrowRight className="h-4 w-4" /><span>{t.factorTitle} / {t.conjugateTitle}</span></div>
        </section>
      </main>
    </div>
  );
};

export default SmaNilaiLimitTakTentuAljabarPage;
