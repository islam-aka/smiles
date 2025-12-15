import React, { useRef } from 'react';
import cn from 'classnames';
import cls from './OrderInput.module.scss';

interface Input  {
  name: string;
  title: string;
  placeholder: string;
  required?: boolean;
  readOnly?: boolean;
  value?: string | null;
  onChange?: (value: string) => void;
  handleClick?: any;
  handleData?: any;
  error?: string;
  type?: string;
  border?: string;
};

export default function OrderInput({
  name,
  title,
  value,
  placeholder,
  required,
  onChange,
  readOnly,
  handleClick,
  handleData,
  error,
  type,
  border
}: Input) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.currentTarget.value;
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <label style={border ? { border: border } : {}} className={cn(cls['label'], error && cls.error)}>
      <p className={cls['label__title']}>{title}</p>
      <div className={cls['label__wrap']}>
        <input
          ref={inputRef}
          name={name}
          type={type || 'text'}
          placeholder={placeholder}
          className={cls['label__input']}
          required={required}
          value={value || ''}
          readOnly={readOnly}
          onChange={handleInputChange}
          onClick={handleClick}
          onBlur={handleData}
        />
        {/* {authorized && <button className={cls["label__change"]}>Изменить</button>} */}
      </div>
    </label>
  );
}
