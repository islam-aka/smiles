import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import IconPayment from '@/assets/icons/ico-payments.svg?react';
import IconCooking from '@/assets/icons/ico-cooking.svg?react';
import IconWheel from '@/assets/icons/ico-wheel.svg?react';
import IconHome from '@/assets/icons/ico-home.svg?react';
import IconReady from '@/assets/icons/ico-order-ready.svg?react';
import cls from './ProfileOrderStatus.module.scss';

export default function ProfileOrderStatus({ pickup, status }: { pickup: boolean; status: number }) {
  const [t] = useTranslation();

  return (
    <ul className={cn(cls['status-list'], pickup && cls['status-list--delivery'])}>
      <li className={cn(cls['status-list__item'], status > 1 && cls['status-list__item--done'])}>
        <div className={cls['status-list__icon']}>
          <IconPayment />
        </div>
        <p className={cls['status-list__text']}>{t('paymentConfirmed')}</p>
      </li>
      <li className={cn(cls['status-list__item'], status >= 3 && cls['status-list__item--done'])}>
        <div className={cls['status-list__icon']}>
          <IconCooking />
        </div>
        <p className={cls['status-list__text']}>{t('mealPreparing')}</p>
      </li>
      {pickup && ( //доставка
        <li
          className={cn(
            cls['status-list__item'],
            ((status >= 6 && status < 11) || status > 12) && cls['status-list__item--done']
          )}>
          <div className={cls['status-list__icon']}>
            <IconWheel />
          </div>
          <p className={cls['status-list__text']}>{t('orderCourier')}</p>
        </li>
      )}
      {pickup ? (
        <li className={cn(cls['status-list__item'], pickup && status === 7 && cls['status-list__item--done'])}>
          <div className={cls['status-list__icon']}>
            <IconHome />
          </div>
          <p className={cls['status-list__text']}>{t('orderDelivered')}</p>
        </li>
      ) : (
        <li className={cn(cls['status-list__item'], status === 13 && cls['status-list__item--done'])}>
          <div className={cls['status-list__icon']}>
            <IconReady />
          </div>
          <p className={cls['status-list__text']}>{t('order.orderComplete')}</p>
        </li>
      )}
    </ul>
  );
}
