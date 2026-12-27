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
  title: "LATIHAN SOAL FUNGSI EKSPONEN",
  nameLabel: "Nama",
  classLabel: "Kelas",
  instruction: "Pilihlah satu jawaban yang paling tepat!",
  reset: "Hapus pilihan",
  back: "Kembali ke subtopik",
  graphAlt: "Grafik fungsi eksponen",
  optionGraphAlt: (label: string) => `Grafik pilihan ${label}`,
  chooseOption: (label: string) => `Pilihan ${label}`,
  selectedCount: (selected: number, total: number) =>
    `${selected} dari ${total} dipilih`,
  text: {
    q1Start: "Diketahui sebuah fungsi ",
    q1Middle: ". Berapakah nilai ",
    q1End: "?",
    q2Start: "Ifa menggambar kurva ",
    q2Middle:
      " pada bidang koordinat. Pernyataan yang benar tentang kurva tersebut adalah ....",
    q3: "Perhatikan grafik berikut! Persamaan fungsi yang sesuai dengan kurva tersebut adalah ....",
    q4Start: "Jika ",
    q4End:
      ", di titik manakah grafik fungsi itu menyentuh atau memotong sumbu Y?",
    q5: "Manakah sketsa yang paling tepat untuk menggambarkan fungsi ",
    q5End: "?",
    q6Start: "Diberikan fungsi ",
    q6WithBase: " dengan ",
    q6Middle: ". Di antara pernyataan berikut, mana yang ",
    q6Not: "bukan",
    q6End: " merupakan sifat grafiknya?",
    q6A: "Melalui titik ",
    q6AEnd: ".",
    q6B: "Selalu berada di atas sumbu X.",
    q6C: "Grafiknya turun dari kiri ke kanan.",
    q6D: "Memiliki asimtot garis ",
    q6E: "Grafiknya naik dari kiri ke kanan.",
    q7: "Dari lima fungsi di bawah ini, hanya satu yang grafiknya memotong sumbu X. Fungsi manakah itu?",
    q8: "Coba amati pilihan di bawah. Grafik mana yang mewakili fungsi ",
    q8End: "?",
    q9Start: "Kurva ",
    q9Middle: " akan berada di atas garis ",
    q9End: " apabila nilai ",
    q9Finish: " memenuhi ....",
    q10: "Sketsa grafik yang sesuai untuk fungsi ",
    q10End: " ditunjukkan oleh ....",
    q11Start: "Perhatikan fungsi ",
    q11Middle: ". Semua pernyataan berikut benar, ",
    q11Except: "kecuali",
    q11End: " ....",
    q2A: "Kurva memotong sumbu X di banyak titik.",
    q2B: "Seluruh bagian kurva terletak di atas sumbu X.",
    q2C: "Kurva memotong sumbu Y di dua titik.",
    q2D: "Kurva memotong sumbu X tepat di satu titik.",
    q2E: "Seluruh bagian kurva terletak di bawah sumbu X.",
    q11A: "Grafiknya selalu berada di atas sumbu X.",
    q11B: "Grafiknya melalui titik ",
    q11BEnd: ".",
    q11C: "Fungsinya monoton naik.",
    q11D: "Grafiknya memotong sumbu Y di titik ",
    q11DEnd: ".",
    q11E: "Garis ",
    q11F: " merupakan asimtotnya.",
  },
};

type T = typeof id;

const en: T = {
  title: "EXPONENTIAL FUNCTION PRACTICE",
  nameLabel: "Name",
  classLabel: "Class",
  instruction: "Choose the best answer!",
  reset: "Clear answers",
  back: "Back to topics",
  graphAlt: "Graph of an exponential function",
  optionGraphAlt: (label) => `Graph option ${label}`,
  chooseOption: (label) => `Option ${label}`,
  selectedCount: (selected, total) => `${selected} of ${total} selected`,
  text: {
    q1Start: "Given the function ",
    q1Middle: ". What is the value of ",
    q1End: "?",
    q2Start: "Alex sketches the curve ",
    q2Middle:
      " on a coordinate plane. Which statement about the curve is true? ....",
    q3: "Look at the graph! Which equation represents the curve? ....",
    q4Start: "If ",
    q4End: ", at which point does the graph touch or intersect the y-axis?",
    q5: "Which sketch best represents the function ",
    q5End: "?",
    q6Start: "Given the function ",
    q6WithBase: " with ",
    q6Middle: ". Which statement below is ",
    q6Not: "not",
    q6End: " a property of its graph?",
    q6A: "Passes through the point ",
    q6AEnd: ".",
    q6B: "Always lies above the x-axis.",
    q6C: "Decreases from left to right.",
    q6D: "Has the line ",
    q6E: "Increases from left to right.",
    q7: "Of the five functions below, only one graph intersects the x-axis. Which function is it?",
    q8: "Study the options below. Which graph represents the function ",
    q8End: "?",
    q9Start: "The curve ",
    q9Middle: " lies above the line ",
    q9End: " when ",
    q9Finish: " satisfies ....",
    q10: "The sketch representing the function ",
    q10End: " is shown by ....",
    q11Start: "Consider the function ",
    q11Middle: ". All the following statements are true, ",
    q11Except: "except",
    q11End: " ....",
    q2A: "The curve intersects the x-axis at many points.",
    q2B: "The entire curve lies above the x-axis.",
    q2C: "The curve intersects the y-axis at two points.",
    q2D: "The curve intersects the x-axis at exactly one point.",
    q2E: "The entire curve lies below the x-axis.",
    q11A: "Its graph always lies above the x-axis.",
    q11B: "Its graph passes through the point ",
    q11BEnd: ".",
    q11C: "The function is monotonically increasing.",
    q11D: "Its graph intersects the y-axis at ",
    q11DEnd: ".",
    q11E: "The line ",
    q11F: " is an asymptote.",
  },
};

const msMY: T = {
  title: "LATIHAN FUNGSI EKSPONEN",
  nameLabel: "Nama",
  classLabel: "Kelas",
  instruction: "Pilih satu jawapan yang paling tepat!",
  reset: "Padam pilihan",
  back: "Kembali ke topik",
  graphAlt: "Graf fungsi eksponen",
  optionGraphAlt: (label) => `Graf pilihan ${label}`,
  chooseOption: (label) => `Pilihan ${label}`,
  selectedCount: (selected, total) => `${selected} daripada ${total} dipilih`,
  text: {
    q1Start: "Diberi fungsi ",
    q1Middle: ". Berapakah nilai ",
    q1End: "?",
    q2Start: "Alex melakar lengkung ",
    q2Middle:
      " pada satah koordinat. Pernyataan yang benar tentang lengkung itu ialah ....",
    q3: "Perhatikan graf berikut! Persamaan fungsi yang sepadan dengan lengkung itu ialah ....",
    q4Start: "Jika ",
    q4End:
      ", pada titik manakah graf fungsi itu menyentuh atau memotong paksi Y?",
    q5: "Lakaran yang manakah paling tepat untuk mewakili fungsi ",
    q5End: "?",
    q6Start: "Diberi fungsi ",
    q6WithBase: " dengan ",
    q6Middle: ". Antara pernyataan berikut, yang manakah ",
    q6Not: "bukan",
    q6End: " sifat grafnya?",
    q6A: "Melalui titik ",
    q6AEnd: ".",
    q6B: "Sentiasa berada di atas paksi X.",
    q6C: "Grafnya menurun dari kiri ke kanan.",
    q6D: "Mempunyai garis ",
    q6E: "Grafnya menaik dari kiri ke kanan.",
    q7: "Daripada lima fungsi di bawah, hanya satu grafnya memotong paksi X. Fungsi yang manakah itu?",
    q8: "Perhatikan pilihan di bawah. Graf manakah yang mewakili fungsi ",
    q8End: "?",
    q9Start: "Lengkung ",
    q9Middle: " berada di atas garis ",
    q9End: " apabila nilai ",
    q9Finish: " memenuhi ....",
    q10: "Lakaran graf yang sepadan dengan fungsi ",
    q10End: " ditunjukkan oleh ....",
    q11Start: "Perhatikan fungsi ",
    q11Middle: ". Semua pernyataan berikut benar, ",
    q11Except: "kecuali",
    q11End: " ....",
    q2A: "Lengkung memotong paksi X pada banyak titik.",
    q2B: "Seluruh lengkung berada di atas paksi X.",
    q2C: "Lengkung memotong paksi Y pada dua titik.",
    q2D: "Lengkung memotong paksi X tepat pada satu titik.",
    q2E: "Seluruh lengkung berada di bawah paksi X.",
    q11A: "Grafnya sentiasa berada di atas paksi X.",
    q11B: "Grafnya melalui titik ",
    q11BEnd: ".",
    q11C: "Fungsinya menaik secara monoton.",
    q11D: "Grafnya memotong paksi Y pada titik ",
    q11DEnd: ".",
    q11E: "Garis ",
    q11F: " ialah asimptotnya.",
  },
};

const ja: T = {
  title: "指数関数の練習問題",
  nameLabel: "名前",
  classLabel: "クラス",
  instruction: "最も適切な答えを1つ選びなさい。",
  reset: "選択をクリア",
  back: "トピックに戻る",
  graphAlt: "指数関数のグラフ",
  optionGraphAlt: (label) => `選択肢${label}のグラフ`,
  chooseOption: (label) => `選択肢${label}`,
  selectedCount: (selected, total) => `${total}問中${selected}問を選択`,
  text: {
    q1Start: "関数 ",
    q1Middle: " が与えられています。 ",
    q1End: " の値は何ですか。",
    q2Start: "Alexさんが座標平面に曲線 ",
    q2Middle: " を描きます。この曲線について正しい説明はどれですか。....",
    q3: "次のグラフを見てください。この曲線に当てはまる関数の式はどれですか。....",
    q4Start: "関数 ",
    q4End: " のグラフがy軸に接する、または交わる点はどれですか。",
    q5: "関数 ",
    q5End: " を最もよく表すグラフはどれですか。",
    q6Start: "関数 ",
    q6WithBase: "（ただし ",
    q6Middle: "）。次のうち、",
    q6Not: "当てはまらない",
    q6End: " グラフの性質はどれですか。",
    q6A: "点 ",
    q6AEnd: "。",
    q6B: "グラフ全体がx軸より上にある。",
    q6C: "左から右へ下がる。",
    q6D: "直線 ",
    q6E: "左から右へ上がる。",
    q7: "次の5つの関数のうち、グラフがx軸と交わるものは1つだけです。どの関数ですか。",
    q8: "次の選択肢を見てください。関数 ",
    q8End: " を表すグラフはどれですか。",
    q9Start: "曲線 ",
    q9Middle: " が直線 ",
    q9End: " より上にあるとき、",
    q9Finish: " を満たすのはどれですか。....",
    q10: "関数 ",
    q10End: " を表すグラフはどれですか。....",
    q11Start: "関数 ",
    q11Middle: " について、次の説明はすべて正しいですが、",
    q11Except: "誤っているもの",
    q11End: " はどれですか。....",
    q2A: "曲線はx軸と多数の点で交わる。",
    q2B: "曲線全体がx軸より上にある。",
    q2C: "曲線はy軸と2点で交わる。",
    q2D: "曲線はx軸とちょうど1点で交わる。",
    q2E: "曲線全体がx軸より下にある。",
    q11A: "グラフは常にx軸より上にある。",
    q11B: "グラフは点 ",
    q11BEnd: "。",
    q11C: "関数は単調増加する。",
    q11D: "グラフはy軸と点 ",
    q11DEnd: "。",
    q11E: "直線 ",
    q11F: " は漸近線である。",
  },
};

const zhCN: T = {
  title: "指数函数练习题",
  nameLabel: "姓名",
  classLabel: "班级",
  instruction: "请选择一个最合适的答案！",
  reset: "清除选择",
  back: "返回主题",
  graphAlt: "指数函数图像",
  optionGraphAlt: (label) => `选项${label}的图像`,
  chooseOption: (label) => `选项${label}`,
  selectedCount: (selected, total) => `已选择${selected}题，共${total}题`,
  text: {
    q1Start: "已知函数 ",
    q1Middle: "。求 ",
    q1End: " 的值？",
    q2Start: "Alex在坐标平面上画出曲线 ",
    q2Middle: "。关于该曲线，正确的说法是....",
    q3: "观察下图！与该曲线相对应的函数表达式是....",
    q4Start: "若函数 ",
    q4End: " 的图像与y轴相切或相交于哪个点？",
    q5: "哪个草图最准确地表示函数 ",
    q5End: "？",
    q6Start: "已知函数 ",
    q6WithBase: "，其中 ",
    q6Middle: "。以下哪项",
    q6Not: "不是",
    q6End: "该图像的性质？",
    q6A: "经过点 ",
    q6AEnd: "。",
    q6B: "图像始终位于x轴上方。",
    q6C: "图像从左向右递减。",
    q6D: "直线 ",
    q6E: "图像从左向右递增。",
    q7: "下面五个函数中，只有一个函数的图像与x轴相交。它是哪一个？",
    q8: "观察下面的选项。哪个图像表示函数 ",
    q8End: "？",
    q9Start: "曲线 ",
    q9Middle: " 位于直线 ",
    q9End: " 上方时，",
    q9Finish: " 满足....",
    q10: "函数 ",
    q10End: " 对应的图像是....",
    q11Start: "观察函数 ",
    q11Middle: "。下列说法都正确，",
    q11Except: "除了",
    q11End: " 哪一项？....",
    q2A: "曲线与x轴有多个交点。",
    q2B: "曲线的全部部分都位于x轴上方。",
    q2C: "曲线与y轴有两个交点。",
    q2D: "曲线恰好与x轴有一个交点。",
    q2E: "曲线的全部部分都位于x轴下方。",
    q11A: "图像始终位于x轴上方。",
    q11B: "图像经过点 ",
    q11BEnd: "。",
    q11C: "函数单调递增。",
    q11D: "图像与y轴交于点 ",
    q11DEnd: "。",
    q11E: "直线 ",
    q11F: " 是它的渐近线。",
  },
};

const ru: T = {
  title: "ТРЕНИРОВКА: ПОКАЗАТЕЛЬНЫЕ ФУНКЦИИ",
  nameLabel: "Имя",
  classLabel: "Класс",
  instruction: "Выберите один наиболее подходящий ответ!",
  reset: "Сбросить выбор",
  back: "Вернуться к темам",
  graphAlt: "График показательной функции",
  optionGraphAlt: (label) => `График варианта ${label}`,
  chooseOption: (label) => `Вариант ${label}`,
  selectedCount: (selected, total) => `Выбрано ${selected} из ${total}`,
  text: {
    q1Start: "Дана функция ",
    q1Middle: ". Чему равно значение ",
    q1End: "?",
    q2Start: "Алекс построил на координатной плоскости график ",
    q2Middle: ". Какое утверждение о графике верно? ....",
    q3: "Рассмотрите график! Какое уравнение функции соответствует этой кривой? ....",
    q4Start: "Если ",
    q4End: ", в какой точке график функции касается оси Y или пересекает её?",
    q5: "Какой эскиз лучше всего изображает функцию ",
    q5End: "?",
    q6Start: "Дана функция ",
    q6WithBase: " при ",
    q6Middle: ". Какое утверждение ",
    q6Not: "не",
    q6End: " является свойством её графика?",
    q6A: "Проходит через точку ",
    q6AEnd: ".",
    q6B: "Весь график расположен выше оси X.",
    q6C: "График убывает слева направо.",
    q6D: "Имеет асимптоту — прямую ",
    q6E: "График возрастает слева направо.",
    q7: "Только один из пяти приведённых графиков функций пересекает ось X. Какая это функция?",
    q8: "Рассмотрите варианты. Какой график соответствует функции ",
    q8End: "?",
    q9Start: "Кривая ",
    q9Middle: " расположена выше прямой ",
    q9End: " при значениях ",
    q9Finish: " удовлетворяет условию ....",
    q10: "Эскиз графика функции ",
    q10End: " показан на рисунке ....",
    q11Start: "Рассмотрите функцию ",
    q11Middle: ". Все следующие утверждения верны, ",
    q11Except: "кроме",
    q11End: " ....",
    q2A: "График пересекает ось X во многих точках.",
    q2B: "Весь график расположен выше оси X.",
    q2C: "График пересекает ось Y в двух точках.",
    q2D: "График пересекает ось X ровно в одной точке.",
    q2E: "Весь график расположен ниже оси X.",
    q11A: "График всегда расположен выше оси X.",
    q11B: "График проходит через точку ",
    q11BEnd: ".",
    q11C: "Функция монотонно возрастает.",
    q11D: "График пересекает ось Y в точке ",
    q11DEnd: ".",
    q11E: "Прямая ",
    q11F: " является асимптотой.",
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

type TextKey = keyof T["text"];
type ContentPart =
  | { text: TextKey; strong?: boolean }
  | { math: string };
type Option = { parts?: ContentPart[]; image?: string };
type Question = {
  number: number;
  prompt: ContentPart[];
  illustration?: string;
  options: Option[];
};

const text = (key: TextKey, strong = false): ContentPart => ({
  text: key,
  ...(strong ? { strong: true } : {}),
});
const math = (formula: string): ContentPart => ({ math: formula });
const graphAsset = (name: string) => `/images/sma/fungsi-eksponen/${name}`;
const optionLabels = ["A", "B", "C", "D", "E"];
const questionTwoOptionKeys: TextKey[] = ["q2A", "q2B", "q2C", "q2D", "q2E"];

const questions: Question[] = [
  {
    number: 1,
    prompt: [
      text("q1Start"),
      math(String.raw`h(x)=3^{-x}`),
      text("q1Middle"),
      math(String.raw`h(-2)`),
      text("q1End"),
    ],
    options: [
      { parts: [math("-9")] },
      { parts: [math(String.raw`-\frac{1}{9}`)] },
      { parts: [math("9")] },
      { parts: [math(String.raw`\frac{1}{9}`)] },
      { parts: [math("6")] },
    ],
  },
  {
    number: 2,
    prompt: [
      text("q2Start"),
      math(String.raw`y=5^x`),
      text("q2Middle"),
    ],
    options: questionTwoOptionKeys.map((key) => ({
      parts: [text(key)],
    })),
  },
  {
    number: 3,
    prompt: [text("q3")],
    illustration: graphAsset("soal-3-grafik.png"),
    options: [
      { parts: [math(String.raw`y=3^x`)] },
      { parts: [math(String.raw`y=2^x`)] },
      { parts: [math(String.raw`y=\left(\frac{1}{2}\right)^x`)] },
      { parts: [math(String.raw`y=\left(\frac{1}{3}\right)^x`)] },
      { parts: [math(String.raw`y=-3^x`)] },
    ],
  },
  {
    number: 4,
    prompt: [
      text("q4Start"),
      math(String.raw`g(x)=2\cdot\left(\frac{1}{5}\right)^x`),
      text("q4End"),
    ],
    options: [
      { parts: [math(String.raw`(0,\,2)`)] },
      { parts: [math(String.raw`(0,\,1)`)] },
      { parts: [math(String.raw`(2,\,0)`)] },
      { parts: [math(String.raw`(0,\,0)`)] },
      { parts: [math(String.raw`\left(0,\,\frac{1}{5}\right)`)] },
    ],
  },
  {
    number: 5,
    prompt: [text("q5"), math(String.raw`y=2^{-x}`), text("q5End")],
    options: optionLabels.map((label) => ({
      image: graphAsset(`soal-5-${label.toLowerCase()}.png`),
    })),
  },
  {
    number: 6,
    prompt: [
      text("q6Start"),
      math(String.raw`y=a^x`),
      text("q6WithBase"),
      math(String.raw`0<a<1`),
      text("q6Middle"),
      text("q6Not", true),
      text("q6End"),
    ],
    options: [
      { parts: [text("q6A"), math(String.raw`(0,\,1)`), text("q6AEnd")] },
      { parts: [text("q6B")] },
      { parts: [text("q6C")] },
      { parts: [text("q6D"), math(String.raw`y=0`)] },
      { parts: [text("q6E")] },
    ],
  },
  {
    number: 7,
    prompt: [text("q7")],
    options: [
      { parts: [math(String.raw`y=4^x`)] },
      { parts: [math(String.raw`y=\left(\frac{1}{5}\right)^x`)] },
      { parts: [math(String.raw`y=\left(\frac{1}{2}\right)^x-4`)] },
      { parts: [math(String.raw`y=3^x+1`)] },
      { parts: [math(String.raw`y=\left(\frac{1}{4}\right)^x+2`)] },
    ],
  },
  {
    number: 8,
    prompt: [text("q8"), math(String.raw`y=3^{x-1}`), text("q8End")],
    options: optionLabels.map((label) => ({
      image: graphAsset(`soal-8-${label.toLowerCase()}.png`),
    })),
  },
  {
    number: 9,
    prompt: [
      text("q9Start"),
      math(String.raw`y=2^{3-x}`),
      text("q9Middle"),
      math(String.raw`y=4`),
      text("q9End"),
      math("x"),
      text("q9Finish"),
    ],
    options: [
      { parts: [math(String.raw`x<-1`)] },
      { parts: [math(String.raw`x>1`)] },
      { parts: [math(String.raw`x<3`)] },
      { parts: [math(String.raw`x<1`)] },
      { parts: [math(String.raw`x>5`)] },
    ],
  },
  {
    number: 10,
    prompt: [
      text("q10"),
      math(String.raw`y=-2^{2-x}+1`),
      text("q10End"),
    ],
    options: optionLabels.map((label) => ({
      image: graphAsset(`soal-10-${label.toLowerCase()}.png`),
    })),
  },
  {
    number: 11,
    prompt: [
      text("q11Start"),
      math(String.raw`y=\frac{\sqrt{9^{x-1}}}{3}`),
      text("q11Middle"),
      text("q11Except", true),
      text("q11End"),
    ],
    options: [
      { parts: [text("q11A")] },
      {
        parts: [
          text("q11B"),
          math(String.raw`(2,\,0)`),
          text("q11BEnd"),
        ],
      },
      { parts: [text("q11C")] },
      {
        parts: [
          text("q11D"),
          math(String.raw`\left(0,\,\frac{1}{9}\right)`),
          text("q11DEnd"),
        ],
      },
      { parts: [text("q11E"), math(String.raw`y=0`), text("q11F")] },
    ],
  },
];

const SmaFungsiEksponenLatihanPage = () => {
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

  const renderParts = (parts: ContentPart[]) =>
    parts.map((part, index) =>
      "math" in part ? (
        <InlineMath key={index} math={part.math} />
      ) : part.strong ? (
        <strong key={index}>{t.text[part.text]}</strong>
      ) : (
        <Fragment key={index}>{t.text[part.text]}</Fragment>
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
                      {renderParts(question.prompt)}
                    </p>
                    {question.illustration && (
                      <img
                        src={question.illustration}
                        alt={t.graphAlt}
                        className="mx-auto my-3 h-auto w-full max-w-[280px]"
                      />
                    )}
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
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
                            {option.image ? (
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
                                  {option.parts && renderParts(option.parts)}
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

export default SmaFungsiEksponenLatihanPage;
