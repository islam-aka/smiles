import { useTranslation } from 'react-i18next';
import IconFeedback from '@/assets/icons/icon-feedback.svg?react';
import IconRepeat from '@/assets/icons/ico-repeat.svg?react';
import cls from './ProfileBtn.module.scss';
import { IWSType } from '@/redux/OrderCreate/types';
import Button from '@/components/Buttons/Button/Button';

interface ProfileBtnProps {
  orderWS: IWSType;
  handlerClick: (str: string) => void;
  pickup: boolean;
  type?: string;
  isReported?: boolean;
}

const ProfileBtn = ({ orderWS, handlerClick, pickup, type, isReported }: ProfileBtnProps) => {
  const [t] = useTranslation();
  return (
    <>
      {type !== 'merch' ? (
        <div className={cls['profileBtn']}>
          {orderWS.status === 1 ||
            (orderWS.status === 2 && (
              <button
                className={cls['cancellation']}
                onClick={() => handlerClick('orderDelete')}
                disabled={orderWS.status > 2}>
                {t('info.cancelOrder')}
              </button>
            ))}
          {orderWS.courier_name && orderWS.status >= 6 && (
            <a href={`tel: ${orderWS.phone_number}`} className={cls['phone-courier']}>
              <div>
                <span>{`${t('order.courier')}: `}</span>
                <span>{orderWS.courier_name} </span>
                <span>{orderWS.phone_number}</span>
              </div>
            </a>
          )}
          {isReported &&
            (pickup
              ? orderWS.status === 7 && (
                  <div className={cls['feedback']} onClick={() => handlerClick('feedback')}>
                    <IconFeedback />
                    {t('info.leaveAReview')}
                  </div>
                )
              : orderWS.status === 13 && (
                  <div className={cls['feedback']} onClick={() => handlerClick('feedback')}>
                    <IconFeedback />
                    {t('info.leaveAReview')}
                  </div>
                ))}
          {orderWS.status === 13 && (
            <button className={cls['order__repeat']} onClick={() => handlerClick('repeat')}>
              <IconRepeat />
              Повторить заказ
            </button>
          )}
          {orderWS.status === 7 && (
            <button className={cls['order__repeat']} onClick={() => handlerClick('repeat')}>
              <IconRepeat />
              Повторить заказ
            </button>
          )}
        </div>
      ) : (
        <div className={cls['profileBtn']}>
          <div className={cls['feedback']} onClick={() => handlerClick('feedback')}>
            <IconFeedback />
            {t('info.leaveAReview')}
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileBtn;
