import { useEffect, useRef, useState } from "react";
import { readLocalStorage, writeLocalStorage } from "@/lib/localStorage";

type StoredProgress = {
  activeTab: string;
  scrollY: number;
};

const getStorageKey = (route: string) => `numatik-tka-module-progress:${route}`;

const readProgress = (route: string): StoredProgress | null => {
  const stored = readLocalStorage(getStorageKey(route));
  if (!stored) return null;

  try {
    const progress: unknown = JSON.parse(stored);
    if (
      typeof progress !== "object"
      || progress === null
      || !("activeTab" in progress)
      || typeof progress.activeTab !== "string"
      || !("scrollY" in progress)
      || typeof progress.scrollY !== "number"
      || !Number.isFinite(progress.scrollY)
      || progress.scrollY < 0
    ) {
      return null;
    }

    return { activeTab: progress.activeTab, scrollY: progress.scrollY };
  } catch (error) {
    console.warn("Unable to read TKA module progress.", error);
    return null;
  }
};

const writeProgress = (route: string, activeTab: string, scrollY: number) => {
  writeLocalStorage(
    getStorageKey(route),
    JSON.stringify({ activeTab, scrollY }),
  );
};

export const useTkaModuleProgress = <Tab extends string>(
  route: string,
  initialTab: Tab,
  validTabs: readonly Tab[],
): [Tab, (tab: Tab) => void] => {
  const [savedProgress] = useState(() => readProgress(route));
  const savedTab = validTabs.find((tab) => tab === savedProgress?.activeTab);
  const [activeTab, setActiveTabState] = useState<Tab>(savedTab ?? initialTab);
  const activeTabRef = useRef(activeTab);
  activeTabRef.current = activeTab;

  useEffect(() => {
    let firstRestoreFrame: number | undefined;
    let secondRestoreFrame: number | undefined;

    if (savedProgress) {
      firstRestoreFrame = window.requestAnimationFrame(() => {
        secondRestoreFrame = window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedProgress.scrollY, left: 0, behavior: "auto" });
        });
      });
    }

    let saveTimer: number | undefined;
    const saveCurrentProgress = () => {
      if (saveTimer !== undefined) window.clearTimeout(saveTimer);
      writeProgress(route, activeTabRef.current, window.scrollY);
    };
    const scheduleProgressSave = () => {
      if (saveTimer !== undefined) window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(saveCurrentProgress, 150);
    };

    window.addEventListener("scroll", scheduleProgressSave, { passive: true });
    window.addEventListener("pagehide", saveCurrentProgress);

    return () => {
      window.removeEventListener("scroll", scheduleProgressSave);
      window.removeEventListener("pagehide", saveCurrentProgress);
      if (saveTimer !== undefined) window.clearTimeout(saveTimer);
      if (firstRestoreFrame !== undefined) window.cancelAnimationFrame(firstRestoreFrame);
      if (secondRestoreFrame !== undefined) window.cancelAnimationFrame(secondRestoreFrame);
      saveCurrentProgress();
    };
  }, [route, savedProgress]);

  const setActiveTab = (tab: Tab) => {
    activeTabRef.current = tab;
    setActiveTabState(tab);
    writeProgress(route, tab, window.scrollY);
  };

  return [activeTab, setActiveTab];
};
