import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { readLocalStorage, writeLocalStorage } from "@/lib/localStorage";

export type Theme = "dark" | "light" | "forest" | "ocean" | "sunset" | "pastel";

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const DARK_THEMES: Theme[] = ["dark", "ocean"];
const VALID_THEMES: Theme[] = ["dark", "light", "forest", "ocean", "sunset", "pastel"];
const STORAGE_KEY = "numatik-theme";
const DEFAULT_THEME: Theme = "pastel";

const getStoredTheme = (): Theme => {
  const saved = readLocalStorage(STORAGE_KEY) || DEFAULT_THEME;
  return VALID_THEMES.includes(saved as Theme) ? (saved as Theme) : DEFAULT_THEME;
};

const applyTheme = (theme: Theme) => {
  const html = document.documentElement;
  html.setAttribute("data-theme", theme);
  writeLocalStorage(STORAGE_KEY, theme);

  html.classList.remove("light-mode", "theme-ocean", "theme-forest", "theme-sunset", "theme-pastel");
  if (!DARK_THEMES.includes(theme)) html.classList.add("light-mode");
  if (theme === "ocean") html.classList.add("theme-ocean");
  if (theme === "forest") html.classList.add("theme-forest");
  if (theme === "sunset") html.classList.add("theme-sunset");
  if (theme === "pastel") html.classList.add("theme-pastel");
};

export const initializeTheme = () => {
  const theme = getStoredTheme();
  applyTheme(theme);
  return theme;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);

  // Apply theme whenever state changes
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);

  // Reads directly from document.documentElement — always in sync with real DOM state
  const toggleTheme = () => {
    const html = document.documentElement;
    const isLight = html.getAttribute("data-theme") === "light";
    const next: Theme = isLight ? "dark" : "light";
    setThemeState(next);
  };

  const isDark = DARK_THEMES.includes(theme);

  return (
    <ThemeContext.Provider value={{ theme, isDark, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
