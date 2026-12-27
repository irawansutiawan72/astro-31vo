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
  title: "Latihan Fungsi Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tanggal",
  instruction: "Pilihlah satu jawaban yang paling tepat.",
  reset: "Hapus pilihan",
  back: "Kembali ke subtopik",
  graphAlt: "Grafik fungsi logaritma",
  optionGraphAlt: (label: string) => `Grafik pilihan ${label}`,
  chooseOption: (label: string) => `Pilihan ${label}`,
  selectedCount: (selected: number, total: number) =>
    `${selected} dari ${total} dipilih`,
  prompts: [
    "Di titik manakah kurva [[y=\\log_5(x-2)]] berpotongan dengan sumbu-[[x]]?",
    "Manakah fungsi berikut yang grafiknya selalu turun (monoton turun)?",
    "Perhatikan kurva berikut. Fungsi yang digambarkannya adalah …",
    "Sketsa yang tepat untuk fungsi [[y=\\log_{\\frac{1}{3}}x]] adalah …",
    "Manakah sketsa yang menunjukkan grafik [[y=\\log_{\\frac{1}{2}}\\frac{1}{x}]]?",
    "Jika [[y=\\log\\frac{1}{x^2}]], bentuk grafiknya adalah …",
    "Amati grafik di bawah ini, lalu tentukan persamaan fungsinya.",
    "Berapakah nilai terbesar yang dapat dicapai [[f(x)=\\log_3(x+3)+\\log_3(15-x)]]?",
  ],
};

type T = typeof id;

const en: T = {
  title: "Logarithmic Function Practice",
  name: "Name",
  class: "Class",
  date: "Date",
  instruction: "Choose the best answer.",
  reset: "Clear answers",
  back: "Back to topics",
  graphAlt: "Graph of a logarithmic function",
  optionGraphAlt: (label) => `Graph option ${label}`,
  chooseOption: (label) => `Option ${label}`,
  selectedCount: (selected, total) => `${selected} of ${total} selected`,
  prompts: [
    "At which point does the curve [[y=\\log_5(x-2)]] intersect the [[x]]-axis?",
    "Which function has a graph that is always decreasing?",
    "Look at the curve. Which function does it represent?",
    "Which sketch represents the function [[y=\\log_{\\frac{1}{3}}x]]?",
    "Which sketch represents the graph of [[y=\\log_{\\frac{1}{2}}\\frac{1}{x}]]?",
    "If [[y=\\log\\frac{1}{x^2}]], which graph represents it?",
    "Study the graph below and determine its function.",
    "What is the greatest value that [[f(x)=\\log_3(x+3)+\\log_3(15-x)]] can attain?",
  ],
};

const msMY: T = {
  title: "Latihan Fungsi Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tarikh",
  instruction: "Pilih satu jawapan yang paling tepat.",
  reset: "Padam pilihan",
  back: "Kembali ke topik",
  graphAlt: "Graf fungsi logaritma",
  optionGraphAlt: (label) => `Graf pilihan ${label}`,
  chooseOption: (label) => `Pilihan ${label}`,
  selectedCount: (selected, total) => `${selected} daripada ${total} dipilih`,
  prompts: [
    "Pada titik manakah lengkung [[y=\\log_5(x-2)]] memotong paksi-[[x]]?",
    "Fungsi yang manakah grafnya sentiasa menurun?",
    "Perhatikan lengkung berikut. Fungsi yang digambarkan ialah …",
    "Lakaran yang manakah mewakili fungsi [[y=\\log_{\\frac{1}{3}}x]]?",
    "Lakaran yang manakah menunjukkan graf [[y=\\log_{\\frac{1}{2}}\\frac{1}{x}]]?",
    "Jika [[y=\\log\\frac{1}{x^2}]], bentuk grafnya ialah …",
    "Perhatikan graf di bawah, kemudian tentukan persamaannya.",
    "Berapakah nilai terbesar yang boleh dicapai oleh [[f(x)=\\log_3(x+3)+\\log_3(15-x)]]?",
  ],
};

const ja: T = {
  title: "対数関数の練習",
  name: "名前",
  class: "クラス",
  date: "日付",
  instruction: "最も適切な答えを1つ選びなさい。",
  reset: "選択をクリア",
  back: "トピックに戻る",
  graphAlt: "対数関数のグラフ",
  optionGraphAlt: (label) => `選択肢${label}のグラフ`,
  chooseOption: (label) => `選択肢${label}`,
  selectedCount: (selected, total) => `${total}問中${selected}問を選択`,
  prompts: [
    "曲線 [[y=\\log_5(x-2)]] が [[x]] 軸と交わる点はどれですか。",
    "グラフが常に減少する関数はどれですか。",
    "次の曲線を見てください。この曲線を表す関数はどれですか。",
    "関数 [[y=\\log_{\\frac{1}{3}}x]] を表すグラフはどれですか。",
    "[[y=\\log_{\\frac{1}{2}}\\frac{1}{x}]] のグラフを表すものはどれですか。",
    "[[y=\\log\\frac{1}{x^2}]] のグラフはどれですか。",
    "下のグラフを見て、関数の式を求めなさい。",
    "[[f(x)=\\log_3(x+3)+\\log_3(15-x)]] の最大値はいくつですか。",
  ],
};

const zhCN: T = {
  title: "对数函数练习",
  name: "姓名",
  class: "班级",
  date: "日期",
  instruction: "请选择一个最恰当的答案。",
  reset: "清除选择",
  back: "返回主题",
  graphAlt: "对数函数图像",
  optionGraphAlt: (label) => `选项${label}的图像`,
  chooseOption: (label) => `选项${label}`,
  selectedCount: (selected, total) => `已选择${selected}/${total}题`,
  prompts: [
    "曲线 [[y=\\log_5(x-2)]] 与 [[x]] 轴交于哪一点？",
    "下列哪个函数的图像始终单调递减？",
    "观察下面的曲线。它表示哪个函数？",
    "哪个图像表示函数 [[y=\\log_{\\frac{1}{3}}x]]？",
    "哪个图像表示函数 [[y=\\log_{\\frac{1}{2}}\\frac{1}{x}]]？",
    "若 [[y=\\log\\frac{1}{x^2}]]，哪个图像符合它？",
    "观察下方图像，并确定函数表达式。",
    "[[f(x)=\\log_3(x+3)+\\log_3(15-x)]] 能取得的最大值是多少？",
  ],
};

const ru: T = {
  title: "Практика: логарифмическая функция",
  name: "Имя",
  class: "Класс",
  date: "Дата",
  instruction: "Выберите наиболее подходящий ответ.",
  reset: "Сбросить выбор",
  back: "Вернуться к темам",
  graphAlt: "График логарифмической функции",
  optionGraphAlt: (label) => `График варианта ${label}`,
  chooseOption: (label) => `Вариант ${label}`,
  selectedCount: (selected, total) => `Выбрано ${selected} из ${total}`,
  prompts: [
    "В какой точке кривая [[y=\\log_5(x-2)]] пересекает ось [[x]]?",
    "График какой функции всегда убывает?",
    "Рассмотрите кривую. Какая функция изображена?",
    "Какой график соответствует функции [[y=\\log_{\\frac{1}{3}}x]]?",
    "Какой график соответствует функции [[y=\\log_{\\frac{1}{2}}\\frac{1}{x}]]?",
    "Если [[y=\\log\\frac{1}{x^2}]], какой график ей соответствует?",
    "Рассмотрите график ниже и определите функцию.",
    "Каково наибольшее значение функции [[f(x)=\\log_3(x+3)+\\log_3(15-x)]]?",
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

type Option = { math: string } | { image: string };
type Question = { options: Option[]; illustration?: string };

const graphAsset = (name: string) =>
  `/images/sma/fungsi-logaritma/${name}`;
const optionLabels = ["A", "B", "C", "D", "E"];

const questions: Question[] = [
  {
    options: [
      { math: String.raw`(0,\,1)` },
      { math: String.raw`(2,\,0)` },
      { math: String.raw`(3,\,0)` },
      { math: String.raw`(5,\,0)` },
      { math: String.raw`(0,\,3)` },
    ],
  },
  {
    options: [
      { math: String.raw`y=\log_2x` },
      { math: String.raw`y=\log_3x` },
      { math: String.raw`y=\log_{\frac{1}{5}}x` },
      { math: String.raw`y=\log_{\frac{1}{4}}\frac{1}{x}` },
      { math: String.raw`y=\log_7x` },
    ],
  },
  {
    illustration: graphAsset("soal-3-grafik.png"),
    options: [
      { math: String.raw`y=2^x` },
      { math: String.raw`y=\left(\frac{1}{2}\right)^x` },
      { math: String.raw`y=\log_x2` },
      { math: String.raw`y=\log_2x` },
      { math: String.raw`y=\log_2\frac{1}{x}` },
    ],
  },
  {
    options: optionLabels.map((label) => ({
      image: graphAsset(`soal-4-${label.toLowerCase()}.png`),
    })),
  },
  {
    options: optionLabels.map((label) => ({
      image: graphAsset(`soal-5-${label.toLowerCase()}.png`),
    })),
  },
  {
    options: optionLabels.map((label) => ({
      image: graphAsset(`soal-6-${label.toLowerCase()}.png`),
    })),
  },
  {
    illustration: graphAsset("soal-7-grafik.png"),
    options: [
      { math: String.raw`y=\log_3(x+3)` },
      { math: String.raw`y=\log_3x` },
      { math: String.raw`y=\log_3(3x)` },
      { math: String.raw`y=\log_3(x-3)` },
      { math: String.raw`y=\log_3(x^2)` },
    ],
  },
  {
    options: [
      { math: "81" },
      { math: "27" },
      { math: "9" },
      { math: "4" },
      { math: "2" },
    ],
  },
];

const SmaFungsiLogaritmaLatihanPage = () => {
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
      /\\log_(\{\\frac\{1\}\{\d+\}\}|[A-Za-z0-9])/g,
      (_match, base: string) =>
        `{}^{${base.startsWith("{") ? base.slice(1, -1) : base}}\\log `,
    );

  const renderPrompt = (prompt: string) =>
    prompt.split(/(\[\[[\s\S]*?\]\])/g).map((part, index) =>
      part.startsWith("[[") && part.endsWith("]]") ? (
        <InlineMath key={index} math={renderMath(part.slice(2, -2))} />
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
          {questions.map((question, questionIndex) => {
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
                      {renderPrompt(t.prompts[questionIndex])}
                    </p>
                    {question.illustration && (
                      <img
                        src={question.illustration}
                        alt={t.graphAlt}
                        className="mx-auto my-3 h-auto w-full max-w-[280px]"
                      />
                    )}
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {question.options.map((option, optionIndex) => {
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
                            {"image" in option ? (
                              <img
                                src={option.image}
                                alt={t.optionGraphAlt(label)}
                                className="mx-auto h-auto w-full max-w-[240px]"
                              />
                            ) : (
                              <>
                                <span className="w-5 shrink-0 font-medium">
                                  {label}.
                                </span>
                                <span className="min-w-0 overflow-x-auto">
                                  <InlineMath math={renderMath(option.math)} />
                                </span>
                              </>
                            )}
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

export default SmaFungsiLogaritmaLatihanPage;
