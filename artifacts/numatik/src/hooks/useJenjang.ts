import { useCallback, useEffect, useState } from "react";

export type Jenjang = "sd" | "smp" | "sma";
export type JenjangAktif = Jenjang;

export const JENJANG_STORAGE_KEY = "numatik_jenjang";
export const JENJANG_CHANGE_EVENT = "numatik:jenjang-change";

const normalizeJenjang = (value: unknown): JenjangAktif =>
  value === "sd" || value === "sma" ? value : "smp";

const readJenjang = (): JenjangAktif => {
  try {
    return normalizeJenjang(window.localStorage.getItem(JENJANG_STORAGE_KEY));
  } catch {
    return "smp";
  }
};

export const useJenjang = () => {
  const [jenjang, setJenjangState] = useState<JenjangAktif>(readJenjang);

  useEffect(() => {
    document.documentElement.dataset.jenjang = jenjang;

    const handleChange = (event: Event) => {
      const detail = (event as CustomEvent<{ jenjang?: unknown }>).detail;
      setJenjangState(normalizeJenjang(detail?.jenjang));
    };
    window.addEventListener(JENJANG_CHANGE_EVENT, handleChange);
    return () => window.removeEventListener(JENJANG_CHANGE_EVENT, handleChange);
  }, [jenjang]);

  const setJenjang = useCallback((value: JenjangAktif) => {
    const next = normalizeJenjang(value);
    setJenjangState(next);
    try {
      window.localStorage.setItem(JENJANG_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private or restricted modes.
    }
    document.documentElement.dataset.jenjang = next;
    window.dispatchEvent(new CustomEvent(JENJANG_CHANGE_EVENT, {
      detail: { jenjang: next },
    }));
  }, []);

  return [jenjang, setJenjang] as const;
};
