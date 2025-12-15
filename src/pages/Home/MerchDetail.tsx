import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import DetailCard from '@/components/Detail/DetailCard/DetailCard';
import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import { getDetailCard } from '@/redux/DetailCard/actions';
import { removeFromCartMerch, updateMerchItemQuantity } from '@/redux/Merch/MerchSlice';

const ComboDetail = () => {
  const detailCardSlug = useAppSelector((state) => state.detailCard.data);

  const dispatch = useAppDispatch();
  const params = useParams();

  useEffect(() => {
    if (params.id) {
      dispatch(getDetailCard({ id: params.id, foodSlug: 'merch' }));
    }
  }, []);

  return (
    <DetailCard
      ids={Number(detailCardSlug.id)}
      foodSlug={String(detailCardSlug.slug)}
      updateQuantity={updateMerchItemQuantity}
      removeFromCart={removeFromCartMerch}
    />
  );
};

export default ComboDetail;
