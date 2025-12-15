import React from "react";
import cls from "./DetailOptions.module.scss";

type Options = {
  id: number;
  option: string;
  name: string;
};

export default function Detailoption({ options }: any) {
  return (
    <div className={cls["option"]}>
      <h4 className={cls["option__title"]}>Особые пожелания</h4>
      <div className={cls["option__checks"]}>
        {options.map((item: Options) => (
          <label className={cls["option__label"]} key={item.id}>
            <input
              type="checkbox"
              name={item.name}
              className={cls["option__check"]}
            />
            <span className={cls["option__check-text"]}>{item.option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
