import { createContext, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";
import ExitDialog from "./ExitDialog";
import MenuHeaderControls from "./MenuHeaderControls";
import { playPopSound } from "@/hooks/useAudio";

interface PageNavigationProps {
  prevPath?: string;
  nextPath?: string;
  hidden?: boolean;
}

export const PageNavigationVisibilityContext = createContext(true);

const PageNavigation = ({ prevPath, nextPath, hidden = false }: PageNavigationProps) => {
  const isVisible = useContext(PageNavigationVisibilityContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const pathnameParts = pathname.split("/").filter(Boolean);
  const isAnimatedBookSubtopic =
    /^\/(?:buku-animasi-matematika|sd\/buku-animasi|smp\/buku-animasi|sma\/buku-animasi)\/[^/]+(?:\/[^/]+)?/.test(pathname);
  const resolvedPrevPath = pathname.startsWith("/tka/modul-pemantapan/")
    ? "/tka/modul-pemantapan"
    : isAnimatedBookSubtopic
      ? pathname.startsWith("/sd/buku-animasi")
        ? "/sd/buku-animasi"
        : pathname.startsWith("/smp/buku-animasi")
          ? "/smp/buku-animasi"
          : pathname.startsWith("/sma/buku-animasi")
            ? pathnameParts.length >= 4
              ? `/sma/buku-animasi/${pathnameParts[2]}`
              : "/sma/buku-animasi"
            : "/buku-animasi-matematika"
      : prevPath;
  const resolvedNextPath = isAnimatedBookSubtopic ? undefined : nextPath;

  const deepGameRoute = (
    !pathname.includes("/numatik-gamez/pilih/")
    && /^\/numatik-gamez\/[^/]+\/[^/]+\/[^/]+/.test(pathname)
  ) || pathname === "/numatik-world"
    || pathname.startsWith("/numatik-strike/")
    || pathname.startsWith("/city-rider/");
  const deepContentRoute = /^\/(?:buku-animasi-matematika|tugas-latihan-mandiri|lkpd|sd\/(?:buku-animasi|tugas-latihan-mandiri|lkpd)|smp\/(?:buku-animasi|tugas-latihan-mandiri|lkpd)|sma\/(?:buku-animasi|tugas-latihan-mandiri|lkpd))\/[^/]+\/[^/]+/.test(pathname);
  const hideTopControls = deepGameRoute || deepContentRoute;

  if (!isVisible || hidden) return null;

  return (
    <>
      <div
        className="page-navigation-bottom fixed left-0 bottom-0 z-50 flex gap-2 p-4"
        style={{
          paddingLeft: "max(1rem, env(safe-area-inset-left, 0px))",
          paddingBottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
        }}
      >
        <button
          onClick={() => { playPopSound(); resolvedPrevPath ? navigate(resolvedPrevPath) : navigate(-1); }}
          aria-label={t("nav.back")}
          className="w-11 h-11 rounded-full bg-card/80 backdrop-blur border border-border 
            flex items-center justify-center text-primary hover:border-primary/60 
            hover:box-glow-cyan transition-all duration-300 cursor-pointer"
          title={t("nav.back")}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        {resolvedNextPath && (
          <button
            onClick={() => { playPopSound(); navigate(resolvedNextPath); }}
            aria-label={t("nav.next")}
            className="w-11 h-11 rounded-full bg-card/80 backdrop-blur border border-border 
              flex items-center justify-center text-primary hover:border-primary/60 
              hover:box-glow-cyan transition-all duration-300 cursor-pointer"
            title={t("nav.next")}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {!hideTopControls && (
        <div
          className="page-navigation-top fixed right-0 top-0 z-50 flex items-center gap-1.5 p-4"
          style={{
            paddingRight: "max(1rem, env(safe-area-inset-right, 0px))",
            paddingTop: "max(1rem, env(safe-area-inset-top, 0px))",
          }}
        >
          <MenuHeaderControls />
          <button
            onClick={() => { playPopSound(); navigate("/menu"); }}
            className="page-navigation-home-button w-11 h-11 rounded-full bg-card/80 backdrop-blur border border-border
              flex items-center justify-center text-primary hover:border-primary/60 
              hover:box-glow-cyan transition-all duration-300 cursor-pointer"
            aria-label={t("nav.home")}
            title={t("nav.home")}
          >
            <Home className="w-5 h-5" />
          </button>
          <ExitDialog className="page-navigation-exit-button" />
        </div>
      )}
    </>
  );
};

export default PageNavigation;
