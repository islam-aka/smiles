import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DetailCard from '@/components/Detail/DetailCard/DetailCard';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { removeFromCart, updateCartItemQuantity } from '@/redux/ShopCartState/ShopCartStateSlice';
import { getDetailCard } from '@/redux/DetailCard/actions';
import SpinnerLoader from '@/components/SpinnerLoader';
import NotDetail from '@/components/NotFound/NotDetail/NotDetail';

const ComboDetail = () => {
  const { data, loading } = useAppSelector((state) => state.detailCard);
  const [notFound, setNotFound] = useState<boolean | null>();

  const dispatch = useAppDispatch();
  const params = useParams();

  useEffect(() => {
    if (params.id) {
      dispatch(getDetailCard({ id: params.id, foodSlug: 'combo' }))
        .unwrap()
        .then((res) => {
          if (!res.status) {
            setNotFound(true);
          }
        });
    }
  }, []);

  return (
    <>
      {loading ? (
        <SpinnerLoader />
      ) : !notFound ? (
        <DetailCard
          ids={Number(data.id)}
          foodSlug={String(data.slug)}
          updateQuantity={updateCartItemQuantity}
          removeFromCart={removeFromCart}
        />
      ) : (
        <NotDetail />
      )}
    </>
  );
};

export default ComboDetail;
