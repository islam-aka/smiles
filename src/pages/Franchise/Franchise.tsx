import React, { useRef } from 'react';
import cn from 'classnames';
import cls from './Franchise.module.scss';
import LogoBlock from '@/components/Franchise/LogoBlock/LogoBlock';
import FranchiseFormats from '@/components/Franchise/FranchiseFormats/FranchiseFormats';
import FranchiseNumbers from '@/components/Franchise/FranchiseNumbers/FranchiseNumbers';
import FranchiseAbout from '@/components/Franchise/FranchiseAbout/FranchiseAbout';
import FranchiseValues from '@/components/Franchise/FranchiseValues/FranchiseValues';
import Philosophy from '@/components/Franchise/Philosophy/Philosophy';
import FranchiseFlex from '@/components/Franchise/FranchiseFlex/FranchiseFlex';
import SuccessfulWay from '@/components/Franchise/SuccessfulWay/SuccessfulWay';
import ChooseUs from '@/components/Franchise/ChooseUs/ChooseUs';
import Doner from '@/components/Franchise/Doner/Doner';
import ApplicationForm from '@/components/Franchise/ApplicationBlock/ApplicationForm';
import ShawarmaBlock from '@/components/Franchise/ShawarmaBlock/ShawarmaBlock';
import Star from '@/assets/backgrounds/franchise/bg-star_group.svg?react';

const Franchise = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const handleGoToAnchor = () => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  const isMobile = window.innerWidth < 900;
  return (
    <div className={cls.franchise}>
      {/* <div className='container'> */}
      <LogoBlock handleGoToAnchor={handleGoToAnchor} />
      <div className={cls.star_wrapper}>
        <div className={cls.star}>
          <Star />
        </div>
        <FranchiseFormats />
        <FranchiseNumbers handleGoToAnchor={handleGoToAnchor} isMobile={isMobile} />
        <FranchiseAbout />
      </div>
      <FranchiseValues />
      <Philosophy isMobile={isMobile} />
      <FranchiseFlex isMobile={isMobile} />
      <div style={{ overflow: 'hidden' }}>
        <ShawarmaBlock handleGoToAnchor={handleGoToAnchor} />
      </div>
      <SuccessfulWay />
      <ChooseUs isMobile={isMobile} />
      <Doner handleGoToAnchor={handleGoToAnchor} isMobile={isMobile} />
      <ApplicationForm ref={sectionRef} />
      {/* </div> */}
    </div>
  );
};

export default Franchise;
