import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ReactInputMask from 'react-input-mask';
import Button from '@/components/Buttons/Button/Button';
import ProfilePersonalInput from '../ProfilePersonalInput/ProfilePesonalInput';
import ProfileAddressAdd from '../ProfileAddressAdd/ProfileAddressAdd';
import ProfileAddressItem from '../ProfileAddressItem/ProfileAddressItem';
import { postProfileUpdate, removeRemoteAddress } from '@/redux/Profile/action';
import { setUserProfile, checkProfile, removeAddress, setNotification } from '@/redux/Profile/ProfileUpdateSlice';

import cls from './UserProfile.module.scss';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function UserProfile() {
  const dispatch = useAppDispatch();
  const [t] = useTranslation();
  const { profile } = useAppSelector((state) => state.profileUpdate);
  const { userAuth } = useAppSelector((state) => state.user);
  const { cities } = useAppSelector((state) => state.contacts);

  let localProfile: any;

  useEffect(() => {
    if (userAuth) {
      localProfile = JSON.parse(localStorage.profile);
    }
  }, [userAuth]);

  const localUser = JSON.parse(localStorage.user);
  const [name, setName] = useState(profile?.full_name);
  const [birth, setBirth] = useState(profile?.birth_date);
  const [gender, setGender] = useState(String(profile?.sex));
  const [phoneValue, setPhoneValue] = useState(localUser.phone_number || '');

  useEffect(() => {
    dispatch(checkProfile());
  }, []);

  const handleInputChange = (key: string, value: string) => {
    switch (key) {
      case 'name':
        setName(value);
        break;
      case 'birthDate':
        setBirth(value);
        break;
      case 'gender':
        setGender(value);
        break;
      case 'phone':
        setPhoneValue(value);
        break;
      default:
        break;
    }
  };

  const handleSave = () => {
    if (name !== '' && birth !== '' && gender !== '') {
      const formattedBirthDate = birth ? birth.split('/').reverse().join('-') : '';
      const userProfile = {
        full_name: name,
        birth_date: formattedBirthDate,
        sex: gender,
        city: profile.city !== '' ? profile.city : cities[0].title
      };
      dispatch(postProfileUpdate(userProfile))
        .unwrap()
        .then((response) => {
          dispatch(setUserProfile(response.data));
          dispatch(
            setNotification({
              phone_number: '',
              order_id: 1,
              status: 14,
              courier_name: '',
              deliver: false
            })
          );
        });
      if (phoneValue !== '') {
        if (localUser.phone_number === phoneValue) {
          //
        }
      } else { 
        console.log(t('order.yourPhoneNumber'))
      }
    }
  };

  const handleDeleteAddress = (id: number) => {
    dispatch(removeAddress(id));
    dispatch(removeRemoteAddress({ id }));
  };

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    <div className={cls['tabs-content']}>
      <h4 className={cls['tabs-content__title']}>{t('profile.personalData')}</h4>
      <div className={cls['tabs-content__personal']}>
        <form className={cls['tabs-content__personal-form']} onSubmit={handleSubmit}>
          <div className={cls['tabs-content__personal-content']}>
            <ProfilePersonalInput
              title={t('profile.howToContactYou')}
              placeholder={t('order.name') || ''}
              type="text"
              name="name"
              value={name}
              handleChange={handleInputChange}
            />
            <div className={cls.lines}></div>
            <div className={cls['tabs-content__personal-content-phone']}>
              <p>{t('partners.phone')}</p>
              <p className={cls['birthDate_phone']} onClick={() => dispatch(setTypeModal({ isOpen: true, parameter: 'changePhone', linkNavigate: '' }))}>
                {phoneValue}
              </p>
            </div>
            <div className={cls.lines}></div>
            <div className={cls['tabs-content__personal-content-phone']}>
              <div className={cls['birthDate']}>
                <p className={cls['birthDate__title']}>{t('profile.birthday')}</p>
                <div className={cls['label__wrap']}>
                  <ReactInputMask
                    tabIndex={1}
                    name="birthDate"
                    mask="99-99-9999"
                    maskChar="_"
                    placeholder="дд/мм/гг"
                    value={birth}
                    onChange={(e) => setBirth(e.currentTarget.value)}
                  />
                </div>
              </div>
              <div className={cls.lines}></div>
            </div>
            <ProfilePersonalInput
              title={t('profile.yourGender')}
              type="radio"
              name="gender"
              value={gender}
              handleChange={handleInputChange}
            />
          </div>
          <Button
            text={t('profile.save')}
            disabled={
              name !== '' &&
              name !== null &&
              birth !== '' &&
              birth !== null &&
              gender !== '' &&
              gender !== 'null' &&
              localProfile?.city !== '' &&
              localProfile?.city !== null
                ? false
                : true
            }
            maxwidth={'100%'}
            width={window.innerWidth < 560 ? '100%' : '227px'}
            fontsize={20}
            fontweight={700}
            handlerClick={handleSave}
          />
        </form>
      </div>
      <div className={cls['tabs-content__addresses']}>
        <h4 className={cls['tabs-content__title']}>{t('profile.deliveryAddresses')}</h4>
        <div className={cls['tabs-content__addresses-panel']}>
          <ul className={cls['tabs-content__address-list']}>
            {profile.addresses.map((item: any, index) => (
              <ProfileAddressItem
                address={item.address_name}
                id={item.id}
                key={index}
                handleDelete={() => handleDeleteAddress(item.id)}
              />
            ))}
          </ul>
          <ProfileAddressAdd />
        </div>
      </div>
    </div>
  );
}
