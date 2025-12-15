import { RootState } from "../../redux/store";
import { useSelector } from "react-redux";
import cls from "./Contacts.module.scss";
import cn from "classnames";
import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import MainTitle from "../../components/MainTitle/MainTitle";
import FooterBanner from "../../components/FooterBanner/FooterBanner";
import InfoCard from "../../components/InfoCard/InfoCard";
import { ContactType } from "../../redux/СontactsCard/types";
import { useTranslation } from "react-i18next";

export default function Contacts() {
	const [t] = useTranslation();
  const contacts = useSelector((state: RootState) => state.contacts);

  return (
    <>
      <div className={cn("container", cls.mainContainer)}>
        <div className={cls["contact-nav"]}>
          <BreadCrumbs text={t('navBar.contacts')} to="/contacts" />
          <MainTitle title={t('howToFindUs')} />
        </div>
        <div className={cls["contact-card"]}>
          {contacts.contacts.map((contact: ContactType, index: number) => (
            <InfoCard
            id={contact.id}
              key={index}
              headline={contact.city}
              text={contact.address}
              info1={{
                title: `${t('partners.phone')}:`,
                subtitle: contact.phone_number,
              }}
              info2={{
                title: `${t("order.orderTime")}:`,
                subtitle: `${contact.start_time} - ${contact.end_time}`,
              }}
              index={index}
            />
          ))}
        </div>
        <FooterBanner />
      </div>
    </>
  );
}
