import React from 'react';
import cls from './AskGenderPopup.module.scss';
import Button from '../../Buttons/Button/Button';
import { useDispatch } from 'react-redux';
import { TypedDispatch } from '@/redux/store';
import { setSex } from '@/redux/Profile/ProfileUpdateSlice';
import { useTranslation } from 'react-i18next';

export default function AskGenderPopup() {
  const [t] = useTranslation();
  const dispatch = useDispatch<TypedDispatch>();
  const handleClickSex = (sex: number) => {
    dispatch(setSex(sex));
  };

  return (
    <>
      <div className={cls['gender']}>
        <p>{t('profile.yourGender')}</p>
        <div className={cls['gender__btns']}>
          <Button text={t('profile.woman')} maxwidth={194} handlerClick={() => handleClickSex(2)} />
          <Button text={t('profile.man')} maxwidth={194} handlerClick={() => handleClickSex(1)} />
        </div>
      </div>
    </>
  );
}
