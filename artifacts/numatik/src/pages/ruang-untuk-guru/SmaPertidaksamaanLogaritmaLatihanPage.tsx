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
  title: "LATIHAN SOAL",
  subtitle: "Pertidaksamaan Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tanggal",
  instruction:
    "Petunjuk: Bacalah setiap soal dengan cermat, lalu pilih satu jawaban yang paling tepat. Jangan lupa memeriksa syarat numerus. Selamat berjuang!",
  reset: "Hapus pilihan",
  back: "Kembali ke subtopik",
  or: "atau",
  allReal: "semua bilangan real",
  chooseOption: (label: string) => `Pilihan ${label}`,
  selectedCount: (selected: number, total: number) =>
    `${selected} dari ${total} dipilih`,
  prompts: [
    "Perhatikan pertidaksamaan [[{}^{3}\\log(2x+3)<2]]. Himpunan nilai [[x]] yang memenuhinya adalah …",
    "Apabila diketahui [[\\log(5x+20)>2]], maka nilai [[x]] haruslah …",
    "Tentukan penyelesaian yang tepat untuk pertidaksamaan [[{}^{\\frac{1}{2}}\\log(3x+4)<-3]].",
    "Agar [[\\log(x+8)<\\log(3x-4)]] bernilai benar, maka [[x]] harus memenuhi …",
    "Cermati pertidaksamaan [[{}^{2}\\log(x^2)>{}^{2}\\log(6x-9)]]. Pertidaksamaan tersebut dipenuhi oleh …",
    "Diberikan [[{}^{5}\\log(x^2+2x-3)\\leq{}^{5}\\log(4x+5)]]. Pertidaksamaan ini berlaku untuk …",
    "Berapakah batas nilai [[x]] yang memenuhi [[({}^{3}\\log x)^2-4\\cdot{}^{3}\\log x+3<0]]?",
    "Pertidaksamaan [[{}^{3}\\log x-6\\cdot{}^{x}\\log 3-1<0]] akan bernilai benar apabila …",
    "Carilah himpunan penyelesaian dari [[1+\\frac{3}{{}^{2}\\log x}-\\frac{6}{{}^{2}\\log x-2}<0]].",
  ],
};

type T = typeof id;

const en: T = {
  title: "PRACTICE QUESTIONS",
  subtitle: "Logarithmic Inequalities",
  name: "Name",
  class: "Class",
  date: "Date",
  instruction:
    "Instructions: Read each question carefully, then choose the best answer. Remember to check the domain conditions. Good luck!",
  reset: "Clear answers",
  back: "Back to topics",
  or: "or",
  allReal: "all real numbers",
  chooseOption: (label) => `Option ${label}`,
  selectedCount: (selected, total) => `${selected} of ${total} selected`,
  prompts: [
    "Consider the inequality [[{}^{3}\\log(2x+3)<2]]. The set of values of [[x]] satisfying it is …",
    "If [[\\log(5x+20)>2]], then [[x]] must be …",
    "Find the solution to the inequality [[{}^{\\frac{1}{2}}\\log(3x+4)<-3]].",
    "For [[\\log(x+8)<\\log(3x-4)]] to be true, [[x]] must satisfy …",
    "Consider the inequality [[{}^{2}\\log(x^2)>{}^{2}\\log(6x-9)]]. It is satisfied by …",
    "Given [[{}^{5}\\log(x^2+2x-3)\\leq{}^{5}\\log(4x+5)]], the inequality holds for …",
    "What bounds on [[x]] satisfy [[({}^{3}\\log x)^2-4\\cdot{}^{3}\\log x+3<0]]?",
    "The inequality [[{}^{3}\\log x-6\\cdot{}^{x}\\log 3-1<0]] is true when …",
    "Find the solution set of [[1+\\frac{3}{{}^{2}\\log x}-\\frac{6}{{}^{2}\\log x-2}<0]].",
  ],
};

const msMY: T = {
  title: "LATIHAN SOAL",
  subtitle: "Pertidaksamaan Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tarikh",
  instruction:
    "Petunjuk: Baca setiap soalan dengan teliti, kemudian pilih satu jawapan yang paling tepat. Jangan lupa menyemak syarat numerus. Selamat mencuba!",
  reset: "Padam pilihan",
  back: "Kembali ke topik",
  or: "atau",
  allReal: "semua nombor nyata",
  chooseOption: (label) => `Pilihan ${label}`,
  selectedCount: (selected, total) => `${selected} daripada ${total} dipilih`,
  prompts: [
    "Perhatikan ketaksamaan [[{}^{3}\\log(2x+3)<2]]. Set nilai [[x]] yang memenuhinya ialah …",
    "Jika diketahui [[\\log(5x+20)>2]], maka nilai [[x]] mestilah …",
    "Tentukan penyelesaian yang tepat bagi ketaksamaan [[{}^{\\frac{1}{2}}\\log(3x+4)<-3]].",
    "Agar [[\\log(x+8)<\\log(3x-4)]] benar, [[x]] mestilah memenuhi …",
    "Teliti ketaksamaan [[{}^{2}\\log(x^2)>{}^{2}\\log(6x-9)]]. Ketaksamaan itu dipenuhi oleh …",
    "Diberi [[{}^{5}\\log(x^2+2x-3)\\leq{}^{5}\\log(4x+5)]]. Ketaksamaan ini berlaku untuk …",
    "Berapakah julat nilai [[x]] yang memenuhi [[({}^{3}\\log x)^2-4\\cdot{}^{3}\\log x+3<0]]?",
    "Ketaksamaan [[{}^{3}\\log x-6\\cdot{}^{x}\\log 3-1<0]] benar apabila …",
    "Cari set penyelesaian bagi [[1+\\frac{3}{{}^{2}\\log x}-\\frac{6}{{}^{2}\\log x-2}<0]].",
  ],
};

const ja: T = {
  title: "練習問題",
  subtitle: "対数不等式",
  name: "名前",
  class: "クラス",
  date: "日付",
  instruction:
    "説明：各問題をよく読み、最も適切な答えを1つ選びなさい。真数条件も忘れずに確認しましょう。頑張ってください！",
  reset: "選択をクリア",
  back: "トピックに戻る",
  or: "または",
  allReal: "すべての実数",
  chooseOption: (label) => `選択肢${label}`,
  selectedCount: (selected, total) => `${total}問中${selected}問を選択`,
  prompts: [
    "不等式 [[{}^{3}\\log(2x+3)<2]] を考えます。これを満たす [[x]] の範囲は …",
    "[[\\log(5x+20)>2]] のとき、[[x]] は …",
    "不等式 [[{}^{\\frac{1}{2}}\\log(3x+4)<-3]] の解を求めなさい。",
    "[[\\log(x+8)<\\log(3x-4)]] が成り立つための [[x]] の条件は …",
    "不等式 [[{}^{2}\\log(x^2)>{}^{2}\\log(6x-9)]] を考えます。これを満たすのは …",
    "[[{}^{5}\\log(x^2+2x-3)\\leq{}^{5}\\log(4x+5)]] が成り立つ [[x]] の範囲は …",
    "[[({}^{3}\\log x)^2-4\\cdot{}^{3}\\log x+3<0]] を満たす [[x]] の範囲はどれですか。",
    "不等式 [[{}^{3}\\log x-6\\cdot{}^{x}\\log 3-1<0]] が成り立つのは …",
    "[[1+\\frac{3}{{}^{2}\\log x}-\\frac{6}{{}^{2}\\log x-2}<0]] の解集合を求めなさい。",
  ],
};

const zhCN: T = {
  title: "练习题",
  subtitle: "对数不等式",
  name: "姓名",
  class: "班级",
  date: "日期",
  instruction:
    "说明：请仔细阅读每道题，然后选择一个最恰当的答案。别忘了检查真数条件。祝你顺利！",
  reset: "清除选择",
  back: "返回主题",
  or: "或",
  allReal: "所有实数",
  chooseOption: (label) => `选项${label}`,
  selectedCount: (selected, total) => `已选择${selected}/${total}题`,
  prompts: [
    "考虑不等式 [[{}^{3}\\log(2x+3)<2]]。满足它的 [[x]] 的取值集合是 …",
    "若已知 [[\\log(5x+20)>2]]，则 [[x]] 必须 …",
    "求不等式 [[{}^{\\frac{1}{2}}\\log(3x+4)<-3]] 的解。",
    "要使 [[\\log(x+8)<\\log(3x-4)]] 成立，[[x]] 必须满足 …",
    "考虑不等式 [[{}^{2}\\log(x^2)>{}^{2}\\log(6x-9)]]。满足该不等式的是 …",
    "已知 [[{}^{5}\\log(x^2+2x-3)\\leq{}^{5}\\log(4x+5)]]，该不等式对 … 成立。",
    "满足 [[({}^{3}\\log x)^2-4\\cdot{}^{3}\\log x+3<0]] 的 [[x]] 范围是什么？",
    "不等式 [[{}^{3}\\log x-6\\cdot{}^{x}\\log 3-1<0]] 在 … 时成立。",
    "求 [[1+\\frac{3}{{}^{2}\\log x}-\\frac{6}{{}^{2}\\log x-2}<0]] 的解集。",
  ],
};

const ru: T = {
  title: "ТРЕНИРОВОЧНЫЕ ЗАДАНИЯ",
  subtitle: "Логарифмические неравенства",
  name: "Имя",
  class: "Класс",
  date: "Дата",
  instruction:
    "Указание: внимательно прочитайте каждое задание и выберите наиболее подходящий ответ. Не забудьте проверить область допустимых значений. Удачи!",
  reset: "Сбросить выбор",
  back: "Вернуться к темам",
  or: "или",
  allReal: "все действительные числа",
  chooseOption: (label) => `Вариант ${label}`,
  selectedCount: (selected, total) => `Выбрано ${selected} из ${total}`,
  prompts: [
    "Рассмотрите неравенство [[{}^{3}\\log(2x+3)<2]]. Множество значений [[x]], удовлетворяющих ему, равно …",
    "Если [[\\log(5x+20)>2]], то [[x]] должно быть …",
    "Найдите решение неравенства [[{}^{\\frac{1}{2}}\\log(3x+4)<-3]].",
    "Чтобы [[\\log(x+8)<\\log(3x-4)]] было верным, [[x]] должно удовлетворять …",
    "Рассмотрите неравенство [[{}^{2}\\log(x^2)>{}^{2}\\log(6x-9)]]. Оно выполняется при …",
    "Дано [[{}^{5}\\log(x^2+2x-3)\\leq{}^{5}\\log(4x+5)]]. Неравенство выполняется для …",
    "Какой промежуток значений [[x]] удовлетворяет [[({}^{3}\\log x)^2-4\\cdot{}^{3}\\log x+3<0]]?",
    "Неравенство [[{}^{3}\\log x-6\\cdot{}^{x}\\log 3-1<0]] верно, когда …",
    "Найдите множество решений [[1+\\frac{3}{{}^{2}\\log x}-\\frac{6}{{}^{2}\\log x-2}<0]].",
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
  [
    String.raw`x<3`,
    String.raw`x>-\frac{3}{2}`,
    String.raw`-\frac{3}{2}<x<3`,
    String.raw`0<x<3`,
    String.raw`-3<x<\frac{3}{2}`,
  ],
  [
    String.raw`x>16`,
    String.raw`x>-4`,
    String.raw`-4<x<16`,
    String.raw`x<16`,
    String.raw`x>20`,
  ],
  [
    String.raw`x<\frac{4}{3}`,
    String.raw`x>-\frac{4}{3}`,
    String.raw`-\frac{4}{3}<x<\frac{4}{3}`,
    String.raw`x>\frac{4}{3}`,
    String.raw`x>4`,
  ],
  [
    String.raw`x>-8`,
    String.raw`x>6`,
    String.raw`\frac{4}{3}<x<6`,
    String.raw`x<6`,
    String.raw`-8<x<6`,
  ],
  [
    String.raw`x\ne3`,
    String.raw`x>\frac{3}{2}`,
    "[[allReal]] [[x]]",
    String.raw`\frac{3}{2}<x<3`,
    String.raw`\frac{3}{2}<x<3 [[or]] x>3`,
  ],
  [
    String.raw`-2\leq x\leq4`,
    String.raw`1<x\leq4`,
    String.raw`x\leq-2 [[or]] x\geq4`,
    String.raw`-\frac{5}{4}<x\leq4`,
    String.raw`1\leq x\leq4`,
  ],
  [
    String.raw`1<x<3`,
    String.raw`3<x<9`,
    String.raw`9<x<27`,
    String.raw`3<x<27`,
    String.raw`1<x<27`,
  ],
  [
    String.raw`\frac{1}{9}<x<27`,
    String.raw`1<x<27`,
    String.raw`0<x<\frac{1}{9} [[or]] 1<x<27`,
    String.raw`0<x<\frac{1}{9}`,
    String.raw`0<x<27`,
  ],
  [
    String.raw`\frac{1}{2}<x<1 [[or]] 4<x<64`,
    String.raw`\frac{1}{2}<x<64`,
    String.raw`0<x<\frac{1}{2} [[or]] 1<x<4`,
    String.raw`1<x<4 [[or]] x>64`,
    String.raw`\frac{1}{2}<x<4`,
  ],
];

const SmaPertidaksamaanLogaritmaLatihanPage = () => {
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

  const renderParts = (content: string) =>
    content.split(/(\[\[or\]\]|\[\[allReal\]\]|\[\[[\s\S]*?\]\])/g).map((part, index) =>
      part === "[[or]]" ? (
        <Fragment key={index}> {t.or} </Fragment>
      ) : part === "[[allReal]]" ? (
        <Fragment key={index}>{t.allReal}</Fragment>
      ) : part.startsWith("[[") && part.endsWith("]]") ? (
        <span
          key={index}
          className="inline-block max-w-full overflow-x-auto align-middle"
        >
          <InlineMath math={part.slice(2, -2)} />
        </span>
      ) : (
        <Fragment key={index}>{part}</Fragment>
      ),
    );

  const renderOption = (option: string) =>
    option.split(/(\[\[or\]\]|\[\[allReal\]\]|\[\[[\s\S]*?\]\])/g).map((part, index) =>
      part === "[[or]]" ? (
        <Fragment key={index}> {t.or} </Fragment>
      ) : part === "[[allReal]]" ? (
        <Fragment key={index}>{t.allReal}</Fragment>
      ) : part.startsWith("[[") && part.endsWith("]]") ? (
        <InlineMath key={index} math={part.slice(2, -2)} />
      ) : part.trim() ? (
        <InlineMath key={index} math={part.trim()} />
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
          <h2 className="mt-2 text-center font-display text-lg font-semibold md:text-xl">
            {t.subtitle}
          </h2>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-body text-sm sm:text-base">
            <span>{t.name}: ______________________</span>
            <span>{t.class}: ________</span>
            <span>{t.date}: ____________</span>
          </div>
          <p className="mt-5 border-b-2 border-slate-800 pb-3 font-body text-sm leading-6 sm:text-base">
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

export default SmaPertidaksamaanLogaritmaLatihanPage;
