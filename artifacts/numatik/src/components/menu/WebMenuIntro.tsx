import { useId } from "react";
import { useTranslation } from "react-i18next";
import homeContent from "@/data/seoContent.json";

const WebMenuIntro = () => {
  const headingId = useId();
  const { t, i18n } = useTranslation();
  const isIndonesian = i18n.resolvedLanguage?.startsWith("id") ?? true;

  return (
    <section
      aria-labelledby={headingId}
      className="menu-web-intro mb-1 rounded-2xl border border-border bg-card/90 px-4 py-5 shadow-sm sm:px-6 sm:py-6"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center gap-4 sm:gap-5">
        <img
          src="/logo-numatik.png"
          alt={t("menu.webIntro.logoAlt")}
          className="h-16 w-16 shrink-0 rounded-2xl border border-border bg-white p-1.5 object-contain sm:h-20 sm:w-20"
        />
        <div className="min-w-0">
          <h1 id={headingId} className="text-lg font-bold leading-snug text-[color:var(--menu-text)] sm:text-2xl">
            {isIndonesian ? homeContent.homepage.h1 : t("menu.webIntro.title")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-[color:var(--menu-muted)] sm:text-base sm:leading-7">
            {isIndonesian ? homeContent.homepage.lead : t("menu.webIntro.description")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WebMenuIntro;
