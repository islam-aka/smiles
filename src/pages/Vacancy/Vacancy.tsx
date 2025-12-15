import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {} from 'react-redux';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import { RootState } from '../../redux/store';
import { getVacancies } from '../../redux/Vacancy/action';
import { TypedDispatch } from '../../redux/store';
import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import MainTitle from '../../components/MainTitle/MainTitle';
import FooterBanner from '../../components/FooterBanner/FooterBanner';
import VacancyBanner from '../../components/VacancyBanner/VacancyBanner';
import { VacancyType } from '../../redux/Vacancy/types';
import InfoCard from '../../components/InfoCard/InfoCard';
import cls from './Vacancy.module.scss';

export default function Vacancy() {
  const dispatch = useDispatch<TypedDispatch>();
  const [t, i18n] = useTranslation();

  const vacancyBanners = useSelector((state: RootState) => state.vacancies.vacancies);
  const vacancyEmails = vacancyBanners.map((vacancy: VacancyType) => vacancy.vacancy_email);
  const partnerEmail = vacancyBanners.map((vacancy: VacancyType) => vacancy.partner_email);
  const partnerNumber = vacancyBanners.map((vacancy: VacancyType) => vacancy.partner_number);

  useEffect(() => {
    dispatch(getVacancies());
  }, [dispatch, i18n.language]);

  const contactCard = [
    {
      id: 1,
      headline: t('navBar.contacts'),
      text: t('partners.forPartners'),
      descr: t('partners.doYouWantToCooperate'),
      info1: {
        title: t('partners.phone'),
        subtitle: `${partnerNumber[0]}`
      },
      info2: {
        title: t('partners.email'),
        subtitle: `${partnerEmail}`
      }
    },
    {
      id: 2,
      headline: t('partners.writeToUs'),
      text: t('partners.lookingForAJob'),
      info1: {
        title: `${t('navBar.contacts')} HR:`,
        subtitle: `${vacancyEmails[0]}`
      }
    }
  ];

  return (
    <>
      <div className={cn('container', cls.mainContainer)}>
        <div className={cls.vacancy_nav}>
          <BreadCrumbs text={t('navBar.vacancy')} to="/vacancy" />
          <MainTitle title={t('partners.weNeed')} />
        </div>
        <div className={cls['banners-container']}>
          {vacancyBanners.map((vacancy: VacancyType, index: number) => (
            <VacancyBanner
              key={index}
              title={vacancy.title}
              description={vacancy.description}
              city={vacancy.city}
              index={index}
            />
          ))}
        </div>
        <div className={cls['vacancy-card']}>
          {contactCard.map((contacts, index) => (
            <InfoCard
              id={contacts.id}
              index={index}
              key={contacts.id}
              headline={contacts.headline}
              text={contacts.text}
              descr={contacts.descr ? contacts.descr : ''}
              info1={contacts.info1}
              info2={contacts.info2}
            />
          ))}
        </div>

        <FooterBanner />
      </div>
    </>
  );
}
