import ButtonDelete from '@/components/Buttons/ButtonDelete/ButtonDelete';
import OrderItem from '../OrderItem/OrderItem';
import { updateMerchItemQuantity } from '@/redux/Merch/MerchSlice';
import { updateCartItemQuantity } from '@/redux/ShopCartState/ShopCartStateSlice';
import cls from './OrderList.module.scss';
import { useAppDispatch } from '@/hooks/useSelectors';
import { useLocation } from 'react-router-dom';
import { setTypeModal } from '@/redux/Modals/Modals';

interface IBasket {
  basket: any;
}

export default function OrderList({ basket }: IBasket) {
  const location = useLocation();
  const dispatch = useAppDispatch();

  const handelModalClearBasket = () => {
    if (location.pathname.replace('/', '') === 'order') {
      dispatch(setTypeModal({ isOpen: true, parameter: 'foodBasketClear', linkNavigate: '' }));
    } else {
      dispatch(setTypeModal({ isOpen: true, parameter: 'merchBasketClear', linkNavigate: '' }));
    }
  };

  return (
    <>
      <div className={cls['order-list']}>
        <div className={cls['order-list__header']}>
          <h4 className={cls['order-list__title']}>Ваш Заказ</h4>
          <ButtonDelete onClick={() => handelModalClearBasket()} />
        </div>
        <ul className={cls['order-list__list']}>
          {basket.map((item: any, index: number) => (
            <OrderItem
              change={item.change}
              food={item}
              updateItemQuantity={item.slug === 'merch' ? updateMerchItemQuantity : updateCartItemQuantity}
              index={index}
              id={item.id}
              key={index}
              image={item.image}
              title={item.title}
              ml={item.ml}
              gram={item.gram}
              quantity={Number(item.quantity)}
              slug={item.slug}
              frontChangeItems={item.frontChangeItems}
            />
          ))}
        </ul>
      </div>
    </>
  );
}
