import React from 'react';
import { t } from 'i18next';
import cls from './AuthModal.module.scss';
import { useAppSelector } from '@/hooks/useSelectors';
import Timer from '../Buttons/Timer/Timer';

interface OTPCodeProps {
  confirmCode: string;
  changeClick: (reset: boolean) => void;
  sendPhoneNumber: () => void;
  onClick: () => void;
  checkOTP: () => string;
  errorCode: boolean;
  firstInputVisible: boolean;
  loading: boolean;
  error: string;
  handelChange: (event: string) => void;
  type: 'logIn' | 'change';
}

const OTPCode = ({
  loading,
  confirmCode,
  changeClick,
  checkOTP,
  errorCode,
  error,
  handelChange,
  firstInputVisible,
  sendPhoneNumber,
  onClick,
  type
}: OTPCodeProps) => {
  const { user, isDisabled } = useAppSelector((store) => store.user);

  const changePhone = () => {
    changeClick(false)
    handelChange('')
  }

  return (
    <>
      <div className={cls['auth__descr']}>
        <p>
          {t('auth.codeMessage')} <br />
        </p>
        <span>{user.phone_number}</span>
        <span className={cls['auth__reset']} onClick={() => changePhone()}>
          {t('auth.change')}
        </span>
      </div>
      <label className={cls['auth__phone']}>
        <input
          autoComplete="off"
          id="secondInput"
          className={cls['auth__phone-input']}
          value={confirmCode}
          style={{ display: firstInputVisible ? 'none' : 'block' }}
          onChange={(e) => handelChange(e.currentTarget.value)}
        />
        <div
          style={{
            border: `1px solid ${!errorCode ? '#DDDCDA' : '#E83131'}`
          }}
          className={cls['auth__phone-input-mask']}>
          <span style={{ color: checkOTP() }}>{confirmCode[0]}</span>
        </div>
        <div
          style={{
            border: `1px solid ${!errorCode ? '#DDDCDA' : '#E83131'}`
          }}
          className={cls['auth__phone-input-mask']}>
          <span style={{ color: checkOTP() }}>{confirmCode[1]}</span>
        </div>
        <div
          style={{
            border: `1px solid ${!errorCode ? '#DDDCDA' : '#E83131'}`
          }}
          className={cls['auth__phone-input-mask']}>
          <span style={{ color: checkOTP() }}>{confirmCode[2]}</span>
        </div>
        <div
          style={{
            border: `1px solid ${!errorCode ? '#DDDCDA' : '#E83131'}`
          }}
          className={cls['auth__phone-input-mask']}>
          <span style={{ color: checkOTP() }}>{confirmCode[3]}</span>
        </div>
        <div
          style={{
            border: `1px solid ${!errorCode ? '#DDDCDA' : '#E83131'}`
          }}
          className={cls['auth__phone-input-mask']}>
          <span style={{ color: checkOTP() }}>{confirmCode[4]}</span>
        </div>
        <div
          style={{
            border: `1px solid ${!errorCode ? '#DDDCDA' : '#E83131'}`
          }}
          className={cls['auth__phone-input-mask']}>
          <span style={{ color: checkOTP() }}>{confirmCode[5]}</span>
        </div>
      </label>
      <Timer
        text={t('auth.sendTheCodeAgain')}
        isDisabled={isDisabled}
        loading={loading}
        handleClick={sendPhoneNumber}
        error={error}
      />
      {error !== '' && <p className={cls['auth__code-error']}>{error === 'error code' && 'Неверно введен код'}</p>}
      <p className={cls['auth__bottom-convention']}>
        {t('auth.loggingIn')}
        <span onClick={onClick}>{t('auth.offer')}</span>
      </p>
    </>
  );
};

export default OTPCode;
