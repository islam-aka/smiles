import React, { useEffect, useState } from 'react';
import cls from './ChangeIngredients.module.scss';
import { IChangeIngredient } from '../../redux/Menu/types';
import Button from '../Buttons/Button/Button';
import { VITE_BASE_URL_IMAGE } from '@/utils/constants';

interface DetailProductCardProps {
  ingredient: IChangeIngredient[];
  categoryId: number;
  handelClick: (id: number) => void;
  title: string;
  isActive: boolean;
  setIsActive: (bool: boolean) => void;
  handleAddToChangeIngredients: () => void;
}

const ChangeIngredients = ({
  ingredient,
  categoryId,
  handelClick,
  title,
  isActive,
  setIsActive,
  handleAddToChangeIngredients
}: DetailProductCardProps) => {
  const [state, setState] = useState('');
  const [filters, setFilters] = useState<IChangeIngredient[]>([]);

  useEffect(() => {
    const arr: IChangeIngredient[] = ingredient
      ? ingredient.filter((item) => item.category_id === categoryId)
      : ingredient;
    setFilters(arr);
    setState(arr !== undefined ? arr[0].title : '');
    handelClick(arr !== undefined ? arr[0].id : 0);
  }, [ingredient]);

  const handleRadio = (e: React.FormEvent<HTMLInputElement>, ids: number) => {
    setState(e.currentTarget.value);
    handelClick(ids);
  };

  return (
    <div className={cls.container}>
      {isActive && <div className={cls.exit} onClick={() => setIsActive(!isActive)}></div>}
      <h3>{title}</h3>
      <div className={cls.change}>
        {filters?.map((item, index) => (
          <div key={index} className={cls.item}>
            <div>
              <img
                src={item.image && item.image[0] === 'h' ? item.image : `${VITE_BASE_URL_IMAGE}${item.image}`}
                alt={item.title}
              />
            </div>
            <div>
              <p className={cls.item__title}>{item.title}</p>
              <p className={cls.item__free}>Бесплатно</p>
            </div>
            <label className={cls['item__radio-button']}>
              <input
                type="radio"
                className={cls['item__radio-button-input']}
                name={item.title}
                value={item.title}
                checked={state === item.title}
                onChange={(e) => handleRadio(e, item.id)}
              />
              <div className={cls.item__radio}></div>
            </label>
          </div>
        ))}
      </div>
      <div className={cls.btn}>
        <Button text="Продолжить" handlerClick={handleAddToChangeIngredients} fontsize={16} disabled={false} />
      </div>
    </div>
  );
};

export default ChangeIngredients;
