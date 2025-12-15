import React from 'react';
import cls from './FranchiseValues.module.scss';
import cn from 'classnames';
import { values } from '../FranchiseCards/cards';
import TransparentCard from '../FranchiseCards/TransparentCard';

const FranchiseValues = () => {
  return (
    <div className={cls.values}>
      <div className={cn(cls.wrapper, 'container')}>
        <div className={cls.text_area}>
          <h2 className={cls.title}>МЫ ЦЕНИМ:</h2>
          <p className={cls.subtitle}>
            Каждое наше заведение – это место, где гости могут почувствовать себя комфортно, наслаждаясь вкусом блюд и
            атмосферой уюта.
          </p>
        </div>
        <div className={cls.cards}>
          {values.map((value) => (
            <TransparentCard
              line_1={value.line_1}
              line_2={value.line_2}
              className={value.className}
              key={value.className}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FranchiseValues;
