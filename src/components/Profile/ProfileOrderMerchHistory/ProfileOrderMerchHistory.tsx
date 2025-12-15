import { useState, useEffect } from 'react';
import ProfileOrderCard from '../ProfileOrderCard/ProfileOrderCard';
import cls from './ProfileOrderMerchHistory.module.scss';
import { useDispatch } from 'react-redux';
import { TypedDispatch } from '@/redux/store';
import { useTranslation } from 'react-i18next';
import { getOrdersMerch } from '@/redux/Profile/action';
import { paginationScroll } from '@/utils/helpers';
import { ProfileFilterQueryParamsType, merchStateType } from '@/redux/Profile/types';
import icoEmptyShopCart from '@/assets/icons/ico-empty-shopcart.svg';
import { Link } from 'react-router-dom';
import { setLoading } from '@/redux/Profile/ProfileUpdateSlice';
import ProfileOrderFilter from '../ProfileOrderFilter/ProfileOrderFilter';
import { getMerchReportCharacteristics } from '@/redux/Feedback/action';

export default function ProfileOrderMerchHistory() {
  const [t, i18n] = useTranslation();
  const dispatch = useDispatch<TypedDispatch>();
  const [ordersState, setOrdersState] = useState<Record<number, merchStateType[]>>({});
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [nextPage, setNextPage] = useState(true);
  const [isActive, setIsActive] = useState(true);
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
    dispatch(getMerchReportCharacteristics());
  }, [i18n.language]);

  const getRequestOrders = () => {
    if (nextPage) {
      if (isActive) {
        dispatch(setLoading(true));
        paginationScroll({
          setLoading,
          dispatch,
          setCurrentPage,
          currentPage,
          getOrders: getOrdersMerch,
          setIsActive,
          setOrdersState,
          ordersState,
          date,
          setNextPage
        });
      }
    } else {
      setIsActive(false);
    }
  };

  useEffect(() => {
    getRequestOrders();
  }, [isActive]);

  const scrollHandler = (e: any) => {
    if (e.target.documentElement.scrollHeight - (e.target.documentElement.scrollTop + window.innerHeight) < 1000) {
      setIsActive(true);
    }
  };

  useEffect(() => {
    setOrderKeys(Object.keys(ordersState));
  }, [ordersState]);

  const getDataFilter = (obj: ProfileFilterQueryParamsType) => {
    setOrderKeys([]);
    dispatch(setLoading(true));
    dispatch(getOrdersMerch(obj))
      .unwrap()
      .then((res: any) => {
        setNextPage(res.data.next !== null ? true : false);
        setOrdersState(res.data.results);
        dispatch(setLoading(false));
      })
      .finally(() => setIsActive(false));
  };

  return (
    <div className={cls['tabs-content']}>
      <ProfileOrderFilter filterData={date} setFilterData={setDate} getDataFilter={getDataFilter} types="merch" />
      {orderKeys.length === 0 ? (
        <div className={cls['tabs-content__order']}>
          <img src={icoEmptyShopCart} alt={t('header.basket') || 'Корзина'} />
          <h2>{t('basket.empty')}</h2>
          <p>{t('order.notOrderInProgress')}</p>
          <Link to={'/merch'}>
            <button>перейти в меню</button>
          </Link>
        </div>
      ) : (
        <>
          {orderKeys.length > 0 &&
            orderKeys.map((item: any) => (
              <div key={item}>
                <p className={cls['tabs-content__date']}>{item}</p>
                <ul className={cls['tabs-content__list']}>
                  {ordersState[item].map((elem: any) => (
                    <ProfileOrderCard order={elem} key={elem.id} type={'merch'} />
                  ))}
                </ul>
              </div>
            ))}
        </>
      )}
      {/* <ProfileFeedback type={'merch'} /> */}
    </div>
  );
}
