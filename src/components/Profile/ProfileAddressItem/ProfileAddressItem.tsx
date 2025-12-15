import React from "react";
import cls from "./ProfleAddressItem.module.scss";

type Address = {
  id: number;
  address: string;
  handleDelete: any;
};

export default function ProfileAddressItem({
  address,
  id,
  handleDelete,
}: Address) {
  return (
    <li className={cls["address__item"]}>
      <span className={cls["address__text"]}>{address}</span>
      <button
        className={cls["address__delete"]}
        onClick={() => handleDelete(id)}
      ></button>
    </li>
  );
}
