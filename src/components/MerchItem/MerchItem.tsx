import { MerchType, MerchTypeBasket, addToCartMerch } from '@/redux/Merch/MerchSlice';
import ButtonChoose from '../Buttons/ButtonChoose/ButtonChoose';
import cls from './MerchItem.module.scss';
import LoadableImage from '../LoadableImage/LoadableImage';
import { updateMerchItemQuantity, removeFromCartMerch } from '@/redux/Merch/MerchSlice';
import { getDetailCardByMerch, setDetailCardSlug } from '@/redux/DetailCard/DetailCardSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';

type MerchItemProps = {
  item: MerchType;
  index: number;
};

export default function MerchItem({ item, index }: MerchItemProps) {
  const dispatch = useAppDispatch();
  const merchBasket = useAppSelector((state) => state.merch.merchBasket);
  const handleAddToCart = (itemId: string) => {
    const existingItem: any = merchBasket.find((item: MerchTypeBasket) => item.id === itemId);
    if (existingItem) {
      const newQuantity = existingItem.quantity + 1;
      existingItem.quantity = newQuantity;
      dispatch(updateMerchItemQuantity({ id: Number(itemId), quantity: newQuantity }));
      return;
    }

    const newItem = {
      ...item,
      quantity: existingItem ? existingItem.quantity : 1,
      slug: 'merch'
    };
    dispatch(addToCartMerch(newItem));
  };

  //

  const handleClick = () => {
    dispatch(setDetailCardSlug({ slug: 'merch', id: Number(item.id) }));
    dispatch(getDetailCardByMerch(item));
  };

  return (
    <>
      <li className={cls.card}>
        <div className={cls.card__image} onClick={handleClick}>
          <LoadableImage src={item.image} alt={item.title} />
        </div>
        <article className={cls.card__info}>
          <div className={cls['card__info-wrap']}>
            <p className={cls.card__cost}>{item.price}</p>
            <h3 className={cls.card__title}>{item.title}</h3>
          </div>
          <ButtonChoose
            index={index}
            handleClick={() => handleAddToCart(String(item.id))}
            updateQuantity={updateMerchItemQuantity}
            itemId={String(item.id)}
            productItem={merchBasket}
            removeFromCart={removeFromCartMerch}
          />
        </article>
      </li>
    </>
  );
}
