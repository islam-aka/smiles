import React from 'react';
import cls from './Philosophy.module.scss';
import cn from 'classnames';
import { philosophy } from '../FranchiseCards/cards';
import TransparentCard from '../FranchiseCards/TransparentCard';

interface Props {
  isMobile: boolean;
}

const Philosophy = ({ isMobile }: Props) => {
  return (
    <div className={cls.philosophy}>
      <div className={cn(cls.wrapper, 'container')}>
        <div className={cls.text_area}>
          <h3>НАША ФИЛОСОФИЯ</h3>
          <p>
            Мы верим, что искренность, дружелюбие и позитивное общение делают мир лучше. Наша миссия – создавать
            атмосферу радости и лёгкости, делая взаимодействие с брендом простым и приятным.
          </p>
        </div>

        {isMobile ? (
          <div className={cls.cards_mobile}>
            <h5>Основы нашей философии:</h5>
            <div className={cls.cards_wrap}>
              {philosophy.map((card, index) => (
                <div className={cls[`card_${index + 1}`]} key={card.className}>
                  <TransparentCard {...card} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={cls.cards_area}>
            <h5>Основы нашей философии:</h5>
            <div className={cls.cards}>
              {philosophy.map((card, index) => (
                <div className={cls[`card_${index + 1}`]} key={card.className}>
                  <TransparentCard {...card} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Philosophy;
