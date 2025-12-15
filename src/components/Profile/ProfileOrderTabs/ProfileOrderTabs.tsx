import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import cn from 'classnames';
import { Link } from 'react-router-dom';
import ProfileOrderActive from '../ProfileOrderActive/ProfileOrderActive';
import ProfileOrderFoodHistory from '../ProfileOrderFoodHistory/ProfileOrderFoodHistory';
import UserProfile from '../UserProfile/UserProfile';
import cls from './ProfileOrderTabs.module.scss';
import { RootState, TypedDispatch } from '@/redux/store';
import ProfileOrderMerchHistory from '../ProfileOrderMerchHistory/ProfileOrderMerchHistory';
import BonusIcon from '@/assets/icons/bonusIcon.svg?react';
import IcoFood from '@/assets/icons/ico-orders.svg?react';
import IcoFoodHistory from '@/assets/icons/ico-history.svg?react';
import IcoMyData from '@/assets/icons/ico-user.svg?react';
import FooterBanner from '../../FooterBanner/FooterBanner';
import { setToggleState } from '@/redux/Profile/ProfileUpdateSlice';

export default function ProfileOrderTabs() {
  const location = window.location.pathname.replaceAll('/', '');
  const dispatch = useDispatch<TypedDispatch>();
  const { toggleState } = useSelector((state: RootState) => state.profileUpdate);
  const [t] = useTranslation();
  const toggleTab = (index: number) => {
    setToggleState(index);
  };

  useEffect(() => {
    switch (location) {
      case 'order-active':
        dispatch(setToggleState(1));
        break;
      case 'order-history':
        dispatch(setToggleState(2));
        break;
      case 'order-merch':
        dispatch(setToggleState(3));
        break;
      case 'profile':
        dispatch(setToggleState(4));
        break;
      default:
        dispatch(setToggleState(4));
        break;
    }
  }, [location]);

  const { full_name, bonus } = useSelector((state: RootState) => state.profileUpdate.profile);
  
  const getActiveClass = (index: number, className: string) => (toggleState === index ? className : '');

  return (
    <div className={cls['profile-tabs']}>
      <div>
        <div className={cls['profile-tabs__line']}>
          <div style={{ width: '100%' }}>
            {full_name ? (
              <h1 className={cls.main__title}>
                {' '}
                {t('hello')}, {window.innerWidth < 450 && <br />} {full_name}
              </h1>
            ) : (
              <h1 className={cls.main__title}>{`${t('hello')}, ${t('navBar.guest')}`}</h1>
            )}
            <div className={cls['bonus__mobile']}>
                <div className={cls.bonusCard}>
                  <p className={cls.bonusCard__text}>{t('info.yourBonuses')}</p>
                  {bonus} <BonusIcon style={{marginBottom: '-3px'}} />
                </div>
              <Link to="/profile" className={cls.btn}>
                <div
                  className={cn(
                    cls['profile-tabs__myData'],
                    cls['profile-tabs__myData-btn'],
                    getActiveClass(4, cls['active'])
                  )}
                  onClick={() => toggleTab(4)}>
                  <IcoMyData />
                  <p>{t('feedback.myData')}</p>
                </div>
              </Link>
            </div>
            <div className={cls['profile-tabs__list']}>
              <div className={cls['profile-tabs__items']}>
                <Link to="/order-active">
                  <div
                    className={cn(
                      cls['profile-tabs__item'],
                      cls['profile-tabs__item--orders'],
                      getActiveClass(1, cls['active'])
                    )}
                    onClick={() => toggleTab(1)}>
                    <IcoFood />
                    <p>{t('info.orders')}</p>
                  </div>
                </Link>
              </div>
              <div>
                <Link to="/order-history">
                  <div
                    className={cn(
                      cls['profile-tabs__item'],
                      cls['profile-tabs__item--history'],
                      getActiveClass(2, cls['active'])
                    )}
                    onClick={() => toggleTab(2)}>
                    <IcoFoodHistory />
                    <p>{t('info.orderHistory')}</p>
                  </div>
                </Link>
              </div>
              <div>
                <Link to="/order-merch">
                  <div
                    className={cn(
                      cls['profile-tabs__item'],
                      cls['profile-tabs__item--data'],
                      getActiveClass(3, cls['active'])
                    )}
                    onClick={() => toggleTab(3)}>
                    <IcoFoodHistory />
                    <p>{t('merch.purchaseOfMerch')}</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className={cls['bonus']}>
              <div className={cls.bonusCard}>
                <p className={cls.bonusCard__text}>{t('info.yourBonuses')}</p>
                {bonus} <BonusIcon style={{marginBottom: '-3px'}} />
              </div>
            <Link to="/profile">
              <div
                className={cn(
                  cls['profile-tabs__myData'],
                  cls['profile-tabs__myData-btn'],
                  getActiveClass(4, cls['active'])
                )}
                onClick={() => toggleTab(4)}>
                <IcoMyData />
                <p>{t('feedback.myData')}</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
      <div>
        {location === 'order-active' && <ProfileOrderActive />}
        {location === 'order-history' && <ProfileOrderFoodHistory />}
        {location === 'order-merch' && <ProfileOrderMerchHistory />}
        {location === 'profile' && <UserProfile />}
        <FooterBanner />
      </div>
    </div>
  );
}
