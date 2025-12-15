import { useEffect, useState } from 'react';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import ModalBlock from '@/components/ModalBlock/ModalBlock';
import ChooseAnotherCityPopup from '@/components/Popup/ChooseAnotherCityPopup/ChooseAnotherCityPopup';
import Button from '@/components/Buttons/Button/Button';
import { setAddresses, setCity, setLoading, setNotification, setUserProfile } from '@/redux/Profile/ProfileUpdateSlice';
import { RootState } from '@/redux/store';
import { createAddress, postProfileUpdate } from '@/redux/Profile/action';
import { getCities, postCities } from '@/redux/СontactsCard/action';
import { AddressType } from '@/redux/СontactsCard/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import cls from './HeaderPopup.module.scss';
import { setTypeModal } from '@/redux/Modals/Modals';

interface HeaderPopupType {
  handleClick: () => void;
  isOpen?: boolean;
}

export default function HeaderPopup({ handleClick }: HeaderPopupType) {
  const [t] = useTranslation();
  const dispatch = useAppDispatch();

  const { cities, address } = useAppSelector((state: RootState) => state.contacts);
  const { profile } = useAppSelector((state: RootState) => state.profileUpdate);
  const { userAuth } = useAppSelector((state: RootState) => state.user);

  const [showOtherCityModal, setShowOtherCityModal] = useState(false);
  const [street, setStreet] = useState<string>(localStorage.getItem('street') || '');
  const [localCity, setLocalCity] = useState<boolean>(false);
  const [localAddress, setLocalAddress] = useState<AddressType[]>([]);

  const handleScroll = () => {
    handleClick();
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    let localUser = JSON.parse(localStorage.user || '{}');
    if (localUser) {
      dispatch(getCities());
    }
  }, [dispatch]);

  let profileStorage: any;

  useEffect(() => {
    if (userAuth) {
      profileStorage = localStorage.street;
    }
  }, [userAuth]);

  const handleChooseCity = (city: string) => {
    !userAuth && localStorage.setItem('street', city);
    dispatch(setCity(city));
    localStorage.setItem('street', city);
    setLocalCity(true);
    const userProfile = { ...profileStorage, city: city };

    userAuth &&
      dispatch(postProfileUpdate(userProfile))
        .unwrap()
        .then((response) => {
          dispatch(setUserProfile(response.data));
        });
    let filterAddressFilter;
    address &&
      (filterAddressFilter = address.filter((item) => city.toLocaleLowerCase() === item.city.toLocaleLowerCase()));
    filterAddressFilter && filterAddressFilter.length > 0 ? setLocalAddress(filterAddressFilter) : handleClick();
  };

  const createSuggestion = (cities: string) => {
    let str = cities.toLowerCase();
    let newStr = str[0].toUpperCase() + str.slice(1);
    dispatch(postCities(newStr))
      .unwrap()
      .then((result: any) => {
        if (result.status >= 200 && result.status < 300) {
          localStorage.setItem('street', newStr);
          dispatch(
            setNotification({
              phone_number: '',
              order_id: 1,
              status: 17,
              courier_name: '',
              deliver: false
            })
          );
        }
      })
      .catch((err) => {
        console.log('error: ', err);
        dispatch(setLoading(false));
        dispatch(setTypeModal({ isOpen: true, parameter: 'globalError', clickBackdrop: false}));
      });
    handleClick();
  };

  const handleOtherCityClick = () => {
    setShowOtherCityModal(true);
  };

  const saveStreet = (str: string, id: number | string) => {
    setStreet(str);
    handleClick();
    address.map((item) => {
      if (item.id === id) {
        localStorage.setItem('street', item.address_name);
        postAddress(item);
      }
    });
  };

  useEffect(() => {}, [address]);

  const postAddress = (city: AddressType) => {
    const newPlace = {
      address_name: city.address_name,
      location: city.location,
      city: city.city,
      is_favorite: true
    };
    dispatch(createAddress(newPlace))
      .unwrap()
      .then((response: any) => {
        dispatch(setAddresses(response.data));
        handleClick && handleClick();
      });
  };

  return (
    <>
      {!localCity ? (
        <ModalBlock
          title={showOtherCityModal ? t('toTrySmiles') : t('whatCity')}
          titleFontSize={24}
          classname="address">
          {showOtherCityModal ? (
            <ChooseAnotherCityPopup handleFormSubmit={createSuggestion} />
          ) : (
            <>
              <div className={cities.length > 1 ? cls['address__button-grid'] : cls['address__button-full']}>
                {cities &&
                  cities.map((item, index: number) => (
                    <Button
                      key={index}
                      text={item.title}
                      maxwidth={'100%'}
                      handlerClick={() => handleChooseCity(item.title)}
                    />
                  ))}
              </div>
              <button className={cls['address__another']} onClick={handleOtherCityClick}>
                {t('header.anotherCity')}
              </button>
            </>
          )}
        </ModalBlock>
      ) : (
        <ModalBlock title={t('address')} titleFontSize={24} classname="address">
          <div className={cls.address__street}>
            {localAddress.length > 0 &&
              localAddress.map(
                (item) =>
                  profile.city?.toLocaleLowerCase() === item.city.toLocaleLowerCase() && (
                    <p
                      key={item.id}
                      className={cn(cls['address_name'], street === item.address_name && cls.active)}
                      onClick={() => saveStreet(item.address_name, item.id)}>
                      {item.address_name}
                    </p>
                  )
              )}
          </div>
        </ModalBlock>
      )}
      <div className={cls.bgClose} onClick={handleClick}></div>
    </>
  );
}
