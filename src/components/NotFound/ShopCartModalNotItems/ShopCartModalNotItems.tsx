import Button from '@/components/Buttons/Button/Button';
import cls from './ShopCartModalNotItems.module.scss';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { setTypeModal } from '@/redux/Modals/Modals';
import { useEffect } from 'react';
import { clearCModalNotItems } from '@/redux/DetailCard/DetailCardSlice';

const ShopCartModalNotItems = () => {
  const [t] = useTranslation();
  const dispatch = useAppDispatch()
  const navigate = useNavigate();
  const modalNotItems = useAppSelector((state) => state.detailCard.modalNotItems);
  const cartItems = useAppSelector((state) => state.shopCart.cartItems);

  const onCloseModalNotItemsHome = () => {
    dispatch(clearCModalNotItems());
    navigate('/');
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
  };

  const onCloseModalNotItemsOrder = () => {
    navigate(cartItems.length > 0 ? '/order' : '/');
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
  };

  useEffect(() => {
  }, [])

  return (
    <div className={cls.modalNotItems}>
      <h2 className={cls.modalNotItems__title}>
        {modalNotItems.length > 1 ? 'Данные товары недоступны' : 'Данный товар недоступен'}
      </h2>
      <p className={cls.modalNotItems__subtitle}>
        {modalNotItems.length > 1
          ? 'Товары из вашего заказа временно недоступны и будут удалены. Продолжить оформление или вернуться в каталог?'
          : 'Товар из вашего заказа временно недоступен и будет удален. Вернуться в каталог?'}
      </p>
      <div className={cls.modalNotItems__list}>
        {modalNotItems.map((item) => (
          <div className={cls.item} key={item.id}>
            <div className={cls.item__img}>
              <img src={modalNotItems[0]?.image} alt="test" />
            </div>
            <div className={cls.item__info}>
              <p>{modalNotItems[0]?.title}</p>
              <div className={cls.item__subtitle}>
                <span> {`${modalNotItems[0]?.quantity} ${t('products.sht')} `}</span>
                <div className={cls.item__dot}></div>
                <span>
                  {modalNotItems[0]?.gram
                    ? `${modalNotItems[0]?.gram} ${t('products.gram')}`
                    : `${modalNotItems[0]?.ml} ${t('products.ml')}`}
                </span>
              </div>
            </div>
            <p className={cls.item__price}>{String(modalNotItems[0]?.price).slice(0, -3)}</p>
          </div>
        ))}
      </div>
      <div className={cls.modalNotItems__btn}>
        <Button text={t('basket.goOverMenu')} handlerClick={onCloseModalNotItemsHome} />
        {cartItems.length > 0 && <Button text="Перейти к оформлению" handlerClick={onCloseModalNotItemsOrder} />}
      </div>
    </div>
  );
};

export default ShopCartModalNotItems;
