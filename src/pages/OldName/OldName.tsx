import React from 'react'
import cls from './OldName.module.scss'
import Logo from '../../assets/icons/oldNameLogo.svg?react'
import { VITE_BASE_URL_IMAGE } from '@/utils/constants'

const OldName = () => {
	return (
		<div className={cls.container}>
			<div className={cls.oldName}>
				<div className={cls.oldName__logo}>
					<Logo />
				</div>
				<h2 className={cls.oldName__title}>
					Мы переехали на новый адрес!
				</h2>
				<p className={cls.oldName__description}>Извините за неудобства, но наш сайт теперь доступен по новому адресу. Нажмите на кнопку ниже, чтобы перейти.</p>
				<p className={cls.oldName__domen}>https://smiles.food/</p>
				<a href={VITE_BASE_URL_IMAGE}className={cls.oldName__link}><button className={cls.oldName__btn}>Перейти на новый сайт</button></a>
			</div>
		</div>
	)
}

export default OldName