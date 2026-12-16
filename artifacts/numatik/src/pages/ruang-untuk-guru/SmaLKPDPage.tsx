import { useMemo, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Lightbulb,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import { getSmaTopicsForMode } from "@/data/smaTopics";
import { buildSmaLkpdQuestions, type SmaLkpdQuestion } from "@/data/smaLkpdQuestions";

type Answer = number | number[] | boolean[] | Record<string, string> | string;

const smaTopics = getSmaTopicsForMode("buku-animasi");
const questionTypeKeys: Record<SmaLkpdQuestion["kind"], string> = {
  choice: "menu.smaLkpd.types.choice",
  multiple: "menu.smaLkpd.types.multiple",
  "true-false": "menu.smaLkpd.types.trueFalse",
  matching: "menu.smaLkpd.types.matching",
  short: "menu.smaLkpd.types.short",
};

const parseNumber = (value: string): number | null => {
  const cleaned = value.trim().replace(",", ".");
  const fraction = cleaned.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    return denominator === 0 ? null : numerator / denominator;
  }
  const result = Number(cleaned);
  return cleaned && Number.isFinite(result) ? result : null;
};

const isQuestionAnswered = (question: SmaLkpdQuestion, answer: Answer | undefined) => {
  if (question.kind === "choice") return typeof answer === "number";
  if (question.kind === "multiple") {
    return Array.isArray(answer) && answer.length === question.correctIndices.length;
  }
  if (question.kind === "true-false") {
    return Array.isArray(answer) &&
      question.statements.every((_, index) => typeof answer[index] === "boolean");
  }
  if (question.kind === "matching") {
    const matches = answer as Record<string, string> | undefined;
    return question.pairs.every((pair) => Boolean(matches?.[pair.left]));
  }
  return typeof answer === "string" && answer.trim().length > 0;
};

const isQuestionCorrect = (question: SmaLkpdQuestion, answer: Answer | undefined) => {
  if (question.kind === "choice") return answer === question.correctIndex;
  if (question.kind === "multiple") {
    if (!Array.isArray(answer)) return false;
    const selected = [...answer].sort((a, b) => a - b);
    const expected = [...question.correctIndices].sort((a, b) => a - b);
    return selected.length === expected.length && selected.every((value, index) => value === expected[index]);
  }
  if (question.kind === "true-false") {
    if (!Array.isArray(answer)) return false;
    return question.statements.every((statement, index) => answer[index] === statement.correct);
  }
  if (question.kind === "matching") {
    const matches = answer as Record<string, string> | undefined;
    return question.pairs.every((pair) => matches?.[pair.left] === pair.right);
  }
  const submitted = parseNumber((answer as string) || "");
  const expected = parseNumber(question.answer);
  return submitted !== null && expected !== null && Math.abs(submitted - expected) < 1e-9;
};

const SmaLKPDPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { topicSlug = "", subtopicSlug = "" } = useParams<{
    topicSlug: string;
    subtopicSlug: string;
  }>();
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [guidedNotes, setGuidedNotes] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const topic = smaTopics.find((item) => item.slug === topicSlug);
  const subtopic = topic?.subtopics.find((item) => item.slug === subtopicSlug);
  const questions = useMemo(
    () => buildSmaLkpdQuestions(topicSlug, subtopicSlug, subtopic?.title ?? ""),
    [topicSlug, subtopicSlug, subtopic?.title],
  );
  const score = questions?.filter((question) => isQuestionCorrect(question, answers[question.id])).length ?? 0;
  const answeredCount = questions?.filter((question) => isQuestionAnswered(question, answers[question.id])).length ?? 0;
  const percentage = questions ? Math.round((score / questions.length) * 100) : 0;

  if (!topic || !subtopic || !questions) {
    return <Navigate to="/ruang-untuk-guru/sma/lkpd" replace />;
  }

  const updateAnswer = (questionId: string, value: Answer) => {
    if (submitted) return;
    setAnswers((current) => ({ ...current, [questionId]: value }));
  };

  const submitAnswers = () => {
    playPopSound();
    setSubmitted(true);
    window.setTimeout(
      () => document.getElementById("sma-lkpd-score")?.scrollIntoView({ behavior: "smooth", block: "center" }),
      100,
    );
  };

  const resetAnswers = () => {
    playPopSound();
    setAnswers({});
    setGuidedNotes({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const learningSteps = [
    {
      icon: Compass,
      title: t("menu.smaLkpd.steps.observe"),
    },
    {
      icon: Lightbulb,
      title: t("menu.smaLkpd.steps.discover"),
    },
    {
      icon: Target,
      title: t("menu.smaLkpd.steps.apply"),
    },
  ];

  const notePrompts = [
    {
      id: "known",
      label: t("menu.smaLkpd.knownPrompt"),
      placeholder: t("menu.smaLkpd.knownHint"),
    },
    {
      id: "concept",
      label: t("menu.smaLkpd.conceptPrompt"),
      placeholder: t("menu.smaLkpd.conceptHint"),
    },
    {
      id: "check",
      label: t("menu.smaLkpd.checkPrompt"),
      placeholder: t("menu.smaLkpd.checkHint"),
    },
  ];

  const feedback = (question: SmaLkpdQuestion) => {
    if (!isQuestionAnswered(question, answers[question.id])) return null;
    const correct = isQuestionCorrect(question, answers[question.id]);
    return (
      <p className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${correct ? "bg-emerald-500/15 text-emerald-200" : "bg-rose-500/15 text-rose-200"}`}>
        {correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
        {t(correct ? "menu.smaLkpd.correct" : "menu.smaLkpd.incorrect")}
      </p>
    );
  };

  const answerKey = (question: SmaLkpdQuestion) => {
    if (question.kind === "choice") {
      return question.options[question.correctIndex];
    }
    if (question.kind === "multiple") {
      return question.correctIndices
        .map((index) => `${String.fromCharCode(65 + index)}. ${question.options[index]}`)
        .join(" · ");
    }
    if (question.kind === "true-false") {
      return question.statements
        .map((statement, index) => `${index + 1}. ${statement.correct ? t("menu.smaLkpd.correct") : t("menu.smaLkpd.incorrect")}`)
        .join(" · ");
    }
    if (question.kind === "matching") {
      return question.pairs.map((pair) => `${pair.left} → ${pair.right}`).join(" | ");
    }
    return question.answer;
  };

  return (
    <div className="relative min-h-screen overflow-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath={`/ruang-untuk-guru/sma/lkpd/${topicSlug}`} />
      <main className="relative z-10 mx-auto w-full max-w-4xl px-4 pb-20 pt-16">
        <header className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-100">
            <ClipboardCheck className="h-4 w-4" />
            {t("menu.smaLkpd.title")}
          </div>
          <p className="mb-2 font-body text-sm text-white/55">{topic.title}</p>
          <h1 className="font-display text-2xl font-bold text-primary text-glow-cyan md:text-3xl">
            {subtopic.title}
          </h1>
          <h2 className="mt-4 font-display text-lg font-bold text-cyan-100">
            {t("menu.smaLkpd.missionTitle")}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
            {t("menu.smaLkpd.missionIntro")}
          </p>
          <p className="mt-3 text-sm text-white/65">
            {t("menu.smaLkpd.progress", { answered: answeredCount, total: questions.length })}
          </p>
        </header>

        <div className="mb-7 grid gap-3 md:grid-cols-3">
          {learningSteps.map(({ icon: Icon, title }, index) => (
            <section key={title} className="rounded-2xl border border-white/10 bg-card/75 p-4 backdrop-blur">
              <div className="mb-2 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10">
                  <Icon className="h-5 w-5 text-cyan-200" aria-hidden="true" />
                </span>
                <h2 className="font-display font-bold text-white">
                  {index + 1}. {title}
                </h2>
              </div>
            </section>
          ))}
        </div>

        <section className="mb-6 rounded-3xl border border-cyan-200/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-violet-500/10 p-5 backdrop-blur md:p-7">
          <div className="mb-5 flex items-start gap-3">
            <BookOpenCheck className="mt-1 h-7 w-7 shrink-0 text-cyan-200" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-bold text-cyan-100">
                {t("menu.smaLkpd.guidedTitle")}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-white/65">
                {t("menu.smaLkpd.guidedIntro")}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {notePrompts.map(({ id, label, placeholder }, index) => (
              <label key={id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <span className="mb-3 block text-sm font-medium leading-relaxed text-white/85">
                  <span className="mr-2 font-bold text-cyan-200">{index + 1}.</span>
                  {label}
                </span>
                <textarea
                  rows={3}
                  value={guidedNotes[id] ?? ""}
                  onChange={(event) =>
                    setGuidedNotes((current) => ({ ...current, [id]: event.target.value }))
                  }
                  placeholder={placeholder}
                  className="w-full resize-y rounded-xl border-b-2 border-dashed border-cyan-200/30 bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-white/45 focus:border-cyan-200"
                />
              </label>
            ))}
          </div>

          <section className="mt-5 rounded-2xl border border-amber-200/20 bg-amber-400/5 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-200" aria-hidden="true" />
              <h3 className="font-display font-bold text-amber-100">
                {t("menu.smaLkpd.summaryTitle")}
              </h3>
            </div>
            <p className="mb-3 text-sm leading-relaxed text-white/70">
              {t("menu.smaLkpd.summaryIntro")}
            </p>
            <p className="mb-4 rounded-xl border border-cyan-200/10 bg-cyan-300/5 p-3 text-sm leading-relaxed text-cyan-50/85">
              {t("menu.smaLkpd.summaryFocusDescription", {
                topic: topic.title,
                subtopic: subtopic.title,
              })}
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-white/75">
              <li>{t("menu.smaLkpd.summaryObserve")}</li>
              <li>{t("menu.smaLkpd.summaryDiscover")}</li>
              <li>{t("menu.smaLkpd.summaryApply")}</li>
              <li>{t("menu.smaLkpd.summaryCheck")}</li>
            </ol>
            <div className="mt-4 rounded-xl border border-amber-200/15 bg-black/15 p-3">
              <h4 className="mb-1 text-sm font-semibold text-amber-100">
                {t("menu.smaLkpd.summaryExampleTitle")}
              </h4>
              <p className="text-sm leading-relaxed text-white/70">
                {t("menu.smaLkpd.summaryExample")}
              </p>
            </div>
          </section>
          <p className="mt-4 text-xs text-white/45">{t("menu.smaLkpd.notesNotScored")}</p>
        </section>

        <section className="mb-4 rounded-2xl border border-fuchsia-200/20 bg-fuchsia-500/5 p-4">
          <h2 className="font-display text-xl font-bold text-fuchsia-100">
            {t("menu.smaLkpd.practiceTitle")}
          </h2>
          <p className="mt-1 text-sm text-white/60">{t("menu.smaLkpd.practiceIntro")}</p>
        </section>

        <div className="space-y-5">
          {questions.map((question, index) => {
            const answer = answers[question.id];
            const questionType = t(questionTypeKeys[question.kind]);

            return (
              <section key={question.id} className="rounded-2xl border border-white/10 bg-card/80 p-5 shadow-lg backdrop-blur">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-white">
                    {t("menu.smaLkpd.question")} {index + 1}
                  </h2>
                  <span className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">
                    {questionType}
                  </span>
                </div>
                <p className="mb-4 whitespace-pre-line text-sm leading-relaxed text-white/85">
                  {question.prompt}
                </p>

                {question.kind === "choice" && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => (
                      <button
                        key={`${optionIndex}-${option}`}
                        type="button"
                        disabled={submitted}
                        aria-pressed={answer === optionIndex}
                        onClick={() => updateAnswer(question.id, optionIndex)}
                        className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors disabled:cursor-not-allowed ${
                          answer === optionIndex
                            ? "border-cyan-300 bg-cyan-500/20 text-white"
                            : "border-white/10 bg-black/20 text-white/80 hover:border-cyan-300/50"
                        }`}
                      >
                        <span className="mr-2 font-bold text-cyan-200">{String.fromCharCode(65 + optionIndex)}.</span>
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {question.kind === "multiple" && (
                  <div className="space-y-2">
                    <p className="mb-2 text-xs text-cyan-100/70">{t("menu.smaLkpd.selectAll")}</p>
                    {question.options.map((option, optionIndex) => {
                      const selected = Array.isArray(answer) && answer.includes(optionIndex);
                      return (
                        <label
                          key={`${optionIndex}-${option}`}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                            selected ? "border-cyan-300 bg-cyan-500/15" : "border-white/10 bg-black/20"
                          } ${submitted ? "cursor-not-allowed opacity-75" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            disabled={submitted}
                            onChange={() => {
                              const current = Array.isArray(answer) ? answer : [];
                              updateAnswer(
                                question.id,
                                selected ? current.filter((value) => value !== optionIndex) : [...current, optionIndex],
                              );
                            }}
                            className="mt-0.5 accent-cyan-400"
                          />
                          <span><span className="mr-2 font-bold text-cyan-200">{String.fromCharCode(65 + optionIndex)}.</span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {question.kind === "true-false" && (
                  <div className="space-y-2">
                    <p className="mb-2 text-xs text-cyan-100/70">{t("menu.smaLkpd.markStatements")}</p>
                    {question.statements.map((statement, statementIndex) => {
                      const current = Array.isArray(answer) ? answer as boolean[] : [];
                      const selected = current[statementIndex];
                      return (
                        <div key={statement.text} className="rounded-xl border border-white/10 bg-black/20 p-3">
                          <p className="mb-3 text-sm text-white/85">{statementIndex + 1}. {statement.text}</p>
                          <div className="flex flex-wrap items-center gap-2">
                            {[true, false].map((value) => (
                              <button
                                key={String(value)}
                                type="button"
                                disabled={submitted}
                                aria-pressed={selected === value}
                                onClick={() => {
                                  const next = [...current];
                                  next[statementIndex] = value;
                                  updateAnswer(question.id, next);
                                }}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                                  selected === value ? "border-cyan-300 bg-cyan-500/20 text-white" : "border-white/10 bg-white/5 text-white/70"
                                }`}
                              >
                                {t(value ? "menu.smaLkpd.correct" : "menu.smaLkpd.incorrect")}
                              </button>
                            ))}
                            {typeof selected === "boolean" && (
                              <span className={`text-xs font-semibold ${selected === statement.correct ? "text-emerald-200" : "text-rose-200"}`}>
                                {t(selected === statement.correct ? "menu.smaLkpd.correct" : "menu.smaLkpd.incorrect")}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {question.kind === "matching" && (
                  <div className="space-y-2">
                    <p className="mb-2 text-xs text-cyan-100/70">{t("menu.smaLkpd.matchDirections")}</p>
                    {question.pairs.map((pair) => {
                      const current = (answer as Record<string, string> | undefined) ?? {};
                      const selected = current[pair.left] ?? "";
                      return (
                        <div key={pair.left} className="grid gap-2 rounded-xl border border-white/10 bg-black/20 p-3 sm:grid-cols-[1fr_auto_1fr_auto] sm:items-center">
                          <span className="text-sm text-white/85">{pair.left}</span>
                          <span className="hidden text-cyan-200/60 sm:block">↔</span>
                          <select
                            value={selected}
                            disabled={submitted}
                            onChange={(event) => updateAnswer(question.id, { ...current, [pair.left]: event.target.value })}
                            className="min-w-0 rounded-lg border border-cyan-200/25 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300 disabled:cursor-not-allowed"
                          >
                            <option value="">{t("menu.smaLkpd.selectPlaceholder")}</option>
                            {question.choices.map((choice) => (
                              <option key={choice} value={choice}>{choice}</option>
                            ))}
                          </select>
                          {selected && (
                            <span className={`text-xs font-semibold ${selected === pair.right ? "text-emerald-200" : "text-rose-200"}`}>
                              {t(selected === pair.right ? "menu.smaLkpd.correct" : "menu.smaLkpd.incorrect")}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {question.kind === "short" && (
                  <input
                    type="text"
                    inputMode="decimal"
                    value={typeof answer === "string" ? answer : ""}
                    disabled={submitted}
                    onChange={(event) => updateAnswer(question.id, event.target.value)}
                    placeholder={t("menu.smaLkpd.shortPlaceholder")}
                    className="w-full rounded-xl border border-cyan-200/25 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300 disabled:cursor-not-allowed"
                  />
                )}

                {feedback(question)}
              </section>
            );
          })}
        </div>

        {!submitted && (
          <div className="mt-7 text-center">
            <p className="mb-3 text-xs text-white/50">{t("menu.smaLkpd.unansweredNote")}</p>
            <button
              type="button"
              onClick={submitAnswers}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              <Award className="h-5 w-5" />
              {t("menu.smaLkpd.checkScore")}
            </button>
          </div>
        )}

        {submitted && (
          <>
            <section id="sma-lkpd-score" className="mt-8 rounded-3xl border border-emerald-200/30 bg-emerald-500/10 p-6 text-center">
              <Award className="mx-auto mb-3 h-12 w-12 text-yellow-300" />
              <h2 className="font-display text-2xl font-bold text-emerald-100">{t("menu.smaLkpd.finalScore")}</h2>
              <p className="my-3 font-display text-5xl font-bold text-white">{score}/{questions.length}</p>
              <p className="text-lg font-semibold text-emerald-100">
                {t("menu.smaLkpd.grade")}: {percentage}
              </p>
              <p className="mt-2 text-sm text-white/70">
                {t("menu.smaLkpd.score", { correct: score, total: questions.length })}
              </p>
            </section>

            <section className="mt-8 space-y-4">
              <h2 className="text-center font-display text-2xl font-bold text-cyan-100">
                {t("menu.smaLkpd.discussions")}
              </h2>
              {questions.map((question, index) => (
                <article key={`discussion-${question.id}`} className="rounded-2xl border border-amber-200/20 bg-amber-500/5 p-5">
                  <h3 className="mb-2 font-display font-bold text-amber-100">
                    {t("menu.smaLkpd.question")} {index + 1} · {t("menu.smaLkpd.answerKey")}
                  </h3>
                  <p className="mb-3 text-sm font-semibold text-emerald-200">{answerKey(question)}</p>
                  <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-white/75">
                    {question.explanation.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </article>
              ))}
            </section>

            <div className="mt-7 flex flex-col justify-center gap-3 text-center sm:flex-row">
              <button
                type="button"
                onClick={resetAnswers}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/15"
              >
                <RotateCcw className="h-4 w-4" />
                {t("menu.smaLkpd.retry")}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/ruang-untuk-guru/sma/lkpd/${topicSlug}`)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-200/25 px-5 py-3 font-semibold text-cyan-100 transition-colors hover:bg-cyan-500/10"
              >
                <ArrowLeft className="h-4 w-4" />
                {t("menu.smaLkpd.backToMaterials")}
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default SmaLKPDPage;
