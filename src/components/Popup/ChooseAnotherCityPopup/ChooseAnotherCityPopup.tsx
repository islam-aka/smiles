import React, { useState } from 'react';
import cls from './ChooseAnotherCityPopup.module.scss';
import Button from '../../Buttons/Button/Button';
import { useTranslation } from 'react-i18next';

export default function ChooseAnotherCityPopup({ handleFormSubmit }: any) {
  const [city, setCity] = useState('');
  const [t] = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Предотвратить перезагрузку страницы
  };

  const handleChange = (e: React.FormEvent<HTMLInputElement>) => {
    e.stopPropagation(); // Stop event propagation to prevent modal from closing
    setCity(e.currentTarget.value.toLocaleLowerCase());
  };

  const handleClick = (cities: string) => {
    handleFormSubmit(city);
  };

  return (
    <>
      <form className={cls['address__form']} onSubmit={handleSubmit}>
        <label className={cls['address__form-label']}>
          <div className={cls['address__form-container']}>
            <p>{t('city')}</p>
            <input
              type="text"
              className={cls['address-input']}
              placeholder={`${t('nameCity')}`}
              value={city}
              onChange={handleChange}
            />
          </div>
        </label>
        <Button text={t('send')} maxwidth={400} handlerClick={() => handleClick(city)} />
      </form>
    </>
  );
}
