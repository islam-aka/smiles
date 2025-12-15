import { useTranslation } from 'react-i18next';
import IconTrash from '@/assets/icons/ico-trash.svg?react';
import cls from './ButtonDelete.module.scss';

interface ButtonDeleteProps {
  onClick?: () => void;
}

export default function ButtonDelete({ onClick }: ButtonDeleteProps) {
  const [t] = useTranslation();
  return (
    <button className={cls['clear-btn']} onClick={onClick}>
      <IconTrash className={cls.trash} />
      {t('basket.clear')}
    </button>
  );
}
