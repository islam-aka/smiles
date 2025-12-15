import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, TypedDispatch } from '@/redux/store';
import OrderInput from '../OrderInput/OrderInput';
import OrderAddAddress from '../OrderAddAddress/OrderAddAddress';
import { setAddressHome, setOrder, setPhone } from '@/redux/OrderCreate/OrderCreateSlice';
import cls from './OrderTabContent1.module.scss';
import OrderInputPhone from '../OrderInput/OrderInputPhone';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import ErrorAddress from './ErrorAddress';
import { setFullName } from '@/redux/Profile/ProfileUpdateSlice';

export default function OrderTabContent1() {
  const [t] = useTranslation();
  const location = useLocation().pathname.replaceAll('/', '');
  const localUser = JSON.parse(localStorage.user);
  const dispatch = useDispatch<TypedDispatch>();
  const [comment, setComment] = useState('');
  const [office, setOffice] = useState('');
  const [homeCode, setHomeCode] = useState('');
  const [floor, setFloor] = useState('');
  const [phoneValue, setPhoneValue] = useState(localUser.phone_number || []);
  const [homeEnterArray, setHomeEnterArray] = useState<string[]>([]);
  const [orderDelivery, setOrderDelivery] = useState(0);

  const name = useSelector((state: RootState) => state.profileUpdate.profile.full_name);
  const restaurants = useSelector((state: RootState) => state.contacts.restaurants);
  const { delivery_price, orderRepeat } = useSelector((state: RootState) => state.orderCreate);
  const orderCreate = useSelector((state: RootState) => state.orderCreate);
  const { profile } = useSelector((state: RootState) => state.profileUpdate);

  useEffect(() => {
    if (delivery_price > 0) {
      restaurants &&
        restaurants.map((item) =>
          item.delivery_locations.forEach(
            (elem) => Number(elem.delivery_price) === delivery_price && setOrderDelivery(elem.time)
          )
        );
    }
  }, [restaurants, delivery_price]);

  useEffect(() => {
    setComment(orderRepeat.comments);
  }, [orderRepeat]);

  const handleInputChange = (key: string, value: string) => {
    switch (key) {
      case 'comment':
        setComment(value);
        break;
      case 'office':
        setOffice(value);
        dispatch(setAddressHome({ office: value }));
        orderCreate.addressHome.error !== '' && dispatch(setAddressHome({ error: '' }));
        break;
      case 'homeCode':
        setHomeCode(value);
        dispatch(setAddressHome({ homeCode: value }));
        orderCreate.addressHome.error !== '' && dispatch(setAddressHome({ error: '' }));
        break;
      case 'floor':
        setFloor(value);
        dispatch(setAddressHome({ floor: value }));
        break;
      case 'phone':
        setPhoneValue(value);
        dispatch(setOrder({ phone: value }));
        break;
      case 'homeEnter':
        // TODO: refactor this line
        // eslint-disable-next-line no-case-declarations
        setHomeEnterArray(value.split(',').map((val) => val.trim()));
        dispatch(setAddressHome({ homeEnter: value }));
        break;
      default:
        break;
    }
  };
  useEffect(() => {
    orderCreate.addressHome.error !== '' && dispatch(setAddressHome({ error: '' }));
  }, [location]);

  useEffect(() => {
    dispatch(setOrder({ phone: phoneValue }));
  }, [phoneValue]);

  const homeEnterValue = homeEnterArray.join(', ');

  useEffect(() => {
    dispatch(setPhone());
  }, [dispatch]);

  const changeInputName = (event: string) => {
    dispatch(setFullName(event))
  }

  return (
    <>
      <div className={cls['content__form']}>
        <h4 className={cls['content__title']}>{t('order.detailDelivery')}</h4>
        <div className={cls['content__form-row']}>
          <OrderInput
            border={
              orderCreate.addressHome.error === ''
                ? '1px solid #dddcda'
                : profile.full_name === ''
                ? '1px solid red'
                : '1px solid #dddcda'
            }
            name="name"
            title={t('order.name')}
            placeholder={t('order.whatIsYourName')}
            required={true}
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
        <div className={cls['content__form-rows']}>
          <OrderAddAddress />
          {location === 'order' && (
            <div className={cls['content__form-time']}>
              <p>{t('order.approximateDeliveryTime')}:</p>
              <p>{orderDelivery} мин.</p>
            </div>
          )}
        </div>
        <div className={cls['content__form-row-address']}>
          <OrderInput
            border={
              orderCreate.addressHome.error === ''
                ? '1px solid #dddcda'
                : orderCreate.addressHome.office === ''
                ? '1px solid red'
                : '1px solid #dddcda'
            }
            name="office"
            title={t('order.apartment/office')}
            placeholder={t('order.numberHouse')}
            value={office}
            onChange={(value: string) => handleInputChange('office', value)}
          />
          <OrderInput
            border={'1px solid #dddcda'}
            name="enter"
            title={t('order.numberEntrance')}
            placeholder={t('order.numberEntrance')}
            value={homeEnterValue}
            onChange={(value: string) => handleInputChange('homeEnter', value)}
          />
          <OrderInput
            border={
              orderCreate.addressHome.error === ''
                ? '1px solid #dddcda'
                : orderCreate.addressHome.homeCode === ''
                ? '1px solid red'
                : '1px solid #dddcda'
            }
            name="code"
            title="Домофон"
            placeholder={t('order.codeIntercom')}
            value={homeCode}
            onChange={(value: string) => handleInputChange('homeCode', value)}
          />
          <OrderInput
            border={'1px solid #dddcda'}
            name="floor"
            title="Этаж"
            placeholder={t('order.numberFloor')}
            value={floor}
            onChange={(value: string) => handleInputChange('floor', value)}
          />
        </div>
        <OrderInput
          border={'1px solid #dddcda'}
          name="comment"
          title={t('order.commentAddress')}
          placeholder={t('order.landmark')}
          value={comment}
          onChange={(value: string) => handleInputChange('comment', value)}
          handleData={() => dispatch(setOrder({ comments: comment }))}
        />
        <div className={cls['content__form-time-mobile']}>
          <p>{t('order.approximateDeliveryTime')}</p>
          <p>{orderDelivery} мин.</p>
        </div>
      </div>
      {orderCreate.addressHome.error === 'error' && (
        <ErrorAddress homeCode={orderCreate.addressHome.homeCode} home={orderCreate.addressHome.office} />
      )}
    </>
  );
}
