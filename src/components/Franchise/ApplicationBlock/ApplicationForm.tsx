import React, { useState, forwardRef } from 'react';
import cls from './Application.module.scss';
import Logo from '@/assets/icons/franchise/logo-tranparent.svg?react';
import cn from 'classnames';
import { useAppDispatch } from '@/hooks/useSelectors';
import { postApplicationForm } from '@/redux/Franchise/action';
import ReactInputMask from 'react-input-mask';
import { setTypeModal } from '@/redux/Modals/Modals';

const ApplicationForm = forwardRef<HTMLDivElement>((_, ref) => {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('+');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const dispatch = useAppDispatch();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(postApplicationForm({ name, city, email, phone: phoneNumber })).unwrap();

      // Очищаем инпуты после успешной отправки
      dispatch(setTypeModal({ isOpen: true, parameter: 'applicationSuccess', linkNavigate: '' }));
      setName('');
      setPhoneNumber('+');
      setEmail('');
      setCity('');
    } catch (error) {
      console.error('Ошибка при отправке заявки:', error);
    }
  };
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Гарантируем, что строка всегда начинается с "+"
    if (!value.startsWith('+')) {
      value = '+' + value.replace(/\D/g, ''); // Убираем все нецифровые символы
    } else {
      value = '+' + value.slice(1).replace(/\D/g, ''); // Оставляем только цифры после "+"
    }

    setPhoneNumber(value);
  };
  return (
    <div className={cls.application} ref={ref}>
      <div className={cn(cls.wrapper, 'container')}>
        <h4 className={cls.title}>Заявка на франшизу</h4>
        <form className={cls.form} onSubmit={handleSubmit}>
          <div className={cls.inputs}>
            <label>
              <input type="text" placeholder="КАК ВАС ЗОВУТ?*" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              <input
                className={cls['feedback__phone-input']}
                type="tel"
                placeholder="ТЕЛЕФОН*"
                value={phoneNumber.length > 1 ? phoneNumber : ''}
                onChange={handlePhoneChange}
                name="phone"
                required
              />
            </label>
            <label>
              <input type="email" placeholder="EMAIL*" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
              <input type="text" placeholder="ГОРОД*" value={city} onChange={(e) => setCity(e.target.value)} />
            </label>
          </div>
          <div className={cls.submit}>
            <p className={cls.warning}>
              Нажимая кнопку «Отправить», я даю свое согласие на обработку моих персональных данных
            </p>
            <button type="submit" className={cls.submit_btn}>
              ОТПРАВИТЬ
            </button>
          </div>
        </form>
        <div className={cls.full_application}>
          <p className={cls.text}>ХОТИТЕ БОЛЬШЕ ШАНСОВ НА ОДОБРЕНИЯ ЗАЯВКИ?</p>
          <a target="_blank" href="https://forms.gle/nb5mufx3cJ3kj76W7" className={cls.link}>
            ЗАПОЛНИТЬ ПОДРОБНУЮ АНКЕТУ
          </a>
        </div>
        <div className={cls.logo_wrapper}>
          <Logo />
        </div>
      </div>
    </div>
  );
});

export default ApplicationForm;
