import { Capacitor } from "@capacitor/core";
import { useLanguage } from "@/contexts/LanguageContext";
import { BAB_INTROS, type BabIntroSlug } from "@/data/babIntro";
import { useTheme } from "@/contexts/ThemeContext";

export default function BabIntro({ slug }: { slug: BabIntroSlug }) {
  const { language } = useLanguage();
  const { isDark } = useTheme();
  if (Capacitor.isNativePlatform() || language !== "id") return null;

  const intro = BAB_INTROS[slug];

  return (
    <article
      aria-labelledby={`bab-intro-${slug}`}
      className={`mb-8 rounded-2xl border px-5 py-4 font-body text-sm leading-relaxed ${
        isDark
          ? "border-primary/20 bg-card/60 text-white/75"
          : "border-sky-200 bg-white/90 text-slate-700 shadow-sm"
      }`}
    >
      <h2
        id={`bab-intro-${slug}`}
        className="mb-2 font-display text-base font-bold text-primary"
      >
        Mengenal Bab {intro.title}
      </h2>
      <p>{intro.intro}</p>
      <h3       className={`mb-2 mt-4 font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
        Subtopik yang akan kamu pelajari
      </h3>
      <ul className="list-disc space-y-1 pl-5">
        {intro.subtopics.map((subtopic) => (
          <li key={subtopic.title}>
            <strong className={isDark ? "text-white" : "text-slate-900"}>
              {subtopic.title}:
            </strong>{" "}
            {subtopic.description}
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <strong className={isDark ? "text-white" : "text-slate-900"}>
          Tips belajar:
        </strong>{" "}
        {intro.tips}
      </p>
    </article>
  );
}
