import React, { useState } from 'react';
import LoadableImage from '../LoadableImage/LoadableImage';
import { FoodCategory } from '@/redux/Menu/types';
import cls from './CategoryNav.module.scss';

import hoverImage from '@/assets/images/tags/img-tag.png';
import hoverImage1 from '@/assets/images/tags/img-tag-1.png';
import hoverImage2 from '@/assets/images/tags/img-tag-2.png';
import hoverImage3 from '@/assets/images/tags/img-tag-3.png';
import hoverImage4 from '@/assets/images/tags/img-tag-4.png';
import hoverImage5 from '@/assets/images/tags/img-tag-5.png';

const hoverImages = [hoverImage, hoverImage1, hoverImage2, hoverImage3, hoverImage4, hoverImage5];

const CategoryItem = ({
  item,
  index,
  hoveredImageIndex
}: {
  item: FoodCategory;
  index: number;
  hoveredImageIndex: null | number;
}) => {
  return (
    <>
      {window.innerWidth > 900 ? (
        hoveredImageIndex === index && (
          <div className={cls['hover-image']}>
            <LoadableImage src={item.second_image !== null ? item.second_image : hoverImages[index]} alt={item.slug} />
          </div>
        )
      ) : (
        <div className={cls['hover-image']}>
          <LoadableImage src={item.second_image !== null ? item.second_image : hoverImages[index]} alt={item.slug} />
        </div>
      )}
      <div className={cls['category-nav__tag']} id={`section-${item.id}`}></div>
      <div
        className={`${cls['category-nav__img']} ${
          item.title !== 'Закуски из курицы' ? '' : cls['category-nav__img-chicken']
        }`}>
        <LoadableImage src={item.image} alt={item.title} />
      </div>
      <p className={cls['category-nav__title']}>{item.title}</p>
    </>
  );
};

export default CategoryItem;
