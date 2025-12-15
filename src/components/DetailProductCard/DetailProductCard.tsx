import { FC, useEffect, useState } from 'react';
import cls from './DetailProductCard.module.scss';
import { t } from 'i18next';
import { IChangeIngredient } from '@/redux/Menu/types';
import { VITE_BASE_URL_IMAGE } from '@/utils/constants';

interface DetailProductCardProps {
  id: number | string;
  title: string;
  count: number | undefined;
  gram: string | number | null;
  image: string;
  ml?: number | null;
  ingredient: IChangeIngredient[];
  category: number;
  check?: { bool: boolean; id: number };
  setCheck: ({ bool, id }: { bool: boolean; id: number; titleCategory: string; changeId: number }) => void;
  changeClick: (id: number, title: string, idItem: number | string) => void;
}

const DetailProductCard: FC<DetailProductCardProps> = ({
  id,
  title,
  count,
  gram,
  image,
  ml,
  ingredient,
  category,
  check,
  setCheck,
  changeClick
}) => {
  const [state, setState] = useState<{ bool: boolean; titleCategory: string }>({
    bool: false,
    titleCategory: ''
  });

  useEffect(() => {
    const findComboIngredients = ingredient?.find((item) => item.category_id === category);
    if (findComboIngredients) {
      setState({
        ...state,
        bool: true,
        titleCategory: findComboIngredients.type ? findComboIngredients.type : ''
      });
      setCheck({
        ...check,
        bool: true,
        id: findComboIngredients.category_id,
        titleCategory: '',
        changeId: 0
      });
    }
  }, [ingredient]);

  const handlerClick = () => {
    changeClick(category, state.titleCategory, id);
  };

  return (
    <div className={cls.card}>
      <div className={cls['card__image']}>
        <img src={image[0] === 'h' ? image : `${VITE_BASE_URL_IMAGE}${image}`} alt={title} />
      </div>
      <div className={cls['card__description']}>
        <p className={cls['card__description-title']}>{title}</p>
        <div className={cls['card__description-info']}>
          <span>
            {count ? count : 1} {t('products.sht')}{' '}
          </span>
          <div className={cls.greenCircle}></div>
          {state.bool && (
            <span>
              {gram && gram + t('products.gram')}
              {ml && ml + t('products.ml')}
            </span>
          )}
          {state.bool ? (
            <button onClick={() => handlerClick()} className={cls['card__description-btn']}>
              {t('auth.change')}
            </button>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailProductCard;
