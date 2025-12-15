import { useEffect, useState } from 'react';
import cn from 'classnames';
import { setAddress, setDeliveryPrice, setDeliveryPriceReserve, setOrder } from '@/redux/OrderCreate/OrderCreateSlice';
import { postDeliveryCost } from '@/redux/OrderCreate/action';
import IconHome from '@/assets/icons/ico-address-home.svg?react';
import IconArrow from '@/assets/icons/ico-arrow.svg?react';
import ButtonPlus from '@/assets/icons/ico-address-plus.svg?react';
import { setAddressState, setDeliveryError, setMapHandlerChange } from '@/redux/СontactsCard/ContactsCardSlice';
import { AddressType } from '@/redux/СontactsCard/types';
import cls from './OrderAddAddress.module.scss';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function OrderAddAddress() {
  const dispatch = useAppDispatch();
  const { addressState, address, deliveryError } = useAppSelector((state) => state.contacts);
  const { profile } = useAppSelector((state) => state.profileUpdate);
  const { orderRepeat } = useAppSelector((state) => state.orderCreate);
  const storedOrder = useAppSelector((state) => state.orderCreate.order);
  const [data, setData] = useState([...address]);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [isActive, setIsActive] = useState(0);
  const [completeAddress, setCompleteAddress] = useState<any>();

  const handleOpen = () => {
    setOpenDropdown((prevState) => !prevState);
  };

  useEffect(() => {
    if (orderRepeat.address) {
      const addressRepeat = data?.find((item) => item.address_name === orderRepeat.address);

      if (addressRepeat) {
        dispatch(setDeliveryPrice(Number(orderRepeat.deliveryPrice)));
        dispatch(setDeliveryError(false));
        dispatch(
          setAddressState({
            ...addressState,
            address_name: addressRepeat.address_name
          })
        );
        dispatch(setOrder({ ...storedOrder, address_name: addressRepeat.address_name }));
        dispatch(setAddress(addressRepeat.address_name));
        setCompleteAddress(addressRepeat.address_name);
      } else if (orderRepeat.delivery) {
        dispatch(setAddress(orderRepeat?.address));
        dispatch(
          setOrder({
            address_name: orderRepeat?.address,
            location: orderRepeat?.location
          })
        );
        dispatch(
          setAddressState({
            ...addressState,
            address_name: orderRepeat.address,
            price: orderRepeat.deliveryPrice || 0,
            lat: orderRepeat.location[1],
            lng: orderRepeat.location[0],
            city: 'null'
          })
        );
        setCompleteAddress(orderRepeat.address);
        dispatch(postDeliveryCost({ latitude: orderRepeat.location[1], longitude: orderRepeat.location[0] }))
          .unwrap()
          .then((result) => {
            if (result.data.delivery_price) {
              dispatch(setDeliveryPrice(result.data.delivery_price));;
              dispatch(setDeliveryError(false));
            } else {
              dispatch(setDeliveryError(true));
              dispatch(setDeliveryPrice(0));
            }
          });
      } else if (!orderRepeat.delivery) {
        dispatch(setOrder({ deliver: false }));
      }
    }
  }, [orderRepeat]);
  const handleClick = (id: number, location: number[], addressName: string, index: number) => {
    dispatch(
      setOrder({
        address_name: addressName,
        location: location
      })
    );
    setIsActive(id);
    setCompleteAddress(data[index].address_name || '');
    dispatch(setAddress(data[index].address_name || ''));
    dispatch(
      setAddressState({
        ...addressState,
        address_name: data[index].address_name || ''
      })
    );
    setOpenDropdown(false);
    dispatch(postDeliveryCost({ latitude: location[1], longitude: location[0] }))
      .unwrap()
      .then((result) => {
        if (result.data.delivery_price) {
          dispatch(setDeliveryPrice(result.data.delivery_price));
          dispatch(setDeliveryPriceReserve(result.data.delivery_price))
          dispatch(setDeliveryError(false));
        } else {
          dispatch(setDeliveryError(true));
          dispatch(setDeliveryPrice(0));
        }
      });
  };

  useEffect(() => {
    if (!orderRepeat.address) {
      data?.map((item: AddressType, index: number) => {
        if (item.is_favorite) {
          if (profile.city !== localStorage.getItem('street')) {
            localStorage.getItem('street') === item.address_name &&
              handleClick(item.id, item.location, item.address_name, index);
          } else {
            localStorage.getItem('street') === item.city &&
              handleClick(item.id, item.location, item.address_name, index);
          }
        }
      });
    }
  }, [data]);

  useEffect(() => {
    setData([...address]);
  }, [address]);

  useEffect(() => {
    data.sort((a, b) => {
      if (a.city === profile.city && b.city !== profile.city) {
        return -1;
      }
      if (a.city !== profile.city && b.city === profile.city) {
        return 1;
      }
      return 0;
    });
  }, [data]);

  const openModalMap = () => {
    dispatch(setTypeModal({ isOpen: true, parameter: 'maps', linkNavigate: '', clickBackdrop: true }));
  }

  return (
    <div
      style={{ width: '100%' }}
      className={cn(deliveryError ? cls['address__error'] : completeAddress ? cls['address'] : cls['address__none'])}>
      <div className={cls.address__title} onClick={handleOpen}>
        <div className={cls.address__icon}>
          <IconHome className={cls.address__icon} />
        </div>
        <p className={cls.address__text}>{addressState.address_name ? addressState.address_name : 'Ваш адрес'}</p>
        <div className={cn(openDropdown ? cls['address__icon-arrow'] : cls['address__icon'])}>
          <IconArrow />
        </div>
        <div className={cn(deliveryError ? cls['error'] : cls['error__none'])}>
          <span>Адрес вне зоны доставки. Введите другой адрес</span>
        </div>
      </div>
      {openDropdown && <div className={cls.address__close} onClick={handleOpen}></div>}
      <div className={cn(cls.address__dropdown, openDropdown ? cls.open : '')}>
        <ul className={cls.address__list}>
          {data?.map((item, index) => (
            <li
              className={cn(cls[isActive !== item.id ? 'address__item' : 'address__item-active'])}
              key={index}
              data-location={item.location}
              onClick={(e) => handleClick(item.id, item.location, item.address_name, index)}>
              <span>{item.address_name},</span>
              <span>{item.city}</span>
            </li>
          ))}
        </ul>
        <div className={cls.autoComplete} onClick={() => openModalMap()}>
          <p>Введите местоположения</p> <ButtonPlus />
        </div>
      </div>
    </div>
  );
}
