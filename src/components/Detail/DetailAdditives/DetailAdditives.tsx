import React from 'react';
import cls from './DetailAdditives.module.scss';
import { FoodAdditives } from '@/redux/Menu/types';

export default function DetailAdditives({ additives }: FoodAdditives[] | any) {
  return (
    <div className={cls['additives']}>
      <h4 className={cls['additives__title']}>Выберите добавки</h4>
      <ul className={cls['additives__list']}>
        {additives.flatMap((item: FoodAdditives) => (
          <li className={cls['additives__item']} key={item.id}>
            <label>
              <input type="checkbox" className={cls['additives__item-check']} />
              <div className={cls['additives__item-content']}>
                <div className={cls['additives__item-img']}>
                  <img src={item.image} alt={item.title} />
                </div>
                <p className={cls['additives__item-weight']}>+{item.price}</p>
                <span className={cls['additives__item-title']}>{item.title}</span>
              </div>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
