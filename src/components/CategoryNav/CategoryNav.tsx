import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Mousewheel } from 'swiper';
import * as Scroll from 'react-scroll';
import 'swiper/css';
import 'swiper/css/free-mode';
import cls from './CategoryNav.module.scss';
import CategoryItem from './CategoryItem';
import SkeletonCategory from '../Skeleton/SkeletonCategory';
import { useAppSelector } from '@/hooks/useSelectors';

export default function CategoryNav() {
  const category = useAppSelector((state) => state.menu.food);
  const isLoading = useAppSelector((state) => state.menu.loading);
  const [hoveredImageIndex, setHoveredImageIndex] = useState<null | number>(null);

  const handleMouseEnter = (index: any) => {
    setHoveredImageIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredImageIndex(null);
  };

  const scrollTo = (id: any) => {
    Scroll.scroller.scrollTo(id, {
      smooth: true,
      duration: 500,
      offset: -150
    });
  };

  return (
    <div className={cls['category-nav']}>
      <Swiper
        className="mySwiper"
        slidesPerView={'auto'}
        spaceBetween={20}
        modules={[Autoplay, Mousewheel]}
        mousewheel={{
          forceToAxis: true
        }}
        autoplay={{
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        }}>
        {isLoading
          ? [...new Array(6)].map((_, index) => (
              <SwiperSlide className={cls['category-nav__item']} key={index}>
                <Scroll.Link to={`section-${index}`} className={cls['category-nav__link']}>
                  <SkeletonCategory key={index} />
                </Scroll.Link>
              </SwiperSlide>
            ))
          : category.categories?.length > 0 &&
            category.categories?.map((item, index) => (
              <SwiperSlide className={cls['category-nav__item']} key={item.id}>
                <Scroll.Link
                  to={`section-${item.id}`}
                  className={cls['category-nav__link']}
                  onClick={() => scrollTo(`section-${item.id}`)}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={() => handleMouseLeave()}>
                  <CategoryItem item={item} index={index} hoveredImageIndex={hoveredImageIndex} />
                </Scroll.Link>
              </SwiperSlide>
            ))}
      </Swiper>
    </div>
  );
}
