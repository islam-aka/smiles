import cls from './AboutCertificates.module.scss';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { useTranslation } from 'react-i18next';

export default function AboutCertificates() {
  const certificates = useSelector((state: RootState) => state?.about?.aboutUs?.certificates);
  const [t] = useTranslation();

  return (
    <div className={cls['certificates']}>
      <p className={cls['certificates-title']}>{t('certificates')}</p>
      <div className={cls['certificates-portfolio']}>
        {certificates &&
          certificates.map((item, index) => (
            <div key={index || ''} className={cls['certificates-portfolio-wrapper']}>
              <img key={index || ''} src={item.image} alt="" />
            </div>
          ))}
      </div>
    </div>
  );
}
