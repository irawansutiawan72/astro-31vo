import { useState } from "react";

interface HomePreviewProps {
  title: string;
  variant: "book" | "worksheet" | "practice" | "exam" | "olympiad" | "game";
  image?: string;
  gameIndex?: number;
}

const HomePreview = ({ title, variant, image, gameIndex = 0 }: HomePreviewProps) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (image && !imageFailed) {
    return (
      <img
        className="wh-preview-image"
        src={image}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
        alt={title}
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div className={`wh-preview wh-preview--${variant}`} role="img" aria-label={title}>
      <div className="wh-preview-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{title}</span>
      </div>
      <div className="wh-preview-screen" aria-hidden="true">
        {variant === "game" ? (
          <svg viewBox="0 0 320 180" focusable="false">
            <rect className="wh-art-board" x="30" y="18" width="260" height="144" rx="14" />
            <path
              className="wh-art-line"
              d={gameIndex % 3 === 0 ? "M55 120h52V76h46v44h54V53h58" : gameIndex % 3 === 1 ? "M55 130 102 92l42 19 46-54 74 31" : "M55 55h68v36h-35v43h100"}
            />
            <circle className="wh-art-dot" cx="80" cy={gameIndex % 2 ? "70" : "130"} r="13" />
            <rect className="wh-art-block" x="205" y="104" width="34" height="34" rx="7" />
            <path className="wh-art-accent" d="m248 48 10 18 20 3-15 14 4 20-19-9-18 9 3-20-14-14 20-3z" />
          </svg>
        ) : (
          <div className="wh-screen-content">
            <div className="wh-screen-question" />
            <div className="wh-screen-lines"><i /><i /><i /></div>
            <div className="wh-screen-answers"><i /><i /><i /></div>
            <div className="wh-screen-progress"><i /></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePreview;
