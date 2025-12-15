import React, { useState, useEffect, useRef } from 'react';
import cn from 'classnames';
import DetailNutritionalList from '../DetaiNutritionalList/DetailNutritionalList';
import Button from '../../Buttons/Button/Button';
import cls from './DetailCard.module.scss';
import {
  CartItem,
  addToCart,
  addToCartCombo,
  changeComboShopCart,
  loadStateFromLocalStorage,
  updateCartItemQuantity
} from '@/redux/ShopCartState/ShopCartStateSlice';
import { DetailCardProps } from './types';
import DetailProductCard from '../../DetailProductCard/DetailProductCard';
import { useTranslation } from 'react-i18next';
import { MerchTypeBasket, addToCartMerch, loadStateFromLocalStorageMerch } from '@/redux/Merch/MerchSlice';
import { setNotification } from '@/redux/Profile/ProfileUpdateSlice';
import { IChangeIngredient } from '@/redux/Menu/types';
import ChangeIngredients from '../../DetailProductCard/ChangeIngredients';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { useNavigate, useParams } from 'react-router-dom';
import { IDetailCard, EmptyDetail } from '@/redux/DetailCard/types';
import { getDetailCardBySlug, setDetailCardSlug } from '@/redux/DetailCard/DetailCardSlice';

export default function DetailCard({ foodSlug, updateQuantity, removeFromCart }: DetailCardProps) {
  const [t, i18n] = useTranslation();
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useAppDispatch();
  const bodyRef = useRef(document.body);

  const [check, setCheck] = useState<{
    bool: boolean;
    id: number;
    titleCategory: string;
    changeId: number;
  }>({ bool: false, id: 0, titleCategory: '', changeId: 0 });

  const cartItems = useAppSelector((state) => state.shopCart.cartItems);
  const merchBasket = useAppSelector((state) => state.merch.merchBasket);
  const { data, loading } = useAppSelector((state) => state.detailCard);
  const { dataMerch } = useAppSelector((state) => state.detailCard);

  const currentItem =
    foodSlug !== 'merch'
      ? cartItems.find((item) => String(item.id) === String(data.id))
      : merchBasket.find((item) => String(item.id) === String(dataMerch.id));
  const currentQuantity = currentItem ? currentItem.quantity : 0;

  const currentItemIndex =
    foodSlug !== 'merch'
      ? cartItems.findIndex((item) => String(item.id) === String(data.id))
      : merchBasket.findIndex((item) => String(item.id) === String(dataMerch.id));

  const [isActive, setIsActive] = useState<boolean>(false);
  const [comboIngredients, setComboIngredients] = useState<IChangeIngredient[]>([]);
  const [orderCount, setOrderCount] = useState(Number(currentQuantity));
  const [change_items, setChange_items] = useState<IChangeIngredient[]>([]);

  const [food, setFood] = useState<IDetailCard>({ ...EmptyDetail });

  useEffect(() => {
    setFood({ ...data });
  }, [data]);

  const handleCloseShopCart = () => {
    bodyRef.current.classList.remove('over-hidden');
  };

  useEffect(() => {
    bodyRef.current.classList.add('over-hidden');
  }, []);

  useEffect(() => {
    setOrderCount(Number(currentQuantity));
  }, [currentQuantity]);

  const handleClose = () => {
    setFood(EmptyDetail);
    dispatch(getDetailCardBySlug(EmptyDetail));
    setComboIngredients([]);
    dispatch(setDetailCardSlug({ slug: '', id: 0 }));
    handleCloseShopCart();
    setIsActive(false);
    params.id ? navigate(`/`) : navigate(`/merch`);
  };

  const changeClick = (id: number, title: string) => {
    setIsActive(!isActive);
    setCheck({ ...check, id: id, titleCategory: title });
  };

  useEffect(() => {
    if (foodSlug === 'combo') {
      const updatedComboIngredients = [...food.change_items];
      setComboIngredients(updatedComboIngredients);
    }
  }, [food]);

  const nutritional =
    foodSlug !== 'merch'
      ? [
          {
            title: t('products.KJ'),
            value: data.nutritional_value
          },
          {
            title: t('products.kCal'),
            value: data.kcal
          },
          {
            title: t('products.fats'),
            value: data.fat
          },
          {
            title: t('products.squirrels'),
            value: data.proteins
          },
          {
            title: t('products.carbohydrates'),
            value: data.carbohydrates
          }
        ]
      : [
          {
            title: t('merch.size'),
            value: dataMerch.size
          },
          {
            title: t('merch.material'),
            value: dataMerch.material
          }
        ];

  const handleAddToCart = () => {
    setOrderCount((prevCount) => prevCount + 1);
    const loadedState = loadStateFromLocalStorage();
    const loadedStateMerch = loadStateFromLocalStorageMerch();

    const existingItem: any =
      foodSlug !== 'merch'
        ? loadedState.cartItems.find((item: CartItem) => item.id === data.id)
        : loadedStateMerch.merchBasket.find((item: MerchTypeBasket) => item.id === data.id);

    if (foodSlug !== 'merch') {
      if (foodSlug !== 'combo') {
        if (existingItem) {
          existingItem.quantity = orderCount;
          dispatch(
            updateCartItemQuantity({
              id: Number(data.id),
              quantity: orderCount,
              slug: food.slug
            })
          );
          return;
        } else {
        }
      } else {
        const newItem = createFoodToBasket();
        if (foodSlug === 'combo') {
          food.frontId === undefined
            ? dispatch(addToCartCombo(newItem))
            : dispatch(changeComboShopCart({ newItem: newItem, frontId: food.frontId }));
        } else {
          dispatch(addToCart(newItem));
        }
        dispatch(
          setNotification({
            phone_number: '',
            order_id: 1,
            status: 15,
            courier_name: '',
            deliver: false
          })
        );
      }
    }
    handleCloseShopCart();
    handleClose();
  };

  const handleAddToCartFood = () => {
    setOrderCount((prevCount) => prevCount + 1);
    const newItem = {
      id: String(data.id),
      quantity: orderCount + 1,
      image: data.image,
      price: data.price,
      title: data.title,
      slug: data.slug,
      oftenOrders: data.often_orders_with,
      ml: data.ml,
      gram: data.gram
    };
    dispatch(addToCart(newItem));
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

  const handleAddToCartMecrh = () => {
    const newItem = {
      ...dataMerch,
      quantity: 1,
      slug: 'merch',
      price: String(dataMerch.price)
    };
    dispatch(addToCartMerch(newItem));
  };

  const createFoodToBasket = () => {
    return {
      id: String(data.id),
      category: data.category,
      quantity: foodSlug !== 'combo' ? orderCount + 1 : 1,
      image: data.image,
      price: data.price,
      title: data.title,
      slug: foodSlug,
      oftenOrders: data.often_orders_with,
      ml: data.ml,
      gram: data.gram,
      frontChangeItems: change_items,
      change_items: data.change_items,
      promotion_price: data.promotion_price,
      food: food.food,
      description: data.description,
      frontId:
        food.frontId !== undefined ? food.frontId : Math.ceil(Math.random() * 100 + Math.ceil(Math.random() * 100)),
      change: comboIngredients.length > 0
    };
  };

  const changeCount = (e: React.SyntheticEvent, nameBtn: string) => {
    e.stopPropagation();

    switch (nameBtn) {
      case 'plus':
        dispatch(
          updateQuantity({
            id: String(currentItemIndex),
            quantity: orderCount + 1
          })
        );
        setOrderCount((prevCount) => prevCount + 1);
        break;
      case 'minus':
        setOrderCount((prevCount) => prevCount - 1);
        dispatch(
          updateQuantity({
            id: String(currentItemIndex),
            quantity: orderCount - 1
          })
        );
        break;
      case 'cancel':
        setOrderCount(0);
        dispatch(removeFromCart(String(currentItemIndex)));
        break;
    }
  };

  const changeHandlerIngredients = (id: number) => {
    setCheck({ ...check, changeId: id });
  };
  const handleAddToChangeIngredients = () => {
    const items = food.frontChangeItems?.length > 0 ? [...food.frontChangeItems, ...change_items] : [...change_items];
    const searchItem = food.change_items?.find((item) => item.id === check.changeId);
    if (searchItem) {
      const filters = items.filter((item) => item.category_id !== searchItem?.category_id);
      const uniqueIds = new Set();
      const uniqueData = filters.filter((item) => {
        if (!uniqueIds.has(item.category_id)) {
          uniqueIds.add(item.category_id);
          return true;
        }
        return false;
      });

      setChange_items([...uniqueData, searchItem]);
      const updated = food.food?.map((elem) =>
        elem.category === searchItem.category_id
          ? {
              ...elem,
              title: searchItem.title,
              image: searchItem.image,
              id: searchItem.id
            }
          : elem
      );
      updateData({ ...data, food: updated });
    }
    setIsActive(false);
  };

  const updateData = (updated: any) => {
    setFood(updated);
  };

  const checkTitle = () => {
    return i18n.language === 'ru'
      ? check.titleCategory === 'Соусы'
        ? 'Выберите соус'
        : 'Выберите Напиток'
      : check.titleCategory === 'kzkz'
      ? 'Выберите kzkz'
      : 'Выберите ksks';
  };

  return (
    <div className={cn(cls['detail'], foodSlug && cls.active)} onClick={handleClose}>
      <div className={cls['detail__content']} onClick={(e) => e.stopPropagation()}>
        <div className={cls['detail__img']}>
          <div className={cls['detail__hit']}></div>
          <div className={cls['detail__img-block']}>
            <img
              src={foodSlug !== 'merch' ? data.image : dataMerch.image}
              alt={foodSlug !== 'merch' ? data.title : dataMerch.title}
            />
          </div>

          <div className={cls['detail__halal']}></div>
        </div>
        <div className={cls['detail__info']}>
          {isActive ? (
            <ChangeIngredients
              setIsActive={setIsActive}
              isActive={isActive}
              title={data.title}
              ingredient={comboIngredients}
              categoryId={check.id}
              handelClick={changeHandlerIngredients}
              handleAddToChangeIngredients={handleAddToChangeIngredients}
            />
          ) : (
            <div className={!isActive ? cls['detail__info-topFull'] : cls['detail__info-top']}>
              <div className={!isActive ? cls['detail__info-top-bgLight'] : cls['detail__info-top-bgGray']}>
                {foodSlug !== 'merch'
                  ? foodSlug !== 'combo' &&
                    (data.gram || data.ml ? (
                      <span className={cls['detail__info-weight']}>
                        {data.gram && `${data.gram} г.`}
                        {data.ml && `${data.ml} мл.`}
                      </span>
                    ) : (
                      <span className={cls.empty}>``</span>
                    ))
                  : ''}
                {!isActive && <button className={cls['detail__close']} onClick={handleClose}></button>}
                <h3 className={cls['detail__info-title']}>
                  {isActive ? checkTitle() : foodSlug !== 'merch' ? data.title : dataMerch.title}
                </h3>
                <p className={cls['detail__info-desc']}>
                  {foodSlug !== 'merch' ? data.description : dataMerch.description}
                </p>
                <div className={cls['detail__info-productCardList']}>
                  {food?.food?.map((item) => {
                    return (
                      <DetailProductCard
                        id={item.id}
                        key={item.id}
                        title={item.title}
                        count={item.ingredients_food}
                        gram={item.gram}
                        image={item.image}
                        ml={item.ml}
                        ingredient={comboIngredients}
                        category={item.category}
                        setCheck={setCheck}
                        check={check}
                        changeClick={changeClick}
                      />
                    );
                  })}
                </div>
                {data.nutritional_value || data.kcal || data.fat || data.proteins || data.carbohydrates ? (
                  <DetailNutritionalList nutritional={nutritional} foodSlug={foodSlug} />
                ) : (
                  ''
                )}
              </div>

              <div className={cls['detail__info-bottom']}>
                {!isActive && (
                  <span className={cls['detail__info-total']}>
                    {foodSlug !== 'merch'
                      ? typeof data.price === 'string'
                        ? data.price.slice(0, -3)
                        : null
                      : typeof dataMerch.price === 'string'
                      ? dataMerch.price.slice(0, -3)
                      : null}
                  </span>
                )}
                {foodSlug !== 'combo' ? (
                  orderCount > 0 ? (
                    <div className={cls['detail__info-buttons']}>
                      {orderCount > 1 ? (
                        <button className={cls['detail__info-minus']} onClick={(e) => changeCount(e, 'minus')}></button>
                      ) : (
                        <button
                          className={cls['detail__info-cancel']}
                          onClick={(e) => changeCount(e, 'cancel')}></button>
                      )}
                      {<span className={cls['detail__info-count']}>{orderCount}</span>}
                      <button className={cls['detail__info-plus']} onClick={(e) => changeCount(e, 'plus')}></button>
                    </div>
                  ) : (
                    <Button
                      text="Добавить в корзину"
                      handlerClick={foodSlug !== 'merch' ? handleAddToCartFood : handleAddToCartMecrh}
                      fontsize={16}
                      disabled={false}
                    />
                  )
                ) : (
                  <Button text="Добавить в корзину" handlerClick={handleAddToCart} fontsize={16} disabled={false} />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
