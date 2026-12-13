import { Capacitor } from "@capacitor/core";
import { useEffect } from "react";

const useNoIndex = (enabled = true) => {
  useEffect(() => {
    if (!enabled || Capacitor.isNativePlatform()) return;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = meta === null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "robots";
      document.head.append(meta);
    }

    const previousContent = meta.getAttribute("content");
    meta.setAttribute("content", "noindex");

    return () => {
      if (created) {
        meta.remove();
      } else if (previousContent === null) {
        meta.removeAttribute("content");
      } else {
        meta.setAttribute("content", previousContent);
      }
    };
  }, [enabled]);
};

export default useNoIndex;
