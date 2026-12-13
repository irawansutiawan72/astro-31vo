import { MENU_ITEMS } from "@/data/menuConfig";

const RECENT_STORAGE_KEY = "numatik-menu-recent";
const MENU_PATHS = new Set<string>(MENU_ITEMS.map((item) => item.path));

export const readRecentMenuPaths = (): string[] => {
  try {
    const saved = localStorage.getItem(RECENT_STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((path): path is string => typeof path === "string" && MENU_PATHS.has(path))
      .slice(0, 3);
  } catch (error) {
    console.warn("Unable to read recent menu items.", error);
    return [];
  }
};

export const recordRecentMenuPath = (
  path: string,
  recentPaths = readRecentMenuPaths(),
): string[] | null => {
  if (!MENU_PATHS.has(path)) return null;

  const updatedPaths = [path, ...recentPaths.filter((recentPath) => recentPath !== path)].slice(0, 3);
  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(updatedPaths));
  } catch (error) {
    console.warn("Unable to save recent menu items.", error);
  }
  return updatedPaths;
};
