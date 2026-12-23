import { useState } from "react";
import { useTranslation } from "react-i18next";

interface WebHomeVideoProps {
  youtubeId?: string;
  src?: string;
  poster?: string;
}

const WebHomeVideo = ({ youtubeId, src, poster }: WebHomeVideoProps) => {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);

  if (playing && youtubeId) {
    return (
      <iframe
        className="wh-video-frame"
        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`}
        title={t("menu.webHome.ai.videoTitle")}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if (playing && src) {
    return (
      <video className="wh-video-frame" controls autoPlay preload="none" poster={poster}>
        <source src={src} type={src.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4"} />
        {t("menu.webHome.ai.videoUnsupported")}
      </video>
    );
  }

  return (
    <div className="wh-video-placeholder" role="group" aria-label={t("menu.webHome.ai.videoTitle")}>
      <button
        type="button"
        className="wh-video-play"
        onClick={() => (youtubeId || src) && setPlaying(true)}
        aria-label={youtubeId || src ? t("menu.webHome.ai.playVideo") : t("menu.webHome.ai.videoPlaceholder")}
        disabled={!youtubeId && !src}
        style={poster ? { backgroundImage: `linear-gradient(color-mix(in srgb, var(--wh-ink) 24%, transparent), color-mix(in srgb, var(--wh-ink) 24%, transparent)), url("${poster}")` } : undefined}
      >
        <span aria-hidden="true">▶</span>
      </button>
      <p>{youtubeId || src ? t("menu.webHome.ai.playVideo") : t("menu.webHome.ai.videoPlaceholder")}</p>
    </div>
  );
};

export default WebHomeVideo;
