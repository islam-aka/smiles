import cls from './PageNotFound.module.scss';
import ImageNoPage from '../../assets/images/no-page.jpg'

const PageNotFound = () => {
  return <div className={cls.container}>
    <img src={ImageNoPage} alt="no page" />
  </div>;
};

export default PageNotFound;
