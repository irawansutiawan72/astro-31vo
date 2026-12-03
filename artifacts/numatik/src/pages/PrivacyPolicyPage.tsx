import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { privacyPolicyTranslations } from "@/data/privacyPolicy";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";

const PrivacyPolicyPage = () => {
  const { language } = useLanguage();
  const copy = pickLang(privacyPolicyTranslations, language);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden gradient-space">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <article className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10 pb-24">
        <header className="mb-8 text-center">
          <h1 className="mb-3 font-display text-3xl font-bold text-primary text-glow-cyan">
            {copy.title}
          </h1>
          <p className="mb-2 font-body text-xs text-white/55">{copy.effectiveSince}</p>
          <p className="font-body text-sm leading-relaxed text-white/75">{copy.intro}</p>
        </header>

        <div className="space-y-4">
          {copy.sections.map((section) => (
            <section
              key={section.title}
              className="rounded-xl border border-border bg-card/80 p-5 backdrop-blur"
            >
              <h2 className="mb-2 font-display text-base font-bold text-accent">
                {section.title}
              </h2>
              <p className="font-body text-sm leading-relaxed text-white/85">
                {section.body}
              </p>
              {"links" in section && section.links && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {section.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-100"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <p className="mt-5 rounded-xl border border-border bg-card/80 p-5 font-body text-sm text-white/85 backdrop-blur">
          {copy.contactLabel}:{" "}
          <a
            href="mailto:numatik.app@gmail.com"
            className="font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-100"
          >
            numatik.app@gmail.com
          </a>
        </p>
      </article>
    </main>
  );
};

export default PrivacyPolicyPage;
