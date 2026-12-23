import { useId } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface HomeHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

const HomeHero = ({ eyebrow, title, description }: HomeHeroProps) => {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="wh-band wh-hero" aria-labelledby={headingId}>
      <div className="wh-container wh-center">
        <p className="wh-eyebrow">{eyebrow}</p>
        <h2 id={headingId} className="wh-title">{title}</h2>
        <p className="wh-lead">{description}</p>
        <div className="wh-actions wh-actions--center">
          <Link className="wh-button wh-button--smp" to="/materi/smp">{t("menu.webHome.startLearning")}</Link>
          <a className="wh-button wh-button--sma" href="/smp/numatik-gamez">{t("menu.webHome.playGames")}</a>
        </div>
        <div className="wh-stats" aria-label={t("menu.webHome.statsLabel")}>
          <div className="wh-stat"><strong>3</strong><span>{t("menu.webHome.stats.levels")}</span></div>
          <div className="wh-stat"><strong>6</strong><span>{t("menu.webHome.stats.languages")}</span></div>
          <div className="wh-stat"><strong>15</strong><span>{t("menu.webHome.stats.menus")}</span></div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
