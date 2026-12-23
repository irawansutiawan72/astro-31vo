import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import HomeLevelShortcuts from "./HomeLevelShortcuts";
import HomePreview from "./HomePreview";
import type { HomeGameItem, HomeLevel } from "./homeTypes";

interface HomeGameCarouselProps {
  games: HomeGameItem[];
  isIndonesian: boolean;
}

const FILTERS: Array<HomeLevel | "all"> = ["all", "sd", "smp", "sma"];

const HomeGameCarousel = ({ games, isIndonesian }: HomeGameCarouselProps) => {
  const { t } = useTranslation();
  const idPrefix = useId().replaceAll(":", "");
  const [filter, setFilter] = useState<HomeLevel | "all">("all");
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
  }, [filter]);

  const scrollByCards = useCallback((direction: number) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".wh-game-card:not([hidden])");
    if (!track || !card) return;
    track.scrollBy({
      left: direction * (card.offsetWidth + 18) * 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, []);

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCards(event.key === "ArrowRight" ? 1 : -1);
    }
  };

  const handleFilterKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? FILTERS.length - 1
        : (currentIndex + (event.key === "ArrowRight" ? 1 : FILTERS.length - 1)) % FILTERS.length;
    setFilter(FILTERS[nextIndex]);
    document.getElementById(`${idPrefix}-filter-${FILTERS[nextIndex]}`)?.focus();
  };

  return (
    <section className="wh-band wh-band--alt" aria-labelledby="wh-game-heading">
      <div className="wh-container">
        <header className="wh-center">
          <p className="wh-eyebrow">{t("menu.webHome.games.eyebrow")}</p>
          <h2 id="wh-game-heading" className="wh-title">{t("menu.webHome.games.title")}</h2>
          <p className="wh-lead">{t("menu.webHome.games.description")}</p>
          <div className="wh-pills" role="tablist" aria-label={t("menu.webHome.games.filterLabel")}>
            {FILTERS.map((level, index) => (
              <button
                key={level}
                id={`${idPrefix}-filter-${level}`}
                type="button"
                role="tab"
                aria-selected={filter === level}
                aria-controls={`${idPrefix}-track`}
                tabIndex={filter === level ? 0 : -1}
                onClick={() => setFilter(level)}
                onKeyDown={(event) => handleFilterKeyDown(event, index)}
              >
                {t(`menu.webHome.games.filters.${level}`)}
              </button>
            ))}
          </div>
        </header>
        <div className="wh-carousel">
          <button className="wh-carousel-arrow wh-carousel-arrow--previous" type="button" aria-label={t("menu.webHome.games.previous")} onClick={() => scrollByCards(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <div
            ref={trackRef}
            id={`${idPrefix}-track`}
            className="wh-game-track"
            role="tabpanel"
            aria-labelledby={`${idPrefix}-filter-${filter}`}
            tabIndex={0}
            onKeyDown={handleTrackKeyDown}
          >
            {isIndonesian && games.map((game, index) => (
              <a
                className="wh-game-card"
                key={game.href ?? game.title}
                href={game.href}
                hidden={filter !== "all" && game.level !== "all" && game.level !== filter}
              >
                <HomePreview title={game.title} variant="game" image={`/home/game-${GAME_IMAGE_NAMES[index]}.webp`} gameIndex={index} />
                <h3>{game.title}</h3>
                <p>{game.description}</p>
                <span className="wh-game-category">{t("menu.webHome.games.game2dLabel")}</span>
              </a>
            ))}
            {FILTERS.slice(1).map((level) => (
              <article
                key={`topic-${level}`}
                className="wh-game-card wh-game-card--hub"
                hidden={filter !== "all" && filter !== level}
              >
                <div className={`wh-topic-art wh-topic-art--${level}`} aria-hidden="true">{level.toUpperCase()}</div>
                <h3>{t(`menu.webHome.games.topicTitle.${level}`)}</h3>
                <p>{t(`menu.webHome.games.topicDescription.${level}`)}</p>
                <HomeLevelShortcuts path="numatik-gamez" levels={[level]} label={t("menu.webHome.games.gameByTopic")} />
              </article>
            ))}
          </div>
          <button className="wh-carousel-arrow wh-carousel-arrow--next" type="button" aria-label={t("menu.webHome.games.next")} onClick={() => scrollByCards(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>
  );
};

const GAME_IMAGE_NAMES = [
  "tetris",
  "turtle-run-math",
  "flappy-rocket",
  "snake-matematika",
  "meteor-pantul",
  "galaksi-tempur",
  "tembak-tank",
  "space-impact-math",
  "pacman-math",
  "pecah-jawaban",
  "zuma-math",
];

export default HomeGameCarousel;
