import IconPoint from '@/assets/icons/ico-point-green.svg';
import cls from './OrderPoint.module.scss';

type Point = {
  value: string;
  text: string;
  checked: boolean;
  handleRadio: any;
  name: string;
};

export default function OrderPoint({ value, text, checked, handleRadio }: Point) {
  return (
    <label className={cls['point-button']}>
      <input
        type="radio"
        className={cls['point-button__input']}
        name={'city'}
        value={value}
        checked={checked}
        onChange={handleRadio}
      />
      <div className={cls['point-button__fake']}>
        <div className={cls['point-button__image']}>
          <img src={IconPoint} alt="point" />
        </div>
        <p>{text}</p>
      </div>
    </label>
  );
}
