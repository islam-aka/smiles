import React from 'react'
import cls from './OrderCost.module.scss'
import Button from '@/components/Buttons/Button/Button'
import ErrorImage from '@/assets/icons/errorBank.svg'

const ErrorBank = () => {
	
	const onRrload = () => {
    window.location.reload();
  };

	return (
		<div className={cls.error}>
			<img src={ErrorImage} alt="error" />
			<h2>Техническая ошибка</h2>
			<p>На стороне банка временные неполадки, <br /> пожалуйста попробуйте позже</p>
			<Button text={'Попробовать ещё раз'} maxwidth={'100%'} disabled={false} handlerClick={onRrload} />
		</div>
	)
}

export default ErrorBank