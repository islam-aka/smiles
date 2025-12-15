import React from 'react';
import cls from './ApplicationSuccess.module.scss';
import { useAppDispatch } from '@/hooks/useSelectors';
import { setTypeModal } from '@/redux/Modals/Modals';

const ApplicationSuccess = () => {
  const dispatch = useAppDispatch();
  return (
    <div className={cls.modal}>
      <h4 className={cls.title}>Спасибо!</h4>
      <p className={cls.text}>Ваша заявка успешно отправлена</p>
      <button
        className={cls.button}
        onClick={() => dispatch(setTypeModal({ isOpen: false, parameter: '', clickBackdrop: true }))}>
        ЗАКРЫТЬ
      </button>
    </div>
  );
};

export default ApplicationSuccess;
