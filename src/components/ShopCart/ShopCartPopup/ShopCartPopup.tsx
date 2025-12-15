import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  addToCart,
  loadStateFromLocalStorage,
  recommendationsShopCart,
  updateCartItemQuantity
} from '@/redux/ShopCartState/ShopCartStateSlice';
import Button from '../../Buttons/Button/Button';
import ButtonDelete from '../../Buttons/ButtonDelete/ButtonDelete';
import OftenOrders from '../../OftenOrders/OftenOrders';
import ClearCartPopup from '../../Popup/ClearCartPopup/ClearCartPopup';
import Popup from '../../Popup/Popup';
import ShopCartList from '../ShopCartList/ShopCartList';
import icoClose from '@/assets/icons/ico-close.svg';
import cls from './ShopCartPopup.module.scss';
import cn from 'classnames';
import 'swiper/css';
import 'swiper/css/free-mode';
import { useTranslation } from 'react-i18next';
import OrderBonus from '../OrderBonus/OrderBonus';
import { addToCartMerch, updateMerchItemQuantity } from '@/redux/Merch/MerchSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Navigation } from 'swiper';
import 'swiper/css';
import 'swiper/css/free-mode';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function ShopCart() {
  const [t] = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [orderCount, setOrderCount] = useState(0);

  const [width, setWidth] = useState<number>(window.innerWidth);
  const { totalPrice, cartItems, recommendations } = useAppSelector((state) => state.shopCart);
  
  const { userAuth } = useAppSelector((state) => state.user);
  const { percent } = useAppSelector((state) => state.profileUpdate.profile);
  const { parameter } = useAppSelector((state) => state.modals.data);
  const { checkMerchBasket, merchBasket, totalPriceMerch } = useAppSelector((state) => state.merch);
  const oftenOrders = useAppSelector((state) => state.menu.food);
  const bodyRef = useRef(document.body);
  const checkTypeBasket = parameter === 'basket';

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [width]);

  const user = localStorage.user;
  const [showClearCartPopup, setShowClearCartPopup] = useState(false);

  const handleShowClearCartPopup = () => {
    setShowClearCartPopup(true);
  };

  const handleCloseClearCartPopup = () => {
    setShowClearCartPopup(false);
  };

  const handleCloseShopCart = (e: React.SyntheticEvent) => {
    dispatch(setTypeModal({ isOpen: false, parameter: '', clickBackdrop: true }));
    e.stopPropagation();
  };

  const handleOpenAuth = () => {
    if (userAuth) {
      navigate(checkTypeBasket ? '/order' : '/order_merch')
    } else {
      dispatch(setTypeModal({ isOpen: true, parameter: 'auth', link: checkTypeBasket ? '/order' : '/order_merch', clickBackdrop: true }));
    }
  };

  useEffect(() => {
    dispatch(recommendationsShopCart(cartItems));
  }, [cartItems, oftenOrders, cartItems]);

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
      checkTypeBasket
        ? dispatch(
            updateCartItemQuantity({
              id: slug !== 'combo' ? Number(id) : Number(index),
              quantity: orderCount,
              slug: slug
            })
          )
        : dispatch(updateMerchItemQuantity({ id: Number(id), quantity: orderCount }));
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
      const newItemMerh = {
        id: String(id),
        quantity: 1,
        image: image,
        price: price,
        title: title,
        slug: 'merch'
      };
      checkTypeBasket ? dispatch(addToCart(newItem)) : dispatch(addToCartMerch(newItemMerh));
    }
  };

  return (
    <>
      <Popup open={showClearCartPopup} setClose={handleCloseClearCartPopup}>
        <ClearCartPopup type={parameter === 'basket' ? 'foodBasketClear' : 'merchBasketClear'} />
      </Popup>
      
      <div className={cls['shopcart']} onClick={(e: React.SyntheticEvent) => e.stopPropagation()}>
        <button onClick={handleCloseShopCart} className={`${cls['shopcart__left-close']}`}>
          <img src={icoClose} alt="close" />
        </button>
        <div className={cls['shopcart__top']}>
          <div className={cls['shopcart__top-header']}>
            <h4 className={cls['shopcart__title']}>{checkTypeBasket ? t('order.order') : t('order.orderMerch')}</h4>
            <ButtonDelete onClick={handleShowClearCartPopup} />
          </div>
        </div>
        <div className={cn(cls['shopcart__main'], checkMerchBasket && cls['shopcart__mainMerch'])}>
          <ShopCartList product={checkTypeBasket ? cartItems : merchBasket} type={checkTypeBasket ? 'food' : 'merch'} />
        </div>

        <div className={cls['shopcart__footer']}>
          {checkTypeBasket && (
            <div className={cls['shopcart__footer-bonus']}>
              <p>{t('order.accrualBonuses')}</p>
              <OrderBonus bonus={totalPrice / percent} />
            </div>
          )}

          <div className={cls['shopcart__footer-bottom']}>
            {checkTypeBasket && recommendations?.length > 0 &&
            <div className={cls['shopcart__footer-rec']}>
              <div className={cls['shopcart__recomended']}>
                <h4 className={cls['shopcart__recomended-title']}>{t('basket.combination')}</h4>
                <div className={cls['shopcart__recomended-swiper']}>
                  {recommendations?.length >= 3 ? (
                    <Swiper
                      pagination={{
                        clickable: true
                      }}
                      navigation={true}
                      mousewheel={{
                        forceToAxis: true
                      }}
                      className="mySwiper"
                      slidesPerView={
                        window.innerWidth >= 650
                          ? 2.6
                          : window.innerWidth >= 600
                          ? 2.2
                          : window.innerWidth >= 500
                          ? 2
                          : window.innerWidth >= 400
                          ? 1.6
                          : 1.4
                      }
                      spaceBetween={20}
                      modules={[Mousewheel, Navigation]}>
                      {recommendations?.length >= 3 &&
                        checkTypeBasket &&
                        oftenOrders.categories.length > 0 &&
                        recommendations?.map((item, index) => (
                          <SwiperSlide key={item.id}>
                            <OftenOrders
                              index={index}
                              key={index}
                              handleClick={handleAddToCart}
                              id={item.id}
                              image={item.image}
                              title={item.title}
                              price={item.price}
                              slug={item.slug}
                              ml={item.ml}
                              gram={item.gram}
                            />
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  ) : (
                    <div className={cls['shopcart__recomended-swiper']}>
                      {recommendations?.length > 0 &&
                        checkTypeBasket &&
                        oftenOrders.categories.length > 0 &&
                        recommendations?.map((item, index) => (
                          <OftenOrders
                            index={index}
                            key={index}
                            handleClick={handleAddToCart}
                            id={item.id}
                            image={item.image}
                            title={item.title}
                            price={item.price}
                            slug={item.slug}
                            ml={item.ml}
                            gram={item.gram}
                          />
                        ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            }
            <div className={cls['shopcart__footer-total']}>
              <span className={cls['shopcart__total']}>{checkTypeBasket ? totalPrice : totalPriceMerch}</span>
              {/* {user ? (
                <Link to={checkTypeBasket ? '/order' : '/order_merch'} className={cls['shopcart__footer__btn']}>
                  <Button
                    disabled={false}
                    text={t('basket.goToPayment')}
                    maxwidth={401}
                    handlerClick={handleGoToOrder}
                  />
                </Link>
              ) : ( */}
                <Button disabled={false} text={t('basket.goToPayment')} maxwidth={401} handlerClick={handleOpenAuth} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
