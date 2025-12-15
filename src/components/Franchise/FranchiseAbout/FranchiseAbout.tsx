import React from 'react';
import Smiles from '@/assets/icons/franchise/logo-yellow-small.svg?react';
import foodcourt from '@/assets/images/franchiseCards/about.jpg';
import cls from './FranchiseAbout.module.scss';
import cn from 'classnames';

const FranchiseAbout = () => {
  return (
    <div className={cls.about}>
      <div className={cn(cls.wrapper, 'container')}>
        <div className={cls.left}>
          <Smiles />
          <div className={cls.text}>
            <p>
              Это динамично развивающаяся сеть, которая уже завоевала доверие клиентов, цель которой – создание для
              каждого гостя особенного и запоминающегося впечатления.
            </p>
            <p>
              Наша миссия заключается в предоставлении высококачественных блюд в уютной и чистой атмосфере, строго
              следуя культурным нормам
            </p>
          </div>
        </div>
        <div className={cls.right}>
          <div className={cls.image_wrapper}>
            <img src={foodcourt} alt="foodcourt" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FranchiseAbout;
