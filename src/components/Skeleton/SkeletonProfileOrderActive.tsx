import ContentLoader from 'react-content-loader';
import cls from './style.module.scss';

const SkeletonProfileOrderActive = () => (
  <div className={cls.orderHistoryActive}>
    <ContentLoader
      speed={2}
      width={395}
      height={750}
      viewBox="0 0 395 750"
      backgroundColor="#d7d7d7d0"
      foregroundColor="#c9c9c9">
      <rect x="18" y="18" rx="18" ry="18" width="94" height="43" />
      <rect x="120" y="18" rx="18" ry="18" width="70" height="43" />
      <rect x="276" y="18" rx="18" ry="18" width="104" height="43" />
      <rect x="18" y="92" rx="18" ry="18" width="359" height="90" />
      <rect x="18" y="220" rx="18" ry="18" width="359" height="65" />
      <rect x="18" y="308" rx="18" ry="18" width="359" height="62" />
      <rect x="18" y="375" rx="18" ry="18" width="359" height="62" />
      <rect x="18" y="442" rx="18" ry="18" width="359" height="62" />
      <rect x="18" y="518" rx="8" ry="8" width="359" height="24" />
      <rect x="18" y="564" rx="8" ry="8" width="359" height="24" />
      <rect x="18" y="600" rx="8" ry="8" width="359" height="61" />
      <rect x="18" y="677" rx="24" ry="24" width="359" height="57" />
    </ContentLoader>
  </div>
);

export default SkeletonProfileOrderActive;
