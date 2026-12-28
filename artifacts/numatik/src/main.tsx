import { Capacitor } from "@capacitor/core";
import { createRoot } from "react-dom/client";
import { lazy, Suspense } from "react";
import "./index.css";
import "./i18n";
import PageLoader from "./components/PageLoader";
import { initializeTheme } from "./contexts/ThemeContext";

const App = lazy(() => import("./App.tsx"));

initializeTheme();

if (Capacitor.isNativePlatform()) {
  document.documentElement.lang = "en";
  document.title = "NUMATIK";
  document.querySelector('meta[name="description"]')?.setAttribute(
    "content",
    "Platform Belajar Matematika — NUMATIK",
  );
}

createRoot(document.getElementById("root")!).render(
  <Suspense fallback={<PageLoader />}>
    <App />
  </Suspense>,
);
