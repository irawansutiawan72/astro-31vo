import { Capacitor } from "@capacitor/core";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./i18n";

if (Capacitor.isNativePlatform()) {
  document.documentElement.lang = "en";
  document.title = "NUMATIK";
  document.querySelector('meta[name="description"]')?.setAttribute(
    "content",
    "Platform Belajar Matematika — NUMATIK",
  );
}

createRoot(document.getElementById("root")!).render(<App />);
