import { useLocation, Link } from 'react-router-dom';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import cls from './BreadCrumbs.module.scss';
import BreadCrumbsDevider from '../../assets/icons/ico-breadcrumbs-devider.svg?react';

export default function BreadCrumbs({ text, to }: { text: string; to: string }) {
  const location = useLocation();
  const [t] = useTranslation();

  return (
    <nav className={cls.container}>
      <Link to="/" className={cn(cls.breadcrumbs, location.pathname === '/' ? cls.active : '')}>
        {t('header.main')}
      </Link>
      <span className={cls['breadcrumbs__devider']}>
        <BreadCrumbsDevider />
      </span>
      <Link to={to} className={cn(cls.breadcrumbs, location.pathname === to ? cls.active : '')}>
        {text}
      </Link>
    </nav>
  );
}
