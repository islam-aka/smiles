import React, { useState } from 'react';
import cls from './FranchiseFormats.module.scss';
import FranchiseSlider from './FranchiseSlider/FranchiseSlider';
import cn from 'classnames';
import { cardsArrayBig, cardsArraySmall } from '../FranchiseCards/cards';
import FranchiseCard from './FormatCard/FormatCard';

const FranchiseFormats = () => {
  const [toggled, setToggled] = useState(false);

  const handleChangetoggle = () => {
    setToggled(!toggled);
  };

  return (
    <div className={cls.formats}>
      <div className={cn('container', cls.wrapper)}>
        <h2 className={cls.title}>Форматы заведений</h2>
        <div className={cls.slider}>
          <p className={cn(cls.type, { [cls.active]: !toggled })}>BIG</p>
          <FranchiseSlider toggled={toggled} handleChangetoggle={handleChangetoggle} />
          <p className={cn(cls.type, { [cls.active]: toggled })}>SMALL</p>
        </div>
        <div className={cls.cards}>
          {!toggled
            ? cardsArrayBig.map((card) => <FranchiseCard key={card.id} card={card} />)
            : cardsArraySmall.map((card) => <FranchiseCard key={card.id} card={card} className={'small'} />)}
        </div>
      </div>
    </div>
  );
};

export default FranchiseFormats;
