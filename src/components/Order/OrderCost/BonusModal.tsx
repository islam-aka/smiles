import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import cls from './OrderCost.module.scss'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import OrderBonus from '@/components/ShopCart/OrderBonus/OrderBonus';
import OrderInput from '../OrderInput/OrderInput';
import IconLogo from '@/assets/icons/icon-logo-bonus.svg?react';
import { setBonusValue } from '@/redux/ShopCartState/ShopCartStateSlice';
import { setTypeModal } from '@/redux/Modals/Modals';

const BonusModal = () => {
  const [t] = useTranslation();
  const dispatch = useAppDispatch();

  const [done, setDone] = useState(false);

  const { bonusValue, totalPrice } = useAppSelector((state) => state.shopCart);
  const storedOrder = useAppSelector((state) => state.orderCreate.order);
  const { profile } = useAppSelector((state) => state.profileUpdate);
  const [bonusError, setBonusError] = useState('');
  const maxBonus = storedOrder.deliver ? (profile.bonus < totalPrice ? profile.bonus : totalPrice) : totalPrice - 35;


	const handleBonusChange = (e: number) => {
    if (totalPrice < 35) {
      return null;
    }
    if (e > profile.bonus) {
      dispatch(setBonusValue(maxBonus));
      setBonusError(`${t('order.errorBonuses')}`);
      setTimeout(() => {
        setBonusError('');
      }, 3000);
    } else {
      if (e <= maxBonus) {
        dispatch(setBonusValue(e));
        setBonusError('');
      } else {
        setBonusError(`${t('order.maxBonuses')}`);
        dispatch(setBonusValue(maxBonus));
        setTimeout(() => {
          setBonusError('');
        }, 3000);
      }
    }
  };

	return (
		<>
		{profile.bonus > 0 ? (
			<div className={cls['bonus__good']}>
				<div className={cls['bonus__good-title']}>
					<h3>{t('order.bonuses')}</h3>
					<OrderBonus bonus={profile.bonus} />
				</div>
				<p>
					{t('order.youСanUse')} 0 до{' '}
					{storedOrder.deliver ? (profile.bonus < totalPrice ? profile.bonus : totalPrice) : totalPrice - 35}{' '}
					бонусов
				</p>
				<OrderInput
					border={'1px solid #dddcda'}
					type="number"
					name="bonus"
					title="использовать бонусов"
					placeholder="0"
					value={String(bonusValue)}
					error={bonusError || ''}
					onChange={(value: string) => handleBonusChange(Number(value))}
				/>
				{bonusError !== '' && <h5 className={cls['bonus__good-error']}>{bonusError}</h5>}
				<button
					onClick={() => {
						dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }))
					}}
					className={cls['btn']}>
					{t('order.sendBonus')}
				</button>
			</div>
		) : (
			<div className={cls['bonus__none']}>
				<IconLogo />
				<h3>{t('order.notBonuses')}</h3>
				<p>совершайте покупки и получайте бонусы!</p>
				<button onClick={() => setDone(false)} className={cls['btn']}>
					{t('iSee')}
				</button>
			</div>
		)}
	</>
	)
}

export default BonusModal