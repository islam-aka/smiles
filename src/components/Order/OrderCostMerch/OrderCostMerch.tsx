import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { RootState, TypedDispatch } from '@/redux/store';
import { checkUserState } from '@/redux/User/UserSlice';
import { postOrderMerchCreate } from '@/redux/OrderCreate/action';
import { setAddressHome, setError } from '@/redux/OrderCreate/OrderCreateSlice';
import { setLoading } from '@/redux/Profile/ProfileUpdateSlice';
import Button from '@/components/Buttons/Button/Button';
import cls from './OrderCostMerch.module.scss';

interface IOrderItems {
  product_id: number;
  quantity: number;
}

export default function OrderCostMerch() {
  const [t] = useTranslation();
  const dispatch = useDispatch<TypedDispatch>();
  const { totalPriceMerch } = useSelector((state: RootState) => state.merch);
  const isDisabled = useSelector((store: RootState) => store.user.isDisabled);
  const deliveryCost = useSelector((state: RootState) => state.orderCreate.delivery_price);
  const { profile } = useSelector((state: RootState) => state.profileUpdate);
  const storedOrder = useSelector((state: RootState) => state.orderCreate.order);
  const storedOrders = useSelector((state: RootState) => state.orderCreate);
  const address = useSelector((state: RootState) => state.orderCreate.address);

  const shopCartData = JSON.parse(localStorage.shopCartMerch);

  const createOrderItems = (orderItems: any) => {
    const arr: IOrderItems[] = [];

    orderItems.map((items: { id: number; quantity: number; slug: string }) => {
      arr.push({
        product_id: Number(items.id),
        quantity: Number(items.quantity)
      });
    });
    return arr;
  };

  useEffect(() => {
    dispatch(checkUserState());
  }, [storedOrder.deliver]);

  const handlePay = () => {
    if (
      storedOrders.addressHome.office === '' ||
      storedOrders.addressHome.homeCode === '' ||
      profile.full_name === ''
    ) {
      dispatch(setAddressHome({ error: 'error' }));
    } else {
      const now = new Date();
      const orderData = {
        receiver_name: profile.full_name,
        receiver_phone_number: storedOrder.phone,
        comments: storedOrder.comments,
        home_enter: storedOrder.home_enter,
        address_name: storedOrder.address_name,
        location: storedOrder.location,
        current_time: `${now.getHours()}:${now.getMinutes()}`,
        order_items: createOrderItems(shopCartData.merchBasket),
        deliver: storedOrder.deliver,
        restaurant_id: storedOrder.restaurant_id
      };
      dispatch(setLoading(true));
      dispatch(setError(''));
      dispatch(postOrderMerchCreate(orderData))
        .unwrap()
        .then((response) => {
          if (response.status >= 200 && response.status < 300) {
            window.open(response.data.payment_link || undefined, '_self');
            localStorage.removeItem('shopCartMerch');
          } else {
            alert('Что-то пошло не так. Попробуйте позже');
          }
        });
    }
  };

  return (
    <div className={cls['cost']}>
      <div className={cls['cost__top']}>
        <div className={cls['cost__top-text']}>
          <h4 className={cls['cost__top-title']}>{t('order.orderDetails')}</h4>
        </div>
      </div>
      <ul className={cls['cost__cost-list']}>
        {totalPriceMerch > 0 && (
          <li className={cls['cost__cost-item']}>
            <p>{t('order.theCost')}</p>
            <p>{totalPriceMerch}</p>
          </li>
        )}
        {deliveryCost !== 0 && (
          <li className={cls['cost__cost-item']}>
            <p>доставка</p>
            <p>{deliveryCost}</p>
          </li>
        )}
      </ul>
      <div className={cls['cost__total']}>
        <p>итого</p>
        <p>{deliveryCost ? totalPriceMerch + deliveryCost : totalPriceMerch}</p>
      </div>
      <Button
        text="оплатить"
        maxwidth={'100%'}
        disabled={
          !isDisabled
            ? storedOrder.deliver
              ? address !== ''
                ? false
                : true
              : storedOrders.checkedRestaurantId
              ? false
              : true
            : true
        }
        handlerClick={handlePay}
      />
    </div>
  );
}

// 4042437777009420
// 04/37
