import { useDispatch } from 'react-redux';
import { getDetailCardBySlug, setDetailCardSlug } from '@/redux/DetailCard/DetailCardSlice';
import { Food, IChangeIngredient } from '@/redux/Menu/types';
import ButtonCounter from '../../Buttons/ButtonCounter/ButtonCounter';
import cls from './OrderItem.module.scss';
import { TypedDispatch } from '@/redux/store';
import { t } from 'i18next';
import { useNavigate } from 'react-router-dom';

type Item = {
  image?: string;
  title?: string;
  quantity: number;
  id: number | string;
  ml?: number | string | null;
  gram?: number | string | null;
  updateItemQuantity: Function;
  slug: string;
  index: number | string;
  frontChangeItems: IChangeIngredient[];
  food: Food;
  change: boolean;
};

export default function OrderItem({ quantity, updateItemQuantity, index, frontChangeItems, food, change }: Item) {
  const { image, title, slug, id, price, gram, ml } = food;
  const dispatch = useDispatch<TypedDispatch>();
  const navigate = useNavigate();
  const totalCost = Number(price) * quantity;
  const handleDetailOpen = () => {
    navigate(`/${slug}/${id}`);
    const ids = parseInt(id.toString());
    dispatch(setDetailCardSlug({ slug: slug, id: ids }));
    dispatch(getDetailCardBySlug(food));
  };

  return (
    <li className={cls['item']}>
      <div className={cls['item__left']}>
        <div className={cls['item__img']}>
          <img src={image} alt={title} />
        </div>
        <div className={cls['item__info']}>
          <h4 className={cls['item__title']}>{title}</h4>
          <div className={cls['item__descr']}>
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
            <div className={cls['change']}>
              {frontChangeItems?.length > 0 && <p>Измененно на:</p>}
              {frontChangeItems?.map((item: IChangeIngredient, index: number) => (
                <span key={index}>
                  {item.title}
                  {frontChangeItems.length - 1 !== index && ', '}
                </span>
              ))}
              {slug === 'combo' && change && (
                <button onClick={handleDetailOpen} className={cls['btn']}>
                  Изменить
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className={cls['item__right']}>
        <span className={cls['item__cost']}>{totalCost}</span>
        <ButtonCounter
          slug={slug}
          quantity={quantity}
          itemId={id}
          updateItemQuantity={updateItemQuantity}
          index={index}
        />
      </div>
    </li>
  );
}
