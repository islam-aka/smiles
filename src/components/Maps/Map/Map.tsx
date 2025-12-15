import { useState, useEffect, useRef, ChangeEvent, KeyboardEvent } from 'react';
import { YMaps, Map, Placemark, Polygon } from '@pbe/react-yandex-maps';
import cls from './Map.module.scss';
import iconMark from '@/assets/icons/ico-user-mark.svg';
import { CityType, MarketType } from '../OrderMap/OrderMap.js';
import { useDispatch } from 'react-redux';
import { setAddressStatus } from '@/redux/СontactsCard/ContactsCardSlice';
import { postDeliveryCost } from '@/redux/OrderCreate/action';
import { setDeliveryPrice, setDeliveryPriceReserve } from '@/redux/OrderCreate/OrderCreateSlice';
import { t } from 'i18next';
import axios, { AxiosRequestConfig } from 'axios';
import { TypedDispatch } from '@/redux/store';
import DropDownCity from '../../DropDown/DropDownCity';
import SearchIcon from '@/assets/icons/ico-search.svg?react';
import MapInfo from './MapInfo';
import { useAppSelector } from '@/hooks/useSelectors';

interface Props {
  marker: MarketType;
  onMarker: (newMarker: MarketType) => void;
  onSearch: (str: string, type: string) => void;
  setIsReady: (ready: boolean) => void;
  value: string;
  iso?: string;
}

const API_KEY = 'a311eb01-1c8e-4036-b098-e437d9355686';

export const YandexMap = ({ marker, onMarker, onSearch, value, setIsReady, iso }: Props) => {
  const ref = useRef<any>();
  const ref2 = useRef<any>();
  const { messageStatus } = useAppSelector((state) => state.contacts);
  const deliveryCost = useAppSelector((state) => state.orderCreate.delivery_priceReserve);

  const dispatch = useDispatch<TypedDispatch>();
  const localProfileCity = JSON.parse(localStorage.getItem('profile') || '');

  const [options, setOptions] = useState([]);
  const [isoState, setIsoState] = useState<string>(iso === 'kg' ? 'Кыргызстан' : 'Казахстан');
  const [dropDown, setDropdown] = useState(false);
  const [city, setCity] = useState<CityType>({
    name: String(localProfileCity.city),
    lat: 0,
    lng: 0,
    polygonCoordinates: [],
    region: ''
  });

  const getAddressFromCoordinates = async (lat: number, lng: number) => {
    try {
      const response = await axios.get(
        `https://geocode-maps.yandex.ru/1.x/?apikey=${API_KEY}&format=json&geocode=${lng},${lat}`
      );
      const geoObject = response.data.response.GeoObjectCollection.featureMember[0].GeoObject.name;
      onSearch(geoObject, 'map');
    } catch (error) {
      console.error('Ошибка при геокодировании:', error);
    }
  };

  const onClick = async (event: ymaps.IEvent) => {
    const lat = event.get('coords')[0];
    const lng = event.get('coords')[1];
    if (lat && lng) {
      await getAddressFromCoordinates(lng, lat);
      onMarker({ lat, lng });
      clickItemSearch(`${lat} ${lng}`, undefined);
    }
  };

  const getGeoCode = async () => {
    try {
      if (true) {
        const res = await fetch(
          `https://geocode-maps.yandex.ru/1.x/?apikey=${API_KEY}&format=json&geocode=${value}, ${isoState}&results=10`
        );

        const data = await res.json();
        const collection = data.response.GeoObjectCollection.featureMember.map((item: any) => item.GeoObject);

        setOptions(() => collection);
      }
    } catch (e) {
      console.log(e);
    }
    setDropdown(false);
  };

  const handlerChange = (e: ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value, 'map');
  };

  const clickItemSearch = (coord: string, name: string | undefined) => {
    name && onSearch(name, 'map');
    const coords = coord
      .split(' ')
      .map((item: any) => Number(item))
      .reverse();
    onMarker({ lat: coords[1], lng: coords[0] });
    dispatch(
      postDeliveryCost({
        longitude: Number(coords[1]),
        latitude: Number(coords[0])
      })
    )
      .unwrap()
      .then((res: AxiosRequestConfig) => {
        if (res.data.delivery_price) {
          dispatch(setAddressStatus(1));
          dispatch(setDeliveryPrice(res.data.delivery_price));
          dispatch(setDeliveryPriceReserve(res.data.delivery_price));
          setOptions([]);
        } else {
          dispatch(setAddressStatus(2));
          dispatch(setDeliveryPriceReserve(-1));
        }
      });
    setOptions([]);
  };

  return (
    <div className={cls.container}>
      <YMaps
        query={{
          load: 'package.full',
          coordorder: 'longlat',
          apikey: API_KEY
        }}>
        <div className={cls.address}>
          <div className={cls.search__address}>
            <DropDownCity
              setMarker={onMarker}
              stateMapCity={city}
              setStateMapCity={setCity}
              defaultState={dropDown}
              setDefaultState={setDropdown}
            />
            <div className={cls.inp}>
              <input
                type="text"
                value={value}
                onClick={() => setDropdown(false)}
                onChange={(e) => handlerChange(e)}
                placeholder="Введите адрес или место"
                onKeyUp={(e) => e.code === 'Enter' && getGeoCode()}
              />
            </div>
            <button className={cls['search__address-btn']} onClick={getGeoCode} disabled={value === ''}>
              <SearchIcon />
              {t('toFind')}
            </button>
          </div>

          <ul className={cls.address__list}>
            {options.map((item: any, index) => (
              <li key={index} onClick={() => clickItemSearch(item.Point.pos, item.name)}>
                {`${item.name} ${item.description !== undefined ? item.description : ''}`}{' '}
              </li>
            ))}
          </ul>
        </div>
        <div className={cls.address__info}>
          <MapInfo messageStatus={messageStatus} deliveryCost={deliveryCost} />
        </div>
        <Map
          className={cls.maps}
          instanceRef={ref2}
          modules={['geoQuery']}
          state={{
            center: [marker.lat, marker.lng],
            zoom: 11,
            controls: ['geolocationControl']
          }}>
          {city.polygonCoordinates.length > 0 &&
            city.polygonCoordinates.map((coordinates: any, index) => (
              <Polygon
                geometry={coordinates}
                defaultGeometry={coordinates}
                key={`polygon-${index}`}
                onClick={onClick}
                options={{
                  fillColor: '#00FF00',
                  strokeColor: '#00FF00',
                  fill: true,
                  opacity: 0.2,
                  strokeWidth: 1
                }}
              />
            ))}
          <Placemark
            instanceRef={ref}
            geometry={[marker.lat, marker.lng]}
            options={{
              draggable: true,
              preset: 'islands#greenIcon',
              hideIconOnBalloonOpen: false,
              openEmptyHint: true,
              iconLayout: 'default#image',
              iconImageHref: iconMark,
              iconImageSize: [50, 50]
            }}
          />
        </Map>
      </YMaps>
    </div>
  );
};
