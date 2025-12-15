import { useEffect, useRef, useState } from 'react';
import cn from 'classnames';
import { Link } from 'react-router-dom';
import Logo from '@/assets/new-logoAdaptive.svg';
import ButtonAddress from '@/components/Buttons/ButtonAddress/ButtonAddress';
import BurgerMobile from '@/components/Buttons/BurgerMobile/BurgerMobile';
import HeaderMenuPopup from '@/components/Popup/HeaderMenuPopup/HeaderMenuPopup';
import { checkUserState, setMenuOpen } from '@/redux/User/UserSlice';
import { getContacts } from '@/redux/СontactsCard/action';
import { setLoading } from '@/redux/Profile/ProfileUpdateSlice';
import HeaderPopup from '../HeaderPopup/HeaderPopup';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import cls from './HeaderMobile.module.scss';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function HeaderMobile() {
  const { menuOpen, userAuth } = useAppSelector((state) => state.user);
  const bodyRef = useRef(document.body);

  const userCity = useAppSelector((state) => state?.profileUpdate.profile.city);
  const cartItems = useAppSelector((state) => state.shopCart.cartItems);

  const [address, setAddress] = useState('');
  const [boolAddress, setBoolAddress] = useState<boolean>(!!userCity);
  const dispatch = useAppDispatch();

  let localProfile: any;

  useEffect(() => {
    if (userAuth) {
      localProfile = JSON.parse(localStorage.profile);
      setAddress(localStorage.street);
    }
  }, [userAuth]);

  useEffect(() => {
    setAddress(localStorage.getItem('street') || '');
  }, [localStorage.getItem('street')]);

  useEffect(() => {
    dispatch(setLoading(false));
  }, []);

  useEffect(() => {
    dispatch(checkUserState());
    if (localProfile !== undefined) {
      setBoolAddress(false);
    }
  }, [userCity, cartItems]);
  const handleAddress = () => {
    setBoolAddress(!boolAddress);
  };

  const handleClick = () => {
    dispatch(setTypeModal({isOpen: true, parameter: 'menuMobile', clickBackdrop: false}));
  };

  const handleClose = () => {
    dispatch(setMenuOpen(false));
    bodyRef.current.classList.remove('over-hidden');
  };

  useEffect(() => {
    dispatch(checkUserState());
    dispatch(getContacts());
  }, [dispatch]);

  return (
    <>
      <div className={cls['header']}>
        <div className={cn('container', cls.header__container)}>
          <Link to="/" className={cls.header__logo}>
            <img src={Logo} alt="logo" />
          </Link>
          <ButtonAddress text={address} handleClick={handleAddress} />
          <BurgerMobile onClick={handleClick} />
        </div>
        {boolAddress ? (
          <div className={cls['header__popup']}>
            <HeaderPopup handleClick={handleAddress} isOpen={boolAddress} />
          </div>
        ) : null}
      </div>
    </>
  );
}
