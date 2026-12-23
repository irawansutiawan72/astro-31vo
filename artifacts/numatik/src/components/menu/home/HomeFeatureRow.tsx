import { useId } from "react";
import { Link } from "react-router-dom";
import HomeLevelShortcuts from "./HomeLevelShortcuts";
import HomePreview from "./HomePreview";

interface HomeFeatureRowProps {
  title: string;
  eyebrow: string;
  description: string;
  buttonLabel: string;
  path: string;
  variant: "book" | "worksheet" | "practice" | "exam" | "olympiad";
  image?: string;
  alternate?: boolean;
  secondary?: { label: string; path: string };
}

const HomeFeatureRow = ({
  title,
  eyebrow,
  description,
  buttonLabel,
  path,
  variant,
  image,
  alternate = false,
  secondary,
}: HomeFeatureRowProps) => {
  const headingId = useId();

  return (
    <section className={`wh-band wh-feature-band${alternate ? " wh-band--alt" : ""}`} aria-labelledby={headingId}>
      <div className={`wh-container wh-feature-row${alternate ? " wh-feature-row--alternate" : ""}`}>
        <div className="wh-feature-visual">
          <HomePreview title={title} variant={variant} image={image} />
        </div>
        <div className="wh-feature-copy">
          <p className="wh-eyebrow">{eyebrow}</p>
          <h2 id={headingId} className="wh-title">{title}</h2>
          <p className="wh-lead">{description}</p>
          <div className="wh-actions">
            <Link className={`wh-button wh-button--${variant}`} to={`/smp/${path}`}>{buttonLabel}</Link>
            {secondary && <Link className="wh-button wh-button--quiet" to={secondary.path}>{secondary.label}</Link>}
          </div>
          <HomeLevelShortcuts path={path} />
        </div>
      </div>
    </section>
  );
};

export default HomeFeatureRow;
