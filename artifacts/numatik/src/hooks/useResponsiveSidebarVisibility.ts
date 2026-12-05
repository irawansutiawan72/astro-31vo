import { useEffect, useState } from "react";

export const DESKTOP_SIDEBAR_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px)";
export const LANDSCAPE_MOBILE_SIDEBAR_QUERY =
  "(orientation: landscape) and (max-height: 800px) and (hover: none) and (pointer: coarse)";

export function useResponsiveSidebarVisibility() {
  const [isVisible, setIsVisible] = useState(() =>
    window.matchMedia(DESKTOP_SIDEBAR_QUERY).matches ||
    window.matchMedia(LANDSCAPE_MOBILE_SIDEBAR_QUERY).matches
  );

  useEffect(() => {
    const desktopQuery = window.matchMedia(DESKTOP_SIDEBAR_QUERY);
    const landscapeMobileQuery = window.matchMedia(LANDSCAPE_MOBILE_SIDEBAR_QUERY);
    const updateVisibility = () => setIsVisible(desktopQuery.matches || landscapeMobileQuery.matches);
    desktopQuery.addEventListener("change", updateVisibility);
    landscapeMobileQuery.addEventListener("change", updateVisibility);
    return () => {
      desktopQuery.removeEventListener("change", updateVisibility);
      landscapeMobileQuery.removeEventListener("change", updateVisibility);
    };
  }, []);

  return [isVisible, setIsVisible] as const;
}
