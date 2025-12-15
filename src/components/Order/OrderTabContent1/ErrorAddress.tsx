import React from 'react';
import cls from './OrderTabContent1.module.scss';

interface ErrorAddressProps {
  homeCode: string;
  home: string;
}

const ErrorAddress = ({ homeCode, home }: ErrorAddressProps) => {
  return (
    <div className={cls.container}>
      <div className={cls.notification}>
        {homeCode === '' && home === '' && <p>Заполните номер квартиры и домофона</p>}
        {homeCode !== '' && home === '' && <p>Заполните номер квартиры</p>}
        {homeCode === '' && home !== '' && <p>Заполните код домофона</p>}
      </div>
    </div>
  );
};

export default ErrorAddress;
