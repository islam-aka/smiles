import cls from './VacancyBanner.module.scss';

type VacancyCard = {
  title: string;
  description: string;
  city: string;
  index: number | string;
};

export default function VacancyBanner({ title, description, city, index }: VacancyCard) {
  return (
    <>
      <div className={cls['banner']}>
        <div className={index === 1 ? cls['special-city'] : cls['banner-city']}>
          <h1 className={cls['banner-city__title']}>{city}</h1>
        </div>
        <h2 className={cls['banner-title']}>{title}</h2>
        <div className={cls['banner-content']} dangerouslySetInnerHTML={{ __html: description }} />
      </div>
    </>
  );
}
