import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import MeteorShootingGame, { type QuizQuestion } from "@/components/MeteorShootingGame";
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
    { key: "olympiad", path: "olimpiade", levels: LEVELS },
    { key: "utbk", path: "intensif-utbk-snbt", levels: ["sma"] as HomeLevel[] },
    { key: "independent", path: "persiapan-ujian-mandiri-ptn", levels: ["sma"] as HomeLevel[] },
    { key: "tka", path: "tka", levels: LEVELS },
  ];

  return (
    <section className="wh-band" aria-labelledby={headingId}>
      <div className="wh-container">
        <header className="wh-center">
          <p className="wh-eyebrow">{t("menu.webHome.featured.eyebrow")}</p>
          <h2 id={headingId} className="wh-title">{t("menu.webHome.featured.title")}</h2>
          <p className="wh-lead">{t("menu.webHome.featured.description")}</p>
        </header>
        <div className="wh-featured-grid">
          {menus.map(({ key, path, levels }, index) => (
            <article className="wh-featured-card" key={key}>
              <span className={`wh-featured-icon wh-featured-icon--${index}`} aria-hidden="true">{["★", "∑", "✓", "△"][index]}</span>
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
  games: HomeGameItem[];
}

export const HomeFunGames = ({ games }: HomeFunGamesProps) => {
  const { t } = useTranslation();
  const headingId = useId();
  const listHeadingId = useId();

  return (
    <section className="wh-band wh-band--alt" aria-labelledby={headingId}>
      <div className="wh-container">
        <div className="wh-feature-row wh-feature-row--alternate wh-fun-games-row">
          <div className="wh-feature-visual">
            <div className="wh-game-stack" role="img" aria-label={t("menu.webHome.games.stackLabel")}>
              {[
                { title: "Tetris", image: "/home/game-tetris.webp" },
                { title: "Flappy Rocket", image: "/home/game-flappy-rocket.webp" },
                { title: "Snake Matematika", image: "/home/game-snake-matematika.webp" },
                { title: "Tembak Tank", image: "/home/game-tembak-tank.webp" },
              ].map(({ title, image }, index) => (
                <div className={`wh-game-stack-card wh-game-stack-card--${index + 1}`} key={title}>
                  <HomePreview title={title} variant="game" image={image} gameIndex={index} />
                </div>
              ))}
            </div>
          </div>
          <div className="wh-feature-copy">
            <p className="wh-eyebrow wh-eyebrow--frame">{t("menu.webHome.games.funEyebrow")}</p>
            <h2 id={headingId} className="wh-title">{t("menu.webHome.games.funTitle")}</h2>
            <p className="wh-lead">{t("menu.webHome.games.funDescription")}</p>
            <div className="wh-actions">
              <a className="wh-button wh-button--sma" href="/smp/numatik-gamez">{t("menu.webHome.games.playNow")}</a>
            </div>
            <HomeLevelShortcuts path="numatik-gamez" label={t("menu.webHome.games.gameByTopic")} />
          </div>
        </div>
        <header className="wh-center wh-game-list-heading">
          <h2 id={listHeadingId} className="wh-title">{t("menu.webHome.games.all2dTitle")}</h2>
          <p className="wh-lead">{t("menu.webHome.games.all2dDescription")}</p>
        </header>
        <HomeMeteorPreview />
        <div className="wh-game-link-grid">
          {games.map((game) => (
            <a key={game.href ?? game.title} href={game.href}>
              <strong>{game.title}</strong>
              <span>{game.description}</span>
            </a>
          ))}
        </div>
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
