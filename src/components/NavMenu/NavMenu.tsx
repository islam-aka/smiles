import cn from "classnames";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import IconCross from "../../assets/icons/ico-cross.svg?react";
import cls from "./NavMenu.module.scss";

export default function NavMenu({
  active,
  handleClose,
}: {
  active: boolean;
  handleClose: any;
}) {
  const [t] = useTranslation();
  const links = [
    { link: "/", text: t("navBar.menu") },
    { link: "/merch", text: t("navBar.ourMerch") },
    { link: "/about", text: t("navBar.aboutOs") },
    { link: "/vacancy", text: t("navBar.vacancy") },
    { link: "/contacts", text: t("navBar.contacts") },
  ];

  return (
    <nav
      className={cn(cls.navmenu)}
      style={active ? { left: "-1.05%" } : { left: "-100%" }}
    >
      <button className={cls["navmenu__close"]} onClick={handleClose}>
        <IconCross />
      </button>
      <ul className={cls.navmenu__list}>
        {links.map((item, index) => (
          <li key={index} className={cls["navmenu__item"]}>
            <Link
              to={item.link}
              className={cls["navmenu__link"]}
              onClick={handleClose}
            >
              {item.text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
