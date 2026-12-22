import { Capacitor } from "@capacitor/core";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  ArrowLeft,
  CircleHelp,
  Loader2,
  Megaphone,
  Menu,
  Search,
  X,
} from "lucide-react";
import Starfield, { StarfieldVisibilityContext } from "@/components/Starfield";
import MenuHeaderControls from "@/components/MenuHeaderControls";
import MenuSidebar from "@/components/MenuSidebar";
import ExitDialog from "@/components/ExitDialog";
import { MENU_ITEMS, MENU_SECTIONS, type MenuItemConfig } from "@/data/menuConfig";
import { MENU_ANNOUNCEMENTS } from "@/data/menuAnnouncements";
import WebMenuIntro from "@/components/menu/WebMenuIntro";
import WebMenuInfo from "@/components/menu/WebMenuInfo";
import { playPopSound } from "@/hooks/useAudio";
import { useResponsiveSidebarVisibility } from "@/hooks/useResponsiveSidebarVisibility";
import { hasSeenGuide, markGuideSeen } from "@/lib/guideVisit";
import { readRecentMenuPaths, recordRecentMenuPath } from "@/lib/menuRecent";
import { resolveJenjangPath } from "@/lib/resolveJenjangPath";
import { useJenjang } from "@/hooks/useJenjang";
import { useSound } from "@/contexts/SoundContext";

type DeepSearchItem = { path: string; title: string; content: string };

const normalizeBrandName = (text: string) => text.replace(/NUMATIK/gi, "Numatik");
const WEB_MENU_SECTION_LABELS: Record<string, string> = {
  learn: "Belajar",
  practice: "Latihan dan tes",
  tools: "Alat bantu",
};
const MENU_MATH_MARKS: Record<MenuItemConfig["key"], string> = {
  animatedBook: "π",
  academic: "√",
  examBrowser: "∠",
  gameArena: "×",
  teacherRoom: "x̄",
  kokurikuler: "∞",
  video: "ƒ",
  formula: "∑",
  practice: "+",
  questionBank: "≠",
  ujiMandiri: "✓",
  olympiad: "Δ",
  lkpd: "△",
  ai: "∫",
  calculator: "÷",
  fastCalc: "±",
  conversion: "↔",
  settings: "θ",
  donate: "+",
  biography: "x",
  gratitude: "★",
  reference: "π",
  about: "∞",
  kritikSaran: "?",
};

const formatMenuLabel = (label: string) => {
  if (/[А-ЯЁ]/.test(label) && label === label.toLocaleUpperCase("ru")) {
    return label.charAt(0) + label.slice(1).toLocaleLowerCase("ru");
  }
  if (!/[A-Za-z]/.test(label)) return label;
  const acronyms = new Set(["AI", "LKPD", "TKA", "UTBK", "SNBT", "PTN", "RPP", "SD", "SMP", "SMA"]);
  return label
    .toLowerCase()
    .replace(/\b([a-z])/g, (letter) => letter.toUpperCase())
    .replace(/\b[A-Za-z]+\b/g, (word) => {
      const upper = word.toUpperCase();
      return acronyms.has(upper) ? upper : word;
    });
};

let deepIndexCache: DeepSearchItem[] | null = null;
let deepIndexPromise: Promise<DeepSearchItem[]> | null = null;

function loadDeepSearchIndex(): Promise<DeepSearchItem[]> {
  if (deepIndexCache) return Promise.resolve(deepIndexCache);
  if (!deepIndexPromise) {
    deepIndexPromise = fetch("/search-index.json")
      .then((response) => response.ok ? response.json() : [])
      .then((data: DeepSearchItem[]) => {
        deepIndexCache = data;
        return data;
      })
      .catch(() => {
        deepIndexCache = [];
        return [];
      });
  }
  return deepIndexPromise;
}

function findMenuItem(path: string): MenuItemConfig | undefined {
  return MENU_ITEMS.find((item) => item.path === path);
}

const MenuPage = () => {
  const isNativeApp = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { soundOn } = useSound();
  const BrandHeading = isNativeApp ? "h1" : "div";
  const [searchQuery, setSearchQuery] = useState("");
  const [deepIndex, setDeepIndex] = useState<DeepSearchItem[] | null>(deepIndexCache);
  const [deepIndexLoading, setDeepIndexLoading] = useState(false);
  const [recentPaths, setRecentPaths] = useState(readRecentMenuPaths);
  const [guideSeen, setGuideSeen] = useState(hasSeenGuide);
  const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden);
  const [isSidebarVisible, setIsSidebarVisible] = useResponsiveSidebarVisibility();
  const [jenjang, setJenjang] = useJenjang();
  const isMenuItemDisabled = (_item: MenuItemConfig) => false;
  const soonLabel = t("menu.jenjang.soon");
  const getMenuItemLabel = (item: MenuItemConfig) =>
    item.key === "academic" && !isNativeApp
      ? t("menuItems.academic.webLabel")
      : item.key === "ujiMandiri" && jenjang === "sma"
      ? t("menu.ujiMandiriSma")
      : item.key === "questionBank" && jenjang === "sma"
        ? t("menu.questionBankSma")
      : t(`menuItems.${item.key}.label`);
  const getMenuItemDescription = (item: MenuItemConfig) =>
    item.key === "gameArena" && jenjang === "sma"
      ? t("menu.gameArenaSmaDesc")
      : t(`menuItems.${item.key}.desc`);
  const getSmaCardSwap = (item: MenuItemConfig): MenuItemConfig =>
    jenjang !== "sma"
      ? item
      : item.key === "lkpd"
        ? MENU_ITEMS.find((candidate) => candidate.key === "questionBank") ?? item
        : item.key === "kokurikuler"
          ? MENU_ITEMS.find((candidate) => candidate.key === "ujiMandiri") ?? item
          : item.key === "ujiMandiri"
            ? MENU_ITEMS.find((candidate) => candidate.key === "lkpd") ?? item
            : item.key === "questionBank"
              ? MENU_ITEMS.find((candidate) => candidate.key === "kokurikuler") ?? item
              : item;

  useEffect(() => {
    if (location.state?.showLearningWelcome !== true) return;
    toast.success(t("learningWelcome"));
    const path = isNativeApp
      ? location.pathname
      : `${location.pathname}${location.search}${location.hash}`;
    navigate(path, { replace: true, state: null });
  }, [isNativeApp, location.hash, location.pathname, location.search, location.state, navigate, t]);

  useEffect(() => {
    const updateVisibility = () => setIsPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim() || deepIndex) return;
    let cancelled = false;
    setDeepIndexLoading(true);
    loadDeepSearchIndex().then((data) => {
      if (!cancelled) {
        setDeepIndex(data);
        setDeepIndexLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [searchQuery, deepIndex]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredMenuItems = MENU_ITEMS.map(getSmaCardSwap).filter((item) => {
    if (!normalizedQuery) return true;
    const label = getMenuItemLabel(item).toLowerCase();
    const description = getMenuItemDescription(item).toLowerCase();
    return `${label} ${description}`.includes(normalizedQuery);
  });

  const filteredDeepResults = useMemo(() => {
    if (!normalizedQuery || !deepIndex) return [];
    return deepIndex
      .map((item) => {
        const titleLower = item.title.toLowerCase();
        const contentLower = item.content.toLowerCase();
        const titleHit = titleLower.includes(normalizedQuery);
        const pathHit = item.path.toLowerCase().includes(normalizedQuery);
        const contentIndex = contentLower.indexOf(normalizedQuery);
        if (!titleHit && !pathHit && contentIndex < 0) return null;
        const snippet = contentIndex >= 0
          ? item.content.slice(Math.max(0, contentIndex - 60), contentIndex + normalizedQuery.length + 100)
          : item.content.slice(0, 140);
        const rank = titleHit ? 0 : pathHit ? 1 : 2;
        return { ...item, snippet, rank };
      })
      .filter((item): item is DeepSearchItem & { snippet: string; rank: number } => Boolean(item))
      .sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title))
      .slice(0, 24);
  }, [normalizedQuery, deepIndex]);

  const recentItems = recentPaths
    .map(findMenuItem)
    .filter((item): item is MenuItemConfig => item !== undefined);

  const recordOpenPath = (path: string) => {
    const updatedPaths = recordRecentMenuPath(path, recentPaths);
    if (updatedPaths) setRecentPaths(updatedPaths);
    if (soundOn) {
      playPopSound();
      if ("vibrate" in navigator) navigator.vibrate(10);
    }
  };

  const handleOpenPath = (path: string, routeState?: { skipIntroAnimation?: boolean }) => {
    recordOpenPath(path);
    navigate(resolveJenjangPath(path, jenjang), routeState ? { state: routeState } : undefined);
  };

  const handleOpenItem = (item: MenuItemConfig) => handleOpenPath(item.path);
  const handleRecordMenuItem = (item: MenuItemConfig) => recordOpenPath(item.path);

  const handleOpenGuide = () => {
    markGuideSeen();
    setGuideSeen(true);
    handleOpenPath("/petunjuk");
  };

  const renderFirstVisitAnnouncement = () => (
    <aside className="menu-announcement menu-first-visit" role="status">
      <CircleHelp aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span className="menu-first-visit-text">{t("menu.newUserGuideAnnouncement")}</span>
      <button
        type="button"
        onClick={handleOpenGuide}
        className="menu-first-visit-action menu-focusable"
      >
        {t("menu.viewGuide")}
      </button>
    </aside>
  );

  const renderDesktopAnnouncement = () => {
    if (!guideSeen) return renderFirstVisitAnnouncement();

    const announcement = MENU_ANNOUNCEMENTS[0];
    if (!announcement) return null;

    return (
      <aside className="menu-announcement" role="status">
        <Megaphone aria-hidden="true" className="h-4 w-4 shrink-0" />
        <p>{t(announcement.messageKey)}</p>
      </aside>
    );
  };

  const JenjangIcon = ({ level }: { level: "sd" | "smp" | "sma" }) => {
    if (level === "sd") {
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="10" r="5.5" />
          <rect x="18" y="4.5" width="10" height="10" rx="2" />
          <path d="M16 18l7.5 10h-15z" />
        </svg>
      );
    }
    if (level === "smp") {
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 25a13 13 0 0 1 26 0z" />
          <path d="M16 25V12" />
          <path d="M16 25l8-9" />
        </svg>
      );
    }
    return (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 6H9l9 10-9 10h15" />
      </svg>
    );
  };

  const renderJenjangPicker = () => (
    <section className="jenjang-picker" aria-labelledby="jenjang-picker-title">
      <p className="jenjang-picker-eyebrow">{t("menu.jenjang.eyebrow")}</p>
      <h2 id="jenjang-picker-title" className="jenjang-picker-title">{t("menu.jenjang.title")}</h2>
      <div className="jenjang-picker-grid">
        {(["sd", "smp", "sma"] as const).map((level) => {
          const selected = jenjang === level;
          return (
            <button
              key={level}
              type="button"
              className={`jenjang-choice lv-${level}${selected ? " is-selected" : ""}`}
              aria-pressed={selected}
              onClick={() => {
                setJenjang(level);
              }}
            >
              <span className={`jenjang-choice-radio${selected ? " is-selected" : ""}`} aria-hidden="true">
                {selected && <span className="jenjang-choice-check">✓</span>}
              </span>
              <span className="jenjang-choice-icon"><JenjangIcon level={level} /></span>
              <span className="jenjang-choice-name">{level.toUpperCase()}</span>
              <span className="jenjang-choice-tagline">{t(`menu.jenjang.tagline.${level}`)}</span>
              <span className="jenjang-choice-grades">{t(`menu.jenjang.grades.${level}`)}</span>
            </button>
          );
        })}
      </div>
      <p className="jenjang-picker-info">
        <span aria-hidden="true" className="jenjang-picker-info-icon">✓</span>
        <span>{t("menu.jenjang.info", { level: jenjang.toUpperCase() })}</span>
      </p>
    </section>
  );

  const handleHomeClick = () => {
    setSearchQuery("");
    document.getElementById("menu-mobile-main")?.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("menu-desktop-content")?.scrollTo({ top: 0, behavior: "smooth" });
    const persistentLandscapeSidebar = window.matchMedia(
      "(orientation: landscape) and (max-height: 800px) and (hover: none) and (pointer: coarse)",
    ).matches;
    if (!persistentLandscapeSidebar && window.matchMedia("(max-width: 1023px), (hover: none)").matches) {
      setIsSidebarVisible(false);
    }
  };

  const renderRecentItems = () => recentItems.length > 0 && (
    <div className="menu-recent-strip" aria-label={t("menu.lastOpened")}>
      <span className="menu-recent-label">{t("menu.lastOpened")}</span>
      {recentItems.map((item) => {
        const label = normalizeBrandName(getMenuItemLabel(item));
        const disabled = isMenuItemDisabled(item);
        const accessibleLabel = disabled ? `${label}. ${soonLabel}.` : label;
        const formattedLabel = formatMenuLabel(getMenuItemLabel(item));
        const visibleLabel = disabled ? `${soonLabel} · ${formattedLabel}` : formattedLabel;
        return isNativeApp || disabled ? (
          <button
            key={item.path}
            type="button"
            disabled={disabled}
            onClick={() => handleOpenItem(item)}
            className={`menu-recent-chip menu-focusable${disabled ? " is-disabled" : ""}`}
            aria-label={accessibleLabel}
            title={accessibleLabel}
          >
            {visibleLabel}
          </button>
        ) : (
          <Link
            key={item.path}
            to={resolveJenjangPath(item.path, jenjang)}
            onClick={() => recordOpenPath(item.path)}
            className="menu-recent-chip menu-focusable"
            aria-label={label}
            title={label}
          >
            {formatMenuLabel(getMenuItemLabel(item))}
          </Link>
        );
      })}
    </div>
  );

  const renderExpandedCard = (item: MenuItemConfig, desktop = false) => {
    const Icon = item.icon;
    const feedbackCardClass = item.key === "kritikSaran" && !desktop ? " menu-feedback-card" : "";
    const label = normalizeBrandName(getMenuItemLabel(item));
    const disabled = isMenuItemDisabled(item);
    const accessibleLabel = disabled ? `${label}. ${soonLabel}.` : label;
    const className = `menu-card menu-focusable menu-expanded-card${desktop ? " menu-expanded-card-desktop" : ""}${feedbackCardClass}${disabled ? " is-disabled" : ""}`;
    const content = (
      <>
        <span className="menu-card-icon-box">
          <Icon aria-hidden="true" className="menu-card-icon" />
        </span>
        <span className="menu-expanded-copy">
          <span className="menu-card-title menu-expanded-title">{formatMenuLabel(getMenuItemLabel(item))}</span>
          <span className="menu-card-description menu-expanded-description" title={desktop ? normalizeBrandName(getMenuItemDescription(item)) : undefined}>
            {normalizeBrandName(getMenuItemDescription(item))}
          </span>
          {disabled && <span className="menu-disabled-label">{soonLabel}</span>}
        </span>
      </>
    );
    return isNativeApp || disabled ? (
      <button key={item.path} type="button" disabled={disabled} onClick={() => handleOpenItem(item)} aria-label={accessibleLabel} className={className}>
        {content}
      </button>
    ) : (
      <Link key={item.path} to={resolveJenjangPath(item.path, jenjang)} onClick={() => recordOpenPath(item.path)} aria-label={label} className={className}>
        {content}
      </Link>
    );
  };

  const renderPrimaryMenu = () => (
    <div className="menu-primary-home">
      {MENU_SECTIONS.map((section) => {
        const sectionItems = MENU_ITEMS
          .filter((item) => item.group === section.group)
          .map(getSmaCardSwap);
        const sectionLabel =
          !isNativeApp && i18n.resolvedLanguage?.startsWith("id")
            ? WEB_MENU_SECTION_LABELS[section.group] ?? t(section.labelKey)
            : t(section.labelKey);
        return (
          <section key={section.group} className={`menu-primary-section menu-section-${section.group}`}>
            <h2 className="menu-section-title">{sectionLabel}</h2>
            <div className="menu-app-grid">
              {sectionItems.map((item) => {
                const Icon = item.icon;
                const label = normalizeBrandName(getMenuItemLabel(item));
                const disabled = isMenuItemDisabled(item);
                const accessibleLabel = disabled ? `${label}. ${soonLabel}.` : label;
                const content = (
                  <>
                    {(section.group === "learn" || section.group === "practice") && (
                      <span className="menu-level-pill">
                        {jenjang.toUpperCase()}
                      </span>
                    )}
                    {!isNativeApp && (
                      <span className="menu-app-math-mark" aria-hidden="true">
                        {MENU_MATH_MARKS[item.key]}
                      </span>
                    )}
                    <span className="menu-app-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="menu-app-copy">
                      <span className="menu-app-title">
                        {item.key === "academic" ? (
                          <span className="menu-academic-label">
                            <span className="menu-academic-label-full">
                              {formatMenuLabel(getMenuItemLabel(item))}
                            </span>
                            <span className="menu-academic-label-short">
                              {formatMenuLabel(
                                isNativeApp ? t("menu.academic") : t("menuItems.academic.webLabel"),
                              )}
                            </span>
                          </span>
                        ) : formatMenuLabel(getMenuItemLabel(item))}
                      </span>
                      <span className="menu-app-description">
                        {normalizeBrandName(getMenuItemDescription(item))}
                      </span>
                      {disabled && <span className="menu-disabled-label">{soonLabel}</span>}
                    </span>
                  </>
                );
                return isNativeApp || disabled ? (
                  <button
                    key={item.path}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleOpenItem(item)}
                    aria-label={accessibleLabel}
                    className={`menu-card menu-focusable menu-app-card${disabled ? " is-disabled" : ""}`}
                  >
                    {content}
                  </button>
                ) : (
                  <Link
                    key={item.path}
                    to={resolveJenjangPath(item.path, jenjang)}
                    onClick={() => recordOpenPath(item.path)}
                    aria-label={label}
                    className="menu-card menu-focusable menu-app-card"
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );

  const renderSearchResults = (desktop = false) => (
    <div className="menu-search-results">
      {normalizedQuery && deepIndexLoading && filteredDeepResults.length === 0 && (
        <div className="menu-search-status" role="status">
          <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
          <span>{t("menu.deepSearchLoading")}</span>
        </div>
      )}

      {filteredDeepResults.length > 0 && (
        <section className="menu-deep-results">
          <h2 className="menu-section-title">
            {t("menu.deepSearchTitle")} ({filteredDeepResults.length}{filteredDeepResults.length === 24 ? "+" : ""})
          </h2>
          <div className="menu-deep-result-list">
            {filteredDeepResults.map((result) => {
              const content = (
                <>
                  <span className="menu-deep-result-copy">
                    <span className="menu-card-title menu-deep-result-title">{normalizeBrandName(result.title)}</span>
                    <span className="menu-card-description menu-deep-result-snippet">{normalizeBrandName(result.snippet)}</span>
                  </span>
                  <span className="menu-muted shrink-0 text-xs">{t("menu.open")}</span>
                </>
              );
              return isNativeApp ? (
                <button
                  key={result.path}
                  type="button"
                  onClick={() => handleOpenPath(result.path)}
                  className="menu-deep-result menu-focusable"
                >
                  {content}
                </button>
              ) : (
                <Link
                  key={result.path}
                  to={resolveJenjangPath(result.path, jenjang)}
                  onClick={() => recordOpenPath(result.path)}
                  className="menu-deep-result menu-focusable"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {filteredMenuItems.length > 0 && (
        <section className="menu-search-menu-results">
          <h2 className="menu-section-title">{t("menu.matchingMenuItems")}</h2>
          <div className={desktop ? "menu-expanded-grid menu-search-card-grid" : "menu-search-card-grid"}>
            {filteredMenuItems.map((item) => renderExpandedCard(item, desktop))}
          </div>
        </section>
      )}

      {filteredMenuItems.length === 0 && filteredDeepResults.length === 0 && !deepIndexLoading && (
        <div className="menu-empty-state">
          <Search aria-hidden="true" className="menu-card-icon h-8 w-8" />
          <p className="menu-card-title">{t("menu.noSearchResults")}</p>
          <p className="menu-card-description">{t("menu.tryDifferentQuery")}</p>
        </div>
      )}
    </div>
  );

  return (
    <div className={`menu-page menu-app-root lv-${jenjang}${isNativeApp ? "" : " menu-web"}`} data-tab-active={isPageVisible}>
      <StarfieldVisibilityContext.Provider value={isPageVisible}>
        <Starfield />
      </StarfieldVisibilityContext.Provider>
      {isSidebarVisible && (
        <div className="menu-mobile-sidebar-layer">
          <button
            type="button"
            aria-label={t("menu.hideSidebar")}
            onClick={() => setIsSidebarVisible(false)}
            className="menu-mobile-sidebar-backdrop"
          />
          <MenuSidebar
            onOpenItem={isNativeApp ? handleOpenItem : handleRecordMenuItem}
            onBrandClick={() => navigate("/")}
            onHomeClick={handleHomeClick}
            onToggleVisibility={() => setIsSidebarVisible(false)}
            isVisible
          />
        </div>
      )}
      <div className="menu-mobile-layout">
        <header className={`menu-mobile-header${isSidebarVisible ? "" : " has-sidebar-trigger"}`}>
          {!isSidebarVisible && (
            <button
              type="button"
              onClick={() => setIsSidebarVisible(true)}
              aria-label={t("menu.showSidebar")}
              title={t("menu.showSidebar")}
              aria-expanded={false}
              className="menu-sidebar-toggle menu-mobile-sidebar-trigger menu-focusable"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          )}
          <div className="menu-brand menu-mobile-brand-row">
            <div className="menu-mobile-brand-copy">
              <BrandHeading className="menu-page-title menu-brand-title">
                {isNativeApp ? (
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    aria-label={t("nav.backToHome")}
                    className="menu-brand-home-button menu-focusable"
                  >
                    NUMATIK
                  </button>
                ) : (
                  <Link to="/" aria-label={t("nav.backToHome")} className="menu-brand-home-button menu-focusable">
                    NUMATIK
                  </Link>
                )}
              </BrandHeading>
              {isNativeApp && (
                <button
                  type="button"
                  onClick={() => handleOpenPath("/")}
                  aria-label={t("nav.backToHome")}
                  className="menu-mobile-home-return menu-focusable"
                >
                  <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{t("nav.backToHome")}</span>
                </button>
              )}
            </div>
          </div>
          <div className="menu-mobile-header-actions">
            <MenuHeaderControls showHomeButton={isNativeApp} />
            {isNativeApp && <ExitDialog className="menu-control-button menu-mobile-exit-button" />}
          </div>
        </header>

        <main id="menu-mobile-main" className="menu-mobile-main">
          {!isNativeApp && <WebMenuIntro />}
          <div className="menu-search-box">
            <Search aria-hidden="true" className="menu-search-icon" />
            <label htmlFor="mobile-menu-search" className="sr-only">{t("menu.searchAriaLabel")}</label>
            <input
              id="mobile-menu-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t("menu.searchPlaceholder")}
              className="menu-search-field menu-search-input menu-focusable"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label={t("menu.clearSearch")}
                title={t("menu.clearSearch")}
                onClick={() => setSearchQuery("")}
                className="menu-search-clear menu-focusable"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>

          {guideSeen && renderRecentItems()}
          {!normalizedQuery && renderJenjangPicker()}

          <div className={`menu-mobile-content${normalizedQuery ? " menu-mobile-search-content" : ""}`}>
            {normalizedQuery
              ? renderSearchResults()
              : renderPrimaryMenu()}
            {!isNativeApp && !normalizedQuery && <WebMenuInfo />}
          </div>
        </main>

      </div>

      <div className={`menu-desktop-layout${isSidebarVisible ? "" : " is-sidebar-hidden"}`}>
        <MenuSidebar
          onOpenItem={isNativeApp ? handleOpenItem : handleRecordMenuItem}
          onBrandClick={() => navigate("/")}
          onHomeClick={handleHomeClick}
          onToggleVisibility={() => setIsSidebarVisible(false)}
          isVisible={isSidebarVisible}
        />

        <main className="menu-desktop-main">
          <header className="menu-desktop-header">
            <div className="menu-landscape-brand">
              <BrandHeading className="menu-page-title menu-brand-title">
                {isNativeApp ? (
                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    aria-label={t("nav.backToHome")}
                    className="menu-brand-home-button menu-focusable"
                  >
                    NUMATIK
                  </button>
                ) : (
                  <Link to="/" aria-label={t("nav.backToHome")} className="menu-brand-home-button menu-focusable">
                    NUMATIK
                  </Link>
                )}
              </BrandHeading>
            </div>
            {!isSidebarVisible && !isNativeApp && (
              <button
                type="button"
                onClick={() => setIsSidebarVisible(true)}
                aria-label={t("menu.showSidebar")}
                aria-expanded={false}
                title={t("menu.showSidebar")}
                className="menu-sidebar-toggle menu-desktop-sidebar-trigger menu-focusable"
              >
                <Menu aria-hidden="true" className="h-5 w-5" />
              </button>
            )}
            <MenuHeaderControls showHomeButton={isNativeApp} />
            {isNativeApp && (
              <button
                type="button"
                onClick={() => { playPopSound(); navigate("/"); }}
                aria-label={t("nav.backToHome")}
                title={t("nav.backToHome")}
                className="menu-control-button menu-focusable menu-landscape-exit"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            )}
          </header>

          <div id="menu-desktop-content" className={`menu-desktop-content${normalizedQuery ? " menu-desktop-search-content" : ""}`}>
            {!isNativeApp && <WebMenuIntro />}
            <div className="menu-desktop-search-row">
              {!isSidebarVisible && isNativeApp && (
                <button
                  type="button"
                  onClick={() => setIsSidebarVisible(true)}
                  aria-label={t("menu.showSidebar")}
                  aria-expanded={isSidebarVisible}
                  title={t("menu.showSidebar")}
                  className="menu-sidebar-toggle menu-focusable"
                >
                  <Menu aria-hidden="true" className="h-5 w-5" />
                </button>
              )}
              <div className="menu-search-box">
                <Search aria-hidden="true" className="menu-search-icon" />
                <label htmlFor="desktop-menu-search" className="sr-only">{t("menu.searchAriaLabel")}</label>
                <input
                  id="desktop-menu-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder={t("menu.searchPlaceholder")}
                  className="menu-search-field menu-search-input menu-focusable"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label={t("menu.clearSearch")}
                    title={t("menu.clearSearch")}
                    onClick={() => setSearchQuery("")}
                    className="menu-search-clear menu-focusable"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
            {renderRecentItems()}
            {renderDesktopAnnouncement()}
            {!normalizedQuery && renderJenjangPicker()}
            {normalizedQuery
              ? renderSearchResults(true)
              : renderPrimaryMenu()}
            {!isNativeApp && !normalizedQuery && <WebMenuInfo />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MenuPage;
