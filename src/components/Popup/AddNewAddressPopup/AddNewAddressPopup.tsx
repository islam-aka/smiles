import React from 'react';
import cls from './AddNewAddressPopup.module.scss';
import plus from '@/assets/icons/ico-black-plus.svg';

export default function AddNewAddressPopup() {
  return (
    <>
      <div className={cls['address']}>
        <p className={cls['address__title']}>
          Добавить новый адрес
          <img src={plus} alt="plus" />
        </p>
        <ul className={cls['address__list']}>
          <li>ул. Жансугурова, 218</li>
          <li>ул. Карасай батыра, 12</li>
        </ul>
      </div>
    </>
  );
}
