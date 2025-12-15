import ContentLoader from 'react-content-loader';

const SkeletonCategory = () => (
  <ContentLoader
    speed={2}
    width={414}
    height={600}
    viewBox="0 0 414 600"
    backgroundColor="#f5f5f5"
    foregroundColor="#dbdbdb">
    <rect x="50" y="144" rx="80" ry="80" width="310" height="300" />
    <rect x="19" y="550" rx="14" ry="14" width="370" height="43" />
  </ContentLoader>
);

export default SkeletonCategory;
