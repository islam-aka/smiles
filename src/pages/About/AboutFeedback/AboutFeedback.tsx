import React, { useEffect, useState } from 'react';
import ReactInputMask from 'react-input-mask';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { postReport } from '@/redux/AboutUs/action';
import { TypedDispatch } from '@/redux/store';
import BG from '@/assets/icons/ico-about-star.svg?react';
import { phoneRegexKG, phoneRegexKZ } from '@/utils/constants';
import { setLoading } from '@/redux/Profile/ProfileUpdateSlice';
import cls from './AboutFeedback.module.scss';
import { setTypeModal } from '@/redux/Modals/Modals';

export default function AboutFeedback({ bg, subtitleFS, fun }: { bg: boolean; subtitleFS: number; fun?: () => void }) {
  const [t] = useTranslation();
  const [phoneValue, setPhoneValue] = useState('+(7)___-___-____');
  const [userNameValue, setUserNameValue] = useState('');
  const [feedbackValue, setFeedbackValue] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);
  const [checked, setChecked] = useState(true);
  const dispatch = useDispatch<TypedDispatch>();
  const handleChange = (e: React.FormEvent<HTMLInputElement> | React.FormEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.currentTarget;
    if (name === 'userName') {
      setUserNameValue(value);
    } else if (name === 'feedback') {
      setFeedbackValue(value);
    }
  };

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const reportData = {
      phone_number: phoneValue,
      name: userNameValue,
      comment: feedbackValue
    };
    dispatch(postReport(reportData))
      .unwrap()
      .catch((err) => {
        console.log('AboutFeedback', err);
        dispatch(setLoading(false));
        dispatch(setTypeModal({ isOpen: true, parameter: 'globalError', clickBackdrop: false }));
      });
    setPhoneValue('');
    setUserNameValue('');
    setFeedbackValue('');
    fun && !bg && fun();
  };

  const formComplete = (value: string, regex: any) => {
    if (regex.test(value)) {
      setIsDisabled(false);
      return true;
    } else {
      setIsDisabled(true);
      return false;
    }
  };

  const handleValue = (e: React.FormEvent<HTMLInputElement>) => {
    setPhoneValue(e.currentTarget.value);
  };

  useEffect(() => {
    phoneValue && userNameValue && feedbackValue ? setChecked(false) : setChecked(true);

    phoneValue[2] !== '9' ? formComplete(phoneValue, phoneRegexKZ) : formComplete(phoneValue, phoneRegexKG);
  }, [phoneValue, userNameValue, feedbackValue]);

  return (
    <>
      <div className={cls['feedback']} style={{ borderRadius: bg ? (window.innerWidth > 767 ? 60 : 30) : 30 }}>
        {bg && <BG className={cls.feedback__bg} />}
        <h6 className={cls['feedback__title']}>{t('feedback.title')}</h6>
        <h6 style={{ fontSize: subtitleFS }} className={cls['feedback__subtitle']}>
          {t('footer.leaveAReview')}
        </h6>
        <p
          className={cls['feedback__text']}
          style={{
            width: bg ? (window.innerWidth > 768 ? '55%' : '100%') : '100%'
          }}>
          {t('feedback.smilesTeam')}
        </p>
        <form onSubmit={handleSubmit} className={cls['feedback__form']}>
          <label className={cls['feedback__phone']}>
            <div className={cls['feedback-phone-container']}>
              <p className={cls['feedback__phone-title']}>{t('order.yourNumber')}</p>
              <ReactInputMask
                tabIndex={1}
                className={cls['feedback__phone-input']}
                mask={phoneValue[2] !== '9' ? '+(9)999-999-9999' : '+(999)999-99-99-99'}
                maskChar="_"
                placeholder={phoneValue[2] !== '9' ? '+(_)___-___-____' : '+(___)___-__-__-__'}
                value={phoneValue}
                onChange={handleValue}
                autoFocus={window.innerWidth > 768 ? true : false}
                name="phone"
              />
            </div>
          </label>
          <label className={cls['feedback__username']}>
            <div className={cls['feedback__username-container']}>
              <p className={cls['feedback__username-title']}>{t('profile.howToContactYou')}</p>
              <input
                type="text"
                className={cls['auth__phone-input']}
                placeholder={`${t('partners.writeYourName')}`}
                value={userNameValue}
                onChange={handleChange}
                name="userName"
              />
            </div>
          </label>

          <label className={cls['feedback__comment']}>
            <div className={cls['feedback__comment-container']}>
              <p className={cls['feedback__comment-title']}>{t('order.comment')}</p>
              <textarea
                style={{ height: bg ? '25vh' : 100 }}
                className={cls['auth__phone-input']}
                placeholder={`${t('partners.yourOpinion')}`}
                value={feedbackValue}
                onChange={handleChange}
                name="feedback">
                {' '}
              </textarea>
            </div>
          </label>
          <button disabled={checked || isDisabled} type="submit" className={cls['feedback__btn']}>
            {t('send')}
          </button>
        </form>
      </div>
    </>
  );
}
