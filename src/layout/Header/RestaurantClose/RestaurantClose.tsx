import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { setOnCloseRestaurant } from '@/redux/СontactsCard/ContactsCardSlice';
import RunningLine from '@/components/RunningLine/RunningLine';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { useLocation } from 'react-router-dom';
import CountdownTimer from './CountdownTimer';

const RestaurantClose = ({ runningLineContent }: { runningLineContent: string[] }) => {
  const location = useLocation().pathname;
  const [t] = useTranslation();
  const dispatch = useAppDispatch();

  const orderTabContent = useAppSelector((state) => state.orderCreate.orderTabContent);
  const contacts = useAppSelector((state) => state.contacts);
  const userAuth = useAppSelector((state) => state.user.userAuth);
  const onCloseRestaurant = useAppSelector((state) => state.contacts.onCloseRestaurant);
  const { profile } = useAppSelector((state) => state.profileUpdate);
  const renderOrderCost = useAppSelector((state) => state.contacts.renderOrderCost);

  const [aroundTheClock, setAroundTheClock] = useState<'works' | 'close' | null>(null);
  const [deliveryAroundTheClock, setDeliveryAroundTheClock] = useState<'works' | 'close' | null>(null);

  useEffect(() => {
    if (profile.city && userAuth) {
      const restaurant = contacts?.restaurants?.find((item) => item.name === profile.city);
      if (restaurant) {
        const {
          opening_time,
          closing_time,
          delivery_start_time,
          delivery_end_time,
          around_the_clock,
          delivery_around_the_clock
        } = restaurant.working_hours;
        dispatch(
          setOnCloseRestaurant({
            start_time: opening_time,
            end_time: closing_time,
            delivery_start_time,
            delivery_end_time,
            closeDelivery: false,
            closeRestaurant: false,
            restaurantClosed: false,
            startToClose: false,
            aroundTheClock: around_the_clock,
            deliveryAroundTheClock: delivery_around_the_clock
          })
        );
        setAroundTheClock(around_the_clock ? 'works' : 'close');
        setDeliveryAroundTheClock(delivery_around_the_clock ? 'works' : 'close');
      }
    }
  }, [contacts?.restaurants, userAuth, profile.city, renderOrderCost, localStorage.getItem('street')]);

  return (
    <div key={profile.city}>
      {!onCloseRestaurant.startToClose &&
        !onCloseRestaurant.closeDelivery &&
        !onCloseRestaurant.closeRestaurant &&
        location === '/' && <RunningLine textLine={runningLineContent} />}
      {location === '/order' && deliveryAroundTheClock === 'close' && orderTabContent === 1 && (
        <CountdownTimer
          opening_time={onCloseRestaurant.delivery_start_time}
          closing_time={onCloseRestaurant.delivery_end_time}
          textClose={'Доставка закрывается через'}
          textOpen={'Доставка работает с'}
          types="delivery"
        />
      )}
      {location === '/order' && aroundTheClock === 'close' && orderTabContent === 2 && (
        <CountdownTimer
          opening_time={onCloseRestaurant.start_time}
          closing_time={onCloseRestaurant.end_time}
          textClose={'Самовывоз закрывается через'}
          textOpen={'Самовывоз работает с'}
          types="res"
        />
      )}
    </div>
  );
};

export default RestaurantClose;
