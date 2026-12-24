import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MeteorShootingGame, { type QuizQuestion } from "@/components/MeteorShootingGame";
import HomeGameCarousel from "./HomeGameCarousel";
import HomeLevelShortcuts from "./HomeLevelShortcuts";
import HomePreview from "./HomePreview";
import type { HomeGameItem, HomeLevel, HomeLinkItem } from "./homeTypes";

interface HomeLevelSectionProps {
  items: HomeLinkItem[];
  description: string;
  isIndonesian: boolean;
}

const LEVELS: HomeLevel[] = ["sd", "smp", "sma"];
const meteorPreviewQuestions: QuizQuestion[] = [
  {
    question: "Berapakah hasil dari −7 + 12?",
    options: ["3", "5", "7"],
    correctIndex: 1,
  },
];

const HomeMeteorPreview = () => {
  const previewRef = useRef<HTMLDivElement>(null);
  const [shouldMountGame, setShouldMountGame] = useState(false);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview || !("IntersectionObserver" in window)) {
      setShouldMountGame(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldMountGame(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(preview);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={previewRef}
      className="wh-meteor-preview seo-game-preview"
      role="region"
      aria-label="Pratinjau Pesawat Tembak Meteor dengan satu soal penjumlahan bilangan bulat."
    >
      {shouldMountGame && (
        <MeteorShootingGame
          questions={meteorPreviewQuestions}
          topicLabel="Bab 1 · Penjumlahan Bilangan Bulat"
          backPath="/menu"
          previewMode
        />
      )}
    </div>
  );
};

export const HomeLevelSection = ({ items, description, isIndonesian }: HomeLevelSectionProps) => {
  const { t } = useTranslation();
  const idPrefix = useId().replaceAll(":", "");
  const [active, setActive] = useState<HomeLevel>("smp");

  const selectTab = (next: HomeLevel) => setActive(next);
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const index = event.key === "Home"
      ? 0
      : event.key === "End"
        ? LEVELS.length - 1
        : (currentIndex + (event.key === "ArrowRight" ? 1 : LEVELS.length - 1)) % LEVELS.length;
    selectTab(LEVELS[index]);
    document.getElementById(`${idPrefix}-level-tab-${LEVELS[index]}`)?.focus();
  };

  return (
    <section className="wh-band" aria-labelledby={`${idPrefix}-level-heading`}>
      <div className="wh-container wh-center">
        <p className="wh-eyebrow">{t("menu.webHome.levels.eyebrow")}</p>
        <h2 id={`${idPrefix}-level-heading`} className="wh-title">{t("menu.webHome.levels.title")}</h2>
        <p className="wh-lead">{isIndonesian ? description : t("menu.webHome.levels.description")}</p>
        <div className="wh-level-tabs" role="tablist" aria-label={t("menu.webHome.levels.tabLabel")}>
          {LEVELS.map((level, index) => (
            <button
              key={level}
              id={`${idPrefix}-level-tab-${level}`}
              type="button"
              role="tab"
              aria-selected={active === level}
              aria-controls={`${idPrefix}-level-panel-${level}`}
              tabIndex={active === level ? 0 : -1}
              onClick={() => selectTab(level)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {level.toUpperCase()}
            </button>
          ))}
        </div>
        {LEVELS.map((level) => {
          const item = items.find(({ href }) => href?.endsWith(`/${level}`));
          return (
            <div
              key={level}
              id={`${idPrefix}-level-panel-${level}`}
              className="wh-level-panel"
              role="tabpanel"
              aria-labelledby={`${idPrefix}-level-tab-${level}`}
              tabIndex={0}
              hidden={active !== level}
            >
              <span className={`wh-level-display wh-level-display--${level}`}>{level.toUpperCase()}</span>
              <h3>{isIndonesian && item ? item.title : t(`menu.webHome.levels.panelTitle.${level}`)}</h3>
              <p>{isIndonesian && item ? item.description : t(`menu.webHome.levels.panelDescription.${level}`)}</p>
              <Link className={`wh-button wh-button--${level}`} to={item?.href ?? `/materi/${level}`}>
                {t(`menu.webHome.levels.button.${level}`)}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
};

interface HomeFeaturedMenusProps {
  descriptions: Record<string, string>;
  isIndonesian: boolean;
}

export const HomeFeaturedMenus = ({ descriptions, isIndonesian }: HomeFeaturedMenusProps) => {
  const { t } = useTranslation();
  const headingId = useId();
  const menus = [
    { key: "tka", path: "tka", levels: LEVELS },
    { key: "olympiad", path: "olimpiade", levels: LEVELS },
    { key: "utbk", path: "intensif-utbk-snbt", levels: ["sma"] as HomeLevel[] },
    { key: "independent", path: "persiapan-ujian-mandiri-ptn", levels: ["sma"] as HomeLevel[] },
  ];
  const menuIcons: Record<string, string> = {
    tka: "△",
    olympiad: "★",
    utbk: "∑",
    independent: "✓",
  };
  const menuIconClasses: Record<string, string> = {
    tka: "3",
    olympiad: "0",
    utbk: "1",
    independent: "2",
  };

  return (
    <section className="wh-band wh-featured-band--transparent" aria-labelledby={headingId}>
      <div className="wh-container">
        <header className="wh-center">
          <p className="wh-eyebrow">{t("menu.webHome.featured.eyebrow")}</p>
          <h2 id={headingId} className="wh-title">{t("menu.webHome.featured.title")}</h2>
          <p className="wh-lead">{t("menu.webHome.featured.description")}</p>
        </header>
        <div className="wh-featured-grid">
          {menus.map(({ key, path, levels }) => (
            <article className="wh-featured-card" key={key}>
              <span className={`wh-featured-icon wh-featured-icon--${menuIconClasses[key]}`} aria-hidden="true">{menuIcons[key]}</span>
              <h3>{t(`menu.webHome.featured.items.${key}.title`)}</h3>
              <p>{isIndonesian ? descriptions[key] : t(`menu.webHome.featured.items.${key}.description`)}</p>
              <HomeLevelShortcuts path={path} levels={levels} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

interface HomeFunGamesProps {
  games3d: HomeGameItem[];
  games2d: HomeGameItem[];
  isIndonesian: boolean;
}

export const HomeFunGames = ({ games3d, games2d, isIndonesian }: HomeFunGamesProps) => {
  const { t } = useTranslation();
  const headingId = useId();
  const game3dHeadingId = useId();
  const game2dHeadingId = useId();
  const listHeadingId = useId();

  return (
    <section className="wh-band wh-fun-games-band" aria-labelledby={headingId}>
      <div className="wh-container">
        <HomeGameCarousel games={games2d} isIndonesian={isIndonesian} />

        <header className="wh-center wh-fun-games-heading">
          <p className="wh-eyebrow wh-eyebrow--frame">{t("menu.webHome.games.funEyebrow")}</p>
          <h2 id={headingId} className="wh-title">{t("menu.webHome.games.funTitle")}</h2>
          <p className="wh-lead">{t("menu.webHome.games.funDescription")}</p>
        </header>

        <section className="wh-game-type" aria-labelledby={game3dHeadingId}>
          <h3 id={game3dHeadingId} className="wh-title wh-game-type-title">{t("menu.webHome.games.game3dTitle")}</h3>
          <div className="wh-feature-row wh-feature-row--alternate wh-fun-games-row">
            <div className="wh-feature-visual">
              <div className="wh-game-stack wh-game-stack--3d" aria-hidden="true">
                {[1, 2, 3, 4].map((placeholder) => (
                  <div
                    className={`wh-game-stack-card wh-game-stack-card--3d-empty wh-game-stack-card--3d-empty-${placeholder}`}
                    key={`empty-${placeholder}`}
                  >
                    <div className="wh-game-stack-empty" />
                  </div>
                ))}
                {games3d.map((game, index) => (
                  <div className={`wh-game-stack-card wh-game-stack-card--${index + 1}`} key={game.href ?? game.title}>
                    <div className="wh-preview-bar wh-game-stack-title">
                      <i />
                      <i />
                      <i />
                      <span>{game.title}</span>
                    </div>
                    <div className="wh-game-stack-image-frame">
                      <HomePreview title={game.title} variant="game" image={game.image} gameIndex={index + 1} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="wh-feature-copy">
              <div className="wh-game-link-grid wh-game-link-grid--3d">
                {games3d.map((game) => (
                  <a key={game.href ?? game.title} href={game.href}>
                    <strong>{game.title}</strong>
                    <span>{game.description}</span>
                    <span className="wh-game-category">{t("menu.webHome.games.game3dTitle")}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="wh-game-type wh-game-type--2d" aria-labelledby={game2dHeadingId}>
          <h3 id={game2dHeadingId} className="wh-title wh-game-type-title">{t("menu.webHome.games.game2dTitle")}</h3>
          <HomeMeteorPreview />
          <div className="wh-feature-row wh-game2d-row">
            <div className="wh-feature-visual">
              <div className="wh-game-stack wh-game-stack--2d" role="img" aria-label={t("menu.webHome.games.stackLabel")}>
                {[
                  { title: "Galaksi Tempur", gameIndex: 5 },
                  { title: "Flappy Rocket", image: "/home/game-flappy-rocket.webp", gameIndex: 2 },
                  { title: "Snake Matematika", image: "/home/game-snake-matematika.webp", gameIndex: 3 },
                  { title: "Tembak Tank", image: "/home/game-tembak-tank.webp", gameIndex: 6 },
                ].map(({ title, image, gameIndex }, index) => (
                  <div className={`wh-game-stack-card wh-game-stack-card--${index + 1}`} key={title}>
                    <HomePreview title={title} variant="game" image={image} gameIndex={gameIndex} />
                  </div>
                ))}
              </div>
            </div>
            <div className="wh-feature-copy wh-game2d-copy">
              <header className="wh-game-list-heading wh-game-list-heading--side">
                <h4 id={listHeadingId} className="wh-title">{t("menu.webHome.games.all2dTitle")}</h4>
                <p className="wh-lead">{t("menu.webHome.games.all2dDescription")}</p>
              </header>
              <div className="wh-game-link-grid wh-game-link-grid--2d">
                {games2d.map((game) => (
                  <a key={game.href ?? game.title} href={game.href}>
                    <strong>{game.title}</strong>
                    <span>{game.description}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

interface HomeSeoCardsProps {
  popular: HomeLinkItem[];
  features: HomeLinkItem[];
  guides: HomeLinkItem[];
  steps: HomeLinkItem[];
  isIndonesian: boolean;
}

const HomeSeoCardGroup = ({
  title,
  description,
  items,
  className = "",
}: {
  title: string;
  description?: string;
  items: HomeLinkItem[];
  className?: string;
}) => (
  <section className={`wh-seo-group ${className}`}>
    <h2>{title}</h2>
    {description && <p className="wh-seo-description">{description}</p>}
    <div className="wh-seo-chip-grid">
      {items.map(({ title: itemTitle, href, description: itemDescription }) => href
        ? (
          <Link key={href} to={href}>
            <strong>{itemTitle}</strong>
            <span>{itemDescription}</span>
          </Link>
        )
        : (
          <article key={itemTitle}>
            <strong>{itemTitle}</strong>
            <span>{itemDescription}</span>
          </article>
        ))}
    </div>
  </section>
);

export const HomeSeoCards = ({ popular, features, guides, steps, isIndonesian }: HomeSeoCardsProps) => {
  const { t } = useTranslation();
  const localizedSteps = isIndonesian ? steps : [
    { title: t("menu.webHome.steps.items.topic.title"), description: t("menu.webHome.steps.items.topic.description") },
    { title: t("menu.webHome.steps.items.concept.title"), description: t("menu.webHome.steps.items.concept.description") },
    { title: t("menu.webHome.steps.items.practice.title"), description: t("menu.webHome.steps.items.practice.description") },
    { title: t("menu.webHome.steps.items.review.title"), description: t("menu.webHome.steps.items.review.description") },
  ];

  return (
    <section className="wh-band" aria-label={t("menu.webHome.guidesLabel")}>
      <div className="wh-container">
        {isIndonesian && (
          <>
            <HomeSeoCardGroup title={t("menu.webHome.guides.popularTitle")} items={popular} className="wh-popular-guides" />
            <HomeSeoCardGroup title={t("menu.webHome.guides.featuresTitle")} items={features} className="wh-main-features" />
            <HomeSeoCardGroup title={t("menu.webHome.guides.completeTitle")} items={guides} className="wh-complete-guides" />
          </>
        )}
        <div className="wh-recommended">
          <header className="wh-center">
            <h2 className="wh-title">{t("menu.webHome.steps.title")}</h2>
            {isIndonesian && <p className="wh-lead">{t("menu.webHome.steps.description")}</p>}
          </header>
          <ol className="wh-step-grid">
            {localizedSteps.map(({ title, description }, index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{title.replace(/^\d+\.\s*/, "")}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
