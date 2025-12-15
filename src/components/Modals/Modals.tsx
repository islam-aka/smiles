import { ReactNode, useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '@/hooks/useSelectors';
import cls from './Modals.module.scss';
import AuthPopup from '@/components/AuthPopup/Auth';
import { setTypeModal } from '@/redux/Modals/Modals';
import { useLocation, useNavigate } from 'react-router-dom';
import ShopCart from '@/components//ShopCart/ShopCartPopup/ShopCartPopup';
import ShopCartEmpty from '@/components/ShopCart/ShopCartEmpty/ShopCartEmpty';
import FeedbackPopup from '@/components/Popup/FeedbackPopup/FeedbackPopup';
import HeaderMenuPopup from '@/components/Popup/HeaderMenuPopup/HeaderMenuPopup';
import BonusModal from '@/components/Order/OrderCost/BonusModal';
import { OrderMap } from '../Maps/OrderMap/OrderMap';
import Logout from '../Logout/Logout';
import ShopCartModalNotItems from '../NotFound/ShopCartModalNotItems/ShopCartModalNotItems';
import { clearCModalNotItems } from '@/redux/DetailCard/DetailCardSlice';
import ProfileOrderFeedback from '../Profile/ProfileOrderFeedback/ProfileOrderFeedback';
import OrderFeedbackDone from '../Profile/ProfileOrderFeedback/OrderFeedbackDone';
import ProfileCancellationModal from '../Profile/ProfileCancellationModal/ProfileCancellationModal';
import ProfileCancellationModalDone from '../Profile/ProfileCancellationModal/ProfileCancellationModalDone';
import ClearCartPopup from '../Popup/ClearCartPopup/ClearCartPopup';
import ErrorModal from '@/layout/ErrorModal/ErrorModal';
import ErrorBank from '../Order/OrderCost/ErrorBank';
import ApplicationSuccess from '../ApplicationSuccess/ApplicationSuccess';

const Modals = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const {
    cancellationId,
    orderFeedback: { orderFeedbackId },
    data: { parameter, clickBackdrop, linkNavigate, isOpen }
  } = useAppSelector((state) => state.modals);

  const cartItems = useAppSelector((state) => state.shopCart.cartItems);
  const merchBasket = useAppSelector((state) => state.merch.merchBasket);

  useEffect(() => {
    dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
  }, [location]);

  const handleOnCloseByProp = () => {
    if (clickBackdrop) {
      if (linkNavigate) navigate(linkNavigate);
      dispatch(setTypeModal({ isOpen: false, parameter: '', linkNavigate: '' }));
      document.body.classList.remove('over-hidden');
    }
    if (parameter === 'shopCartModalNotItems') {
      dispatch(clearCModalNotItems());
    }
  };

  if (!isOpen) {
    document.body.classList.remove('over-hidden');
    return <div></div>;
  } else {
    document.body.classList.add('over-hidden');
  }

  const baseModal = (components: ReactNode) => {
    return (
      <div className={cls.modal} onClick={(e: React.SyntheticEvent) => e.stopPropagation()}>
        <div className={cls.modal__backdrop} onClick={handleOnCloseByProp}>
          <div className={cls.modal__content} onClick={(e: React.SyntheticEvent) => e.stopPropagation()}>
            {components}
          </div>
        </div>
      </div>
    );
  };

  switch (parameter) {
    case 'auth':
      return baseModal(<AuthPopup type="logIn" />);
    case 'changePhone':
      return baseModal(<AuthPopup type="change" />);
    case 'basket':
      return baseModal(cartItems?.length > 0 ? <ShopCart /> : <ShopCartEmpty />);
    case 'merchBasket':
      return baseModal(merchBasket?.length ? <ShopCart /> : <ShopCartEmpty />);
    case 'feedback':
      return baseModal(<FeedbackPopup />);
    case 'menuMobile':
      return baseModal(<HeaderMenuPopup />);
    case 'bonusModal':
      return baseModal(<BonusModal />);
    case 'maps':
      return baseModal(<OrderMap />);
    case 'logout':
      return baseModal(<Logout />);
    case 'shopCartModalNotItems':
      return baseModal(<ShopCartModalNotItems />);
    case 'orderFeedback':
      return baseModal(<ProfileOrderFeedback />);
    case 'orderFeedbackDone':
      return baseModal(<OrderFeedbackDone />);
    case 'cancellation':
      return baseModal(<ProfileCancellationModal orderId={cancellationId} />);
    case 'cancellationDone':
      return baseModal(<ProfileCancellationModalDone />);
    case 'foodBasketClear':
      return baseModal(<ClearCartPopup type={parameter} />);
    case 'merchBasketClear':
      return baseModal(<ClearCartPopup type={parameter} />);
    case 'globalError':
      return baseModal(<ErrorModal />);
    case 'errorBank':
      return baseModal(<ErrorBank />);
    case 'applicationSuccess':
      return baseModal(<ApplicationSuccess />);
    default:
      return null;
  }
};

export default Modals;
