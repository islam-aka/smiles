import React from "react";
import * as Scroll from "react-scroll";
import { useLocation } from "react-router-dom";
import cls from "./SectionDevider.module.scss";

interface SectionDeviderProps {
  text: string;
  id?: string;
  str?: string;
  children: React.ReactElement;
}
function SectionDevider({ text, id, str, children }: SectionDeviderProps) {
  const Element = Scroll.Element;
  const location = useLocation().pathname;

  return (
    <Element
      name={`${id}`}
      style={{
        minHeight: location === "/order" ? "auto" : "700px",
        position: "relative",
      }}
    >
      <div id={`section-${id}`} className={cls.container}></div>
      <div className={str !== "order" ? cls.devider : cls.deviderOrder}>
        {text}
      </div>
      {children}
    </Element>
  );
}
export default SectionDevider;
