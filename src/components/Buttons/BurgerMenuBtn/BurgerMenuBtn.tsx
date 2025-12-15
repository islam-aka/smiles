import React from "react";
import cls from "./BurgerMenuBtn.module.scss";

function BurgerMenuBtn({ handleClick }: { handleClick: any }) {
  return (
    <button className={cls.burgerButton} onClick={handleClick}>
      <span></span>
      <span></span>
      <span></span>
    </button>
  );
}

export default BurgerMenuBtn;
