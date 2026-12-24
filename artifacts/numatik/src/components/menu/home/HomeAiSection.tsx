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
    <section className="wh-band" aria-labelledby={headingId}>
      <div className="wh-container wh-feature-row wh-feature-row--alternate wh-ai-row">
        <div className="wh-feature-visual">
          <WebHomeVideo poster="/home/numatik-ai-video-poster.webp" />
        </div>
        <div className="wh-feature-copy">
          <p className="wh-eyebrow">{t("menu.webHome.ai.eyebrow")}</p>
          <h2 id={headingId} className="wh-title">{t("menu.webHome.ai.title")}</h2>
          <p className="wh-lead">{description}</p>
          <div className="wh-chat-example" aria-label={t("menu.webHome.ai.exampleLabel")}>
            <p className="wh-chat-question">{t("menu.webHome.ai.question")}</p>
            <p className="wh-chat-answer">{t("menu.webHome.ai.answer")}</p>
          </div>
          <div className="wh-actions">
            <Link className="wh-button wh-button--book" to="/chat-ai">{t("menu.webHome.ai.ask")}</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAiSection;
