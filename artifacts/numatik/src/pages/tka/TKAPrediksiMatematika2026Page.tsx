import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { BlockMath, InlineMath } from "react-katex";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import { tkaPrediksiMatematika2026Questions } from "@/data/tka/prediksiMatematika2026";
import type { TkaPredictionQuestion } from "@/data/tka/prediksiMatematika2026";
import { tkaPrediksiMatematika2026Pembahasan } from "@/data/tka/prediksiMatematika2026Pembahasan";
import TKAPredictionHeader from "./TKAPredictionHeader";

type PredictionPageProps = {
  packageNumber?: number;
  questions?: TkaPredictionQuestion[];
  discussions?: typeof tkaPrediksiMatematika2026Pembahasan;
  imagePrefix?: string;
  packageName?: string;
  examTitle?: string;
  classLabel?: string;
  subjectLabel?: string;
  academicYear?: string;
  timeLabel?: string;
  discussionSectionTitle?: string;
  stepsSectionTitle?: string;
  backPath?: string;
};

const MathText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\$[^$]+\$)/g).map((part, index) =>
      part.startsWith("$") && part.endsWith("$")
        ? <InlineMath key={`${index}-${part}`} math={part.slice(1, -1)} />
        : <span key={`${index}-${part}`}>{part}</span>,
    )}
  </>
);

export const TKAPrediksiMatematikaPage = ({
  packageNumber = 1,
  questions = tkaPrediksiMatematika2026Questions,
  discussions = tkaPrediksiMatematika2026Pembahasan,
  imagePrefix = "/tka-prediksi-2026-2027",
  packageName,
  examTitle,
  classLabel,
  subjectLabel,
  academicYear,
  timeLabel,
  discussionSectionTitle = "Konsep & Trik",
  stepsSectionTitle = "Step by Step",
  backPath = "/smp/tka",
}: PredictionPageProps) => {
  const navigate = useNavigate();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number[]>>({});
  const [expandedPembahasan, setExpandedPembahasan] = useState<Set<number>>(new Set());

  const togglePembahasan = (questionNumber: number) => {
    playPopSound();
    setExpandedPembahasan((current) => {
      const next = new Set(current);
      next.has(questionNumber) ? next.delete(questionNumber) : next.add(questionNumber);
      return next;
    });
  };

  const selectSingle = (questionNumber: number, optionIndex: number) => {
    playPopSound();
    setSelectedAnswers((current) => {
      const selected = current[questionNumber] ?? [];
      return {
        ...current,
        [questionNumber]:
          selected[0] === optionIndex ? [] : [optionIndex],
      };
    });
  };

  const selectMultiple = (questionNumber: number, optionIndex: number) => {
    playPopSound();
    setSelectedAnswers((current) => {
      const selected = current[questionNumber] ?? [];
      return {
        ...current,
        [questionNumber]: selected.includes(optionIndex)
          ? selected.filter((choice) => choice !== optionIndex)
          : [...selected, optionIndex],
      };
    });
  };

  const selectTrueFalse = (
    questionNumber: number,
    statementIndex: number,
    value: boolean,
  ) => {
    playPopSound();
    const encodedChoice = statementIndex * 2 + (value ? 0 : 1);
    setSelectedAnswers((current) => {
      const selected = current[questionNumber] ?? [];
      const currentChoice = selected.find(
        (choice) => Math.floor(choice / 2) === statementIndex,
      );
      const remainingChoices = selected.filter(
        (choice) => Math.floor(choice / 2) !== statementIndex,
      );
      return {
        ...current,
        [questionNumber]:
          currentChoice === encodedChoice
            ? remainingChoices
            : [...remainingChoices, encodedChoice],
      };
    });
  };

  const answerText = (question: TkaPredictionQuestion): React.ReactNode => {
    if (question.kind === "single") {
      if (question.optionMath?.[question.answer]) {
        return (
          <>
            {String.fromCharCode(65 + question.answer)}.{" "}
            <InlineMath math={question.optionMath[question.answer]} />
          </>
        );
      }
      return (
        <>
          {String.fromCharCode(65 + question.answer)}.{" "}
          <MathText text={question.options[question.answer]} />
        </>
      );
    }
    if (question.kind === "multiple") {
      return (
        <>
      {question.answers.map((index, answerIndex) => (
        <span key={index}>
          {answerIndex > 0 && " · "}
          {String.fromCharCode(65 + index)}. <MathText text={question.options[index]} />
        </span>
      ))}
        </>
      );
    }
    const statementResults = question.answers
      .map(
        (answer, index) =>
          `Pernyataan ${index + 1}: ${
            answer
              ? question.trueFalseLabels?.true ?? "Benar"
              : question.trueFalseLabels?.false ?? "Salah"
          }`,
      )
      .join(" · ");
    return question.answerOption === undefined
      ? statementResults
      : `${String.fromCharCode(65 + question.answerOption)}. ${statementResults}`;
  };

  const choiceClass = (
    selected: boolean,
    result?: boolean,
    answered = false,
    compact = false,
  ) => {
    const base = compact
      ? "w-full cursor-pointer rounded border px-2 py-1 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 "
      : "w-full cursor-pointer rounded-lg border px-3 py-2.5 text-left text-sm font-body transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 ";
    const hoverGlow =
      "hover:bg-cyan-500/20 hover:border-cyan-300/80 hover:text-white hover:shadow-[0_0_24px_rgba(34,211,238,0.32)]";
    if (!answered) {
      return `${base} bg-white/5 border-white/10 text-white/80 ${hoverGlow} active:scale-[0.98]`;
    }
    if (result === true) {
      return `${base} border-amber-300/70 bg-gradient-to-r from-emerald-800/95 via-emerald-700/85 to-teal-800/90 text-amber-200 font-bold shadow-[0_0_20px_rgba(16,185,129,0.24)] ring-1 ring-amber-300/25 hover:brightness-110 hover:shadow-[0_0_28px_rgba(16,185,129,0.4)] ${hoverGlow}`;
    }
    if (result === false) {
      return `${base} border-red-500/50 bg-red-900/30 text-red-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(239,68,68,0.25)] ${hoverGlow}`;
    }
    if (selected) {
      return `${base} border-cyan-300/70 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.18)] ${hoverGlow}`;
    }
    return `${base} border-white/10 bg-white/5 text-white/80 ${hoverGlow}`;
  };

  const PBJawaban = ({ children }: { children: React.ReactNode }) => (
    <div className="flex items-center gap-3 rounded-xl border border-amber-300/50 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 px-4 py-3 shadow-[0_8px_24px_rgba(16,185,129,0.18)] ring-1 ring-amber-300/15">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-300/50 bg-amber-400/15 text-base">
        ✅
      </div>
      <div>
        <p className="mb-0.5 text-[9px] font-bold uppercase tracking-widest text-amber-300">
          ① Jawaban
        </p>
        <p className="text-xs font-bold leading-snug text-amber-100">{children}</p>
      </div>
    </div>
  );

  const PBKonsep = ({ children }: { children: React.ReactNode }) => (
    <div className="rounded-xl border border-violet-500/50 bg-gradient-to-r from-violet-900/50 to-purple-900/25 px-4 py-3">
      <p className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-violet-300">
        🧠 ② {discussionSectionTitle}
      </p>
      <div className="space-y-1.5 text-xs text-white/80">{children}</div>
    </div>
  );

  const PBSteps = ({ children }: { children: React.ReactNode }) => (
    <div className="rounded-xl border border-cyan-500/40 bg-gradient-to-r from-cyan-900/40 to-sky-900/20 px-4 py-3">
      <p className="mb-2 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-cyan-300">
        📐 ③ {stepsSectionTitle}
      </p>
      <div className="space-y-2 text-xs text-white/80">{children}</div>
    </div>
  );

  const PembahasanBtn = ({ questionNumber }: { questionNumber: number }) => (
    <button
      type="button"
      onClick={() => togglePembahasan(questionNumber)}
      className="mt-3 w-full rounded-lg border border-amber-500/40 py-2 text-xs font-body font-semibold text-amber-300 transition-all hover:bg-amber-500/10"
    >
      {expandedPembahasan.has(questionNumber)
        ? "▲ Tutup Pembahasan"
        : "▼ Lihat Pembahasan"}
    </button>
  );

  const Step = ({ number, children }: { number: number; children: React.ReactNode }) => (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/30 text-[10px] font-bold text-cyan-300">
        {number}
      </span>
      <div className="flex-1">{children}</div>
    </div>
  );

  return (
    <div className="tka-prediction-page relative flex min-h-screen flex-col items-center overflow-hidden gradient-space">
      <Starfield />
      <PageNavigation />
      <main className="relative z-10 w-full max-w-3xl px-4 py-10">
        <TKAPredictionHeader
          packageNumber={packageNumber}
          packageName={packageName ?? `Prediksi TKA Matematika ${packageNumber}`}
          examTitle={examTitle}
          classLabel={classLabel}
          subjectLabel={subjectLabel}
          academicYear={academicYear}
          timeLabel={timeLabel}
        />

        <div className="mb-6 rounded-xl border border-blue-500/30 bg-blue-900/20 p-4">
          <p className="mb-2 text-xs font-bold font-body text-blue-300">PETUNJUK UMUM</p>
          <ol className="list-inside list-decimal space-y-1 text-xs font-body text-white/70">
            <li>Berdoalah sebelum dan sesudah mengerjakan test!</li>
            <li>Isikan identitas Anda dengan benar!</li>
            <li>Jumlah soal sebanyak {questions.length} butir soal.</li>
            <li>Periksa dan bacalah soal-soal dengan cermat sebelum Anda menjawabnya!</li>
            <li>Periksalah pekerjaan Anda sebelum dikirim atau submit!</li>
          </ol>
          <p className="mb-1 mt-3 text-xs font-bold font-body text-yellow-300">
            PETUNJUK KHUSUS
          </p>
          <p className="text-xs font-body text-white/70">
            Pilihlah salah satu jawaban yang paling benar. Untuk soal tipe Benar/Salah
            dan jawaban lebih dari satu, ikuti petunjuk pada soal.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {questions.map((question) => {
            const selected = selectedAnswers[question.number] ?? [];
            const discussion = discussions[question.number];
            const fitPortraitTable = true;
            const promptBefore =
              question.promptBefore ??
              (question.promptAfter ? "" : question.prompt);
            const promptAfter = question.promptAfter;

            const renderTable = () =>
              question.table ? (
                <div
                  className={`mb-3 rounded-lg border border-white/10 bg-white/5 ${
                    fitPortraitTable
                      ? "min-w-0 max-w-full overflow-visible p-2"
                      : "overflow-x-auto p-3"
                  }`}
                >
                  <table
                    className={`w-full max-w-full border-collapse font-body text-white/80 ${
                      fitPortraitTable
                        ? "table-fixed text-[10px] leading-tight sm:text-xs"
                        : "min-w-[400px] text-xs"
                    }`}
                  >
                    {fitPortraitTable && question.table.headers.length > 1 && (
                      <colgroup>
                        {question.table.headers.map((header, index) => (
                          <col
                            key={header}
                            style={{
                              width:
                                question.table.headers.length === 2
                                  ? index === 0
                                    ? "22%"
                                    : "78%"
                                  : question.table.headers.length === 3
                                    ? index === 0
                                      ? "28%"
                                      : "36%"
                                    : question.table.headers.length === 4
                                      ? index === 0
                                        ? "18%"
                                        : "27.33%"
                                      : `${100 / question.table.headers.length}%`,
                            }}
                          />
                        ))}
                      </colgroup>
                    )}
                    <thead>
                      <tr className="bg-white/10">
                        {question.table.headers.map((header) => (
                          <th
                            key={header}
                            className={`border border-white/15 text-left text-cyan-200 ${
                              fitPortraitTable
                                ? "break-words [overflow-wrap:anywhere] px-1 py-1"
                                : "px-3 py-2"
                            }`}
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {question.table.rows.map((row, rowIndex) => (
                        <tr key={`${question.number}-${rowIndex}`}>
                          {row.map((cell, cellIndex) => (
                            <td
                              key={`${question.number}-${rowIndex}-${cellIndex}`}
                              className={`whitespace-pre-line border border-white/10 ${
                                fitPortraitTable
                                  ? "break-words [overflow-wrap:anywhere] px-1 py-1"
                                  : "px-3 py-2"
                              } ${cellIndex === 0 ? "font-bold text-cyan-300" : ""}`}
                            >
                              <MathText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null;

            const renderImages = () =>
              question.images?.map((src, index) =>
                packageNumber === 9 &&
                question.number === 18 ? (
                  <div
                    key={src}
                    className="tka-question-visual-wrapper relative mx-auto mb-4 w-fit max-w-[85%]"
                  >
                    <img
                      src={src}
                      alt={`Ilustrasi soal ${question.number} dengan label A pada titik sudut kiri atas`}
                      loading="lazy"
                      className="tka-question-visual block max-h-64 w-auto max-w-full rounded-lg border border-border bg-white p-2 object-contain"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-[2%] top-0 text-lg font-bold leading-none text-black"
                    >
                      A
                    </span>
                  </div>
                ) : imagePrefix === "/tka-prediksi-2026-2027" &&
                packageNumber === 1 &&
                question.number === 18 ? (
                  <div
                    key={src}
                    className="mx-auto mb-4 w-full overflow-hidden rounded-xl border border-border bg-white"
                  >
                    <div className="aspect-[1280/375] overflow-hidden">
                      <img
                        src={src}
                        alt={`Ilustrasi pola persegi soal ${question.number}`}
                        loading="lazy"
                        className="block h-auto w-full"
                      />
                    </div>
                    <p className="px-2 pb-2 text-center text-xs text-black">
                      Setiap persegi berukuran 5 cm × 5 cm
                    </p>
                  </div>
                ) : (
                  <img
                    key={src}
                    src={src}
                    alt={`Ilustrasi soal ${question.number}, gambar ${index + 1}`}
                    loading="lazy"
                    className={`tka-question-visual mx-auto mb-4 rounded-lg border border-border bg-white p-2 object-contain ${
                      question.number === 18 && packageNumber === 9
                        ? "max-h-64 w-auto max-w-[85%]"
                        : question.number === 8
                        ? "max-h-28 w-auto max-w-[70%]"
                        : "max-h-[28rem] w-full"
                    }`}
                  />
                ),
              );

            return (
              <section
                key={question.number}
                className="rounded-xl border border-border bg-card/70 p-5 backdrop-blur"
              >
                {question.passage && (
                  <div className="mb-5 rounded-xl border border-cyan-400/25 bg-cyan-950/20 p-4">
                    <p className="mb-3 text-sm font-bold text-cyan-100">
                      {question.passage.instruction}
                    </p>
                    <h2 className="mb-3 text-center text-base font-bold text-white">
                      {question.passage.title}
                    </h2>
                    {question.passage.image && (
                      <img
                        src={question.passage.image}
                        alt={question.passage.title}
                        loading="lazy"
                        className="tka-question-visual mx-auto mb-3 max-h-[28rem] w-full rounded-lg border border-border bg-white p-2 object-contain"
                      />
                    )}
                    <p className="whitespace-pre-line text-sm leading-relaxed text-white/85">
                      <MathText text={question.passage.text} />
                    </p>
                  </div>
                )}
                <div className="mb-3 flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/20 font-display text-sm font-bold text-accent">
                    {question.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    {promptBefore && (
                      <p className="mb-3 whitespace-pre-line font-body text-sm leading-relaxed text-white/90">
                        <MathText text={promptBefore} />
                      </p>
                    )}
                    {question.promptMath && <BlockMath math={question.promptMath} />}
                  </div>
                </div>

                {question.imageAfterTable ? (
                  <>
                    {renderImages()}
                    {renderTable()}
                  </>
                ) : (
                  <>
                    {renderTable()}
                    {renderImages()}
                  </>
                )}

                {promptAfter && (
                  <p className="mb-3 whitespace-pre-line font-body text-sm leading-relaxed text-white/90">
                    <MathText text={promptAfter} />
                  </p>
                )}

                {question.kind === "single" && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {question.options.map((option, index) => {
                      const chosen = selected[0] === index;
                      const answered = selected.length > 0;
                      const result =
                        answered && chosen ? index === question.answer : undefined;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={chosen}
                          onClick={() => selectSingle(question.number, index)}
                          className={choiceClass(chosen, result, answered)}
                        >
                          <span className="mr-2 font-bold text-cyan-300">
                            {String.fromCharCode(65 + index)}.
                          </span>
                          {question.optionImages?.[index] ? (
                            <img
                              src={question.optionImages[index]}
                              alt={`${String.fromCharCode(65 + index)}. ${option}`}
                              className={`tka-question-visual mx-auto ${
                                question.number === 49 ? "max-h-48" : "max-h-14"
                              } max-w-full object-contain`}
                            />
                          ) : (
                            question.kind === "single" && question.optionMath?.[index] ? (
                              <InlineMath math={question.optionMath[index]} />
                            ) : (
                              <MathText text={option} />
                            )
                          )}
                          {chosen && index === question.answer && (
                            <span className="ml-2 shrink-0 font-bold text-amber-300">✓ Benar!</span>
                          )}
                          {chosen && index !== question.answer && (
                            <span className="ml-2 shrink-0 font-bold text-red-400">✗ Salah</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {question.kind === "multiple" && (
                  <>
                    <p className="mb-2 text-xs text-cyan-200/80">
                      Pilih semua jawaban yang benar.
                    </p>
                    <div className="flex flex-col gap-2">
                      {question.options.map((option, index) => {
                        const chosen = selected.includes(index);
                        const correctSelection = chosen
                          ? question.answers.includes(index)
                          : undefined;
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={chosen}
                            onClick={() => selectMultiple(question.number, index)}
                            className={choiceClass(chosen, correctSelection, chosen)}
                          >
                            <span className="mr-2 text-cyan-300">
                              {chosen ? "☑" : "☐"}
                            </span>
                            {question.optionImages?.[index] ? (
                              <img
                                src={question.optionImages[index]}
                                alt={`${String.fromCharCode(65 + index)}. ${option}`}
                                className="tka-question-visual mx-auto max-h-14 max-w-full object-contain"
                              />
                            ) : (
                              <MathText text={option} />
                            )}
                            {chosen && correctSelection && (
                              <span className="ml-2 shrink-0 font-bold text-amber-300">✓ Benar!</span>
                            )}
                            {chosen && !correctSelection && (
                              <span className="ml-2 shrink-0 font-bold text-red-400">✗ Salah</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {question.kind === "true-false" && (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-sm">
                        <thead>
                          <tr className="bg-white/10 text-xs text-white/80">
                            <th className="border border-white/10 px-3 py-2 text-left">
                              Pernyataan
                            </th>
                            <th className="border border-white/10 px-2 py-2">
                              {question.trueFalseLabels?.true ?? "Benar"}
                            </th>
                            <th className="border border-white/10 px-2 py-2">
                              {question.trueFalseLabels?.false ?? "Salah"}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {question.statements.map((statement, index) => {
                            const selectedChoice = selected.find(
                              (choice) => Math.floor(choice / 2) === index,
                            );
                            const rowAnswered = selectedChoice !== undefined;
                            const chosenValue =
                              selectedChoice !== undefined && selectedChoice % 2 === 0;
                            const rowCorrect =
                              rowAnswered && chosenValue === question.answers[index];
                            return (
                            <tr
                              key={statement}
                              className={
                                rowAnswered
                                  ? rowCorrect
                                    ? "bg-green-900/20"
                                    : "bg-red-900/20"
                                  : ""
                              }
                            >
                              <td className="border border-white/10 px-3 py-2 text-white/80">
                                <MathText text={statement} />
                              </td>
                              {[true, false].map((value) => {
                                const encodedChoice = index * 2 + (value ? 0 : 1);
                                const chosen = selectedChoice === encodedChoice;
                                const isCorrectCell =
                                  rowAnswered && question.answers[index] === value;
                                const result = isCorrectCell
                                  ? true
                                  : chosen
                                    ? false
                                    : undefined;
                                return (
                                  <td
                                    key={String(value)}
                                    className="border border-white/10 px-2 py-2 text-center"
                                  >
                                    <button
                                      type="button"
                                      aria-label={`${value
                                        ? question.trueFalseLabels?.true ?? "Benar"
                                        : question.trueFalseLabels?.false ?? "Salah"}: ${statement}`}
                                      aria-pressed={chosen}
                                      onClick={() =>
                                        selectTrueFalse(question.number, index, value)
                                      }
                                      className={choiceClass(chosen, result, rowAnswered, true)}
                                    >
                                      ○
                                      {chosen && result === true && " ✓"}
                                      {chosen && result === false && " ✗"}
                                    </button>
                                  </td>
                                );
                              })}
                            </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}

                <PembahasanBtn questionNumber={question.number} />
                {expandedPembahasan.has(question.number) && (
                  <div className="mt-3 flex flex-col gap-3">
                    <PBJawaban>{answerText(question)}</PBJawaban>
                    <PBKonsep>
                      <p><MathText text={discussion.concept} /></p>
                      <p className="text-yellow-300/80">
                        🔑 Trik: <MathText text={discussion.trick} />
                      </p>
                    </PBKonsep>
                    <PBSteps>
                      {discussion.steps.map((step, index) => (
                        <Step key={`${question.number}-${index}`} number={index + 1}>
                          <p><MathText text={step} /></p>
                        </Step>
                      ))}
                      <p className="border-t border-white/10 pt-2 text-white/60">
                        Ringkasan: <MathText text={question.explanation} />
                      </p>
                    </PBSteps>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            playPopSound();
            navigate(backPath);
          }}
          className="mx-auto mt-8 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          Kembali <ChevronRight className="h-4 w-4 rotate-180" />
        </button>
      </main>
    </div>
  );
};

const TKAPrediksiMatematika2026Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={1}
    questions={tkaPrediksiMatematika2026Questions}
    discussions={tkaPrediksiMatematika2026Pembahasan}
  />
);

export default TKAPrediksiMatematika2026Page;
