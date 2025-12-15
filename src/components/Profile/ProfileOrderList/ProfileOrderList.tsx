import React from "react";
import ProfileOrderItem from "../ProfileOrderItem/ProfileOrderItem";
import cls from "./ProfileOrderList.module.scss";

export default function ProfileOrderList({ orderList }: any) {
  return (
    <ul className={cls["order-list"]}>
      {orderList.map((item: any, index: number) => {
        if (item.food) {
          return (
            <ProfileOrderItem
              id={item.id}
              key={index}
              title={item.food.title}
              cost={item.food.price}
              gram={item.food.gram}
              ml={item.food.ml}
              quantity={item.quantity}
              image={item.food.image}
              change_sauce={item.change_sauce}
              change_drink={item.change_drink}
            />
          );
        } else if (item.combo_food) {
          return (
            <ProfileOrderItem
              id={item.id}
              key={index}
              title={item.combo_food.title}
              cost={item.combo_food.price}
              quantity={item.quantity}
              image={item.combo_food.image}
              change_sauce={item.change_sauce}
              change_drink={item.change_drink}
            />
          );
        }
      })}
    </ul>
  );
}
