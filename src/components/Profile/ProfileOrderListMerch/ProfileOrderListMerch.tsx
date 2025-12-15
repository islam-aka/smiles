import React from "react";
import ProfileOrderItem from "../ProfileOrderItem/ProfileOrderItem";
import cls from "./ProfileOrderListMerch.module.scss";

export default function ProfileOrderListMerch({ orderList }: any) {
  return (
    <ul className={cls["order-list"]}>
      {orderList.map((item: any, index: number) => {
            return (
              <ProfileOrderItem
                id={item.id}
                key={index}
                title={item.product.title}
                cost={item.product.price}
                quantity={item.quantity}
                image={item.product.image}
              />
            )
          }
      )}
    </ul>
  );
}