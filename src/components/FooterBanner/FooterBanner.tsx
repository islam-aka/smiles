import cls from "./FooterBanner.module.scss";
import MarketButtons from "../Buttons/MarketButtons/MarketButtons";
import { useTranslation } from "react-i18next";
export default function FooterBanner() {
  const [t] = useTranslation();
  return (
    <div className={cls["footer-banner"]}>
      <h3 className={cls["footer-banner__ttl"]}>{t("closeToSmiles")} </h3>
      <p className={cls["footer-banner__subttl"]}>{t("downloadSmiles")}</p>
      <div className={cls["footer-banner__links"]}>
        <MarketButtons/>
      </div>
    </div>
  );
}
