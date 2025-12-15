import cls from './ButtonAddress.module.scss';
import { t } from 'i18next';

type ButtonAdrs = {
  text: string;
  handleClick?: (data: false) => void;
};

export default function ButtonAddress({ text, handleClick }: ButtonAdrs) {
  return (
    <div className={cls.button}>
      <button onClick={() => handleClick != undefined && handleClick(false)} className={cls.button__address}>
        {text ? text : t('header.yourCity')}
      </button>
    </div>
  );
}
