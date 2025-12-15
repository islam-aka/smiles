import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { createAddress } from '@/redux/Profile/action';
import cls from './OrderMap.module.scss';
import { RootState, TypedDispatch } from '@/redux/store';
import IconClose from '@/assets/icons/ico-close1.svg?react';
import { setAddresses } from '@/redux/Profile/ProfileUpdateSlice';
import { YandexMap } from '../Map/Map';
import { setAddress, setDeliveryPriceReserve } from '@/redux/OrderCreate/OrderCreateSlice';
import Button from '../../Buttons/Button/Button';
import { setAddressList, setAddressStatus } from '@/redux/СontactsCard/ContactsCardSlice';
import { AddressType, Restaurants } from '@/redux/СontactsCard/types';
import MapInfo from '../Map/MapInfo';
import { setTypeModal } from '@/redux/Modals/Modals';

export interface MarketType {
  lat: number;
  lng: number;
}

export type PolygonCoordinates = {
  lat: number;
  lng: number;
};
export interface CityType {
  name: string;
  lat: number;
  lng: number;
  polygonCoordinates: number[][][][];
  region: string;
}

export type OptionType = {
  ready: boolean;
  value: string;
  init: Function;
  setValue: Function;
  clearSuggestions: Function;
  suggestions: any;
  setOptions: Function;
};

export const OrderMap = () => {
  const { addressState, messageStatus, restaurants } = useSelector((state: RootState) => state.contacts);
  const deliveryCost = useSelector((state: RootState) => state.orderCreate.delivery_priceReserve);

  const [restaurant, setRestaurant] = useState<Restaurants | undefined>(undefined);

  useEffect(() => {
    setRestaurant(restaurants.find((item) => item.name === localStorage.getItem('street')));
  }, [localStorage.getItem('street')]);

  const [isReady, setIsReady] = useState(true);
  const dispatch = useDispatch<TypedDispatch>();

  const [marker, setMarker] = useState<MarketType>({
    lat: addressState.lng,
    lng: addressState.lat
  });
  const [value, setValue] = useState('');
  const flattenArray: Function = (array: any[]) => {
    const result: any[] = [];

    for (const element of array) {
      if (Array.isArray(element)) {
        result.push(...flattenArray(element));
      } else {
        result.push(element);
      }
    }

    return result;
  };

  const postAddress = () => {
    const newPlace = {
      address_name: value,
      location: [marker.lat, marker.lng],
      city: JSON.parse(localStorage.getItem('profile') || '').city
    };
    dispatch(createAddress(newPlace))
      .unwrap()
      .then((response) => {
        const { data }: { data: AddressType } = response;
        dispatch(setAddress(data.address_name));
        dispatch(setAddresses(data));
        dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
        dispatch(
          setAddressList({
            address_name: data.address_name,
            location: data.location,
            is_favorite: data.is_favorite,
            city: data.city,
            id: 0
          })
        );
      });
  };

  useEffect(() => {
    setMarker({ lat: addressState.lng, lng: addressState.lat });
  }, [addressState]);

  const onSearch = (str: string, type: string) => {
    setValue(str);

    if (str === '') {
      setIsReady(true);
      type === 'map' && dispatch(setDeliveryPriceReserve(-1));
    }
  };

  const onCloseModal = () => {
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));

  }

  useEffect(() => {
    setIsReady(!(deliveryCost > 0));
    deliveryCost < 0 && dispatch(setAddressStatus(4));
  }, [deliveryCost]);
  
  return (
    <div className={cls.orderMap}>
      <div className={cls.orderMap__close}>
        <IconClose onClick={onCloseModal} />
      </div>
      <h2 className={cls.orderMap__title}>{t('order.chooseAddress')}</h2>
      <h3 className={cls.orderMap__subtitle}>{t('order.title')}</h3>
      <div className={cls['orderMap__maps']}>
        <YandexMap
          marker={marker}
          onMarker={setMarker}
          onSearch={onSearch}
          setIsReady={setIsReady}
          value={value}
          iso={restaurant?.country_iso}
        />
      </div>
      <div className={cls.orderMap__info}>
        <div className={cls.orderMap__text}>
          <MapInfo messageStatus={messageStatus} deliveryCost={deliveryCost} />
        </div>
        <Button
          maxwidth="270px"
          width="100%"
          text={t('selectAddress')}
          handlerClick={postAddress}
          disabled={isReady}
          padding="12px 0"
          maxheight="45px"></Button>
      </div>
    </div>
  );
};
