import { useState, useEffect } from 'react';
import { RootState } from '../../redux/store';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { TypedDispatch } from '../../redux/store';
import cls from './Merch.module.scss';
import BreadCrumbs from '../../components/BreadCrumbs/BreadCrumbs';
import MainTitle from '../../components/MainTitle/MainTitle';
import FooterBanner from '../../components/FooterBanner/FooterBanner';
import cn from 'classnames';
import Tabs from '../../components/MerchTabs/Tabs';
import MerchItem from '../../components/MerchItem/MerchItem';
import { getMerch } from '../../redux/Merch/action';
import { useTranslation } from 'react-i18next';
import { removeFromCartMerch, updateMerchItemQuantity } from '../../redux/Merch/MerchSlice';
import Popup from '../../components/Popup/Popup';
import DetailCard from '../../components/Detail/DetailCard/DetailCard';
import SkeletonMerch from '@/components/Skeleton/SkeletonMerch';
import { setDetailCardSlug } from '@/redux/DetailCard/DetailCardSlice';

export default function Merch() {
  const dispatch = useDispatch<TypedDispatch>();
  const [t, i18n] = useTranslation();
  const { merch, loading } = useSelector((state: RootState) => state.menu);
  const detailCardSlug = useSelector((state: RootState) => state.detailCard.detailCardSlug);
  useEffect(() => {
    dispatch(getMerch());
  }, [i18n.language]);

  const [selectedTab, setSelectedTab] = useState('all');

  const handleTabClick = (sex: string | number) => {
    setSelectedTab(String(sex));
  };

  const filteredMerch = selectedTab === 'all' ? merch : merch.filter((item) => item.sex === parseInt(selectedTab));

  const handleDetail = () => {
    dispatch(setDetailCardSlug(detailCardSlug));
  };

  return (
    <>
      <div className={cn('container', cls.mainContainer)}>
        <div className={cls.contact_nav}>
          <BreadCrumbs text={t('navBar.ourMerch')} to="/merch" />
          <MainTitle title={t('merch.title')} />
        </div>
        <Tabs handleTabClick={handleTabClick} />
        <div className={cls['merch-items']}>
          {loading
            ? [...new Array(8)].map((_, index) => <SkeletonMerch key={index} />)
            : filteredMerch.map((item, index) => (
                <MerchItem
                  index={index}
                  key={typeof item.id === 'number' ? item.id + Math.random() : 3 * Math.random()}
                  item={item}
                />
              ))}
        </div>

        <FooterBanner />
      </div>
      <Popup slug={detailCardSlug.slug} setClose={handleDetail}>
        <DetailCard
          ids={detailCardSlug.id}
          foodSlug={detailCardSlug.slug}
          updateQuantity={updateMerchItemQuantity}
          removeFromCart={removeFromCartMerch}
        />
      </Popup>
    </>
  );
}
