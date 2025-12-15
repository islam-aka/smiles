import cls from './ProfileOrderAddress.module.scss';
import { useTranslation } from 'react-i18next';

export default function ProfileOrderAddress({ address }: { address: string }) {
  const [t] = useTranslation();

  return (
    <div className={cls['address']}>
      <p className={cls['address__top']}>{t('info.deliveryAddress')}</p>
      <p className={cls['address__bottom']}>{address}</p>
    </div>
  );
}
