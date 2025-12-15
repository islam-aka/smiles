import GooglePlay from "@/assets/images/Google_Play.svg";
import AppStore from "@/assets/images/App_Store.svg";
import cls from "./MarketButtons.module.scss";

export default function MarketButtons() {
  return (
    <div className={`${cls["market-banner__links"]}`}>
      <a href="https://www.apple.com" className={cls["market-banner__link"]}>
        <img src={AppStore} alt="appstore" />
      </a>
      <a href="https://play.google.com" className={cls["market-banner__link"]}>
        <img src={GooglePlay} alt="google play" />
      </a>
    </div>
  );
}
