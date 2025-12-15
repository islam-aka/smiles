import React from 'react';
import cls from './card.module.scss';
import { ICards } from './cards';

const TransparentCard: React.FC<ICards> = ({ line_1, line_2, unit, line_3, line_4, className }) => {
  const isPoint = className?.startsWith('point');
  return (
    // <div className={cls.transparent}>
    <div className={cls[`${className}`]}>
      {line_1 && !isPoint ? (
        <p className={cls.line_1}>{line_1}</p>
      ) : Array.isArray(line_1) ? (
        <p className={cls.line_1}>
          <img src={line_1[0]} alt={line_1[0]} />
          <img src={line_1[1]} alt={line_1[1]} />
        </p>
      ) : (
        <p className={cls.line_1}>
          <img src={line_1} alt={line_1} />
        </p>
      )}
      {line_2 && (
        <p className={cls.line_2}>
          {line_2}
          <span className={cls.unit}>{unit}</span>
        </p>
      )}
      {line_3 && <p className={cls.line_3}>{line_3}</p>}
      {line_4 && <p className={cls.line_4}>{line_4}</p>}
    </div>
    // </div>
  );
};

export default TransparentCard;
