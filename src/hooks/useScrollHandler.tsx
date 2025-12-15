import { useEffect, useState, useRef } from 'react';
import { useDebounce } from './useDebounce';

export default function useScrollHandler() {
  const [scrollDown, setScrollDown] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [renderMenu, setRenderMenu] = useState(false);

  const lastScrollPosRef = useRef(window.pageYOffset);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const navMenu = document.getElementById('navMenu');
      const lastScrollPos = lastScrollPosRef.current;

      if (currentScrollPos !== lastScrollPos) {
        setScrollDown(currentScrollPos > lastScrollPos || lastScrollPos > 1400);
        setIsActive(currentScrollPos <= lastScrollPos && navMenu !== null);
        setRenderMenu(currentScrollPos > 300);

        lastScrollPosRef.current = currentScrollPos;
      }
    };

    const debouncedHandleScroll = useDebounce(handleScroll, 100);

    window.addEventListener('scroll', debouncedHandleScroll);

    return () => {
      window.removeEventListener('scroll', debouncedHandleScroll);
    };
  }, []);

  return { scrollDown, isActive, renderMenu };
}
