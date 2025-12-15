import React from "react";
import cls from "./CheckAddressPopup.module.scss";

export default function CheckAddressPopup() {
  return (
    <>
      <div className={cls["address"]}>
        <p className={cls["address__title"]}>
          Ваш адрес ул. Карасай батыра, 12?
        </p>
        <div className={cls["address__btn"]}>
          <button className={cls["address__btn-left"]}>Другой</button>
          <button className={cls["address__btn-right"]}>Да</button>
        </div>
      </div>
    </>
  );
}
