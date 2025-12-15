import React, { useEffect, useState } from 'react';
import cls from './DropDownCity.module.scss';
import cn from 'classnames';
import { useDispatch } from 'react-redux';
import { RootState, TypedDispatch } from '@/redux/store';
import { useSelector } from 'react-redux';
import { DeliveryLocation } from '@/redux/СontactsCard/types';
import { setAddressState, setRestaurantLocation } from '@/redux/СontactsCard/ContactsCardSlice';
import { postProfileUpdate } from '@/redux/Profile/action';
import { setUserProfile } from '@/redux/Profile/ProfileUpdateSlice';
import IconMark from '@/assets/icons/ico-mark.svg?react';
import IconArrow from '@/assets/icons/ico-arrow-top.svg?react';
import { CityType } from '../Maps/OrderMap/OrderMap';

interface IDropDown {
  setMarker: ({ lat, lng }: { lat: number; lng: number }) => void;
  stateMapCity: CityType;
  setStateMapCity: ({ name, lat, lng, polygonCoordinates, region }: CityType) => void;
  defaultState: boolean;
  setDefaultState: (bool: boolean) => void;
}

const DropDownCity: React.FC<IDropDown> = ({
  setMarker,
  setStateMapCity,
  stateMapCity,
  setDefaultState,
  defaultState
}) => {
  const dispatch = useDispatch<TypedDispatch>();
  const [activeTitle, setActiveTitle] = useState(
    JSON.parse(localStorage.getItem('profile') || '{city: undefined}').city
  );
  const { restaurants, addressState, restaurantLocation, messageStatus } = useSelector(
    (state: RootState) => state.contacts
  );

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

  const handleCity = (str: string, location: DeliveryLocation[], regions: string, restaurantLocation: number[]) => {
    const arr: number[][][][] = [];
    const result: number[][] = [];

    location.map((item: DeliveryLocation) => arr.push(item.location));
    const filterLocation = flattenArray(arr);

    for (let i = 0; i < filterLocation.length; i++) {
      result.push([filterLocation[i], filterLocation[i + 1]]);
      i++;
    }
    dispatch(
      setAddressState({
        ...addressState,
        lat: restaurantLocation[1],
        lng: restaurantLocation[0]
      })
    );
    setStateMapCity({
      name: str,
      lat: restaurantLocation[1],
      lng: restaurantLocation[0],
      polygonCoordinates: arr,
      region: regions
    });
    let profile = JSON.parse(localStorage.getItem('profile') || '');
    localStorage.setItem('street', str);

    if (profile.full_name !== str) {
      const userProfile = {
        full_name: profile.full_name,
        birth_date: profile.birth_date,
        sex: profile.sex,
        city: str
      };
      dispatch(postProfileUpdate(userProfile))
        .unwrap()
        .then((response) => {
          dispatch(setUserProfile(response.data));
        });
    }
    setDefaultState(false);
    setActiveTitle(str);
  };

  useEffect(() => {
    if (restaurants.length > 0) {
      restaurants.map((item) => {
        if (item.name === stateMapCity.name) {
          dispatch(
            setRestaurantLocation({
              ...restaurantLocation,
              lat: item.location[1],
              lng: item.location[0]
            })
          );
          handleCity(item.name, item.delivery_locations, item.country_iso, item.location);
          setMarker({ lat: item.location[1], lng: item.location[0] });
        }
      });
    }
  }, [stateMapCity.name, restaurants]);

  return (
    <div className={cls.dropDown}>
      <p className={cls.dropDown__title} onClick={() => setDefaultState(!defaultState)}>
        <IconMark />
        {activeTitle}
        <IconArrow className={!defaultState ? cls.dropDown__arrowTop : cls.dropDown__arrowBottom} />
      </p>
      <ul
        className={cn({
          [cls['dropDown__list']]: defaultState,
          [cls['dropDown__list-none']]: !defaultState
        })}>
        {restaurants.length > 0 &&
          restaurants.map((item) => {
            return (
              <li
                key={item.id}
                className={cn(
                  item.name.toLowerCase() === stateMapCity.name.toLowerCase() ? cls['orderMap__block-city-active'] : ''
                )}
                onClick={() => handleCity(item.name, item.delivery_locations, item.country_iso, item.location)}>
                {item.name}
              </li>
            );
          })}
      </ul>
    </div>
  );
};

export default DropDownCity;
