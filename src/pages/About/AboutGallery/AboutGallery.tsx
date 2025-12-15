import { useEffect } from 'react';
import cls from './AboutGallery.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { getAbout } from '@/redux/AboutUs/action';
import { useDispatch } from 'react-redux';
import { TypedDispatch } from '@/redux/store';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';

export default function AboutGallery() {
  const [t] = useTranslation();
  const dispatch = useDispatch<TypedDispatch>();
  const issmile_images = useSelector((state: RootState) => state?.about?.aboutUs?.issmile_images);

  useEffect(() => {
    dispatch(getAbout());
  }, [dispatch]);

  return (
    <div className={cls['issmile-photos']}>
      <div className={cn('container')}>
        <p className={cls['issmile-photos__title']}>{t('gallery')}</p>
        <div className={cls['issmile-photos__restaurant']}>
          {issmile_images && issmile_images.map((item, index) => <img key={index || ''} src={item.image} alt="" />)}
        </div>
      </div>
    </div>
  );
}
