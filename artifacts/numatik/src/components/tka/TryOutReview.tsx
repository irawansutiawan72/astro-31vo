import { useEffect, useMemo, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import type {
  TryOutContext,
  TryOutQuestion,
} from "@/pages/exam-browser/ExamBrowserTryOutBasePage";

type Props = {
  questions: TryOutQuestion[];
  contexts: TryOutContext[];
  answers: Record<number, number>;
  onBack: () => void;
};

type AnswerStatus = "correct" | "wrong" | "blank";
type ReviewFilter = "all" | AnswerStatus;

const isQuestionAnswered = (
  question: TryOutQuestion,
  answers: Record<number, number>,
) => {
  const answer = answers[question.number];
  return answer !== undefined && (question.kind === "single" || answer !== 0);
};

const getStatus = (
  question: TryOutQuestion,
  answers: Record<number, number>,
): AnswerStatus => {
  if (!isQuestionAnswered(question, answers)) return "blank";
  return answers[question.number] === question.correct ? "correct" : "wrong";
};

const getContext = (number: number, contexts: TryOutContext[]) =>
  contexts.find((context) => {
    const [start, end] = context.range.split("–").map(Number);
    return number >= start && number <= end;
  });

const lettersForMask = (mask: number, length: number) =>
  Array.from({ length }, (_, index) => index)
    .filter((index) => (mask & (1 << index)) !== 0)
    .map((index) => String.fromCharCode(65 + index))
    .join(", ") || "Tidak ada pilihan";

const truthValueAt = (value: number, index: number) =>
  Math.floor(value / 3 ** index) % 3;

const truthLabel = (value: number) => {
  if (value === 2) return "Benar";
  if (value === 1) return "Salah";
  return "Belum dijawab";
};

const statusLabel: Record<AnswerStatus, string> = {
  correct: "Jawaban benar",
  wrong: "Jawaban salah",
  blank: "Belum dijawab",
};

const statusStyles: Record<AnswerStatus, string> = {
  correct: "border-emerald-300/50 bg-emerald-500/15 text-emerald-200",
  wrong: "border-rose-300/50 bg-rose-500/15 text-rose-200",
  blank: "border-white/15 bg-white/[0.05] text-white/55",
};

const filterLabels: { id: ReviewFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "wrong", label: "Salah" },
  { id: "blank", label: "Kosong" },
  { id: "correct", label: "Benar" },
];

const TryOutReview = ({ questions, contexts, answers, onBack }: Props) => {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const visibleQuestions = useMemo(
    () => questions.filter((question) => filter === "all" || getStatus(question, answers) === filter),
    [answers, filter, questions],
  );
  const question = visibleQuestions[current];
  const answer = question ? answers[question.number] ?? 0 : 0;
  const status = question ? getStatus(question, answers) : "blank";

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setCurrent((index) => Math.max(0, index - 1));
      if (event.key === "ArrowRight") {
        setCurrent((index) => Math.min(visibleQuestions.length - 1, index + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visibleQuestions.length]);

  const changeFilter = (nextFilter: ReviewFilter) => {
    setFilter(nextFilter);
    setCurrent(0);
  };

  const goTo = (index: number) =>
    setCurrent(Math.max(0, Math.min(visibleQuestions.length - 1, index)));

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 55) return;
    setCurrent((index) =>
      Math.max(0, Math.min(visibleQuestions.length - 1, index + (distance < 0 ? 1 : -1))),
    );
  };

  const renderQuestionStatus = () => {
    if (!question) return null;
    if (question.kind === "multiple") {
      const selectedLetters = lettersForMask(answer, question.statements.length);
      const correctLetters = lettersForMask(question.correct, question.statements.length);
      return (
        <>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-white/45">Jawabanmu</p>
              <p className="mt-1 text-sm text-white/85">{selectedLetters}</p>
            </div>
            <div className="rounded-xl border border-emerald-300/30 bg-emerald-500/10 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-200/70">Kunci jawaban</p>
              <p className="mt-1 text-sm text-emerald-100">{correctLetters}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {question.statements.map((statement, index) => {
              const isSelected = (answer & (1 << index)) !== 0;
              const isCorrect = (question.correct & (1 << index)) !== 0;
              const isStudentWrong = isSelected && !isCorrect;
              return (
                <div
                  key={index}
                  className={`flex items-start gap-3 rounded-xl border p-3 text-sm ${
                    isCorrect
                      ? "border-emerald-300/50 bg-emerald-500/10 text-emerald-100"
                      : isStudentWrong
                        ? "border-rose-300/50 bg-rose-500/10 text-rose-100"
                        : "border-white/10 bg-white/[0.03] text-white/70"
                  }`}
                >
                  <span className="font-bold">{String.fromCharCode(65 + index)}.</span>
                  <span>{statement}</span>
                  {(isCorrect || isStudentWrong) && (
                    <span className="ml-auto shrink-0 text-[10px] font-bold uppercase">
                      {isCorrect ? "Kunci" : "Jawabanmu"}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </>
      );
    }

    if (question.kind === "true-false") {
      return (
        <div className="mt-4 space-y-2">
          {question.statements.map((statement, index) => {
            const studentValue = truthValueAt(answer, index);
            const correctValue = truthValueAt(question.correct, index);
            return (
              <div key={index} className="grid gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <p className="text-sm leading-6 text-white/80">{statement}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-white/55">Pilihan: Benar / Salah</span>
                  <span className={`rounded-lg border px-2.5 py-1.5 ${
                    studentValue === correctValue
                      ? "border-emerald-300/40 bg-emerald-500/10 text-emerald-200"
                      : studentValue === 0
                        ? "border-white/10 bg-white/[0.04] text-white/50"
                        : "border-rose-300/40 bg-rose-500/10 text-rose-200"
                  }`}>
                    Jawabanmu: {truthLabel(studentValue)}
                  </span>
                  <span className="rounded-lg border border-emerald-300/40 bg-emerald-500/10 px-2.5 py-1.5 text-emerald-200">
                    Kunci: {truthLabel(correctValue)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    const studentIndex = answers[question.number];
    const studentOption = studentIndex === undefined ? null : question.options[studentIndex];
    const correctOption = question.options[question.correct];
    const optionText = (option: ReactNode): ReactNode =>
      typeof option === "string" ? option.replace(/^[A-Z]\.\s*/, "") : option;
    const optionLetter = (index: number) => String.fromCharCode(65 + index);
    return (
      <>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <p className="text-[11px] font-bold uppercase tracking-wide text-white/45">Jawabanmu</p>
            <p className="mt-1 text-sm text-white/85">
              {studentIndex === undefined
                ? "Belum dijawab"
                : <>{optionLetter(studentIndex)}. {optionText(studentOption)}</>}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-300/30 bg-emerald-500/10 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-200/70">Kunci jawaban</p>
            <p className="mt-1 text-sm text-emerald-100">
              {optionLetter(question.correct)}. {optionText(correctOption)}
            </p>
          </div>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {question.options.map((option, index) => {
            const isCorrect = index === question.correct;
            const isStudentWrong = index === studentIndex && !isCorrect;
            const optionImage = question.optionImages?.[index];
            return (
              <div
                key={index}
                className={`flex items-start gap-3 rounded-xl border p-3 text-sm ${
                  isCorrect
                    ? "border-emerald-300/50 bg-emerald-500/10 text-emerald-100"
                    : isStudentWrong
                      ? "border-rose-300/50 bg-rose-500/10 text-rose-100"
                      : "border-white/10 bg-white/[0.03] text-white/70"
                }`}
              >
                <span className="font-bold">{optionLetter(index)}.</span>
                {optionImage ? (
                  <img src={optionImage} alt={`Pilihan ${optionLetter(index)}`} className="max-h-36 max-w-full rounded-lg object-contain" />
                ) : (
                  <span>{optionText(option)}</span>
                )}
                {isCorrect && <span className="ml-auto shrink-0 text-[10px] font-bold uppercase">Kunci</span>}
                {isStudentWrong && <span className="ml-auto shrink-0 text-[10px] font-bold uppercase">Jawabanmu</span>}
              </div>
            );
          })}
        </div>
      </>
    );
  };

  return (
    <main className="tka-exam-page min-h-screen bg-slate-950 px-3 py-6 text-white sm:px-5 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300/70">Pembahasan Try Out</p>
            <h1 className="mt-1 font-display text-2xl font-black text-white">Tinjau Jawaban</h1>
          </div>
          <button onClick={onBack} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white/75 transition hover:bg-white/10">
            <ArrowLeft className="h-4 w-4" /> Kembali ke Hasil
          </button>
        </header>

        <section className="mb-4 rounded-2xl border border-white/10 bg-slate-900/80 p-3 sm:p-4">
          <div className="flex flex-wrap gap-2">
            {filterLabels.map((item) => (
              <button
                key={item.id}
                onClick={() => changeFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                  filter === item.id
                    ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-100"
                    : "border-white/10 bg-white/[0.03] text-white/55 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {visibleQuestions.map((item, index) => {
              const itemStatus = getStatus(item, answers);
              const color = itemStatus === "correct"
                ? "border-emerald-300/50 bg-emerald-500/20 text-emerald-100"
                : itemStatus === "wrong"
                  ? "border-rose-300/50 bg-rose-500/20 text-rose-100"
                  : "border-white/15 bg-white/[0.06] text-white/55";
              return (
                <button
                  key={item.number}
                  onClick={() => goTo(index)}
                  aria-label={`Buka soal ${item.number}, ${statusLabel[itemStatus]}`}
                  aria-current={index === current ? "true" : undefined}
                  className={`h-9 min-w-9 rounded-lg border px-2 text-xs font-bold transition ${color} ${
                    index === current ? "ring-2 ring-cyan-300 ring-offset-1 ring-offset-slate-900" : ""
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>
        </section>

        {!question ? (
          <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-8 text-center text-sm text-white/60">
            Tidak ada soal dalam filter ini.
          </section>
        ) : (
          <section
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="rounded-2xl border border-cyan-300/20 bg-slate-900/85 p-4 shadow-xl shadow-cyan-950/15 sm:p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-cyan-200">Soal {question.number}</p>
                <p className="mt-1 text-[11px] text-white/45">{current + 1} dari {visibleQuestions.length} pada filter ini</p>
              </div>
              <span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${statusStyles[status]}`}>
                {statusLabel[status]}
              </span>
            </div>

            {(() => {
              const context = getContext(question.number, contexts);
              return (
                <>
                  {context && (
                    <div className="mb-5 rounded-xl border border-blue-400/25 bg-blue-950/35 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-blue-200/75">
                        Informasi untuk soal {context.range}
                      </p>
                      <h2 className="mt-1 text-sm font-bold text-white">{context.title}</h2>
                      <div className="mt-2 text-sm leading-6 text-white/75">{context.body}</div>
                    </div>
                  )}
                  {question.passage && (
                    <div className="mb-5 rounded-xl border border-violet-300/20 bg-violet-950/25 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-violet-200/75">{question.passage.instruction}</p>
                      <h2 className="mt-1 text-sm font-bold text-white">{question.passage.title}</h2>
                      {question.passage.image && <img src={question.passage.image} alt="" className="my-3 max-h-64 max-w-full rounded-lg object-contain" />}
                      <div className="mt-2 whitespace-pre-wrap text-sm leading-6 text-white/75">{question.passage.text}</div>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 font-display text-sm font-bold text-cyan-200 ring-1 ring-cyan-300/25">
                      {question.number}
                    </span>
                    <div className="pt-1 text-sm leading-7 text-white/90 sm:text-base">{question.prompt}</div>
                  </div>
                  {(() => {
                    const images = question.images ?? (question.image ? [question.image] : []);
                    return images.length > 0 && (
                    <div className={`my-5 grid gap-3 ${
                      question.imageLayout === "feature-grid"
                        ? "grid-cols-1 md:grid-cols-3"
                        : images.length > 1 ? "grid-cols-2" : "grid-cols-1"
                    }`}>
                      {images.map((image, index) => (
                        <img
                          key={image}
                          src={image}
                          alt={`Ilustrasi soal ${question.number}, ${index + 1}`}
                          className={`mx-auto max-w-full rounded-xl object-contain ${
                            question.imageLayout === "feature-grid" && index === 0
                              ? "md:col-span-3 max-h-[28rem]"
                              : "max-h-80"
                          }`}
                        />
                      ))}
                    </div>
                    );
                  })()}
                  {question.table && (
                    <div className="my-5 overflow-x-auto rounded-xl border border-white/10">
                      <table className="w-full border-collapse text-left text-xs text-white/75">
                        <thead><tr className="border-b border-white/15 text-cyan-100">
                          {question.table.headers.map((header) => <th key={header} className="px-3 py-2">{header}</th>)}
                        </tr></thead>
                        <tbody>{question.table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex} className="border-b border-white/5 last:border-0">
                            {row.map((cell, cellIndex) => <td key={`${rowIndex}-${cellIndex}`} className="px-3 py-2">{cell}</td>)}
                          </tr>
                        ))}</tbody>
                      </table>
                    </div>
                  )}
                </>
              );
            })()}

            <div className="mt-6 border-t border-white/10 pt-5">
              <h2 className="text-sm font-bold text-emerald-200">Jawaban</h2>
              {renderQuestionStatus()}
              {question.discussion ? (
                <>
                  <p className="mt-5 text-xs font-bold uppercase tracking-wide text-cyan-200/80">Konsep</p>
                  <p className="mt-1 text-sm leading-6 text-white/75">{question.discussion.concept}</p>
                </>
              ) : null}
              <p className="mt-5 text-xs font-bold uppercase tracking-wide text-amber-200/80">Tips dan Trik</p>
              {question.discussion ? (
                <p className="mt-1 text-sm leading-6 text-white/75">{question.discussion.trick}</p>
              ) : (
                <p className="mt-1 text-sm leading-6 text-white/55">Tips dan trik belum tersedia untuk soal ini.</p>
              )}
              <p className="mt-5 text-xs font-bold uppercase tracking-wide text-violet-200/80">Step-by-step Penyelesaian</p>
              {question.discussion ? (
                  <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6 text-white/75">
                    {question.discussion.steps.map((step, index) => <li key={index}>{step}</li>)}
                  </ol>
              ) : question.explanation ? (
                <p className="mt-2 text-sm leading-6 text-white/75">{question.explanation}</p>
              ) : (
                <p className="mt-2 text-sm text-white/55">Pembahasan lengkap segera hadir</p>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                disabled={current === 0}
                onClick={() => goTo(current - 1)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-bold text-white/70 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" /> Sebelumnya
              </button>
              <button
                disabled={current >= visibleQuestions.length - 1}
                onClick={() => goTo(current + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500/20 px-4 py-2.5 text-sm font-bold text-cyan-100 ring-1 ring-cyan-300/30 transition hover:bg-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Berikutnya <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default TryOutReview;
