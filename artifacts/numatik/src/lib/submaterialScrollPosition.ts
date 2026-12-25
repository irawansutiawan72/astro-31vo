const getKey = (route: string) =>
  `numatik-submaterial-scroll-position:${route}`;

export const saveSubmaterialScrollPosition = (route: string) => {
  try {
    sessionStorage.setItem(
      getKey(route),
      JSON.stringify({
        windowTop: window.scrollY,
        windowLeft: window.scrollX,
      }),
    );
  } catch (error) {
    console.warn("Unable to save submaterial scroll position.", error);
  }
};

export const restoreSubmaterialScrollPosition = (route: string) => {
  let position: { windowTop: number; windowLeft: number } | null = null;

  try {
    const stored = sessionStorage.getItem(getKey(route));
    if (!stored) return;
    position = JSON.parse(stored) as {
      windowTop: number;
      windowLeft: number;
    };
  } catch (error) {
    console.warn("Unable to restore submaterial scroll position.", error);
  }

  if (!position) return;

  window.requestAnimationFrame(() => {
    window.scrollTo({
      top: position.windowTop,
      left: position.windowLeft,
      behavior: "auto",
    });
    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: position.windowTop,
        left: position.windowLeft,
        behavior: "auto",
      });
    });
  });
};
