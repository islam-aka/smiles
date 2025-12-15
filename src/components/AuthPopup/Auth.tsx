import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  setUserState,
  setUserAuth,
  setIsDisabled,
  setMenuOpen
} from '@/redux/User/UserSlice';
import Button from '@/components/Buttons/Button/Button';
import { checkUserPhone, SignInUser, SignUpUser, sendCode, patchUserPhone } from '@/redux/User/action';
import { checkProfile, setUserProfile } from '@/redux/Profile/ProfileUpdateSlice';
import { getProfile } from '@/redux/Profile/action';
import { getAddress } from '@/redux/СontactsCard/action';
import OrderInputPhone from '@/components/Order/OrderInput/OrderInputPhone';
import cls from './AuthModal.module.scss';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import OTPCode from './OTPCode';
import { setTypeModal } from '@/redux/Modals/Modals';

interface IAuth {
  type: 'logIn' | 'change';
}

function Auth({ type }: IAuth) {
  const [t] = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isDisabled } = useAppSelector((store) => store.user);
  const { link } = useAppSelector((store) => store.modals.data);

  const [phoneValue, setPhoneValue] = useState('+(7)___-___-____');
  const [sendValuePhone, setSendValuePhone] = useState(false);
  const [dataResponse, setDataResponse] = useState(false);
  const [checkUserRegis, setCheckUserRegis] = useState(false);
  const [confirmCode, setConfirmCode] = useState('');
  const [empty, setEmpty] = useState<boolean | null>(null);
  const [errorCode, setErrorCode] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [firstInputVisible, setFirstInputVisible] = useState(true);
  const errorText = 'Номер не соответствует международному формату телефонных номеров';

  const signIn = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  useEffect(() => {
    error && setError('');
  }, [phoneValue]);

  useEffect(() => {
    if (confirmCode.length === 6) {
      let cleanedNumber = phoneValue.replace(/[()-]/g, '');
      type === 'logIn' && signUserOTP(cleanedNumber);
      type === 'change' && changeUserPhoneNumber(cleanedNumber);
    }
    error && setError('');
  }, [confirmCode]);

  const changeUserPhoneNumber = (phone: string) => {
    dispatch(patchUserPhone({ phone_number: phone, code: confirmCode }))
      .unwrap()
      .then((res) => {
        if (res.data.user_id !== null) {
          godSendOTPCode();
          navigate('/');
          window.location.reload();
          localStorage.clear();
        }
      })
      .catch((err) => {
        if (err.response.data.detail === 'Неверный смс код!') {
          errorSendOTPCode();
        }
      });
  };

  const errorSendOTPCode = () => {
    setError('error code');
    setErrorCode(true);
    setEmpty(false);
    setTimeout(() => {
      setError('');
      setConfirmCode('');
      setErrorCode(false);
    }, 2000);
    setLoading(false);
    setIsDisabled(true);
  };

  const godSendOTPCode = () => {
    setError('');
    setLoading(false);
    setEmpty(true);
    setTimeout(() => {
      setDataResponse(true);
    }, 1000);
    setIsDisabled(true);
    dispatch(setUserAuth(true));
  };

  const signUserOTP = (phone: string) => {
    checkUserRegis
      ? dispatch(SignInUser({ phone_number: phone, code: confirmCode }))
          .unwrap()
          .then((res) => {
            if (res.data.user_id !== null) {
              godSendOTPCode();
              handleSetUser(res.data);
              closeModal()
            }
          })
          .catch((err) => {
            if (err.response.data.detail === 'Неверный смс код!') {
              errorSendOTPCode();
            }
          })
      : dispatch(SignUpUser({ phone_number: phone, code: confirmCode }))
          .unwrap()
          .then((res) => {
            if (res.data.user_id !== null) {
              godSendOTPCode();
              handleSetUser(res.data);
              closeModal()
            }
          })
          .catch((err) => {
            if (err.response.data.detail === 'Неверный смс код!') {
              errorSendOTPCode();
            }
          });
  };

  const closeModal = () => {
    setTimeout(() => {
      dispatch(setTypeModal({isOpen: false, parameter: '', linkNavigate: ''}));
      navigate(link || '')
    }, 1000);
  }

  const handleSetUser = (response: any) => {
    const userObj = {
      phone_number: response.user_phone_number,
      token: response.access_token,
      rToken: response.refresh_token,
      id: response.user_id
    };
    localStorage.setItem('user', JSON.stringify(userObj));
    dispatch(getAddress(response.access_token));

    dispatch(getProfile(response.user_id))
      .unwrap()
      .then((result: any) => {
        dispatch(setUserProfile(result.data));
      });
    dispatch(checkProfile());
    dispatch(setUserState(userObj));
  };

  const sendPhoneNumber = () => {
    if (window.recaptchaVerifier) {
      setError('');
      setEmpty(null);
      window.recaptchaVerifier.render().then(function (widgetId: any) {
        //@ts-ignore
        grecaptcha.reset(widgetId);
      });
    }
    let cleanedNumber = phoneValue.replace(/[()-]/g, '');
    dispatch(
      setUserState({
        token: '',
        phone_number: phoneValue,
        id: null
      })
    );
    dispatch(sendCode({ phone_number: cleanedNumber }))
      .unwrap()
      .then((res) => (res.status >= 200 || res.status < 300) && setSendValuePhone(true))
      .catch((error) => {
        setError(errorText);
      });
    dispatch(checkUserPhone({ phone_number: cleanedNumber }))
      .unwrap()
      .then((res) => {
        if (res.status >= 200 || res.status <= 300) {
          setCheckUserRegis(true);
        } else {
          setCheckUserRegis(false);
        }
      });
    setFirstInputVisible(false);
  };

  useEffect(() => {
    if (window.innerWidth > 900) {
      if (isDisabled) {
        const firstInput = document.getElementById('firstInput');
        if (firstInput) {
          firstInput.focus();
        }
      }
    }
  }, []);

  useEffect(() => {
    let location = window.location.pathname.replaceAll('/', '');
    if (window.innerWidth > 900) {
      if (sendValuePhone && location === '') {
        setTimeout(() => {
          const secondInput = document.getElementById('secondInput');
          if (secondInput) {
            secondInput.focus();
          }
        }, 100);
      }
    }
  }, [sendValuePhone]);

  useEffect(() => {
    //@ts-ignore
    let location = window.location.pathname.replaceAll('/', '');
    if (window.innerWidth > 900) {
      if (sendValuePhone && location === '') {
        setTimeout(() => {
          const secondInput = document.getElementById('secondInput');
          if (secondInput) {
            secondInput.focus();
          }
        }, 100);
      }
    }
  }, [sendValuePhone]);

  useEffect(() => {
    let location = window.location.pathname.replaceAll('/', '');
    if (window.innerWidth > 900) {
      if (dataResponse && location === '') {
        setTimeout(() => {
          const secondInput = document.getElementById('secondInput');
          if (secondInput) {
            secondInput.focus();
          }
        }, 100);
      }
    }
  }, [dataResponse]);

  const handelChange = (event: string) => {
    const regex = /^\d*$/;

    if (event.length <= 6 && regex.test(event)) {
      setConfirmCode(event);
    }
  };

  const checkOTP = () => {
    return confirmCode.length < 6 ? '#DDDCDA' : empty === null ? '#DDDCDA' : empty ? '#33A937' : '#E83131';
  };

  const onClick = () => {
    dispatch(setMenuOpen(false));
    navigate('/privacy');
  };

  const setChangeValuePhone = (reset: boolean) => {
    setSendValuePhone(reset);
  };

  return (
    <form className={cls.auth} onSubmit={signIn}>
      <div id="recaptcha-container"></div>
      <h4 className={cls['auth__title']}>{type === 'logIn' ? t('navBar.enter') : 'Смена телефона'}</h4>
      {!sendValuePhone ? (
        <>
          <p className={cls['auth__descr']}>
            {type === 'logIn' ? t('auth.saveAddress') : 'Вам будет отправлен СМС код на введеный номер телефона'}
          </p>
          <OrderInputPhone
            id={'firstInput'}
            classname={cls.label}
            name="phone"
            mask={phoneValue[2] !== '9' ? '+(9)999-999-9999' : '+(999)999-99-99-99'}
            placeholder={phoneValue[2] !== '9' ? '+(_)___-___-____' : '+(___)___-__-__-__'}
            value={phoneValue}
            onChange={setPhoneValue}
            type="number"
          />
          {error && <p className={cls['auth__phone-error']}>{error}</p>}
          <Button
            text={t('auth.code')}
            disabled={isDisabled}
            id="sign-in-button"
            handlerClick={sendPhoneNumber}
            loading={loading}
          />
          {type === 'logIn' && (
            <p className={cls['auth__bottom-convention']}>
              Входя в систему, вы соглашаетесь <span onClick={onClick}>с офертой и политикой конфиденциальности</span>
            </p>
          )}
        </>
      ) : (
        <>
          <OTPCode
            changeClick={setChangeValuePhone}
            confirmCode={confirmCode}
            errorCode={errorCode}
            handelChange={handelChange}
            checkOTP={checkOTP}
            firstInputVisible={firstInputVisible}
            error={error}
            loading={loading}
            sendPhoneNumber={sendPhoneNumber}
            onClick={onClick}
            type={type}
          />
        </>
      )}
    </form>
  );
}
export default Auth;
