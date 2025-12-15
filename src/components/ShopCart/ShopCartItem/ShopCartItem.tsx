import { useTranslation } from 'react-i18next';
import ButtonCounter from '@/components/Buttons/ButtonCounter/ButtonCounter';
import { Food, IChangeIngredient } from '@/redux/Menu/types';
import { getDetailCardBySlug, setDetailCardSlug } from '@/redux/DetailCard/DetailCardSlice';
import cls from './ShopCartItem.module.scss';
import { useAppDispatch } from '@/hooks/useSelectors';
import { useNavigate } from 'react-router-dom';

type Item = {
  image?: string;
  title?: string;
  quantity: number;
  id: number | string;
  cost: number | string;
  ml?: number | string | null;
  gram?: number | string | null;
  updateItemQuantity: Function;
  slug: string;
  index: number | string;
  frontChangeItems: IChangeIngredient[];
  food: Food;
  change: boolean;
};

export default function ShopCartItem({
  quantity,
  cost,
  updateItemQuantity,
  index,
  frontChangeItems,
  food,
  change
}: Item) {
  const { image, title, slug, id, gram, ml } = food;
  const [t] = useTranslation();
  const totalCost = Number(cost) * quantity;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  if (quantity === 0) {
    return null;
  }

  const handleDetailOpen = () => {
    const ids = parseInt(id.toString());
    dispatch(setDetailCardSlug({ slug: slug, id: ids }));
    dispatch(getDetailCardBySlug(food));
    navigate(`/${slug}-change/${food.frontId}`);
  };
  
  return (
    <li className={cls['shopcart-item']}>
      <div className={cls['shopcart-item__left']}>
        <div className={cls['shopcart-item__img']}>
          <img src={image} alt={title} />
        </div>
        <div className={cls['shopcart-item__info']}>
          <h4 className={cls['shopcart-item__title']}>{title}</h4>
          <p className={cls['shopcart-item__descr']}>
            {slug !== 'combo' && slug !== 'merch' && (
              <div>
                <span>{gram && `${gram} ${t('products.gram')}`}</span>
                <span>{ml && `${ml} ${t('products.ml')}`}</span>
                <span>{gram === ml && `${quantity} ${t('products.sht')}`}</span>
              </div>
            )}
            {slug === 'merch' && (
              <span>
                {quantity} {t('products.sht')}
              </span>
            )}
          </p>
          <div className={cls['shopcart-item__change']}>
            {frontChangeItems?.length > 0 && <p>Измененно на:</p>}
            {frontChangeItems?.map((item: IChangeIngredient, index: number) => (
              <span key={index}>
                {item.title}
                {frontChangeItems.length - 1 !== index && ', '}
              </span>
            ))}
            {slug === 'combo' && change && (
              <button onClick={handleDetailOpen} className={cls['shopcart-item__change-btn']}>
                Изменить
              </button>
            )}
          </div>
        </div>
      </div>
      <div className={cls['shopcart-item__right']}>
        <span className={cls['shopcart-item__cost']}>{totalCost}</span>
        <ButtonCounter
          slug={slug}
          quantity={quantity}
          key={id}
          itemId={id}
          updateItemQuantity={updateItemQuantity}
          index={index}
        />
      </div>
    </li>
  );
}
