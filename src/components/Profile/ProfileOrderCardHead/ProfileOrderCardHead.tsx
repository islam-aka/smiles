import cls from "./ProfileOrderCardHead.module.scss";
import { useTranslation } from "react-i18next";
type OrderHead = {
  orderNumber: string;
  orderTime: string;
  orderPickup?: boolean;
  type?: string;
};

export default function ProfileCardHead({
  orderNumber,
  orderTime,
  orderPickup,
  type,
}: OrderHead) {
  const [t] = useTranslation();

  return (
    <div className={type !== "merch" ? cls["head"] : cls["head__merch"]}>
      <div className={cls["head__content"]}>
        <span>{orderNumber}</span>
        <span>{orderTime}</span>
      </div>
      <div className={cls["head__content"]}>
        {orderPickup === true && <span className={cls["head__content-delivery"]}>{t("order.delivery")}</span> }
         
         {orderPickup === false && <span className={cls["head__content-pickup"]}>{t('order.pickup')}</span> }
         {type === 'merch' && <span className={cls["head__content-merch"]}>{t('header.merch')}</span> }
      </div>
    </div>
  );
}
