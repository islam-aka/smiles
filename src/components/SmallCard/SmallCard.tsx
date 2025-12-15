import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ButtonChoose from '@/components/Buttons/ButtonChoose/ButtonChoose';
import LoadableImage from '@/components/LoadableImage/LoadableImage';
import { Food } from '@/redux/Menu/types';
import { addToCart, updateCartItemQuantity, removeFromCart } from '@/redux/ShopCartState/ShopCartStateSlice';
import { setNotification } from '@/redux/Profile/ProfileUpdateSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import cls from './SmallCard.module.scss';

type CardProps = {
  food: Food;
  children?: string;
  popular?: boolean;
  image: string;
  price: string | number | null;
  title: string;
  type: string;
  index: number;
};

export default function SmallCard({ food, popular, type, index }: CardProps) {
  const [t] = useTranslation();
  const { image, price, title, slug, id, gram, ml, often_orders, promotion_price } = food;

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.shopCart.cartItems);

  const handleDetailOpen = () => {
    navigate(`/${type}/${id}`);
  };

  const handleAddToCart = (itemId: string) => {
    const existingItem: any = cartItems.find((item: any) => String(item.id) === String(itemId));
    if (existingItem) {
      const newQuantity = existingItem.quantity + 1;
      existingItem.quantity = newQuantity;
      dispatch(updateCartItemQuantity({ id: String(itemId), quantity: newQuantity, slug: 'menu' }));
      return;
    }

    const newItem = {
      id: itemId,
      quantity: existingItem ? existingItem.quantity : 1,
      image: image,
      price: promotion_price || price,
      title: title,
      slug: type === 'food' ? slug : type,
      often_orders: often_orders,
      ml,
      gram
    };
    dispatch(addToCart(newItem));
  };

  const pushNotification = () => {
    dispatch(
      setNotification({
        phone_number: '',
        order_id: 1,
        status: 15,
        courier_name: '',
        deliver: false
      })
    );
  };

  return (
    <>
      <li className={cls.card}>
        {popular && <span className={cls.card__popular}>хит</span>}
        <div className={cls.card__left} onClick={handleDetailOpen}>
          <div className={cls.card__image}>
            <LoadableImage src={image} alt={title} />
          </div>
          <article className={cls.card__info}>
            <div className={cls['card__info-wrap']}>
              <p className={cls.card__cost}>{promotion_price ? promotion_price : price}</p>
              <h3 className={cls.card__title}>{title}</h3>
              {type !== 'combo' ? (
                gram ? (
                  <p className={cls.card__weight}>{`${gram} ${t('products.gram')}`}</p>
                ) : (
                  <p className={cls.card__weight}>{`${ml} ${t('products.ml')}`}</p>
                )
              ) : (
                <></>
              )}
            </div>
            <div className={cls['card__btn-mobile']}>
              <ButtonChoose
                index={index}
                handleDetailOpen={handleDetailOpen}
                type={type}
                handleClick={() => handleAddToCart(String(id))}
                updateQuantity={updateCartItemQuantity}
                itemId={String(id)}
                productItem={cartItems}
                oftenOrders={often_orders}
                removeFromCart={removeFromCart}
                setNotification={pushNotification}
              />
            </div>
          </article>
        </div>
        <div className={cls['card__btn']}>
          <ButtonChoose
            index={index}
            handleDetailOpen={handleDetailOpen}
            type={type}
            handleClick={() => handleAddToCart(String(id))}
            updateQuantity={updateCartItemQuantity}
            itemId={String(id)}
            productItem={cartItems}
            oftenOrders={often_orders}
            removeFromCart={removeFromCart}
            setNotification={pushNotification}
          />
        </div>
      </li>
    </>
  );
}
