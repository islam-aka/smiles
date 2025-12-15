import React, { useEffect, useRef } from 'react'
import cls from '../Input.module.scss'

const InputConfirmCode = ({ id, cl, value, setValue, tabIndex, autoFocus } : {id?: string, cl?: string, value: number | string, setValue: React.Dispatch<React.SetStateAction<string>>, tabIndex?: number, autoFocus: boolean}) => {

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleCode = (e: React.FormEvent<HTMLInputElement>) => {
    setValue(e.currentTarget.value);
  };

  return (
    <input
        id={id && id}
        autoFocus={autoFocus}
        ref={inputRef}
        tabIndex={tabIndex}
        className={!cl ? cls["auth__phone-input"] : cl}
        value={value}
        onChange={handleCode}
      />
  )
}
export default InputConfirmCode