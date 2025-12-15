//@ts-ignore
import Marquee from "react-double-marquee";
import cl from "classnames";
import cls from "./RunningLine.module.scss";

interface RunningLineProps {
  textLine: string[];
}

export default function RunningLine({ textLine }: RunningLineProps) {
  return (
    <div
      className={cl(cls["running-line"])}
      style={{
        whiteSpace: "nowrap",
      }}
    >
      <Marquee
        className={cls["running-line__part"]}
        speed={0.04}
        childMargin={0}
        direction="left"
        delay={1000}
      >
        {textLine.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </Marquee>
    </div>
  );
}
