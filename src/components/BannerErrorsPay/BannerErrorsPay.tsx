import ImgPickup from '@/assets/images/img-pickup-popup.svg?react';
import cls from './BannerErrorsPay.module.scss';

const BannerErrorsPay = () => {
  return (
    <div className={cls.container}>
      <ImgPickup />
      <h2>
        Оплата временно не работает.
        <br /> Заказ можно оформить по телефону <br /> +7 (771) 444-61-44
      </h2>
    </div>
  );
};

export default BannerErrorsPay;
