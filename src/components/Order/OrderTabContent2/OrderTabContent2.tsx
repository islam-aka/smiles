import React, { useEffect, useState } from 'react';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import OrderPoint from '../OrderPoint/OrderPoint';
import OrderInput from '../OrderInput/OrderInput';
import OrderContacts from '../OrderContacts/OrderContacts';
import cls from './OrderTabContent2.module.scss';
import { setCheckedRestaurantId, setOrder, setPhone } from '@/redux/OrderCreate/OrderCreateSlice';
import OrderInputPhone from '../OrderInput/OrderInputPhone';
import { AddressType, ContactType } from '@/redux/СontactsCard/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { postProfileUpdate } from '@/redux/Profile/action';
import { setFullName, setUserProfile } from '@/redux/Profile/ProfileUpdateSlice';
import { setRenderOrderCost } from '@/redux/СontactsCard/ContactsCardSlice';

export default function OrderTabContent2() {
  const [t] = useTranslation();
  const localUser = JSON.parse(localStorage.user);
  const dispatch = useAppDispatch();
  const [phoneValue, setPhoneValue] = useState(localUser.phone_number || []);
  const [city, setCity] = useState('');
  const { cities } = useAppSelector((state) => state.contacts);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const { error } = useAppSelector((state) => state.orderCreate);

  const profile = useAppSelector((state) => state.profileUpdate.profile);
  const name = useAppSelector((state) => state.profileUpdate.profile.full_name);
  const contacts = useAppSelector((state) => state.contacts);
  const renderOrderCost = useAppSelector((state) => state.contacts.renderOrderCost);

  const handleRadio = (city: string) => {
    setCity(city);

    const userProfile = {
      full_name: profile.full_name,
      birth_date: profile.birth_date,
      sex: profile.sex,
      city: city
    };

    dispatch(postProfileUpdate(userProfile))
      .unwrap()
      .then((response) => {
        dispatch(setUserProfile(response.data));
        const resAddressObj = response.data?.addresses?.find((item: AddressType) => item.is_favorite);
        localStorage.setItem('street', resAddressObj?.address_name ? resAddressObj.address_name : response?.data?.city);
        handleCheck(0, '', false);
        dispatch(setRenderOrderCost(!renderOrderCost));
      });
  };

  useEffect(() => {
    // handleRadio(String(profile.city));
  }, [profile.city]);

  const changeInputName = (event: string) => {
    dispatch(setFullName(event))
  }
  
  const handleCheck = (id: number, address: string, eChecked: boolean) => {
    if (eChecked) {
      for (const key in checked) {
        checked[key] = false;
      }
      setChecked({ ...checked, ['node_' + id]: true });
      dispatch(setOrder({ restaurant_id: id, address_name: address }));
      dispatch(setCheckedRestaurantId(true));
    } else {
      setChecked({ ...checked, ['node_' + id]: false });
      dispatch(setOrder({ restaurant_id: '', address_name: '' }));
      dispatch(setCheckedRestaurantId(false));
    }
  };

  useEffect(() => {
    dispatch(setOrder({ phone: phoneValue }));
  }, [phoneValue]);

  useEffect(() => {
    profile && city === '' && setCity(String(profile.city));
    dispatch(setPhone());
  }, [profile]);

  useEffect(() => {
    contacts?.contacts.map((contact: ContactType) => {
      setChecked({ ...checked, ['node_' + contact.restaurant_id]: false });
    });
  }, [contacts]);

  return (
    <div className={cls['content__form']}>
      <div className={cn(cls['content__form-city'])}>
        <h4 className={cls['content__title']}>{t('order.from')}</h4>
        <div className={cn(cls['content__form-row'], cls['content__form-row--no-gap'])}>
          {cities?.map((item) => (
            <OrderPoint
              key={item.id}
              value={item.title}
              text={item.title}
              checked={city === item.title}
              handleRadio={(e: React.FormEvent<HTMLInputElement>) => handleRadio(e.currentTarget.value)}
              name={item.title}
            />
          ))}
        </div>
      </div>
      {contacts?.contacts.map(
        (contact: ContactType, index: number) =>
          contact.city === city && (
            <div
              key={index}
              onClick={(e) =>
                handleCheck(contact.restaurant_id, contact.address, !checked['node_' + contact.restaurant_id])
              }
              className={cn(
                cls['content__form-info'],
                checked['node_' + contact.restaurant_id] === true ? cls['content__form-info--checked'] : ''
              )}>
              <div className={cls['content__form-info-top']}>
                <p className={cls['content__form-info-country']}>{contact.city}</p>
                <input
                  type="checkbox"
                  name={`${index}`}
                  className={cls['content__form-info-check']}
                  onChange={(e) => handleCheck(contact.restaurant_id, contact.address, e.target.checked)}
                  checked={checked['node_' + contact.restaurant_id] || false}
                />
              </div>
              <h4 className={cls['content__form-info-address']}>{contact.address}</h4>
              <div className={cn(cls['content__form-row'])}>
                <OrderContacts title="Телефон" info={contact.phone_number} phone={true} />
                <OrderContacts
                  title={t('order.orderTime')}
                  info={`${contact.start_time} - ${contact.end_time}`}
                  phone={false}
                />
              </div>
            </div>
          )
      )}
      <div className={cls['content__form-row']}>
        <OrderInput
          border={'1px solid #dddcda'}
          name="name"
          title="имя"
          placeholder="Как вас зовут"
          value={name}
          onChange={changeInputName}

        />
        <OrderInputPhone
          name="phone"
          mask={phoneValue[2] !== '9' ? '+(9)999-999-9999' : '+(999)999-99-99-99'}
          placeholder={phoneValue[2] !== '9' ? '+(_)___-___-____' : '+(___)___-__-__-__'}
          value={phoneValue}
          onChange={setPhoneValue}
          type="border"
        />
      </div>
    </div>
  );
}
