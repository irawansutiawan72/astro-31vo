import { useTranslation } from "react-i18next";
import seoContent from "@/data/seoContent.json";
import HomeAiSection from "@/components/menu/home/HomeAiSection";
import HomeDevices from "@/components/menu/home/HomeDevices";
import HomeFeatureRow from "@/components/menu/home/HomeFeatureRow";
import HomeFooter from "@/components/menu/home/HomeFooter";
import HomeGameCarousel from "@/components/menu/home/HomeGameCarousel";
import HomeHero from "@/components/menu/home/HomeHero";
import {
  HomeFeaturedMenus,
  HomeFunGames,
  HomeLevelSection,
  HomeSeoCards,
} from "@/components/menu/home/HomeSections";
import type { HomeGameItem, HomeLinkItem } from "@/components/menu/home/homeTypes";
import "@/styles/web-home.css";

const informationLinks = [
  { to: "/tentang-aplikasi", labelKey: "menuItems.about.label" },
  { to: "/kontak", labelKey: "menu.webInfo.links.contactPage" },
  { to: "/kebijakan-privasi", labelKey: "menu.webInfo.links.privacy" },
  { to: "/kritik-saran", labelKey: "menu.webInfo.links.feedback" },
  { to: "/biografi", labelKey: "menu.webInfo.links.biography" },
  { to: "/referensi", labelKey: "menu.webInfo.links.references" },
];

type HomeSection = (typeof seoContent.homepage.sections)[number];

const getSection = (title: string): HomeSection | undefined =>
  seoContent.homepage.sections.find((section) => section.title === title);

const getItems = (section: HomeSection | undefined): HomeLinkItem[] =>
  section && "items" in section ? section.items : [];

const webMenuInfoItem = (title: string) =>
  getItems(getSection("Fitur utama")).find((item) => item.title === title);

const gameSubgroups = (section: HomeSection | undefined) =>
  section && "subgroups" in section ? section.subgroups : [];

const gameSection = getSection("Game seru");
const game3dSubgroup = gameSubgroups(gameSection).find((subgroup) => subgroup.title === "Game 3D");
const game2dSubgroup = gameSubgroups(gameSection).find((subgroup) => subgroup.title === "Game 2D");
const game3dImages: Record<string, string> = {
  "Numatik Ride": "/home/game-numatik-ride.png",
  "Numatik World": "/home/game-numatik-world.png",
  "Numatik Strike": "/home/game-numatik-strike.png",
};
const game3dItems: HomeGameItem[] = (game3dSubgroup?.items ?? []).map((item) => ({
  ...item,
  level: "all",
  image: game3dImages[item.title],
}));
const gameItems: HomeGameItem[] = (game2dSubgroup?.items ?? []).map((item) => ({
  ...item,
  level: "all",
}));
const levelItems = getItems(getSection("Pilih jenjangmu"));
const featureItems = getItems(getSection("Fitur utama"));
const guideItems = getItems(getSection("Panduan lengkap"));
const popularItems = getItems(getSection("Panduan populer"));
const stepsItems = getItems(getSection("Cara belajar yang disarankan"));

const WebMenuInfo = () => {
  const { t, i18n } = useTranslation();
  const isIndonesian = i18n.resolvedLanguage?.startsWith("id") ?? true;
  const getLocalizedFeature = (key: string, itemTitle: string) => {
    const item = webMenuInfoItem(itemTitle);
    return {
      title: isIndonesian && item ? item.title : t(`menu.webHome.features.${key}.title`),
      description: isIndonesian && item ? item.description : t(`menu.webHome.features.${key}.description`),
    };
  };
  const book = getLocalizedFeature("book", "Buku Animasi");
  const worksheet = getLocalizedFeature("worksheet", "LKPD");
  const practice = getLocalizedFeature("practice", "Tugas-Latihan Mandiri");
  const exam = getLocalizedFeature("exam", "Tes Kemampuan Akademik");
  const olympiad = getLocalizedFeature("olympiad", "Olimpiade");
  const tkaItem = webMenuInfoItem("Tes Kemampuan Akademik");
  const olympiadItem = webMenuInfoItem("Olimpiade");
  const aiItem = webMenuInfoItem("Numatik AI");
  const menuDescriptions: Record<string, string> = {
    olympiad: isIndonesian && olympiadItem ? olympiadItem.description : t("menu.webHome.featured.items.olympiad.description"),
    utbk: isIndonesian
      ? seoContent.features.find((feature) => feature.route === "/fitur/persiapan-utbk-ptn-sma")?.description ?? ""
      : t("menu.webHome.featured.items.utbk.description"),
    independent: isIndonesian
      ? seoContent.features.find((feature) => feature.route === "/fitur/persiapan-utbk-ptn-sma")?.description ?? ""
      : t("menu.webHome.featured.items.independent.description"),
    tka: isIndonesian && tkaItem ? tkaItem.description : t("menu.webHome.featured.items.tka.description"),
  };
  const footerLinks: HomeLinkItem[] = informationLinks.map(({ to, labelKey }) => ({
    title: t(labelKey),
    href: to,
    description: "",
  }));
  const completeGuideItems = [
    ...guideItems,
    ...seoContent.features.map((feature) => ({
      title: feature.title,
      href: feature.route,
      description: feature.description,
    })),
  ];

  return (
    <div className="wh-home">
      <HomeHero
        eyebrow={t("menu.webHome.hero.eyebrow")}
        title={t("menu.webInfo.title")}
        description={t("menu.webInfo.description")}
      />
      {isIndonesian && <HomeFunGames games3d={game3dItems} games2d={gameItems} isIndonesian={isIndonesian} />}
      {!isIndonesian && <HomeGameCarousel games={gameItems} isIndonesian={false} />}

      <HomeFeatureRow
        title={book.title}
        eyebrow={t("menu.webHome.features.book.eyebrow")}
        description={book.description}
        buttonLabel={t("menu.webHome.features.book.button")}
        path="buku-animasi"
        variant="book"
        image="/home/preview-buku-animasi.webp"
      />
      <HomeFeatureRow
        title={worksheet.title}
        eyebrow={t("menu.webHome.features.worksheet.eyebrow")}
        description={worksheet.description}
        buttonLabel={t("menu.webHome.features.worksheet.button")}
        path="lkpd"
        variant="worksheet"
        image="/home/preview-lkpd.webp"
        alternate
      />
      <HomeFeatureRow
        title={practice.title}
        eyebrow={t("menu.webHome.features.practice.eyebrow")}
        description={practice.description}
        buttonLabel={t("menu.webHome.features.practice.button")}
        path="tugas-latihan-mandiri"
        variant="practice"
        image="/home/preview-tugas-latihan-mandiri.webp"
      />
      <HomeFeatureRow
        title={t("menu.webHome.features.practice.secondary")}
        eyebrow={t("menu.webHome.features.practice.eyebrow")}
        description={isIndonesian
          ? "Pilih mata pelajaran, topik, dan tingkat kesulitan untuk berlatih dengan kumpulan soal yang terstruktur."
          : t("menu.webHome.features.practice.description")}
        buttonLabel={t("menu.webHome.features.practice.secondary")}
        path="bank-soal"
        variant="practice"
        image="/home/preview-bank-soal.webp"
        alternate
      />
      <HomeFeatureRow
        title={exam.title === "TKA" ? "Tes Kemampuan Akademik" : exam.title}
        eyebrow={t("menu.webHome.features.exam.eyebrow")}
        description={exam.description}
        buttonLabel={t("menu.webHome.features.exam.button")}
        path="tka"
        variant="exam"
        image="/home/preview-tka.webp"
        alternate
      />
      <HomeFeatureRow
        title={olympiad.title}
        eyebrow={t("menu.webHome.features.olympiad.eyebrow")}
        description={olympiad.description}
        buttonLabel={t("menu.webHome.features.olympiad.button")}
        path="olimpiade"
        variant="olympiad"
        image="/home/preview-olimpiade.webp"
      />

      <HomeFeaturedMenus descriptions={menuDescriptions} isIndonesian={isIndonesian} />
      {getSection("Pilih jenjangmu") && (
        <HomeLevelSection
          items={levelItems}
          description={getSection("Pilih jenjangmu")?.description ?? ""}
          isIndonesian={isIndonesian}
        />
      )}
      <HomeAiSection description={isIndonesian && aiItem ? aiItem.description : t("menu.webHome.ai.description")} />
      <HomeDevices
        laptopImage="/home/device-laptop.webp"
        tabletImage="/home/device-tablet.webp"
        phoneImage="/home/device-phone.webp"
      />
      <HomeSeoCards
        popular={popularItems}
        features={featureItems}
        guides={completeGuideItems}
        steps={stepsItems}
        isIndonesian={isIndonesian}
      />
      <HomeFooter
        links={footerLinks}
        title={seoContent.homepage.footer.title}
        description={seoContent.homepage.footer.description}
        biographySentence={seoContent.homepage.footer.biographySentence}
        email={seoContent.homepage.footer.email}
        copyright={seoContent.homepage.footer.copyright}
        isIndonesian={isIndonesian}
      />
    </div>
  );
};

export default WebMenuInfo;
