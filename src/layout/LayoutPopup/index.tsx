import React, { ReactNode } from 'react';
import { useOutlet } from 'react-router-dom';
import { DesktopView } from './view/DesktopView';

export const LayoutPopup = React.memo(({ children }: { children: ReactNode; isDashboard?: boolean }) => {
  const isOutlet = useOutlet();

  return (
    <>
      {children}
      {isOutlet && <DesktopView />}
    </>
  );
});
