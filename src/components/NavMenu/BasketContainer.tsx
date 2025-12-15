import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { RootState, TypedDispatch } from '../../redux/store';
import BasketIco from '../../assets/icons/icon-food-basket.svg?react';
import MerchIco from '../../assets/icons/icon-merch.svg?react';
import cls from './BasketContainer.module.scss';
import { setTypeModal } from '@/redux/Modals/Modals';
import { TypeModal } from '@/redux/Modals/types';

const BasketContainer = () => {
  const dispatch = useDispatch<TypedDispatch>();
  const merchBasket = useSelector((state: RootState) => state.merch.merchBasket);
  const cartItems = useSelector((state: RootState) => state.shopCart.cartItems);
  const totalPrice = useSelector((state: RootState) => state.shopCart.totalPrice);
  const totalLength = useSelector((state: RootState) => state.shopCart.totalLength);
  const totalPriceMerch = useSelector((state: RootState) => state.merch.totalPriceMerch);
  const totalMerchLength = useSelector((state: RootState) => state.merch.totalLength);

  const handleShopCartClick = (type: TypeModal) => {
    dispatch(setTypeModal({isOpen: true, parameter: type, clickBackdrop: false}))
  };

  return (
    <div className={cls['container']}>
      {cartItems.length > 0 && (
        <div className={cls['shopCart']} onClick={() => handleShopCartClick('basket')}>
          <div className={merchBasket.length < 1 ? cls['quantityRow'] : cls['quantityCol']}>
            <BasketIco />
            <p className={cls['price']}>{totalLength}</p>
          </div>

          {merchBasket.length < 1 && <p className={cls['text']}>Заказать</p>}
          <p className={cls['price']}>{totalPrice} Т</p>
        </div>
      )}

      {merchBasket.length > 0 && (
        <div className={cls['merch']} onClick={() => handleShopCartClick('merchBasket')}>
          <div className={cartItems.length < 1 ? cls['quantityRow'] : cls['quantityCol']}>
            <MerchIco />
            <p className={cls['price']}>{totalMerchLength}</p>
          </div>
          {cartItems.length < 1 && <p className={cls['text']}>Заказать</p>}
          <p className={cls['price']}>{totalPriceMerch} Т</p>
        </div>
      )}
    </div>
  );
};

export default BasketContainer;
