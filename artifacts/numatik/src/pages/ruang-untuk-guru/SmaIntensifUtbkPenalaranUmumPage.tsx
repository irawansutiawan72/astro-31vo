import { useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp, Target } from "lucide-react";
import { InlineMath } from "react-katex";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

const questions = [
  {
    number: 1,
    prompt: "Diketahui $3x^2=\\frac{6}{y}$ dan $xy=2$. Nilai dari $3x$ adalah ...",
    answer: "3",
    tip: "Gunakan hubungan $xy=2$ untuk menghilangkan y dari persamaan pertama.",
    steps: [
      "Kalikan $3x^2=\\frac{6}{y}$ dengan y: $3x^2y=6$.",
      "Tulis $x^2y=x(xy)$, sehingga $3x(xy)=6$.",
      "Substitusikan $xy=2$: $6x=6$, maka $x=1$.",
      "Jadi, $3x=3(1)=3$.",
    ],
  },
  {
    number: 2,
    prompt: "Diketahui $x^2=\\frac{18}{y}$ dan $xy=6$. Berapakah nilai dari $x-y$?",
    answer: "1",
    tip: "Kalikan persamaan pertama dengan y, lalu gunakan $xy=6$.",
    steps: [
      "Kalikan $x^2=\\frac{18}{y}$ dengan y: $x^2y=18$.",
      "Karena $x^2y=x(xy)$ dan $xy=6$, diperoleh $6x=18$, sehingga $x=3$.",
      "Dari $xy=6$, didapat $3y=6$ atau $y=2$.",
      "Jadi, $x-y=3-2=1$.",
    ],
  },
  {
    number: 3,
    prompt: "Diketahui $x^3=\\frac{54}{y^2}$ dan $xy=3$. Nilai dari $2x$ adalah ...",
    answer: "12",
    tip: "Kalikan persamaan dengan $y^2$ agar muncul bentuk $(xy)^2$.",
    steps: [
      "Kalikan $x^3=\\frac{54}{y^2}$ dengan $y^2$: $x^3y^2=54$.",
      "Susun ulang menjadi $x(xy)^2=54$.",
      "Substitusikan $xy=3$: $9x=54$, maka $x=6$.",
      "Jadi, $2x=12$.",
    ],
  },
  {
    number: 4,
    prompt: "Jika $x^2y-3xy=10$ dan $xy=2$, maka nilai dari x adalah ...",
    answer: "8",
    tip: "Faktorkan $xy$ dari ruas kiri.",
    steps: [
      "Faktorkan: $xy(x-3)=10$.",
      "Substitusikan $xy=2$: $2(x-3)=10$.",
      "Bagi dengan 2: $x-3=5$.",
      "Jadi, $x=8$.",
    ],
  },
];

const MathText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\$[^$]+\$)/g).map((part, index) =>
      part.startsWith("$") && part.endsWith("$")
        ? <InlineMath key={`${index}-${part}`} math={part.slice(1, -1)} />
        : <span key={`${index}-${part}`}>{part}</span>,
    )}
  </>
);

const SmaIntensifUtbkPenalaranUmumPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());

  const toggleQuestion = (questionNumber: number) => {
    setExpandedQuestions((current) => {
      const next = new Set(current);
      if (next.has(questionNumber)) next.delete(questionNumber);
      else next.add(questionNumber);
      return next;
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/ruang-untuk-guru/sma/intensif-utbk-snbt/penalaran-umum-kuantitatif" />
      <main className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10">
        <Target className="mx-auto mb-4 h-12 w-12 text-primary" aria-hidden="true" />
        <h1 className="mb-2 text-center font-display text-2xl font-bold text-primary text-glow-cyan md:text-3xl">
          {t("menu.intensifUtbkTopics.generalQuantitativeButton")}
        </h1>
        <div className="mb-8 space-y-5">
          {questions.map((question) => {
            const isExpanded = expandedQuestions.has(question.number);
            return (
              <section key={question.number} className="rounded-2xl border border-white/15 bg-card/80 p-5 shadow-lg backdrop-blur">
                <h2 className="mb-3 font-display text-lg font-bold text-white/70">
                  Nomor {question.number}
                </h2>
                <p className="text-base leading-relaxed text-white">
                  <MathText text={question.prompt} />
                </p>
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleQuestion(question.number)}
                  className="mt-5 flex w-full items-center justify-between rounded-lg border border-cyan-400/30 bg-cyan-950/30 px-4 py-3 text-left text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/70 hover:bg-cyan-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  {t(isExpanded ? "menu.intensifUtbkTopics.hideAnswerDiscussion" : "menu.intensifUtbkTopics.showAnswerDiscussion")}
                  {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {isExpanded && (
                  <div className="mt-4 space-y-4 text-sm leading-relaxed">
                    <div className="rounded-lg border border-emerald-400/20 bg-emerald-950/20 p-4">
                      <h3 className="mb-1 font-bold text-emerald-300">{t("menu.intensifUtbkTopics.answer")}</h3>
                      <p><MathText text={`$${question.answer}$`} /></p>
                    </div>
                    <div className="rounded-lg border border-amber-400/20 bg-amber-950/20 p-4">
                      <h3 className="mb-1 font-bold text-amber-300">{t("menu.intensifUtbkTopics.tipsAndTricks")}</h3>
                      <p><MathText text={question.tip} /></p>
                    </div>
                    <div className="rounded-lg border border-cyan-400/20 bg-cyan-950/20 p-4">
                      <h3 className="mb-2 font-bold text-cyan-300">{t("menu.intensifUtbkTopics.stepByStep")}</h3>
                      <ol className="space-y-2">
                        {question.steps.map((step, index) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-xs font-bold text-cyan-200">
                              {index + 1}
                            </span>
                            <span><MathText text={step} /></span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate("/ruang-untuk-guru/sma/intensif-utbk-snbt/penalaran-umum-kuantitatif")}
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t("menu.intensifUtbkTopics.generalQuantitativeButton")}
          </button>
        </div>
      </main>
    </div>
  );
};

export default SmaIntensifUtbkPenalaranUmumPage;
