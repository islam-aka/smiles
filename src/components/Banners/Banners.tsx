import { useSelector } from 'react-redux';
//@ts-ignore TODO: Could not find a declaration file for module 'swiper'.
import { Navigation } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadableImage from '../LoadableImage/LoadableImage';
import { getProfile } from '@/redux/Profile/action';
import { setUserProfile } from '@/redux/Profile/ProfileUpdateSlice';
import { bannerType } from '@/redux/Banner/types';
import { RootState, TypedDispatch } from '@/redux/store';
import { getBanners } from '@/redux/Banner/action';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import cls from './Banners.module.scss';
import { useAppSelector } from '@/hooks/useSelectors';
import SkeletonBanner from '../Skeleton/SkeletonBanner';

interface BannerTypes {
  banner: bannerType[];
}

const Banners = ({ banner }: BannerTypes) => {
  const { userAuth } = useAppSelector((state) => state.user);
  const isLoading = useAppSelector((state) => state.banners.loading);
  const dispatch = useDispatch<TypedDispatch>();
  const [width, setWidth] = useState<number>(window.innerWidth);
  const { restaurants } = useSelector((state: RootState) => state.contacts);
  const [cityId, setCityId] = useState<number | null>(null);

  let user: any;
  let profileStorage: any;

  useEffect(() => {
    if (userAuth) {
      user = JSON.parse(localStorage.user);
      profileStorage = JSON.parse(localStorage.profile);
    }
  }, [userAuth]);

  useEffect(() => {
    user &&
      dispatch(getProfile({ itemId: user.id }))
        .unwrap()
        .then((result: any) => {
          dispatch(setUserProfile(result.data));
        });
  }, []);

  useEffect(() => {
    dispatch(getBanners());
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [width]);

  useEffect(() => {
    user &&
      restaurants.map(
        (restaurant) =>
          restaurant.name.toLocaleLowerCase() === profileStorage.city.toLocaleLowerCase() && setCityId(restaurant.id)
      );
  }, [localStorage.getItem('profile'), restaurants]);

  return (
    <div className={cls['banner']}>
      {isLoading ? (
        <div className={cls.skeleton}>
          <SkeletonBanner />
        </div>
      ) : cityId ? (
        <div className={cls.skeleton}>
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            pagination={{
              clickable: true
            }}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper">
            {banner?.map(
              (item: bannerType, index: number) =>
                Number(cityId) === Number(item.city) && (
                  <SwiperSlide key={index}>
                    <div className={cls['banner__item']}>
                      <Link to={item.link} target="_blank">
                        <img src={width >= 850 ? item.image : item.mobile_image} alt={item.title} />
                      </Link>
                    </div>
                  </SwiperSlide>
                )
            )}
          </Swiper>
        </div>
      ) : (
        <div className={cls.skeleton}>
          <Swiper
            slidesPerView={1}
            spaceBetween={30}
            loop={true}
            pagination={{
              clickable: true
            }}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper">
            {banner?.map((item: bannerType, index: number) => (
              <SwiperSlide key={index}>
                <div className={cls['banner__item']}>
                  <Link to={item.link} target="_blank">
                    <img src={width >= 850 ? item.image : item.mobile_image} alt={item.title} />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
};

export default Banners;
