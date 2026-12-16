import { ArrowLeft, BookOpen, Brain, Calculator, Languages, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

const SmaIntensifUtbkPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const topics = [
    { key: "quantitative", icon: Calculator, title: t("menu.intensifUtbkTopics.quantitative") },
    { key: "mathReasoning", icon: Brain, title: t("menu.intensifUtbkTopics.mathReasoning") },
    { key: "indonesianLiteracy", icon: Languages, title: t("menu.intensifUtbkTopics.indonesianLiteracy") },
    { key: "englishLiteracy", icon: BookOpen, title: t("menu.intensifUtbkTopics.englishLiteracy") },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <main className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10">
        <Target className="mx-auto mb-4 h-12 w-12 text-primary" aria-hidden="true" />
        <h1 className="mb-2 text-center font-display text-2xl font-bold text-primary text-glow-cyan md:text-3xl">
          {t("menu.ujiMandiriSma")}
        </h1>
        <p className="mb-8 text-center font-body text-sm text-white/60">
          {t("menu.intensifUtbkSubtitle")}
        </p>
        <div className="flex flex-col gap-3 animate-slide-up">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <button
                key={topic.key}
                type="button"
                disabled
                aria-disabled="true"
                className="group flex cursor-not-allowed items-center gap-4 rounded-xl border border-border bg-card/80 px-5 py-4 text-left opacity-55"
              >
                <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span className="flex-1 font-body text-sm text-white">{topic.title}</span>
                <span className="ml-auto text-xs font-display text-primary">{t("menu.intensifUtbkSoon")}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate("/menu")}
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

export default SmaIntensifUtbkPage;
