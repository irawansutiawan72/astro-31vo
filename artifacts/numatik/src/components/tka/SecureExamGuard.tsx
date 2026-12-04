import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import { Capacitor } from "@capacitor/core";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export type SecureExamLanguageCopy = {
  badge: string;
  nativeBadge: string;
  violationTitle: string;
  violationDescription: (count: number) => string;
  returnToExam: string;
  fullscreenUnavailable: string;
  autoSubmitNote: string;
};

const baseSecureExamCopy: Record<"id" | "en" | "ja", SecureExamLanguageCopy> = {
  id: {
    badge: "Mode Ujian Aman Aktif",
    nativeBadge: "Mode Ujian Aman Aktif (Aplikasi)",
    violationTitle: "Peringatan Mode Ujian Aman",
    violationDescription: (count) =>
      `Anda terdeteksi keluar dari layar ujian. Pelanggaran ke-${count} dari maksimal 3. Kuis akan otomatis dikumpulkan jika pelanggaran mencapai batas.`,
    returnToExam: "Kembali ke Mode Ujian",
    fullscreenUnavailable:
      "Fullscreen tidak tersedia atau ditolak browser. Mode aman tetap berjalan, tetapi pengawasan perangkat diperlukan.",
    autoSubmitNote:
      "Ujian telah dikumpulkan otomatis karena mendeteksi 3 kali keluar dari mode ujian aman.",
  },
  en: {
    badge: "Secure Exam Mode Active",
    nativeBadge: "Secure Exam Mode Active (App)",
    violationTitle: "Secure Exam Mode Warning",
    violationDescription: (count) =>
      `You were detected leaving the exam screen. Violation ${count} of a maximum of 3. The quiz will be submitted automatically when the limit is reached.`,
    returnToExam: "Return to Exam Mode",
    fullscreenUnavailable:
      "Fullscreen is unavailable or was denied by the browser. Secure mode is still running, but device supervision is required.",
    autoSubmitNote:
      "The exam was submitted automatically after detecting 3 exits from secure exam mode.",
  },
  ja: {
    badge: "安全な試験モード 有効",
    nativeBadge: "安全な試験モード 有効（アプリ）",
    violationTitle: "安全な試験モードの警告",
    violationDescription: (count) =>
      `試験画面から離れたことが検出されました。違反 ${count} 回目（最大 3 回）。上限に達すると解答が自動提出されます。`,
    returnToExam: "試験モードに戻る",
    fullscreenUnavailable:
      "フルスクリーンを利用できないか、ブラウザに拒否されました。安全モードは継続しますが、端末の監督が必要です。",
    autoSubmitNote:
      "安全な試験モードから3回退出したため、試験は自動的に提出されました。",
  },
};

const msMY: SecureExamLanguageCopy = {
  badge: "Mod Peperiksaan Selamat Aktif",
  nativeBadge: "Mod Peperiksaan Selamat Aktif (Aplikasi)",
  violationTitle: "Amaran Mod Peperiksaan Selamat",
  violationDescription: (count) =>
    `Anda meninggalkan skrin peperiksaan. Pelanggaran ke-${count} daripada 3. Peperiksaan dihantar secara automatik pada pelanggaran ketiga.`,
  returnToExam: "Kembali ke peperiksaan",
  fullscreenUnavailable:
    "Skrin penuh tidak tersedia. Pastikan halaman kekal terbuka; pertukaran aplikasi tetap direkodkan.",
  autoSubmitNote:
    "Peperiksaan dihantar secara automatik selepas 3 pelanggaran.",
};
const zhCN: SecureExamLanguageCopy = {
  badge: "安全考试模式已启用",
  nativeBadge: "安全考试模式已启用（应用）",
  violationTitle: "安全考试模式提醒",
  violationDescription: (count) =>
    `检测到您离开考试界面。这是第 ${count} 次违规，共 3 次；第 3 次将自动提交考试。`,
  returnToExam: "返回考试",
  fullscreenUnavailable:
    "当前设备不支持全屏。请保持页面打开；切换应用仍会被记录。",
  autoSubmitNote: "检测到 3 次违规，考试已自动提交。",
};
const ru: SecureExamLanguageCopy = {
  badge: "Безопасный режим включён",
  nativeBadge: "Безопасный режим включён (приложение)",
  violationTitle: "Предупреждение безопасного режима",
  violationDescription: (count) =>
    `Обнаружен выход с экрана экзамена. Нарушение ${count} из 3; третье нарушение автоматически отправит работу.`,
  returnToExam: "Вернуться к экзамену",
  fullscreenUnavailable:
    "Полноэкранный режим недоступен. Не закрывайте страницу; переключение приложений записывается.",
  autoSubmitNote: "Работа отправлена автоматически после 3 нарушений.",
};

export const SECURE_EXAM_COPY: Record<Language, SecureExamLanguageCopy> = {
  ...baseSecureExamCopy,
  "ms-MY": msMY,
  "zh-CN": zhCN,
  ru,
};

type UseSecureExamOptions = {
  active: boolean;
  submitted: boolean;
  initialViolations?: number;
  getSessionId: () => string | null;
  onViolation: (
    kind: string,
  ) => Promise<
    | {
        pelanggaran: number;
        tercatat: boolean;
        diabaikan?: boolean;
      }
    | { skor: number; benar: number; salah: number; kosong: number }
  >;
  onViolationError: (error: unknown) => void;
  onAutoSubmit: (result: {
    skor: number;
    benar: number;
    salah: number;
    kosong: number;
  }) => void;
};

type PendingViolation = {
  id: string;
  kind: string;
  baselineCount?: number;
};
const VIOLATION_QUEUE_PREFIX = "numatik_tka_violations_";
const VIOLATION_RETRY_INTERVAL = 3_500;
const optimisticViolationCount = (pending: PendingViolation[]) =>
  pending.filter(({ kind }) => kind !== "lanjut_sesi").length;

export const useSecureExam = ({
  active,
  submitted,
  initialViolations = 0,
  getSessionId,
  onViolation,
  onViolationError,
  onAutoSubmit,
}: UseSecureExamOptions) => {
  const { language } = useLanguage();
  const copy = SECURE_EXAM_COPY[language];
  const nativeMode = Capacitor.isNativePlatform();
  const [violations, setViolations] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [fullscreenWarning, setFullscreenWarning] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(
    () => nativeMode || Boolean(document.fullscreenElement),
  );
  const [hasFocus, setHasFocus] = useState(
    () => typeof document === "undefined" || document.hasFocus(),
  );
  const violationRef = useRef(0);
  const knownServerCountRef = useRef(initialViolations);
  const initialViolationsRef = useRef(initialViolations);
  const autoSubmittedRef = useRef(false);
  const lastViolationAtRef = useRef(0);
  const lastViolationRequestAtRef = useRef(0);
  const pendingViolationsRef = useRef<PendingViolation[]>([]);
  const queueSessionIdRef = useRef<string | null>(null);
  const processingViolationsRef = useRef(false);
  const processViolationsRef = useRef<() => Promise<void>>(async () => {});
  const blurTimerRef = useRef<number | null>(null);
  const pageUnloadingRef = useRef(false);
  const wasFullscreenRef = useRef(Boolean(document.fullscreenElement));
  const callbacksRef = useRef({
    active,
    submitted,
    getSessionId,
    onViolation,
    onViolationError,
    onAutoSubmit,
  });
  callbacksRef.current = {
    active,
    submitted,
    getSessionId,
    onViolation,
    onViolationError,
    onAutoSubmit,
  };
  knownServerCountRef.current = Math.max(
    knownServerCountRef.current,
    initialViolations,
  );
  initialViolationsRef.current = initialViolations;

  const isIPhone =
    typeof navigator !== "undefined" && /iPhone|iPod/.test(navigator.userAgent);
  const requiresFullscreen =
    !nativeMode &&
    !isIPhone &&
    document.fullscreenEnabled &&
    typeof document.documentElement.requestFullscreen === "function";

  const persistViolations = useCallback(() => {
    const sessionId = queueSessionIdRef.current;
    if (!sessionId) return;
    try {
      const key = `${VIOLATION_QUEUE_PREFIX}${sessionId}`;
      if (pendingViolationsRef.current.length === 0) {
        sessionStorage.removeItem(key);
      } else {
        sessionStorage.setItem(
          key,
          JSON.stringify(pendingViolationsRef.current),
        );
      }
    } catch (error) {
      callbacksRef.current.onViolationError(error);
    }
  }, []);

  const loadViolations = useCallback((sessionId: string) => {
    if (queueSessionIdRef.current === sessionId) return;
    queueSessionIdRef.current = sessionId;
    pendingViolationsRef.current = [];
    knownServerCountRef.current = initialViolationsRef.current;
    violationRef.current = initialViolationsRef.current;
    try {
      const stored = sessionStorage.getItem(
        `${VIOLATION_QUEUE_PREFIX}${sessionId}`,
      );
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (
          !Array.isArray(parsed) ||
          parsed.some(
            (item) =>
              !item ||
              typeof item !== "object" ||
              typeof item.id !== "string" ||
              typeof item.kind !== "string" ||
              (item.baselineCount !== undefined &&
                (!Number.isInteger(item.baselineCount) ||
                  item.baselineCount < 0)),
          )
        ) {
          throw new Error("Antrean pelanggaran tersimpan tidak valid.");
        }
        pendingViolationsRef.current = parsed as PendingViolation[];
      }
    } catch (error) {
      callbacksRef.current.onViolationError(error);
    }
    violationRef.current = Math.min(
      3,
      knownServerCountRef.current +
        optimisticViolationCount(pendingViolationsRef.current),
    );
    setViolations(violationRef.current);
  }, []);

  const processViolations = useCallback(async () => {
    if (processingViolationsRef.current) return;
    const sessionId = callbacksRef.current.getSessionId();
    if (!sessionId) return;
    loadViolations(sessionId);
    processingViolationsRef.current = true;
    try {
      while (
        pendingViolationsRef.current.length > 0 &&
        queueSessionIdRef.current === sessionId &&
        !callbacksRef.current.submitted &&
        !autoSubmittedRef.current
      ) {
        const delay = Math.max(
          0,
          VIOLATION_RETRY_INTERVAL -
            (Date.now() - lastViolationRequestAtRef.current),
        );
        if (delay > 0)
          await new Promise((resolve) => window.setTimeout(resolve, delay));
        if (
          queueSessionIdRef.current !== sessionId ||
          callbacksRef.current.getSessionId() !== sessionId
        ) {
          return;
        }

        const pending = pendingViolationsRef.current[0];
        if (pending.baselineCount === undefined) {
          pending.baselineCount = knownServerCountRef.current;
          persistViolations();
        }
        lastViolationRequestAtRef.current = Date.now();
        try {
          const response = await callbacksRef.current.onViolation(pending.kind);
          if (
            queueSessionIdRef.current !== sessionId ||
            callbacksRef.current.getSessionId() !== sessionId ||
            pendingViolationsRef.current[0]?.id !== pending.id
          ) {
            return;
          }
          if ("skor" in response) {
            pendingViolationsRef.current = [];
            persistViolations();
            knownServerCountRef.current = 3;
            violationRef.current = 3;
            setViolations(3);
            autoSubmittedRef.current = true;
            callbacksRef.current.onAutoSubmit(response);
            return;
          }
          if (response.diabaikan) {
            pendingViolationsRef.current.shift();
            persistViolations();
            continue;
          }
          knownServerCountRef.current = Math.max(
            knownServerCountRef.current,
            response.pelanggaran,
          );
          if (!response.tercatat) {
            const serverCountAdvanced =
              response.pelanggaran > (pending.baselineCount ?? 0);
            if (serverCountAdvanced) {
              pendingViolationsRef.current.shift();
              persistViolations();
            }
            if (pending.kind === "lanjut_sesi" && !serverCountAdvanced) {
              continue;
            }
            violationRef.current = Math.max(
              violationRef.current,
              knownServerCountRef.current +
                optimisticViolationCount(pendingViolationsRef.current),
            );
            setViolations(violationRef.current);
            if (pending.kind === "lanjut_sesi") setDialogOpen(true);
            continue;
          }
          pendingViolationsRef.current.shift();
          persistViolations();
          violationRef.current = Math.max(
            violationRef.current,
            knownServerCountRef.current +
              optimisticViolationCount(pendingViolationsRef.current),
          );
          setViolations(violationRef.current);
          if (pending.kind === "lanjut_sesi") setDialogOpen(true);
        } catch (error) {
          if (
            queueSessionIdRef.current !== sessionId ||
            callbacksRef.current.getSessionId() !== sessionId
          ) {
            return;
          }
          callbacksRef.current.onViolationError(error);
        }
      }
    } finally {
      processingViolationsRef.current = false;
    }
  }, [loadViolations, persistViolations]);
  processViolationsRef.current = processViolations;

  const reportViolation = useCallback(
    (kind: string, knownServerCount = knownServerCountRef.current) => {
      const sessionId = callbacksRef.current.getSessionId();
      if (callbacksRef.current.submitted) return;
      if (!sessionId) {
        callbacksRef.current.onViolationError(
          new Error("Sesi ujian tidak tersedia untuk mencatat pelanggaran."),
        );
        return;
      }
      loadViolations(sessionId);
      pendingViolationsRef.current.push({
        id: crypto.randomUUID(),
        kind,
      });
      persistViolations();
      knownServerCountRef.current = Math.max(
        knownServerCountRef.current,
        knownServerCount,
      );
      violationRef.current = Math.min(
        3,
        Math.max(
          violationRef.current,
          knownServerCountRef.current +
            (kind === "lanjut_sesi"
              ? 0
              : optimisticViolationCount(pendingViolationsRef.current)),
        ),
      );
      setViolations(violationRef.current);
      if (kind !== "lanjut_sesi") setDialogOpen(true);
      void processViolationsRef.current();
    },
    [loadViolations, persistViolations],
  );

  const requestExamFullscreen = useCallback(async () => {
    if (nativeMode) {
      setIsFullscreen(true);
      setFullscreenWarning("");
      return true;
    }

    if (!requiresFullscreen) {
      setIsFullscreen(false);
      setFullscreenWarning(copy.fullscreenUnavailable);
      return true;
    }

    try {
      await document.documentElement.requestFullscreen();
      const fullscreen = Boolean(document.fullscreenElement);
      setIsFullscreen(fullscreen);
      if (fullscreen) {
        wasFullscreenRef.current = true;
        setFullscreenWarning("");
      }
      return fullscreen;
    } catch {
      setIsFullscreen(false);
      setFullscreenWarning(copy.fullscreenUnavailable);
      return false;
    }
  }, [copy.fullscreenUnavailable, nativeMode, requiresFullscreen]);

  const recordViolation = useCallback((kind: string) => {
    const callbacks = callbacksRef.current;
    if (
      pageUnloadingRef.current ||
      !callbacks.active ||
      callbacks.submitted ||
      autoSubmittedRef.current
    )
      return;
    const now = Date.now();
    if (now - lastViolationAtRef.current < 3_000) return;
    lastViolationAtRef.current = now;

    reportViolation(kind);
  }, [reportViolation]);

  useEffect(() => {
    if (!active || submitted) return;

    setHasFocus(!document.hidden && document.hasFocus());

    const examUrl = window.location.href;
    const examHistoryState = window.history.state;
    window.history.pushState(examHistoryState, "", examUrl);
    if (
      requiresFullscreen &&
      wasFullscreenRef.current &&
      !document.fullscreenElement
    ) {
      wasFullscreenRef.current = false;
      recordViolation("fullscreen_exit");
    }

    const handlePopState = (event: PopStateEvent) => {
      event.stopImmediatePropagation();
      window.history.pushState(examHistoryState, "", examUrl);
      recordViolation("navigation");
    };

    const handleFullscreenChange = () => {
      if (pageUnloadingRef.current) return;
      const fullscreen = Boolean(document.fullscreenElement);
      setIsFullscreen(fullscreen);
      if (fullscreen) {
        wasFullscreenRef.current = true;
        setDialogOpen(false);
      } else if (wasFullscreenRef.current && requiresFullscreen) {
        wasFullscreenRef.current = false;
        recordViolation("fullscreen_exit");
      }
    };

    const handleVisibilityChange = () => {
      if (pageUnloadingRef.current) return;
      if (document.hidden) {
        setHasFocus(false);
        recordViolation("app_switch");
      } else if (document.hasFocus()) {
        setHasFocus(true);
        if (blurTimerRef.current !== null)
          window.clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
    };

    const handleBlur = () => {
      if (pageUnloadingRef.current) return;
      setHasFocus(false);
      if (document.hidden || blurTimerRef.current !== null) return;
      blurTimerRef.current = window.setTimeout(() => {
        blurTimerRef.current = null;
        if (
          !pageUnloadingRef.current &&
          !document.hasFocus() &&
          !document.hidden
        )
          recordViolation("focus_lost");
      }, 1_500);
    };

    const handleFocus = () => {
      if (pageUnloadingRef.current) return;
      syncPageFocus();
    };

    const syncPageFocus = () => {
      if (pageUnloadingRef.current) return;
      const focused = !document.hidden && document.hasFocus();
      setHasFocus(focused);
      if (focused && blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
        blurTimerRef.current = null;
      }
    };

    const handleInteractionWhileBlurred = () => {
      if (!document.hidden && document.hasFocus()) syncPageFocus();
    };

    const handlePageHide = () => {
      pageUnloadingRef.current = true;
      if (blurTimerRef.current !== null)
        window.clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    };

    const handlePageShow = () => {
      pageUnloadingRef.current = false;
      syncPageFocus();
    };

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    const blockContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    const blockSelection = (event: Event) => {
      event.preventDefault();
    };

    const blockKeyboardShortcuts = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const modifier = event.ctrlKey || event.metaKey;
      const blocked =
        (modifier && ["c", "v", "x", "u", "p", "s"].includes(key)) ||
        (modifier && event.shiftKey && ["i", "j"].includes(key)) ||
        (event.altKey && key === "tab") ||
        key === "f12" ||
        key === "printscreen";

      if (blocked) event.preventDefault();
    };

    const blockClipboard = (event: ClipboardEvent) => {
      event.preventDefault();
    };

    const blockPrint = (event: Event) => event.preventDefault();

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    window.addEventListener("popstate", handlePopState, true);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("pointerdown", handleInteractionWhileBlurred, true);
    document.addEventListener("touchstart", handleInteractionWhileBlurred, true);
    document.addEventListener("keydown", handleInteractionWhileBlurred, true);
    document.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("dragstart", blockSelection);
    document.addEventListener("selectstart", blockSelection);
    document.addEventListener("copy", blockClipboard);
    document.addEventListener("cut", blockClipboard);
    document.addEventListener("paste", blockClipboard);
    document.addEventListener("keydown", blockKeyboardShortcuts);
    window.addEventListener("beforeprint", blockPrint);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      window.removeEventListener("popstate", handlePopState, true);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("pointerdown", handleInteractionWhileBlurred, true);
      document.removeEventListener("touchstart", handleInteractionWhileBlurred, true);
      document.removeEventListener("keydown", handleInteractionWhileBlurred, true);
      document.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("dragstart", blockSelection);
      document.removeEventListener("selectstart", blockSelection);
      document.removeEventListener("copy", blockClipboard);
      document.removeEventListener("cut", blockClipboard);
      document.removeEventListener("paste", blockClipboard);
      document.removeEventListener("keydown", blockKeyboardShortcuts);
      window.removeEventListener("beforeprint", blockPrint);
      if (blurTimerRef.current !== null)
        window.clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    };
  }, [active, nativeMode, recordViolation, requiresFullscreen, submitted]);

  useEffect(() => {
    if (!active) return;
    const sessionId = callbacksRef.current.getSessionId();
    if (sessionId) {
      loadViolations(sessionId);
      void processViolationsRef.current();
    }
    const count = Math.min(3, Math.max(0, initialViolations));
    knownServerCountRef.current = Math.max(
      knownServerCountRef.current,
      count,
    );
    const reconciledCount =
      pendingViolationsRef.current.length > 0
        ? Math.max(
            count,
            violationRef.current,
            knownServerCountRef.current +
             optimisticViolationCount(pendingViolationsRef.current),
          )
        : count;
    violationRef.current = reconciledCount;
    setViolations(reconciledCount);
  }, [active, initialViolations, loadViolations]);

  useEffect(() => {
    if (!active) setDialogOpen(false);
  }, [active]);

  useEffect(() => {
    if (!active && submitted && !nativeMode && document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    }
  }, [active, nativeMode, submitted]);

  const resetSecurity = useCallback(() => {
    violationRef.current = 0;
    autoSubmittedRef.current = false;
    lastViolationAtRef.current = 0;
    setViolations(0);
    setDialogOpen(false);
    setFullscreenWarning("");
    setIsFullscreen(nativeMode || Boolean(document.fullscreenElement));
    setHasFocus(document.hasFocus());
    wasFullscreenRef.current = Boolean(document.fullscreenElement);
  }, [nativeMode]);

  const returnToExam = useCallback(async () => {
    await requestExamFullscreen();
    if (!requiresFullscreen || document.fullscreenElement) {
      setDialogOpen(false);
    }
  }, [requestExamFullscreen, requiresFullscreen]);

  const waitForViolations = useCallback(async () => {
    while (
      pendingViolationsRef.current.length > 0 &&
      !callbacksRef.current.submitted &&
      !autoSubmittedRef.current
    ) {
      await processViolationsRef.current();
      if (pendingViolationsRef.current.length > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, 100));
      }
    }
  }, []);

  const retryPendingViolations = useCallback(() => {
    const sessionId = callbacksRef.current.getSessionId();
    if (!sessionId) return;
    loadViolations(sessionId);
    void processViolationsRef.current();
  }, [loadViolations]);

  const hasPendingViolations = useCallback(
    () => pendingViolationsRef.current.length > 0,
    [],
  );

  const clearPendingViolations = useCallback(() => {
    const sessionId = callbacksRef.current.getSessionId();
    if (sessionId) {
      try {
        sessionStorage.removeItem(`${VIOLATION_QUEUE_PREFIX}${sessionId}`);
      } catch (error) {
        callbacksRef.current.onViolationError(error);
      }
    }
    pendingViolationsRef.current = [];
  }, []);

  const blockQuestionInteraction = useCallback((event: SyntheticEvent) => {
    event.preventDefault();
  }, []);

  return {
    copy,
    dialogOpen,
    fullscreenWarning,
    isFullscreen,
    nativeMode,
    violations,
    requiresFullscreen,
    blockQuestionInteraction,
    hasFocus,
    requestExamFullscreen,
    resetSecurity,
    returnToExam,
    reportViolation,
    waitForViolations,
    retryPendingViolations,
    hasPendingViolations,
    clearPendingViolations,
  };
};

type SecureExamBadgeProps = {
  active: boolean;
  isFullscreen: boolean;
  nativeMode: boolean;
  violations: number;
};

export const SecureExamBadge = ({
  active,
  isFullscreen,
  nativeMode,
  violations,
}: SecureExamBadgeProps) => {
  const { language } = useLanguage();
  const copy = SECURE_EXAM_COPY[language];
  if (!active) return null;

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold ${
        isFullscreen || nativeMode
          ? "border-emerald-300/40 bg-emerald-500/15 text-emerald-200"
          : "border-amber-300/40 bg-amber-500/15 text-amber-200"
      }`}
      title={nativeMode ? copy.nativeBadge : copy.badge}
    >
      {isFullscreen || nativeMode ? (
        <ShieldCheck className="h-3.5 w-3.5" />
      ) : (
        <ShieldAlert className="h-3.5 w-3.5" />
      )}
      <span>{nativeMode ? copy.nativeBadge : copy.badge}</span>
      {violations > 0 && <span className="opacity-80">· {violations}/3</span>}
    </div>
  );
};

type SecureExamDialogProps = {
  open: boolean;
  violations: number;
  copy: SecureExamLanguageCopy;
  onReturn: () => void;
  onOpenChange: (open: boolean) => void;
};

export const SecureExamDialog = ({
  open,
  violations,
  copy,
  onReturn,
  onOpenChange,
}: SecureExamDialogProps) => (
  <AlertDialog open={open} onOpenChange={onOpenChange}>
    <AlertDialogContent className="border-amber-300/35 bg-background text-foreground">
      <AlertDialogHeader>
        <AlertDialogTitle className="flex items-center gap-2 text-amber-500">
          <ShieldAlert className="h-5 w-5" />
          {copy.violationTitle}
        </AlertDialogTitle>
        <AlertDialogDescription className="leading-6 text-muted-foreground">
          {copy.violationDescription(violations)}
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogAction onClick={onReturn}>
          {copy.returnToExam}
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
