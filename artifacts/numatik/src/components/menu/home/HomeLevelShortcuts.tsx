import { useTranslation } from "react-i18next";
import { saveMenuScrollPosition } from "@/lib/menuScrollPosition";
import type { HomeLevel } from "./homeTypes";

interface HomeLevelShortcutsProps {
  path: string;
  levels?: HomeLevel[];
  label?: string;
}

const LEVELS: HomeLevel[] = ["sd", "smp", "sma"];

const HomeLevelShortcuts = ({ path, levels = LEVELS, label }: HomeLevelShortcutsProps) => {
  const { t } = useTranslation();

  return (
    <nav className="wh-level-shortcuts" aria-label={label ?? t("menu.webHome.chooseLevel")}>
      <span>{label ?? t("menu.webHome.chooseLevel")}</span>
      {levels.map((level) => (
        <a
          key={level}
          className={`wh-level-link wh-level-link--${level}`}
          href={`/${level}/${path}`}
          onClick={path === "buku-animasi" ? saveMenuScrollPosition : undefined}
        >
          {level.toUpperCase()}
        </a>
      ))}
    </nav>
  );
};

export default HomeLevelShortcuts;
