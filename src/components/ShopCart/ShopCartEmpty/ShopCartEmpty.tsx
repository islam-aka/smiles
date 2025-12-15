import cls from './ShopCartEmpty.module.scss';
import icoEmptyShopCart from '@/assets/icons/ico-empty-shopcart.svg';
import { RootState } from '@/redux/store';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import icoClose from '@/assets/icons/ico-close.svg';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { setTypeModal } from '@/redux/Modals/Modals';
import { useAppSelector } from '@/hooks/useSelectors';

export default function ShopCartEmpty() {
  const [t] = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { parameter } = useAppSelector((state) => state.modals.data);

  const showShopCart = useSelector((state: RootState) => state.shopCart.showShopCart);

  const userNavigateHome = () => {
    if (parameter === 'basket') {
      navigate('/')

    } else {
      navigate('/merch')
    }
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
  }

  return (
    <>
      <div className={`${cls['shopcart__wrapper']} ${showShopCart && cls.active} `} onClick={userNavigateHome}>
        <div className={cls['shopcart-empty']}>
          <button
            onClick={userNavigateHome}
            className={`${cls['shopcart-empty__left-close']}`}>
            <img src={icoClose} alt="close modal" className={cls['shopcart-empty__left-close__img']} />
          </button>
          <img src={icoEmptyShopCart} alt="shopcart is empty" className={cls['shopcart-empty__img']} />
          <h5 className={cls['shopcart-empty__title']}>{t('basket.empty')}</h5>
          <p className={cls['shopcart-empty__desc']}>{t('basket.dishesMenu')}</p>
          <button
            onClick={userNavigateHome}
            className={cls['shopcart-empty__menu']}>
            {t('basket.goOverMenu')}
          </button>
        </div>
      </div>
    </>
  );
}
