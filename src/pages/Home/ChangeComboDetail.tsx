import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import DetailCard from '@/components/Detail/DetailCard/DetailCard';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { removeFromCart, updateCartItemQuantity } from '@/redux/ShopCartState/ShopCartStateSlice';
import { getDetailCardBySlug } from '@/redux/DetailCard/DetailCardSlice';

const ChangeComboDetail = () => {
  const detailCardSlug = useAppSelector((state) => state.detailCard.data);
  const cartItems = useAppSelector((state) => state.shopCart.cartItems);

  const dispatch = useAppDispatch();
  const params = useParams();

  useEffect(() => {
    if (params.id) {
      const searchShopCardItems = cartItems.find((item) => Number(item.frontId) === Number(params.id));
      !!searchShopCardItems && dispatch(getDetailCardBySlug(searchShopCardItems));
    }
  }, []);

  return (
    <DetailCard
      ids={Number(detailCardSlug.id)}
      foodSlug={String(detailCardSlug.slug)}
      updateQuantity={updateCartItemQuantity}
      removeFromCart={removeFromCart}
    />
  );
};

export default ChangeComboDetail;
