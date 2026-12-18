import {
  ArrowLeft,
  ChevronRight,
  GraduationCap,
  Landmark,
  Target,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";

const SmaPersiapanUjianMandiriPtnPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleClick = (path: string) => {
    playPopSound();
    navigate(path);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <main className="relative z-10 mx-auto w-full max-w-5xl px-4 pb-14 pt-20">
        <header className="mb-10 text-center animate-slide-up">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_32px_rgba(34,211,238,0.12)]">
            <GraduationCap
              className="h-8 w-8 text-cyan-200"
              aria-hidden="true"
            />
          </div>
          <h1 className="font-display text-2xl font-bold leading-tight text-primary text-glow-cyan md:text-3xl">
            {t("menu.questionBankSma")}
          </h1>
        </header>

        <section
          className="mx-auto max-w-3xl space-y-4 animate-slide-up"
          aria-label={t("menu.questionBankSma")}
        >
          <button
            type="button"
            onClick={() =>
              handleClick("/sma/persiapan-ujian-mandiri-ptn/utul-ugm")
            }
            className="group relative flex min-h-36 w-full items-center gap-5 overflow-hidden rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-950/70 via-card/90 to-indigo-950/60 p-6 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/70 hover:shadow-[0_16px_40px_rgba(34,211,238,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-400/10 transition-transform duration-300 group-hover:scale-105">
              <Target className="h-8 w-8 text-cyan-200" aria-hidden="true" />
            </span>
            <span className="flex-1 font-display text-lg font-bold text-white md:text-xl">
              {t("menu.utulUgm")}
            </span>
            <ChevronRight
              className="h-6 w-6 shrink-0 text-cyan-200 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() =>
              handleClick("/sma/persiapan-ujian-mandiri-ptn/simak-ui")
            }
            className="group relative flex min-h-36 w-full items-center gap-5 overflow-hidden rounded-2xl border border-amber-300/30 bg-gradient-to-br from-amber-950/70 via-card/90 to-indigo-950/60 p-6 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-amber-200/70 hover:shadow-[0_16px_40px_rgba(251,191,36,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-400/10 transition-transform duration-300 group-hover:scale-105">
              <Landmark className="h-8 w-8 text-amber-200" aria-hidden="true" />
            </span>
            <span className="flex-1 font-display text-lg font-bold text-white md:text-xl">
              SIMAK UI
            </span>
            <ChevronRight
              className="h-6 w-6 shrink-0 text-amber-200 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </section>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => handleClick("/menu")}
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t("menu.backToHome")}
          </button>
        </div>
      </main>
    </div>
  );
};

export default SmaPersiapanUjianMandiriPtnPage;
