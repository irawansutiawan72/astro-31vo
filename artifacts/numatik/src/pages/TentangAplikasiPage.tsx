import { Capacitor } from "@capacitor/core";
import { Trans, useTranslation } from "react-i18next";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { playPopSound } from "@/hooks/useAudio";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { privacyPolicyTranslations } from "@/data/privacyPolicy";
import seoContent from "@/data/seoContent.json";

const TentangAplikasiPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const { t } = useTranslation();
  const gratitude = t("menu.gratitude");
  const privacyPolicyLabel = pickLang(privacyPolicyTranslations, language).linkLabel;
  const skipIntroAnimation = location.state?.skipIntroAnimation === true;
  const androidAppUrl = "https://play.google.com/store/apps/details?id=com.numatik.official";

  if (!Capacitor.isNativePlatform() && language === "id") {
    const page = seoContent.informationPages.about;
    return (
      <main className="relative min-h-screen overflow-hidden gradient-space">
        <Starfield />
        <PageNavigation prevPath="/menu" />
        <article className="relative z-10 mx-auto w-full max-w-3xl px-4 py-10 pb-24">
          <header className="mb-8 text-center">
            <h1 className="mb-3 font-display text-3xl font-bold text-primary text-glow-cyan">
              {page.h1}
            </h1>
            <p className="font-body text-sm leading-relaxed text-white/75">
              {page.intro}
            </p>
          </header>
          <div className="space-y-4">
            {page.sections.map((section) => (
              <section
                key={section.title}
                className="rounded-xl border border-border bg-card/80 p-5 backdrop-blur"
              >
                <h2 className="mb-2 font-display text-base font-bold text-accent">
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-2 font-body text-sm leading-relaxed text-white/85 last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.items && (
                  <ul className="list-disc space-y-1 pl-5 font-body text-sm leading-relaxed text-white/85">
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {section.links && (
                  <nav aria-label={section.title} className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {section.links.map((link) => link.href.startsWith("/") ? (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="font-body text-sm font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-100"
                      >
                        {link.title}
                      </Link>
                    ) : (
                      <a
                        key={link.href}
                        href={link.href}
                        className="font-body text-sm font-semibold text-cyan-300 underline underline-offset-2 hover:text-cyan-100"
                      >
                        {link.title}
                      </a>
                    ))}
                  </nav>
                )}
              </section>
            ))}
          </div>
          <footer className="mt-8 border-t border-border pt-5">
            <nav aria-label="Informasi NUMATIK" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link to="/tentang-aplikasi" className="text-cyan-300 underline underline-offset-2">
                Tentang Aplikasi
              </Link>
              <Link to="/kontak" className="text-cyan-300 underline underline-offset-2">
                Kontak
              </Link>
              <Link to="/kebijakan-privasi" className="text-cyan-300 underline underline-offset-2">
                Kebijakan Privasi
              </Link>
              <Link to="/biografi" className="text-cyan-300 underline underline-offset-2">
                Biografi
              </Link>
              <Link to="/referensi" className="text-cyan-300 underline underline-offset-2">
                Sumber Referensi
              </Link>
            </nav>
          </footer>
        </article>
      </main>
    );
  }

  return (
    <div className={`relative min-h-screen flex flex-col items-center gradient-space overflow-hidden${skipIntroAnimation ? " skip-intro-animation" : ""}`}>
      <Starfield />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300 rounded-full"
            style={{
              top: `${Math.random() * 50}%`,
              left: `${Math.random() * 100}%`,
              animation: `shootingStar ${3 + Math.random() * 3}s linear infinite`,
              animationDelay: `${i * 2}s`,
              boxShadow: '0 0 10px 2px rgba(34, 211, 238, 0.6)'
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes shootingStar {
          0% { transform: translateX(0) translateY(0); opacity: 1; }
          70% { opacity: 1; }
          100% { transform: translateX(300px) translateY(300px); opacity: 0; }
        }
      `}</style>

      <PageNavigation />

      <div className="relative z-10 max-w-4xl w-full px-4 py-10">
        <div className="text-center mb-8 animate-scale-in">
          <h1 className="font-display text-3xl md:text-4xl font-black text-primary text-glow-cyan mb-2">
            NUMATIK
          </h1>
          <p className="text-accent font-body text-sm">
            {t("tentang.subtitle")}
          </p>
        </div>

        <div className="bg-card/80 backdrop-blur border border-border rounded-xl p-6 md:p-8 mb-6 animate-slide-up">
          <div className="space-y-4">
            <p className="text-white font-body text-sm md:text-base leading-relaxed text-justify">
              <Trans
                i18nKey="tentang.desc1"
                components={{
                  boldPrimary: <strong className="text-primary" />,
                  boldAccent: <strong className="text-accent" />,
                }}
              />
            </p>
            <p className="text-white/90 font-body text-sm md:text-base leading-relaxed text-justify">
              <Trans
                i18nKey="tentang.desc2"
                components={{
                  boldPrimary: <strong className="text-primary" />,
                  boldAccent: <strong className="text-accent" />,
                  boldSecondary: <strong className="text-secondary" />,
                }}
              />
            </p>
            <p className="text-white/80 font-body text-sm md:text-base leading-relaxed text-justify">
              {t("tentang.desc3")}
            </p>
          </div>
        </div>

        {/* ── Desktop access info ─────────────────────────────────── */}
        <div className="animate-slide-up mb-6" style={{ animationDelay: '0.38s' }}>
          <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-500 shadow-[0_0_24px_rgba(6,182,212,0.18)]">
            <div className={`rounded-2xl px-6 py-5 flex items-center gap-4 ${isDark ? "bg-[#0a1f2e]" : "bg-white/90"}`}>
              <div
                className="shrink-0 flex items-center justify-center w-12 h-12 rounded-xl border"
                style={{
                  background: "linear-gradient(135deg, rgba(6,182,212,0.25), rgba(59,130,246,0.20))",
                  borderColor: "rgba(6,182,212,0.45)",
                  boxShadow: "0 0 14px rgba(6,182,212,0.25)",
                }}
              >
                <Monitor className="w-6 h-6 text-cyan-300" strokeWidth={1.75} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-xs font-bold tracking-widest uppercase text-cyan-400 mb-0.5">
                  {t("tentang.desktopLabel")}
                </p>
                <p className="font-display text-base font-black text-white leading-snug">
                  {t("tentang.desktopTitle")}
                </p>
                <p className="font-body text-xs text-white/60 mt-1 leading-relaxed">
                  <Trans
                    i18nKey="tentang.desktopDesc"
                    components={{
                      link: <a href="https://www.numatik.app" target="_blank" rel="noopener noreferrer" className="text-cyan-300 font-semibold underline underline-offset-2 hover:text-cyan-200 transition-colors" />,
                    }}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-slide-up mb-6" style={{ animationDelay: '0.39s' }}>
          <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-green-400 via-emerald-500 to-teal-500 shadow-[0_0_24px_rgba(16,185,129,0.18)]">
            <div className={`rounded-2xl px-6 py-5 grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-4 md:grid-cols-[3rem_minmax(0,1fr)_auto] ${isDark ? "bg-[#0a1f2e]" : "bg-white/90"}`}>
              <div
                className="shrink-0 flex items-center justify-center w-12 h-12 rounded-xl border"
                style={{
                  background: "linear-gradient(135deg, rgba(16,185,129,0.25), rgba(20,184,166,0.20))",
                  borderColor: "rgba(52,211,153,0.45)",
                  boxShadow: "0 0 14px rgba(16,185,129,0.2)",
                }}
              >
                <Smartphone className="w-6 h-6 text-emerald-300" strokeWidth={1.75} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display text-xs font-bold tracking-widest uppercase text-emerald-400 mb-0.5">
                  {t("tentang.androidLabel")}
                </p>
                <p className="font-display text-base font-black text-white leading-snug">
                  {t("tentang.androidTitle")}
                </p>
                <p className="font-body text-xs text-white/60 mt-1 leading-relaxed">
                  {t("tentang.androidDesc")}
                </p>
              </div>
              <a
                href={androidAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-400/15 px-4 py-2 font-display text-[10px] font-bold tracking-wide text-emerald-200 transition-colors hover:bg-emerald-400/25 md:col-span-1 md:w-auto"
              >
                {t("tentang.androidButton")}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center space-y-2 animate-slide-up" style={{ animationDelay: '0.40s' }}>
          <p className="text-white/40 font-body text-xs">
            {t("tentang.copyright")}
          </p>
        </div>

        {!Capacitor.isNativePlatform() && (
          <nav aria-label={t("menu.webInfo.informationLabel")} className="mt-6 flex flex-wrap justify-center gap-3">
            {[
              { to: "/biografi", label: t("menu.webInfo.links.biography") },
              { to: "/ucapan-terima-kasih", label: gratitude.charAt(0) + gratitude.slice(1).toLowerCase() },
              { to: "/referensi", label: t("menu.webInfo.links.references") },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => playPopSound()}
                className="inline-flex min-h-11 items-center rounded-xl border border-border bg-card/80 px-5 text-sm font-bold text-primary hover:bg-card"
              >
                {label}
              </Link>
            ))}
          </nav>
        )}

        <button
          onClick={() => { playPopSound(); navigate("/kebijakan-privasi"); }}
          className="mt-5 block mx-auto text-sm text-cyan-300 hover:text-cyan-100 transition-colors cursor-pointer font-body underline underline-offset-2"
        >
          {privacyPolicyLabel}
        </button>

        <button
          onClick={() => { playPopSound(); navigate("/menu"); }}
          className="mt-6 block mx-auto text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer font-body"
        >
          {t("tentang.backToMenu")}
        </button>
      </div>
    </div>
  );
};

export default TentangAplikasiPage;
