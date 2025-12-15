import cls from './ProfileOrderFeedback.module.scss';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '@/hooks/useSelectors';
import IconLogo from '@/assets/icons/icon-logo-feedback.svg?react';
import { Link } from 'react-router-dom';
import { setModalOrderFeedback, setTypeModal } from '@/redux/Modals/Modals';

const OrderFeedbackDone = () => {
  const [t] = useTranslation();
	const dispatch = useAppDispatch();

	const onCloseDone = () => {
    dispatch(setModalOrderFeedback({  orderFeedbackId: '', typeOrderFeedback: ''}));
    dispatch(setTypeModal({ isOpen: true, parameter: 'orderFeedbackDone', linkNavigate: ''}));
  };


  return (
    <div className={cls['done']}>
      <IconLogo />
      <h3 className={cls.feedbackSubtitle}>{t('info.sendFeedback')}</h3>
      <Link to={'/'} className={cls.link} onClick={() => onCloseDone()}>
        <button className={cls['btn__link']}>{t('header.main')}</button>
      </Link>
    </div>
  );
};

export default OrderFeedbackDone;
