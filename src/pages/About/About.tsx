import { useEffect } from 'react';
import cn from 'classnames';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import BreadCrumbs from '@/components/BreadCrumbs/BreadCrumbs';
import banner from '@/assets/images/about_us/img-banner-aboutUs.png';
import our_mission from '@/assets/images/about_us/img-mission.png';
import InfoCard from '@/components/InfoCard/InfoCard';
import AboutCertificates from './AboutCertificates/AboutCertificates';
import AboutFeedback from './AboutFeedback/AboutFeedback';
import AboutGallery from './AboutGallery/AboutGallery';
import { RootState } from '@/redux/store';
import { VacancyType } from '@/redux/Vacancy/types';
import { getVacancies } from '@/redux/Vacancy/action';
import { TypedDispatch } from '@/redux/store';
import FooterBanner from '@/components/FooterBanner/FooterBanner';
import { getAbout, getProcesses } from '@/redux/AboutUs/action';
import cls from './About.module.scss';

export default function About() {
  const [t, i18n] = useTranslation();
  const dispatch = useDispatch<TypedDispatch>();
  useEffect(() => {
    dispatch(getAbout());
    dispatch(getProcesses());
    dispatch(getVacancies());
  }, [i18n.language]);

  const { aboutUs, aboutUsProcesses } = useSelector((state: RootState) => state.about);
  const vacancyBanners = useSelector((state: RootState) => state.vacancies.vacancies);
  const vacancyEmails = vacancyBanners.map((vacancy: VacancyType) => vacancy.vacancy_email);
  const partnerEmail = vacancyBanners.map((vacancy: VacancyType) => vacancy.partner_email);
  const partnerNumber = vacancyBanners.map((vacancy: VacancyType) => vacancy.partner_number);
  const contactCard = [
    {
      id: 1,
      headline: t('navBar.contacts'),
      text: t('partners.forPartners'),
      descr: t('partners.doYouWantToCooperate'),
      info1: {
        title: t('partners.phone'),
        subtitle: `${partnerNumber}`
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
        subtitle: `${vacancyEmails}`
      }
    }
  ];

  return (
    <>
      <div className={cn('container')}>
        <div className={cls['about']}>
          <BreadCrumbs text={t('navBar.aboutOs')} to="/about" />
          <img src={banner} alt="About us" className={cls['about-banner']} />
          <div className={cls['about-main-title']} dangerouslySetInnerHTML={{ __html: aboutUs.text }}></div>
          <div className={cls['about-aim']}>
            {aboutUs.positioning.map((item) => {
              return (
                item.image && (
                  <div key={item.id} className={cls['about-aim__image']}>
                    <img src={item.image} alt="our aim" />
                  </div>
                )
              );
            })}
            <div className={cls['about-aim__info']}>
              <p className={cls['about-aim__info-title']}>{`${t('about.target')}:`}</p>
              {aboutUs.positioning.map((item) => {
                return (
                  <div key={item.id} className={cls['about-aim__info-text']}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={cls['about-mission']}>
            <div className={cls['about-mission__info']}>
              <p className={cls['about-mission__info-title']}>{t('about.mission')}</p>
              <p className={cls['about-mission__info-text']}>{t('about.missionDesc')}</p>
            </div>
            <div className={cls['about-mission__image']}>
              <img src={our_mission} alt="restaurant" />
            </div>
          </div>

          <div className={cls['about-processes']}>
            <p className={cls['about-processes__title']}>{t('about.processes')}</p>
            <div className={cls['about-processes__info']}>
              <div className={cls['about-processes__info-list']}>
                <ul>
                  {aboutUsProcesses.map((item) => (
                    <li key={item.id}>
                      <span>{item.priority < 10 ? `0${item.priority}` : item.priority}</span>
                      <p>{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cls['about-processes__image']}>
                {aboutUsProcesses.map((item) => item.image && <img key={item.id} src={item.image} alt="processes" />)}
              </div>
            </div>
          </div>

          <AboutCertificates />
        </div>
      </div>
      <AboutGallery />
      <div className={cn('container')}>
        <AboutFeedback bg={true} subtitleFS={window.innerWidth > 768 ? 50 : 24} />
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
              info2={contacts.info2 || { title: '', subtitle: '' }}
            />
          ))}
        </div>
        <FooterBanner />
      </div>
    </>
  );
}
