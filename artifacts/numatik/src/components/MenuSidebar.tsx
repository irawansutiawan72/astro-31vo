import { Capacitor } from "@capacitor/core";
import { Fragment } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CircleHelp, Heart, Home, Menu } from "lucide-react";
import { MENU_ITEMS, type MenuItemConfig } from "@/data/menuConfig";
import { markGuideSeen } from "@/lib/guideVisit";
import { resolveJenjangPath } from "@/lib/resolveJenjangPath";
import { useJenjang } from "@/hooks/useJenjang";

type MenuSidebarProps = {
  activePath?: string;
  onBrandClick: () => void;
  onHomeClick: () => void;
  onOpenItem?: (item: MenuItemConfig) => void;
  onToggleVisibility?: () => void;
  isVisible?: boolean;
};

const DONATION_ITEM = MENU_ITEMS.find((item) => item.key === "donate");

const normalizeMenuLabel = (label: string, language: string) => {
  if (label !== label.toLocaleUpperCase(language)) return label;
  const [first, ...rest] = Array.from(label);
  return first ? first.toLocaleUpperCase(language) + rest.join("").toLocaleLowerCase(language) : label;
};

const MenuSidebar = ({
  activePath,
  onBrandClick,
  onHomeClick,
  onOpenItem,
  onToggleVisibility,
  isVisible = true,
}: MenuSidebarProps) => {
  const isNativeApp = Capacitor.isNativePlatform();
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [jenjang] = useJenjang();
  const getSidebarItemLabel = (item: MenuItemConfig) =>
    item.key === "ujiMandiri" && jenjang === "sma"
      ? t("menu.ujiMandiriSma")
      : item.key === "questionBank" && jenjang === "sma"
        ? t("menu.questionBankSma")
      : t(`menuItems.${item.key}.label`);
  const homePath = isNativeApp ? "/menu" : "/";

  const openItem = (item: MenuItemConfig) => {
    if (onOpenItem) onOpenItem(item);
    else if (isNativeApp) navigate(resolveJenjangPath(item.path, jenjang));
  };

  return (
    <aside className={`menu-sidebar${isVisible ? "" : " is-hidden"}`}>
      <div className="menu-sidebar-brand">
        <div className="menu-sidebar-brand-heading">
          {isNativeApp ? (
            <h1 className="menu-page-title menu-brand-title">
              <button
                type="button"
                onClick={onBrandClick}
                aria-label={t("nav.backToHome")}
                className="menu-brand-home-button menu-focusable"
              >
                NUMATIK
              </button>
            </h1>
          ) : (
            <div className="menu-page-title menu-brand-title">
              <Link to="/" aria-label={t("nav.backToHome")} className="menu-brand-home-button menu-focusable">
                NUMATIK
              </Link>
            </div>
          )}
          {onToggleVisibility && (
            <button
              type="button"
              onClick={onToggleVisibility}
              aria-label={t("menu.hideSidebar")}
              aria-expanded={isVisible}
              title={t("menu.hideSidebar")}
              className="menu-sidebar-toggle menu-focusable"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          )}
        </div>
        <p className="menu-muted">{t("menu.subtitle")}</p>
      </div>

      <nav className="menu-sidebar-primary" aria-label={t("menu.moreTab")}>
        {isNativeApp ? (
          <button
            type="button"
            onClick={onHomeClick}
            aria-current={location.pathname === homePath ? "page" : undefined}
            aria-label={t("menu.homeTab")}
            className="menu-sidebar-link menu-focusable"
          >
            <Home aria-hidden="true" className="h-5 w-5 shrink-0" />
            <span>{t("menu.homeTab")}</span>
          </button>
        ) : (
          <Link
            to={homePath}
            onClick={onHomeClick}
            aria-current={location.pathname === homePath ? "page" : undefined}
            aria-label={t("menu.homeTab")}
            className="menu-sidebar-link menu-focusable"
          >
            <Home aria-hidden="true" className="h-5 w-5 shrink-0" />
            <span>{t("menu.homeTab")}</span>
          </Link>
        )}
        {MENU_ITEMS.filter((item) => item.group === "more" && item.key !== "donate" && item.key !== "settings" && item.key !== "biography" && item.key !== "examBrowser" && (isNativeApp || !["gratitude", "reference"].includes(item.key))).map((item) => {
          const ItemIcon = item.icon;
          const isActive = activePath === item.path || location.pathname === item.path;
          const label = normalizeMenuLabel(getSidebarItemLabel(item), i18n.language);
          const className = `menu-sidebar-link menu-focusable${isActive ? " is-active" : ""}`;
          const content = (
            <>
              <ItemIcon aria-hidden="true" className="h-5 w-5 shrink-0" />
              <span>{normalizeMenuLabel(
                item.key === "ujiMandiri" && jenjang === "sma"
                  ? t("menu.ujiMandiriSma")
                  : item.key === "questionBank" && jenjang === "sma"
                    ? t("menu.questionBankSma")
                  : t(`menu.${item.key}`),
                i18n.language,
              )}</span>
            </>
          );
          const entry = isNativeApp ? (
            <button
              key={item.path}
              type="button"
              onClick={() => openItem(item)}
              aria-current={isActive ? "page" : undefined}
              aria-label={label}
              className={className}
            >
              {content}
            </button>
          ) : (
            <Link
              key={item.path}
              to={resolveJenjangPath(item.path, jenjang)}
              onClick={() => onOpenItem?.(item)}
              aria-current={isActive ? "page" : undefined}
              aria-label={label}
              className={className}
            >
              {content}
            </Link>
          );
          return (
            <Fragment key={item.path}>
              {!isNativeApp && item.key === "about" && (
                <Link
                  to="/petunjuk"
                  onClick={markGuideSeen}
                  aria-current={location.pathname === "/petunjuk" ? "page" : undefined}
                  className={`menu-sidebar-link menu-focusable${location.pathname === "/petunjuk" ? " is-active" : ""}`}
                >
                  <CircleHelp aria-hidden="true" className="h-5 w-5 shrink-0" />
                  <span>{t("menu.guideTooltip")}</span>
                </Link>
              )}
              {entry}
            </Fragment>
          );
        })}
      </nav>
      {DONATION_ITEM && (
        isNativeApp ? (
          <button
            type="button"
            onClick={() => openItem(DONATION_ITEM)}
            aria-label={normalizeMenuLabel(t("menuItems.donate.label"), i18n.language)}
            className="menu-sidebar-link menu-sidebar-donate menu-focusable"
          >
            <Heart aria-hidden="true" className="h-5 w-5 shrink-0" />
            <span>{normalizeMenuLabel(t("menu.donate"), i18n.language)}</span>
          </button>
        ) : (
          <Link
            to={DONATION_ITEM.path}
            onClick={() => onOpenItem?.(DONATION_ITEM)}
            aria-label={normalizeMenuLabel(t("menuItems.donate.label"), i18n.language)}
            className="menu-sidebar-link menu-sidebar-donate menu-focusable"
          >
            <Heart aria-hidden="true" className="h-5 w-5 shrink-0" />
            <span>{normalizeMenuLabel(t("menu.donate"), i18n.language)}</span>
          </Link>
        )
      )}
    </aside>
  );
};

export default MenuSidebar;
