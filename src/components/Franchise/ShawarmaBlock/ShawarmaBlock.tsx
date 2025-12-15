import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import shawarma from '@/assets/backgrounds/franchise/shawarma.svg';
import cls from './ShawarmaBlock.module.scss';
import cn from 'classnames';
import FranchiseBtn from '../FranchiseBtn/FranchiseBtn';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  handleGoToAnchor: () => void;
}

const ShawarmaBlock = ({ handleGoToAnchor }: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shawarmaPanelRef = useRef<HTMLDivElement | null>(null);
  const shawarmaRef = useRef<HTMLImageElement | null>(null);
  const btnRef = useRef<HTMLDivElement | null>(null);
  const secondSlideRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !secondSlideRef.current) return;

    // Горизонтальный скролл
    gsap.to(containerRef.current, {
      x: () => `-${containerRef.current!.scrollWidth - window.innerWidth}px`,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `${containerRef.current!.scrollWidth - window.innerWidth + 800}px`,
        pin: true,
        scrub: 2,
        invalidateOnRefresh: true
      }
    });

    gsap.fromTo(
      secondSlideRef.current,
      { opacity: 1, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: secondSlideRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      }
    );

    ScrollTrigger.refresh();

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <div ref={containerRef} className={cn(cls.shawarma, 'shawarma-container')}>
      <div className={cn(cls.wrapper)}>
        <div className={cn('panel', cls.first_slide)}>
          <h2 className={cls.title}>КАЧЕСТВО, ПРОВЕРЕННОЕ ВРЕМЕНЕМ</h2>
          <p className={cls.text}>
            Наш ресторан в Талдыкоргане – наглядное доказательство успеха: уже 9 лет его показатели стабильно растут год
            за годом.
          </p>
        </div>

        <div ref={shawarmaPanelRef} className={cn('panel', cls.shawarma_slide)}>
          <img ref={shawarmaRef} src={shawarma} alt="Шаурма" className={cls.shawarma_image} />
        </div>
        <div className={cls.second_slide} ref={secondSlideRef}>
          <div className={cls.wrapper}>
            <p className={cls.title}>
              КАЧЕСТВО И УНИКАЛЬНЫЙ ВКУС БЛЮД «SMILE’S» – ЭТО ОСНОВА НАШЕЙ ПОПУЛЯРНОСТИ И ГЛАВНЫЙ ФАКТОР РОСТА СЕТИ, А
              ВЫРУЧКА ЗАВЕДЕНИЙ СТАБИЛЬНО УВЕЛИЧИВАЕТСЯ ГОД ЗА ГОДОМ
            </p>
            <FranchiseBtn handleGoToAnchor={handleGoToAnchor} className="beeline" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShawarmaBlock;
