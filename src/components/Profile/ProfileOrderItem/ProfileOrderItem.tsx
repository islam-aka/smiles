import React from 'react';
import cls from './ProfileOrderItem.module.scss';
import { useTranslation } from 'react-i18next';
import ProfileOrderImageItem from '../ProfileOrderImageItem/ProfileOrderImageItem';
import { IChangeIngredient } from '@/redux/Menu/types';

export interface IProfileOrderItem {
  id: number | string;
  title: string;
  cost: number;
  gram?: number;
  ml?: number;
  quantity: number;
  image: string;
  change_drink?: IChangeIngredient[];
  change_sauce?: IChangeIngredient[];
}

export default function ProfileOrderItem({
  id,
  title,
  cost,
  gram,
  ml,
  quantity,
  image,
  change_sauce,
  change_drink
}: IProfileOrderItem) {
  const [t] = useTranslation();

  return (
    <li className={cls['order-item']}>
      <div className={cls['order-item__img']}>
        <ProfileOrderImageItem key={id} image={image} />
      </div>
      <div className={cls['order-item__left']}>
        <div>
          <p className={cls['order-item__title']}>{title}</p>
          <div className={cls['order-item__subtitle']}>
            <span>
              {quantity} {t('products.sht')}
            </span>
            <span className={cls['order-item__circle']}></span>
            {change_drink !== undefined &&
              change_drink.length > 0 &&
              change_sauce !== undefined &&
              change_sauce.length > 0 && (
                <span className={cls['order-item__change']}>
                  {change_drink !== undefined && change_drink.length > 0 && change_drink[0].title}
                  {change_drink !== undefined &&
                    change_drink.length > 0 &&
                    change_sauce !== undefined &&
                    change_sauce.length > 0 && <span>, </span>}
                  {change_sauce !== undefined && change_sauce.length > 0 && change_sauce[0].title}
                </span>
              )}
            <span>
              {gram && gram} {ml && ml} {gram && t('products.gram')} {ml && t('products.ml')}
            </span>
          </div>
        </div>
        <span className={cls['order-item__cost']}>
          {quantity !== undefined && quantity > 1 ? cost * quantity : cost}
        </span>
      </div>
    </li>
  );
}
