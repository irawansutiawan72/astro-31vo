import { ArrowLeft, ChevronRight, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";

const SmaSimakUiPage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden gradient-space text-white">
      <Starfield />
      <PageNavigation prevPath="/sma/persiapan-ujian-mandiri-ptn" />
      <main className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10">
        <FileText
          className="mx-auto mb-4 h-12 w-12 text-primary"
          aria-hidden="true"
        />
        <h1 className="mb-8 text-center font-display text-2xl font-bold text-primary text-glow-cyan md:text-3xl">
          SIMAK UI
        </h1>
        <button
          type="button"
          onClick={() =>
            navigate(
              "/sma/persiapan-ujian-mandiri-ptn/simak-ui/tes-kemampuan-ipa-2019-314",
            )
          }
          className="group flex min-h-24 w-full items-center gap-4 rounded-xl border border-cyan-400/40 bg-card/80 px-5 py-5 text-left shadow-[0_8px_24px_rgba(34,211,238,0.08)] transition-all hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-cyan-950/40"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-400/10">
            <FileText className="h-6 w-6 text-cyan-200" aria-hidden="true" />
          </span>
          <span className="flex-1 font-display text-base font-bold text-white">
            Tes Kemampuan IPA 2019 (314)
          </span>
          <ChevronRight
            className="h-5 w-5 shrink-0 text-cyan-200 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => navigate("/sma/persiapan-ujian-mandiri-ptn")}
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali
          </button>
        </div>
      </main>
    </div>
  );
};

export default SmaSimakUiPage;
