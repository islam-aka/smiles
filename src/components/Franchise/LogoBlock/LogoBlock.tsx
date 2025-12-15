import React from 'react';
import cls from './LogoBlock.module.scss';
import Logo from '@/assets/icons/franchise/logo-white.svg?react';
import cn from 'classnames';
import FranchiseBtn from '../FranchiseBtn/FranchiseBtn';
interface props {
  handleGoToAnchor: () => void;
}
const LogoBlock = ({ handleGoToAnchor }: props) => {
  return (
    <div className={cls.logo_block}>
      <div className={cls.wrapper}>
        <div className={cls.content}>
          <h1 className={cls.title}>ФРАНШИЗА</h1>
          <div className={cls.subtitle}>
            <Logo />
            <h2 className={cls.text}>Присоединяйтесь к SMILE'S!</h2>
          </div>
          <FranchiseBtn handleGoToAnchor={handleGoToAnchor} className="anchor_bnt" />
        </div>
      </div>
    </div>
  );
};

export default LogoBlock;
