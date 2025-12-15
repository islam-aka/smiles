import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { setBonusValue } from '@/redux/ShopCartState/ShopCartStateSlice';
import cls from './ClearCartPopup.module.scss';
import { useAppDispatch } from '@/hooks/useSelectors';
import { setTypeModal } from '@/redux/Modals/Modals';
import { clearCartMerch } from '@/redux/Merch/MerchSlice';
import { clearCart } from '@/redux/ShopCartState/ShopCartStateSlice';
import { TypeModal } from '@/redux/Modals/types';

export default function ClearCartPopup({ type }:{ type:TypeModal }) {
  const [t] = useTranslation();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleCleanCart = () => {
    type === 'foodBasketClear' ? dispatch(clearCart()) : dispatch(clearCartMerch())
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
    dispatch(setBonusValue(0));
    navigate('/');
  };

  const handleCancel = () => {
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
  };

  return (
    <>
      <div className={cls['clear']}>
        <p className={cls['clear__title']}>{t('basket.emptyTheTrash')}</p>
        <div className={cls['clear__btn']}>
          <button className={cls['clear__btn-left']} onClick={handleCleanCart}>
            {t('yes')}
          </button>
          <button className={cls['clear__btn-right']} onClick={handleCancel}>
            {t('no')}
          </button>
        </div>
      </div>
    </>
  );
}
