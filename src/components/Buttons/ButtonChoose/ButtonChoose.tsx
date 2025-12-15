import React, { useState, useEffect } from 'react';
import cn from 'classnames';
import buttonMinus from '@/assets/icons/buttonMinus.svg';
import buttonCancel from '@/assets/icons/button-cancel.svg';
import buttonPlus from '@/assets/icons/button-plus.svg';
import { CartItem } from '@/redux/ShopCartState/ShopCartStateSlice';
import { MerchTypeBasket } from '@/redux/Merch/MerchSlice';
import { OftenOrderedWith } from '@/redux/Menu/types';
import cls from './Button.module.scss';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';

type ButtonChooseProps = {
  gap?: boolean;
  itemId: string;
  handleClick: (data: any) => void;
  updateQuantity: any;
  productItem: CartItem[] | MerchTypeBasket[];
  removeFromCart: any;
  oftenOrders?: OftenOrderedWith[];
  setNotification?: () => void;
  type?: string;
  handleDetailOpen?: () => void;
  index: number;
};

function ButtonChoose({
  index,
  type,
  gap,
  itemId,
  handleClick,
  updateQuantity,
  productItem,
  removeFromCart,
  setNotification,
  handleDetailOpen
}: ButtonChooseProps) {
  const dispatch = useAppDispatch();
  const { language } = useAppSelector((state) => state.user);
  const currentItem = productItem.find((item: CartItem | MerchTypeBasket) => String(item.id) === String(itemId));
  const currentQuantity = currentItem ? currentItem.quantity : 0;
  const [orderCount, setOrderCount] = useState(Number(currentQuantity));

  useEffect(() => {
    setOrderCount(Number(currentQuantity));
  }, [currentQuantity]);

  useEffect(() => {
    const existingItem = productItem.find((item: any) => item.id === itemId);
    if (existingItem) {
      setOrderCount(Number(existingItem.quantity));
    }
  }, [itemId]);

  const onButtonClick = (e: React.SyntheticEvent) => {
    if (type !== 'combo') {
      setNotification && setNotification();
      e.stopPropagation();
      setOrderCount(1);
      handleClick(itemId);
    } else {
      handleDetailOpen && handleDetailOpen();
    }
  };

  const changeCount = (e: React.SyntheticEvent, nameBtn: string) => {
    e.stopPropagation();
    switch (nameBtn) {
      case 'plus':
        dispatch(
          updateQuantity({
            id: String(index),
            quantity: orderCount + 1,
            type: 'menu'
          })
        );
        setOrderCount((prevCount) => prevCount + 1);
        break;
      case 'minus':
        setOrderCount((prevCount) => prevCount - 1);
        dispatch(
          updateQuantity({
            id: String(index),
            quantity: orderCount - 1,
            type: 'menu'
          })
        );
        break;
      case 'cancel':
        setOrderCount(0);
        dispatch(removeFromCart(String(index)));
        break;
    }
  };

  return (
    <div className={cn(cls.buttonContainer, gap ? cls['buttonContainer--gap'] : null)}>
      <div className={cls.buttonElem}>
        {type !== 'combo' ? (
          orderCount > 0 ? (
            <div className={cls.buttonContent}>
              {orderCount > 1 ? (
                <button onClick={(e) => changeCount(e, 'minus')}>
                  <img src={buttonMinus} alt="minus" />
                </button>
              ) : (
                <button onClick={(e) => changeCount(e, 'cancel')}>
                  <img src={buttonCancel} alt="plus" />
                </button>
              )}
              {<span className={cls.orderCount}>{orderCount}</span>}
              <button onClick={(e) => changeCount(e, 'plus')}>
                <img src={buttonPlus} alt="counter" />
              </button>
            </div>
          ) : (
            <div className={cls.buttonElem} onClick={(e) => onButtonClick(e)}>
              {language === 'ru' ? (
                <>
                  <span className={cls.btnRuSpan1}>В</span>
                  <span className={cls.btnRuSpan2}>Ы</span>
                  <span className={cls.btnRuSpan3}>Б</span>
                  <span className={cls.btnRuSpan4}>Р</span>
                  <span className={cls.btnRuSpan5}>А</span>
                  <span className={cls.btnRuSpan6}>Т</span>
                  <span className={cls.btnRuSpan7}>Ь</span>
                </>
              ) : (
                <>
                  <span className={cls.btnKzSpan1}>Т</span>
                  <span className={cls.btnKzSpan2}>A</span>
                  <span className={cls.btnKzSpan3}>Ң</span>
                  <span className={cls.btnKzSpan4}>Д</span>
                  <span className={cls.btnKzSpan5}>А</span>
                  <span className={cls.btnKzSpan6}>У</span>
                </>
              )}
            </div>
          )
        ) : (
          <div className={cls.buttonElem} onClick={(e) => onButtonClick(e)}>
            {language === 'ru' ? (
              <>
                <span className={cls.btnRuSpan1}>В</span>
                <span className={cls.btnRuSpan2}>Ы</span>
                <span className={cls.btnRuSpan3}>Б</span>
                <span className={cls.btnRuSpan4}>Р</span>
                <span className={cls.btnRuSpan5}>А</span>
                <span className={cls.btnRuSpan6}>Т</span>
                <span className={cls.btnRuSpan7}>Ь</span>
              </>
            ) : (
              <>
                <span className={cls.btnKzSpan1}>Т</span>
                <span className={cls.btnKzSpan2}>A</span>
                <span className={cls.btnKzSpan3}>Ң</span>
                <span className={cls.btnKzSpan4}>Д</span>
                <span className={cls.btnKzSpan5}>А</span>
                <span className={cls.btnKzSpan6}>У</span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ButtonChoose;
