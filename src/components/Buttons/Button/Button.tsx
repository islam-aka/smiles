import Loader from '../Loader/Loader';
import cls from './Buttom.module.scss';

type ButtonType = {
  id?: string;
  text: string | React.ReactNode;
  disabled?: boolean;
  maxwidth?: number | string;
  fontsize?: number;
  fontweight?: number;
  loading?: boolean;
  handlerClick?: () => string | void | boolean;
  width?: string;
  padding?: string;
  maxheight?: string;
  display?: string;
  border?: string;
};

export default function Button({
  id,
  text,
  maxwidth,
  fontsize,
  fontweight,
  handlerClick,
  disabled,
  loading,
  width,
  padding,
  maxheight,
  display,
  border
}: ButtonType) {
  return (
    <button
      id={id}
      className={cls.button}
      disabled={disabled}
      style={{
        display: display,
        maxWidth: maxwidth,
        fontSize: fontsize,
        fontWeight: fontweight,
        width: width,
        padding: padding,
        maxHeight: maxheight,
        borderColor: border
      }}
      onClick={handlerClick}>
      {text}
      {loading && <Loader />}
    </button>
  );
}
