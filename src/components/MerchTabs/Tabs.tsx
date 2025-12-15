import React, { useState } from "react";
import cls from "./Tabs.module.scss";
import { useTranslation } from "react-i18next";

interface TabsProps {
  handleTabClick: (sex: string | number) => void;
}

export default function Tabs({ handleTabClick }: TabsProps) {
  const [activeTab, setActiveTab] = useState("all");
	const [t] = useTranslation();

  const handleItemClick = (tab: string | number) => {
    setActiveTab(String(tab));
    handleTabClick(tab);
  };

  return (
    <ul className={cls["tabs"]}>
      <li
        className={`${cls["tabs-list"]} ${
          activeTab === "all" ? cls.active : ""
        }`}
        onClick={() => handleItemClick("all")}
      >
        {t('merch.all')}
      </li>
      <li
        className={`${cls["tabs-list"]} ${activeTab === "1" ? cls.active : ""}`}
        onClick={() => handleItemClick(1)}
      >
        {t('profile.man')}
      </li>
      <li
        className={`${cls["tabs-list"]} ${activeTab === "2" ? cls.active : ""}`}
        onClick={() => handleItemClick(2)}
      >
        {t('profile.woman')}

      </li>
    </ul>
  );
}
