import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProfileCardHead from '../ProfileOrderCardHead/ProfileOrderCardHead';
import ProfileOrderStatus from '../ProfileOrderStatus/ProfileOrderStatus';
import ProfileOrderAddress from '../ProfileOrderAddress/ProfileOrderAddress';
import ProfileOrderList from '../ProfileOrderList/ProfileOrderList';
import ProfileOrderTotal from '../ProfileOrderTotal/ProfileOrderTotal';
import ProfileOrderDeliveryTotal from '../ProfileOrderDeliveryTotal/ProfileOrderDeliveryTotal';
import cls from './ProfileOrderCard.module.scss';
import ProfileBtn from '../ProfileBtn/ProfileBtn';
import { IWSType } from '@/redux/OrderCreate/types';
import ProfileOrderListMerch from '../ProfileOrderListMerch/ProfileOrderListMerch';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { addToCart, addToCartCombo, clearCart } from '@/redux/ShopCartState/ShopCartStateSlice';
import { setOrderRepeat, setOrderTabContent } from '@/redux/OrderCreate/OrderCreateSlice';
import { checkActiveProduct } from '@/redux/DetailCard/actions';
import { setModalNotItems } from '@/redux/DetailCard/DetailCardSlice';
import { setCancellationId, setModalOrderFeedback, setTypeModal } from '@/redux/Modals/Modals';

export default function ProfileOrderCard({ order, type }: { order: any; type: 'food' | 'merch' | 'ws' }) {
  const [t] = useTranslation();
  const navigate = useNavigate();

  const dispatch = useAppDispatch();
  const stateWS = useAppSelector((state) => state.profileUpdate.stateWS);

  const [checkModalNotFound, setCheckModalNotFound] = useState<null | string>(null);

  const [orderWS, setOrderWS] = useState<IWSType>({
    phone_number: null,
    order_id: order.id,
    status: order.status,
    courier_name: null,
    deliver: false,
    loading: false
  });

  let tim;
  let dates;
  let fixOrderTime;

  if (type === 'food' || type === 'ws') {
    const times = order.date.split(' ');
    tim = times[1].split(':');
    dates = times[0].split('-');
    const orderTime = Number(tim[0]) + 6 === 24 ? '00' : Number(tim[0]) + 6;
    fixOrderTime = `${orderTime}:${tim[1]}`;
  }

  const currentTime = order.date.split(' ');

  const handlerClick = (strBtn: string) => {
    if (strBtn === 'orderDelete') {
      dispatch(setCancellationId(order.id));
      dispatch(setTypeModal({ isOpen: true, parameter: 'cancellation', linkNavigate: '' }));
    } else if (strBtn === 'feedback') {
      if (type === 'food') {
        dispatch(setModalOrderFeedback({  orderFeedbackId: order.id, typeOrderFeedback: 'food'}));
      } else if (type === 'merch') {
        dispatch(setModalOrderFeedback({  orderFeedbackId: order.id, typeOrderFeedback: 'merch'}));
      }
      dispatch(setTypeModal({ isOpen: true, parameter: 'orderFeedback', linkNavigate: ''}));
    } else if (strBtn === 'repeat') {
      orderRepeat();
    }
    
  };

  const orderRepeat = async () => {
    localStorage.removeItem('shopCart');
    let hasErrors = false;

    dispatch(clearCart());

    for (const item of order.items) {
      const newItem = item.food
        ? {
            id: item.food.id,
            quantity: item.quantity,
            image: item.food.image,
            price: item.food.price,
            title: item.food.title,
            slug: item.food.slug,
            often_orders: item.food.often_orders,
            ml: item.food.ml,
            gram: item.food.gram
          }
        : createFoodToBasket(item);

      try {
        const res = await dispatch(
          checkActiveProduct({
            id: newItem.id,
            foodSlug: newItem.slug === 'combo' ? 'combo' : 'food'
          })
        ).unwrap();

        if (!res.status) {
          if (item.food) {
            dispatch(setModalNotItems({ ...item.food, quantity: item.quantity }));
          } else {
            dispatch(setModalNotItems(item.combo_food));
          }

          setCheckModalNotFound('not product');
          hasErrors = true;
        } else {
          if (item.food) {
            dispatch(addToCart(newItem));
          } else {
            dispatch(addToCartCombo(newItem));
          }
        }
      } catch (error) {
        hasErrors = true;
      }
    }

    if (!hasErrors) {
      setCheckModalNotFound('good');
    } else {
      dispatch(setTypeModal({ isOpen: true, parameter: 'shopCartModalNotItems', linkNavigate: '' }));
    }

    dispatch(
      setOrderRepeat({
        delivery: order.deliver,
        address: order.address,
        location: order.location_delivery,
        deliveryPrice: Number(order.delivery_price ? order.delivery_price.split('.')[0] : 0),
        comments: order.comments
      })
    );
    dispatch(setOrderTabContent(order.deliver ? 1 : 2));
  };

  useEffect(() => {
    if (checkModalNotFound === 'good') {
      navigate('/order');
      setCheckModalNotFound(null);
    }
  }, [checkModalNotFound]);

  const createFoodToBasket = (item: any) => {
    return {
      id: String(item.combo_food.id),
      category: item.combo_food.category,
      quantity: item.quantity,
      image: item.combo_food.image,
      price: item.combo_food.price,
      title: item.combo_food.title,
      slug: 'combo',
      frontChangeItems: [],
      change_items: item.combo_food.change_items,
      promotion_price: item.combo_food.promotion_price,
      food: item.combo_food.food,
      description: item.combo_food.description,
      frontId: Math.ceil(Math.random() * 100 + Math.ceil(Math.random() * 100))
    };
  };

  const startWS = () => {
    stateWS.map((item) => {
      item.order_id === order.id && setOrderWS(item);
    });
  };

  useEffect(() => {
    type === 'ws' && startWS();
  }, [type]);

  useEffect(() => {
    startWS();
  }, [stateWS]);

  return (
    <>
      {(type === 'food' || type === 'ws') && (
        <li className={type === 'food' ? cls['order-card'] : cls['order-cardActive']}>
          <ProfileCardHead
            orderNumber={`# ${order.id !== 0 ? `${order.deliver ? 'D' : 'C'}${order.id}` : '00000'}`}
            orderTime={fixOrderTime ? fixOrderTime : currentTime[currentTime.length - 1]}
            orderPickup={order.deliver}
          />
          {type === 'ws' && <ProfileOrderStatus pickup={order.deliver} status={orderWS.status} />}
          <ProfileOrderAddress address={`${order.address} ${order.home_enter ? order.home_enter : ''}`} />
          <ProfileOrderList orderList={order.items} />
          <div className={cls['order-card-bottom']}>
            <ProfileOrderDeliveryTotal
              title={t('order.accrualOfBonuses')}
              type="bonus"
              total={order.earned_bonus}
            />
            {order.bonus_price > 0 && (
              <ProfileOrderDeliveryTotal
                type="bonus"
                title={t('order.paymentBonuses')}
                total={`-${Number(order.bonus_price)}`}
              />
            )}
            {order.delivery_price > 0 && (
              <ProfileOrderDeliveryTotal title={t('order.delivery')} total={order.delivery_price} />
            )}
            <ProfileOrderTotal total={order.price_after_bonus} />
            {
              <ProfileBtn
                isReported={!order.is_reported}
                orderWS={orderWS}
                handlerClick={handlerClick}
                pickup={order.deliver}
              />
            }
          </div>
        </li>
      )}
      {type === 'merch' && (
        <li className={cls['order-cardMerch']}>
          <ProfileCardHead orderNumber={`# M${order.id}`} orderTime={currentTime} type={'merch'} />
          <ProfileOrderListMerch orderList={order.order_items} />
          <div className={cls['order-card-bottom']}>
            {order.delivery_price && (
              <ProfileOrderDeliveryTotal title={t('order.delivery')} total={order.delivery_price} />
            )}
            <ProfileOrderTotal total={order.total_price} />
            <ProfileBtn
              isReported={!order.is_reported}
              type={'merch'}
              orderWS={orderWS}
              handlerClick={handlerClick}
              pickup={order.deliver}
            />
          </div>
        </li>
      )}
    </>
  );
}
