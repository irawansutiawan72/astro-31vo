import { Capacitor } from "@capacitor/core";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ExitDialog from "@/components/ExitDialog";
import ThemePickerModal from "@/components/ThemePickerModal";
import LanguagePickerModal from "@/components/LanguagePickerModal";
import WebHomeContent from "@/components/home/WebHomeContent";
import { playPopSound } from "@/hooks/useAudio";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { privacyPolicyTranslations } from "@/data/privacyPolicy";
import NumatikWelcome from "./NumatikWelcome";
import "@/components/home/web-home.css";

const WelcomePage = () => {
  const isNativeApp = Capacitor.isNativePlatform();
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const [showWelcome, setShowWelcome] = useState(true);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [instantLanguageTransition, setInstantLanguageTransition] = useState(false);

  const handleThemeContinue = useCallback(() => {
    setInstantLanguageTransition(true);
    setShowThemePicker(false);
    setShowLangPicker(true);
  }, []);

  const handleStart = useCallback(() => {
    playPopSound();
    setInstantLanguageTransition(false);
    setShowWelcome(false);
    setShowThemePicker(true);
  }, []);

  const handleThemeClose = useCallback(() => {
    setShowThemePicker(false);
    setShowWelcome(true);
  }, []);

  const handleLanguageClose = useCallback(() => {
    setShowLangPicker(false);
    setShowWelcome(true);
  }, []);

  const handleClose = useCallback(() => {
    document.querySelector<HTMLButtonElement>("#btn-exit")?.click();
  }, []);

  const handleLangChange = useCallback((nextLanguage: Language) => {
    setLanguage(nextLanguage);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }, [setLanguage]);

  useEffect(() => {
    if (!isNativeApp && !showWelcome) window.scrollTo(0, 0);
  }, [isNativeApp, showWelcome]);

  const academicYear = t("schoolYear").match(/\d{4}\s*[–-]\s*\d{4}/)?.[0] ?? "";

  return (
    <>
      {showWelcome && (
        isNativeApp ? (
          <>
            <NumatikWelcome
              onStart={handleStart}
              onClose={handleClose}
              lang={language}
              onLangChange={handleLangChange}
              academicYear={academicYear}
              langStorageKey="numatik_language"
            />
            <Link
              to="/kebijakan-privasi"
              className="fixed z-[10000] rounded-full border border-cyan-300/30 bg-slate-950/85 px-3 py-2 text-xs font-semibold text-cyan-100 shadow-lg backdrop-blur transition hover:border-cyan-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              style={{
                bottom: "calc(3.25rem + env(safe-area-inset-bottom, 0px))",
                right: "max(0.75rem, env(safe-area-inset-right, 0px))",
              }}
            >
              {pickLang(privacyPolicyTranslations, language).linkLabel}
            </Link>
          </>
        ) : (
          <div className="web-home">
            <NumatikWelcome
              onStart={handleStart}
              onClose={handleClose}
              lang={language}
              onLangChange={handleLangChange}
              academicYear={academicYear}
              langStorageKey="numatik_language"
            />
            <WebHomeContent />
          </div>
        )
      )}
      <div className="hidden">
        <ExitDialog />
      </div>
      <ThemePickerModal
        open={showThemePicker}
        onClose={handleThemeClose}
        onContinue={handleThemeContinue}
      />
      <LanguagePickerModal
        open={showLangPicker}
        onClose={handleLanguageClose}
        instantEntrance={instantLanguageTransition}
      />
    </>
  );
};

export default WelcomePage;
