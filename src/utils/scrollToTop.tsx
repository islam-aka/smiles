import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

export const ScrollTop = (props: any) => {
  const [state, setState] = useState<string>('');
  const location = useLocation();

  useEffect(() => {
    const url = location.pathname.split('/')[1];
    setState(url);
    if (checkUrl(url) && checkPrevUrl()) {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const checkUrl = (url: string | undefined) => {
    return url !== 'combo' && url !== 'food';
  };

  const checkPrevUrl = () => {
    return state !== 'combo' && state !== 'food';
  };

  return <>{props.children}</>;
};
