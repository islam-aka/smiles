import React from 'react';
import ContentLoader from 'react-content-loader';
import cls from './style.module.scss';

const SkeletonMerch = () => (
  <div className={cls.productItemMerch}>
    <ContentLoader
      speed={2}
      width="100%"
      height="100%"
      viewBox="0 0 100% 100%"
      backgroundColor="#d7d7d7d0"
      foregroundColor="#c9c9c9">
      <rect x="40" y="30" rx="16" ry="16" width="200" height="205" />
      <rect x="45" y="270" rx="16" ry="16" width="190" height="35" />
      <rect x="30" y="315" rx="16" ry="16" width="220" height="30" />
      <rect x="65" y="370" rx="24" ry="24" width="150" height="50" />
    </ContentLoader>
  </div>
);

export default SkeletonMerch;
