import { ArrowLeft, Calculator, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

const SmaIntensifUtbkPkPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen overflow-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/intensif-utbk-snbt" />
      <main className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10">
        <Calculator
          className="mx-auto mb-4 h-12 w-12 text-primary"
          aria-hidden="true"
        />
        <h1 className="mb-2 text-center font-display text-2xl font-bold text-primary text-glow-cyan md:text-3xl">
          {t("menu.intensifUtbkTopics.quantitativeKnowledge")}
        </h1>
        <p className="mb-8 text-center font-body text-sm text-white/60">
          {t("menu.intensifUtbkSubtitle")}
        </p>

        <button
          type="button"
          onClick={() =>
            navigate(
              "/ruang-untuk-guru/sma/intensif-utbk-snbt/pengetahuan-kuantitatif/tahun-2026",
            )
          }
          className="group flex min-h-24 w-full items-center gap-4 rounded-xl border border-cyan-400/40 bg-card/80 px-5 py-5 text-left shadow-[0_8px_24px_rgba(34,211,238,0.08)] transition-all hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-cyan-950/40 hover:shadow-[0_12px_30px_rgba(34,211,238,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10">
            <Calculator className="h-6 w-6 text-cyan-200" aria-hidden="true" />
          </span>
          <span className="flex-1 font-display text-base font-bold text-white">
            {t("menu.intensifUtbkTopics.quantitativeKnowledge2026")}
            <span className="mt-1 block font-body text-xs font-normal text-white/55">
              {t("menu.intensifUtbkTopics.quantitativeKnowledge2026Source")}
            </span>
          </span>
          <ChevronRight
            className="h-5 w-5 shrink-0 text-cyan-200 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={() =>
            navigate(
              "/ruang-untuk-guru/sma/intensif-utbk-snbt/pengetahuan-kuantitatif/tahun-2025",
            )
          }
          className="group mt-3 flex min-h-24 w-full items-center gap-4 rounded-xl border border-cyan-400/40 bg-card/80 px-5 py-5 text-left shadow-[0_8px_24px_rgba(34,211,238,0.08)] transition-all hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-cyan-950/40 hover:shadow-[0_12px_30px_rgba(34,211,238,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10">
            <Calculator className="h-6 w-6 text-cyan-200" aria-hidden="true" />
          </span>
          <span className="flex-1 font-display text-base font-bold text-white">
            Pengetahuan Kuantitatif Tahun 2025
            <span className="mt-1 block font-body text-xs font-normal text-white/55">
              SNBT 2025 — 28 Mei, Sesi 2
            </span>
          </span>
          <ChevronRight
            className="h-5 w-5 shrink-0 text-cyan-200 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={() =>
            navigate(
              "/ruang-untuk-guru/sma/intensif-utbk-snbt/pengetahuan-kuantitatif/tahun-2025-b",
            )
          }
          className="group mt-3 flex min-h-24 w-full items-center gap-4 rounded-xl border border-cyan-400/40 bg-card/80 px-5 py-5 text-left shadow-[0_8px_24px_rgba(34,211,238,0.08)] transition-all hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-cyan-950/40 hover:shadow-[0_12px_30px_rgba(34,211,238,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10">
            <Calculator className="h-6 w-6 text-cyan-200" aria-hidden="true" />
          </span>
          <span className="flex-1 font-display text-base font-bold text-white">
            Pengetahuan Kuantitatif Tahun 2025 B
            <span className="mt-1 block font-body text-xs font-normal text-white/55">
              SNBT 2025 — paket B
            </span>
          </span>
          <ChevronRight
            className="h-5 w-5 shrink-0 text-cyan-200 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate("/ruang-untuk-guru/sma/intensif-utbk-snbt")}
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

export default SmaIntensifUtbkPkPage;
