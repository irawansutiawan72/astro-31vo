import {
  BookOpen,
  Box,
  Calculator,
  CheckCircle2,
  Gamepad2,
  GraduationCap,
  Rocket,
  Sparkles,
  Square,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import seoContent from "@/data/seoContent.json";

const informationLinks = [
  { to: "/tentang-aplikasi", labelKey: "menuItems.about.label" },
  { to: "/kontak", labelKey: "menu.webInfo.links.contactPage" },
  { to: "/kebijakan-privasi", labelKey: "menu.webInfo.links.privacy" },
  { to: "/kritik-saran", labelKey: "menu.webInfo.links.feedback" },
  { to: "/biografi", labelKey: "menu.webInfo.links.biography" },
  { to: "/referensi", labelKey: "menu.webInfo.links.references" },
];

const learningHighlights = [
  {
    icon: BookOpen,
    titleKey: "menu.webInfo.highlights.concepts.title",
    descriptionKey: "menu.webInfo.highlights.concepts.description",
  },
  {
    icon: CheckCircle2,
    titleKey: "menu.webInfo.highlights.practice.title",
    descriptionKey: "menu.webInfo.highlights.practice.description",
  },
  {
    icon: Gamepad2,
    titleKey: "menu.webInfo.highlights.challenge.title",
    descriptionKey: "menu.webInfo.highlights.challenge.description",
  },
];

const homeSectionDecorations: Record<
  string,
  { icon: LucideIcon; mark: string; eyebrow: string; style: string }
> = {
  "Pilih jenjangmu": {
    icon: GraduationCap,
    mark: "x² + y²",
    eyebrow: "PETA BELAJAR",
    style: "levels",
  },
  "Game seru": {
    icon: Gamepad2,
    mark: "2D · 3D",
    eyebrow: "MAIN SAMBIL BELAJAR",
    style: "games",
  },
  "Fitur utama": {
    icon: Calculator,
    mark: "Σ + π",
    eyebrow: "ALAT BELAJAR",
    style: "features",
  },
  "Panduan lengkap": {
    icon: BookOpen,
    mark: "∞",
    eyebrow: "JELAJAHI FITUR",
    style: "complete-guide",
  },
  "Panduan populer": {
    icon: Sparkles,
    mark: "π",
    eyebrow: "SERING DIBUKA",
    style: "popular-guide",
  },
  "Cara belajar yang disarankan": {
    icon: CheckCircle2,
    mark: "1 → 4",
    eyebrow: "LANGKAH BELAJAR",
    style: "learning-steps",
  },
};

const gameSubgroupDecorations: Record<
  string,
  { icon: LucideIcon; mark: string; style: string }
> = {
  "Game 3D": { icon: Box, mark: "3D", style: "3d" },
  "Game 2D": { icon: Square, mark: "2D", style: "2d" },
};

const MathGamePreview = () => (
  <div
    className="seo-game-preview"
    role="img"
    aria-label="Ilustrasi bergerak game matematika"
  >
    <div className="seo-game-preview__window">
      <div className="seo-game-preview__topbar" aria-hidden="true">
        <span className="seo-game-preview__brand">
          <Gamepad2 />
          NUMATIK GAME LAB
        </span>
        <span className="seo-game-preview__live">
          <span />
          PREVIEW
        </span>
      </div>
      <div className="seo-game-preview__board" aria-hidden="true">
        <span className="seo-game-preview__equation">2x + 3 = 7</span>
        <span className="seo-game-preview__math seo-game-preview__math--pi">π</span>
        <span className="seo-game-preview__math seo-game-preview__math--root">√</span>
        <span className="seo-game-preview__runner">
          <Rocket />
        </span>
        <span className="seo-game-preview__obstacle">?</span>
        <span className="seo-game-preview__track" />
      </div>
      <div className="seo-game-preview__caption">
        <span>Jawab, lompat, lanjut!</span>
        <span className="seo-game-preview__points">+5 poin</span>
      </div>
    </div>
  </div>
);

const WebMenuInfo = () => {
  const { t, i18n } = useTranslation();
  const isIndonesian = i18n.resolvedLanguage?.startsWith("id") ?? true;

  return (
    <section className="border-t border-border bg-card/70 px-5 py-9 text-[color:var(--menu-text)] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-7 w-full">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-[color:var(--menu-accent)]">
            {t("menu.webInfo.eyebrow")}
          </p>
          <h2 className="text-2xl font-bold leading-tight text-[color:var(--menu-text)] sm:text-3xl">
            {t("menu.webInfo.title")}
          </h2>
          <p className="mt-3 text-justify text-base leading-7 text-[color:var(--menu-muted)]">
            {t("menu.webInfo.description")}
          </p>
        </header>

        <div className="mb-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningHighlights.map(({ icon: Icon, titleKey, descriptionKey }) => (
            <article key={titleKey} className="rounded-2xl border border-border bg-background/80 p-5 sm:p-6">
              <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold text-[color:var(--menu-text)]">{t(titleKey)}</h3>
              <p className="mt-2 text-base leading-7 text-[color:var(--menu-muted)]">{t(descriptionKey)}</p>
            </article>
          ))}
        </div>

        {isIndonesian && (
          <div className="seo-home-sections">
            {seoContent.homepage.sections.map((section) => {
              const items = section.title === "Fitur utama"
                ? section.items
                : section.title === "Panduan lengkap"
                ? [
                    ...section.items,
                    ...seoContent.features.map((feature) => ({
                      title: feature.title,
                      href: feature.route,
                      description: feature.description,
                    })),
                  ]
                : section.items;
              const sectionDecoration = homeSectionDecorations[section.title];
              const SectionIcon = sectionDecoration?.icon;
              return (
                <section
                  key={section.title}
                  className={`seo-home-section${sectionDecoration ? ` seo-home-section--${sectionDecoration.style}` : ""}`}
                >
                  {sectionDecoration && SectionIcon ? (
                    <header className="seo-home-section-heading">
                      <span className="seo-home-section-icon" aria-hidden="true">
                        <SectionIcon />
                      </span>
                      <span className="seo-home-section-heading-copy">
                        <span className="seo-home-section-eyebrow">{sectionDecoration.eyebrow}</span>
                        <h3>{section.title}</h3>
                      </span>
                      <span className="seo-home-section-mark" aria-hidden="true">
                        {sectionDecoration.mark}
                      </span>
                    </header>
                  ) : (
                    <h3>{section.title}</h3>
                  )}
                  <p>{section.description}</p>
                  {section.title === "Game seru" && <MathGamePreview />}
                  {"subgroups" in section ? (
                    section.subgroups.map((subgroup) => {
                      const decoration = gameSubgroupDecorations[subgroup.title];
                      const SubgroupIcon = decoration?.icon ?? Gamepad2;
                      return (
                        <div
                          key={subgroup.title}
                          className={`seo-home-subgroup${decoration ? ` seo-home-subgroup--${decoration.style}` : ""}`}
                        >
                          <header className="seo-home-subgroup-heading">
                            <span className="seo-home-subgroup-icon" aria-hidden="true">
                              <SubgroupIcon />
                            </span>
                            <h4>{subgroup.title}</h4>
                            <span className="seo-home-subgroup-mark" aria-hidden="true">
                              {decoration?.mark ?? "π"}
                            </span>
                          </header>
                          <ul>
                            {subgroup.items.map((item) => (
                              <li key={item.title}>
                                <Link to={item.href}>{item.title}</Link>
                                <span>{item.description}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })
                  ) : (
                    <ul className={section.title === "Cara belajar yang disarankan" ? "seo-home-steps" : undefined}>
                      {items.map((item) => (
                        <li key={item.title}>
                          {"href" in item && item.href ? (
                            <Link to={item.href}>{item.title}</Link>
                          ) : (
                            <strong>{item.title}</strong>
                          )}
                          <span>{item.description}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        )}

        <footer className="border-t border-border pt-5 text-sm text-[color:var(--menu-muted)] sm:text-base">
          <nav
            aria-label={t("menu.webInfo.informationLabel")}
            className="grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-3"
          >
            {informationLinks.map(({ to, labelKey }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex min-h-11 items-center text-[color:var(--menu-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {t(labelKey)}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-border pt-4">
            {isIndonesian && (
              <>
                <h3 className="font-bold text-[color:var(--menu-text)]">
                  {seoContent.homepage.footer.title}
                </h3>
                <p className="mt-1 max-w-3xl leading-7 text-[color:var(--menu-muted)]">
                  {seoContent.homepage.footer.description}
                </p>
                <p className="mt-2 max-w-3xl leading-7 text-[color:var(--menu-muted)]">
                  {seoContent.homepage.footer.biographySentence}{" "}
                  <Link to="/biografi" className="text-[color:var(--menu-accent)] underline underline-offset-4">
                    Baca biografi
                  </Link>
                </p>
              </>
            )}
            <h3 className="font-bold text-[color:var(--menu-text)]">{t("menu.webInfo.contact")}</h3>
            <a
              href={`mailto:${seoContent.homepage.footer.email}`}
              className="mt-1 inline-flex min-h-11 items-center break-all text-[color:var(--menu-accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {seoContent.homepage.footer.email}
            </a>
          </div>
          <p className="mt-3 border-t border-border pt-4 text-sm text-[color:var(--menu-muted)]">{seoContent.homepage.footer.copyright}</p>
        </footer>
      </div>
    </section>
  );
};

export default WebMenuInfo;
