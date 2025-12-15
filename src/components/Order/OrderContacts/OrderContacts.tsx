import React from 'react';
import cls from './OrderContacts.module.scss';
import StarPhone from '@/assets/icons/ico-star-phone.svg';
import StarClock from '@/assets/icons/ico-star-clock.svg';

export default function OrderContacts({ title, info, phone }: { title: string; info: string; phone: boolean }) {
  return (
    <div className={cls.contacts}>
      <p className={cls['contacts__top']}>
        {phone ? <img src={StarPhone} alt="phone icon" /> : <img src={StarClock} alt="clock icon" />}
        <span className={cls['contacts__title']}>{title}</span>
      </p>
      <p className={cls['contacts__info']}>{info}</p>
    </div>
  );
}
