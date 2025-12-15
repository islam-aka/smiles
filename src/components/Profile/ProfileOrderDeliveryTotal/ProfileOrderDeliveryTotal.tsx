import cls from './ProfileOrderDeliveryTotal.module.scss';
import BonusIcon from '@/assets/icons/ico-bonus.svg?react';

export default function ProfileOrderDeliveryTotal({
  total,
  title,
  type
}: {
  total: string | number;
  title: string;
  type?: string;
}) {
  return (
    <div className={cls['order-card__total']}>
      <span className={cls['order-card__total-title']}>{title}</span>
      <span className={cls['order-card__total-cost']}>
        {total} {type === 'bonus' && <BonusIcon />}
      </span>
    </div>
  );
}
