import SectionDevider from '../../SectionDevider/SectionDevider';
import cls from './OrderRec.module.scss';
import { RootState } from '@/redux/store';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import {
  addToCart,
  loadStateFromLocalStorage,
  recommendationsShopCart,
  updateCartItemQuantity
} from '@/redux/ShopCartState/ShopCartStateSlice';
import { useDispatch } from 'react-redux';
import OftenOrders from '../../OftenOrders/OftenOrders';
import { OftenOrderedWith } from '@/redux/Menu/types';
import { useTranslation } from 'react-i18next';

export default function OrderRec() {
  const [t] = useTranslation();
  const dispatch = useDispatch();
  const [orderCount, setOrderCount] = useState(0);
  const { recommendations, cartItems } = useSelector((state: RootState) => state.shopCart);

  useEffect(() => {
    dispatch(recommendationsShopCart(cartItems));
  }, [cartItems, cartItems]);

  const handleAddToCart = (
    id: number | string,
    image: string,
    price: string,
    title: string,
    slug: string,
    ml: number,
    gram: number,
    index: number
  ) => {
    setOrderCount((prevCount) => prevCount + 1);
    const loadedState = loadStateFromLocalStorage();
    const existingItem: any = loadedState.cartItems.find((item: any) => item.id === id);
    if (existingItem) {
      existingItem.quantity = orderCount;
      dispatch(updateCartItemQuantity({ id: Number(index), quantity: orderCount, slug: slug }));
      return;
    } else {
      const newItem = {
        id: String(id),
        quantity: 1,
        image: image,
        price: price,
        title: title,
        slug: slug,
        ml,
        gram
      };
      dispatch(addToCart(newItem));
    }
  };

  return (
    <div className={cls.container}>
      <SectionDevider text={t('basket.want')} str="order">
        <div className={cls.content}>
          {recommendations &&
            recommendations.map((item: OftenOrderedWith, index: number) => (
              <OftenOrders
                key={index}
                index={index}
                handleClick={handleAddToCart}
                id={item.id}
                image={item.image}
                title={item.title}
                price={item.price}
                slug={item.slug}
                ml={item.ml}
                gram={item.gram}
                type={'order'}
              />
            ))}
        </div>
      </SectionDevider>
    </div>
  );
}
