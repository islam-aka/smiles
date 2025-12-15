import React from "react";
import cls from "./OrderDropdown.module.scss";
export default function OrderDropdown() {
  return (
    <label className={cls["label"]}>
      <p className={cls["label__title"]}></p>
      <div className={cls["label__wrap"]}>
        <input type="text" className={cls["label__input"]} />
        <p className="label__fake-input">г. Алматы, ул. Шаймерденова 43/53</p>
      </div>
    </label>
  );
}
