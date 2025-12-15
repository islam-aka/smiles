import React from "react";
import cls from "./ProfileOrderImagesList.module.scss";
import ProfileOrderImageItem from "../ProfileOrderImageItem/ProfileOrderImageItem";

export default function ProfileOrderImagesList({
  orderImages,
}: {
  orderImages: any;
}) {
  
  return (
    <ul className={cls["image-list"]}>
      {orderImages.map((item: any) => {
        if(item.food){
          return (
            <ProfileOrderImageItem
              key={item.food.id}
              image={item.food.image}
            />
          )
        }else {
          return (
            <ProfileOrderImageItem
              key={item.combo_food.id}
              image={item.combo_food.image}
            />
            )
          }
        }
      )}
    </ul>
  );
}
