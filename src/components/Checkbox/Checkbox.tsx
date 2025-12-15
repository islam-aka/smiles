import { useState } from "react";
import cn from "classnames";
import cls from "./Checkbox.module.scss";

export default function Checkbox({ name, text }: { name: string; text: string }) {
  const [check, setCheck] = useState(false);
  const handleCheck = () => {
    setCheck((prevState) => !prevState);
  };
  return (
    <label className={cls.checkbox}>
      <input type="checkbox" className={cls["checkbox__input"]} checked={check} name={name} onChange={handleCheck} />
      <span className={cn(cls["checkbox__fake"], check && cls.checked)}></span>
      <span className={cls["checkbox__descr"]}>{text}</span>
    </label>
  );
}
