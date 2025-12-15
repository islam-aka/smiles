import cls from './ProfileNotification.module.scss';
import { TypedDispatch } from '@/redux/store';
import iconNotification1 from '@/assets/icons/icon-notification-1.svg';
import iconNotification2 from '@/assets/icons/icon-notification-2.svg';
import iconNotification3 from '@/assets/icons/icon-notification-3.svg';
import iconNotification4 from '@/assets/icons/icon-notification-4.svg';
import iconNotification5 from '@/assets/icons/ico-empty-shopcart.svg';
import IconNotificationSave from '@/assets/icons/icon-notification-save.svg?react';
import { WSType, deleteNotification } from '@/redux/Profile/ProfileUpdateSlice';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';

export default function ProfileNotification({ notification, index }: { notification: WSType; index: number }) {
  const dispatch = useDispatch<TypedDispatch>();

  const handlerClose = () => [dispatch(deleteNotification(index))];

  useEffect(() => {
    notification.status &&
      15 &&
      setTimeout(() => {
        dispatch(deleteNotification(index));
      }, 2000);
    notification.status !== 15 &&
      setTimeout(() => {
        dispatch(deleteNotification(index));
      }, 4000);
  }, []);

  return (
    <div className={cls.fixed}>
      {notification.status === 3 && (
        <div className={cls.notification}>
          <img src={iconNotification3} alt={String(notification.status)} />
          <p>
            Ваш заказ {notification.deliver ? `#D${notification.order_id}` : `#C${notification.order_id}`} <br />{' '}
            готовится
          </p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 4 && (
        <div className={cls.notification}>
          <img src={iconNotification2} alt={String(notification.status)} />
          <p>
            ваш заказ ожидает <br /> курьера
          </p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 12 && (
        <div className={cls.notification}>
          <img src={iconNotification1} alt={String(notification.status)} />
          <p>Ваш заказ #C{notification.order_id} готов</p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 6 && (
        <div className={cls.notification}>
          <img src={iconNotification1} alt={String(notification.status)} />
          <p>
            Кyрьер получил ваш <br /> заказ
          </p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 7 && (
        <div className={cls.notification}>
          <img src={iconNotification4} alt={String(notification.status)} />
          <p>заказ доставлен</p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 14 && (
        <div className={cls.notification}>
          <IconNotificationSave className={cls.iconSave} />
          <p>
            Вы успешно <br /> сохранили данные
          </p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 15 && (
        <div onClick={handlerClose} style={{ cursor: 'pointer' }} className={cls.notification}>
          <img className={cls.iconBasket} src={iconNotification5} alt={String(notification.status)} />
          <p>
            блюдо добавлено <br /> в корзину
          </p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 16 && (
        <div className={cls.notification}>
          <img src={iconNotification3} alt={String(notification.status)} />
          <p>
            Ваш заказ {notification.deliver ? `#D${notification.order_id}` : `#C${notification.order_id}`} <br />{' '}
            успешно оформлен
          </p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 17 && (
        <div className={cls.notification}>
          <img src={iconNotification3} alt={String(notification.status)} />
          <p>Мы получили Ваше предложение, спасибо</p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
      {notification.status === 18 && (
        <div className={cls.notification}>
          <img src={iconNotification3} alt={String(notification.status)} />
          <p>Ой, извините что-то пошло не так. Попробуйте позже</p>
          <div className={cls.close} onClick={handlerClose}>
            <div className={cls.close__lineOne}></div>
            <div className={cls.close__lineTwo}></div>
          </div>
        </div>
      )}
    </div>
  );
}

// Status for orders:
// (1, "Создан"),
// (2, "В обработке"),
// (3, "Еда готовится"),
// (4, "Ожидает курьера"),
// (5, "Ожидает ответа курьера"),
// (6, "Заказ у курьера"),
// (7, "Заказ доставлен"),
// (8, "Отменен курьером"),
// (9, "Отмена заказа"),
// (10, "Ошибка оплаты"),
// (11, "Заказ принят курьером"),
// (12, "Ожидает клиента")
// (13, "Заказ принят клиентом")
