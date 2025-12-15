import { useMemo } from 'react';
import Footer from '@/layout/Footer/Footer';
import Header from '@/layout/Header/Header';
import NavMenuWithScroll from '@/components/NavMenu/NavMenuWithScroll';
import ProfileNotificationContainer from '@/components/Profile/ProfileNotification/ProfileNotificationContainer';
import EmptyContainer from '@/components/Empty/EmptyContainer';
import BasketContainer from '@/components/NavMenu/BasketContainer';
import { useAppSelector } from '@/hooks/useSelectors';
import useScrollHandler from '@/hooks/useScrollHandler';
import { useLocation } from 'react-router-dom';
import Modals from '@/components/Modals/Modals';

interface LayoutProps {
  children: JSX.Element;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { scrollDown, isActive, renderMenu } = useScrollHandler();

  const {
    onCloseRestaurant,
    userAuth,
  } = useAppSelector((state) => ({
    onCloseRestaurant: state.contacts.onCloseRestaurant,
    userAuth: state.user.userAuth
  }));

  const getEmptyHeight = useMemo(() => {
    const statusCheck = onCloseRestaurant.startToClose;

    return userAuth ? (statusCheck ? 114 : 74) : 74;
  }, [userAuth, onCloseRestaurant]);

  return (
    <>
      {window.innerWidth <= 900 && location.pathname !== '/order' && <BasketContainer />}
      {renderMenu && <NavMenuWithScroll active={scrollDown} isActive={isActive} />}
      <Modals />
      <EmptyContainer height={getEmptyHeight} />
      <Header />
      <ProfileNotificationContainer />
      {children}
      <Footer />
    </>
  );
}
