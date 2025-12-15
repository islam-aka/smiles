import cn from 'classnames';
import telIcon from '@/assets/icons/icon-phone.svg';
import ashykIcon from '@/assets/icons/icon-ashyk.svg';
import cls from './InfoCard.module.scss';

type CardProps = {
  className?: string;
  headline: string;
  text: string;
  id: number | string;
  descr?: string;
  info1: {
    title: string;
    subtitle: string;
  };
  info2?: {
    title: string;
    subtitle: string;
  };
  index?: number;
};

export default function InfoCard({ id, className, headline, text, descr, info1, info2, index }: CardProps) {
  return (
    <div className={cn(cls.contact, cls['vacancy-card__custom'], className)} key={id}>
      <div className={cn(index === 1 ? cls['special-headline'] : cls['contact-headline'])} key={`headline-${index}`}>
        <div className={cn(index === 1 ? cls['special-headline-block'] : cls['contact-headline-block'])}>
          <span className={cls['contact-card-headline__title']}>{headline}</span>
        </div>
      </div>
      <h2 className={cls['contact-text']}>{text}</h2>
      {descr && (
        <p className={cn(index === 1 ? cls['special-descr'] : cls['contact-descr'])} key={index}>
          {descr}
        </p>
      )}
      <div className={cls['contact-info']}>
        <div className={cn(cls['contact-info__info'], cls['contact-info__vacancy'])}>
          <img src={telIcon} alt="" />
          <div className={cls['contact-info__info-descr']}>
            <h2 className={cls['contact-info__info-descr__title']}>{info1.title}</h2>
            <h2 className={cls['contact-info__info-descr__subtitle']}>{info1.subtitle}</h2>
          </div>
        </div>
        {info2 && info2.title && info2.subtitle && (
          <div className={cn(cls['contact-info__vacancy'], cls['contact-info__info'])}>
            <img src={ashykIcon} alt="" />
            <div className={cls['contact-info__info-descr']}>
              <h2 className={cls['contact-info__info-descr__title']}>{info2.title}</h2>
              <h2 className={cls['contact-info__info-descr__subtitle']}>{info2.subtitle}</h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
