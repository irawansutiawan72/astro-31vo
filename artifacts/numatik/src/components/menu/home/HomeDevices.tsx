import { useId } from "react";
import { useTranslation } from "react-i18next";

interface HomeDevicesProps {
  laptopImage?: string;
  tabletImage?: string;
  phoneImage?: string;
}

const DeviceImage = ({ src, alt, width, height }: { src?: string; alt: string; width: number; height: number }) => (
  src
    ? <img className="wh-device-screen" src={src} width={width} height={height} loading="lazy" decoding="async" alt={alt} />
    : (
      <div className="wh-device-placeholder" aria-hidden="true">
        <i />
        <span><b /><b /><b /><b /></span>
        <small /><small />
      </div>
    )
);

const HomeDevices = ({ laptopImage, tabletImage, phoneImage }: HomeDevicesProps) => {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="wh-band wh-band--alt wh-devices-band--transparent" aria-labelledby={headingId}>
      <div className="wh-container wh-feature-row wh-devices-row">
        <div className="wh-device-scene" role="group" aria-label={t("menu.webHome.devices.imageLabel")}>
          <div className="wh-device wh-device--laptop">
            <div className="wh-device-bezel"><DeviceImage src={laptopImage} alt={t("menu.webHome.devices.laptopAlt")} width={800} height={500} /></div>
            <div className="wh-device-base" />
          </div>
          <div className="wh-device wh-device--tablet">
            <div className="wh-device-bezel"><DeviceImage src={tabletImage} alt={t("menu.webHome.devices.tabletAlt")} width={400} height={560} /></div>
          </div>
          <div className="wh-device wh-device--phone">
            <div className="wh-device-bezel"><DeviceImage src={phoneImage} alt={t("menu.webHome.devices.phoneAlt")} width={240} height={480} /></div>
          </div>
        </div>
        <div className="wh-feature-copy">
          <p className="wh-eyebrow">{t("menu.webHome.devices.eyebrow")}</p>
          <h2 id={headingId} className="wh-title">{t("menu.webHome.devices.title")}</h2>
          <p className="wh-lead">{t("menu.webHome.devices.description")}</p>
          <div className="wh-actions"><a className="wh-button wh-button--smp" href="/">{t("menu.webHome.devices.button")}</a></div>
        </div>
      </div>
    </section>
  );
};

export default HomeDevices;
