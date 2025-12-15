import React from 'react';
import cls from './Accordion.module.scss';
import cn from 'classnames';
import { IPoliceType } from '../../pages/PrivacyPolice/PrivacyPolice';

interface AccordionProps {
  item: IPoliceType;
  id: number;
  isActive: null | number;
  setIsActive: (active: number | null) => void;
}

const Accordion: React.FC<AccordionProps> = ({ item, id, isActive, setIsActive }) => {
  const handleClick = () => {
    if (isActive !== id) {
      setIsActive(id);
    } else {
      setIsActive(null);
    }
  };

  return (
    <div className={id !== isActive ? cls.close : cls.open} onClick={handleClick}>
      <div className={cls.title}>
        <h3>{item.title}</h3>
        <div className={cn({ [cls['arrowTop']]: id === isActive, [cls['arrowBottom']]: id !== isActive })}></div>
      </div>
      <div className={id === isActive ? cls.accordion : cls.accordion__none}>
        {item.text.map((text, idx) => (
          <div key={idx} className={cls.text} dangerouslySetInnerHTML={{ __html: text.replace(/\/n/g, "<br>") }}></div>
        ))}
      </div>
    </div> 
  );
};

export default Accordion;
