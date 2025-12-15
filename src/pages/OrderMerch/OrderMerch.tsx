import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, TypedDispatch } from '../../redux/store';
import { checkUserState } from '../../redux/User/UserSlice';
import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import MainTitle from '../../components/MainTitle/MainTitle';
import OrderTabs from '../../components/Order/OrderTabs/OrderTabs';
import OrderCostMerch from '../../components/Order/OrderCostMerch/OrderCostMerch';
import OrderList from '../../components/Order/OrderList/OrderList';
import FooterBanner from '../../components/FooterBanner/FooterBanner';
import cls from './OrderMerch.module.scss';
import { checkProfile, setUserProfile } from '../../redux/Profile/ProfileUpdateSlice';
import { getProfile } from '../../redux/Profile/action';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function OrderMerch() {
  const [t] = useTranslation();
  const location = useLocation();
  const dispatch = useDispatch<TypedDispatch>();
  const { merchBasket } = useSelector((state: RootState) => state.merch);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '');
    if (user.id) {
      dispatch(getProfile({ itemId: user.id }))
        .unwrap()
        .then((result) => {
          dispatch(setUserProfile(result.data));
        });
    }
    dispatch(checkUserState());
    dispatch(checkProfile());
  }, [dispatch]);

  return (
    <div className={cls.order}>
      <div className="container">
        <BreadCrumbs text={t('order.decorationOrder')} to={location.pathname} />
        <MainTitle title={t('order.decorationOrder')} />
        <div className={cls['order__main']}>
          <div className={cls['order__main-left']}>
            <OrderTabs />
            <OrderList basket={merchBasket} />
          </div>
          <OrderCostMerch />
        </div>
        <FooterBanner />
      </div>
    </div>
  );
}
