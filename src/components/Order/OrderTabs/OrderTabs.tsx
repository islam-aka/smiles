import cn from 'classnames';
import ImgDelivery from '@/assets/images/img-delivery.svg?react';
import ImgPickup from '@/assets/images/img-pickup.svg?react';
import OrderTabContent1 from '../OrderTabContent1/OrderTabContent1';
import OrderTabContent2 from '../OrderTabContent2/OrderTabContent2';
import {
  setActiveTabOrderCreate,
  setDeliveryPrice,
  setOrder,
  setOrderTabContent
} from '@/redux/OrderCreate/OrderCreateSlice';
import cls from './OrderTabs.module.scss';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';

export default function OrderTabs() {
  const [t] = useTranslation();
  const dispatch = useAppDispatch();

  const location = useLocation().pathname.replaceAll('/', '');
  const deliveryCost = useAppSelector((state) => state.orderCreate.delivery_priceReserve);
  const orderTabContent = useAppSelector((state) => state.orderCreate.orderTabContent);

  const toggleTab = (index: number) => {
    isActiveTab(index);
    dispatch(setOrderTabContent(index));
    dispatch(setOrder({ deliver: index === 1 }));
    switch (index) {
      case 1:
        dispatch(setDeliveryPrice(deliveryCost));
        break;
      case 2:
        dispatch(setDeliveryPrice(0));
    }
  };

  const getActiveClass = (index: number, className: string) => {
    return orderTabContent === index ? className : '';
  };

  const isActiveTab = (i: number) => {
    dispatch(setActiveTabOrderCreate(i === 1 ? true : false));
  };

  return (
    <div className={cls['order-tabs']}>
      <ul className={cls['order-tabs__list']}>
        <li className={cn(cls['order-tabs__item'], getActiveClass(1, cls['active']))} onClick={() => toggleTab(1)}>
          <div className={cn(cls['order-tabs__img'], getActiveClass(1, cls['active']))}>
            <ImgDelivery />
          </div>
          <p className={cls['order-tabs__title']}>{t('order.delivery')}</p>
        </li>
        {location === 'order' && (
          <li className={cn(cls['order-tabs__item'], getActiveClass(2, cls['active']))} onClick={() => toggleTab(2)}>
            <div className={cn(cls['order-tabs__img'], getActiveClass(2, cls['active']))}>
              <ImgPickup />
            </div>
            <p className={cls['order-tabs__title']}>{t('order.takeaway')}</p>
          </li>
        )}
      </ul>
      <ul className={cls['order-content__list']}>
        <li className={cn(cls['order-content__item'], getActiveClass(1, cls['active']))}>
          <OrderTabContent1 />
        </li>
        {location === 'order' && (
          <li className={cn(cls['order-content__item'], getActiveClass(2, cls['active']))}>
            <OrderTabContent2 />
          </li>
        )}
      </ul>
    </div>
  );
}
