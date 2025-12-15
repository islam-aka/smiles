import { useState, useEffect } from 'react';
import ProfileOrderCard from '../ProfileOrderCard/ProfileOrderCard';
import cls from './ProfileOrderActive.module.scss';
import { useTranslation } from 'react-i18next';
import { getOrders, patchOrderNotification } from '@/redux/Profile/action';
import { paginationScroll } from '@/utils/helpers';
import { OrderType, ProfileFilterQueryParamsType } from '@/redux/Profile/types';
import icoEmptyShopCart from '@/assets/icons/ico-empty-shopcart.svg';
import { Link } from 'react-router-dom';
import { setLoading, setNotification } from '@/redux/Profile/ProfileUpdateSlice';
import { clearCart } from '@/redux/ShopCartState/ShopCartStateSlice';
import SkeletonProfileOrderActive from '@/components/Skeleton/SkeletonProfileOrderActive';
import { useAppDispatch } from '@/hooks/useSelectors';

export default function ProfileOrderActive() {
  const [t] = useTranslation();
  const dispatch = useAppDispatch();
  const [ordersState, setOrdersState] = useState<Record<number, OrderType[]>>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [nextPage, setNextPage] = useState(true);
  const [isActive, setIsActive] = useState(true);
  const [loader, setLoader] = useState(false);
  const [orderKeys, setOrderKeys] = useState<Array<string>>([]);
  const [date, setDate] = useState<ProfileFilterQueryParamsType>({
    date_gte: '',
    date_lte: '',
    deliver: null,
    currentPage: currentPage
  });

  useEffect(() => {
    document.addEventListener('scroll', scrollHandler);
    return function () {
      document.removeEventListener('scroll', scrollHandler);
    };
  }, []);

  useEffect(() => {
    setDate({ ...date, currentPage: currentPage });
  }, [currentPage]);

  const getRequestOrders = async () => {
    if (nextPage) {
      if (isActive) {
        document.body.classList.add('over-hidden');
        await paginationScroll({
          setLoading,
          dispatch,
          setCurrentPage,
          currentPage,
          getOrders,
          setIsActive,
          setOrdersState,
          ordersState,
          date,
          setNextPage
        });
        setLoader(false);
        document.body.classList.remove('over-hidden');
      }
    } else {
      setIsActive(false);
    }
  };

  useEffect(() => {
    setLoader(true);
  }, []);

  useEffect(() => {
    getRequestOrders();
  }, [isActive]);

  const scrollHandler = (e: any) => {
    if (e.target.documentElement.scrollHeight - (e.target.documentElement.scrollTop + window.innerHeight) < 700) {
      setIsActive(true);
    }
  };

  useEffect(() => {
    setOrderKeys(Object.keys(ordersState));
  }, [ordersState]);

  useEffect(() => {
    orderKeys.length > 0 &&
      orderKeys.map(
        (item: any) =>
          ordersState[item] &&
          ordersState[item].map((elem: OrderType) => {
            if (!elem.is_notification) {
              dispatch(clearCart());
              dispatch(
                setNotification({
                  phone_number: '',
                  order_id: elem.id,
                  status: 16,
                  courier_name: '',
                  deliver: elem.deliver
                })
              );
              dispatch(patchOrderNotification({ orderId: elem.id, isNotification: true }));
            }
          })
      );
  }, [orderKeys]);

  return (
    <div className={cls['tabs-content']}>
      {loader ? (
        <div className={cls.skeleton}>
          {[...new Array(6)].map((_, index) => (
            <SkeletonProfileOrderActive key={index} />
          ))}
        </div>
      ) : orderKeys.length === 0 ? (
        <div className={cls['tabs-content__order']}>
          <img src={icoEmptyShopCart} alt={t('header.basket') || 'Корзина'} />
          <h2>{t('basket.empty')}</h2>
          <p>{t('order.notOrderInProgress')}</p>
          <Link to={'/'}>
            <button>{t('basket.goOverMenu')}</button>
          </Link>
        </div>
      ) : (
        <>
          {orderKeys.length > 0 &&
            orderKeys.map((item: any) => (
              <div key={item}>
                <p className={cls['tabs-content__date']}>{item}</p>
                <ul className={cls['tabs-content__list']}>
                  {ordersState[item] &&
                    ordersState[item].map((elem: any) => {
                      return <ProfileOrderCard order={elem} key={elem.id} type={'ws'} />;
                    })}
                </ul>
              </div>
            ))}
        </>
      )}
    </div>
  );
}
