import { useState, useEffect } from 'react';
import ProfileOrderCard from '../ProfileOrderCard/ProfileOrderCard';
import cls from './ProfileOrderFoodHistory.module.scss';
import { useTranslation } from 'react-i18next';
import { getOrdersHistory } from '@/redux/Profile/action';
import { OrderType, ProfileFilterQueryParamsType } from '@/redux/Profile/types';
import { paginationScroll } from '@/utils/helpers';
import icoEmptyShopCart from '@/assets/icons/ico-empty-shopcart.svg';
import { Link } from 'react-router-dom';
import { setHandelReport, setLoading } from '@/redux/Profile/ProfileUpdateSlice';
import ProfileOrderFilter from '../ProfileOrderFilter/ProfileOrderFilter';
import { getFoodReportCharacteristics } from '@/redux/Feedback/action';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import SkeletonProfileOrderHistory from '@/components/Skeleton/SkeletonProfileOrderHistory';

export default function ProfileOrderFoodHistory() {
  const [t, i18n] = useTranslation();
  const dispatch = useAppDispatch();
  const { handelReport } = useAppSelector((state) => state.profileUpdate);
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
    dispatch(getFoodReportCharacteristics());
  }, [i18n.language]);

  const getRequestOrders = async () => {
    if (nextPage) {
      if (isActive) {
        document.body.classList.add('over-hidden');
        await paginationScroll({
          setLoading,
          dispatch,
          setCurrentPage,
          currentPage,
          getOrders: getOrdersHistory,
          setIsActive,
          setOrdersState,
          ordersState,
          date,
          setNextPage
        });
      }
      setLoader(false);
      document.body.classList.remove('over-hidden');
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
    orderKeys.map((item: any) =>
      ordersState[item].map(
        (elem: any) => elem.id === Number(handelReport) && ((elem.is_reported = true), dispatch(setHandelReport(null)))
      )
    );
  }, [handelReport]);

  useEffect(() => {
    setOrderKeys(Object.keys(ordersState));
  }, [ordersState]);

  const getDataFilter = (obj: ProfileFilterQueryParamsType) => {
    setLoading(true);
    dispatch(getOrdersHistory(obj))
      .unwrap()
      .then((res: any) => {
        setNextPage(res.data.next !== null ? true : false);
        setOrdersState(res.data.results);
        setLoading(false);
      })
      .finally(() => setIsActive(false));
  };

  return (
    <div className={cls['tabs-content']}>
      <ProfileOrderFilter filterData={date} setFilterData={setDate} getDataFilter={getDataFilter} types="food" />
      {loader ? (
        <div className={cls.skeleton}>
          {window.innerWidth > 380 && [...new Array(6)].map((_, index) => <SkeletonProfileOrderHistory key={index} />)}
        </div>
      ) : orderKeys.length === 0 ? (
        <div className={cls['tabs-content__order']}>
          <img src={icoEmptyShopCart} alt={t('header.basket') || 'Корзина'} />
          <h2>{t('basket.empty')}</h2>
          <p>{t('order.notOrderInProgress')}</p>
          <Link to={'/'}>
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
                  {ordersState[item] &&
                    ordersState[item].map((elem: any) => {
                      return <ProfileOrderCard order={elem} key={elem.id} type={'food'} />;
                    })}
                </ul>
              </div>
            ))}
        </>
      )}
    </div>
  );
}