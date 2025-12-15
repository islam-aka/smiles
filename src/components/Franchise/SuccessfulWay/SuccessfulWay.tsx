import React from 'react';
import cls from './SuccessfulWay.module.scss';
import cn from 'classnames';
import { way } from '../FranchiseCards/cards';
import TransparentCard from '../FranchiseCards/TransparentCard';

const SuccessfulWay = () => {
  return (
    <div className={cls.way}>
      <div className={cn('container', cls.wrapper)}>
        <h4 className={cls.title}>Франшиза SMILE’S Ваш путь к успешному бизнесу</h4>
        <div className={cls.cards}>
          {way.map((card, index) => (
            <div key={index} className={cls[`way_card_${index + 1}`]}>
              <TransparentCard key={card.className} line_1={card.line_1} className={card.className} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SuccessfulWay;
