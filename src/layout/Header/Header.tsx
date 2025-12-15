import { useEffect, useState } from 'react';
import { Link, useMatch } from 'react-router-dom';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import BurgerMenuBtn from '@/components/Buttons/BurgerMenuBtn/BurgerMenuBtn';
import ButtonAddress from '@/components/Buttons/ButtonAddress/ButtonAddress';
import Logo from '@/assets/new-logo.svg';
import NavMenu from '@/components/NavMenu/NavMenu';
import {
  removeFromCart,
} from '@/redux/ShopCartState/ShopCartStateSlice';
import HeaderPopup from './HeaderPopup/HeaderPopup';
import HeaderMobile from './HeaderMobile/HeaderMobile';
import { checkUserState } from '@/redux/User/UserSlice';
import cls from './Header.module.scss';
import { getBonus } from '@/redux/Profile/action';
import { checkProfile, setBonus } from '@/redux/Profile/ProfileUpdateSlice';
import { getAddress, getCities, getContacts, getRestaurants } from '@/redux/СontactsCard/action';
import WSActiveOrder from '@/components/Profile/WSActiveOrder/WSActiveOrder';
import RestaurantClose from './RestaurantClose/RestaurantClose';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { checkActiveProduct } from '@/redux/DetailCard/actions';
import { setModalNotItems } from '@/redux/DetailCard/DetailCardSlice';
import { setTypeModal } from '@/redux/Modals/Modals';
import { TypeModal } from '@/redux/Modals/types';

function Header() {
  const dispatch = useAppDispatch();
  const { userAuth, user } = useAppSelector((state) => state.user);
  const userCity = useAppSelector((state) => state?.profileUpdate.profile.city);
  const cartItems = useAppSelector((state) => state.shopCart.cartItems);
  const totalLength = useAppSelector((state) => state.shopCart.totalLength);
  const merchBasket = useAppSelector((state) => state.merch.merchBasket);
  const totalMerchLength = useAppSelector((state) => state.merch.totalLength);

  const [t, i18n] = useTranslation();
  const changeLanguages = (language: string) => {
    i18n.changeLanguage(language);
  };

  const profileLocation = useMatch('profile');
  const profileActive = useMatch('order-active');
  const profileHistory = useMatch('order-history');
  const profileMerch = useMatch('order-merch');

  const [street, setStreet] = useState('');
  const [navActive, setNavActive] = useState(false);
  const [boolAddress, setBoolAddress] = useState<boolean>(!!userCity);

  const runningLineContent = ['08:00-02:00', 'Алматы', t('newsLine'), 'Талдыкорган', t('newsLine')];

  let streets: any;

  useEffect(() => {
    if (userAuth) {
      streets = localStorage.street;
    }
  }, [userAuth]);

  useEffect(() => {
    setStreet(localStorage.getItem('street') || '');
  }, [localStorage.getItem('street')]);

  const handleNavClose = () => {
    setNavActive(!navActive);
  };

  useEffect(() => {
    if (user.token) {
      dispatch(getAddress(user.token));
      dispatch(checkProfile());
    }
  }, [user.token]);

  const handleOpen = () => {
    dispatch(setTypeModal({ isOpen: true, parameter: 'auth', clickBackdrop: true }));
  };
  const handleLogoutOpen = () => {
    dispatch(setTypeModal({ isOpen: true, parameter: 'logout', linkNavigate: '' }));
  };

  useEffect(() => {
    dispatch(checkUserState());
  }, [userCity, cartItems]);

  const handleAddress = () => {
    setBoolAddress(!boolAddress);
  };

  useEffect(() => {
    dispatch(checkUserState());
    dispatch(getRestaurants());
    dispatch(getCities());
    dispatch(getBonus())
      .unwrap()
      .then((result) => {
        dispatch(setBonus(result.data));
      });
    dispatch(getContacts());
  }, [i18n.language]);

  const checkItemShopCart = () => {
    cartItems.map((item, index) => {
      dispatch(checkActiveProduct({ id: item.id, foodSlug: item.slug === 'combo' ? 'combo' : 'food' }))
        .unwrap()
        .then((res) => {
          if (!res.status) {
            dispatch(removeFromCart(index));
            dispatch(setModalNotItems(item));
            dispatch(setTypeModal({ isOpen: true, parameter: 'shopCartModalNotItems', linkNavigate: '' }));
          }
        });
    });
  };

  const openModal = (parameter: TypeModal) => {
    dispatch(setTypeModal({ isOpen: true, parameter: parameter, clickBackdrop: false }))
  }

  useEffect(() => {
    if (cartItems.length > 0) {
      checkItemShopCart();
    }
  }, [localStorage.getItem('shopCart')]);

  return (
    <>
      {user.token && <WSActiveOrder />}
      <header style={{ position: 'fixed' }} id="header"></header>
      <div className={cls.header}>
        <div className={cn('container', cls.header__container)}>
          <div className={cls.header__wrap}>
            <NavMenu active={navActive} handleClose={handleNavClose} />
            <div className={cls.header__left}>
              <BurgerMenuBtn handleClick={handleNavClose} />
              <ButtonAddress text={street} handleClick={handleAddress} />
              <Link to="/franchise" className={cls.franchise}>
                <span>ФРАНШИЗА</span>
              </Link>
            </div>
            <Link to="/">
              <div className={cls.header__logo}>
                <img src={Logo} alt="logo" />
              </div>
            </Link>
            <div className={cls.header__right}>
              <div className={cls.header__lang}>
                <span
                  className={cn(cls['header__lang-button'], {
                    [cls['header__lang-button--active']]: i18n.language === 'ru'
                  })}
                  onClick={() => changeLanguages('ru')}>
                  RU
                </span>
                <span
                  className={cn(cls['header__lang-button'], {
                    [cls['header__lang-button--active']]: i18n.language === 'kz'
                  })}
                  onClick={() => changeLanguages('kz')}>
                  KZ
                </span>
              </div>
              {userAuth ? (
                profileLocation || profileActive || profileHistory || profileMerch ? (
                  <button className={cls.header__signin} onClick={handleLogoutOpen}>
                    {t('navBar.exit')}
                  </button>
                ) : (
                  <Link to="/order-active" className={cls.header__profile}>
                    {t('header.profile')}
                  </Link>
                )
              ) : (
                <button className={cls.header__signin} onClick={handleOpen}>
                  {t('navBar.enter')}
                </button>
              )}
              {merchBasket.length > 0 && (
                <button className={cls.header__merch} onClick={() => openModal('merchBasket')}>
                  Мерч
                  {merchBasket.length > 0 && <div className={cls['header__merch-countMerch']}>{totalMerchLength}</div>}
                </button>
              )}
              <button className={cls.header__cart} onClick={() => openModal('basket')}>
                {t('header.basket')}
                {cartItems.length > 0 && <div className={cls['header__cart-count']}>{totalLength}</div>}
              </button>
            </div>
          </div>
          {boolAddress ? (
            <div className={cls['header__popup']}>
              <HeaderPopup handleClick={handleAddress} isOpen={boolAddress} />
            </div>
          ) : null}
        </div>
      </div>
      <div className={cls['header__mobile']}>
        <HeaderMobile />
      </div>
      <RestaurantClose runningLineContent={runningLineContent} />
    </>
  );
}
export default Header;
