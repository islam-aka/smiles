import Marquee from 'react-fast-marquee';
import cn from 'classnames';
import cls from './RunningLine.module.scss';
import LogoTranse from '@/assets/icons/franchise/Group (1).png';
import LogoGrey from '@/assets/icons/franchise/Group.png';
import LogoYellowOutline from '@/assets/icons/franchise/logo-yellow-outline.svg';
import LogoYellow from '@/assets/icons/franchise/logo-yellow-full.svg';
// import LogoTranse from '@/assets/icons/logo-transparent.svg?react';
// import LogoGrey from '@/assets/icons/logo-grey.svg?react';

interface props {
  color: string;
  position: number;
}
export default function RunningLine({ color, position }: props) {
  return (
    <div className={cls.running_line} style={{ bottom: position }}>
      <Marquee
        className={cls.part}
        speed={40}
        direction="left"
        gradient={false}
        loop={0}
        autoFill
        style={{ display: 'flex', alignItems: 'center', gap: '70px' }}>
        {color !== 'yellow' ? <img src={LogoTranse} alt="LogoGrey" /> : <img src={LogoYellowOutline} alt="" />}
        <div className={cls.logo}>
          {color !== 'yellow' ? <img src={LogoGrey} alt="LogoGrey" /> : <img src={LogoYellow} alt="" />}
        </div>
      </Marquee>
    </div>
  );
}
