const MENU_SCROLL_POSITION_KEY = "numatik-menu-scroll-position";

type MenuScrollPosition = {
  windowTop: number;
  desktopTop: number;
  mobileTop: number;
};

export const saveMenuScrollPosition = () => {
  const position: MenuScrollPosition = {
    windowTop: window.scrollY,
    desktopTop: document.getElementById("menu-desktop-content")?.scrollTop ?? 0,
    mobileTop: document.getElementById("menu-mobile-main")?.scrollTop ?? 0,
  };

  try {
    sessionStorage.setItem(MENU_SCROLL_POSITION_KEY, JSON.stringify(position));
  } catch (error) {
    console.warn("Unable to save menu scroll position.", error);
  }
};

export const restoreMenuScrollPosition = () => {
  let position: MenuScrollPosition;

  try {
    const stored = sessionStorage.getItem(MENU_SCROLL_POSITION_KEY);
    if (!stored) return;
    position = JSON.parse(stored) as MenuScrollPosition;
    sessionStorage.removeItem(MENU_SCROLL_POSITION_KEY);
  } catch (error) {
    console.warn("Unable to restore menu scroll position.", error);
    return;
  }

  window.requestAnimationFrame(() => {
    window.scrollTo({ top: position.windowTop, left: 0 });
    document.getElementById("menu-desktop-content")?.scrollTo({
      top: position.desktopTop,
      left: 0,
    });
    document.getElementById("menu-mobile-main")?.scrollTo({
      top: position.mobileTop,
      left: 0,
    });
  });
};
