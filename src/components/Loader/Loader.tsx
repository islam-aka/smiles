import React from "react";
import cls from "./Loader.module.scss";
import IconLoader from "../../assets/icons/ico-loader.svg?react";

export default function Loader() {
  return (
    <div className={cls.container}>
      <div className={cls.loader}>
        <div className={cls.ani}>
          <IconLoader />
        </div>
      </div>
    </div>
  );
}
