import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ProfileFilterQueryParamsType } from '@/redux/Profile/types';
import IconCalendar from '@/assets/icons/icon-calendar.svg?react';
import cls from './ProfileOrderFilter.module.scss';

interface FilterType {
  filterData: ProfileFilterQueryParamsType;
  setFilterData: ({ date_gte, date_lte, deliver, currentPage }: ProfileFilterQueryParamsType) => void;
  getDataFilter: ({ date_gte, date_lte, deliver, currentPage }: ProfileFilterQueryParamsType) => void;
  types: 'merch' | 'food';
}

export default function ProfileOrderFilter({ filterData, setFilterData, getDataFilter, types }: FilterType) {
  const [t] = useTranslation();
  const [pickup, setPickup] = useState('all');
  const [isActiveRequest, setIsActiveRequest] = useState(false);
  const [date, setDate] = useState('allDate');
  const [dropdown, setDropdown] = useState(false);

  const handlerDate = (date: Date) => {
    const currentYear = date.getFullYear();
    const currentMonth = date.getMonth() + 1;
    const currentDay = date.getDate();
    return `${currentDay < 9 ? `0${currentDay}` : currentDay}.${
      currentMonth < 9 ? `0${currentMonth}` : currentMonth
    }.${currentYear}`;
  };

  function getStartOfWeek(timeZone: number) {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(startOfWeek.getDate() - timeZone);

    const day = startOfWeek.getDate();
    const month = startOfWeek.getMonth() + 1;
    const year = startOfWeek.getFullYear();
    return `${day < 10 ? '0' + day : day}.${month < 10 ? '0' + month : month}.${year}`;
  }

  function daysInMonth(year: number, month: number) {
    return new Date(year, month, 0).getDate();
  }

  const handleRadio = (e: React.FormEvent<HTMLInputElement>) => {
    switch (e.currentTarget.value) {
      case 'all':
        setFilterData({ ...filterData, deliver: null });
        break;
      case 'pickup':
        setFilterData({ ...filterData, deliver: true });
        break;
      case 'delivery':
        setFilterData({ ...filterData, deliver: false });
        break;
    }
    setPickup(e.currentTarget.value);
    setIsActiveRequest(true);
    setDropdown(false);
  };

  function checkDayTwoMonth(currentDate: Date) {
    const daysInMonths = [];

    for (let i = 0; i < 3; i++) {
      const month = currentDate.getMonth() + i;
      const year = currentDate.getFullYear();
      const nextMonth = new Date(year, month + 1, 1);
      nextMonth.setDate(nextMonth.getDate() - 1);
      const lastDayOfMonth = nextMonth.getDate();
      daysInMonths.push(lastDayOfMonth);
    }

    return daysInMonths[0] + daysInMonths[1] + daysInMonths[2];
  }

  const handleRadioDate = (event: string) => {
    setDate(event);
    const currentDate = new Date();
    let startDate: string;
    handlerDate(currentDate);

    switch (event) {
      case 'allDate':
        setFilterData({ ...filterData, date_gte: null, date_lte: null });
        break;
      case 'week':
        startDate = getStartOfWeek(7);
        setFilterData({
          ...filterData,
          date_gte: startDate,
          date_lte: handlerDate(currentDate)
        });
        break;
      case 'month': {
        const currentYear = currentDate.getFullYear();
        const currentMonth = currentDate.getMonth();

        startDate = getStartOfWeek(daysInMonth(currentYear, currentMonth));

        setFilterData({
          ...filterData,
          date_gte: startDate,
          date_lte: handlerDate(currentDate)
        });
        break;
      }

      case 'twoMonth':
        startDate = getStartOfWeek(checkDayTwoMonth(currentDate));
        setFilterData({
          ...filterData,
          date_gte: startDate,
          date_lte: handlerDate(currentDate)
        });
        break;
      default:
        setFilterData({ ...filterData, date_gte: null, date_lte: null });
    }
    setIsActiveRequest(true);
    setDropdown(false);
  };

  useEffect(() => {
    if (isActiveRequest) {
      getDataFilter({ ...filterData });
      setIsActiveRequest(false);
    }
  }, [filterData]);

  return (
    <div className={cls.container}>
      <div className={cls['tabs__head-mobile']} onClick={() => setDropdown(!dropdown)}>
        <h3>история заказов</h3>
        <IconCalendar />
      </div>
      <div
        className={
          window.innerWidth <= 768 ? (dropdown ? cls['tabs-filter'] : cls['tabs-filter-none']) : cls['tabs-filter']
        }>
        <div className={types === 'food' ? cls['tabs-filter__content-all'] : cls['tabs-filter__content-merch']}>
          {window.innerWidth <= 768 && (
            <div className={cls.close} onClick={() => setDropdown(false)}>
              <div className={cls['close__line-top']}></div>
              <div className={cls['close__line-bottom']}></div>
            </div>
          )}
          {types === 'food' ? (
            <div className={cls['tabs-filter__left']}>
              <h4 className={cls['tabs-filter__title']}>{t('months.filters')}</h4>
              <div>
                <label>
                  <input
                    type="radio"
                    value="all"
                    name="all"
                    checked={pickup === 'all' ? true : false}
                    onChange={(e) => handleRadio(e)}
                  />
                  <span className={cls['tabs-filter__text']}>{t('merch.all')}</span>
                </label>
                <label>
                  <input
                    type="radio"
                    value="pickup"
                    name="pickup"
                    checked={pickup === 'pickup' ? true : false}
                    onChange={(e) => handleRadio(e)}
                  />
                  <span className={cls['tabs-filter__text']}>{t('order.delivery')}</span>
                </label>
                <label>
                  <input
                    type="radio"
                    value="delivery"
                    name="delivery"
                    checked={pickup === 'delivery' ? true : false}
                    onChange={(e) => handleRadio(e)}
                  />
                  <span className={cls['tabs-filter__text']}>{t('order.pickup')}</span>
                </label>
              </div>
            </div>
          ) : (
            <div className={cls['tabs-filter__left']}></div>
          )}
          <div className={cls['tabs-filter__right']}>
            <h4 className={cls['tabs-filter__title']}>Даты</h4>
            <div>
              <label onClick={() => handleRadioDate('allDate')}>
                <input
                  type="radio"
                  value="allDate"
                  name="allDate"
                  checked={date === 'allDate'}
                  onChange={(e) => handleRadioDate(e.currentTarget.value)}
                />
                <span className={cls['tabs-filter__text']}>{t('filter.all')}</span>
              </label>
              <label onClick={() => handleRadioDate('week')}>
                <input
                  type="radio"
                  value="week"
                  name="week"
                  checked={date === 'week'}
                  onChange={(e) => handleRadioDate(e.currentTarget.value)}
                />
                <span className={cls['tabs-filter__text']}>{t('filter.week')}</span>
              </label>
              <label onClick={() => handleRadioDate('month')}>
                <input
                  type="radio"
                  value="month"
                  name="month"
                  checked={date === 'month'}
                  onChange={(e) => handleRadioDate(e.currentTarget.value)}
                />
                <span className={cls['tabs-filter__text']}>{t('filter.month')}</span>
              </label>
              <label onClick={() => handleRadioDate('twoMonth')}>
                <input
                  type="radio"
                  value="twoMonth"
                  name="twoMonth"
                  checked={date === 'twoMonth'}
                  onChange={(e) => handleRadioDate(e.currentTarget.value)}
                />
                <span className={cls['tabs-filter__text']}>{t('filter.threeMonth')}</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
