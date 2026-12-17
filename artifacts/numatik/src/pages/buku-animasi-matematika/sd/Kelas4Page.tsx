import { useState } from "react";
import { InlineMath } from "react-katex";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useTheme } from "@/contexts/ThemeContext";
import {
  GRADE_4_LESSON_ID_GROUPS,
  GRADE_4_LESSONS,
  type Grade4LessonId,
} from "@/data/sdKelas4";
import { playPopSound } from "@/hooks/useAudio";

type Props = {
  lesson: AnimatedBookLesson;
  grade: number;
  lessonNumber: number;
  lessonCount: number;
};
type Feedback = "correct" | "incorrect" | null;
const LESSON_ORDER = GRADE_4_LESSON_ID_GROUPS.flat();
const COLORS = ["#7c3aed", "#0891b2", "#f97316", "#16a34a", "#db2777"];

export type AnimatedBookLesson = {
  title: string;
  summary: string;
  tip: string;
  focus: string;
  learningSteps: [string, string, string];
  examples: {
    difficulty: "Mudah" | "Sedang" | "Sulit";
    question: string;
    explanationIntro: string;
    steps: string[];
    selfCheck: string;
    answer: string;
    choices: string[];
  }[];
};

const renderMath = (text: string) =>
  text
    .split(/(\$[^$\n]+\$)/g)
    .map((part, index) =>
      part.startsWith("$") && part.endsWith("$") ? (
        <InlineMath key={index} math={part.slice(1, -1)} />
      ) : (
        <span key={index}>{part}</span>
      ),
    );

function AnimatedLessonArt({
  title,
  stages,
  activeStage,
  onSelectStage,
}: {
  title: string;
  stages: [string, string, string];
  activeStage: number;
  onSelectStage: (stage: number) => void;
}) {
  const reducedMotion = useReducedMotion();
  const labels = ["Amati", "Pahami", "Periksa"];

  return (
    <figure className="mx-auto w-full max-w-[500px] overflow-hidden rounded-3xl border-4 border-white bg-sky-100 p-2 shadow-lg shadow-sky-200/60">
      <svg
        viewBox="0 0 480 210"
        role="img"
        aria-label={`Ilustrasi matematika ceria: ${title}`}
        className="w-full rounded-2xl"
      >
        <title>{`Petualangan matematika: ${title}`}</title>
        <rect width="480" height="210" rx="22" fill="#e0f2fe" />
        <circle cx="74" cy="45" r="25" fill="#fde68a" />
        <motion.path
          d="m74 29 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"
          fill="#f59e0b"
          animate={reducedMotion ? undefined : { rotate: [0, 14, -14, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ transformOrigin: "74px 45px" }}
        />
        {[0, 1, 2].map((item) => (
          <motion.g
            key={item}
            animate={
              reducedMotion
                ? undefined
                : {
                    y: activeStage === item ? [0, -6, 0] : 0,
                    scale: activeStage === item ? [1, 1.04, 1] : 1,
                  }
            }
            transition={{
              duration: activeStage === item ? 1.8 : 0.25,
              repeat: activeStage === item ? Infinity : 0,
            }}
            style={{ transformOrigin: `${76 + item * 102}px 133px` }}
          >
            <rect
              x={32 + item * 102}
              y="102"
              width="88"
              height="62"
              rx="15"
              fill={COLORS[item]}
              opacity={activeStage === item ? 1 : 0.52}
            />
            <text
              x={76 + item * 102}
              y="139"
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="800"
            >
              {labels[item] ?? "Ayo!"}
            </text>
            <circle cx={105 + item * 102} cy="112" r="4" fill="#fef08a" />
          </motion.g>
        ))}
        <motion.g
          animate={
            reducedMotion ? undefined : { y: [0, -4, 0], rotate: [0, 2, 0] }
          }
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: "374px 128px" }}
        >
          <circle cx="374" cy="73" r="29" fill="#a78bfa" />
          <circle cx="354" cy="52" r="11" fill="#a78bfa" />
          <circle cx="394" cy="52" r="11" fill="#a78bfa" />
          <circle cx="364" cy="71" r="3" fill="#1e1b4b" />
          <circle cx="384" cy="71" r="3" fill="#1e1b4b" />
          <ellipse cx="374" cy="82" rx="7" ry="5" fill="#fda4af" />
          <path
            d="M367 88q7 8 14 0"
            fill="none"
            stroke="#1e1b4b"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M342 113q32-14 64 0v55h-64z" fill="#fbbf24" />
          <path
            d="M354 120 337 145m54-25 17 25"
            stroke="#a78bfa"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </motion.g>
        <motion.circle
          cx="439"
          cy="42"
          r="7"
          fill="#f472b6"
          animate={
            reducedMotion
              ? undefined
              : { scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6] }
          }
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <text
          x="238"
          y="190"
          textAnchor="middle"
          fill="#164e63"
          fontSize="13"
          fontWeight="800"
        >
          Kita belajar sambil bermain!
        </text>
      </svg>
      <div className="mt-2 rounded-2xl bg-white/90 p-4 text-slate-900">
        <p className="text-xs font-black uppercase tracking-wide text-violet-700">
          Bedah animasi · Tahap {activeStage + 1} dari {stages.length}
        </p>
        <p className="mt-2 min-h-14 text-sm font-semibold leading-6">
          {renderMath(stages[activeStage])}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={activeStage === 0}
            onClick={() => {
              playPopSound();
              onSelectStage(activeStage - 1);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-2 text-xs font-black text-violet-900 transition hover:bg-violet-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={15} aria-hidden="true" /> Tahap sebelumnya
          </button>
          <button
            type="button"
            disabled={activeStage === stages.length - 1}
            onClick={() => {
              playPopSound();
              onSelectStage(activeStage + 1);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-cyan-100 px-3 py-2 text-xs font-black text-cyan-900 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Tahap berikutnya <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </figure>
  );
}

export function AnimatedBookLessonPage({
  lesson,
  grade,
  lessonNumber,
  lessonCount,
}: Props) {
  const reducedMotion = useReducedMotion();
  const { isDark } = useTheme();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [activeStage, setActiveStage] = useState(0);
  const question = lesson.examples[questionIndex];
  const correctCount = Object.entries(answers).filter(
    ([index, answer]) => lesson.examples[Number(index)]?.answer === answer,
  ).length;
  const pageClass = isDark
    ? "min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 text-white"
    : "min-h-screen bg-gradient-to-b from-sky-50 via-violet-50 to-amber-50 text-slate-900";
  const cardClass = isDark
    ? "rounded-3xl border border-white/10 bg-white/[0.06] shadow-xl shadow-black/20"
    : "rounded-3xl border border-white/80 bg-white/90 shadow-xl shadow-violet-200/40";

  const checkAnswer = () => {
    if (!selected) return;
    playPopSound();
    setChecked(true);
    setAnswers((current) => ({ ...current, [questionIndex]: selected }));
  };
  const changeQuestion = (direction: -1 | 1) => {
    playPopSound();
    setQuestionIndex(
      (current) =>
        (current + direction + lesson.examples.length) % lesson.examples.length,
    );
    setSelected(null);
    setChecked(false);
  };
  const resetGame = () => {
    playPopSound();
    setQuestionIndex(0);
    setSelected(null);
    setChecked(false);
    setAnswers({});
  };

  return (
    <main className={pageClass}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/buku-animasi-matematika" />
      <div className="relative mx-auto max-w-6xl px-4 pb-28 pt-24 sm:px-7">
        <motion.header
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35 }}
          className={`${cardClass} relative mb-6 overflow-hidden p-5 sm:p-8`}
        >
          <div
            className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-fuchsia-400/20 blur-2xl"
            aria-hidden="true"
          />
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-500/10 px-4 py-2 text-xs font-black tracking-wide text-violet-600 dark:text-violet-200">
            <Sparkles size={16} aria-hidden="true" /> KELAS {grade} • MATEMATIKA
            CERIA
          </p>
          <h1 className="relative max-w-4xl text-3xl font-black leading-tight sm:text-5xl">
            {lesson.title}
          </h1>
          <p className="relative mt-3 max-w-3xl text-base font-semibold opacity-75 sm:text-lg">
            Yuk, pahami idenya pelan-pelan, lalu coba misi serunya!
          </p>
          <div className="relative mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-300/30 px-3 py-1.5 text-sm font-extrabold text-amber-700 dark:text-amber-200">
              Pelajaran {lessonNumber} / {lessonCount}
            </span>
            <span className="rounded-full bg-cyan-400/15 px-3 py-1.5 text-sm font-extrabold text-cyan-700 dark:text-cyan-200">
              5 soal bertahap
            </span>
          </div>
        </motion.header>

        <section
          className={`${cardClass} mb-6 grid gap-6 p-5 md:grid-cols-[1.05fr_.95fr] md:items-center sm:p-7`}
          aria-labelledby="grade4-summary"
        >
          <div>
            <h2
              id="grade4-summary"
              className="mb-3 flex items-center gap-2 text-xl font-black sm:text-2xl"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-200">
                <Star size={19} aria-hidden="true" />
              </span>
              Ringkasan Intisari
            </h2>
            <p className="text-base leading-7 opacity-85">
              {renderMath(lesson.summary)}
            </p>
            <p className="mt-4 rounded-2xl bg-cyan-500/10 px-4 py-3 text-sm font-semibold leading-6">
              <strong>Gagasan utamanya:</strong> {renderMath(lesson.focus)}
            </p>
            <blockquote className="mt-4 rounded-2xl border-l-4 border-amber-400 bg-amber-300/10 px-4 py-3 font-bold text-amber-800 dark:text-amber-100">
              <span className="mr-2 inline-flex items-center gap-1">
                <Lightbulb size={17} /> Tips
              </span>
              {renderMath(lesson.tip)}
            </blockquote>
          </div>
          <AnimatedLessonArt
            title={lesson.title}
            stages={lesson.learningSteps}
            activeStage={activeStage}
            onSelectStage={setActiveStage}
          />
        </section>

        <section
          className={`${cardClass} mb-6 p-5 sm:p-7`}
          aria-labelledby="grade4-learning-steps"
        >
          <h2
            id="grade4-learning-steps"
            className="mb-2 text-xl font-black sm:text-2xl"
          >
            Kita pelajari bersama, langkah demi langkah
          </h2>
          <p className="mb-5 max-w-3xl leading-7 opacity-80">
            Ikuti urutannya. Kamu juga bisa menekan salah satu kartu untuk
            menggerakkan animasi ke tahap yang sedang dipelajari.
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {lesson.learningSteps.map((step, stepIndex) => (
              <button
                key={`${lesson.title}-learning-step-${stepIndex}`}
                type="button"
                aria-pressed={activeStage === stepIndex}
                onClick={() => {
                  playPopSound();
                  setActiveStage(stepIndex);
                }}
                className={`rounded-2xl border-2 p-4 text-left transition ${
                  activeStage === stepIndex
                    ? "border-violet-500 bg-violet-500/10 shadow-md shadow-violet-500/10"
                    : "border-current/10 bg-white/50 hover:border-cyan-400 hover:bg-cyan-500/5"
                }`}
              >
                <span className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 font-black text-white">
                  {stepIndex + 1}
                </span>
                <span className="block font-semibold leading-6">
                  {renderMath(step)}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          className={`${cardClass} mb-6 overflow-hidden p-5 sm:p-7`}
          aria-labelledby="grade4-game"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="grade4-game"
                className="flex items-center gap-2 text-xl font-black sm:text-2xl"
              >
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-200">
                  <Sparkles size={21} aria-hidden="true" />
                </span>
                Misi Si Beruang Pintar
              </h2>
              <p className="mt-2 max-w-3xl opacity-80">
                Pilih jawaban yang tepat, periksa langkahnya, lalu lanjutkan ke
                tantangan berikutnya.
              </p>
            </div>
            <span className="rounded-full bg-amber-400/20 px-3 py-2 text-xs font-black text-amber-700 dark:text-amber-100">
              Skor: {correctCount} / {lesson.examples.length}
            </span>
          </div>
          <div className="rounded-2xl bg-cyan-500/10 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-black text-violet-700 dark:text-violet-200">
                Tantangan {questionIndex + 1} • {question.difficulty}
              </span>
              <span className="text-xs font-bold opacity-70">
                Pilih satu jawaban terbaik!
              </span>
            </div>
            <p className="mb-4 text-lg font-bold leading-7">
              {renderMath(question.question)}
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              {question.choices.map((choice, choiceIndex) => {
                const isSelected = selected === choice;
                const isCorrect = choice === question.answer;
                const color =
                  isSelected && checked
                    ? isCorrect
                      ? "border-emerald-500 bg-emerald-100 text-emerald-950"
                      : "border-rose-500 bg-rose-100 text-rose-950"
                    : isSelected
                      ? "border-violet-500 bg-violet-100 text-violet-950"
                      : "border-current/10 bg-white/80 text-slate-800 hover:border-violet-400 hover:bg-violet-50";
                return (
                  <button
                    key={`${choice}-${choiceIndex}`}
                    type="button"
                    disabled={checked}
                    onClick={() => {
                      playPopSound();
                      setSelected(choice);
                    }}
                    className={`rounded-xl border-2 px-4 py-3 text-left font-bold transition disabled:cursor-default ${color}`}
                  >
                    {renderMath(choice)}
                  </button>
                );
              })}
            </div>
            {checked && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className={`mt-4 rounded-2xl p-4 ${selected === question.answer ? "bg-emerald-100 text-emerald-950" : "bg-rose-100 text-rose-950"}`}
              >
                <p className="font-black">
                  {selected === question.answer
                    ? "Yeay, tepat sekali!"
                    : "Belum tepat, yuk bedah caranya!"}
                </p>
                <p className="mt-2 text-sm leading-6">
                  {renderMath(question.explanationIntro)}
                </p>
                <ol className="mt-2 list-inside list-decimal space-y-1 text-sm font-semibold">
                  {question.steps.map((step, stepIndex) => (
                    <li key={stepIndex}>{renderMath(step)}</li>
                  ))}
                </ol>
                <p className="mt-3 border-t border-current/15 pt-3 text-sm font-semibold leading-6">
                  <strong>Cek kembali:</strong> {renderMath(question.selfCheck)}
                </p>
              </motion.div>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {!checked ? (
                <button
                  type="button"
                  onClick={checkAnswer}
                  disabled={!selected}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 font-black text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Check size={18} aria-hidden="true" /> Periksa jawaban
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => changeQuestion(1)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 font-black text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5"
                >
                  Soal berikutnya <ArrowRight size={18} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={resetGame}
                className="inline-flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 font-bold transition hover:bg-current/5"
              >
                <RotateCcw size={17} aria-hidden="true" /> Ulangi misi
              </button>
              {correctCount === lesson.examples.length && (
                <p
                  className="flex items-center gap-2 font-extrabold text-emerald-600 dark:text-emerald-300"
                  role="status"
                >
                  <Trophy size={20} aria-hidden="true" /> Misi tuntas, kamu
                  hebat!
                </p>
              )}
            </div>
          </div>
        </section>

        <section
          className={`${cardClass} p-5 sm:p-7`}
          aria-labelledby="grade4-examples"
        >
          <h2
            id="grade4-examples"
            className="mb-5 flex items-center gap-2 text-xl font-black sm:text-2xl"
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-200">
              <Check size={20} aria-hidden="true" />
            </span>
            5 Contoh Soal dan Pembahasan
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {lesson.examples.map((example, exampleIndex) => (
              <article
                key={`${lesson.title}-example-${exampleIndex}`}
                className="rounded-3xl border border-sky-200/70 bg-gradient-to-br from-sky-50 via-white to-amber-50 p-4 text-slate-900 sm:p-5"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-black">
                    Contoh {exampleIndex + 1}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-black ${example.difficulty === "Sulit" ? "bg-fuchsia-200 text-fuchsia-950" : example.difficulty === "Sedang" ? "bg-amber-200 text-amber-950" : "bg-emerald-200 text-emerald-950"}`}
                  >
                    {example.difficulty}
                  </span>
                </div>
                <div className="rounded-2xl bg-sky-100/80 p-4">
                  <p className="font-bold leading-7">
                    <strong>Soal:</strong> {renderMath(example.question)}
                  </p>
                </div>
                <div className="mt-3 rounded-2xl bg-violet-100/80 p-4">
                  <p className="mb-2 font-black text-violet-950">
                    Pembahasan langkah demi langkah
                  </p>
                  <p className="mb-3 text-sm leading-6 text-slate-700">
                    {renderMath(example.explanationIntro)}
                  </p>
                  <ol className="list-inside list-decimal space-y-1 text-sm font-semibold leading-6 text-slate-800">
                    {example.steps.map((step, stepIndex) => (
                      <li key={stepIndex}>{renderMath(step)}</li>
                    ))}
                  </ol>
                  <p className="mt-3 border-t border-violet-300 pt-3 text-sm font-semibold leading-6 text-violet-950">
                    <strong>Cek kembali:</strong>{" "}
                    {renderMath(example.selfCheck)}
                  </p>
                </div>
                <p className="mt-3 rounded-xl bg-emerald-100 px-4 py-3 font-black text-emerald-950">
                  Jawaban: {renderMath(example.answer)}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function Kelas4Page({ lessonId }: { lessonId: Grade4LessonId }) {
  const lessonIndex = LESSON_ORDER.indexOf(lessonId);
  return (
    <AnimatedBookLessonPage
      lesson={GRADE_4_LESSONS[lessonId]}
      grade={4}
      lessonNumber={lessonIndex + 1}
      lessonCount={LESSON_ORDER.length}
    />
  );
}
