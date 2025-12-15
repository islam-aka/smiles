import React from 'react';
import cls from './FormatCard.module.scss';
import { IFranchiseCard } from '../../FranchiseCards/cards';
import cn from 'classnames';
interface Cards {
  card: IFranchiseCard;
  className?: string;
}
const FormatCard = ({ card, className }: Cards) => {
  return (
    <div className={cn(cls.card, className && cls[`${className}`])}>
      <div className={cls.image_wrapper}>
        <img src={card.img} alt={card.type} className={cls.photo} />
      </div>
      <div className={cls.text_area}>
        <p className={cls.type}>{card.type}</p>
        <h4 className={cls.smiles}>«Smile's Food»</h4>
        <p className={cls.area}>
          <span className={cls.static}>Площадь</span>
          <span className={cls.unit}>
            от {card.area} м<sup>2</sup>
          </span>
        </p>
      </div>
      <p className={cls.description}>{card.description}</p>
    </div>
  );
};

export default FormatCard;
