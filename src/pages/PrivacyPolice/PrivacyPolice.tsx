import React, { useState } from 'react'
import cls from './PrivacyPolice.module.scss'
import MainTitle from '../../components/MainTitle/MainTitle'
import Accordion from '../../components/Accordion/Accordion'
import FooterBanner from '../../components/FooterBanner/FooterBanner'
import { PoliceRU, OfertaRU, PaymentsRU} from './Police'

export interface IPoliceType {
  title: string
  text: string[]
  id: number
}


const PrivacyPolice = () => {
  const [isActive, setSsActive] = useState<null | number>(null)
  
  return (
    <div className={cls.wrapper}>
      <div className={cls.container}>
        <MainTitle title='ЗАЩИТА ПЕРСОНАЛЬНЫХ ДАННЫХ' />
        <h2>ПОЛИТИКА ОБРАБОТКИ ПЕРСОНАЛЬНЫХ ДАННЫХ ТРЕТЬИХ ЛИЦ</h2>
        <div className={cls.info}>
          {PoliceRU.map((item, index) => (
            <Accordion key={index} item={item} id={item.id} isActive={isActive} setIsActive={setSsActive} />
          ))}
        </div>
      </div>
      
      <div className={cls.container}>
        <h2>Публичная оферта о продаже товаров дистанционным способом (действует с 30.05.2023 г.)</h2>
        <div className={cls.info}>
          {OfertaRU.map((item, index) => (
            <Accordion key={index} item={item} id={item.id} isActive={isActive} setIsActive={setSsActive} />
          ))}
        </div>
      </div>

      <div className={cls.container}>
        <h2>ГАРАНТИЯ БЕЗОПАСНОСТИ ПЛАТЕЖЕЙ</h2>
        <div className={cls.info}>
          {PaymentsRU.map((item, index) => (
            <Accordion key={index} item={item} id={item.id} isActive={isActive} setIsActive={setSsActive} />
          ))}
        </div>
      </div>

      <FooterBanner />
    </div>
  )
}

export default PrivacyPolice