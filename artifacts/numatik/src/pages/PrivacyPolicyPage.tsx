import { Capacitor } from "@capacitor/core";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTranslation } from "react-i18next";
import { pickLang } from "@/lib/pickLang";
import { privacyPolicyTranslations } from "@/data/privacyPolicy";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { Link } from "react-router-dom";

const PrivacyPolicyPage = () => {
  const isNativeApp = Capacitor.isNativePlatform();
  const { language } = useLanguage();
  const { t } = useTranslation();
  const copy = pickLang(privacyPolicyTranslations, language);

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
          {!isNativeApp && (
            <section className="rounded-xl border border-border bg-card/80 p-5 backdrop-blur">
              <h2 className="mb-2 font-display text-base font-bold text-accent">
                {copy.keyPointsTitle}
              </h2>
              <ul className="list-disc space-y-1 pl-5 font-body text-sm leading-relaxed text-white/85">
                {copy.keyPoints.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </section>
          )}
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
          {!isNativeApp && (
            <section className="rounded-xl border border-border bg-card/80 p-5 backdrop-blur">
              <h2 className="mb-3 font-display text-base font-bold text-accent">
                {copy.faqTitle}
              </h2>
              <div className="space-y-3">
                {copy.faq.map((item) => (
                  <div key={item.question}>
                    <h3 className="font-display text-sm font-bold text-white">
                      {item.question}
                    </h3>
                    <p className="mt-1 font-body text-sm leading-relaxed text-white/85">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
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
        {!isNativeApp && (
          <footer className="mt-8 border-t border-border pt-5">
            <nav aria-label="Informasi NUMATIK" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link to="/tentang-aplikasi" className="text-cyan-300 underline underline-offset-2">
                {language === "id" ? "Tentang Aplikasi" : t("menuItems.about.label")}
              </Link>
              <Link to="/kontak" className="text-cyan-300 underline underline-offset-2">
                {t("menu.webInfo.links.contactPage")}
              </Link>
              <Link to="/kebijakan-privasi" className="text-cyan-300 underline underline-offset-2">
                {t("menu.webInfo.links.privacy")}
              </Link>
              <Link to="/biografi" className="text-cyan-300 underline underline-offset-2">
                {t("menu.webInfo.links.biography")}
              </Link>
              <Link to="/referensi" className="text-cyan-300 underline underline-offset-2">
                {t("menu.webInfo.links.references")}
              </Link>
            </nav>
          </footer>
        )}
      </article>
    </main>
  );
};

export default PrivacyPolicyPage;
