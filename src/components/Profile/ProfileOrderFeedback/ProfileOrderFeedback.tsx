import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import cls from './ProfileOrderFeedback.module.scss';
import IconFeedback from '@/assets/icons/icon-rating-start.svg?react';
import Button from '../../Buttons/Button/Button';
import { RootState } from '@/redux/store';
import { CharacteristicType, OrderReportCreateType } from '@/redux/Feedback/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { setHandelReport } from '@/redux/Profile/ProfileUpdateSlice';
import { postOrderReportFoodCreate, postOrderReportMerchCreate } from '@/redux/Feedback/action';
import { setModalOrderFeedback, setTypeModal } from '@/redux/Modals/Modals';

const ProfileOrderFeedback = () => {
  const [t] = useTranslation();
  const dispatch = useAppDispatch();

  const { characteristicFood, characteristicMerch } = useAppSelector((state: RootState) => state.report);
  const { orderFeedbackId, typeOrderFeedback } = useAppSelector((state) => state.modals.orderFeedback);

  const [value, setValue] = useState('');
  const [rating, setRating] = useState(0);
  const arrRating = [1, 2, 3, 4, 5];
  const [activeCharacteristic, setActiveCharacteristics] = useState<number[]>([]);
  const [localCharacteristic, setLocalCharacteristics] = useState<CharacteristicType[]>([]);
  const [checked, setChecked] = useState(false);

  const handlerFeedback = (report: OrderReportCreateType) => {
    if (typeOrderFeedback === 'food') {
      dispatch(setHandelReport(orderFeedbackId));
      dispatch(postOrderReportFoodCreate(report));
    } else if (typeOrderFeedback === 'merch') {
      dispatch(postOrderReportMerchCreate(report));
    }
  };

  const sendOrderReport = () => {
    let postReport: OrderReportCreateType = {
      comment: value,
      rating: rating,
      characteristics: activeCharacteristic
    };
    typeOrderFeedback === 'food' && (postReport = { ...postReport, order_id: Number(orderFeedbackId) });
    typeOrderFeedback === 'merch' && (postReport = { ...postReport, merch_id: Number(orderFeedbackId) });
    handlerFeedback(postReport);
    dispatch(setModalOrderFeedback({  orderFeedbackId: '', typeOrderFeedback: ''}));
    dispatch(setTypeModal({ isOpen: true, parameter: 'orderFeedbackDone', linkNavigate: ''}));
  };

  const handlerClick = (id: number, type: boolean) => {
    localCharacteristic.map((item) => {
      if (item.id === id) {
        return (item.active = type);
      }
    });
    type
      ? setActiveCharacteristics([...activeCharacteristic, id])
      : setActiveCharacteristics(activeCharacteristic.filter((item) => item !== id));

    setChecked(!checked);
  };

  useEffect(() => {
    const arr = JSON.stringify(typeOrderFeedback === 'food' ? characteristicFood : characteristicMerch);
    localCharacteristic.length === 0 && setLocalCharacteristics(JSON.parse(arr));    
  }, [characteristicFood, typeOrderFeedback]);

  return (
    <>
      <div className={cls['feedbackModal']}>
        <h2>{t('info.rateTheOrder')} №{orderFeedbackId}</h2>
        <div className={cls['feedbackModal__rating']}>
          {arrRating.map((item) => (
            <div
              key={item}
              className={rating >= item ? cls['feedbackModal__rating__item--good'] : cls['feedbackModal__rating__item']}
              onClick={() => setRating(item)}>
              <IconFeedback />
            </div>
          ))}
        </div>
        <h3>{t('info.additionally')}</h3>
        <div className={cls['feedbackModal__additionally']}>
          {typeOrderFeedback === 'food' &&
            localCharacteristic.map((item) => (
              <div
                key={item.id}
                className={
                  item.active
                    ? cls['feedbackModal__additionally__item--good']
                    : cls['feedbackModal__additionally__item']
                }
                onClick={() => handlerClick(item.id, !item.active)}>
                {!item.active ? (
                  <img src={item.image} alt={item.characteristic} />
                ) : (
                  <img src={item.active_image} alt={item.characteristic} />
                )}
                <p>{item.characteristic}</p>
              </div>
            ))}

          {typeOrderFeedback === 'merch' &&
            localCharacteristic.map((item) => (
              <div
                key={item.id}
                className={
                  item.active
                    ? cls['feedbackModal__additionally__item--good']
                    : cls['feedbackModal__additionally__item']
                }
                onClick={() => handlerClick(item.id, !item.active)}>
                {!item.active ? (
                  <img src={item.image} alt={item.characteristic} />
                ) : (
                  <img src={item.active_image} alt={item.characteristic} />
                )}
                <p>{item.characteristic}</p>
              </div>
            ))}
        </div>
        <textarea
          placeholder={`${t('feedback.sendFeedbackPlease')}`}
          onChange={(e) => setValue(e.target.value)}
          value={value}></textarea>
        <div className={cls['btn']}>
          <Button
            disabled={rating < 1}
            text={t('send')}
            maxwidth={'100%'}
            fontsize={20}
            fontweight={700}
            border='#33a937'
            handlerClick={() => sendOrderReport()}
          />
        </div>
      </div>
    </>
  );
};

export default ProfileOrderFeedback;
