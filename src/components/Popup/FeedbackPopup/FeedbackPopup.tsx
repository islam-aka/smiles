import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AboutFeedback from '@/pages/About/AboutFeedback/AboutFeedback';
import IconSmile from '@/assets/icons/icon-smile.svg?react';
import cls from './FeedbackPopup.module.scss';

export default function FeedbackPopup() {
  const [t] = useTranslation();
  const [open, setOpen] = useState(true);
  const [isoOpen, setIsOpen] = useState(false);

  const closeModalFeedback = () => {
    setOpen(false);
    setIsOpen(true);
  };

  return (
    <>
      {open ? (
        <AboutFeedback fun={closeModalFeedback} bg={false} subtitleFS={window.innerWidth > 768 ? 32 : 20} />
      ) : (
        <div className={cls.feedback}>
          <IconSmile />
          <h2>{t('feedback.sentGood')}</h2>
          <Link to={'/'}>
            <button>НА ГЛАВНУЮ</button>
          </Link>
        </div>
      )}
    </>
  );
}
