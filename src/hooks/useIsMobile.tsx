import { useState, useEffect } from 'react';

const getIsMobile = (query: string) => {
  return window.matchMedia(query).matches;
};

export const useIsMobile = (maxWidth: number = 767) => {
  const query = `(max-width: ${maxWidth}px)`;
  const [isMobile, setIsMobile] = useState(getIsMobile(query));

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const handleResize = () => setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener('change', handleResize);

    return () => mediaQuery.removeEventListener('change', handleResize);
  }, [query]);

  return isMobile;
};
