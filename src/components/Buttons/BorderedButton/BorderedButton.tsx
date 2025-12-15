import cls from "./BorderedButton.module.scss";

export interface ButtonType extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  maxwidth?: number;
  fontsize?: number;
  fontweight?: number;
}

function BorderedButton({
  text,
  maxwidth,
  fontsize,
  fontweight,
  ...props
}: ButtonType ) {
  return (
    <button
      className={cls.button}
      style={{ maxWidth: maxwidth, fontSize: fontsize, fontWeight: fontweight }}
      {...props}
    >
      {text}
    </button>
  );
}
export default BorderedButton;
