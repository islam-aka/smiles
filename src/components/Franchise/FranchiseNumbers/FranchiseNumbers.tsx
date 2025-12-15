import FranchiseBtn from '../FranchiseBtn/FranchiseBtn';
import cls from './FranchiseNumbers.module.scss';
import TransparentCard from '../FranchiseCards/TransparentCard';
import { numberCards } from '../FranchiseCards/cards';
import Logo from '@/assets/icons/franchise/logo-yellow.svg?react';
import cn from 'classnames';
import RunningLine from '../RunningLine/RunningLine';

interface props {
  handleGoToAnchor: () => void;
  isMobile: boolean;
}
const FranchiseNumbers = ({ handleGoToAnchor, isMobile }: props) => {
  return (
    <div className={cls.numbers}>
      <div className={cn('container', cls.wrapper)}>
        <div className={cls.left}>
          <div className={cls.slogan}>
            <Logo />
            <p className={cls.sub_slogan}>в цифрах</p>
          </div>
          <p className={cls.text}>
            Каждое наше заведение – это место, где гости могут почувствовать себя комфортно, наслаждаясь вкусом блюд и
            атмосферой уюта.
          </p>
          {!isMobile && <FranchiseBtn handleGoToAnchor={handleGoToAnchor} className="anchor_bnt" />}
        </div>
        <div className={cls.right}>
          {numberCards.map((card, index) => (
            <div className={cls[`card_${index + 1}`]} key={index}>
              <TransparentCard
                key={card.className}
                line_1={card.line_1}
                line_2={card.line_2}
                unit={card.unit}
                line_3={card.line_3}
                className={card.className}
              />
            </div>
          ))}
        </div>
        {isMobile && <FranchiseBtn handleGoToAnchor={handleGoToAnchor} className="anchor_bnt" />}
      </div>
      <RunningLine color="" position={5} />
    </div>
  );
};

export default FranchiseNumbers;
