import { Fragment, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertCircle,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  ListChecks,
} from "lucide-react";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import { tkaSd2026Questions } from "@/data/tkaSd2026";

type TrueFalseAnswer = "Benar" | "Salah";

const renderMath = (text: string) =>
  text.split(/(\$[^$\n]+\$)/g).map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={index} math={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });

const TKASD2026Page = () => {
  const navigate = useNavigate();
  const { isDark, theme } = useTheme();
  const [openQuestions, setOpenQuestions] = useState<Set<number>>(new Set());
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [selectedComplexAnswers, setSelectedComplexAnswers] = useState<Record<number, Set<number>>>({});
  const [selectedTrueFalse, setSelectedTrueFalse] = useState<Record<string, TrueFalseAnswer>>({});

  const outerBg = isDark
    ? "gradient-space"
    : theme === "pastel"
      ? "bg-gradient-to-br from-purple-50 via-white to-pink-50"
      : theme === "forest"
        ? "bg-gradient-to-br from-green-50 via-white to-emerald-50"
        : theme === "sunset"
          ? "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"
          : "bg-gradient-to-br from-blue-50 via-white to-sky-50";

  const toggleQuestion = (no: number) => {
    playPopSound();
    setOpenQuestions((previous) => {
      const next = new Set(previous);
      if (next.has(no)) next.delete(no);
      else next.add(no);
      return next;
    });
  };

  const selectAnswer = (questionNo: number, optionIndex: number) => {
    playPopSound();
    setSelectedAnswers((previous) => {
      const next = { ...previous };
      if (next[questionNo] === optionIndex) delete next[questionNo];
      else next[questionNo] = optionIndex;
      return next;
    });
  };

  const selectComplexAnswer = (questionNo: number, optionIndex: number) => {
    playPopSound();
    setSelectedComplexAnswers((previous) => {
      const next = new Set(previous[questionNo] ?? []);
      if (next.has(optionIndex)) next.delete(optionIndex);
      else next.add(optionIndex);
      return { ...previous, [questionNo]: next };
    });
  };

  const selectTrueFalse = (questionNo: number, rowIndex: number, answer: TrueFalseAnswer) => {
    const key = `${questionNo}-${rowIndex}`;
    playPopSound();
    setSelectedTrueFalse((previous) => {
      const next = { ...previous };
      if (next[key] === answer) delete next[key];
      else next[key] = answer;
      return next;
    });
  };

  const mutedText = isDark ? "text-white/60" : "text-gray-500";
  const cardSurface = isDark ? "bg-card/70 backdrop-blur border border-border" : "bg-white border border-gray-200 shadow-sm";
  const choiceBase = "w-full rounded-lg border px-3 py-2 text-left text-xs transition-all";
  const neutralChoice = isDark
    ? "bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-amber-500/40"
    : "bg-gray-50 border-gray-300 text-gray-700 hover:bg-amber-50 hover:border-amber-400";
  const correctChoice = isDark
    ? "bg-green-900/40 border-green-500/60 text-green-300 font-bold"
    : "bg-green-50 border-green-400 text-green-700 font-bold";
  const selectedChoice = isDark
    ? "bg-amber-900/40 border-amber-500/60 text-amber-200 font-bold"
    : "bg-amber-50 border-amber-400 text-amber-700 font-bold";
  const incorrectChoice = isDark
    ? "bg-red-900/30 border-red-500/50 text-red-300"
    : "bg-red-50 border-red-400 text-red-600";

  return (
    <div className={`tka-soal-asli-page relative min-h-screen flex flex-col items-center overflow-x-hidden overflow-y-auto ${outerBg}`}>
      {isDark && <Starfield />}
      <PageNavigation prevPath="/tka" />
      <div className="relative z-10 w-full max-w-3xl px-4 py-10">
        <header className={`relative mb-6 rounded-2xl border border-amber-500/30 p-5 backdrop-blur ${isDark ? "bg-card/80" : "bg-white shadow-sm"}`}>
          <img
            src="/logo-numatik.png"
            alt="Numatik"
            className="absolute left-3 top-3 h-10 w-10 object-contain"
          />
          <div className="mb-4 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1">
              <BookOpenCheck className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Soal &amp; Pembahasan</span>
            </div>
            <h1 className="mb-1 font-display text-lg font-bold text-amber-500">
              TES KEMAMPUAN AKADEMIK (TKA)
            </h1>
            <p className={`mb-0.5 text-xs ${mutedText}`}>MATEMATIKA — SD/MI</p>
            <p className="font-display text-xl font-bold text-amber-500">TAHUN 2025 - 2026</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-left text-xs">
            <div className={`rounded-lg p-2 ${isDark ? "bg-white/5" : "border border-gray-200 bg-gray-50"}`}>
              <span className={mutedText}>Mata Pelajaran:</span>
              <span className={`ml-1 ${isDark ? "text-white" : "text-gray-800"}`}>Matematika</span>
            </div>
            <div className={`rounded-lg p-2 ${isDark ? "bg-white/5" : "border border-gray-200 bg-gray-50"}`}>
              <span className={mutedText}>Jenjang:</span>
              <span className={`ml-1 ${isDark ? "text-white" : "text-gray-800"}`}>SD/MI</span>
            </div>
            <div className={`rounded-lg p-2 ${isDark ? "bg-white/5" : "border border-gray-200 bg-gray-50"}`}>
              <span className={mutedText}>Banyak soal:</span>
              <span className={`ml-1 font-bold ${isDark ? "text-amber-300" : "text-blue-900"}`}>30 Soal</span>
            </div>
            <div className={`rounded-lg p-2 ${isDark ? "bg-white/5" : "border border-gray-200 bg-gray-50"}`}>
              <span className={mutedText}>Bentuk soal:</span>
              <span className={`ml-1 ${isDark ? "text-white" : "text-gray-800"}`}>PG, PG kompleks, Benar/Salah</span>
            </div>
          </div>
        </header>

        <section className={`mb-6 rounded-xl border p-4 ${isDark ? "border-amber-500/25 bg-amber-900/15" : "border-amber-300 bg-amber-50"}`}>
          <h2 className={`mb-2 text-xs font-bold ${isDark ? "text-amber-300" : "text-amber-700"}`}>PETUNJUK</h2>
          <ul className={`list-inside list-disc space-y-1 text-xs ${isDark ? "text-white/65" : "text-gray-600"}`}>
            <li>Klik pilihan untuk melihat umpan balik. Klik lagi untuk membatalkan atau pilih jawaban lain.</li>
            <li>Pada pilihan ganda kompleks, klik semua opsi yang menurutmu benar dan klik ulang untuk membatalkan pilihan.</li>
            <li>Pada soal Benar/Salah, jawab setiap pernyataan satu per satu; klik ulang untuk menghapus jawaban.</li>
            <li>Buka pembahasan untuk melihat jawaban, tips dan trik, serta langkah penyelesaian.</li>
          </ul>
        </section>

        <div className={`mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${isDark ? "text-amber-300" : "text-amber-700"}`}>
          <ListChecks className="h-4 w-4" aria-hidden="true" />
          Paket latihan dan pembahasan
        </div>

        <section className="flex flex-col gap-5" aria-label="Soal dan pembahasan TKA Matematika SD 2026">
          {tkaSd2026Questions.map((question) => {
            const isOpen = openQuestions.has(question.no);
            const hasAnswerKey =
              question.correctOption !== undefined ||
              question.correctOptions !== undefined ||
              question.correctStatements !== undefined;

            return (
              <article key={question.no} className={`rounded-xl p-5 ${cardSurface}`}>
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 font-display text-sm font-bold text-amber-500">
                    {question.no}
                  </span>
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] ${isDark ? "border-white/10 bg-white/5 text-white/45" : "border-gray-200 bg-gray-100 text-gray-500"}`}>
                    {question.format}
                  </span>
                </div>

                <p className={`mb-3 whitespace-pre-line text-sm leading-relaxed ${isDark ? "text-white/90" : "text-gray-800"}`}>
                  {renderMath(question.soal)}
                </p>

                {question.images?.map((image, index) => (
                  <Fragment key={image}>
                    <div className="my-3 flex justify-center">
                      <img
                        src={image}
                        alt={`Ilustrasi soal ${question.no}`}
                        loading="lazy"
                        className="max-h-[28rem] max-w-full rounded-lg border border-white/10 bg-white object-contain"
                      />
                    </div>
                    {index === 0 && question.teksAntaraGambar && (
                      <p className={`mb-3 whitespace-pre-line text-sm leading-relaxed ${isDark ? "text-white/90" : "text-gray-800"}`}>
                        {renderMath(question.teksAntaraGambar)}
                      </p>
                    )}
                  </Fragment>
                ))}

                {question.teksSetelahGambar && (
                  <p className={`mb-3 whitespace-pre-line text-sm leading-relaxed ${isDark ? "text-white/90" : "text-gray-800"}`}>
                    {renderMath(question.teksSetelahGambar)}
                  </p>
                )}

                {question.options && question.correctOptions === undefined && (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {question.options.map((option, index) => {
                      const selected = selectedAnswers[question.no];
                      const hasKey = question.correctOption !== undefined;
                      const isCorrect = index === question.correctOption;
                      const className = selected === undefined
                        ? `${choiceBase} ${neutralChoice} cursor-pointer active:scale-[0.99]`
                        : !hasKey
                          ? selected === index
                            ? `${choiceBase} ${selectedChoice} cursor-pointer`
                            : `${choiceBase} ${neutralChoice} cursor-pointer`
                          : selected === index
                            ? isCorrect
                              ? `${choiceBase} ${correctChoice} cursor-pointer`
                              : `${choiceBase} ${incorrectChoice} cursor-pointer`
                            : `${choiceBase} ${neutralChoice} cursor-pointer`;
                      return (
                        <button
                          key={index}
                          type="button"
                          aria-pressed={selected === index}
                          onClick={() => selectAnswer(question.no, index)}
                          className={className}
                        >
                          <span className={question.optionImages?.[index] ? "block" : undefined}>{renderMath(option)}</span>
                          {question.optionImages?.[index] && (
                            <img
                              src={question.optionImages[index]}
                              alt={`Opsi ${String.fromCharCode(65 + index)} pada soal ${question.no}`}
                              loading="lazy"
                              className="mx-auto mt-2 block max-h-48 max-w-full rounded bg-white object-contain"
                            />
                          )}
                          {hasKey && selected === index && isCorrect && <span className="ml-2 font-bold text-green-500">✓ Benar</span>}
                          {hasKey && selected === index && !isCorrect && <span className="ml-2 font-bold text-red-500">✗ Salah</span>}
                          {!hasKey && selected === index && <span className="ml-2 font-bold">Dipilih</span>}
                        </button>
                      );
                    })}
                  </div>
                )}

                {question.options && question.correctOptions !== undefined && (
                  <div className="flex flex-col gap-2">
                    {question.options.map((option, index) => {
                      const selected = selectedComplexAnswers[question.no] ?? new Set<number>();
                      const clicked = selected.has(index);
                      const isCorrect = question.correctOptions?.includes(index) ?? false;
                      const className = !clicked
                        ? `${choiceBase} ${neutralChoice} cursor-pointer active:scale-[0.99]`
                        : isCorrect
                          ? `${choiceBase} ${correctChoice}`
                          : `${choiceBase} ${incorrectChoice}`;
                      return (
                        <button
                          key={index}
                          type="button"
                          aria-pressed={clicked}
                          onClick={() => selectComplexAnswer(question.no, index)}
                          className={`${className} cursor-pointer`}
                        >
                          <span className="mr-2" aria-hidden="true">{clicked ? (isCorrect ? "☑" : "☒") : "☐"}</span>
                          <span>{renderMath(option)}</span>
                          {question.optionImages?.[index] && (
                            <img
                              src={question.optionImages[index]}
                              alt={`Opsi ${String.fromCharCode(65 + index)} pada soal ${question.no}`}
                              loading="lazy"
                              className="mx-auto mt-2 block max-h-48 max-w-full rounded bg-white object-contain"
                            />
                          )}
                          {clicked && <span className="ml-2 font-bold">{isCorrect ? "✓ Benar!" : "✗ Salah"}</span>}
                        </button>
                      );
                    })}
                  </div>
                )}

                {question.pernyataan && (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-xs">
                      <thead>
                        <tr className={isDark ? "bg-white/10" : "bg-gray-100"}>
                          <th className={`border px-3 py-2 text-left ${isDark ? "border-white/20 text-white" : "border-gray-300 text-gray-700"}`}>Pernyataan</th>
                          {(["Benar", "Salah"] as const).map((answer) => (
                            <th key={answer} className={`w-20 border px-2 py-2 text-center ${isDark ? "border-white/20 text-white" : "border-gray-300 text-gray-700"}`}>
                              {answer}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {question.pernyataan.map((statement, rowIndex) => {
                          const key = `${question.no}-${rowIndex}`;
                          const selected = selectedTrueFalse[key];
                          const correct = question.correctStatements?.[rowIndex];
                          return (
                            <tr key={rowIndex}>
                              <td className={`border px-3 py-2 leading-relaxed ${isDark ? "border-white/10 text-white/80" : "border-gray-200 text-gray-700"}`}>
                                {question.statementImages?.[rowIndex] && (
                                  <img
                                    src={question.statementImages[rowIndex]}
                                    alt={`Pilihan gambar ${rowIndex + 1} pada soal ${question.no}`}
                                    loading="lazy"
                                    className="mx-auto max-h-40 max-w-full object-contain"
                                  />
                                )}
                                {renderMath(statement)}
                              </td>
                              {(["Benar", "Salah"] as const).map((answer) => {
                                const isChosen = selected === answer;
                                const isCorrectCell = correct === answer;
                                let buttonClass = "w-full cursor-pointer rounded py-1 text-center text-xs font-bold transition ";
                                if (selected === undefined) {
                                  buttonClass += isDark
                                    ? "bg-white/5 text-white/50 hover:bg-amber-500/20 hover:text-amber-300"
                                    : "border border-gray-200 bg-gray-50 text-gray-400 hover:bg-amber-50 hover:text-amber-600";
                                } else if (correct === undefined) {
                                  buttonClass += isChosen
                                    ? isDark
                                      ? "bg-amber-700/40 text-amber-200"
                                      : "border border-amber-300 bg-amber-100 text-amber-700"
                                    : isDark
                                      ? "bg-white/5 text-white/40 hover:bg-amber-500/20"
                                      : "bg-gray-50 text-gray-400 hover:bg-amber-50";
                                } else if (isChosen && isCorrectCell) {
                                  buttonClass += isDark
                                    ? "bg-green-700/50 text-green-300"
                                    : "border border-green-300 bg-green-100 text-green-700";
                                } else if (isChosen) {
                                  buttonClass += isDark
                                    ? "bg-red-700/50 text-red-300"
                                    : "border border-red-300 bg-red-100 text-red-600";
                                } else {
                                  buttonClass += isDark
                                    ? "bg-white/5 text-white/40 hover:bg-amber-500/20"
                                    : "bg-gray-50 text-gray-400 hover:bg-amber-50";
                                }
                                return (
                                  <td key={answer} className={`border px-2 py-2 text-center ${isDark ? "border-white/10" : "border-gray-200"}`}>
                                    <button
                                      type="button"
                                      aria-pressed={isChosen}
                                      onClick={() => selectTrueFalse(question.no, rowIndex, answer)}
                                      className={buttonClass}
                                    >
                                      {selected === undefined
                                        ? "○"
                                        : correct === undefined
                                          ? isChosen ? "●" : "○"
                                          : isChosen ? isCorrectCell ? "✓" : "✗" : "○"}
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
                )}

                {!hasAnswerKey && (
                  <div className={`mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 ${isDark ? "border-blue-500/30 bg-blue-900/20" : "border-blue-300 bg-blue-50"}`}>
                    <AlertCircle className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? "text-blue-400" : "text-blue-500"}`} aria-hidden="true" />
                    <p className={`text-xs ${isDark ? "text-blue-300" : "text-blue-700"}`}>
                      Kunci jawaban belum dapat dipastikan, jadi pilihan dapat ditandai atau dibatalkan tetapi belum dinilai benar atau salah.
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleQuestion(question.no)}
                  className={`mt-3 flex min-h-10 w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                    isDark
                      ? "border-amber-500/40 text-amber-300 hover:bg-amber-500/10"
                      : "border-amber-400 bg-white text-amber-600 hover:bg-amber-50"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    {isOpen ? "Tutup Pembahasan" : "Lihat Pembahasan"}
                  </span>
                  {isOpen
                    ? <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
                </button>

                {isOpen && (
                  <div className="mt-3 space-y-2">
                    <section className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${isDark ? "border-green-500/60 bg-gradient-to-r from-green-900/60 to-emerald-900/30" : "border-green-300 bg-green-50"}`}>
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${isDark ? "border-green-400/40 bg-green-500/20" : "border-green-300 bg-green-100"}`} aria-hidden="true">✓</span>
                      <div>
                        <h2 className={`mb-0.5 text-[9px] font-bold uppercase tracking-widest ${isDark ? "text-green-400" : "text-green-600"}`}>① Jawaban</h2>
                        <p className={`text-xs font-bold leading-snug ${isDark ? "text-green-200" : "text-green-800"}`}>{renderMath(question.jawaban)}</p>
                      </div>
                    </section>
                    <section className={`rounded-xl border px-4 py-3 ${isDark ? "border-violet-500/50 bg-gradient-to-r from-violet-900/50 to-purple-900/25" : "border-violet-300 bg-violet-50"}`}>
                      <h2 className={`mb-2 text-[9px] font-bold uppercase tracking-widest ${isDark ? "text-violet-300" : "text-violet-600"}`}>🧠 ② Tips dan Trik</h2>
                      <p className={`text-xs leading-relaxed ${isDark ? "text-white/80" : "text-violet-900"}`}>{renderMath(question.tips)}</p>
                    </section>
                    <section className={`rounded-xl border px-4 py-3 ${isDark ? "border-cyan-500/40 bg-gradient-to-r from-cyan-900/40 to-sky-900/20" : "border-cyan-300 bg-cyan-50"}`}>
                      <h2 className={`mb-2 text-[9px] font-bold uppercase tracking-widest ${isDark ? "text-cyan-300" : "text-cyan-600"}`}>📐 ③ Step by Step</h2>
                      <ol className={`list-decimal space-y-2 pl-5 text-xs leading-relaxed ${isDark ? "text-white/80" : "text-cyan-900"}`}>
                        {question.langkah.map((step, index) => <li key={index}>{renderMath(step)}</li>)}
                      </ol>
                    </section>
                  </div>
                )}
              </article>
            );
          })}
        </section>

        <button
          type="button"
          onClick={() => navigate("/tka")}
          className={`mt-8 w-full rounded-xl border px-4 py-3 text-xs font-semibold transition ${cardSurface} hover:border-amber-400`}
        >
          Kembali ke TKA
        </button>
      </div>
    </div>
  );
};

export default TKASD2026Page;
