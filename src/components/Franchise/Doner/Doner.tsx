import React from 'react';
import Logo1 from '@/assets/icons/franchise/ico-logo-like.svg?react';
import Logo2 from '@/assets/icons/franchise/ico-logo-cap.svg?react';
import Logo3 from '@/assets/icons/franchise/logo-heart.svg?react';
import Umbrella from '@/assets/icons/franchise/bg-umbrella.svg?react';

import cls from './Doner.module.scss';
import cn from 'classnames';
import FranchiseBtn from '../FranchiseBtn/FranchiseBtn';
interface props {
  handleGoToAnchor: () => void;
  isMobile: boolean;
}
const Doner = ({ handleGoToAnchor, isMobile }: props) => {
  const poinArr = [
    {
      icon: Logo1,
      text: 'ЧЕСТНОСТЬ',
      id: 1
    },
    {
      icon: Logo2,
      text: 'УПОРНЫЙ ТРУД',
      id: 2
    },
    {
      icon: Logo3,
      text: 'ОРИЕНТАЦИЯ НА КЛИЕНТА',
      id: 3
    }
  ];
  return (
    <>
      <div className={cls.doner} />
      <div className={cls.quality}>
        <div className={cn(cls.wrapper, 'container')}>
          <h4 className={cls.title}>Мы ищем единомышленников, для которых очень важны:</h4>
          <div className={cls.points}>
            {poinArr.map((point) => (
              <div key={point.id} className={cn(cls.point, cls[`point_${point.id}`])}>
                <point.icon />
                <p className={cls.text}>{point.text}</p>
                <point.icon />
              </div>
            ))}
          </div>
          {!isMobile && <FranchiseBtn handleGoToAnchor={handleGoToAnchor} className="beeline" />}
        </div>
      </div>
      <div className={cls.join}>
        <div className={cls.upper_block}>
          <Umbrella />
          <p className={cls.subtitle}>
            Smile’s — это франшиза, которая помогает расти вам и вашему бизнесу, поддерживая качество, эффективность и
            прибыльность.
          </p>
        </div>
        <h5 className={cls.slogan}>ПРИСОЕДИНЯЙТЕСЬ К SMILE’S</h5>
      </div>
    </>
  );
};

export default Doner;
