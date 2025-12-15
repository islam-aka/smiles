import cls from './OrderBonus.module.scss';
import icoBonus from '@/assets/icons/icon-bonus.svg';

interface OrderBonusProps {
  background?: string;
  bonus: number;
}

const OrderBonus = ({ background, bonus }: OrderBonusProps) => {
  return (
    <p className={cls.bonus} style={{ background: background }}>
      {bonus !== Infinity ? Math.floor(bonus) : 0} <img src={icoBonus} alt="icon" />
    </p>
  );
};

export default OrderBonus;
