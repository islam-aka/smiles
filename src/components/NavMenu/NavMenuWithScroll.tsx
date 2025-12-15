import { useEffect, useRef, useState } from 'react';
import { useMatch } from 'react-router-dom';
import cls from './NavMenuWithScroll.module.scss';
import cn from 'classnames';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { scroller } from 'react-scroll';
import { Link } from 'react-scroll';

export interface NavCategoryTypes {
  id: string | number;
  title: string;
  img: string;
}

export default function NavMenuWithScroll({ active, isActive }: { active: boolean; isActive: boolean }) {
  const [checkScroll, setCheckScroll] = useState<string | null>();
  const FoodCategory = useSelector((state: RootState) => state.menu.food);
  const homePage = useMatch('/');

  const scrollRefs = useRef<Record<string, HTMLElement | null>>({});

  const handleClick = (id: string | number) => {
    const sectionId = `#section-${id}`;
    if (scrollRefs.current[sectionId]) {
      scroller.scrollTo(sectionId, {
        containerId: 'scroll-container'
      });
    }
    setCheckScroll(sectionId);
  };
  useEffect(() => {
    setCheckScroll(null);
  }, [checkScroll]);

  return (
    <>
      {homePage && (
        <div
          style={{ opacity: active ? 1 : 0, zIndex: active ? 7 : 2 }}
          className={cls['header']}
          id={isActive ? 'navMenu' : 'none'}>
          <div className={cn('container', cls.header__container)}>
            <div className={cls['header__container-menu']}>
              {FoodCategory.categories?.map((item) => (
                <Link
                  activeClass={cls['header__container-menu__active']}
                  to={`section-${item.id}`}
                  key={item.id}
                  className={cls['header__container-menu__card']}
                  smooth={true}
                  duration={300}
                  offset={-230}
                  spy={true}
                  onClick={() => handleClick(item.id)}>
                  <img src={item.image} alt={item.title} />
                  <p>{item.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
