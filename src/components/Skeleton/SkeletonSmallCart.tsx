import React from 'react';
import ContentLoader from 'react-content-loader';
import cls from './style.module.scss';

const SkeletonSmallCart = () => (
  <div className={cls.productItem}>
    <ContentLoader
      speed={2}
      width={280}
      height={480}
      viewBox="0 0 280 460"
      backgroundColor="#d7d7d7d0"
      foregroundColor="#c9c9c9">
      <rect x="50" y="50" rx="16" ry="16" width="180" height="190" />
      <rect x="45" y="270" rx="16" ry="16" width="190" height="35" />
      <rect x="30" y="315" rx="16" ry="16" width="220" height="30" />
      <rect x="116" y="352" rx="4" ry="4" width="49" height="25" />
      <rect x="65" y="390" rx="24" ry="24" width="150" height="50" />
    </ContentLoader>
  </div>
);

export default SkeletonSmallCart;
