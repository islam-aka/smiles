import React, { useCallback } from 'react';
import { Outlet, useLocation, useNavigate, useOutlet } from 'react-router-dom';
import Popup from '@/components/Popup/Popup';

const DesktopView = React.memo(() => {
  const isOutlet = !!useOutlet();
  const navigate = useNavigate();
  const location = useLocation();

  const onClose = useCallback(() => {
    if (location.pathname === '/') {
      navigate('/');
    } else {
      navigate(-1);
    }
  }, [location.pathname, navigate]);

  return (
    <>
      <Popup open={isOutlet} setClose={onClose}>
        <Outlet />
      </Popup>
    </>
  );
});

export { DesktopView };
