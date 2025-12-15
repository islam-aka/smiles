import burger from '@/assets/icons/ico-burger-mobile.svg';

type BurgerMobileProps = {
  onClick: () => void;
};

export default function BurgerMobile({ onClick }: BurgerMobileProps) {
  return (
    <>
      <div onClick={onClick}>
        <img src={burger} alt="burger-menu" />
      </div>
    </>
  );
}
