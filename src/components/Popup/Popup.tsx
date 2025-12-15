import { useNavigate } from 'react-router-dom';
import cls from './Popup.module.scss';

type PropsModal = {
  open?: boolean;
  slug?: string;
  setClose?: (open: boolean) => void;
  children: React.ReactElement;
  link?: string;
};

function Popup({ children, setClose, open, slug, link }: PropsModal) {
  const navigate = useNavigate();

  const handleOnCloseByProp = () => {
    if (link) navigate(link);
    if (setClose) setClose(false);
    document.body.classList.remove('over-hidden');
  };

  if (!open && !slug) return null;

  return (
    <div className={cls['popup']}>
      <div className={cls['popup__backdrop']} onClick={handleOnCloseByProp}>
        <div className={cls['popup__content']} onClick={(event) => event.stopPropagation()}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Popup;
