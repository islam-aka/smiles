import React, { useState } from "react";
import cn from "classnames";
import cls from "./DetailNutritionalList.module.scss";
import { NutrionItem, DetailNutritionalListProps } from './types'

export default function DetailNutritionalList({ nutritional, foodSlug }: DetailNutritionalListProps) {
  const [open, setOpen] = useState(false);

  if (!nutritional) return null;

  return (
    <div className={cls["nutritional"]}>
      <span
        className={cn(cls["nutritional__title"], open && cls.active)}
        onClick={() => setOpen(!open)}
      >
       {foodSlug !== 'merch' ? "Пищевая ценность" : "детали"} 
      </span>
      <ul className={cn(cls["nutritional__list"], open && cls.active)}>
        {nutritional.map((item: NutrionItem) => (
          <li className={cls["nutritional__item"]} key={item.title}>
            <h5 className={cls["nutritional__item-title"]}>{item.title}</h5>
            <span className={cls["nutritional__item-value"]}>{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}








