import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../Buttons/Button/Button';
import cls from './OrderCost.module.scss';
import cn from 'classnames';
import { checkUserState } from '@/redux/User/UserSlice';
import { postOrderCreate } from '@/redux/OrderCreate/action';
import { setAddressHome, setError, setOrder } from '@/redux/OrderCreate/OrderCreateSlice';
import OrderBonus from '../../ShopCart/OrderBonus/OrderBonus';
import { setLoading } from '@/redux/Profile/ProfileUpdateSlice';
import { setBonusValue } from '@/redux/ShopCartState/ShopCartStateSlice';
import { IChangeIngredient } from '@/redux/Menu/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function OrderCost() {
  const navigate = useNavigate();
  const [t] = useTranslation();
  const dispatch = useAppDispatch();
  const [localTotalPrice, setLocalTotalPrice] = useState(0);
  const isDisabled = useAppSelector((store) => store.user.isDisabled);
  const renderOrderCost = useAppSelector((state) => state.contacts.renderOrderCost);

  const onCloseRestaurant = useAppSelector((state) => state.contacts.onCloseRestaurant);
  const { bonusValue, totalPrice } = useAppSelector((state) => state.shopCart);
  const { delivery_price } = useAppSelector((state) => state.orderCreate);
  const { profile } = useAppSelector((state) => state.profileUpdate);
  const storedOrder = useAppSelector((state) => state.orderCreate.order);
  const storedOrders = useAppSelector((state) => state.orderCreate);

  const shopCartData = JSON.parse(localStorage.shopCart);

  const createOrderItems = (orderItems: any) => {
    const orderItem = orderItems?.map(
      (item: { id: number; quantity: number; slug: string; frontChangeItems: IChangeIngredient[] }) => {
        if (item.slug === 'combo') {
          return {
            food: { id: 0 },
            combo_food: { id: item.id },
            food_additives: [{ id: 0 }],
            quantity: item.quantity,
            change_items: item.frontChangeItems.map((elem) => {
              return { id: elem.id };
            })
          };
        } else {
          return {
            food: { id: item.id },
            combo_food: { id: 0 },
            food_additives: [{ id: 0 }],
            quantity: item.quantity,
            change_items: []
          };
        }
      }
    );

    return orderItem;
  };

  useEffect(() => {
    const res = profile.addresses.find((item) => item.address_name === storedOrders.address);
    if (res) {
      dispatch(setOrder({ ...storedOrder, location: storedOrders.orderRepeat.location }));
    }
  }, [storedOrders.address]);

  useEffect(() => {
    dispatch(checkUserState());
  }, [storedOrder, storedOrders.address, renderOrderCost]);

  const checkAddress = () => {
    if (
      storedOrders.addressHome.homeEnter ||
      storedOrders.addressHome.office ||
      storedOrders.addressHome.floor ||
      storedOrders.addressHome.homeCode
    ) {
      return `Подъезд: 
          ${storedOrders.addressHome.homeEnter}, 
          Квартира/Офис: ${storedOrders.addressHome.office}, 
          Этаж: ${storedOrders.addressHome.floor}, 
          Домофон: ${storedOrders.addressHome.homeCode}
        `;
    } else return '';
  };

  const handlePay = async () => {
    const now = new Date();
    const orderData = {
      receiver_name: profile.full_name,
      receiver_phone_number: storedOrder.phone,
      comments: storedOrder.comments,
      home_enter: checkAddress(),
      address_name: storedOrder.address_name,
      location:
        storedOrder.location && storedOrder.location?.length > 0
          ? [storedOrder.location[0], storedOrder.location[1]]
          : [],
      current_time: `${now.getHours()}:${now.getMinutes()}`,
      bonus_amount: bonusValue ? bonusValue : 0,
      order_items: createOrderItems(shopCartData.cartItems),
      deliver: storedOrder.deliver,
      restaurant_id: storedOrder.restaurant_id ? storedOrder.restaurant_id : 0
    };

    dispatch(setLoading(true));
    dispatch(setError(''));
    dispatch(postOrderCreate(orderData))
      .unwrap()
      .then((response) => {
        if (response.status === 200) {
          if (response.data.payment_url !== 'ok') {
            window.open(response.data.payment_url || undefined, '_self');
            localStorage.removeItem('shopCart');
          } else {
            navigate('/order-active');
          }
        }
      })
      .catch((err) => {
        dispatch(setLoading(false));
        dispatch(setTypeModal({ isOpen: true, parameter: 'errorBank', clickBackdrop: false}));
      });
  };

  const handlerCheck = () => {
    if (storedOrder.deliver) {
      if (
        storedOrders.addressHome.office === '' ||
        storedOrders.addressHome.homeCode === '' ||
        profile.full_name === ''
      ) {
        dispatch(setAddressHome({ error: 'error' }));
      } else {
        handlePay();
      }
    } else {
      handlePay();
    }
  };

  useEffect(() => {
    if (!storedOrders.activeTabOrderCreate && (totalPrice === bonusValue)) {
      dispatch(setBonusValue(0));

    }
    if (totalPrice < localTotalPrice) {
      dispatch(setBonusValue(0));
    }
    setLocalTotalPrice(totalPrice);
  }, [totalPrice, storedOrders.activeTabOrderCreate]);

  const isCheckDisabled = () => {
    if (!storedOrders.activeTabOrderCreate && totalPrice <= 35) {
      return true;
    }
    if (storedOrder.deliver) {
      if (!onCloseRestaurant.closeDelivery) {
        return !(!isDisabled && storedOrders.address !== '');
      }
      return storedOrder.deliver ? onCloseRestaurant.closeDelivery : onCloseRestaurant.closeRestaurant;
    }
    if (!storedOrder.deliver) {
      if (!onCloseRestaurant.closeRestaurant) {
        return !(!isDisabled && storedOrders.checkedRestaurantId);
      }
      return storedOrder.deliver ? onCloseRestaurant.closeDelivery : onCloseRestaurant.closeRestaurant;
    }
  };

  return (
    <>
      <div className={cls['cost']}>
        <div className={cls['cost__top']}>
          <div className={cls['cost__top-text']}>
            <h4 className={cls['cost__top-title']}>{t('order.orderDetails')}</h4>
          </div>
        </div>
        <ul className={cls['cost__cost-list']}>
          {totalPrice > 0 && (
            <li className={cls['cost__cost-item']}>
              <p>{t('order.theCostOfMeals')}</p>
              <p>{totalPrice}</p>
            </li>
          )}
          {delivery_price !== 0 && (
            <li className={cls['cost__cost-item']}>
              <p>{t('order.delivery')}</p>
              <p>{delivery_price}</p>
            </li>
          )}
          {bonusValue > 0 ? (
            <li className={cn(cls['cost__cost-item'])}>
              <p>{t('order.paymentBonuses')}</p>
              <p>-{bonusValue}</p>
            </li>
          ) : (
            ''
          )}
          <li className={cn(cls['cost__cost-item'], cls['line__gray'])}>
            <p>{t('info.yourBonuses')}</p>
            <OrderBonus bonus={Math.floor(profile.bonus)} background="#FDF8B8" />
          </li>
          {profile.bonus && (
            <li className={cn(cls['cost__cost-item'])}>
              <p>{t('order.accrualBonuses')}</p>
              <p>
                {bonusValue
                  ? Math.floor((bonusValue > 0 ? Number(totalPrice) - bonusValue : 0) / profile.percent)
                  : Math.floor(Number(totalPrice) / profile.percent)}
              </p>
            </li>
          )}
        </ul>
        <div className={cls['cost__total']}>
          <p>{t('order.total')}</p>
          <p>
            {delivery_price
              ? totalPrice + delivery_price - (bonusValue ? bonusValue : 0)
              : totalPrice - (bonusValue ? bonusValue : 0)}
          </p>
        </div>
        <div className={cls['cost__btn']}>
          <Button text={t('order.toPay')} maxwidth={'100%'} disabled={isCheckDisabled()} handlerClick={handlerCheck} />
        </div>
        {totalPrice > 35 && (
          <button
            onClick={() => dispatch(setTypeModal({ isOpen: true, parameter: 'bonusModal', linkNavigate: '' }))}
            className={cls['cost__btn-bonus']}
            type="button">
            {t('order.paymentWithBonuses')}
          </button>
        )}
      </div>
    </>
  );
}

// 4042437777009420
// 04/37
