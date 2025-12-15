import React, { useState, useEffect } from 'react';
import cn from 'classnames';
import cls from './ButtonCounter.module.scss';
import { useDispatch } from 'react-redux';
import { AppState, loadStateFromLocalStorage } from '@/redux/ShopCartState/ShopCartStateSlice';
import { loadStateFromLocalStorageMerch, MerchState, MerchType } from '@/redux/Merch/MerchSlice';
import { Food } from '@/redux/Menu/types';

type ButtonCounterProps = {
  quantity?: string | number | null;
  itemId: number | string;
  updateItemQuantity: any;
  index: number | string;
  slug: number | string;
};

export default function ButtonCounter({ quantity, itemId, updateItemQuantity, index, slug }: ButtonCounterProps) {
  const dispatch = useDispatch();
  const [count, setCount] = useState(Number(quantity));

  useEffect(() => {
    let loadedState: AppState | MerchState;

    if (slug !== 'merch') {
      loadedState = loadStateFromLocalStorage() as AppState;
    } else {
      loadedState = loadStateFromLocalStorageMerch() as MerchState;
    }

    let existingItem: any;

    if (slug !== 'merch') {
      const appState = loadedState as AppState;
      existingItem = appState.cartItems[Number(index)];
    } else {
      const merchState = loadedState as MerchState;
      existingItem = merchState.merchBasket[Number(index)];
    }

    if (existingItem) {
      setCount(Number(existingItem.quantity));
    }
  }, [itemId]);

  useEffect(() => {
    if (count >= 1) {
      dispatch(updateItemQuantity({ id: String(index), quantity: count, slug: slug }));
    }
  }, [count]);

  const handleCount = (action: string) => {
    action === '+'
      ? setCount((prevState) => prevState + 1)
      : count > 1
      ? setCount((prevState) => prevState - 1)
      : dispatch(updateItemQuantity({ id: String(index), quantity: 0, slug: slug }));
  };

  return (
    <div className={cls['button-counter']}>
      <button
        className={cn(cls['button-counter__button'], count < 2 ? cls.delete : cls.minus)}
        onClick={() => handleCount('-')}></button>
      <span className={cls['button-counter__count']}>{count < 1 ? null : count}</span>
      <button className={cn(cls['button-counter__button'], cls.plus)} onClick={() => handleCount('+')}></button>
    </div>
  );
}
