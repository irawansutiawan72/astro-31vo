import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { InlineMath } from "react-katex";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  X,
} from "lucide-react";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import {
  GRADE_3_LESSON_ID_GROUPS,
  type Grade3LessonId,
  type Grade3LocalizedLessonMap,
  type Grade3Visual,
} from "@/data/sdKelas3Shared";
import { SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS } from "@/data/sdKelas3BilanganDanOperasi";
import { SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS } from "@/data/sdKelas3PerkalianPembagianPecahan";
import { SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS } from "@/data/sdKelas3PengukuranBangunData";
import { pickLang } from "@/lib/pickLang";
import { playPopSound } from "@/hooks/useAudio";

type Props = { lessonId: Grade3LessonId };
type Feedback = "correct" | "incorrect" | null;

const LESSON_ORDER = GRADE_3_LESSON_ID_GROUPS.flat();
const ROUTE_PREFIX = "/buku-animasi-matematika/sd/kelas-3/";

const TRANSLATIONS = {
  id: {
    ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS.id,
    ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS.id,
    ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS.id,
  },
  en: {
    ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS.en,
    ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS.en,
    ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS.en,
  },
  "ms-MY": {
    ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS["ms-MY"],
    ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS["ms-MY"],
    ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS["ms-MY"],
  },
  ja: {
    ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS.ja,
    ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS.ja,
    ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS.ja,
  },
  "zh-CN": {
    ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS["zh-CN"],
    ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS["zh-CN"],
    ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS["zh-CN"],
  },
  ru: {
    ...SD_GRADE_3_NUMBER_OPERATION_TRANSLATIONS.ru,
    ...SD_GRADE_3_MULTIPLICATION_DIVISION_FRACTION_TRANSLATIONS.ru,
    ...SD_GRADE_3_MEASUREMENT_GEOMETRY_DATA_TRANSLATIONS.ru,
  },
} satisfies Grade3LocalizedLessonMap<Grade3LessonId>;

const COMMON = {
  id: {
    grade: "KELAS 3 • MATEMATIKA",
    lesson: "Pelajaran",
    explore: "Jelajahi konsep",
    steps: "Cara berpikir",
    activity: "Misi interaktif",
    activityGoal: "Cocokkan semua keping dengan nilai sasaran!",
    current: "Sekarang",
    target: "Sasaran",
    decrease: "Kurangi",
    increase: "Tambah",
    check: "Periksa jawaban",
    reset: "Ulangi permainan",
    success: "Hebat! Semua keping tepat pada sasaran!",
    tryAgain: "Belum tepat. Coba atur keping-kepingnya lagi!",
    examples: "Contoh dan pembahasan",
    easy: "Pemanasan",
    medium: "Tantangan",
    hard: "Tantangan",
    answer: "Jawaban",
    choose: "Pilih jawaban yang benar:",
    right: "Benar! Kamu menemukan jawabannya.",
    wrong: "Belum tepat. Baca langkahnya, lalu coba lagi.",
    unit: "satuan",
    progress: "Keping sasaran",
    fun: "Belajar, bermain, dan bersinar!",
  },
  en: {
    grade: "GRADE 3 • MATHEMATICS",
    lesson: "Lesson",
    explore: "Explore the idea",
    steps: "How to think",
    activity: "Interactive mission",
    activityGoal: "Match every tile to its target value!",
    current: "Now",
    target: "Target",
    decrease: "Decrease",
    increase: "Increase",
    check: "Check answer",
    reset: "Play again",
    success: "Amazing! Every tile matches the target!",
    tryAgain: "Not quite. Adjust the tiles and try again!",
    examples: "Examples and explanations",
    easy: "Warm-up",
    medium: "Challenge",
    hard: "Challenge",
    answer: "Answer",
    choose: "Choose the correct answer:",
    right: "Correct! You found the answer.",
    wrong: "Not quite. Read the steps, then try again.",
    unit: "units",
    progress: "Target tiles",
    fun: "Learn, play, and shine!",
  },
  "ms-MY": {
    grade: "TAHUN 3 • MATEMATIK",
    lesson: "Pelajaran",
    explore: "Terokai konsep",
    steps: "Cara berfikir",
    activity: "Misi interaktif",
    activityGoal: "Padankan semua keping dengan nilai sasaran!",
    current: "Sekarang",
    target: "Sasaran",
    decrease: "Kurangkan",
    increase: "Tambah",
    check: "Semak jawapan",
    reset: "Main semula",
    success: "Hebat! Semua keping sepadan dengan sasaran!",
    tryAgain: "Belum tepat. Laraskan keping dan cuba lagi!",
    examples: "Contoh dan penerangan",
    easy: "Pemanas badan",
    medium: "Cabaran",
    hard: "Cabaran",
    answer: "Jawapan",
    choose: "Pilih jawapan yang betul:",
    right: "Betul! Kamu menemui jawapannya.",
    wrong: "Belum tepat. Baca langkahnya, kemudian cuba lagi.",
    unit: "unit",
    progress: "Keping sasaran",
    fun: "Belajar, bermain dan bersinar!",
  },
  ja: {
    grade: "小学3年 • 算数",
    lesson: "レッスン",
    explore: "考え方を見てみよう",
    steps: "考え方の手順",
    activity: "インタラクティブミッション",
    activityGoal: "すべてのタイルを目標の数に合わせよう！",
    current: "現在",
    target: "目標",
    decrease: "減らす",
    increase: "増やす",
    check: "答えを確認",
    reset: "もう一度遊ぶ",
    success: "すごい！すべてのタイルが目標に合ったよ！",
    tryAgain: "もう少し！タイルを動かしてみよう。",
    examples: "例題と解き方",
    easy: "ウォームアップ",
    medium: "チャレンジ",
    hard: "発展",
    answer: "答え",
    choose: "正しい答えを選ぼう：",
    right: "正解！答えを見つけたね。",
    wrong: "もう一度。手順を読んでから挑戦しよう。",
    unit: "単位",
    progress: "目標タイル",
    fun: "学んで、遊んで、輝こう！",
  },
  "zh-CN": {
    grade: "三年级 • 数学",
    lesson: "课程",
    explore: "探索概念",
    steps: "思考步骤",
    activity: "互动任务",
    activityGoal: "让每块拼片都达到目标数值！",
    current: "当前",
    target: "目标",
    decrease: "减少",
    increase: "增加",
    check: "检查答案",
    reset: "再玩一次",
    success: "太棒了！所有拼片都达到目标了！",
    tryAgain: "还差一点，调整拼片再试试！",
    examples: "例题与讲解",
    easy: "热身",
    medium: "挑战",
    hard: "困难",
    answer: "答案",
    choose: "选择正确答案：",
    right: "正确！你找到答案了。",
    wrong: "还不对。读一读步骤，再试一次。",
    unit: "单位",
    progress: "目标拼片",
    fun: "学习、游戏、闪闪发光！",
  },
  ru: {
    grade: "3 КЛАСС • МАТЕМАТИКА",
    lesson: "Урок",
    explore: "Изучаем идею",
    steps: "Как рассуждать",
    activity: "Интерактивное задание",
    activityGoal: "Подбери значение каждой плитки!",
    current: "Сейчас",
    target: "Цель",
    decrease: "Уменьшить",
    increase: "Увеличить",
    check: "Проверить ответ",
    reset: "Сыграть ещё раз",
    success: "Здорово! Все плитки совпали с целью!",
    tryAgain: "Пока нет. Измени значения и попробуй снова!",
    examples: "Примеры с объяснениями",
    easy: "Разминка",
    medium: "Задание",
    hard: "Сложное задание",
    answer: "Ответ",
    choose: "Выбери правильный ответ:",
    right: "Верно! Ты нашёл ответ.",
    wrong: "Пока нет. Прочитай шаги и попробуй ещё раз.",
    unit: "ед.",
    progress: "Плитки-цели",
    fun: "Учись, играй и сияй!",
  },
} as const;

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) =>
    part.startsWith("$") && part.endsWith("$")
      ? <InlineMath key={index} math={part.slice(1, -1)} />
      : <span key={index}>{part}</span>,
  );

const COLORS = ["#8b5cf6", "#0ea5e9", "#f97316", "#14b8a6", "#ec4899", "#eab308"];

const LessonVisual = ({
  visual,
  title,
  reducedMotion,
}: {
  visual: Grade3Visual;
  title: string;
  reducedMotion: boolean;
}) => {
  const maxValue = Math.max(1, ...visual.values);
  const bars = visual.values.map((value, index) => {
    const height = Math.max(14, (value / maxValue) * 112);
    return (
      <motion.g
        key={`${visual.labels[index] ?? index}-${index}`}
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reducedMotion ? 0 : index * 0.08, duration: reducedMotion ? 0 : 0.35 }}
      >
        <rect x={32 + index * 74} y={142 - height} width="46" height={height} rx="12" fill={COLORS[index % COLORS.length]} />
        <text x={55 + index * 74} y={133 - height} textAnchor="middle" className="fill-slate-800 text-[11px] font-black">{value}</text>
        <text x={55 + index * 74} y="160" textAnchor="middle" className="fill-slate-600 text-[9px] font-bold">{(visual.labels[index] ?? "").slice(0, 9)}</text>
      </motion.g>
    );
  });
  const shapeIcons = visual.labels.map((label, index) => {
    const x = 56 + index * 82;
    const color = COLORS[index % COLORS.length];
    return (
      <motion.g
        key={`${label}-${index}`}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: reducedMotion ? 0 : index * 0.08, duration: reducedMotion ? 0 : 0.35 }}
      >
        {index % 4 === 0 && <polygon points={`${x},55 ${x + 25},98 ${x - 25},98`} fill={color} stroke="#334155" strokeWidth="3" strokeLinejoin="round" />}
        {index % 4 === 1 && <rect x={x - 25} y="61" width="50" height="38" rx="4" fill={color} stroke="#334155" strokeWidth="3" />}
        {index % 4 === 2 && <circle cx={x} cy="80" r="23" fill={color} stroke="#334155" strokeWidth="3" />}
        {index % 4 === 3 && <polygon points={`${x},54 ${x + 27},80 ${x},106 ${x - 27},80`} fill={color} stroke="#334155" strokeWidth="3" strokeLinejoin="round" />}
        <text x={x} y="127" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">{label.slice(0, 10)}</text>
        <text x={x} y="148" textAnchor="middle" className="fill-slate-900 text-xs font-black">{visual.values[index]} {visual.unit}</text>
      </motion.g>
    );
  });
  const fractionBars = visual.labels.map((label, index) => {
    const x = 26 + index * 104;
    const denominator = Math.max(2, Math.min(8, Math.round(visual.values[index] ?? 2)));
    return (
      <motion.g
        key={`${label}-${index}`}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reducedMotion ? 0 : index * 0.08, duration: reducedMotion ? 0 : 0.35 }}
      >
        <rect x={x} y="48" width="92" height="52" rx="10" fill="#fff" stroke="#64748b" strokeWidth="2" />
        {Array.from({ length: denominator }, (_, segment) => (
          <rect
            key={segment}
            x={x + 2 + (88 / denominator) * segment}
            y="50"
            width={88 / denominator}
            height="48"
            fill={segment === 0 ? COLORS[index % COLORS.length] : "#e2e8f0"}
            stroke="#fff"
            strokeWidth="1.5"
          />
        ))}
        <text x={x + 46} y="125" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">{label.slice(0, 13)}</text>
        <text x={x + 46} y="146" textAnchor="middle" className="fill-slate-900 text-xs font-black">1/{denominator}</text>
      </motion.g>
    );
  });
  const clockVisual = visual.kind === "time";

  return (
    <figure className="mx-auto w-full max-w-[500px] rounded-3xl border border-white/70 bg-gradient-to-br from-white via-sky-50 to-violet-100 p-3 shadow-inner sm:p-5">
      <svg viewBox={`0 0 ${Math.max(300, 58 + visual.values.length * 74)} 190`} role="img" aria-label={title} className="mx-auto w-full overflow-visible">
        <title>{title}</title>
        <circle cx="42" cy="35" r="20" fill="#fde68a" />
        <path d="m42 21 4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z" fill="#f59e0b" />
        {visual.kind === "shape" || visual.kind === "perimeter" ? (
          shapeIcons
        ) : visual.kind === "fraction" ? (
          fractionBars
        ) : clockVisual ? (
          <>
            <circle cx="150" cy="94" r="48" fill="#fff" stroke="#7c3aed" strokeWidth="5" />
            <circle cx="150" cy="94" r="4" fill="#7c3aed" />
            {[...Array(12)].map((_, tick) => {
              const angle = (tick * Math.PI) / 6;
              return <circle key={tick} cx={150 + Math.sin(angle) * 38} cy={94 - Math.cos(angle) * 38} r="2" fill="#64748b" />;
            })}
            <line x1="150" y1="94" x2="150" y2="66" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
            <line x1="150" y1="94" x2="174" y2="104" stroke="#f97316" strokeWidth="4" strokeLinecap="round" />
            {visual.labels.map((label, clockIndex) => (
              <text key={`${label}-${clockIndex}`} x={230 + (clockIndex % 2) * 88} y={65 + Math.floor(clockIndex / 2) * 31} className="fill-slate-700 text-[11px] font-bold">{`${label}: ${visual.values[clockIndex] ?? 0}`}</text>
            ))}
          </>
        ) : (
          <>
            <line x1="20" y1="143" x2={Math.max(280, 46 + visual.values.length * 74)} y2="143" stroke="#94a3b8" strokeWidth="2" />
            {bars}
          </>
        )}
      </svg>
      <figcaption className="mt-1 text-center text-sm font-bold text-violet-900">{visual.labels.join("  •  ")}{visual.unit ? `  ·  ${visual.unit}` : ""}</figcaption>
    </figure>
  );
};

const Kelas3Page = ({ lessonId }: Props) => {
  const { language } = useLanguage();
  const { isDark } = useTheme();
  const reducedMotion = useReducedMotion();
  const lesson = pickLang(TRANSLATIONS, language)[lessonId];
  const common = pickLang(COMMON, language);
  const index = LESSON_ORDER.indexOf(lessonId);
  const previousId = LESSON_ORDER[index - 1];
  const nextId = LESSON_ORDER[index + 1];
  const [values, setValues] = useState<number[]>(lesson.game.values);
  const [gameFeedback, setGameFeedback] = useState<Feedback>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    setValues(lesson.game.values);
    setGameFeedback(null);
    setAnswers({});
  }, [lesson]);

  const adjustValue = (tileIndex: number, direction: -1 | 1) => {
    playPopSound();
    setValues((current) =>
      current.map((value, index) =>
        index === tileIndex
          ? Math.max(0, Math.min(99999, value + direction * lesson.game.increment))
          : value,
      ),
    );
    setGameFeedback(null);
  };

  const checkGame = () => {
    playPopSound();
    setGameFeedback(
      values.length === lesson.game.targetValues.length &&
        values.every((value, valueIndex) => value === lesson.game.targetValues[valueIndex])
        ? "correct"
        : "incorrect",
    );
  };

  const resetGame = () => {
    playPopSound();
    setValues(lesson.game.values);
    setGameFeedback(null);
  };

  const pageClass = isDark
    ? "min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 text-white"
    : "min-h-screen bg-gradient-to-b from-sky-50 via-violet-50 to-amber-50 text-slate-900";
  const cardClass = isDark
    ? "rounded-3xl border border-white/10 bg-white/[0.06] shadow-xl shadow-black/20"
    : "rounded-3xl border border-white/80 bg-white/90 shadow-xl shadow-violet-200/40";

  return (
    <main className={pageClass}>
      {isDark && <Starfield />}
      <PageNavigation
        prevPath={previousId ? `${ROUTE_PREFIX}${previousId}` : "/buku-animasi-matematika"}
        nextPath={nextId ? `${ROUTE_PREFIX}${nextId}` : undefined}
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-28 pt-24 sm:px-7">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
          className={`${cardClass} relative mb-6 overflow-hidden p-5 sm:p-8`}
        >
          <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-fuchsia-400/20 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-10 right-24 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" aria-hidden="true" />
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2 text-xs font-black tracking-wide text-violet-600 dark:text-violet-200">
            <Sparkles size={16} aria-hidden="true" /> {common.grade}
          </p>
          <h1 className="relative max-w-4xl text-3xl font-black leading-tight sm:text-5xl">{lesson.title}</h1>
          <p className="relative mt-3 max-w-3xl text-base font-semibold opacity-75 sm:text-lg">{lesson.subtitle}</p>
          <div className="relative mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-300/30 px-3 py-1.5 text-sm font-extrabold text-amber-700 dark:text-amber-200">
              {common.lesson} {index + 1} / {LESSON_ORDER.length}
            </span>
            <span className="rounded-full bg-cyan-400/15 px-3 py-1.5 text-sm font-extrabold text-cyan-700 dark:text-cyan-200">{lesson.highlightTerm}</span>
          </div>
        </motion.header>

        <section className={`${cardClass} mb-6 grid gap-6 p-5 md:grid-cols-[1.05fr_.95fr] md:items-center sm:p-7`} aria-labelledby="grade3-explore">
          <div>
            <h2 id="grade3-explore" className="mb-3 flex items-center gap-2 text-xl font-black sm:text-2xl">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-200"><Star size={19} aria-hidden="true" /></span>
              {common.explore}
            </h2>
            <p className="text-base leading-7 opacity-85">{lesson.summary}</p>
            <blockquote className="mt-4 rounded-2xl border-l-4 border-amber-400 bg-amber-300/10 px-4 py-3 font-bold italic text-amber-800 dark:text-amber-100">
              “{lesson.quote}”
            </blockquote>
          </div>
          <div>
            <p className="mb-2 text-center text-sm font-extrabold text-violet-700 dark:text-violet-200">{lesson.visualLabel}</p>
            <LessonVisual visual={lesson.visual} title={lesson.visualLabel} reducedMotion={Boolean(reducedMotion)} />
          </div>
        </section>

        <section className={`${cardClass} mb-6 p-5 sm:p-7`} aria-labelledby="grade3-steps">
          <h2 id="grade3-steps" className="mb-5 text-xl font-black sm:text-2xl">{lesson.stepsTitle || common.steps}</h2>
          <ol className="grid gap-3 md:grid-cols-2">
            {lesson.steps.map((step, stepIndex) => (
              <motion.li
                key={`${lessonId}-step-${stepIndex}`}
                initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reducedMotion ? 0 : 0.25, delay: reducedMotion ? 0 : stepIndex * 0.05 }}
                className="flex items-start gap-3 rounded-2xl bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-4"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet-600 text-sm font-black text-white">{stepIndex + 1}</span>
                <span className="pt-1 font-semibold leading-6">{step}</span>
              </motion.li>
            ))}
          </ol>
        </section>

        <section className={`${cardClass} mb-6 overflow-hidden p-5 sm:p-7`} aria-labelledby="grade3-game">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="grade3-game" className="flex items-center gap-2 text-xl font-black sm:text-2xl">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-200"><Sparkles size={21} aria-hidden="true" /></span>
                {lesson.activityTitle}
              </h2>
              <p className="mt-2 max-w-3xl opacity-80">{lesson.activityDescription}</p>
            </div>
            <span className="rounded-full bg-amber-400/20 px-3 py-2 text-xs font-black text-amber-700 dark:text-amber-100">{common.fun}</span>
          </div>
          <p className="mb-4 rounded-2xl bg-cyan-500/10 px-4 py-3 font-bold">{lesson.activityPrompt} <span className="opacity-70">{common.activityGoal}</span></p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lesson.game.labels.map((label, tileIndex) => {
              const value = values[tileIndex] ?? 0;
              const target = lesson.game.targetValues[tileIndex] ?? 0;
              const isAtTarget = value === target;
              return (
                <motion.div
                  key={`${lessonId}-tile-${tileIndex}`}
                  animate={reducedMotion ? undefined : { y: [0, -3, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: tileIndex * 0.15 }}
                  className="rounded-2xl border border-violet-300/50 bg-gradient-to-br from-white/90 to-violet-100/80 p-4 text-slate-900 shadow-sm"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="truncate font-extrabold" title={label}>{label}</span>
                    <span className={`rounded-full px-2 py-1 text-xs font-black ${isAtTarget ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                      {common.target}: {target}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => adjustValue(tileIndex, -1)}
                      aria-label={`${common.decrease}: ${label}`}
                      className="grid h-10 w-10 place-items-center rounded-xl bg-violet-600 text-white transition hover:scale-105 hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700"
                    >
                      <Minus size={19} aria-hidden="true" />
                    </button>
                    <motion.div
                      key={value}
                      initial={reducedMotion ? false : { scale: 0.75, opacity: 0.5 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="min-w-20 text-center"
                    >
                      <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">{common.current}</span>
                      <span className="text-3xl font-black text-violet-800">{value}</span>
                    </motion.div>
                    <button
                      type="button"
                      onClick={() => adjustValue(tileIndex, 1)}
                      aria-label={`${common.increase}: ${label}`}
                      className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-600 text-white transition hover:scale-105 hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
                    >
                      <Plus size={19} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-500"
                      animate={{ width: `${Math.min(100, Math.max(4, (value / Math.max(target, 1)) * 100))}%` }}
                      transition={{ duration: reducedMotion ? 0 : 0.25 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={checkGame} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 font-black text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5">
              <Check size={18} aria-hidden="true" /> {common.check}
            </button>
            <button type="button" onClick={resetGame} className="inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 font-bold transition hover:bg-current/5">
              <RotateCcw size={17} aria-hidden="true" /> {common.reset}
            </button>
            {gameFeedback && (
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                className={`flex items-center gap-2 font-extrabold ${gameFeedback === "correct" ? "text-emerald-600 dark:text-emerald-300" : "text-rose-600 dark:text-rose-300"}`}
              >
                {gameFeedback === "correct" ? <Trophy size={20} aria-hidden="true" /> : <Sparkles size={20} aria-hidden="true" />}
                {gameFeedback === "correct" ? common.success : common.tryAgain}
              </motion.p>
            )}
          </div>
        </section>

        <section className={`${cardClass} p-5 sm:p-7`} aria-labelledby="grade3-examples">
          <h2 id="grade3-examples" className="mb-5 flex items-center gap-2 text-xl font-black sm:text-2xl">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-200"><Check size={20} aria-hidden="true" /></span>
            {common.examples}
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {lesson.examples.map((example, exampleIndex) => {
              const selected = answers[exampleIndex];
              const feedback: Feedback = selected === undefined ? null : selected === example.answer ? "correct" : "incorrect";
              const difficulty = common[example.difficulty];
              return (
                <article key={`${lessonId}-example-${exampleIndex}`} className="rounded-3xl border border-sky-200/70 bg-gradient-to-br from-sky-50/90 via-white/80 to-amber-50/90 p-4 text-slate-900 sm:p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-black">{example.title}</h3>
                    <span className="rounded-full bg-sky-200/70 px-3 py-1 text-xs font-black text-sky-950">{difficulty}</span>
                  </div>
                  <p className="mb-4 text-lg font-bold leading-7">{renderMath(example.question)}</p>
                  <LessonVisual visual={example.visual} title={example.title} reducedMotion={Boolean(reducedMotion)} />
                  <p className="mt-4 text-sm font-extrabold text-slate-700">{common.choose}</p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-3">
                    {example.choices.map((choice) => {
                      const chosen = selected === choice;
                      const correctChoice = choice === example.answer;
                      const buttonStyle = chosen
                        ? correctChoice
                          ? "border-emerald-500 bg-emerald-100 text-emerald-950"
                          : "border-rose-500 bg-rose-100 text-rose-950"
                        : "border-slate-200 bg-white text-slate-800 hover:border-violet-400 hover:bg-violet-50";
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => {
                            playPopSound();
                            setAnswers((current) => ({ ...current, [exampleIndex]: choice }));
                          }}
                          className={`min-h-12 rounded-xl border-2 px-3 py-2 font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 ${buttonStyle}`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                  {feedback && (
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      role="status"
                      className={`mt-4 rounded-2xl p-4 ${feedback === "correct" ? "bg-emerald-100 text-emerald-950" : "bg-rose-100 text-rose-950"}`}
                    >
                      <p className="flex items-center gap-2 font-black">
                        {feedback === "correct" ? <Check size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}
                        {feedback === "correct" ? common.right : common.wrong}
                      </p>
                      <p className="mt-2 text-sm leading-6">{example.explanation}</p>
                      <p className="mt-2 font-black">{common.answer}: {example.answer}</p>
                    </motion.div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <p className="mt-6 flex items-center justify-center gap-2 pb-4 text-center text-sm font-bold opacity-70">
          <ArrowUp className="h-4 w-4" aria-hidden="true" /> {common.progress}: {LESSON_ORDER.length} <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </p>
      </div>
    </main>
  );
};

export default Kelas3Page;
