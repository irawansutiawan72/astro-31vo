import { Gamepad2 } from "lucide-react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";
import { playPopSound } from "@/hooks/useAudio";
import PageNavigation from "@/components/PageNavigation";
import Snowfall from "@/components/Snowfall";
import Starfield from "@/components/Starfield";
import SubmaterialGameVariantsChooser from "@/components/mga-k7/SubmaterialGameVariantsChooser";
import SubmaterialGameDispatcher from "@/components/mga-k7/SubmaterialGameDispatcher";
import { getSmaTopicsForMode } from "@/data/smaTopics";
import { getSmaGameSubmaterial } from "@/data/smaGameQuestions";

const SmaNumatikGamezPage = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { topicSlug, subtopicSlug, variant } = useParams<{
    topicSlug?: string;
    subtopicSlug?: string;
    variant?: string;
  }>();
  const isLight = theme !== "dark" && theme !== "ocean";
  const topics = getSmaTopicsForMode("buku-animasi");
  const topic = topics.find((item) => item.slug === topicSlug);
  const entry = topicSlug && subtopicSlug
    ? getSmaGameSubmaterial(topicSlug, subtopicSlug)
    : undefined;

  if (topicSlug && !topic) return <Navigate to="/numatik-gamez/sma" replace />;
  if (subtopicSlug && !entry) return <Navigate to={topic ? `/numatik-gamez/sma/${topic.slug}` : "/numatik-gamez/sma"} replace />;

  if (entry && variant) {
    return (
      <SubmaterialGameDispatcher
        entryOverride={entry}
        backPathOverride={`/numatik-gamez/sma/${topicSlug}/${subtopicSlug}`}
      />
    );
  }

  if (entry) {
    return (
      <SubmaterialGameVariantsChooser
        entryOverride={entry}
        gameBasePath={`/numatik-gamez/sma/${topicSlug}/${subtopicSlug}`}
        parentPathOverride={`/numatik-gamez/sma/${topicSlug}`}
      />
    );
  }

  const heading = topic?.title ?? "NUMATIK GAMEZ — SMA";
  const subtitle = topic
    ? "Pilih submateri dari Buku Animasi Matematika SMA."
    : "Pilih materi SMA dari Buku Animasi Matematika.";
  const items = topic?.subtopics ?? topics;
  const backPath = topic ? "/numatik-gamez/sma" : "/menu";

  return (
    <div className={`relative min-h-screen flex flex-col items-center overflow-hidden ${isLight ? "gradient-snow" : "gradient-space"}`}>
      {isLight ? <Snowfall /> : <Starfield />}
      <PageNavigation prevPath={backPath} />
      <main className="relative z-10 w-full max-w-3xl px-4 py-10">
        <Gamepad2 className="mx-auto mb-4 h-12 w-12 text-primary" aria-hidden="true" />
        <h1 className="mb-2 text-center font-display text-2xl font-bold text-primary text-glow-cyan md:text-3xl">
          {heading}
        </h1>
        <p className={`mb-8 text-center font-body text-sm ${isLight ? "text-slate-600" : "text-white/60"}`}>{subtitle}</p>
        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const path = topic
              ? `/numatik-gamez/sma/${topic.slug}/${item.slug}`
              : `/numatik-gamez/sma/${item.slug}`;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => {
                  playPopSound();
                  navigate(path);
                }}
                className="group flex min-h-11 items-center gap-4 rounded-xl border border-border bg-card/80 px-5 py-4 text-left transition-all hover:border-primary/60"
              >
                <Gamepad2 className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:scale-110" aria-hidden="true" />
                <span className={`flex-1 font-body text-sm ${isLight ? "text-slate-800" : "text-white"}`}>{item.title}</span>
                <span className="text-xs font-display text-primary">{topic ? "PILIH GAME" : "BUKA"}</span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default SmaNumatikGamezPage;
