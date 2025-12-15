import React from "react";
import cn from "classnames";
import cls from "./ProfilePesonalInput.module.scss";
import { useTranslation } from "react-i18next";

type Input = {
  btnDisabled?: boolean;
  type: "text" | "radio";
  title: string;
  name: string;
  placeholder?: string;
  value: string;
  handleChange?: (key: string, value: string) => void;
};

export default function ProfilePesonalInput({
  title,
  type,
  name,
  placeholder,
  value,
  handleChange,
  btnDisabled,
}: Input) {
  const [t] = useTranslation();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.currentTarget.value;
    if (name === "birthDate" && newValue.length <= 8) {
      const formattedDate = newValue
        .replace(/\D/g, "")
        .slice(0, 6)
        .replace(/(\d{2})(\d{2})(\d{2})/, "$1/$2/$3");
      handleChange?.(name, formattedDate);
    } else {
      handleChange?.(name, newValue);
    }
  };

  return (
    <div className={cls["personal"]}>
      <span className={cls["personal__title"]}>{title}</span>
      {type === "text" && (
        <div className={cls["personal__bottom"]}>
          <input
            type={type}
            className={cn(cls["personal__input"], {
              [cls["personal__input--disabled"]]: btnDisabled,
            })}
            name={name}
            value={value}
            placeholder={placeholder}
            onChange={handleInputChange}
            readOnly={btnDisabled}
          />
        </div>
      )}
      {type === "radio" && (
        <div className={cls["personal__gender"]}>
          <label className={cls["personal__gender-label"]}>
            <input
              className={cls["personal__gender-radio"]}
              type={type}
              name={name}
              value="1"
              checked={value === "1"}
              onChange={handleInputChange}
            />
            <span className={cls["personal__gender-text"]}>{t('profile.man')}</span>
          </label>
          <label className={cls["personal__gender-label"]}>
            <input
              className={cls["personal__gender-radio"]}
              type={type}
              name={name}
              value="2"
              checked={value === "2"}
              onChange={handleInputChange}
            />
            <span className={cls["personal__gender-text"]}>{t('profile.woman')}</span>
          </label>
        </div>
      )}
    </div>
  );
}
