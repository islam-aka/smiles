import React from 'react';
import ContentLoader from 'react-content-loader';

const SkeletonBanner = () => (
  <ContentLoader speed={2} width="100%" height="250px" backgroundColor="#f5f5f5" foregroundColor="#dbdbdb">
    <rect x="0" y="0" rx="42" ry="42" width="100%" height="100%" />
  </ContentLoader>
);

export default SkeletonBanner;
