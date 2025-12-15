import cls from './ProfileCancellationModal.module.scss';
import { useTranslation } from 'react-i18next';
import Button from '@/components/Buttons/Button/Button';
import IconLogo from '@/assets/icons/icon-logo-feedback.svg?react';
import { useNavigate } from 'react-router-dom';

const ProfileCancellationModalDone = () => {
  const [t] = useTranslation();
  const navigate = useNavigate();

	const setCancellation = () => {
		navigate('/')
  };

  return (
    <div className={cls['cancellationModal']}>
      <IconLogo />
      <h2>{t('info.orderCancellation')}</h2>
      <p>{t('info.refund')}</p>
      <Button text={t('info.toMain')} handlerClick={setCancellation}/>
    </div>
  );
};

export default ProfileCancellationModalDone;
