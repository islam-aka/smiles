import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { setCloseDelivery, setCloseRes, setOnCloseRestaurant } from '@/redux/СontactsCard/ContactsCardSlice';
import React, { useEffect, useMemo } from 'react';
import { useTimer } from 'react-timer-hook';
import cls from './RestaurantClose.module.scss';

interface CountdownTimerProps {
  opening_time: string;
  closing_time: string;
  textClose: string;
  textOpen: string;
  types: 'delivery' | 'res';
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ opening_time, closing_time, textClose, textOpen, types }) => {
  const dispatch = useAppDispatch();
  const openTime = opening_time.slice(0, -3);
  const onCloseRestaurant = useAppSelector((state) => state.contacts.onCloseRestaurant);

  const currentTime = useMemo(() => new Date(), []);

  const [openingHours, openingMinutes, openingSeconds] = opening_time.split(':').map(Number);
  const [closingHours, closingMinutes, closingSeconds] = closing_time.split(':').map(Number);

  const openingDateTime = new Date(
    currentTime.getFullYear(),
    currentTime.getMonth(),
    currentTime.getDate(),
    openingHours,
    openingMinutes,
    openingSeconds
  );

  // Если время закрытия меньше 9 утра, оно принадлежит следующему дню
  const closingDateTime = new Date(
    currentTime.getFullYear(),
    currentTime.getMonth(),
    closingHours >= 9 ? currentTime.getDate() : currentTime.getDate() + 1,
    closingHours,
    closingMinutes,
    closingSeconds
  );

  const expiryTimestamp = closingDateTime.getTime();
  const expiryOpen = openingDateTime.getTime();
  const expiryCurrent = currentTime.getTime();

  const {
    seconds: remainingSeconds,
    minutes: remainingMinutes,
    hours: remainingHours
  } = useTimer({
    expiryTimestamp: new Date(expiryTimestamp),
    onExpire: () => {
      closeRes();
    }
  });

  const closeRes = () => {
    types === 'delivery' && dispatch(setCloseDelivery(true));
    types === 'res' && dispatch(setCloseRes(true));
  };

  useEffect(() => {
    if (remainingHours < 1 && remainingMinutes <= 30 && !onCloseRestaurant.startToClose) {
      dispatch(setOnCloseRestaurant({ ...onCloseRestaurant, startToClose: true }));
    }
  }, [remainingHours, remainingMinutes, onCloseRestaurant, dispatch]);

  if (expiryCurrent < expiryOpen || expiryCurrent > expiryTimestamp) {

    closeRes();

    return (
      <div className={cls.close}>
        <div className={cls.title}>
          <p>{`${textOpen} ${openTime} до ${closing_time}`}</p>
        </div>
      </div>
    );
  }

  if (remainingHours < 1 && remainingMinutes < 1 && remainingSeconds < 1) {
    return (
      <div className={cls.close}>
        <div className={cls.title}>
          <p>{`${textOpen} ${openTime} до ${closing_time}`}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {remainingHours < 1 && remainingMinutes <= 30 && (
        <div className={cls.close}>
          <div className={cls.title}>
            <p>
              {textClose}{' '}
              {`${remainingHours > 0 ? `${remainingHours}:` : ''}${
                remainingMinutes < 10 ? `0${remainingMinutes}` : remainingMinutes
              }:${remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}`}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default CountdownTimer;
