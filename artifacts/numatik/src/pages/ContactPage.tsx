import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PageNavigation from "@/components/PageNavigation";
import Starfield from "@/components/Starfield";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { contactPageTranslations } from "@/data/contactPage";

const ContactPage = () => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const page = pickLang(contactPageTranslations, language);

  return (
    <main className="relative min-h-screen overflow-hidden gradient-space">
      <Starfield />
      <PageNavigation />
      <article className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10 pb-24">
        <header className="mb-8 text-center">
          <h1 className="mb-3 font-display text-3xl font-bold text-primary text-glow-cyan">
            {page.h1}
          </h1>
          <p className="font-body text-sm leading-relaxed text-white/75">
            {page.intro}
          </p>
        </header>

        <div className="space-y-4">
          {page.sections.map((section) => (
            <section
              key={section.title}
              className="rounded-xl border border-border bg-card/80 p-5 backdrop-blur"
            >
              <h2 className="mb-2 font-display text-base font-bold text-accent">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mb-2 font-body text-sm leading-relaxed text-white/85 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="list-disc space-y-1 pl-5 font-body text-sm leading-relaxed text-white/85">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {section.faqs && (
                <div className="mt-3 space-y-3">
                  {section.faqs.map((faq) => (
                    <div key={faq.question}>
                      <h3 className="font-display text-sm font-bold text-white">
                        {faq.question}
                      </h3>
                      <p className="mt-1 font-body text-sm leading-relaxed text-white/85">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {section.links && (
                <nav aria-label={section.title} className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {section.links.map((link) => link.href.startsWith("/") ? (
                    <Link
                      key={link.href}
                      to={link.href}
                      className="font-body text-sm font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-100"
                    >
                      {link.title}
                    </Link>
                  ) : (
                    <a
                      key={link.href}
                      href={link.href}
                      className="font-body text-sm font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-100"
                    >
                      {link.title}
                    </a>
                  ))}
                </nav>
              )}
            </section>
          ))}
        </div>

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
      </article>
    </main>
  );
};

export default ContactPage;
