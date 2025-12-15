import { ReactNode } from "react";
import cls from "./CardList.module.scss";

export default function CardList({children}: {children: ReactNode}) {
  return <ul className={cls.cardlist}>{children}</ul>;
}
