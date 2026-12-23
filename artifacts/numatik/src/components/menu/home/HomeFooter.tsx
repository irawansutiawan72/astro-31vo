import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { HomeLinkItem } from "./homeTypes";

interface HomeFooterProps {
  links: HomeLinkItem[];
  title: string;
  description: string;
  biographySentence: string;
  email: string;
  copyright: string;
  isIndonesian: boolean;
}

const HomeFooter = ({ links, title, description, biographySentence, email, copyright, isIndonesian }: HomeFooterProps) => {
  const { t } = useTranslation();

  return (
    <footer className="wh-footer">
      <div className="wh-container wh-footer-grid">
        <div className="wh-footer-brand">
          <span>NUMATIK</span>
        </div>
        <nav className="wh-footer-links" aria-label={t("menu.webInfo.informationLabel")}>
          {links.map(({ title: linkTitle, href }) => href
            ? <Link key={href} to={href}>{linkTitle}</Link>
            : null)}
        </nav>
        <div className="wh-footer-main">
          {isIndonesian && (
            <div className="wh-footer-about">
              <h2>{title}</h2>
              <p>{description}</p>
              <p>{biographySentence}{" "}<Link to="/biografi">{t("menu.webHome.footer.biographyLink")}</Link></p>
            </div>
          )}
          <div className="wh-footer-contact">
            <h2>{t("menu.webInfo.contact")}</h2>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
        <p className="wh-footer-copyright">{copyright}</p>
      </div>
    </footer>
  );
};

export default HomeFooter;
