import React from 'react';
import cls from './ChooseUs.module.scss';
import cn from 'classnames';
import TransparentCard from '../FranchiseCards/TransparentCard';
import { choose_us } from '../FranchiseCards/cards';
import RunningLine from '../RunningLine/RunningLine';
interface props {
  isMobile: boolean;
}
const ChooseUs = ({ isMobile }: props) => {
  const oddItems = choose_us.filter((_, index) => index % 2 !== 0);
  const evenItems = choose_us.filter((_, index) => index % 2 === 0);

  return (
    <div className={cls.choose_us}>
      <div className={cn('container', cls.wrapper)}>
        <div className={cls.text_area}>
          <h4 className={cls.title}>Почему выбор нашей франшизы – лучшее решение:</h4>
        </div>

        {isMobile ? (
          <div className={cls.mobile_wrapper}>
            <div className={cls.left_column}>
              {evenItems.map((point) => (
                <div key={point.className} className={cls.point}>
                  <div className={cls.top_text}>
                    <span>{point.line_1}</span> <p>{point.line_2}</p>
                  </div>
                  {point.line_3 && <TransparentCard line_1={point.line_3} className={point.className} />}
                </div>
              ))}
            </div>
            <div className={cls.right_column}>
              {oddItems.map((point) => (
                <div key={point.className} className={cls.point}>
                  <div className={cls.top_text}>
                    <span>{point.line_1}</span> <p>{point.line_2}</p>
                  </div>
                  {point.line_3 && <TransparentCard line_1={point.line_3} className={point.className} />}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className={cls.cards}>
            {choose_us.map((point, index) => (
              <div key={point.className} className={cls[`point_${index + 1}`]}>
                <div className={cls.top_text}>
                  <span>{point.line_1}</span> <p>{point.line_2}</p>
                </div>
                {point.line_3 && <TransparentCard line_1={point.line_3} className={point.className} />}
              </div>
            ))}
          </div>
        )}
      </div>
      <RunningLine color="yellow" position={20} />
    </div>
  );
};

export default ChooseUs;
