import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flag,
  RotateCcw,
  Send,
  ShieldCheck,
} from "lucide-react";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { GoogleSignInButton } from "@/components/tka/GoogleSignInButton";
import { useSecureExam } from "@/components/tka/SecureExamGuard";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { pickLang } from "@/lib/pickLang";
import {
  getTkaExamStatus,
  reportTkaExamViolation,
  saveTkaExamAnswer,
  startTkaExamSession,
  submitTkaExamSession,
  TkaExamApiError,
  type TkaExamResult,
  type TkaPackage,
  type TkaSessionCredentials,
} from "@/lib/tkaExamApi";
import { tkaTryOutTranslations } from "@/data/tkaTryOut";

export type TkaTryOutQuestion = {
  number: number;
  prompt: ReactNode;
  options: string[];
  topic?: string;
};

export type TkaQuestionContext = {
  title: string;
  range: string;
  body: ReactNode;
};

type Props = {
  packageNumber: TkaPackage;
  questions: TkaTryOutQuestion[];
  contexts?: TkaQuestionContext[];
};

type StoredSession = TkaSessionCredentials & {
  nama: string;
  sekolah: string;
  kelas: string;
  email: string;
  jawaban: Record<string, number>;
  questionIndex: number;
};

type SaveStatus = "saving" | "saved" | "error";
type ExamStage = "notice" | "profile" | "resume" | "exam" | "submitted";

const SESSION_STORAGE_PREFIX = "numatik_tka_session_";
const RETRY_DELAYS = [350, 900, 1_800];

const formatTime = (milliseconds: number) => {
  const seconds = Math.ceil(milliseconds / 1000);
  return `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
};

const decodeEmail = (idToken: string) => {
  try {
    const encoded = idToken.split(".")[1];
    if (!encoded) return "";
    const payload = JSON.parse(
      atob(encoded.replace(/-/g, "+").replace(/_/g, "/")),
    );
    return typeof payload.email === "string" ? payload.email : "";
  } catch {
    return "";
  }
};

const isStoredSession = (value: unknown): value is StoredSession => {
  if (!value || typeof value !== "object") return false;
  const session = value as Partial<StoredSession>;
  return (
    typeof session.sesiId === "string" &&
    typeof session.token === "string" &&
    typeof session.mulai === "number" &&
    typeof session.batas === "number" &&
    typeof session.nama === "string" &&
    typeof session.sekolah === "string" &&
    typeof session.kelas === "string" &&
    typeof session.email === "string" &&
    typeof session.questionIndex === "number" &&
    Number.isInteger(session.questionIndex) &&
    session.questionIndex >= 0 &&
    session.questionIndex < 30 &&
    isAnswerMap(session.jawaban)
  );
};

const isAnswerMap = (value: unknown): value is Record<string, number> => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.entries(value).every(
    ([number, answer]) =>
      Number.isInteger(Number(number)) &&
      Number(number) >= 1 &&
      Number(number) <= 30 &&
      typeof answer === "number" &&
      Number.isInteger(answer) &&
      answer >= 0 &&
      answer <= 3,
  );
};

const TkaTryOutPage = ({ packageNumber, questions, contexts = [] }: Props) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { isDark } = useTheme();
  const copy = pickLang(tkaTryOutTranslations, language);
  const [stage, setStage] = useState<ExamStage>("notice");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [saveStates, setSaveStates] = useState<Record<number, SaveStatus>>({});
  const [remainingMs, setRemainingMs] = useState(75 * 60 * 1000);
  const [fullName, setFullName] = useState("");
  const [school, setSchool] = useState("");
  const [className, setClassName] = useState("");
  const [email, setEmail] = useState("");
  const [idToken, setIdToken] = useState("");
  const [starting, setStarting] = useState(false);
  const [resuming, setResuming] = useState(false);
  const [waitingForViolations, setWaitingForViolations] = useState(false);
  const [restoring, setRestoring] = useState(true);
  const [restoreError, setRestoreError] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const [result, setResult] = useState<TkaExamResult | null>(null);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [serverViolations, setServerViolations] = useState(0);
  const [recoveredAnswers, setRecoveredAnswers] = useState<
    Record<string, number>
  >({});
  const sessionRef = useRef<TkaSessionCredentials | null>(null);
  const clockDeadlineRef = useRef<number | null>(null);
  const answerQueueRef = useRef<Promise<void>>(Promise.resolve());
  const failedAnswersRef = useRef(new Set<number>());
  const onlineHandlerRef = useRef<() => void>(() => undefined);
  const finishingRef = useRef(false);
  const resultRef = useRef(false);
  const resumingRef = useRef(false);
  const serverViolationsRef = useRef(0);
  const timeSubmitAttemptedRef = useRef(false);
  const restoreAttemptedRef = useRef(false);

  const question = questions[current];
  const answeredCount = Object.keys(answers).length;
  const failedSaveCount = failedAnswersRef.current.size;
  const isUrgent = remainingMs <= 5 * 60 * 1000;
  const sessionStorageKey = `${SESSION_STORAGE_PREFIX}${packageNumber}`;
  const context = useMemo(
    () =>
      contexts.find((item) => {
        const [start, end] = item.range.split("–").map(Number);
        return question.number >= start && question.number <= end;
      }),
    [contexts, question.number],
  );
  const surfaceClass = isDark
    ? "border-cyan-300/20 bg-slate-950/85 text-white"
    : "border-border bg-card/95 text-foreground";

  const translateError = (error: unknown) => {
    if (error instanceof TkaExamApiError) {
      if (error.status === 409) return copy.submittedAlready;
      return copy.genericError;
    }
    if (error instanceof Error && error.message === copy.saveFailed)
      return copy.saveFailed;
    return copy.genericError;
  };

  const applyResult = (nextResult: TkaExamResult) => {
    resultRef.current = true;
    setResult(nextResult);
    setStage("submitted");
    setShowSubmitDialog(false);
    finishingRef.current = true;
  };

  const syncStatus = async (
    session: TkaSessionCredentials,
    restore = false,
  ): Promise<boolean> => {
    const status = await getTkaExamStatus(session);
    serverViolationsRef.current = status.pelanggaran;
    setServerViolations(status.pelanggaran);
    if (status.sudahSubmit && status.hasil) {
      applyResult(status.hasil);
      return false;
    }
    clockDeadlineRef.current = performance.now() + status.sisaMs;
    setRemainingMs(status.sisaMs);
    if (restore) {
      const mergedAnswers = { ...status.jawaban };
      const localAnswers =
        sessionRef.current && isStoredSession(sessionRef.current)
          ? sessionRef.current.jawaban
          : {};
      for (const [number, answer] of Object.entries(localAnswers)) {
        mergedAnswers[number] = answer;
      }
      setAnswers(
        Object.fromEntries(
          Object.entries(mergedAnswers).map(([number, answer]) => [
            Number(number),
            answer,
          ]),
        ),
      );
      setRecoveredAnswers(
        Object.fromEntries(
          Object.entries(mergedAnswers).filter(
            ([number, answer]) => status.jawaban[number] !== answer,
          ),
        ),
      );
      setCurrent(
        sessionRef.current && isStoredSession(sessionRef.current)
          ? sessionRef.current.questionIndex
          : 0,
      );
      setStage("resume");
    }
    return true;
  };

  const clearInvalidStoredSession = () => {
    try {
      sessionStorage.removeItem(sessionStorageKey);
      if (sessionRef.current) {
        sessionStorage.removeItem(
          `numatik_tka_violations_${sessionRef.current.sesiId}`,
        );
      }
    } catch (error) {
      console.error("[TKA] Sesi tidak dapat dihapus dari browser.", error);
    }
    sessionRef.current = null;
    setIdToken("");
    setRestoreError(false);
    setStage("profile");
  };

  const restoreSession = async () => {
    if (restoreAttemptedRef.current) return;
    restoreAttemptedRef.current = true;
    try {
      const saved = sessionStorage.getItem(sessionStorageKey);
      if (!saved) {
        setRestoring(false);
        return;
      }
      const parsed: unknown = JSON.parse(saved);
      if (!isStoredSession(parsed)) {
        sessionStorage.removeItem(sessionStorageKey);
        setRestoring(false);
        return;
      }
      sessionRef.current = parsed;
      setFullName(parsed.nama);
      setSchool(parsed.sekolah);
      setClassName(parsed.kelas);
      setEmail(parsed.email);
      await syncStatus(parsed, true);
    } catch (error) {
      if (error instanceof TkaExamApiError && error.status === 401) {
        clearInvalidStoredSession();
      } else {
        console.error("[TKA] Pemulihan sesi ujian gagal.", error);
        setRestoreError(true);
      }
    } finally {
      setRestoring(false);
    }
  };

  useEffect(() => {
    void restoreSession();
  }, []);

  const security = useSecureExam({
    active: stage === "exam",
    submitted: stage === "submitted",
    initialViolations: serverViolations,
    getSessionId: () => sessionRef.current?.sesiId ?? null,
    onViolation: async (kind) => {
      const session = sessionRef.current;
      if (!session) throw new Error("Sesi ujian tidak tersedia.");
      const previousCount = serverViolationsRef.current;
      try {
        const response = await reportTkaExamViolation(session, kind);
        if ("pelanggaran" in response) {
          serverViolationsRef.current = response.pelanggaran;
        }
        return response;
      } catch (error) {
        const status = await getTkaExamStatus(session);
        serverViolationsRef.current = status.pelanggaran;
        setServerViolations(status.pelanggaran);
        if (status.sudahSubmit && status.hasil) return status.hasil;
        if (status.pelanggaran > previousCount) {
          return {
            pelanggaran: status.pelanggaran,
            tercatat: true,
          };
        }
        throw error;
      }
    },
    onViolationError: (error) => {
      console.error("[TKA] Pelanggaran gagal dicatat.", error);
      setSubmissionError(translateError(error));
    },
    onAutoSubmit: applyResult,
  });

  useEffect(() => {
    if (
      !sessionRef.current ||
      (stage !== "resume" && stage !== "exam")
    ) {
      return;
    }
    const retry = () => security.retryPendingViolations();
    retry();
    window.addEventListener("online", retry);
    const interval = window.setInterval(retry, 5_000);
    return () => {
      window.removeEventListener("online", retry);
      window.clearInterval(interval);
    };
  }, [security.retryPendingViolations, stage]);

  const startExam = async () => {
    if (!idToken || !fullName.trim() || !school.trim() || !className.trim()) {
      setSubmissionError(copy.required);
      return;
    }
    setStarting(true);
    setSubmissionError("");
    try {
      const fullscreenReady = await security.requestExamFullscreen();
      if (!fullscreenReady) {
        setSubmissionError(copy.fullscreenRequired);
        return;
      }
      const session = await startTkaExamSession({
        idToken,
        nama: fullName.trim(),
        sekolah: school.trim(),
        kelas: className.trim(),
        paket: packageNumber,
      });
      const savedSession: StoredSession = {
        ...session,
        nama: fullName.trim(),
        sekolah: school.trim(),
        kelas: className.trim(),
        email,
        jawaban: session.jawaban,
        questionIndex: 0,
      };
      sessionRef.current = savedSession;
      sessionStorage.setItem(sessionStorageKey, JSON.stringify(savedSession));
      setAnswers(
        Object.fromEntries(
          Object.entries(session.jawaban).map(([number, answer]) => [
            Number(number),
            answer,
          ]),
        ),
      );
      setServerViolations(session.pelanggaran);
      serverViolationsRef.current = session.pelanggaran;
      try {
        const stillActive = await syncStatus(savedSession);
        if (!stillActive) {
          if (document.fullscreenElement) {
            await document.exitFullscreen().catch(() => undefined);
          }
          return;
        }
        if (session.dilanjutkan) {
          security.reportViolation(
            "lanjut_sesi",
            serverViolationsRef.current,
          );
        }
        setStage("exam");
      } catch (error) {
        if (session.dilanjutkan) {
          console.error("[TKA] Sinkronisasi sesi lanjutan gagal.", error);
          if (document.fullscreenElement) {
            await document.exitFullscreen().catch(() => undefined);
          }
          setSubmissionError(translateError(error));
          setStage("resume");
        } else {
          console.error("[TKA] Sinkronisasi awal sesi gagal.", error);
          clockDeadlineRef.current =
            performance.now() + Math.max(0, session.batas - Date.now());
          setRemainingMs(Math.max(0, session.batas - Date.now()));
          setStage("exam");
        }
      }
    } catch (error) {
      setSubmissionError(translateError(error));
      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => undefined);
      }
    } finally {
      setStarting(false);
    }
  };

  const resumeExam = async () => {
    if (resumingRef.current) return;
    const session = sessionRef.current;
    if (!session) return;
    resumingRef.current = true;
    setResuming(true);
    setSubmissionError("");
    try {
      const fullscreenReady = await security.requestExamFullscreen();
      if (!fullscreenReady) {
        setSubmissionError(copy.fullscreenRequired);
        return;
      }
      const stillActive = await syncStatus(session);
      if (!stillActive) {
        if (document.fullscreenElement) {
          await document.exitFullscreen().catch(() => undefined);
        }
        return;
      }
      security.reportViolation("lanjut_sesi", serverViolationsRef.current);
      setStage("exam");
    } catch (error) {
      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => undefined);
      }
      if (error instanceof TkaExamApiError && error.status === 401) {
        clearInvalidStoredSession();
      } else {
        setSubmissionError(translateError(error));
      }
    } finally {
      resumingRef.current = false;
      setResuming(false);
    }
  };

  const queueAnswerSave = (questionNumber: number, answer: number) => {
    setSaveStates((previous) => ({ ...previous, [questionNumber]: "saving" }));
    failedAnswersRef.current.delete(questionNumber);
    answerQueueRef.current = answerQueueRef.current
      .catch(() => undefined)
      .then(async () => {
        const session = sessionRef.current;
        if (!session) throw new Error("Sesi ujian tidak tersedia.");
        for (let attempt = 0; attempt <= RETRY_DELAYS.length; attempt += 1) {
          try {
            await saveTkaExamAnswer(session, questionNumber, answer);
            failedAnswersRef.current.delete(questionNumber);
            setSaveStates((previous) => ({
              ...previous,
              [questionNumber]: "saved",
            }));
            return;
          } catch (error) {
            if (attempt === RETRY_DELAYS.length) {
              failedAnswersRef.current.add(questionNumber);
              setSaveStates((previous) => ({
                ...previous,
                [questionNumber]: "error",
              }));
              setSubmissionError(translateError(error));
              return;
            }
            await new Promise((resolve) =>
              window.setTimeout(resolve, RETRY_DELAYS[attempt]),
            );
          }
        }
      });
  };

  const retryFailedAnswers = async () => {
    const failed = Array.from(failedAnswersRef.current);
    for (const number of failed) {
      const selectedAnswer = answers[number];
      if (selectedAnswer !== undefined) queueAnswerSave(number, selectedAnswer);
    }
    await answerQueueRef.current;
  };

  const queueRecoveredAnswers = () => {
    for (const [number, answer] of Object.entries(recoveredAnswers)) {
      queueAnswerSave(Number(number), answer);
    }
    if (Object.keys(recoveredAnswers).length > 0) setRecoveredAnswers({});
  };

  const finishExam = async () => {
    if (finishingRef.current || stage !== "exam") return;
    finishingRef.current = true;
    setSubmissionError("");
    setShowSubmitDialog(false);
    try {
      setWaitingForViolations(security.hasPendingViolations());
      await security.waitForViolations();
      if (resultRef.current) return;
      await answerQueueRef.current;
      if (failedAnswersRef.current.size > 0) {
        await retryFailedAnswers();
      }
      if (failedAnswersRef.current.size > 0) {
        throw new Error(copy.saveFailed);
      }
      const session = sessionRef.current;
      if (!session) throw new Error("Sesi ujian tidak tersedia.");
      applyResult(await submitTkaExamSession(session));
    } catch (error) {
      finishingRef.current = false;
      setSubmissionError(translateError(error));
      setShowSubmitDialog(true);
    } finally {
      setWaitingForViolations(false);
    }
  };

  const finishExamRef = useRef(finishExam);
  finishExamRef.current = finishExam;

  useEffect(() => {
    if (stage !== "exam") return;
    const tick = () => {
      if (clockDeadlineRef.current === null) return;
      const milliseconds = Math.max(
        0,
        clockDeadlineRef.current - performance.now(),
      );
      setRemainingMs(milliseconds);
      if (milliseconds === 0 && !timeSubmitAttemptedRef.current) {
        timeSubmitAttemptedRef.current = true;
        void finishExamRef.current();
      }
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (stage !== "exam") return;
    const interval = window.setInterval(() => {
      const session = sessionRef.current;
      if (!session) return;
      void syncStatus(session).catch((error: unknown) => {
        console.error("[TKA] Sinkronisasi status ujian gagal.", error);
        setSubmissionError(translateError(error));
      });
    }, 15_000);
    return () => window.clearInterval(interval);
  }, [stage, language]);

  useEffect(() => {
    if (stage !== "exam") return;
    onlineHandlerRef.current = () => {
      timeSubmitAttemptedRef.current = false;
      void retryFailedAnswers();
      if (remainingMs <= 0) void finishExamRef.current();
    };
  }, [stage, remainingMs]);

  useEffect(() => {
    const handleOnline = () => onlineHandlerRef.current();
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, []);

  useEffect(() => {
    if (stage === "exam" && Object.keys(recoveredAnswers).length > 0) {
      queueRecoveredAnswers();
    }
  }, [recoveredAnswers, stage]);

  const selectAnswer = (answer: number) => {
    if (stage !== "exam") return;
    const nextAnswers = { ...answers, [question.number]: answer };
    setAnswers(nextAnswers);
    const session = sessionRef.current;
    if (session && isStoredSession(session)) {
      const updatedSession = {
        ...session,
        jawaban: Object.fromEntries(
          Object.entries(nextAnswers).map(([number, selected]) => [
            String(number),
            selected,
          ]),
        ),
      };
      try {
        sessionStorage.setItem(
          sessionStorageKey,
          JSON.stringify(updatedSession),
        );
        sessionRef.current = updatedSession;
      } catch (error) {
        console.error(
          "[TKA] Jawaban tidak dapat dicadangkan di browser.",
          error,
        );
      }
    }
    queueAnswerSave(question.number, answer);
  };

  const unansweredCount = questions.length - answeredCount;
  const goTo = (index: number) => {
    const nextIndex = Math.max(0, Math.min(questions.length - 1, index));
    setCurrent(nextIndex);
    const session = sessionRef.current;
    if (session && isStoredSession(session)) {
      const updatedSession = { ...session, questionIndex: nextIndex };
      sessionRef.current = updatedSession;
      try {
        sessionStorage.setItem(
          sessionStorageKey,
          JSON.stringify(updatedSession),
        );
      } catch (error) {
        console.error(
          "[TKA] Posisi soal tidak dapat disimpan di browser.",
          error,
        );
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const retryRestore = () => {
    restoreAttemptedRef.current = false;
    setRestoreError(false);
    setRestoring(true);
    void restoreSession();
  };

  if (restoring) {
    return (
      <main className="relative flex min-h-screen items-center justify-center gradient-space px-4">
        <Starfield />
        <p
          role="status"
          className="relative z-10 rounded-xl border border-border bg-card/90 px-5 py-4 text-sm text-foreground"
        >
          {copy.resume}
        </p>
      </main>
    );
  }

  if (restoreError) {
    return (
      <main className="relative flex min-h-screen items-center justify-center gradient-space px-4">
        <Starfield />
        <section className="relative z-10 max-w-md rounded-2xl border border-border bg-card/90 p-6 text-center text-foreground">
          <p role="alert" className="text-sm">
            {copy.resumeError}
          </p>
          <button
            onClick={retryRestore}
            className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
          >
            {copy.retry}
          </button>
        </section>
      </main>
    );
  }

  if (stage === "resume") {
    return (
      <div className="relative min-h-screen overflow-hidden gradient-space">
        <Starfield />
        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-xl items-center px-4 py-10">
          <section
            className={`w-full rounded-3xl border p-6 text-center shadow-2xl ${surfaceClass}`}
          >
            <h1 className="font-display text-2xl font-bold">
              {copy.resumeFound}
            </h1>
            <p className="mt-3 text-sm opacity-75">
              {fullName} · {school} · {className}
            </p>
            <p className="mt-2 text-sm opacity-75">
              {copy.remaining}: {formatTime(remainingMs)}
            </p>
            {submissionError && (
              <p role="alert" className="mt-4 text-sm text-destructive">
                {submissionError}
              </p>
            )}
            <button
              onClick={() => void resumeExam()}
              disabled={resuming}
              className="mt-6 w-full rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-50"
            >
              {resuming ? copy.starting : copy.continueSession}
            </button>
          </section>
        </main>
      </div>
    );
  }

  if (stage === "notice" || stage === "profile") {
    return (
      <div className="relative min-h-screen overflow-hidden gradient-space">
        <Starfield />
        <PageNavigation />
        <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-10 sm:px-6">
          <section
            className={`w-full rounded-3xl border p-5 shadow-2xl backdrop-blur sm:p-8 ${surfaceClass}`}
          >
            {stage === "notice" ? (
              <>
                <div className="mb-5 flex items-center gap-3">
                  <Clock3 className="h-8 w-8 text-cyan-400" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-cyan-500">
                      {copy.notice}
                    </p>
                    <h1 className="font-display text-2xl font-bold">
                      {copy.title}
                    </h1>
                    <p className="text-sm opacity-70">
                      {copy.package(packageNumber)} · 30
                    </p>
                  </div>
                </div>
                <p className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm leading-7">
                  {copy.instructions}
                </p>
                <button
                  onClick={() => setStage("profile")}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-primary-foreground"
                >
                  {copy.continue}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            ) : (
              <>
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-500">
                    {copy.participant}
                  </p>
                  <h1 className="mt-1 font-display text-2xl font-bold">
                    {copy.title}
                  </h1>
                </div>
                <GoogleSignInButton
                  language={language}
                  signedIn={Boolean(idToken)}
                  onCredential={(credential) => {
                    setIdToken(credential);
                    setEmail(decodeEmail(credential));
                    setSubmissionError("");
                  }}
                  onError={() => setSubmissionError(copy.genericError)}
                />
                {idToken && (
                  <p className="mt-3 text-xs font-semibold text-emerald-500">
                    {copy.googleSignedIn}: {email}
                  </p>
                )}
                <div className="mt-5 grid gap-4">
                  {(
                    [
                      [copy.name, fullName, setFullName, "name"],
                      [copy.school, school, setSchool, "organization"],
                      [copy.class, className, setClassName, "off"],
                    ] as const
                  ).map(([label, value, setter, autocomplete]) => (
                    <label key={label} className="block text-sm font-semibold">
                      <span className="mb-1.5 block">{label}</span>
                      <input
                        value={value}
                        onChange={(event) => setter(event.target.value)}
                        autoComplete={autocomplete}
                        maxLength={
                          label === copy.name
                            ? 120
                            : label === copy.school
                              ? 160
                              : 40
                        }
                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </label>
                  ))}
                </div>
                {submissionError && (
                  <p
                    role="alert"
                    className="mt-4 text-sm font-semibold text-destructive"
                  >
                    {submissionError}
                  </p>
                )}
                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <button
                    onClick={() => setStage("notice")}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    {copy.previous}
                  </button>
                  <button
                    onClick={() => void startExam()}
                    disabled={
                      starting ||
                      !idToken ||
                      !fullName.trim() ||
                      !school.trim() ||
                      !className.trim()
                    }
                    className="inline-flex flex-[2] items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {starting ? copy.starting : copy.start}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </section>
        </main>
      </div>
    );
  }

  const submitted = stage === "submitted";
  const selectedQuestion = question;

  return (
    <div className="tka-exam-page relative min-h-screen overflow-x-hidden gradient-space">
      <Starfield />
      <PageNavigation hidden={stage === "exam" || submitted} />
      {stage === "exam" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 grid select-none grid-cols-2 content-center justify-items-center gap-x-6 gap-y-20 overflow-hidden opacity-[0.12] sm:grid-cols-3"
        >
          {Array.from({ length: 18 }, (_, index) => (
            <span
              key={index}
              className="max-w-[45vw] -rotate-[18deg] text-center text-[10px] font-bold text-primary sm:text-xs"
            >
              {fullName} · {school} · {email}
            </span>
          ))}
        </div>
      )}

      <main className="relative z-10 mx-auto w-full max-w-7xl px-3 pb-10 pt-6 sm:px-5 lg:px-8">
        <header
          className={`mb-4 rounded-2xl border p-4 shadow-xl backdrop-blur sm:p-5 ${surfaceClass}`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src="/logo-numatik.png"
                alt="NUMATIK"
                className="h-12 w-12 shrink-0 rounded-xl object-contain"
              />
              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-500">
                  <Flag className="h-3.5 w-3.5" />
                  {copy.title}
                </div>
                <h1 className="font-display text-lg font-bold sm:text-2xl">
                  {copy.package(packageNumber)}
                </h1>
                <p className="mt-1 text-xs opacity-70">
                  {fullName} · {school} · {className}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-600">
                <ShieldCheck className="h-4 w-4" />
                {copy.secureMode} · {security.violations}/3
              </div>
              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 ${isUrgent ? "border-red-400/60 bg-red-500/15 text-red-600" : "border-amber-400/40 bg-amber-400/10"}`}
              >
                <Clock3 className="h-5 w-5" />
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-widest opacity-70">
                    {copy.remaining}
                  </p>
                  <p className="font-mono text-xl font-bold leading-none">
                    {formatTime(remainingMs)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {security.fullscreenWarning && stage === "exam" && (
          <div className="mb-4 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-medium">
            {security.fullscreenWarning}
          </div>
        )}

        {submissionError && stage === "exam" && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-rose-400/40 bg-rose-400/10 px-4 py-2.5 text-xs font-medium"
          >
            {submissionError}
          </div>
        )}

        {waitingForViolations && stage === "exam" && (
          <p
            role="status"
            className="mb-4 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-medium"
          >
            {copy.waitingViolations}
          </p>
        )}

        {submitted && result && (
          <section
            className={`mb-4 rounded-2xl border p-5 shadow-lg ${surfaceClass}`}
          >
            <div className="mb-4 flex items-center gap-3">
              <CheckCircle2 className="h-7 w-7 text-emerald-500" />
              <h2 className="font-display text-xl font-bold">
                {copy.resultTitle}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(
                [
                  [copy.score, result.skor],
                  [copy.correct, result.benar],
                  [copy.wrong, result.salah],
                  [copy.blank, result.kosong],
                ] as const
              ).map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-border bg-background/70 p-4 text-center"
                >
                  <p className="text-xs opacity-70">{label}</p>
                  <p className="mt-1 font-display text-2xl font-bold">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                try {
                  sessionStorage.removeItem(sessionStorageKey);
                } catch (error) {
                  console.error("[TKA] Sesi tidak dapat dihapus dari browser.", error);
                }
                security.clearPendingViolations();
                navigate("/tka");
              }}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              {copy.back}
            </button>
          </section>
        )}

        {stage === "exam" && (
          <div
            className={`grid gap-4 transition-[filter] ${security.hasFocus ? "" : "pointer-events-none blur-md select-none"}`}
          >
            <aside className={`rounded-2xl border p-4 ${surfaceClass}`}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold">{copy.questions}</h2>
                <span className="text-xs opacity-70">
                  {answeredCount} / {questions.length} {copy.answered}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2 sm:grid-cols-10 lg:grid-cols-[repeat(15,minmax(0,1fr))]">
                {questions.map((item, index) => (
                  <button
                    key={item.number}
                    onClick={() => goTo(index)}
                    aria-label={`${copy.question} ${item.number}`}
                    className={`relative flex h-9 items-center justify-center rounded-lg border text-xs font-bold ${
                      answers[item.number] !== undefined
                        ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-600"
                        : "border-border bg-background/60"
                    } ${index === current ? "ring-2 ring-primary" : ""}`}
                  >
                    {item.number}
                  </button>
                ))}
              </div>
            </aside>

            <section className="min-w-0">
              <div
                className={`mb-3 flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${surfaceClass}`}
              >
                <span className="font-bold">
                  {copy.question} {selectedQuestion.number}
                </span>
                <span className="opacity-70">
                  {selectedQuestion.topic ?? copy.package(packageNumber)}
                </span>
              </div>
              <article
                onContextMenu={security.blockQuestionInteraction}
                className={`min-h-[400px] select-none rounded-2xl border p-5 shadow-xl backdrop-blur sm:p-7 ${surfaceClass}`}
              >
                {context && (
                  <div className="mb-6 rounded-xl border border-blue-400/35 bg-blue-500/10 p-4">
                    <p className="mb-2 text-xs font-bold">{context.title}</p>
                    <p className="text-sm leading-relaxed">{context.body}</p>
                  </div>
                )}
                <div className="mb-6 flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary">
                    {selectedQuestion.number}
                  </span>
                  <div className="pt-1 text-sm leading-7 sm:text-base">
                    {selectedQuestion.prompt}
                  </div>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {selectedQuestion.options.map((option, index) => {
                    const selected = answers[selectedQuestion.number] === index;
                    return (
                      <button
                        key={option}
                        disabled={submitted}
                        onClick={() => selectAnswer(index)}
                        className={`flex min-h-14 items-center rounded-xl border px-4 py-3 text-left text-sm transition ${
                          selected
                            ? "border-primary/70 bg-primary/10"
                            : "border-border bg-background/50"
                        }`}
                      >
                        <span className="mr-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-[10px] font-bold">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span>{option.slice(3)}</span>
                        {selected && (
                          <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {saveStates[selectedQuestion.number] === "saving" && (
                  <p className="mt-4 text-xs opacity-70">{copy.savePending}</p>
                )}
                {saveStates[selectedQuestion.number] === "error" && (
                  <p role="alert" className="mt-4 text-xs text-destructive">
                    {copy.saveFailed}
                  </p>
                )}
              </article>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  disabled={current === 0}
                  onClick={() => goTo(current - 1)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/80 px-4 py-3 text-sm font-bold disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {copy.previous}
                </button>
                <span className="text-center text-xs opacity-70">
                  {current + 1} / {questions.length}
                </span>
                <button
                  disabled={current === questions.length - 1}
                  onClick={() => goTo(current + 1)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground disabled:opacity-40"
                >
                  {copy.next}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {failedSaveCount > 0 && (
                <button
                  onClick={() => void retryFailedAnswers()}
                  className="mt-3 w-full rounded-xl border border-rose-400/40 bg-rose-400/10 px-4 py-3 text-sm font-bold"
                >
                  <RotateCcw className="mr-2 inline h-4 w-4" />
                  {copy.retryAnswers} ({failedSaveCount})
                </button>
              )}
              {!submitted && (
                <button
                  onClick={() => setShowSubmitDialog(true)}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm font-bold"
                >
                  <Send className="h-4 w-4" />
                  {copy.finish}
                </button>
              )}
            </section>
          </div>
        )}
      </main>

      {stage === "exam" && !security.hasFocus && (
        <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-background/70 p-6 text-center backdrop-blur-sm">
          <p className="text-sm font-bold text-foreground">{copy.blurNotice}</p>
        </div>
      )}

      {showSubmitDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <section className="w-full max-w-md rounded-2xl border border-amber-400/40 bg-card p-5 text-foreground shadow-2xl">
            <div className="mb-4 flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-500" />
              <div>
                <h2 className="font-display text-lg font-bold">
                  {copy.confirmFinish}
                </h2>
                <p className="mt-1 text-sm opacity-70">
                  {unansweredCount > 0
                    ? copy.unanswered(unansweredCount)
                    : copy.allAnswered}{" "}
                  {copy.finishWarning}
                </p>
              </div>
            </div>
            {submissionError && (
              <p role="alert" className="mb-3 text-sm text-destructive">
                {submissionError}
              </p>
            )}
            <div className="flex gap-2">
              <button
                onClick={() => setShowSubmitDialog(false)}
                className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-bold"
              >
                {copy.cancel}
              </button>
              <button
                onClick={() => void finishExam()}
                className="flex-1 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
              >
                {copy.confirm}
              </button>
            </div>
          </section>
        </div>
      )}

      {security.dialogOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <section className="w-full max-w-sm rounded-2xl border border-amber-400/40 bg-card p-5 text-center text-foreground shadow-2xl">
            <h2 className="font-display text-lg font-bold">{copy.warning}</h2>
            <p className="mt-2 text-sm opacity-80">
              {copy.warningBody(security.violations)}
            </p>
            <button
              onClick={() => void security.returnToExam()}
              className="mt-5 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
            >
              {copy.returnToExam}
            </button>
          </section>
        </div>
      )}

      {stage === "exam" &&
        security.requiresFullscreen &&
        !security.isFullscreen && (
          <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-slate-950 p-6 text-center text-white">
            <ShieldCheck className="mb-4 h-12 w-12 text-amber-400" />
            <p className="max-w-md text-sm font-semibold">
              {security.fullscreenWarning || copy.fullscreenWarning}
            </p>
            <button
              onClick={() => void security.returnToExam()}
              className="mt-6 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              {copy.returnToFullscreen}
            </button>
          </div>
        )}
    </div>
  );
};

export default TkaTryOutPage;
