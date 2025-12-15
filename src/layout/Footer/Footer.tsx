import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import cl from 'classnames';
import FooterCenter from '../../assets/images/img-footer-center.png';
import IcoStar from '../../assets/icons/ico-star.svg?react';
import MarketButtons from '../../components/Buttons/MarketButtons/MarketButtons';
import cls from './Footer.module.scss';
import { setTypeModal } from '@/redux/Modals/Modals';
import { useAppDispatch } from '@/hooks/useSelectors';
import { useEffect } from 'react';

export default function Footer() {
  const [t] = useTranslation();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const isFranchise = location.pathname === '/franchise';

  const navigation = [
    { name: t('navBar.menu'), link: '/' },
    { name: t('navBar.contacts'), link: '/contacts' },
    { name: t('navBar.aboutOs'), link: '/about' },
    { name: t('navBar.ourMerch'), link: '/merch' },
    { name: t('navBar.vacancy'), link: '/vacancy' }
  ];

  return (
    <footer className={cls.footer}>
      <div className="container">
        {!isFranchise && (
          <div className={cls.footer__middle}>
            <div className={cls['footer__middle-content']}>
              <p className={cls['footer__middle-subttl']}>{t('footer.questions')}</p>
              <h3 className={cls['footer__middle-ttl']}>{t('footer.leaveAReview')}</h3>
            </div>
            <div className={cls['footer__middle-content']}>
              <button
                className={cls['footer__middle-button']}
                onClick={() => dispatch(setTypeModal({ isOpen: true, parameter: 'feedback', clickBackdrop: true }))}>
                {t('footer.contactUs')}
              </button>
            </div>
          </div>
        )}
        <div className={cls.footer__bottom}>
          <div className={cls['footer__bottom-img']}>
            <img src={FooterCenter} alt="footer logo" />
          </div>
          <ul className={cls['footer__bottom-list']}>
            {navigation.map((item, index) => (
              <li className={cls['footer__bottom-item']} key={index}>
                <a href={item.link} className={cls['footer__bottom-link']}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <div className={cls['footer__bottom-copy']}>
            <ul className={cls['footer__social-list']}>
              <li className={cls['footer__social-item']}>
                <Link
                  to={'https://www.instagram.com'}
                  target="_blank"
                  className={cl(cls['footer__social-link'], cls['footer__social-link--insta'])}>
                  <IcoStar className={cls['footer__social-bg']} />
                </Link>
              </li>
              <li className={cls['footer__social-item']}>
                <Link
                  to={'https://www.facebook.com'}
                  target="_blank"
                  className={cl(cls['footer__social-link'], cls['footer__social-link--facebook'])}>
                  <IcoStar className={cls['footer__social-bg']} />
                </Link>
              </li>
            </ul>
            <div className={cls['footer__market']}>
              <MarketButtons />
            </div>
            <div className={cls['footer__bottom-copy-wrap']}>
              <span>
                © Issmile 2023 |
                <Link to="/privacy" download>
                  {` ${t('footer.information')}`}
                </Link>
              </span>
              <a href="https://www.instagram.com/breez.pro/" target="_blank">
                <span>{` ${t('footer.breez')}`}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
