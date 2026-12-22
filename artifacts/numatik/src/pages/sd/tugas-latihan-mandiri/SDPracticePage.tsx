import { useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { InlineMath } from "react-katex";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  RefreshCcw,
  Sparkles,
  Star,
  Trophy,
  XCircle,
} from "lucide-react";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import {
  GRADE_3_LESSON_ID_GROUPS,
  type Grade3Lesson,
  type Grade3LessonId,
} from "@/data/sdKelas3Shared";
import { SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS } from "@/data/sdKelas3BilanganDanOperasi";
import { SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS } from "@/data/sdKelas3PerkalianPembagianPecahan";
import { SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS } from "@/data/sdKelas3PengukuranBangunData";
import { GRADE_4_LESSON_ID_GROUPS, GRADE_4_LESSONS } from "@/data/sdKelas4";
import { GRADE_5_LESSON_ID_GROUPS, GRADE_5_LESSONS } from "@/data/sdKelas5";
import { GRADE_6_LESSON_ID_GROUPS, GRADE_6_LESSONS } from "@/data/sdKelas6";
import { SD_ANIMATED_BOOK_TOPICS, SD_GRADE_2_CHAPTER_TRANSLATIONS } from "@/data/sdAnimatedBookTopics";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

type Difficulty = "Mudah" | "Sedang" | "Sulit";
type Question = {
  id: number;
  difficulty: Difficulty;
  question: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
  explanationSteps?: string[];
  selfCheck?: string;
};
type SourceExample = {
  difficulty?: string;
  question: string;
  answer: string;
  choices?: string[];
  explanation?: string;
  explanationIntro?: string;
  steps?: string[];
  selfCheck?: string;
};
type LessonSource = {
  title: string;
  examples: SourceExample[];
  tip?: string;
  learningSteps?: string[];
};

const GRADE_3_LESSONS: Partial<Record<Grade3LessonId, Grade3Lesson>> = {
  ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS.id,
  ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS.id,
  ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS.id,
};

const getLesson = (grade: number, chapterIndex: number, topicIndex: number): LessonSource | undefined => {
  if (grade === 3) {
    const id = GRADE_3_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    const lesson = id ? GRADE_3_LESSONS[id] : undefined;
    return lesson
      ? { title: lesson.title, examples: lesson.examples, tip: lesson.quote, learningSteps: lesson.steps }
      : undefined;
  }
  if (grade === 4) {
    const id = GRADE_4_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    const lesson = id ? GRADE_4_LESSONS[id] : undefined;
    return lesson
      ? { title: lesson.title, examples: lesson.examples, tip: lesson.tip, learningSteps: lesson.learningSteps }
      : undefined;
  }
  if (grade === 5) {
    const id = GRADE_5_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    const lesson = id ? GRADE_5_LESSONS[id] : undefined;
    return lesson
      ? { title: lesson.title, examples: lesson.examples, tip: lesson.tip, learningSteps: lesson.learningSteps }
      : undefined;
  }
  if (grade === 6) {
    const id = GRADE_6_LESSON_ID_GROUPS[chapterIndex]?.[topicIndex];
    const lesson = id ? GRADE_6_LESSONS[id] : undefined;
    return lesson
      ? { title: lesson.title, examples: lesson.examples, tip: lesson.tip, learningSteps: lesson.learningSteps }
      : undefined;
  }
  return undefined;
};

const normalize = (value: string) =>
  value.toLowerCase().replace(/\$|\\,/g, "").replace(/\s+/g, "").replace(/[.,]/g, "");

const numericChoices = (answer: number, count: number, step = 1) => {
  const candidates = [
    answer + step,
    answer - step,
    answer + step * 2,
    answer - step * 2,
    answer + step * 3,
    answer + step * 5,
  ];
  return [...new Set(candidates.filter(Number.isFinite))].slice(0, count).map((value) => `$${value}$`);
};

const difficultyAt = (index: number): Difficulty =>
  index < 3 ? "Mudah" : index < 7 ? "Sedang" : "Sulit";

const makeQuestion = (
  id: number,
  question: string,
  answer: string,
  distractors: string[],
  grade: number,
  difficulty: Difficulty,
): Question => {
  const optionCount = grade <= 2 ? 3 : 4;
  const choices = [answer, ...distractors]
    .filter((choice, index, list) => list.findIndex((entry) => normalize(entry) === normalize(choice)) === index);
  const spareOptions = ["Tidak cukup informasi", "Semua pilihan salah", "Belum dapat ditentukan"];
  for (const spare of spareOptions) {
    if (choices.length >= optionCount) break;
    if (!choices.some((choice) => normalize(choice) === normalize(spare))) choices.push(spare);
  }
  const stableOptions = choices.slice(0, optionCount);
  const shift = id % optionCount;
  const options = stableOptions.map((_, index) => stableOptions[(index + shift) % stableOptions.length]);
  return {
    id,
    difficulty,
    question,
    options,
    answerIndex: options.findIndex((choice) => normalize(choice) === normalize(answer)),
  };
};

const templateQuestion = (
  topic: string,
  chapter: string,
  grade: number,
  chapterIndex: number,
  topicIndex: number,
  index: number,
): Question => {
  const text = `${chapter} ${topic}`.toLowerCase();
  const context = index >= 7;
  const seed = grade * 3 + chapterIndex * 5 + topicIndex * 2 + index;
  const n = Math.max(2, seed + 2);
  const small = (seed % 7) + 2;
  const another = (seed % 5) + 2;
  const diff = difficultyAt(index);

  if (/bilangan bulat|garis bilangan/.test(text)) {
    const a = (seed % 9) + 3;
    const b = (seed % 6) + 2;
    const negativeA = -a;
    const answer = index % 2 === 0 ? negativeA + b : a - b;
    const question = context
      ? `Suhu di pagi hari $${negativeA}^\\circ$C, lalu naik $${b}^\\circ$C. Berapa suhu sekarang?`
      : `Hitung $${negativeA}+${b}$.`;
    return makeQuestion(index, question, `$${answer}$`, numericChoices(answer, 3), grade, diff);
  }

  if (/peluang|probabilitas/.test(text)) {
    const favorable = (seed % 3) + 1;
    const total = favorable + (seed % 4) + 2;
    const answer = `$\\frac{${favorable}}{${total}}$`;
    const options = [
      answer,
      `$\\frac{${total}}{${favorable}}$`,
      `$\\frac{${favorable + 1}}{${total}}$`,
      `$\\frac{1}{${total}}$`,
    ];
    const question = context
      ? `Di dalam kantong ada $${favorable}$ kelereng merah dan $${total - favorable}$ biru. Peluang mengambil merah adalah ....`
      : `Ada $${favorable}$ hasil yang diinginkan dari $${total}$ kemungkinan. Peluangnya adalah ....`;
    return makeQuestion(index, question, answer, options.slice(1), grade, diff);
  }

  if (/rasio|perbandingan senilai|perbandingan berbalik|skala/.test(text)) {
    const a = (seed % 4) + 2;
    const b = a * 2;
    const c = a * 3;
    const question = context
      ? `Perbandingan sirup dan air adalah $1:2$. Jika sirupnya $${a}$ gelas, berapa gelas air yang diperlukan?`
      : `Sederhanakan perbandingan $${b}:${c}$.`;
    const result = context ? `$${a * 2}$ gelas` : `$${a}: ${a * 2}$`;
    return makeQuestion(index, question, context ? result : `$1:2$`, context
      ? [`$${a}$ gelas`, `$${a * 3}$ gelas`, `$${a * 4}$ gelas`]
      : [`$2:1$`, `$1:3$`, `$2:3$`], grade, diff);
  }

  if (/pecahan|pembilang|penyebut/.test(text)) {
    const denominator = [4, 5, 6, 8][seed % 4];
    const numerator = (seed % (denominator - 1)) + 1;
    const isCompare = /membanding|mengurut|senilai/.test(text);
    const isMultiplication = /perkalian|mengalikan/.test(text);
    const isDivision = /pembagian|membagi/.test(text);
    const isSubtraction = /pengurangan|mengurang/.test(text);
    const isOperation = /penjumlahan|pengurangan|perkalian|pembagian/.test(text);
    if (isCompare) {
      const bigger = `$\\frac{${numerator + 1}}{${denominator}}$`;
      const smaller = `$\\frac{${numerator}}{${denominator}}$`;
      const answer = index % 2 === 0 ? bigger : smaller;
      return makeQuestion(index, `Pecahan mana yang lebih besar: $\\frac{${numerator}}{${denominator}}$ atau $\\frac{${numerator + 1}}{${denominator}}$?`, answer, [smaller, `$\\frac{1}{${denominator}}$`, `$\\frac{${denominator}}{${numerator}}$`], grade, diff);
    }
    if (isOperation) {
      if (isMultiplication) {
        const answer = `$\\frac{${numerator}}{${denominator * 2}}$`;
        return makeQuestion(index, `Hitung $\\frac{${numerator}}{${denominator}}\\times\\frac{1}{2}$.`, answer, [`$\\frac{${numerator + 1}}{${denominator}}$`, `$\\frac{${numerator}}{${denominator}}$`, `$\\frac{2}{${denominator}}$`], grade, diff);
      }
      if (isDivision) {
        const answer = `$${numerator}$`;
        return makeQuestion(index, `Hitung $\\frac{${numerator}}{${denominator}}\\div\\frac{1}{${denominator}}$.`, answer, [`$\\frac{1}{${numerator}}$`, `$${denominator}$`, `$${numerator + 1}$`], grade, diff);
      }
      const add = !isSubtraction;
      const result = add ? numerator + 1 : Math.max(1, numerator - 1);
      const answer = `$\\frac{${result}}{${denominator}}$`;
      const sign = add ? "+" : "−";
      return makeQuestion(index, `${context ? "Nina memakai " : "Hitung "} $\\frac{${numerator}}{${denominator}}${sign}\\frac{1}{${denominator}}$.`, answer, [`$\\frac{${result + 1}}{${denominator}}$`, `$\\frac{${numerator}}{${denominator + 1}}$`, `$\\frac{${denominator}}{${result}}$`], grade, diff);
    }
    const answer = `$\\frac{${numerator}}{${denominator}}$`;
    return makeQuestion(index, `Satu bagian dari benda yang dibagi menjadi $${denominator}$ bagian sama besar ditulis ....`, `$\\frac{1}{${denominator}}$`, [`$\\frac{${denominator}}{1}$`, `$\\frac{2}{${denominator}}$`, `$\\frac{1}{${denominator + 1}}$`], grade, diff);
  }

  if (/desimal|persen|persentase/.test(text)) {
    const value = (seed % 8) + 1;
    if (/penjumlahan|pengurangan|operasi/.test(text)) {
      const other = (seed % 5) + 1;
      const subtract = /pengurangan/.test(text);
      const result = subtract ? value - other : value + other;
      const question = `Hitung $${value / 10}${subtract ? "-" : "+"}${other / 10}$.`;
      return makeQuestion(index, question, `$${result / 10}$`, [`$${(result + 1) / 10}$`, `$${(result - 1) / 10}$`, `$${value + other}$`], grade, diff);
    }
    if (/persen|persentase/.test(text)) {
      const answer = `$${value * 10}\\%$`;
      return makeQuestion(index, `${context ? "Ada " : "Ubah "} $${value}/10$ menjadi persen.`, answer, [`$${value}\\%$`, `$${value * 5}\\%$`, `$${value * 100}\\%$`], grade, diff);
    }
    const answer = `$${value / 10}$`;
    return makeQuestion(index, `Nilai desimal dari $${value}/10$ adalah ....`, answer, [`$${value / 100}$`, `$${value}$`, `$${value / 2}$`], grade, diff);
  }

  if (/peluang|data|tabel|diagram|piktogram|statistik|modus|median|rata-rata|mean/.test(text)) {
    const a = (seed % 6) + 2;
    const b = a + (seed % 3) + 1;
    const c = a + b;
    if (/modus/.test(text)) {
      return makeQuestion(index, `Data $${a}, ${b}, ${b}, ${c}, ${b}$ memiliki modus ....`, `$${b}$`, [`$${a}$`, `$${c}$`, `$${a + 1}$`], grade, diff);
    }
    if (/median/.test(text)) {
      return makeQuestion(index, `Median dari data $${a}, ${b}, ${b + 1}$ adalah ....`, `$${b}$`, [`$${a}$`, `$${b + 1}$`, `$${a + b}$`], grade, diff);
    }
    if (/rata-rata|mean/.test(text)) {
      return makeQuestion(index, `Rata-rata dari $${a}, ${b}, ${c}$ adalah ....`, `$${(a + b + c) / 3}$`, [`$${a}$`, `$${b}$`, `$${c}$`], grade, diff);
    }
    const question = context
      ? `Kelompok A mengumpulkan $${a}$ bintang dan kelompok B $${b}$. Berapa bintang yang terkumpul semuanya?`
      : `Pada tabel, jumlah apel $${a}$ dan jeruk $${b}$. Berapa jumlah buah seluruhnya?`;
    return makeQuestion(index, question, `$${c}$`, numericChoices(c, 3), grade, diff);
  }

  if (/jam|waktu|menit|detik|hari|minggu|bulan|durasi/.test(text)) {
    const question = context
      ? `Lala mulai membaca pukul 09.00 dan selesai pukul 10.00. Berapa lama ia membaca?`
      : `Satu jam sama dengan berapa menit?`;
    return makeQuestion(index, question, "$60$ menit", ["$30$ menit", "$100$ menit", "$24$ menit"], grade, diff);
  }

  if (
    /lebih banyak|lebih sedikit|lebih besar|lebih kecil|mengurutkan bilangan|membandingkan bilangan/.test(text)
    && !/pecahan|desimal|data/.test(text)
  ) {
    const first = (seed % 8) + 2;
    const second = first + (seed % 4) + 1;
    const answer = `$${second}$`;
    const question = context
      ? `Raka punya $${first}$ kelereng dan Sita punya $${second}$. Siapa yang memiliki kelereng lebih banyak?`
      : `Bilangan yang lebih besar antara $${first}$ dan $${second}$ adalah ....`;
    const correctAnswer = context ? "Sita" : answer;
    return makeQuestion(index, question, correctAnswer, context ? ["Raka", "Sita", "Jumlahnya sama"] : [`$${first}$`, `$${second + 1}$`, `$${first - 1}$`], grade, diff);
  }

  if (/nilai tempat|puluhan|satuan|ratusan/.test(text)) {
    const tens = (seed % 8) + 1;
    const ones = seed % 9;
    const value = tens * 10 + ones;
    const question = /nilai tempat/.test(text)
      ? `Pada bilangan $${value}$, angka $${tens}$ menempati nilai tempat ....`
      : `Bilangan yang terdiri dari $${tens}$ puluhan dan $${ones}$ satuan adalah ....`;
    const answer = /nilai tempat/.test(text) ? "Puluhan" : `$${value}$`;
    return makeQuestion(index, question, answer, /nilai tempat/.test(text) ? ["Satuan", "Ratusan", "Ribuan"] : [`$${value + 1}$`, `$${value - 1}$`, `$${tens + ones}$`], grade, diff);
  }

  if (/membilang|membaca dan menulis lambang bilangan|mengurutkan bilangan/.test(text)) {
    const answer = (seed % 18) + 2;
    const question = context
      ? `Ada $${answer - 1}$ anak berbaris. Satu anak lagi bergabung. Sekarang ada berapa anak?`
      : `Bilangan setelah $${answer - 1}$ adalah ....`;
    return makeQuestion(index, question, `$${answer}$`, numericChoices(answer, 3), grade, diff);
  }

  if (/panjang|berat|massa|pengukuran|satuan|konversi/.test(text)) {
    const meters = (seed % 4) + 1;
    const answer = `$${meters * 100}$ cm`;
    const question = context
      ? `Pita sepanjang $${meters}$ m dipotong menjadi satu potong. Berapa panjangnya dalam sentimeter?`
      : `$${meters}$ meter sama dengan berapa sentimeter?`;
    return makeQuestion(index, question, answer, [`$${meters * 10}$ cm`, `$${meters * 1000}$ cm`, `$${meters + 100}$ cm`], grade, diff);
  }

  if (/keliling|perimeter/.test(text)) {
    const side = (seed % 8) + 3;
    const answer = `$${side * 4}$ cm`;
    const question = context
      ? `Beni menghias tepi ubin persegi dengan sisi $${side}$ cm. Berapa panjang pita yang dibutuhkan?`
      : `Keliling persegi dengan sisi $${side}$ cm adalah ....`;
    return makeQuestion(index, question, answer, [`$${side * 2}$ cm`, `$${side * 3}$ cm`, `$${side * 4 + 2}$ cm`], grade, diff);
  }

  if (/luas|area/.test(text)) {
    const length = (seed % 6) + 4;
    const width = (seed % 4) + 2;
    if (/segitiga/.test(text)) {
      const answer = `$${length * width / 2}$ cm$^2$`;
      return makeQuestion(index, `Segitiga memiliki alas $${length}$ cm dan tinggi $${width}$ cm. Luasnya adalah ....`, answer, [`$${length * width}$ cm$^2$`, `$${length + width}$ cm$^2$`, `$${2 * length * width}$ cm$^2$`], grade, diff);
    }
    if (/jajargenjang|paralelogram/.test(text)) {
      const answer = `$${length * width}$ cm$^2$`;
      return makeQuestion(index, `Jajargenjang memiliki alas $${length}$ cm dan tinggi $${width}$ cm. Berapa luasnya?`, answer, [`$${length + width}$ cm$^2$`, `$${2 * (length + width)}$ cm$^2$`, `$${length * width / 2}$ cm$^2$`], grade, diff);
    }
    const answer = `$${length * width}$ cm$^2$`;
    const question = context
      ? `Karpet berbentuk persegi panjang memiliki panjang $${length}$ cm dan lebar $${width}$ cm. Berapa luasnya?`
      : `Luas persegi panjang dengan panjang $${length}$ cm dan lebar $${width}$ cm adalah ....`;
    return makeQuestion(index, question, answer, [`$${length + width}$ cm$^2$`, `$${2 * (length + width)}$ cm$^2$`, `$${length * width + 2}$ cm$^2$`], grade, diff);
  }

  if (/volume|kubus|balok|prisma|tabung|bangun ruang/.test(text)) {
    if (/mengenal bangun ruang|unsur bangun ruang|ciri-ciri bangun ruang|mengelompokkan benda/.test(text)) {
      const answer = index % 2 === 0 ? "Kubus" : "Bola";
      const question = index % 2 === 0
        ? "Bangun ruang yang memiliki enam sisi berbentuk persegi adalah ...."
        : "Bangun ruang yang permukaannya melengkung dan dapat menggelinding adalah ....";
      return makeQuestion(index, question, answer, ["Kubus", "Balok", "Bola", "Tabung"].filter((choice) => choice !== answer), grade, diff);
    }
    const side = (seed % 5) + 2;
    const answer = `$${side ** 3}$ cm$^3$`;
    const question = context
      ? `Kotak kubus memiliki rusuk $${side}$ cm. Berapa banyak kubus satuan yang mengisi kotak itu?`
      : `Volume kubus dengan rusuk $${side}$ cm adalah ....`;
    return makeQuestion(index, question, answer, [`$${side * side}$ cm$^3$`, `$${side * 4}$ cm$^3$`, `$${side ** 3 + side}$ cm$^3$`], grade, diff);
  }

  if (/sudut|angle/.test(text)) {
    const angles = [45, 90, 120, 180];
    const angle = angles[seed % angles.length];
    const answer = angle < 90 ? "lancip" : angle === 90 ? "siku-siku" : angle < 180 ? "tumpul" : "lurus";
    return makeQuestion(index, `Sudut sebesar $${angle}^\\circ$ termasuk sudut ....`, answer, ["lancip", "siku-siku", "tumpul", "lurus"].filter((value) => value !== answer), grade, diff);
  }

  if (/bentuk|bangun|segitiga|persegi|lingkaran|sisi|rusuk|sudut/.test(text)) {
    const shapeOptions = ["segitiga", "persegi", "persegi panjang", "lingkaran"];
    const answer = /mengenal bangun datar|mengelompokkan benda berdasarkan bentuk/.test(text)
      ? shapeOptions[seed % shapeOptions.length]
      : /lingkaran/.test(text)
        ? "lingkaran"
        : index % 2 === 0
          ? "segitiga"
          : "persegi";
    const question = context
      ? answer === "lingkaran"
        ? "Bentuk roda sepeda jika dilihat dari depan adalah ...."
        : answer === "persegi panjang"
          ? "Bentuk permukaan papan tulis biasanya menyerupai ...."
          : answer === "persegi"
            ? "Bentuk ubin yang memiliki empat sisi sama panjang dan empat sudut siku-siku adalah ...."
            : "Bentuk rambu lalu lintas yang memiliki tiga sisi adalah ...."
      : answer === "lingkaran"
        ? "Bangun datar yang tidak memiliki sisi lurus disebut ...."
        : answer === "persegi panjang"
          ? "Bangun datar dengan dua pasang sisi berhadapan sama panjang disebut ...."
          : answer === "persegi"
            ? "Bangun datar yang memiliki empat sisi sama panjang disebut ...."
            : "Bangun datar yang memiliki tiga sisi disebut ....";
    return makeQuestion(index, question, answer, ["lingkaran", "persegi", "persegi panjang", "segitiga"].filter((value) => value !== answer), grade, diff);
  }

  if (/pola/.test(text)) {
    const step = (seed % 5) + 2;
    const start = (seed % 10) + 1;
    const answer = `$${start + step * 3}$`;
    const question = context
      ? `Pola lampu menyala dengan urutan $${start}, ${start + step}, ${start + step * 2}, \\ldots$. Bilangan berikutnya adalah ....`
      : `Lanjutkan pola bilangan $${start}, ${start + step}, ${start + step * 2}, \\ldots$.`;
    return makeQuestion(index, question, answer, numericChoices(start + step * 3, 3), grade, diff);
  }

  if (/perkalian|mengalikan|pembagian|membagi/.test(text)) {
    const division = /pembagian|membagi/.test(text);
    const a = (seed % 7) + 2;
    const b = (seed % 5) + 2;
    const result = division ? a : a * b;
    const question = context
      ? division
        ? `$${a * b}$ kue dibagikan sama banyak kepada $${b}$ anak. Berapa kue diterima setiap anak?`
        : `Ada $${a}$ kantong dengan $${b}$ permen di setiap kantong. Berapa permen semuanya?`
      : division
        ? `Hitung $${a * b}\\div${b}$.`
        : `Hitung $${a}\\times${b}$.`;
    return makeQuestion(index, question, `$${result}$`, numericChoices(result, 3), grade, diff);
  }

  if (/pengurangan|mengurang/.test(text)) {
    const a = n + 10;
    const b = small;
    const answer = a - b;
    const question = context
      ? `Di perpustakaan ada $${a}$ buku. Sebanyak $${b}$ buku dipinjam. Berapa buku yang masih ada?`
      : `Hitung $${a}-${b}$.`;
    return makeQuestion(index, question, `$${answer}$`, numericChoices(answer, 3), grade, diff);
  }

  if (/penjumlahan|menjumlah|operasi|soal cerita/.test(text)) {
    const a = n + 5;
    const b = another;
    const answer = a + b;
    const question = context
      ? `Mira memiliki $${a}$ stiker lalu mendapat $${b}$ stiker lagi. Berapa stiker Mira sekarang?`
      : `Hitung $${a}+${b}$.`;
    return makeQuestion(index, question, `$${answer}$`, numericChoices(answer, 3), grade, diff);
  }

  if (/kelipatan|faktor|prima|fpb|kpk/.test(text)) {
    const a = (seed % 5) + 2;
    const answer = a * 3;
    const question = /faktor/.test(text)
      ? `Manakah yang merupakan faktor dari $${answer}$?`
      : `Kelipatan $${a}$ setelah $${a * 2}$ adalah ....`;
    const correct = /faktor/.test(text) ? `$${a}$` : `$${answer}$`;
    return makeQuestion(index, question, correct, numericChoices(Number(correct.replace(/\D/g, "")) + 1, 3), grade, diff);
  }

  const max = grade === 1 ? 20 : grade === 2 ? 100 : grade === 3 ? 1000 : 10000;
  const value = (seed * 7) % max + 1;
  const question = context
    ? `Di sekolah terkumpul $${value}$ buku cerita dan buku itu akan disusun rapi. Berapa banyak buku yang terkumpul?`
    : `Bilangan setelah $${value - 1}$ adalah ....`;
  return makeQuestion(index, question, `$${value}$`, numericChoices(value, 3), grade, diff);
};

const numericValue = (text: string) => {
  const match = text.replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : undefined;
};

const choicesForExample = (example: SourceExample, grade: number, index: number): Question => {
  const optionCount = grade <= 2 ? 3 : 4;
  let distractors = (example.choices ?? []).filter((choice) => normalize(choice) !== normalize(example.answer));
  if (distractors.length < optionCount - 1) {
    const value = numericValue(example.answer);
    if (value !== undefined) {
      distractors = [...distractors, ...numericChoices(value, optionCount + 1).filter((choice) => normalize(choice) !== normalize(example.answer))];
    }
  }
  if (distractors.length < optionCount - 1) {
    const shapeOptions = ["segitiga", "persegi", "lingkaran", "persegi panjang", "kubus", "balok", "tabung", "kerucut"];
    distractors = [...distractors, ...shapeOptions.filter((choice) => normalize(choice) !== normalize(example.answer))];
  }
  const difficulty = example.difficulty === "Mudah" || example.difficulty === "easy"
    ? "Mudah"
    : example.difficulty === "Sulit" || example.difficulty === "hard"
      ? "Sulit"
      : "Sedang";
  return {
    ...makeQuestion(index, example.question, example.answer, distractors, grade, difficulty),
    explanation: example.explanationIntro ?? example.explanation,
    explanationSteps: example.steps,
    selfCheck: example.selfCheck,
  };
};

const buildQuestions = (
  topic: string,
  chapter: string,
  grade: number,
  chapterIndex: number,
  topicIndex: number,
  lesson?: LessonSource,
) => {
  const examples = lesson?.examples.slice(0, 5) ?? [];
  const questions = examples.map((example, index) => choicesForExample(example, grade, index));
  for (let index = questions.length; index < 10; index += 1) {
    questions.push(templateQuestion(topic, chapter, grade, chapterIndex, topicIndex, index));
  }
  return questions;
};

export type SDTopicGameQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  answer: string;
  difficulty: Difficulty;
  tip: string;
  steps: string[];
  isContextual: boolean;
};

const topicTip = (topic: string) => {
  const normalizedTopic = topic.toLowerCase();
  if (/penjumlahan|menjumlah/.test(normalizedTopic)) return "Susun bilangan menurut nilai tempat, lalu jumlahkan dari satuan.";
  if (/pengurangan|mengurang/.test(normalizedTopic)) return "Kurangkan dari nilai tempat terkecil; lakukan pengelompokan jika angka atas lebih kecil.";
  if (/perkalian|mengalikan/.test(normalizedTopic)) return "Anggap perkalian sebagai penjumlahan berulang dan periksa kembali hasilnya.";
  if (/pembagian|membagi/.test(normalizedTopic)) return "Bagikan sama banyak, lalu cek hasilnya dengan perkalian.";
  if (/pecahan/.test(normalizedTopic)) return "Perhatikan pembilang dan penyebut; samakan penyebut sebelum menjumlahkan atau mengurangkan.";
  if (/pengukuran|panjang|berat|waktu|satuan/.test(normalizedTopic)) return "Samakan satuan terlebih dahulu sebelum membandingkan atau menghitung.";
  if (/luas/.test(normalizedTopic)) return "Tentukan bentuk bangunnya, lalu gunakan rumus luas yang sesuai.";
  if (/keliling/.test(normalizedTopic)) return "Keliling adalah jumlah panjang seluruh sisi di bagian tepi.";
  if (/data|tabel|diagram/.test(normalizedTopic)) return "Baca judul dan label data, lalu bandingkan jumlah pada kategori yang ditanyakan.";
  if (/bangun|bentuk|sudut|garis/.test(normalizedTopic)) return "Amati sisi, sudut, dan ciri-ciri bangunnya sebelum memilih jawaban.";
  if (/pola/.test(normalizedTopic)) return "Bandingkan dua bagian berurutan untuk menemukan aturan polanya.";
  return "Tandai informasi yang diketahui dan yang ditanyakan sebelum menentukan cara menghitung.";
};

const solutionStepsFor = (
  question: Question,
  answer: string,
  topic: string,
  lesson?: LessonSource,
) => {
  if (question.explanationSteps?.length) {
    return [
      ...question.explanationSteps,
      ...(question.selfCheck ? [`Periksa kembali: ${question.selfCheck}`] : []),
    ];
  }

  if (question.explanation) {
    const explanationParts = question.explanation
      .split(/(?<=[.!?])\s+|;\s+/)
      .map((part) => part.trim())
      .filter(Boolean);
    return [
      ...explanationParts,
      `Jadi, jawaban yang sesuai adalah ${answer}.`,
    ];
  }

  const knownValues = [...question.question.matchAll(/\$([^$]+)\$/g)]
    .map((match) => match[1].replace(/\\,/g, ","))
    .filter(Boolean);
  const expression = knownValues.find((value) => /(?:\\times|\\div|[+×÷=])/u.test(value));
  const tip = topicTip(topic);
  const lessonStep = lesson?.learningSteps?.[0];
  return [
    `Langkah 1: Catat informasi penting dari soal${knownValues.length ? `, yaitu ${knownValues.join(", ")}` : ""}.`,
    `Langkah 2: ${lessonStep ?? tip}${expression ? ` Tuliskan operasi $${expression}$.` : ""}`,
    `Langkah 3: Kerjakan sesuai aturan tersebut dan cocokkan hasilnya dengan pilihan. Jawabannya adalah ${answer}.`,
  ];
};

export const buildSDTopicGameQuestions = (
  topic: string,
  chapter: string,
  grade: number,
  chapterIndex: number,
  topicIndex: number,
): SDTopicGameQuestion[] => {
  const lesson = getLesson(grade, chapterIndex, topicIndex);
  return buildQuestions(topic, chapter, grade, chapterIndex, topicIndex, lesson)
    .map((builtQuestion, index) => {
      const { question, options, answerIndex, difficulty } = builtQuestion;
      const answer = options[answerIndex];
      if (answer === undefined) {
        throw new Error(`Missing correct answer for SD topic "${topic}" question ${index + 1}.`);
      }
      const tip = lesson?.tip ?? topicTip(topic);
      return {
        question,
        options,
        correctIndex: answerIndex,
        answer,
        difficulty,
        tip,
        steps: solutionStepsFor(builtQuestion, answer, topic, lesson),
        isContextual: index >= 7,
      };
    });
};

const difficultyStyles: Record<Difficulty, string> = {
  Mudah: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Sedang: "bg-amber-100 text-amber-700 border-amber-200",
  Sulit: "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200",
};

const MathText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\$[^$]+\$)/g).map((part, index) =>
      part.startsWith("$") && part.endsWith("$")
        ? <InlineMath key={index} math={part.slice(1, -1)} />
        : part,
    )}
  </>
);

export default function SDPracticePage() {
  const navigate = useNavigate();
  const { grade: gradeParam, chapterIndex: chapterParam, topicIndex: topicParam } = useParams();
  const grade = Number(gradeParam);
  const chapterIndex = Number(chapterParam);
  const topicIndex = Number(topicParam);
  const { language } = useLanguage();
  const gradeData = SD_ANIMATED_BOOK_TOPICS.find((entry) => entry.grade === grade);
  const chapters = grade === 2
    ? pickLang(SD_GRADE_2_CHAPTER_TRANSLATIONS, language)
    : gradeData?.chapters;
  const chapter = chapters?.[chapterIndex];
  const topic = chapter?.topics[topicIndex];

  const questions = useMemo(
    () => topic && chapter
      ? buildQuestions(topic, chapter.title, grade, chapterIndex, topicIndex, getLesson(grade, chapterIndex, topicIndex))
      : [],
    [chapter, chapterIndex, grade, topic, topicIndex],
  );
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const optionCount = grade <= 2 ? 3 : 4;
  const allAnswered = questions.length === 10 && questions.every((question) => answers[question.id] !== undefined);
  const score = questions.filter((question) => answers[question.id] === question.answerIndex).length;

  if (!gradeData || !chapter || !topic || !Number.isInteger(chapterIndex) || !Number.isInteger(topicIndex)) {
    return <Navigate to="/sd/tugas-latihan-mandiri" replace />;
  }

  const retry = () => {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-violet-50 to-amber-100 text-slate-800">
      <Starfield />
      <PageNavigation prevPath="/sd/tugas-latihan-mandiri" />
      <main className="relative z-10 mx-auto max-w-4xl px-4 pb-14 pt-20">
        <header className="mb-7 overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 p-6 text-center shadow-xl shadow-sky-900/10 backdrop-blur md:p-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-white shadow-lg shadow-violet-300/50">
            <ClipboardList className="h-8 w-8" />
          </div>
          <p className="mb-2 inline-flex items-center gap-1 rounded-full bg-cyan-100 px-3 py-1 text-xs font-extrabold tracking-wide text-cyan-700">
            <Sparkles className="h-3.5 w-3.5" /> MISI LATIHAN · KELAS {grade}
          </p>
          <h1 className="font-display text-3xl font-black leading-tight text-violet-800 md:text-4xl">
            <MathText text={topic} />
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-relaxed text-slate-600 md:text-base">
            Siap jadi jagoan matematika? Pilih satu jawaban terbaik untuk setiap soal. Ada 10 tantangan seru!
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {[
              { label: "3 soal mudah", style: "bg-emerald-100 text-emerald-700" },
              { label: "4 soal sedang", style: "bg-amber-100 text-amber-700" },
              { label: "3 soal sulit", style: "bg-fuchsia-100 text-fuchsia-700" },
              { label: `${optionCount} pilihan jawaban`, style: "bg-sky-100 text-sky-700" },
            ].map((item) => (
              <span key={item.label} className={`rounded-full px-3 py-1.5 text-xs font-bold ${item.style}`}>{item.label}</span>
            ))}
          </div>
        </header>

        <div className="mb-5 flex items-center justify-between rounded-2xl border border-white/80 bg-white/80 px-4 py-3 shadow-sm">
          <p className="text-sm font-extrabold text-slate-700">Tantanganmu</p>
          <p className="rounded-full bg-violet-100 px-3 py-1 text-xs font-black text-violet-700">
            {Object.keys(answers).length} / {questions.length} terjawab
          </p>
        </div>

        <section className="space-y-4" aria-label="Daftar soal latihan">
          {questions.map((question, questionIndex) => {
            const selected = answers[question.id];
            const isCorrect = selected === question.answerIndex;
            return (
              <motion.article
                key={`${grade}-${chapterIndex}-${topicIndex}-${question.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(questionIndex * 0.035, 0.3) }}
                className="rounded-3xl border border-white/80 bg-white/90 p-4 shadow-lg shadow-sky-900/5 md:p-6"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-black text-violet-700">
                    SOAL {questionIndex + 1}
                  </span>
                  <span className={`rounded-full border px-3 py-1 text-[11px] font-extrabold ${difficultyStyles[question.difficulty]}`}>
                    {question.difficulty}
                  </span>
                </div>
                <h2 className="text-base font-bold leading-relaxed text-slate-800 md:text-lg">
                  <MathText text={question.question} />
                </h2>
                <div className={`mt-4 grid gap-2 ${optionCount === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                  {question.options.map((option, optionIndex) => {
                    const chosen = selected === optionIndex;
                    const style = chosen
                      ? submitted
                        ? isCorrect
                          ? "border-emerald-400 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200"
                          : "border-rose-400 bg-rose-50 text-rose-900 ring-2 ring-rose-200"
                        : "border-violet-400 bg-violet-50 text-violet-900 ring-2 ring-violet-200"
                      : "border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:bg-cyan-50";
                    return (
                      <button
                        key={`${question.id}-${optionIndex}`}
                        type="button"
                        disabled={submitted}
                        aria-pressed={chosen}
                        onClick={() => {
                          playPopSound();
                          setAnswers((current) => ({ ...current, [question.id]: optionIndex }));
                        }}
                        className={`flex min-h-12 items-center gap-3 rounded-2xl border px-3 py-2.5 text-left text-sm font-semibold transition-all disabled:cursor-default ${style}`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black text-slate-600">
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        <span className="min-w-0 flex-1"><MathText text={option} /></span>
                        {chosen && submitted && (isCorrect
                          ? <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                          : <XCircle className="h-5 w-5 shrink-0 text-rose-600" />)}
                      </button>
                    );
                  })}
                </div>
                {selected !== undefined && !submitted && (
                  <p className={`mt-3 text-xs font-bold ${isCorrect ? "text-emerald-700" : "text-slate-500"}`}>
                    {isCorrect ? "Pilihan tersimpan! Lanjutkan ke soal berikutnya." : "Pilihan tersimpan. Kamu bisa menggantinya sebelum mengumpulkan."}
                  </p>
                )}
              </motion.article>
            );
          })}
        </section>

        <section className="mt-6 rounded-3xl border border-white/70 bg-gradient-to-r from-cyan-500 to-violet-500 p-5 text-center text-white shadow-xl shadow-violet-900/15 md:p-7">
          {submitted ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <Trophy className="mx-auto mb-2 h-12 w-12 text-amber-200" />
              <h2 className="font-display text-2xl font-black">Misi selesai!</h2>
              <p className="mt-2 text-4xl font-black">{score} / {questions.length}</p>
              <p className="mt-2 font-semibold">
                {score === 10 ? "Hebat sekali! Semua jawabanmu tepat!" : score >= 7 ? "Kerja bagus! Terus asah kemampuanmu!" : "Terus berlatih, kamu pasti makin jago!"}
              </p>
            </motion.div>
          ) : (
            <>
              <div className="mb-2 flex justify-center gap-1 text-amber-200">
                <Star className="h-5 w-5 fill-current" />
                <Star className="h-6 w-6 fill-current" />
                <Star className="h-5 w-5 fill-current" />
              </div>
              <h2 className="font-display text-xl font-black md:text-2xl">Siap cek hasil latihan?</h2>
              <p className="mt-2 text-sm text-white/85">
                {allAnswered ? "Semua soal sudah terjawab. Yuk, kumpulkan!" : "Jawab semua soal dahulu untuk melihat nilaimu."}
              </p>
            </>
          )}
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            {!submitted ? (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => {
                  playPopSound();
                  setSubmitted(true);
                  window.setTimeout(() => document.getElementById("practice-result")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-black text-violet-700 shadow-lg transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                <Trophy className="h-5 w-5" /> Kumpulkan jawaban
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playPopSound();
                  retry();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-black text-violet-700 shadow-lg transition-transform hover:scale-105"
              >
                <RefreshCcw className="h-5 w-5" /> Coba lagi
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate("/sd/tugas-latihan-mandiri")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/15 px-6 py-3 font-bold text-white transition-colors hover:bg-white/25"
            >
              <ArrowLeft className="h-5 w-5" /> Kembali ke subtopik
            </button>
          </div>
          <div id="practice-result" />
        </section>
      </main>
    </div>
  );
}
