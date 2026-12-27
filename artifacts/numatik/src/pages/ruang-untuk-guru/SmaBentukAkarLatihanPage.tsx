import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";

const id = {
  title: "LATIHAN SOAL BENTUK AKAR",
  nameLabel: "Nama",
  classLabel: "Kelas",
  instruction: "Pilihlah satu jawaban yang paling tepat!",
  reset: "Hapus pilihan",
  back: "Kembali ke subtopik",
  chooseOption: (label: string) => `Pilihan ${label}`,
  selectedCount: (selected: number, total: number) =>
    `${selected} dari ${total} dipilih`,
  prompts: {
    q1: "Hitunglah hasil dari bentuk berikut.",
    q2: "Bentuk sederhana dari akar di bawah ini adalah ....",
    q3: "Sederhanakanlah bentuk akar berikut.",
    q4: "Tentukan nilai dari bentuk berikut.",
    q5: "Hasil penjumlahan dan pengurangan berikut adalah ....",
    q6: "Sederhanakan setiap suku, lalu tentukan jumlahnya.",
    q7: "Berapakah hasil dari operasi bentuk akar berikut?",
    q8: "Tentukan hasil perkalian berikut.",
    q9: "Hasil pembagian bentuk akar berikut adalah ....",
    q10: "Kerjakan dari kiri ke kanan, lalu tentukan hasilnya.",
    q11: "Nilai dari pecahan bentuk akar berikut adalah ....",
    q12: "Rasionalkan penyebut pecahan berikut.",
    q13: "Bentuk rasional dari pecahan berikut adalah ....",
    q14: "Dengan mengalikan bentuk sekawan, sederhanakanlah pecahan berikut.",
    q15: "Rasionalkan lalu sederhanakan bentuk berikut.",
    q16: "Untuk ",
    q16End: ", bentuk sederhana dari pecahan berikut adalah ....",
    q17: "Tantangan: rasionalkan penyebut yang terdiri atas tiga suku ini.",
    q18: "Ubahlah bentuk akar berikut menjadi lebih sederhana.",
    q19: "Bentuk lain yang senilai dengan akar berikut adalah ....",
    q20: "Tentukan bentuk paling sederhana dari akar bertingkat berikut.",
  },
};

type T = typeof id;

const en: T = {
  title: "RADICALS PRACTICE",
  nameLabel: "Name",
  classLabel: "Class",
  instruction: "Choose the best answer!",
  reset: "Clear answers",
  back: "Back to topics",
  chooseOption: (label) => `Option ${label}`,
  selectedCount: (selected, total) => `${selected} of ${total} selected`,
  prompts: {
    q1: "Calculate the value of the following expression.",
    q2: "The simplified form of the radical below is ....",
    q3: "Simplify the following radical.",
    q4: "Find the value of the following expression.",
    q5: "The result of the following addition and subtraction is ....",
    q6: "Simplify each term, then find their sum.",
    q7: "What is the result of the following radical operation?",
    q8: "Find the result of the following product.",
    q9: "The result of the following radical division is ....",
    q10: "Work from left to right, then find the result.",
    q11: "The value of the following radical fraction is ....",
    q12: "Rationalize the denominator of the following fraction.",
    q13: "The rationalized form of the following fraction is ....",
    q14: "Multiply by the conjugate to simplify the following fraction.",
    q15: "Rationalize and then simplify the following expression.",
    q16: "For ",
    q16End: ", the simplified form of the following fraction is ....",
    q17: "Challenge: rationalize this denominator, which has three terms.",
    q18: "Rewrite the following radical in simpler form.",
    q19: "An equivalent form of the following radical is ....",
    q20: "Find the simplest form of the following nested radical.",
  },
};

const msMY: T = {
  title: "LATIHAN BENTUK AKAR",
  nameLabel: "Nama",
  classLabel: "Kelas",
  instruction: "Pilih satu jawapan yang paling tepat!",
  reset: "Padam pilihan",
  back: "Kembali ke topik",
  chooseOption: (label) => `Pilihan ${label}`,
  selectedCount: (selected, total) => `${selected} daripada ${total} dipilih`,
  prompts: {
    q1: "Hitung hasil bagi ungkapan berikut.",
    q2: "Bentuk ringkas bagi punca kuasa dua di bawah ialah ....",
    q3: "Ringkaskan bentuk punca kuasa dua berikut.",
    q4: "Tentukan nilai ungkapan berikut.",
    q5: "Hasil tambah dan tolak berikut ialah ....",
    q6: "Ringkaskan setiap sebutan, kemudian tentukan jumlahnya.",
    q7: "Berapakah hasil operasi bentuk punca kuasa dua berikut?",
    q8: "Tentukan hasil darab berikut.",
    q9: "Hasil bahagi bentuk punca kuasa dua berikut ialah ....",
    q10: "Kira dari kiri ke kanan, kemudian tentukan hasilnya.",
    q11: "Nilai pecahan bentuk punca kuasa dua berikut ialah ....",
    q12: "Rasionalkan penyebut pecahan berikut.",
    q13: "Bentuk rasional bagi pecahan berikut ialah ....",
    q14: "Darabkan dengan bentuk sekawan untuk meringkaskan pecahan berikut.",
    q15: "Rasionalkan, kemudian ringkaskan bentuk berikut.",
    q16: "Bagi ",
    q16End: ", bentuk ringkas pecahan berikut ialah ....",
    q17: "Cabaran: rasionalkan penyebut yang mempunyai tiga sebutan ini.",
    q18: "Tukarkan bentuk punca kuasa dua berikut kepada bentuk yang lebih ringkas.",
    q19: "Bentuk lain yang setara dengan punca kuasa dua berikut ialah ....",
    q20: "Tentukan bentuk paling ringkas bagi punca kuasa dua berlapis berikut.",
  },
};

const ja: T = {
  title: "根号の練習問題",
  nameLabel: "名前",
  classLabel: "クラス",
  instruction: "最も適切な答えを1つ選びなさい。",
  reset: "選択をクリア",
  back: "トピックに戻る",
  chooseOption: (label) => `選択肢${label}`,
  selectedCount: (selected, total) => `${total}問中${selected}問を選択`,
  prompts: {
    q1: "次の式の値を求めなさい。",
    q2: "次の根号を簡単にすると ....",
    q3: "次の根号を簡単にしなさい。",
    q4: "次の式の値を求めなさい。",
    q5: "次の加法と減法の結果は ....",
    q6: "各項を簡単にしてから、和を求めなさい。",
    q7: "次の根号の計算結果はいくつですか。",
    q8: "次の積の値を求めなさい。",
    q9: "次の根号の商は ....",
    q10: "左から右へ計算し、結果を求めなさい。",
    q11: "次の根号を含む分数の値は ....",
    q12: "次の分数の分母を有理化しなさい。",
    q13: "次の分数を有理化した形は ....",
    q14: "共役な式を掛けて、次の分数を簡単にしなさい。",
    q15: "次の式を有理化して簡単にしなさい。",
    q16: "",
    q16End: " のとき、次の分数を簡単にした形は ....",
    q17: "挑戦問題：3つの項からなる分母を有理化しなさい。",
    q18: "次の根号をより簡単な形にしなさい。",
    q19: "次の根号と等しい形は ....",
    q20: "次の二重根号を最も簡単な形にしなさい。",
  },
};

const zhCN: T = {
  title: "根式练习题",
  nameLabel: "姓名",
  classLabel: "班级",
  instruction: "请选择一个最合适的答案！",
  reset: "清除选择",
  back: "返回主题",
  chooseOption: (label) => `选项${label}`,
  selectedCount: (selected, total) => `已选择${selected}题，共${total}题`,
  prompts: {
    q1: "计算下列式子的值。",
    q2: "下列根式的最简形式是....",
    q3: "化简下列根式。",
    q4: "求下列式子的值。",
    q5: "下列加减运算的结果是....",
    q6: "先化简每一项，再求它们的和。",
    q7: "下列根式运算的结果是多少？",
    q8: "求下列乘积的结果。",
    q9: "下列根式除法的结果是....",
    q10: "从左向右计算，然后求结果。",
    q11: "下列根式分数的值是....",
    q12: "有理化下列分数的分母。",
    q13: "下列分数的有理化形式是....",
    q14: "乘以共轭式，化简下列分数。",
    q15: "有理化并化简下列式子。",
    q16: "当",
    q16End: "时，下列分数的最简形式是....",
    q17: "挑战：有理化这个含有三项的分母。",
    q18: "将下列根式化为更简洁的形式。",
    q19: "与下列根式等值的另一种形式是....",
    q20: "求下列多重根式的最简形式。",
  },
};

const ru: T = {
  title: "УПРАЖНЕНИЯ: КОРНИ",
  nameLabel: "Имя",
  classLabel: "Класс",
  instruction: "Выберите один наиболее подходящий ответ!",
  reset: "Сбросить выбор",
  back: "Вернуться к темам",
  chooseOption: (label) => `Вариант ${label}`,
  selectedCount: (selected, total) => `Выбрано ${selected} из ${total}`,
  prompts: {
    q1: "Вычислите значение выражения.",
    q2: "Упрощённый вид приведённого радикала — ....",
    q3: "Упростите следующий радикал.",
    q4: "Найдите значение выражения.",
    q5: "Результат сложения и вычитания равен ....",
    q6: "Упростите каждое слагаемое, затем найдите их сумму.",
    q7: "Чему равен результат следующего действия с радикалами?",
    q8: "Найдите результат произведения.",
    q9: "Результат деления радикалов равен ....",
    q10: "Выполните действия слева направо и найдите результат.",
    q11: "Значение дроби с радикалами равно ....",
    q12: "Рационализируйте знаменатель дроби.",
    q13: "Рационализированный вид дроби — ....",
    q14: "Умножьте на сопряжённое выражение и упростите дробь.",
    q15: "Рационализируйте и упростите выражение.",
    q16: "При ",
    q16End: " упрощённый вид дроби равен ....",
    q17: "Задача со звёздочкой: рационализируйте знаменатель из трёх слагаемых.",
    q18: "Представьте радикал в более простом виде.",
    q19: "Равносильная форма данного радикала — ....",
    q20: "Найдите наиболее простой вид вложенного радикала.",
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
type Question = {
  number: number;
  prompt: PromptKey;
  formula: string;
  options: string[];
};

const questions: Question[] = [
  {
    number: 1,
    prompt: "q1",
    formula: String.raw`\left(\sqrt{\sqrt{81}}\right)^2`,
    options: ["3", "6", "9", "27", "81"],
  },
  {
    number: 2,
    prompt: "q2",
    formula: String.raw`\sqrt{75}`,
    options: [
      String.raw`3\sqrt{5}`,
      String.raw`5\sqrt{3}`,
      String.raw`5\sqrt{5}`,
      String.raw`15\sqrt{5}`,
      String.raw`25\sqrt{3}`,
    ],
  },
  {
    number: 3,
    prompt: "q3",
    formula: String.raw`\sqrt{180}`,
    options: [
      String.raw`5\sqrt{6}`,
      String.raw`9\sqrt{2}`,
      String.raw`3\sqrt{10}`,
      String.raw`6\sqrt{5}`,
      String.raw`6\sqrt{3}`,
    ],
  },
  {
    number: 4,
    prompt: "q4",
    formula: String.raw`\sqrt{144\cdot49}`,
    options: ["74", "84", "94", "96", "193"],
  },
  {
    number: 5,
    prompt: "q5",
    formula: String.raw`6\sqrt{7}-2\sqrt{7}+3\sqrt{7}`,
    options: [
      String.raw`5\sqrt{7}`,
      String.raw`6\sqrt{7}`,
      String.raw`11\sqrt{7}`,
      String.raw`\sqrt{7}`,
      String.raw`7\sqrt{7}`,
    ],
  },
  {
    number: 6,
    prompt: "q6",
    formula: String.raw`\sqrt{18}+\sqrt{50}+\sqrt{98}`,
    options: [
      String.raw`12\sqrt{2}`,
      String.raw`13\sqrt{2}`,
      String.raw`15\sqrt{2}`,
      String.raw`17\sqrt{2}`,
      String.raw`\sqrt{166}`,
    ],
  },
  {
    number: 7,
    prompt: "q7",
    formula: String.raw`\sqrt{20}+\sqrt{45}-\sqrt{180}`,
    options: [
      String.raw`-\sqrt{5}`,
      "0",
      String.raw`\sqrt{5}`,
      String.raw`-2\sqrt{5}`,
      String.raw`2\sqrt{5}`,
    ],
  },
  {
    number: 8,
    prompt: "q8",
    formula: String.raw`\sqrt{3}\cdot\sqrt{5}\cdot\sqrt{15}`,
    options: ["5", "10", "15", "30", String.raw`\sqrt{23}`],
  },
  {
    number: 9,
    prompt: "q9",
    formula: String.raw`\sqrt{80}\div\sqrt{5}`,
    options: ["2", String.raw`\sqrt{5}`, "3", "4", "16"],
  },
  {
    number: 10,
    prompt: "q10",
    formula: String.raw`\sqrt{90}\div\sqrt{5}\cdot\sqrt{2}`,
    options: ["3", "6", "9", String.raw`3\sqrt{2}`, "18"],
  },
  {
    number: 11,
    prompt: "q11",
    formula: String.raw`\frac{\sqrt{28}+\sqrt{63}-\sqrt{112}}{\sqrt{175}}`,
    options: ["0", String.raw`\frac{1}{5}`, "1", String.raw`\sqrt{7}`, "5"],
  },
  {
    number: 12,
    prompt: "q12",
    formula: String.raw`\frac{6}{\sqrt{3}}`,
    options: [
      String.raw`6\sqrt{3}`,
      String.raw`3\sqrt{2}`,
      String.raw`2\sqrt{3}`,
      String.raw`\sqrt{3}`,
      String.raw`\frac{1}{2}\sqrt{3}`,
    ],
  },
  {
    number: 13,
    prompt: "q13",
    formula: String.raw`\frac{\sqrt{3}}{\sqrt{7}}`,
    options: [
      String.raw`\frac{1}{3}\sqrt{21}`,
      String.raw`\frac{1}{7}\sqrt{21}`,
      String.raw`\frac{3}{7}\sqrt{7}`,
      String.raw`\frac{7}{3}\sqrt{3}`,
      String.raw`\sqrt{21}`,
    ],
  },
  {
    number: 14,
    prompt: "q14",
    formula: String.raw`\frac{4}{\sqrt{7}-\sqrt{11}}`,
    options: [
      String.raw`\sqrt{7}+\sqrt{11}`,
      String.raw`\sqrt{11}-\sqrt{7}`,
      String.raw`-\sqrt{7}-\sqrt{11}`,
      String.raw`\sqrt{7}-\sqrt{11}`,
      "-4",
    ],
  },
  {
    number: 15,
    prompt: "q15",
    formula: String.raw`\frac{5-\sqrt{3}}{5+\sqrt{3}}`,
    options: [
      String.raw`\frac{14}{11}+\frac{5}{11}\sqrt{3}`,
      String.raw`1-\frac{5}{11}\sqrt{3}`,
      String.raw`\frac{14}{11}-\frac{10}{11}\sqrt{3}`,
      String.raw`\frac{14}{11}-\frac{5}{11}\sqrt{3}`,
      String.raw`1+\frac{5}{11}\sqrt{3}`,
    ],
  },
  {
    number: 16,
    prompt: "q16",
    formula: String.raw`\frac{\sqrt{a+2}+\sqrt{a}}{\sqrt{a+2}-\sqrt{a}}`,
    options: [
      String.raw`a+1+\sqrt{a(a+2)}`,
      String.raw`a+1-\sqrt{a(a+2)}`,
      String.raw`2a+2+\sqrt{a(a+2)}`,
      String.raw`\sqrt{a(a+2)}-a-1`,
      String.raw`1+\sqrt{a}`,
    ],
  },
  {
    number: 17,
    prompt: "q17",
    formula: String.raw`\frac{20}{\sqrt{2}+\sqrt{5}+\sqrt{7}}`,
    options: [
      String.raw`2\sqrt{5}-5\sqrt{2}-\sqrt{70}`,
      String.raw`2\sqrt{5}+5\sqrt{2}+\sqrt{70}`,
      String.raw`-2\sqrt{70}`,
      String.raw`\sqrt{70}`,
      String.raw`2\sqrt{5}+5\sqrt{2}-\sqrt{70}`,
    ],
  },
  {
    number: 18,
    prompt: "q18",
    formula: String.raw`\sqrt{10-2\sqrt{21}}`,
    options: [
      String.raw`\sqrt{7}+\sqrt{3}`,
      String.raw`\sqrt{3}-\sqrt{7}`,
      String.raw`\sqrt{7}-\sqrt{3}`,
      String.raw`\sqrt{10}-\sqrt{21}`,
      String.raw`5-\sqrt{2}`,
    ],
  },
  {
    number: 19,
    prompt: "q19",
    formula: String.raw`\sqrt{27+10\sqrt{2}}`,
    options: [
      String.raw`9+\sqrt{2}`,
      String.raw`5-\sqrt{2}`,
      String.raw`3+\sqrt{2}`,
      String.raw`5+\sqrt{2}`,
      String.raw`10+\sqrt{2}`,
    ],
  },
  {
    number: 20,
    prompt: "q20",
    formula: String.raw`\sqrt{49+20\sqrt{6}}`,
    options: [
      String.raw`\sqrt{3}-\sqrt{2}`,
      String.raw`\sqrt{3}+\sqrt{2}`,
      String.raw`2+\sqrt{6}`,
      String.raw`5+2\sqrt{6}`,
      String.raw`1+\sqrt{6}`,
    ],
  },
];

const optionLabels = ["A", "B", "C", "D", "E"];

const SmaBentukAkarLatihanPage = () => {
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
            const prompt = t.prompts[question.prompt];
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
                      {question.number === 16 ? (
                        <>
                          {prompt}
                          <InlineMath math="a>0" />
                          {t.prompts.q16End}
                        </>
                      ) : (
                        prompt
                      )}
                    </p>
                    <div className="my-3 overflow-x-auto text-center text-lg">
                      <InlineMath math={question.formula} />
                    </div>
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
                            <span className="min-w-0 overflow-x-auto">
                              <InlineMath math={option} />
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

export default SmaBentukAkarLatihanPage;
