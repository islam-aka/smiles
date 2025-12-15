import React, { useEffect } from 'react';
import cn from 'classnames';
import cls from './OrderInput.module.scss';
import ReactInputMask from 'react-input-mask';
import { TypedDispatch } from '@/redux/store';
import { useDispatch } from 'react-redux';
import { setIsDisabled } from '@/redux/User/UserSlice';

type Input = {
  name: string;
  mask: string;
  placeholder: string;
  authorized?: boolean;
  required?: boolean;
  readonly?: boolean;
  value?: string | null;
  onChange?: (value: string) => void;
  handleClick?: any;
  handleData?: any;
  error?: string;
  title?: string | null;
  classname?: string;
  id?: string;
  type?: string;
};

export default function OrderInputPhone({
  mask,
  value,
  onChange,
  error,
  placeholder,
  handleClick,
  title,
  classname,
  id,
  name,
  type
}: Input) {
  const dispatch = useDispatch<TypedDispatch>();
  const formComplete = (value: string, regex: any) => {
    if (regex.test(value)) {
      dispatch(setIsDisabled(false));
    } else {
      dispatch(setIsDisabled(true));
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.currentTarget.value;
    if (onChange) {
      onChange(newValue);
    }
  };
  const phoneRegexKG = new RegExp(/^(\+996)(\d{9})$/);
  const phoneRegexKZ = new RegExp(/^\+\d{11}$/);

  useEffect(() => {
    if (value) {
      const hasHyphen = value.includes('-');
      if (hasHyphen) {
        const str = value.replace(/[-(){}]/g, '');
        str[2] !== '9' ? formComplete(str, phoneRegexKZ) : formComplete(str, phoneRegexKG);
      } else {
        value[2] !== '9' ? formComplete(value, phoneRegexKZ) : formComplete(value, phoneRegexKG);
      }
    }
  }, [value]);

  return (
    <label
      style={type !== undefined ? { border: '1px solid #dddcda' } : {}}
      className={classname ? classname : cn(cls['label'], error && cls.error)}>
      <p className={cls['label__title']}>{title ? title : 'Телефон'}</p>
      <div className={cls['label__wrap']}>
        <ReactInputMask
          id={id}
          name={name}
          tabIndex={1}
          className={cls['auth__phone-input']}
          mask={mask}
          maskChar="_"
          placeholder={placeholder}
          value={value || ''}
          onChange={handleInputChange}
          onClick={handleClick}
          autoFocus={window.innerWidth > 900}
        />
      </div>
    </label>
  );
}
