import { useEffect } from 'react';
import { checkUserState } from '../../redux/User/UserSlice';
import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import MainTitle from '../../components/MainTitle/MainTitle';
import OrderTabs from '../../components/Order/OrderTabs/OrderTabs';
import OrderCost from '../../components/Order/OrderCost/OrderCost';
import OrderList from '../../components/Order/OrderList/OrderList';
import FooterBanner from '../../components/FooterBanner/FooterBanner';
import cls from './Order.module.scss';
import { checkProfile, setUserProfile } from '../../redux/Profile/ProfileUpdateSlice';
import { getProfile } from '../../redux/Profile/action';
import { useLocation } from 'react-router-dom';
import OrderRec from '../../components/Order/OrderRec/OrderRec';
import { recommendationsShopCart } from '../../redux/ShopCartState/ShopCartStateSlice';
import OrderCostMerch from '../../components/Order/OrderCostMerch/OrderCostMerch';
import { useTranslation } from 'react-i18next';
import AuthLayout from '@/layout/Layout/AuthLayout';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';

function Order() {
  const [t] = useTranslation();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { recommendations, cartItems } = useAppSelector((state) => state.shopCart);
  const { merchBasket } = useAppSelector((state) => state.merch);

  const checkLocation = () => {
    return location.pathname.replaceAll('/', '') === 'order';
  };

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

  useEffect(() => {
    checkLocation() && dispatch(recommendationsShopCart(cartItems));
  }, [cartItems]);

  return (
    <div className={cls.order}>
      <div className={cls.container}>
        <BreadCrumbs text={t('order.decorationOrder')} to={location.pathname} />
        <MainTitle title={t('order.decorationOrder')} />
        <div className={cls['order__main']}>
          <div className={cls['order']}>
            <OrderTabs />
            <OrderList basket={checkLocation() ? cartItems : merchBasket} />
          </div>
          <div className={cls.order__cost}>{checkLocation() ? <OrderCost /> : <OrderCostMerch />}</div>
        </div>
        {checkLocation() && recommendations && recommendations.length > 0 && <OrderRec />}
        <div className={cls['order__cost-mobile']}>{checkLocation() ? <OrderCost /> : <OrderCostMerch />}</div>
        <FooterBanner />
      </div>
    </div>
  );
}

const OrderPage = AuthLayout(Order);
export default OrderPage;
