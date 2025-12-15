import { useState, useEffect, Fragment } from 'react';
import cn from 'classnames';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionDevider from '@/components/SectionDevider/SectionDevider';
import CardList from '@/components/CardList/CardList';
import SmallCard from '@/components/SmallCard/SmallCard';
import CategoryNav from '@/components/CategoryNav/CategoryNav';
import FooterBanner from '@/components/FooterBanner/FooterBanner';
import { clearCart } from '@/redux/ShopCartState/ShopCartStateSlice';
import Banners from '@/components/Banners/Banners';
import { Food } from '@/redux/Menu/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { LayoutPopup } from '@/layout/LayoutPopup';
import { getCategories } from '@/redux/Menu/actions';
import cls from './Home.module.scss';
import SkeletonSmallCart from '@/components/Skeleton/SkeletonSmallCart';

function Home() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [t] = useTranslation();

  const [popularFood, setPopularFood] = useState<Food[]>([]);

  const { food, loading } = useAppSelector((state) => state.menu);
  const banner = useAppSelector((state) => state.banners);

  useEffect(() => {
    const paymentSuccess = window.location.search;
    if (paymentSuccess.includes('APPROVED')) {
      dispatch(clearCart());
      navigate('/profile');
    }

    dispatch(getCategories());
  }, []);

  function filterTopSales() {
    const combinedArray: Food[] = [...food?.top_sales?.food, ...food?.top_sales?.combo];
    combinedArray.sort((a, b) => b.order_counter - a.order_counter);
    setPopularFood(combinedArray);
  }

  useEffect(() => {
    if (food) {
      filterTopSales();
    }
  }, [food]);

  return (
    <>
      <LayoutPopup>
        <Fragment>
          <CategoryNav />
          <div className="container"></div>
          <div className={cn('container', cls.mainContainer)} id="scroll-container">
            <Banners banner={banner.banners} />
            <SectionDevider text={t('popular')}>
              <CardList>
                {loading
                  ? [...new Array(8)].map((_, index) => <SkeletonSmallCart key={index} />)
                  : popularFood.map((item, index) => (
                      <SmallCard
                        index={index}
                        type={item.slug === undefined ? 'combo' : 'food'}
                        key={index}
                        food={item}
                        image={item.image}
                        price={item.price}
                        title={item.title}
                        children={item.description || ''}
                      />
                    ))}
              </CardList>
            </SectionDevider>
            {food.categories &&
              food.categories.map((category) => (
                <SectionDevider key={category.id} text={category.title} id={`section-${category.id}`}>
                  <CardList>
                    {category.foods.length
                      ? category.foods.map((foodItem, index) => (
                          <SmallCard
                            index={index}
                            type={'food'}
                            key={foodItem.id}
                            food={foodItem}
                            image={foodItem.image}
                            price={foodItem.price}
                            title={foodItem.title}
                            children={foodItem.description || ''}
                          />
                        ))
                      : category.combo_foods.map((foodItem, index) => (
                          <SmallCard
                            index={index}
                            type={'combo'}
                            key={foodItem.id}
                            food={foodItem}
                            image={foodItem.image}
                            price={foodItem.price}
                            title={foodItem.title}
                            children={foodItem.description || ''}
                          />
                        ))}
                  </CardList>
                </SectionDevider>
              ))}
            <FooterBanner />
          </div>
        </Fragment>
      </LayoutPopup>
    </>
  );
}

export default Home;
