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
  title: "LATIHAN SOAL PERTIDAKSAMAAN EKSPONEN",
  nameLabel: "Nama",
  classLabel: "Kelas",
  instruction: "Pilihlah satu jawaban yang paling tepat!",
  reset: "Hapus pilihan",
  back: "Kembali ke subtopik",
  chooseOption: (label: string) => `Pilihan ${label}`,
  selectedCount: (selected: number, total: number) =>
    `${selected} dari ${total} dipilih`,
  or: "atau",
  prompts: {
    q1: "Tentukan semua nilai [[x]] yang membuat pertidaksamaan berikut bernilai benar.",
    q2: "Pertidaksamaan berikut akan terpenuhi apabila ....",
    q3: "Dina ingin mencari interval [[x]] yang memenuhi pertidaksamaan di bawah ini. Jawaban yang tepat adalah ....",
    q4: "Manakah himpunan penyelesaian dari pertidaksamaan berikut?",
    q5: "Dengan memisalkan bentuk pangkat sebagai variabel baru, selesaikan pertidaksamaan ini.",
    q6: "Carilah batas nilai [[x]] yang memenuhi pertidaksamaan berikut.",
    q7: "Penyelesaian yang benar untuk pertidaksamaan berikut adalah ....",
    q8: "Tantangan: samakan dahulu basisnya, kemudian tentukan penyelesaiannya.",
    q9: "Grafik fungsi [[y=2^{2-x}]] berada di atas grafik fungsi [[y=\\left(\\frac{1}{2}\\right)^{2-x}]] apabila ....",
    q10: "Grafik fungsi [[y=2^x]] berada di atas grafik fungsi [[y=3^x]] apabila ....",
  },
};

type T = typeof id;

const en: T = {
  title: "EXPONENTIAL INEQUALITIES PRACTICE",
  nameLabel: "Name",
  classLabel: "Class",
  instruction: "Choose the best answer!",
  reset: "Clear answers",
  back: "Back to topics",
  chooseOption: (label) => `Option ${label}`,
  selectedCount: (selected, total) => `${selected} of ${total} selected`,
  or: "or",
  prompts: {
    q1: "Find all values of [[x]] that make the following inequality true.",
    q2: "The following inequality is satisfied when ....",
    q3: "Dina wants to find the interval of [[x]] satisfying the inequality below. The correct answer is ....",
    q4: "Which set is the solution to the following inequality?",
    q5: "Let a power expression be a new variable, then solve this inequality.",
    q6: "Find the bounds on [[x]] that satisfy the following inequality.",
    q7: "The correct solution to the following inequality is ....",
    q8: "Challenge: first rewrite using the same base, then find the solution.",
    q9: "The graph of [[y=2^{2-x}]] lies above the graph of [[y=\\left(\\frac{1}{2}\\right)^{2-x}]] when ....",
    q10: "The graph of [[y=2^x]] lies above the graph of [[y=3^x]] when ....",
  },
};

const msMY: T = {
  title: "LATIHAN KETAKSAMAAN EKSPONEN",
  nameLabel: "Nama",
  classLabel: "Kelas",
  instruction: "Pilih satu jawapan yang paling tepat!",
  reset: "Padam pilihan",
  back: "Kembali ke topik",
  chooseOption: (label) => `Pilihan ${label}`,
  selectedCount: (selected, total) => `${selected} daripada ${total} dipilih`,
  or: "atau",
  prompts: {
    q1: "Tentukan semua nilai [[x]] yang menjadikan ketaksamaan berikut benar.",
    q2: "Ketaksamaan berikut dipenuhi apabila ....",
    q3: "Alex ingin mencari julat [[x]] yang memenuhi ketaksamaan di bawah. Jawapan yang betul ialah ....",
    q4: "Manakah set penyelesaian bagi ketaksamaan berikut?",
    q5: "Dengan menganggap bentuk kuasa sebagai pemboleh ubah baharu, selesaikan ketaksamaan ini.",
    q6: "Cari batas nilai [[x]] yang memenuhi ketaksamaan berikut.",
    q7: "Penyelesaian yang betul bagi ketaksamaan berikut ialah ....",
    q8: "Cabaran: samakan asas terlebih dahulu, kemudian tentukan penyelesaiannya.",
    q9: "Graf fungsi [[y=2^{2-x}]] berada di atas graf fungsi [[y=\\left(\\frac{1}{2}\\right)^{2-x}]] apabila ....",
    q10: "Graf fungsi [[y=2^x]] berada di atas graf fungsi [[y=3^x]] apabila ....",
  },
};

const ja: T = {
  title: "指数不等式の練習問題",
  nameLabel: "名前",
  classLabel: "クラス",
  instruction: "最も適切な答えを1つ選びなさい。",
  reset: "選択をクリア",
  back: "トピックに戻る",
  chooseOption: (label) => `選択肢${label}`,
  selectedCount: (selected, total) => `${total}問中${selected}問を選択`,
  or: "または",
  prompts: {
    q1: "次の不等式を成り立たせるすべての [[x]] の値を求めなさい。",
    q2: "次の不等式が成り立つのは .... のときです。",
    q3: "Alexさんは次の不等式を満たす [[x]] の範囲を求めようとしています。正しい答えは ....",
    q4: "次の不等式の解集合はどれですか。",
    q5: "累乗の式を新しい変数とおいて、この不等式を解きなさい。",
    q6: "次の不等式を満たす [[x]] の範囲を求めなさい。",
    q7: "次の不等式の正しい解は ....",
    q8: "挑戦問題：まず底をそろえてから、解を求めなさい。",
    q9: "関数 [[y=2^{2-x}]] のグラフが関数 [[y=\\left(\\frac{1}{2}\\right)^{2-x}]] のグラフより上にあるのは…のときです。",
    q10: "関数 [[y=2^x]] のグラフが関数 [[y=3^x]] のグラフより上にあるのは…のときです。",
  },
};

const zhCN: T = {
  title: "指数不等式练习题",
  nameLabel: "姓名",
  classLabel: "班级",
  instruction: "请选择一个最合适的答案！",
  reset: "清除选择",
  back: "返回主题",
  chooseOption: (label) => `选项${label}`,
  selectedCount: (selected, total) => `已选择${selected}题，共${total}题`,
  or: "或",
  prompts: {
    q1: "求使下列不等式成立的所有 [[x]] 值。",
    q2: "当....时，下列不等式成立。",
    q3: "Alex想求满足下列不等式的 [[x]] 的区间。正确答案是....",
    q4: "下列哪个集合是不等式的解集？",
    q5: "设幂式为一个新变量，解这个不等式。",
    q6: "求满足下列不等式的 [[x]] 的范围。",
    q7: "下列不等式的正确解是....",
    q8: "挑战：先统一底数，再求解。",
    q9: "函数 [[y=2^{2-x}]] 的图像位于函数 [[y=\\left(\\frac{1}{2}\\right)^{2-x}]] 的图像上方，当....",
    q10: "函数 [[y=2^x]] 的图像位于函数 [[y=3^x]] 的图像上方，当....",
  },
};

const ru: T = {
  title: "УПРАЖНЕНИЯ: ПОКАЗАТЕЛЬНЫЕ НЕРАВЕНСТВА",
  nameLabel: "Имя",
  classLabel: "Класс",
  instruction: "Выберите один наиболее подходящий ответ!",
  reset: "Сбросить выбор",
  back: "Вернуться к темам",
  chooseOption: (label) => `Вариант ${label}`,
  selectedCount: (selected, total) => `Выбрано ${selected} из ${total}`,
  or: "или",
  prompts: {
    q1: "Найдите все значения [[x]], при которых верно следующее неравенство.",
    q2: "Следующее неравенство выполняется, если ....",
    q3: "Алекс хочет найти интервал значений [[x]], удовлетворяющий неравенству ниже. Правильный ответ — ....",
    q4: "Какое множество является решением следующего неравенства?",
    q5: "Обозначив степенное выражение новой переменной, решите неравенство.",
    q6: "Найдите границы значений [[x]], удовлетворяющих неравенству.",
    q7: "Правильное решение следующего неравенства — ....",
    q8: "Задача со звёздочкой: сначала приведите степени к одному основанию, затем решите.",
    q9: "График функции [[y=2^{2-x}]] расположен выше графика функции [[y=\\left(\\frac{1}{2}\\right)^{2-x}]] при ....",
    q10: "График функции [[y=2^x]] расположен выше графика функции [[y=3^x]] при ....",
  },
};

const translations = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, T>;

type PromptKey = keyof T["prompts"];
type OptionPart = { math: string } | { word: "or" };
type Question = {
  number: number;
  prompt: PromptKey;
  formula?: string;
  options: OptionPart[][];
};

const m = (formula: string): OptionPart => ({ math: formula });
const either = (left: string, right: string): OptionPart[] => [
  m(left),
  { word: "or" },
  m(right),
];

const questions: Question[] = [
  {
    number: 1,
    prompt: "q1",
    formula: String.raw`2^{4x-1}>8^{x+2}`,
    options: [
      [m(String.raw`x<7`)],
      [m(String.raw`x<5`)],
      [m(String.raw`x>5`)],
      [m(String.raw`x>7`)],
      [m(String.raw`x<-7`)],
    ],
  },
  {
    number: 2,
    prompt: "q2",
    formula: String.raw`\left(\frac{1}{3}\right)^{x^2+4x-2}<\left(\frac{1}{3}\right)^{x^2+x+7}`,
    options: [
      [m(String.raw`x<3`)],
      [m(String.raw`x>3`)],
      [m(String.raw`x>-3`)],
      [m(String.raw`-3<x<3`)],
      [m(String.raw`0<x<3`)],
    ],
  },
  {
    number: 3,
    prompt: "q3",
    formula: String.raw`5^{x^2-2x-8}<1`,
    options: [
      [m(String.raw`-2<x<4`)],
      [m(String.raw`-4<x<2`)],
      either(String.raw`x<-2`, String.raw`x>4`),
      either(String.raw`x<-4`, String.raw`x>2`),
      [m(String.raw`2<x<4`)],
    ],
  },
  {
    number: 4,
    prompt: "q4",
    formula: String.raw`4^{x+2}<\sqrt{8^{x+3}}`,
    options: [
      [m(String.raw`\{x\mid x<-1\}`)],
      [m(String.raw`\{x\mid x>1\}`)],
      [m(String.raw`\{x\mid x<1\}`)],
      [m(String.raw`\{x\mid x>-1\}`)],
      [m(String.raw`\{x\mid 0<x<1\}`)],
    ],
  },
  {
    number: 5,
    prompt: "q5",
    formula: String.raw`5^{2x}-6\cdot5^x+5<0`,
    options: [
      [m(String.raw`1<x<5`)],
      [m(String.raw`0<x<1`)],
      [m(String.raw`x<0`)],
      [m(String.raw`x>1`)],
      [m(String.raw`-1<x<0`)],
    ],
  },
  {
    number: 6,
    prompt: "q6",
    formula: String.raw`3^{2x}-6\cdot3^x-27>0`,
    options: [
      [m(String.raw`x>9`)],
      [m(String.raw`x>-3`)],
      [m(String.raw`-3<x<9`)],
      either(String.raw`x<-1`, String.raw`x>2`),
      [m(String.raw`x>2`)],
    ],
  },
  {
    number: 7,
    prompt: "q7",
    formula: String.raw`4^x-2^{x+1}-48>0`,
    options: [
      [m(String.raw`-6<x<8`)],
      [m(String.raw`-3<x<3`)],
      [m(String.raw`x<3`)],
      [m(String.raw`x>3`)],
      [m(String.raw`x>8`)],
    ],
  },
  {
    number: 8,
    prompt: "q8",
    formula: String.raw`9\cdot3^{x^2+1}>\left(\frac{1}{3}\right)^{5x+3}`,
    options: [
      either(String.raw`x<2`, String.raw`x>3`),
      [m(String.raw`-3<x<-2`)],
      either(String.raw`x<-3`, String.raw`x>-2`),
      either(String.raw`x<-2`, String.raw`x>3`),
      [m(String.raw`2<x<3`)],
    ],
  },
  {
    number: 9,
    prompt: "q9",
    options: [
      [m(String.raw`x>2`)],
      [m(String.raw`x>1`)],
      [m(String.raw`x>0`)],
      [m(String.raw`x<1`)],
      [m(String.raw`x<2`)],
    ],
  },
  {
    number: 10,
    prompt: "q10",
    options: [
      [m(String.raw`x>1`)],
      [m(String.raw`x>0`)],
      [m(String.raw`0<x<1`)],
      [m(String.raw`x<0`)],
      [m(String.raw`2<x<3`)],
    ],
  },
];

const optionLabels = ["A", "B", "C", "D", "E"];

const SmaPertidaksamaanEksponenLatihanPage = () => {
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

  const renderPrompt = (prompt: string) =>
    prompt.split(/(\[\[[\s\S]*?\]\])/g).map((part, index) =>
      part.startsWith("[[") && part.endsWith("]]") ? (
        <InlineMath key={index} math={part.slice(2, -2)} />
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
          <div className="mt-5 flex flex-wrap gap-x-12 gap-y-2 font-body text-sm sm:text-base">
            <span>{t.nameLabel} : ______________________________</span>
            <span>{t.classLabel} : ____________</span>
          </div>
          <p className="mt-2 border-b-2 border-slate-800 pb-2 font-body text-sm italic sm:text-base">
            {t.instruction}
          </p>
        </header>

        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-body text-sm text-slate-600">
            {t.selectedCount(Object.keys(selected).length, questions.length)}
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
          {questions.map((question) => {
            const chosen = selected[question.number];
            return (
              <article
                key={question.number}
                className="rounded-sm border border-slate-300 bg-white px-5 py-4 shadow-sm sm:px-7"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 font-body text-base font-medium">
                    {question.number}.
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-body text-sm leading-7 sm:text-base">
                      {renderPrompt(t.prompts[question.prompt])}
                    </p>
                    {question.formula && (
                      <div className="my-3 overflow-x-auto text-center text-lg">
                        <InlineMath math={question.formula} />
                      </div>
                    )}
                    <div className="grid gap-2 sm:grid-cols-2">
                      {question.options.map((option, optionIndex) => {
                        const isChosen = chosen === optionIndex;
                        const label = optionLabels[optionIndex];
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() =>
                              selectOption(question.number, optionIndex)
                            }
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
                            <span className="flex min-w-0 flex-wrap items-center gap-x-1 overflow-x-auto">
                              {option.map((part, partIndex) =>
                                "math" in part ? (
                                  <InlineMath
                                    key={partIndex}
                                    math={part.math}
                                  />
                                ) : (
                                  <span key={partIndex}>{t.or}</span>
                                ),
                              )}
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

export default SmaPertidaksamaanEksponenLatihanPage;
