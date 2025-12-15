import React from 'react';
import cls from './FranchiseFlex.module.scss';
import { flexPoint } from '../FranchiseCards/cards';
import TransparentCard from '../FranchiseCards/TransparentCard';
import Burger from '@/assets/backgrounds/franchise/bg-burger.svg';

interface Props {
  isMobile: boolean;
}

const FranchiseFlex = ({ isMobile }: Props) => {
  return (
    <div className={cls.flex_point}>
      <div className={cls.text_area}>
        <h3 className={cls.title}>МЫ ЛУЧШИЕ</h3>
        <p className={cls.subtitle}>
          Без лишней скромности мы действительно так о себе заявляем, так как обладаем неоспоримыми преимуществами:
        </p>
      </div>
      <div className={cls.wrapper}>
        <div className={cls.cards}>
          {!isMobile ? (
            flexPoint.map((point, index) => (
              <div className={cls[`point_${index + 1}`]} key={index}>
                <TransparentCard line_1={point.line_1} className={point.className} />
              </div>
            ))
          ) : (
            <>
              {flexPoint.slice(0, 2).map((point, index) => (
                <div className={cls[`point_${index + 1}`]} key={`first-${index}`}>
                  <TransparentCard line_1={point.line_1} className={point.className} />
                </div>
              ))}
              <img className={cls.burger_img} src={Burger} alt="" />
              {flexPoint.slice(2, 4).map((point, index) => (
                <div className={cls[`point_${index + 3}`]} key={`second-${index}`}>
                  <TransparentCard line_1={point.line_1} className={point.className} />
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default FranchiseFlex;
