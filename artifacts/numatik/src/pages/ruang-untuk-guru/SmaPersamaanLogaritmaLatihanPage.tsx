import { Fragment, useState } from "react";
import { useNavigate } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";

const id = {
  title: "Latihan Persamaan Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tanggal",
  instruction: "Pilihlah satu jawaban yang paling tepat.",
  reset: "Hapus pilihan",
  back: "Kembali ke subtopik",
  or: "atau",
  chooseOption: (label: string) => `Pilihan ${label}`,
  selectedCount: (selected: number, total: number) =>
    `${selected} dari ${total} dipilih`,
  prompts: [
    "Tentukan nilai [[x]] yang membuat [[\\log_3(2x+5)=3]] bernilai benar.",
    "Jika [[\\log(7-3x)=2]], berapakah nilai [[x]]?",
    "Carilah semua nilai [[x]] yang memenuhi [[\\log_x(3x+10)=2]].",
    "Persamaan [[\\log_2(x^2-6x-8)=3]] mempunyai akar [[p]] dan [[q]]. Berapakah [[p+q]]?",
    "Agar [[\\log_7(x-4)=\\log_7 9]], nilai [[x]] haruslah …",
    "Diketahui [[\\log_5(x^2-2)=\\log_5 23]]. Nilai [[x]] yang memenuhi adalah …",
    "Selesaikan persamaan [[\\log_x(x^2+x+3)=\\log_x33]].",
    "Bilangan [[a,b,c]] positif, tidak sama dengan [[1]], dan [[abc\\ne1]]. Jika [[\\log_3(x^2-22)=\\frac{1}{\\log_a(bc+1)}+\\frac{1}{\\log_b(ac+1)}+\\frac{1}{\\log_c(ab+1)}]], maka [[x]]= …",
    "Berapa nilai [[x]] agar [[\\log(5x-3)]] sama dengan [[\\log(2x+18)]]?",
    "Himpunan nilai [[x]] dari persamaan [[\\log(x^2+3x)=\\log(2x+30)]] adalah …",
    "Temukan nilai [[x]] yang memenuhi [[\\log_x(x+5)=2\\cdot\\log_x6-1]].",
    "Kapan persamaan [[\\log_2(x^2+3)\\cdot\\log_7 2=\\log_7(x+45)]] terpenuhi? Saat [[x]]= …",
    "Akar-akar dari [[(\\log x)^2-5\\log x+6=0]] adalah …",
    "Jumlahkan semua akar persamaan [[\\log_3x\\left(\\log_3x-2\\right)=\\log_327]]. Hasilnya adalah …",
    "Berapakah hasil kali akar-akar [[\\log_2(x-1)+\\log_2(x-1)=\\log_2 64]]?",
  ],
};

type T = typeof id;

const en: T = {
  title: "Logarithmic Equation Practice",
  name: "Name",
  class: "Class",
  date: "Date",
  instruction: "Choose the best answer.",
  reset: "Clear answers",
  back: "Back to topics",
  or: "or",
  chooseOption: (label) => `Option ${label}`,
  selectedCount: (selected, total) => `${selected} of ${total} selected`,
  prompts: [
    "Find the value of [[x]] that makes [[\\log_3(2x+5)=3]] true.",
    "If [[\\log(7-3x)=2]], what is the value of [[x]]?",
    "Find all values of [[x]] satisfying [[\\log_x(3x+10)=2]].",
    "The equation [[\\log_2(x^2-6x-8)=3]] has roots [[p]] and [[q]]. What is [[p+q]]?",
    "For [[\\log_7(x-4)=\\log_7 9]] to hold, [[x]] must be …",
    "Given [[\\log_5(x^2-2)=\\log_5 23]], the value of [[x]] is …",
    "Solve the equation [[\\log_x(x^2+x+3)=\\log_x33]].",
    "The numbers [[a,b,c]] are positive, not equal to [[1]], and [[abc\\ne1]]. If [[\\log_3(x^2-22)=\\frac{1}{\\log_a(bc+1)}+\\frac{1}{\\log_b(ac+1)}+\\frac{1}{\\log_c(ab+1)}]], then [[x]]= …",
    "What value of [[x]] makes [[\\log(5x-3)]] equal to [[\\log(2x+18)]]?",
    "The solution set of [[\\log(x^2+3x)=\\log(2x+30)]] is …",
    "Find the value of [[x]] satisfying [[\\log_x(x+5)=2\\cdot\\log_x6-1]].",
    "When is [[\\log_2(x^2+3)\\cdot\\log_7 2=\\log_7(x+45)]] true? When [[x]]= …",
    "The roots of [[(\\log x)^2-5\\log x+6=0]] are …",
    "Find the sum of all roots of [[\\log_3x\\left(\\log_3x-2\\right)=\\log_327]]. The result is …",
    "What is the product of the roots of [[\\log_2(x-1)+\\log_2(x-1)=\\log_2 64]]?",
  ],
};

const msMY: T = {
  title: "Latihan Persamaan Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tarikh",
  instruction: "Pilih satu jawapan yang paling tepat.",
  reset: "Padam pilihan",
  back: "Kembali ke topik",
  or: "atau",
  chooseOption: (label) => `Pilihan ${label}`,
  selectedCount: (selected, total) => `${selected} daripada ${total} dipilih`,
  prompts: [
    "Tentukan nilai [[x]] yang menjadikan [[\\log_3(2x+5)=3]] benar.",
    "Jika [[\\log(7-3x)=2]], berapakah nilai [[x]]?",
    "Cari semua nilai [[x]] yang memenuhi [[\\log_x(3x+10)=2]].",
    "Persamaan [[\\log_2(x^2-6x-8)=3]] mempunyai punca [[p]] dan [[q]]. Berapakah [[p+q]]?",
    "Agar [[\\log_7(x-4)=\\log_7 9]], nilai [[x]] mestilah …",
    "Diberi [[\\log_5(x^2-2)=\\log_5 23]]. Nilai [[x]] yang memenuhi ialah …",
    "Selesaikan persamaan [[\\log_x(x^2+x+3)=\\log_x33]].",
    "Nombor [[a,b,c]] positif, tidak sama dengan [[1]], dan [[abc\\ne1]]. Jika [[\\log_3(x^2-22)=\\frac{1}{\\log_a(bc+1)}+\\frac{1}{\\log_b(ac+1)}+\\frac{1}{\\log_c(ab+1)}]], maka [[x]]= …",
    "Berapakah nilai [[x]] supaya [[\\log(5x-3)]] sama dengan [[\\log(2x+18)]]?",
    "Set nilai [[x]] daripada persamaan [[\\log(x^2+3x)=\\log(2x+30)]] ialah …",
    "Cari nilai [[x]] yang memenuhi [[\\log_x(x+5)=2\\cdot\\log_x6-1]].",
    "Bilakah persamaan [[\\log_2(x^2+3)\\cdot\\log_7 2=\\log_7(x+45)]] dipenuhi? Apabila [[x]]= …",
    "Punca-punca [[(\\log x)^2-5\\log x+6=0]] ialah …",
    "Jumlahkan semua punca persamaan [[\\log_3x\\left(\\log_3x-2\\right)=\\log_327]]. Hasilnya ialah …",
    "Berapakah hasil darab punca-punca [[\\log_2(x-1)+\\log_2(x-1)=\\log_2 64]]?",
  ],
};

const ja: T = {
  title: "対数方程式の練習",
  name: "名前",
  class: "クラス",
  date: "日付",
  instruction: "最も適切な答えを1つ選びなさい。",
  reset: "選択をクリア",
  back: "トピックに戻る",
  or: "または",
  chooseOption: (label) => `選択肢${label}`,
  selectedCount: (selected, total) => `${total}問中${selected}問を選択`,
  prompts: [
    "[[\\log_3(2x+5)=3]] が成り立つ [[x]] の値を求めなさい。",
    "[[\\log(7-3x)=2]] のとき、[[x]] の値はいくつですか。",
    "[[\\log_x(3x+10)=2]] を満たすすべての [[x]] を求めなさい。",
    "方程式 [[\\log_2(x^2-6x-8)=3]] の解を [[p]]、[[q]] とします。[[p+q]] はいくつですか。",
    "[[\\log_7(x-4)=\\log_7 9]] が成り立つとき、[[x]] は …",
    "[[\\log_5(x^2-2)=\\log_5 23]] のとき、条件を満たす [[x]] は …",
    "方程式 [[\\log_x(x^2+x+3)=\\log_x33]] を解きなさい。",
    "[[a,b,c]] は正で [[1]] ではなく、[[abc\\ne1]] とします。[[\\log_3(x^2-22)=\\frac{1}{\\log_a(bc+1)}+\\frac{1}{\\log_b(ac+1)}+\\frac{1}{\\log_c(ab+1)}]] のとき、[[x]]= …",
    "[[\\log(5x-3)]] と [[\\log(2x+18)]] が等しくなる [[x]] の値はいくつですか。",
    "方程式 [[\\log(x^2+3x)=\\log(2x+30)]] の解集合は …",
    "[[\\log_x(x+5)=2\\cdot\\log_x6-1]] を満たす [[x]] を求めなさい。",
    "[[\\log_2(x^2+3)\\cdot\\log_7 2=\\log_7(x+45)]] が成り立つのはいつですか。[[x]]= …",
    "[[(\\log x)^2-5\\log x+6=0]] の解は …",
    "[[\\log_3x\\left(\\log_3x-2\\right)=\\log_327]] のすべての解の和を求めなさい。答えは …",
    "[[\\log_2(x-1)+\\log_2(x-1)=\\log_2 64]] の解の積はいくつですか。",
  ],
};

const zhCN: T = {
  title: "对数方程练习",
  name: "姓名",
  class: "班级",
  date: "日期",
  instruction: "请选择一个最恰当的答案。",
  reset: "清除选择",
  back: "返回主题",
  or: "或",
  chooseOption: (label) => `选项${label}`,
  selectedCount: (selected, total) => `已选择${selected}/${total}题`,
  prompts: [
    "求使 [[\\log_3(2x+5)=3]] 成立的 [[x]] 值。",
    "若 [[\\log(7-3x)=2]]，则 [[x]] 等于多少？",
    "求满足 [[\\log_x(3x+10)=2]] 的所有 [[x]] 值。",
    "方程 [[\\log_2(x^2-6x-8)=3]] 的根为 [[p]] 和 [[q]]。[[p+q]] 等于多少？",
    "要使 [[\\log_7(x-4)=\\log_7 9]] 成立，[[x]] 应为 …",
    "已知 [[\\log_5(x^2-2)=\\log_5 23]]，满足条件的 [[x]] 为 …",
    "解方程 [[\\log_x(x^2+x+3)=\\log_x33]]。",
    "[[a,b,c]] 均为正数且不等于 [[1]]，并且 [[abc\\ne1]]。若 [[\\log_3(x^2-22)=\\frac{1}{\\log_a(bc+1)}+\\frac{1}{\\log_b(ac+1)}+\\frac{1}{\\log_c(ab+1)}]]，则 [[x]]= …",
    "当 [[\\log(5x-3)]] 等于 [[\\log(2x+18)]] 时，[[x]] 等于多少？",
    "方程 [[\\log(x^2+3x)=\\log(2x+30)]] 的解集是 …",
    "求满足 [[\\log_x(x+5)=2\\cdot\\log_x6-1]] 的 [[x]] 值。",
    "何时 [[\\log_2(x^2+3)\\cdot\\log_7 2=\\log_7(x+45)]] 成立？此时 [[x]]= …",
    "[[(\\log x)^2-5\\log x+6=0]] 的根是 …",
    "求方程 [[\\log_3x\\left(\\log_3x-2\\right)=\\log_327]] 所有根的和，结果为 …",
    "[[\\log_2(x-1)+\\log_2(x-1)=\\log_2 64]] 的根的乘积是多少？",
  ],
};

const ru: T = {
  title: "Практика: логарифмические уравнения",
  name: "Имя",
  class: "Класс",
  date: "Дата",
  instruction: "Выберите наиболее подходящий ответ.",
  reset: "Сбросить выбор",
  back: "Вернуться к темам",
  or: "или",
  chooseOption: (label) => `Вариант ${label}`,
  selectedCount: (selected, total) => `Выбрано ${selected} из ${total}`,
  prompts: [
    "Найдите значение [[x]], при котором верно [[\\log_3(2x+5)=3]].",
    "Если [[\\log(7-3x)=2]], чему равно [[x]]?",
    "Найдите все значения [[x]], удовлетворяющие [[\\log_x(3x+10)=2]].",
    "Уравнение [[\\log_2(x^2-6x-8)=3]] имеет корни [[p]] и [[q]]. Чему равно [[p+q]]?",
    "Чтобы равенство [[\\log_7(x-4)=\\log_7 9]] выполнялось, [[x]] должно быть равно …",
    "Дано [[\\log_5(x^2-2)=\\log_5 23]]. Подходящее значение [[x]] равно …",
    "Решите уравнение [[\\log_x(x^2+x+3)=\\log_x33]].",
    "Числа [[a,b,c]] положительны, не равны [[1]], и [[abc\\ne1]]. Если [[\\log_3(x^2-22)=\\frac{1}{\\log_a(bc+1)}+\\frac{1}{\\log_b(ac+1)}+\\frac{1}{\\log_c(ab+1)}]], то [[x]]= …",
    "При каком значении [[x]] [[\\log(5x-3)]] равно [[\\log(2x+18)]]?",
    "Множество решений уравнения [[\\log(x^2+3x)=\\log(2x+30)]] равно …",
    "Найдите значение [[x]], удовлетворяющее [[\\log_x(x+5)=2\\cdot\\log_x6-1]].",
    "Когда выполняется равенство [[\\log_2(x^2+3)\\cdot\\log_7 2=\\log_7(x+45)]]? При [[x]]= …",
    "Корни уравнения [[(\\log x)^2-5\\log x+6=0]] равны …",
    "Найдите сумму всех корней уравнения [[\\log_3x\\left(\\log_3x-2\\right)=\\log_327]]. Ответ: …",
    "Чему равно произведение корней уравнения [[\\log_2(x-1)+\\log_2(x-1)=\\log_2 64]]?",
  ],
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

const optionLabels = ["A", "B", "C", "D", "E"];
const options = [
  ["7", "9", "11", "13", "16"],
  ["31", "11", "-3", "-31", "-93"],
  ["-2", "5", "7", "-2[[or]]5", "2[[or]]5"],
  ["-16", "-6", "6", "8", "10"],
  ["13", "11", "9", "5", "4"],
  ["3", "4", "5", String.raw`\pm4`, String.raw`\pm5`],
  ["3", "5", "6", "-6[[or]]5", "-5[[or]]6"],
  ["3", "4", "5", String.raw`\pm5`, String.raw`\pm\sqrt{23}`],
  ["3", "5", "7", "9", "15"],
  [
    String.raw`\{5\}`,
    String.raw`\{6\}`,
    String.raw`\{-6\}`,
    String.raw`\{-5,6\}`,
    String.raw`\{-6,5\}`,
  ],
  ["4", "6", "9", "12", "36"],
  ["6", "7", "-7[[or]]6", "-6[[or]]7", "-6"],
  [
    "2[[or]]3",
    "10[[or]]100",
    String.raw`100[[or]]1{.}000`,
    String.raw`10[[or]]1{.}000`,
    String.raw`1{.}000[[or]]10{.}000`,
  ],
  [
    String.raw`26\,\frac{1}{3}`,
    String.raw`27\,\frac{1}{3}`,
    String.raw`28\,\frac{1}{3}`,
    "30",
    String.raw`9\,\frac{3}{8}`,
  ],
  ["64", "80", "85", "96", "105"],
];

const SmaPersamaanLogaritmaLatihanPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = pickLang(translations, language);
  const [selected, setSelected] = useState<Record<number, number>>({});

  const selectOption = (questionNumber: number, optionIndex: number) => {
    playPopSound();
    setSelected((current) => ({ ...current, [questionNumber]: optionIndex }));
  };

  const resetAnswers = () => {
    playPopSound();
    setSelected({});
  };

  const renderMath = (formula: string) =>
    formula.replace(
      /\\log_([A-Za-z0-9])/g,
      (_match, base: string) => `{}^{${base}}\\log `,
    );

  const renderParts = (content: string) =>
    content.split(/(\[\[or\]\]|\[\[[\s\S]*?\]\])/g).map((part, index) =>
      part === "[[or]]" ? (
        <Fragment key={index}> {t.or} </Fragment>
      ) : part.startsWith("[[") && part.endsWith("]]") ? (
        <span
          key={index}
          className="inline-block max-w-full overflow-x-auto align-middle"
        >
          <InlineMath math={renderMath(part.slice(2, -2))} />
        </span>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    );

  const renderOption = (option: string) =>
    option.split(/(\[\[or\]\]|\[\[[\s\S]*?\]\])/g).map((part, index) =>
      part === "[[or]]" ? (
        <Fragment key={index}> {t.or} </Fragment>
      ) : part.startsWith("[[") && part.endsWith("]]") ? (
        <InlineMath key={index} math={renderMath(part.slice(2, -2))} />
      ) : part.trim() ? (
        <InlineMath key={index} math={renderMath(part.trim())} />
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <PageNavigation prevPath="/sma/tugas-latihan-mandiri/eksponen-dan-logaritma" />
      <main className="mx-auto w-full max-w-4xl px-4 pb-16 pt-16">
        <header className="mb-6 rounded-sm border border-slate-300 bg-white px-5 py-7 shadow-sm sm:px-10">
          <h1 className="text-center font-display text-2xl font-bold md:text-3xl">
            {t.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-body text-sm sm:text-base">
            <span>{t.name}: ……………………………</span>
            <span>{t.class}: …………</span>
            <span>{t.date}: …………</span>
          </div>
          <p className="mt-7 border-b-2 border-slate-800 pb-2 font-body text-sm sm:text-base">
            {t.instruction}
          </p>
        </header>

        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-body text-sm text-slate-600">
            {t.selectedCount(Object.keys(selected).length, options.length)}
          </span>
          <button
            type="button"
            onClick={resetAnswers}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 font-body text-sm text-slate-700 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            {t.reset}
          </button>
        </div>

        <div className="space-y-4">
          {options.map((questionOptions, questionIndex) => {
            const number = questionIndex + 1;
            const chosen = selected[number];
            return (
              <article
                key={number}
                className="rounded-sm border border-slate-300 bg-white px-5 py-4 shadow-sm sm:px-7"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 font-body text-base font-semibold">
                    {number}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-body text-sm leading-7 sm:text-base">
                      {renderParts(t.prompts[questionIndex])}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {questionOptions.map((option, optionIndex) => {
                        const label = optionLabels[optionIndex];
                        const isChosen = chosen === optionIndex;
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() => selectOption(number, optionIndex)}
                            aria-pressed={isChosen}
                            aria-label={t.chooseOption(label)}
                            className={`flex min-h-11 items-center gap-3 rounded-md border px-3 py-2 text-left font-body text-sm transition sm:text-base ${
                              isChosen
                                ? "border-blue-600 bg-blue-50 text-blue-950"
                                : "border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50"
                            }`}
                          >
                            <span className="w-5 shrink-0 font-medium">
                              {label}.
                            </span>
                            <span className="min-w-0 overflow-x-auto">
                              {renderOption(option)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => {
              playPopSound();
              navigate("/sma/tugas-latihan-mandiri/eksponen-dan-logaritma");
            }}
            className="font-body text-sm text-slate-600 transition hover:text-slate-900"
          >
            {t.back}
          </button>
        </div>
      </main>
    </div>
  );
};

export default SmaPersamaanLogaritmaLatihanPage;
