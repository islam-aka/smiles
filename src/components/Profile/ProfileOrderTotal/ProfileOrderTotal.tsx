import React from "react";
import cls from "./ProfileOrderTotal.module.scss";
import { useTranslation } from "react-i18next";

export default function ProfileOrderTotal({ total }: { total: number }) {
  const [t] = useTranslation();
  return (
    <div className={cls["order-card__total"]}>
      <span className={cls["order-card__total-title"]}>{t('info.theAmount')}</span>
      <span className={cls["order-card__total-cost"]}>{total}</span>
    </div>
  );
}
