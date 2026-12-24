import { useId } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import WebHomeVideo from "./WebHomeVideo";

interface HomeAiSectionProps {
  description: string;
}

const HomeAiSection = ({ description }: HomeAiSectionProps) => {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="wh-band wh-ai-band" aria-labelledby={headingId}>
      <div className="wh-container">
        <header className="wh-center wh-ai-heading">
          <p className="wh-eyebrow">{t("menu.webHome.ai.eyebrow")}</p>
          <h2 id={headingId} className="wh-title">
            {t("menu.webHome.ai.title")}
          </h2>
        </header>
        <div className="wh-feature-row wh-feature-row--alternate wh-ai-row">
          <div className="wh-feature-visual">
            <WebHomeVideo
              src="/home/numatik-ai.mp4"
              poster="/home/numatik-ai-video-poster.webp"
              autoPlay
              loop
            />
          </div>
          <div className="wh-feature-copy">
            <p className="wh-lead">{description}</p>
            <div className="wh-actions">
              <Link className="wh-button wh-button--book" to="/chat-ai">
                {t("menu.webHome.ai.ask")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAiSection;
