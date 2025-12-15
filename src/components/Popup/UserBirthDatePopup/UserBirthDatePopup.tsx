import React, { useState } from 'react';
import cls from './UserBirthDatePopup.module.scss';
import Button from '../../Buttons/Button/Button';
import { useDispatch } from 'react-redux';
import { TypedDispatch } from '@/redux/store';
import { useTranslation } from 'react-i18next';
import { setBirthDate } from '@/redux/Profile/ProfileUpdateSlice';

export default function UserBirthDatePopup() {
  const [showDropdown, setShowDropdown] = useState('');
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const dispatch = useDispatch<TypedDispatch>();
  const [t] = useTranslation();
  const handleSaveBirthdate = () => {
    const birthdate = `${selectedDay}/${selectedMonth}/${selectedYear}`;
    dispatch(setBirthDate(birthdate));
    setSelectedDay('');
    setSelectedMonth('');
    setSelectedYear('');
  };

  const handleInputClick = (inputType: any) => {
    setShowDropdown(inputType);
  };

  const handleItemClick = (item: any) => {
    switch (showDropdown) {
      case 'day':
        setSelectedDay(item);
        setShowDropdown('');
        break;
      case 'month':
        setSelectedMonth(item);
        setShowDropdown('');
        break;
      case 'year':
        setSelectedYear(item);
        setShowDropdown('');
        break;
      default:
        break;
    }
  };

  const days = Array.from({ length: 31 }, (_, index) => index + 1);
  const months = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь'
  ];
  const years = Array.from({ length: 94 }, (_, index) => 2023 - index);

  return (
    <>
      <div className={cls['birthDate']}>
        <p className={cls['birthDate__title']}>Когда у вас день рождения?</p>
        <p className={cls['birthDate__subtitle']}>Хотим знать о таком важном дне</p>
        <div className={cls['birthDate__date']}>
          <div className={cls['birthDate__date-input']}>
            <input
              type="number"
              placeholder={`${t('profile.day')}`}
              onClick={() => handleInputClick('day')}
              value={selectedDay}
              readOnly
            />
            {showDropdown === 'day' && (
              <div className={cls['dropdown']}>
                {days.map((day) => (
                  <p key={day} onClick={() => handleItemClick(day)}>
                    {day}
                  </p>
                ))}
              </div>
            )}
          </div>
          <div className={cls['birthDate__date-input']}>
            <input
              type="text"
              placeholder="Месяц"
              onClick={() => handleInputClick('month')}
              value={selectedMonth}
              readOnly
            />
            {showDropdown === 'month' && (
              <div className={cls['dropdown']}>
                {months.map((month) => (
                  <p key={month} onClick={() => handleItemClick(month)}>
                    {month}
                  </p>
                ))}
              </div>
            )}
          </div>
          <div className={cls['birthDate__date-input']}>
            <input
              type="number"
              placeholder="Год"
              onClick={() => handleInputClick('year')}
              value={selectedYear}
              readOnly
            />
            {showDropdown === 'year' && (
              <div className={cls['dropdown']}>
                {years.map((year) => (
                  <p key={year} onClick={() => handleItemClick(year)}>
                    {year}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
        <Button text="сохранить" handlerClick={handleSaveBirthdate} />
      </div>
    </>
  );
}
