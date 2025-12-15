import cls from "./MainTitle.module.scss";

export default function MainTitle({ title }: { title: string }) {
  return <h1 className={cls["main-title"]}>{title}</h1>;
}
