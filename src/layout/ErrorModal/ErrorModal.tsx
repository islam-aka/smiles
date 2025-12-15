import { useState } from 'react';
import cls from './ErrorModal.module.scss';
import { useTranslation } from 'react-i18next';
import Image from '../../assets/images/img-error-popup.png';

const ErrorModal = () => {
  const [t] = useTranslation();

  const handleClose = () => {
    window.location.reload();
  };

  return (
    <div className={cls.error}>
      <img src={Image} alt="error" />
      <div className={cls.error__block}>
        <p>{t('requestError')}</p>
        <button onClick={() => handleClose()}>{t('requestAgain')}</button>
      </div>
    </div>
  );
};

export default ErrorModal;
