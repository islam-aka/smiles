import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import cn from 'classnames';
import cls from './HeaderMenuPopup.module.scss';
import Logo from '@/assets/logo-popup.svg';
import close from '@/assets/icons/ico-close.svg';
import { RootState, TypedDispatch } from '@/redux/store';
import IcoLogOut from '@/assets/icons/ico-log-out.svg?react';
import IcoLogIn from '@/assets/icons/ico-log-in.svg?react';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function HeaderMenuPopup() {
  const [t, i18n] = useTranslation();
  const paymentSuccess = window.location.pathname;
  const navigate = useNavigate();
  const dispatch = useDispatch<TypedDispatch>();
  const { userAuth } = useSelector((state: RootState) => state.user);
  const { totalLength } = useSelector((state: RootState) => state.shopCart);
  const changeLanguages = (language: string) => {
    i18n.changeLanguage(language);
  };

  const handleLogoutOpen = () => {
    dispatch(setTypeModal({ isOpen: true, parameter: 'logout', linkNavigate: '' }));
  };

  const links = [
    { link: '/', text: t('navBar.menu') },
    { link: '/merch', text: t('navBar.ourMerch') },
    { link: '/about', text: t('navBar.aboutOs') },
    { link: '/franchise', text: 'ФРАНШИЗА' },
    { link: '/vacancy', text: t('navBar.vacancy') },
    { link: '/contacts', text: t('navBar.contacts') }
  ];

  return (
    <>
      <div className={cls['header-popup']}>
        <div className={cls['header-popup__head']}>
          <div className={cls['header-popup__head-logo']}>
            <Link to={'/'}>
              <img src={Logo} alt="logo" />
            </Link>
          </div>
          <div className={cls['header-popup__head-lang']}>
            <span
              className={cn(cls['header-popup__head-lang-button'], {
                [cls['header-popup__head-lang-button--active']]: i18n.language === 'ru'
              })}
              onClick={() => changeLanguages('ru')}>
              RU
            </span>
            <span
              className={cn(cls['header-popup__head-lang-button'], {
                [cls['header-popup__head-lang-button--active']]: i18n.language === 'kz'
              })}
              onClick={() => changeLanguages('kz')}>
              KZ
            </span>
          </div>
          <div
            className={cls['header-popup__close']}
            onClick={() => dispatch(setTypeModal({ isOpen: false, parameter: '', clickBackdrop: true }))}>
            <img src={close} alt="close" />
          </div>
        </div>
        <ul className={cls['header-popup__menu']}>
          <li
            className={
              paymentSuccess === '/order-active' ||
              paymentSuccess === '/order-history' ||
              paymentSuccess === '/order-merch' ||
              paymentSuccess === '/profile'
                ? cls['header-popup__menu__item-active']
                : cls['header-popup__menu__item']
            }>
            {userAuth && (
              <Link to="/order-active" className={cls['header-popup__button']}>
                {t('header.profile')}
              </Link>
            )}
          </li>
          {links.map((item, index) => (
            <li
              key={index}
              className={
                item.link === paymentSuccess ? cls[`header-popup__menu__item-active`] : cls[`header-popup__menu__item`]
              }>
              <Link to={item.link} className={cls['header-popup__menu__link']}>
                {item.text}
              </Link>
            </li>
          ))}
          <li className={cls['header-popup__menu__item']}>
            {userAuth ? (
              <button className={cls['header-popup__btn']} onClick={handleLogoutOpen}>
                <IcoLogOut />
                {t('navBar.exit')}
              </button>
            ) : (
              <button
                className={cls['header-popup__btn']}
                onClick={() => dispatch(setTypeModal({ isOpen: true, parameter: 'auth', clickBackdrop: false }))}>
                <IcoLogIn /> {t('navBar.enter')}
              </button>
            )}
          </li>
        </ul>
      </div>
    </>
  );
}
