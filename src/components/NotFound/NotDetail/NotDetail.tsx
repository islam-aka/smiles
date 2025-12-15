import React, { useEffect } from 'react';
import cls from './NotDetail.module.scss';
import IconNotFound from '@/assets/icons/icon-not-found.svg';
import Button from '@/components/Buttons/Button/Button';
import { useNavigate } from 'react-router-dom';

const NotDetail = () => {
  const navigate = useNavigate();

  const handleOnCloseByProp = () => {
    document.body.classList.remove('over-hidden');
    navigate('/');
  };
  useEffect(() => {
    document.body.classList.add('over-hidden');
  }, []);

  return (
    <div className={cls.container} onClick={handleOnCloseByProp}>
      <div className={cls.notDetail}>
        <div className={cls.notDetail__icon}>
          <img src={IconNotFound} alt="not found" />
        </div>
        <h2 className={cls.notDetail__title}>Товар временно недоступен</h2>
        <p className={cls.notDetail__subtitle}>
          К сожалению, этот товар сейчас отсутствует в наличии. Пожалуйста, вернитесь в каталог, чтобы выбрать другие
          подходящие товары.
        </p>
        <Button text={'Перейти в каталог'} />
      </div>
    </div>
  );
};

export default NotDetail;
