import React, { useCallback } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import CloseIcon from '@/assets/icons/ico-cross.svg?react';
import style from '../style.module.scss';

const MobileView = React.memo(() => {
  const navigate = useNavigate();

  const onClose = useCallback(() => {
    if (location.pathname === '/') {
      navigate('/');
    } else {
      navigate(-1);
    }
  }, [location.pathname, navigate]);

  return (
    <div className={style.container}>
      <Outlet />
      <CloseIcon className={style.container__close} onClick={onClose} />
    </div>
  );
});

export { MobileView };
