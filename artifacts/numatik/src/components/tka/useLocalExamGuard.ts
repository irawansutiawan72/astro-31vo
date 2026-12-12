import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from "react";
import { Capacitor } from "@capacitor/core";

type LocalExamGuardOptions = {
  active: boolean;
  onWarning: (violations: number) => void;
  onAutoSubmit: () => void;
};

const VIOLATION_LIMIT = 3;
const VIOLATION_COOLDOWN_MS = 3_000;
const HISTORY_MARKER = "__numatikLocalExamGuard";

export const useLocalExamGuard = ({
  active,
  onWarning,
  onAutoSubmit,
}: LocalExamGuardOptions) => {
  const nativeMode = Capacitor.isNativePlatform();
  const isIPhone =
    typeof navigator !== "undefined" && /iPhone|iPod/.test(navigator.userAgent);
  const requiresFullscreen =
    !nativeMode &&
    !isIPhone &&
    typeof document !== "undefined" &&
    document.fullscreenEnabled &&
    typeof document.documentElement.requestFullscreen === "function";
  const [violations, setViolations] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(
    () => !requiresFullscreen || Boolean(document.fullscreenElement),
  );
  const [fullscreenWarning, setFullscreenWarning] = useState("");
  const violationsRef = useRef(0);
  const lastViolationAtRef = useRef(0);
  const historyCleanupTimerRef = useRef<number | null>(null);
  const callbacksRef = useRef({ onWarning, onAutoSubmit });
  callbacksRef.current = { onWarning, onAutoSubmit };

  const reportViolation = useCallback(() => {
    const now = Date.now();
    if (now - lastViolationAtRef.current < VIOLATION_COOLDOWN_MS) return;
    lastViolationAtRef.current = now;
    violationsRef.current = Math.min(violationsRef.current + 1, VIOLATION_LIMIT);
    setViolations(violationsRef.current);
    if (violationsRef.current === VIOLATION_LIMIT) {
      callbacksRef.current.onAutoSubmit();
      return;
    }
    callbacksRef.current.onWarning(violationsRef.current);
  }, []);

  const requestExamFullscreen = useCallback(async () => {
    setFullscreenWarning("");
    if (!requiresFullscreen || document.fullscreenElement) return;
    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      console.error("Could not enter fullscreen for the local TKA exam.", error);
      setFullscreenWarning("Layar penuh tidak dapat diaktifkan. Ujian tetap dapat dilanjutkan.");
    }
  }, [requiresFullscreen]);

  const returnToExam = useCallback(
    () => requestExamFullscreen(),
    [requestExamFullscreen],
  );

  const resetSecurity = useCallback(() => {
    violationsRef.current = 0;
    lastViolationAtRef.current = 0;
    setViolations(0);
    setFullscreenWarning("");
  }, []);

  const blockQuestionInteraction = useCallback((event: SyntheticEvent) => {
    event.preventDefault();
  }, []);

  useEffect(() => {
    if (!active) {
      setIsFullscreen(!requiresFullscreen || Boolean(document.fullscreenElement));
      return;
    }

    if (historyCleanupTimerRef.current !== null) {
      window.clearTimeout(historyCleanupTimerRef.current);
      historyCleanupTimerRef.current = null;
    }
    let wasFullscreen = Boolean(document.fullscreenElement);
    setIsFullscreen(!requiresFullscreen || wasFullscreen);
    let blurTimer: number | undefined;
    const pushGuardHistoryState = () => {
      const state = window.history.state;
      window.history.pushState(
        { ...(state && typeof state === "object" ? state : {}), [HISTORY_MARKER]: true },
        "",
        window.location.href,
      );
    };
    if (!window.history.state?.[HISTORY_MARKER]) pushGuardHistoryState();

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") reportViolation();
    };
    const handleBlur = () => {
      blurTimer = window.setTimeout(() => {
        if (!document.hasFocus()) reportViolation();
      }, 500);
    };
    const handleFocus = () => {
      if (blurTimer !== undefined) window.clearTimeout(blurTimer);
    };
    const handleFullscreenChange = () => {
      const currentFullscreen = Boolean(document.fullscreenElement);
      setIsFullscreen(!requiresFullscreen || currentFullscreen);
      if (requiresFullscreen && wasFullscreen && !currentFullscreen) reportViolation();
      wasFullscreen = currentFullscreen;
    };
    const handlePopState = () => {
      reportViolation();
      pushGuardHistoryState();
    };
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    const handleBlockedInteraction = (event: Event) => event.preventDefault();
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && ["c", "x", "p", "s", "u"].includes(event.key.toLowerCase())) {
        event.preventDefault();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("contextmenu", handleBlockedInteraction);
    document.addEventListener("copy", handleBlockedInteraction);
    document.addEventListener("cut", handleBlockedInteraction);
    document.addEventListener("paste", handleBlockedInteraction);
    document.addEventListener("selectstart", handleBlockedInteraction);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("contextmenu", handleBlockedInteraction);
      document.removeEventListener("copy", handleBlockedInteraction);
      document.removeEventListener("cut", handleBlockedInteraction);
      document.removeEventListener("paste", handleBlockedInteraction);
      document.removeEventListener("selectstart", handleBlockedInteraction);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("keydown", handleKeyDown, true);
      if (blurTimer !== undefined) window.clearTimeout(blurTimer);
      if (window.history.state?.[HISTORY_MARKER]) {
        historyCleanupTimerRef.current = window.setTimeout(() => {
          window.history.back();
          historyCleanupTimerRef.current = null;
        }, 0);
      }
      if (document.fullscreenElement && typeof document.exitFullscreen === "function") {
        void document.exitFullscreen().catch((error: unknown) => {
          console.error("Could not exit fullscreen after the local TKA exam.", error);
        });
      }
    };
  }, [active, reportViolation, requiresFullscreen]);

  return {
    violations,
    isFullscreen,
    nativeMode,
    fullscreenWarning,
    requestExamFullscreen,
    returnToExam,
    resetSecurity,
    blockQuestionInteraction,
  };
};
