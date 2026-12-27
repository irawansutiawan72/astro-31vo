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
  title: "Latihan Mandiri Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tanggal",
  section: "Bagian I. Pilihan Ganda",
  instruction: "Pilih satu jawaban yang paling tepat.",
  reset: "Hapus pilihan",
  back: "Kembali ke subtopik",
  chooseOption: (label: string) => `Pilihan ${label}`,
  selectedCount: (selected: number, total: number) =>
    `${selected} dari ${total} dipilih`,
  or: "atau",
  prompts: [
    "Misalkan [[p>0]], [[p\\ne1]], dan [[q>0]]. Kalau [[p^r=q]], penulisan yang setara dalam bentuk logaritma adalah …",
    "Berapakah hasil dari [[{}^{\\frac{1}{3}}\\log\\frac{1}{243}]]?",
    "Carilah nilai [[a]] yang memenuhi [[{}^a\\log27=\\frac{3}{2}]].",
    "Jika [[{}^{27}\\log3^{4x}=8]], berapakah nilai [[x]]?",
    "Bentuk [[{}^{\\frac{1}{9}}\\log\\sqrt[5]{729}]] nilainya sama dengan …",
    "Diberikan [[y=x^5]] dengan [[x]] dan [[y]] positif serta tidak sama dengan [[1]]. Nilai [[{}^x\\log y-{}^y\\log x]] adalah …",
    "Sederhanakan [[{}^3\\log6+{}^3\\log18-{}^3\\log4]].",
    "Untuk [[p>0]], [[p\\ne1]], [[q>0]], dan [[x\\ne0]], bentuk [[{}^{p^x}\\log q^y]] sama dengan …",
    "Jika semua bentuk logaritma terdefinisi, maka [[\\frac{1}{{}^p\\log m}+\\frac{1}{{}^q\\log m}]]= …",
    "Hitunglah [[\\log x^6-4\\log x+2\\log\\frac{1}{x}]].",
    "Nilai [[x]] yang memenuhi [[\\log x+\\log4=\\log x^2-\\log9]] adalah …",
    "Hasil kali [[({}^2\\log25)\\times({}^5\\log8)]] adalah …",
    "Tentukan nilai [[{}^a\\log\\frac{1}{b^2}\\cdot{}^b\\log\\frac{1}{c^3}\\cdot{}^c\\log\\frac{1}{a^4}]].",
    "Jika [[b=\\frac{1}{7}]], nilai dari [[(3^{{}^3\\log10})(2^{{}^4\\log3})(7^{{}^b\\log5})]] adalah …",
    "Diketahui [[{}^p\\log5={}^q\\log125]], dengan [[p,q>0]] dan [[p,q\\ne1]]. Berapakah [[{}^p\\log q]]?",
    "Gunakan [[\\log2=0{,}3010]] dan [[\\log3=0{,}4771]]. Nilai [[\\log(\\sqrt3\\times\\sqrt[4]{2})]] kira-kira …",
    "Bentuk sederhana dari [[\\frac{\\log(3\\sqrt3)+\\log\\sqrt2+\\log2}{\\log6}]] adalah …",
    "Jika [[{}^3\\log\\frac{1}{p}=\\frac{4}{3}]] dan [[{}^9\\log q=2]], maka [[{}^p\\log\\frac{1}{q^3}]]= …",
    "Coba sederhanakan [[\\frac{({}^2\\log40)^2-({}^2\\log5)^2}{{}^2\\log\\sqrt{200}}]].",
    "Andaikan [[\\log2=p]] dan [[\\log6=q]]. Nyatakan [[\\log(8\\sqrt6)]] dalam [[p]] dan [[q]].",
    "Bila [[{}^3\\log5=k]], maka [[{}^{27}\\log25]]= …",
    "Jika [[{}^{25}\\log27=3n]], tentukan [[{}^9\\log5]].",
    "Diketahui [[{}^2\\log5=a]] dan [[{}^5\\log3=b]]. Nilai [[{}^4\\log45]] adalah …",
    "Jika [[{}^5\\log2=a]] dan [[{}^2\\log3=b]], maka [[{}^{12}\\log50]] dapat dinyatakan sebagai …",
    "Misalkan [[p={}^6\\log7]] dan [[q={}^7\\log2]]. Bentuk [[{}^2\\log\\frac{36}{7}]] sama dengan …",
  ],
};

type T = typeof id;

const en: T = {
  title: "Independent Logarithm Practice",
  name: "Name",
  class: "Class",
  date: "Date",
  section: "Part I. Multiple Choice",
  instruction: "Choose the best answer.",
  reset: "Clear answers",
  back: "Back to topics",
  chooseOption: (label) => `Option ${label}`,
  selectedCount: (selected, total) => `${selected} of ${total} selected`,
  or: "or",
  prompts: [
    "Suppose [[p>0]], [[p\\ne1]], and [[q>0]]. If [[p^r=q]], the equivalent logarithmic form is …",
    "What is the value of [[{}^{\\frac{1}{3}}\\log\\frac{1}{243}]]?",
    "Find the value of [[a]] satisfying [[{}^a\\log27=\\frac{3}{2}]].",
    "If [[{}^{27}\\log3^{4x}=8]], what is the value of [[x]]?",
    "The value of [[{}^{\\frac{1}{9}}\\log\\sqrt[5]{729}]] is …",
    "Given [[y=x^5]], where [[x]] and [[y]] are positive and not equal to [[1]]. The value of [[{}^x\\log y-{}^y\\log x]] is …",
    "Simplify [[{}^3\\log6+{}^3\\log18-{}^3\\log4]].",
    "For [[p>0]], [[p\\ne1]], [[q>0]], and [[x\\ne0]], the expression [[{}^{p^x}\\log q^y]] is equal to …",
    "If all logarithms are defined, then [[\\frac{1}{{}^p\\log m}+\\frac{1}{{}^q\\log m}]]= …",
    "Calculate [[\\log x^6-4\\log x+2\\log\\frac{1}{x}]].",
    "The value of [[x]] satisfying [[\\log x+\\log4=\\log x^2-\\log9]] is …",
    "The product [[({}^2\\log25)\\times({}^5\\log8)]] is …",
    "Find the value of [[{}^a\\log\\frac{1}{b^2}\\cdot{}^b\\log\\frac{1}{c^3}\\cdot{}^c\\log\\frac{1}{a^4}]].",
    "If [[b=\\frac{1}{7}]], the value of [[(3^{{}^3\\log10})(2^{{}^4\\log3})(7^{{}^b\\log5})]] is …",
    "Given [[{}^p\\log5={}^q\\log125]], where [[p,q>0]] and [[p,q\\ne1]]. What is [[{}^p\\log q]]?",
    "Use [[\\log2=0.3010]] and [[\\log3=0.4771]]. The approximate value of [[\\log(\\sqrt3\\times\\sqrt[4]{2})]] is …",
    "The simplified form of [[\\frac{\\log(3\\sqrt3)+\\log\\sqrt2+\\log2}{\\log6}]] is …",
    "If [[{}^3\\log\\frac{1}{p}=\\frac{4}{3}]] and [[{}^9\\log q=2]], then [[{}^p\\log\\frac{1}{q^3}]]= …",
    "Try simplifying [[\\frac{({}^2\\log40)^2-({}^2\\log5)^2}{{}^2\\log\\sqrt{200}}]].",
    "Suppose [[\\log2=p]] and [[\\log6=q]]. Express [[\\log(8\\sqrt6)]] in terms of [[p]] and [[q]].",
    "If [[{}^3\\log5=k]], then [[{}^{27}\\log25]]= …",
    "If [[{}^{25}\\log27=3n]], find [[{}^9\\log5]].",
    "Given [[{}^2\\log5=a]] and [[{}^5\\log3=b]]. The value of [[{}^4\\log45]] is …",
    "If [[{}^5\\log2=a]] and [[{}^2\\log3=b]], then [[{}^{12}\\log50]] can be expressed as …",
    "Let [[p={}^6\\log7]] and [[q={}^7\\log2]]. The expression [[{}^2\\log\\frac{36}{7}]] is equal to …",
  ],
};

const msMY: T = {
  title: "Latihan Kendiri Logaritma",
  name: "Nama",
  class: "Kelas",
  date: "Tarikh",
  section: "Bahagian I. Aneka Pilihan",
  instruction: "Pilih satu jawapan yang paling tepat.",
  reset: "Padam pilihan",
  back: "Kembali ke topik",
  chooseOption: (label) => `Pilihan ${label}`,
  selectedCount: (selected, total) => `${selected} daripada ${total} dipilih`,
  or: "atau",
  prompts: [
    "Andaikan [[p>0]], [[p\\ne1]], dan [[q>0]]. Jika [[p^r=q]], penulisan setara dalam bentuk logaritma ialah …",
    "Berapakah nilai [[{}^{\\frac{1}{3}}\\log\\frac{1}{243}]]?",
    "Cari nilai [[a]] yang memenuhi [[{}^a\\log27=\\frac{3}{2}]].",
    "Jika [[{}^{27}\\log3^{4x}=8]], berapakah nilai [[x]]?",
    "Nilai [[{}^{\\frac{1}{9}}\\log\\sqrt[5]{729}]] ialah …",
    "Diberi [[y=x^5]] dengan [[x]] dan [[y]] positif serta tidak sama dengan [[1]]. Nilai [[{}^x\\log y-{}^y\\log x]] ialah …",
    "Ringkaskan [[{}^3\\log6+{}^3\\log18-{}^3\\log4]].",
    "Bagi [[p>0]], [[p\\ne1]], [[q>0]], dan [[x\\ne0]], ungkapan [[{}^{p^x}\\log q^y]] sama dengan …",
    "Jika semua logaritma ditakrifkan, maka [[\\frac{1}{{}^p\\log m}+\\frac{1}{{}^q\\log m}]]= …",
    "Hitung [[\\log x^6-4\\log x+2\\log\\frac{1}{x}]].",
    "Nilai [[x]] yang memenuhi [[\\log x+\\log4=\\log x^2-\\log9]] ialah …",
    "Hasil darab [[({}^2\\log25)\\times({}^5\\log8)]] ialah …",
    "Tentukan nilai [[{}^a\\log\\frac{1}{b^2}\\cdot{}^b\\log\\frac{1}{c^3}\\cdot{}^c\\log\\frac{1}{a^4}]].",
    "Jika [[b=\\frac{1}{7}]], nilai [[(3^{{}^3\\log10})(2^{{}^4\\log3})(7^{{}^b\\log5})]] ialah …",
    "Diberi [[{}^p\\log5={}^q\\log125]], dengan [[p,q>0]] dan [[p,q\\ne1]]. Berapakah [[{}^p\\log q]]?",
    "Gunakan [[\\log2=0.3010]] dan [[\\log3=0.4771]]. Nilai anggaran [[\\log(\\sqrt3\\times\\sqrt[4]{2})]] ialah …",
    "Bentuk ringkas [[\\frac{\\log(3\\sqrt3)+\\log\\sqrt2+\\log2}{\\log6}]] ialah …",
    "Jika [[{}^3\\log\\frac{1}{p}=\\frac{4}{3}]] dan [[{}^9\\log q=2]], maka [[{}^p\\log\\frac{1}{q^3}]]= …",
    "Cuba ringkaskan [[\\frac{({}^2\\log40)^2-({}^2\\log5)^2}{{}^2\\log\\sqrt{200}}]].",
    "Andaikan [[\\log2=p]] dan [[\\log6=q]]. Nyatakan [[\\log(8\\sqrt6)]] dalam [[p]] dan [[q]].",
    "Jika [[{}^3\\log5=k]], maka [[{}^{27}\\log25]]= …",
    "Jika [[{}^{25}\\log27=3n]], tentukan [[{}^9\\log5]].",
    "Diberi [[{}^2\\log5=a]] dan [[{}^5\\log3=b]]. Nilai [[{}^4\\log45]] ialah …",
    "Jika [[{}^5\\log2=a]] dan [[{}^2\\log3=b]], maka [[{}^{12}\\log50]] boleh dinyatakan sebagai …",
    "Andaikan [[p={}^6\\log7]] dan [[q={}^7\\log2]]. Ungkapan [[{}^2\\log\\frac{36}{7}]] sama dengan …",
  ],
};

const ja: T = {
  title: "対数の自主練習",
  name: "名前",
  class: "クラス",
  date: "日付",
  section: "第I部. 選択問題",
  instruction: "最も適切な答えを1つ選びなさい。",
  reset: "選択をクリア",
  back: "トピックに戻る",
  chooseOption: (label) => `選択肢${label}`,
  selectedCount: (selected, total) => `${total}問中${selected}問を選択`,
  or: "または",
  prompts: [
    "[[p>0]]、[[p\\ne1]]、[[q>0]] とします。[[p^r=q]] と等しい対数の形は …",
    "[[{}^{\\frac{1}{3}}\\log\\frac{1}{243}]] の値はいくつですか。",
    "[[{}^a\\log27=\\frac{3}{2}]] を満たす [[a]] の値を求めなさい。",
    "[[{}^{27}\\log3^{4x}=8]] のとき、[[x]] の値はいくつですか。",
    "[[{}^{\\frac{1}{9}}\\log\\sqrt[5]{729}]] の値は …",
    "[[y=x^5]] で、[[x]] と [[y]] は正で [[1]] ではありません。[[{}^x\\log y-{}^y\\log x]] の値は …",
    "[[{}^3\\log6+{}^3\\log18-{}^3\\log4]] を簡単にしなさい。",
    "[[p>0]]、[[p\\ne1]]、[[q>0]]、[[x\\ne0]] のとき、[[{}^{p^x}\\log q^y]] は … と等しい。",
    "すべての対数が定義されるとき、[[\\frac{1}{{}^p\\log m}+\\frac{1}{{}^q\\log m}]]= …",
    "[[\\log x^6-4\\log x+2\\log\\frac{1}{x}]] を計算しなさい。",
    "[[\\log x+\\log4=\\log x^2-\\log9]] を満たす [[x]] の値は …",
    "[[({}^2\\log25)\\times({}^5\\log8)]] の積は …",
    "[[{}^a\\log\\frac{1}{b^2}\\cdot{}^b\\log\\frac{1}{c^3}\\cdot{}^c\\log\\frac{1}{a^4}]] の値を求めなさい。",
    "[[b=\\frac{1}{7}]] のとき、[[(3^{{}^3\\log10})(2^{{}^4\\log3})(7^{{}^b\\log5})]] の値は …",
    "[[{}^p\\log5={}^q\\log125]]、[[p,q>0]]、[[p,q\\ne1]] とします。[[{}^p\\log q]] はいくつですか。",
    "[[\\log2=0.3010]]、[[\\log3=0.4771]] を使います。[[\\log(\\sqrt3\\times\\sqrt[4]{2})]] の近似値は …",
    "[[\\frac{\\log(3\\sqrt3)+\\log\\sqrt2+\\log2}{\\log6}]] を簡単にすると …",
    "[[{}^3\\log\\frac{1}{p}=\\frac{4}{3}]]、[[{}^9\\log q=2]] のとき、[[{}^p\\log\\frac{1}{q^3}]]= …",
    "[[\\frac{({}^2\\log40)^2-({}^2\\log5)^2}{{}^2\\log\\sqrt{200}}]] を簡単にしなさい。",
    "[[\\log2=p]]、[[\\log6=q]] とします。[[\\log(8\\sqrt6)]] を [[p]] と [[q]] で表しなさい。",
    "[[{}^3\\log5=k]] のとき、[[{}^{27}\\log25]]= …",
    "[[{}^{25}\\log27=3n]] のとき、[[{}^9\\log5]] を求めなさい。",
    "[[{}^2\\log5=a]]、[[{}^5\\log3=b]] とします。[[{}^4\\log45]] の値は …",
    "[[{}^5\\log2=a]]、[[{}^2\\log3=b]] のとき、[[{}^{12}\\log50]] は … と表せます。",
    "[[p={}^6\\log7]]、[[q={}^7\\log2]] とします。[[{}^2\\log\\frac{36}{7}]] は … と等しい。",
  ],
};

const zhCN: T = {
  title: "对数自主练习",
  name: "姓名",
  class: "班级",
  date: "日期",
  section: "第一部分：选择题",
  instruction: "请选择一个最合适的答案。",
  reset: "清除选择",
  back: "返回主题",
  chooseOption: (label) => `选项${label}`,
  selectedCount: (selected, total) => `已选择${selected}题，共${total}题`,
  or: "或",
  prompts: [
    "设 [[p>0]]、[[p\\ne1]] 且 [[q>0]]。若 [[p^r=q]]，对应的对数形式是…",
    "[[{}^{\\frac{1}{3}}\\log\\frac{1}{243}]] 的结果是多少？",
    "求满足 [[{}^a\\log27=\\frac{3}{2}]] 的 [[a]] 值。",
    "若 [[{}^{27}\\log3^{4x}=8]]，求 [[x]] 的值。",
    "[[{}^{\\frac{1}{9}}\\log\\sqrt[5]{729}]] 的值是…",
    "已知 [[y=x^5]]，且 [[x]]、[[y]] 为正数并且不等于 [[1]]。求 [[{}^x\\log y-{}^y\\log x]] 的值…",
    "化简 [[{}^3\\log6+{}^3\\log18-{}^3\\log4]]。",
    "若 [[p>0]]、[[p\\ne1]]、[[q>0]] 且 [[x\\ne0]]，则 [[{}^{p^x}\\log q^y]] 等于…",
    "若所有对数都有定义，则 [[\\frac{1}{{}^p\\log m}+\\frac{1}{{}^q\\log m}]]=…",
    "计算 [[\\log x^6-4\\log x+2\\log\\frac{1}{x}]]。",
    "满足 [[\\log x+\\log4=\\log x^2-\\log9]] 的 [[x]] 值是…",
    "[[({}^2\\log25)\\times({}^5\\log8)]] 的乘积是…",
    "求 [[{}^a\\log\\frac{1}{b^2}\\cdot{}^b\\log\\frac{1}{c^3}\\cdot{}^c\\log\\frac{1}{a^4}]] 的值。",
    "若 [[b=\\frac{1}{7}]]，则 [[(3^{{}^3\\log10})(2^{{}^4\\log3})(7^{{}^b\\log5})]] 的值是…",
    "已知 [[{}^p\\log5={}^q\\log125]]，其中 [[p,q>0]] 且 [[p,q\\ne1]]。求 [[{}^p\\log q]]。",
    "使用 [[\\log2=0.3010]] 和 [[\\log3=0.4771]]。[[\\log(\\sqrt3\\times\\sqrt[4]{2})]] 的近似值是…",
    "化简 [[\\frac{\\log(3\\sqrt3)+\\log\\sqrt2+\\log2}{\\log6}]]，结果是…",
    "若 [[{}^3\\log\\frac{1}{p}=\\frac{4}{3}]] 且 [[{}^9\\log q=2]]，则 [[{}^p\\log\\frac{1}{q^3}]]=…",
    "试化简 [[\\frac{({}^2\\log40)^2-({}^2\\log5)^2}{{}^2\\log\\sqrt{200}}]]。",
    "设 [[\\log2=p]] 且 [[\\log6=q]]。用 [[p]] 和 [[q]] 表示 [[\\log(8\\sqrt6)]]。",
    "若 [[{}^3\\log5=k]]，则 [[{}^{27}\\log25]]=…",
    "若 [[{}^{25}\\log27=3n]]，求 [[{}^9\\log5]]。",
    "已知 [[{}^2\\log5=a]] 且 [[{}^5\\log3=b]]。[[{}^4\\log45]] 的值是…",
    "若 [[{}^5\\log2=a]] 且 [[{}^2\\log3=b]]，则 [[{}^{12}\\log50]] 可表示为…",
    "设 [[p={}^6\\log7]] 且 [[q={}^7\\log2]]。[[{}^2\\log\\frac{36}{7}]] 等于…",
  ],
};

const ru: T = {
  title: "САМОСТОЯТЕЛЬНАЯ РАБОТА: ЛОГАРИФМЫ",
  name: "Имя",
  class: "Класс",
  date: "Дата",
  section: "Часть I. Тест",
  instruction: "Выберите один наиболее подходящий ответ.",
  reset: "Сбросить выбор",
  back: "Вернуться к темам",
  chooseOption: (label) => `Вариант ${label}`,
  selectedCount: (selected, total) => `Выбрано ${selected} из ${total}`,
  or: "или",
  prompts: [
    "Пусть [[p>0]], [[p\\ne1]] и [[q>0]]. Если [[p^r=q]], эквивалентная запись в логарифмической форме — …",
    "Чему равно [[{}^{\\frac{1}{3}}\\log\\frac{1}{243}]]?",
    "Найдите значение [[a]], удовлетворяющее [[{}^a\\log27=\\frac{3}{2}]].",
    "Если [[{}^{27}\\log3^{4x}=8]], чему равно [[x]]?",
    "Значение [[{}^{\\frac{1}{9}}\\log\\sqrt[5]{729}]] равно …",
    "Дано [[y=x^5]], где [[x]] и [[y]] положительны и не равны [[1]]. Значение [[{}^x\\log y-{}^y\\log x]] равно …",
    "Упростите [[{}^3\\log6+{}^3\\log18-{}^3\\log4]].",
    "При [[p>0]], [[p\\ne1]], [[q>0]] и [[x\\ne0]] выражение [[{}^{p^x}\\log q^y]] равно …",
    "Если все логарифмы определены, то [[\\frac{1}{{}^p\\log m}+\\frac{1}{{}^q\\log m}]]= …",
    "Вычислите [[\\log x^6-4\\log x+2\\log\\frac{1}{x}]].",
    "Значение [[x]], удовлетворяющее [[\\log x+\\log4=\\log x^2-\\log9]], равно …",
    "Произведение [[({}^2\\log25)\\times({}^5\\log8)]] равно …",
    "Найдите значение [[{}^a\\log\\frac{1}{b^2}\\cdot{}^b\\log\\frac{1}{c^3}\\cdot{}^c\\log\\frac{1}{a^4}]].",
    "Если [[b=\\frac{1}{7}]], значение [[(3^{{}^3\\log10})(2^{{}^4\\log3})(7^{{}^b\\log5})]] равно …",
    "Дано [[{}^p\\log5={}^q\\log125]], где [[p,q>0]] и [[p,q\\ne1]]. Чему равно [[{}^p\\log q]]?",
    "Используйте [[\\log2=0.3010]] и [[\\log3=0.4771]]. Приближённое значение [[\\log(\\sqrt3\\times\\sqrt[4]{2})]] равно …",
    "Упрощённый вид [[\\frac{\\log(3\\sqrt3)+\\log\\sqrt2+\\log2}{\\log6}]] — …",
    "Если [[{}^3\\log\\frac{1}{p}=\\frac{4}{3}]] и [[{}^9\\log q=2]], то [[{}^p\\log\\frac{1}{q^3}]]= …",
    "Упростите [[\\frac{({}^2\\log40)^2-({}^2\\log5)^2}{{}^2\\log\\sqrt{200}}]].",
    "Пусть [[\\log2=p]] и [[\\log6=q]]. Выразите [[\\log(8\\sqrt6)]] через [[p]] и [[q]].",
    "Если [[{}^3\\log5=k]], то [[{}^{27}\\log25]]= …",
    "Если [[{}^{25}\\log27=3n]], найдите [[{}^9\\log5]].",
    "Дано [[{}^2\\log5=a]] и [[{}^5\\log3=b]]. Значение [[{}^4\\log45]] равно …",
    "Если [[{}^5\\log2=a]] и [[{}^2\\log3=b]], то [[{}^{12}\\log50]] можно представить как …",
    "Пусть [[p={}^6\\log7]] и [[q={}^7\\log2]]. Выражение [[{}^2\\log\\frac{36}{7}]] равно …",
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

const options: string[][] = [
  [
    String.raw`{}^q\log p=r`,
    String.raw`{}^r\log p=q`,
    String.raw`{}^p\log q=r`,
    String.raw`{}^p\log r=q`,
    String.raw`{}^r\log q=p`,
  ],
  ["-5", "-4", String.raw`-\frac{1}{5}`, "4", "5"],
  ["3", "9", "18", "81", "243"],
  ["2", "4", "6", "8", "12"],
  [
    String.raw`-\frac{5}{3}`,
    String.raw`-\frac{3}{5}`,
    String.raw`\frac{3}{5}`,
    String.raw`\frac{5}{3}`,
    "3",
  ],
  ["0", "1", "4", String.raw`4\frac{4}{5}`, String.raw`5\frac{1}{5}`],
  ["2", "3", "4", "6", "9"],
  [
    String.raw`\frac{x}{y}\,{}^p\log q`,
    String.raw`{}^q\log p^{y/x}`,
    String.raw`\frac{y}{x}\,{}^p\log q`,
    String.raw`\left({}^p\log q\right)^{xy}`,
    String.raw`\frac{y}{x}\,{}^q\log p`,
  ],
  [
    String.raw`{}^{pq}\log m`,
    String.raw`{}^{p+q}\log m`,
    String.raw`{}^m\log(p+q)`,
    String.raw`{}^p\log q`,
    String.raw`{}^m\log(pq)`,
  ],
  ["0", "1", "2", "-2", "4"],
  ["0", "13", "36", "0[[or]]36", "45"],
  ["3", "5", "6", "8", "10"],
  ["-24", "-9", String.raw`-\frac{1}{24}`, "9", "24"],
  [
    String.raw`\sqrt{3}`,
    String.raw`2\sqrt{3}`,
    String.raw`3\sqrt{2}`,
    String.raw`5\sqrt{3}`,
    String.raw`10\sqrt{3}`,
  ],
  [
    String.raw`\frac{1}{9}`,
    String.raw`\frac{1}{3}`,
    "1",
    "3",
    "9",
  ],
  ["0{,}1946", "0{,}2386", "0{,}3138", "0{,}3891", "0{,}7781"],
  [
    String.raw`\frac{1}{2}`,
    String.raw`\frac{2}{3}`,
    String.raw`\frac{3}{2}`,
    String.raw`\frac{5}{2}`,
    "6",
  ],
  ["-9", "-4", "4", "9", "12"],
  ["2", "3", "6", "8", "12"],
  [
    String.raw`\frac{3p+q}{2}`,
    String.raw`\frac{6p+q}{2}`,
    String.raw`p^3+\sqrt{q}`,
    String.raw`p^3\sqrt{q}`,
    String.raw`3p+q`,
  ],
  [
    String.raw`\frac{k}{3}`,
    String.raw`\frac{2k}{3}`,
    String.raw`\frac{3k}{2}`,
    String.raw`k^2`,
    String.raw`\sqrt[3]{k^2}`,
  ],
  [
    String.raw`\frac{1}{4n}`,
    String.raw`\frac{1}{2n}`,
    String.raw`\frac{n}{4}`,
    String.raw`4n`,
    String.raw`\frac{3}{4n}`,
  ],
  [
    String.raw`a(2b+1)`,
    String.raw`\frac{a(2b+1)}{2}`,
    String.raw`\frac{a(b+2)}{2}`,
    String.raw`\frac{b(2a+1)}{2}`,
    String.raw`(2a+1)(b+1)`,
  ],
  [
    String.raw`\frac{a}{a+b}`,
    String.raw`\frac{a+2}{b+2}`,
    String.raw`\frac{a+2}{a(b+2)}`,
    String.raw`\frac{a+1}{b+2}`,
    String.raw`\frac{a+2b}{a+1}`,
  ],
  [
    String.raw`\frac{p+2}{pq}`,
    String.raw`\frac{2p+1}{pq}`,
    String.raw`\frac{2-p}{pq}`,
    String.raw`\frac{1-2p}{pq}`,
    String.raw`\frac{p-2}{pq}`,
  ],
];

const optionLabels = ["A", "B", "C", "D", "E"];

const SmaLogaritmaLatihanPage = () => {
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

  const renderOption = (option: string) =>
    option.split(/(\[\[or\]\])/g).map((part, index) =>
      part === "[[or]]" ? (
        <Fragment key={index}> {t.or} </Fragment>
      ) : (
        <InlineMath key={index} math={part} />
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
          <div className="mt-7">
            <h2 className="font-display text-lg font-bold text-blue-700">
              {t.section}
            </h2>
            <p className="mt-2 border-b-2 border-slate-800 pb-2 font-body text-sm sm:text-base">
              {t.instruction}
            </p>
          </div>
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
                      {renderPrompt(t.prompts[questionIndex])}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {questionOptions.map((option, optionIndex) => {
                        const isChosen = chosen === optionIndex;
                        const label = optionLabels[optionIndex];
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

export default SmaLogaritmaLatihanPage;
